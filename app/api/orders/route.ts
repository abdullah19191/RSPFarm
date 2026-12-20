import { NextResponse } from "next/server";
import { z } from "zod";
import { serverDb, ConfigError } from "@/lib/supabase"; import { normalizePk } from "@/lib/phone";
import { priceOrder } from "@/lib/pricing";
import { notify } from "@/lib/notify";
export const runtime="nodejs";
const hits=new Map<string,number[]>(); // per-instance limiter; use Upstash/Redis for multi-instance production
const clean=(s:string)=>s.replace(/[<>]/g,"").trim();
const phone=z.string().transform(v=>normalizePk(v)).refine(v=>v!==null,"Enter a mobile number like 0300 1234567").transform(v=>v as string);
const schema=z.object({key:z.string().min(8).max(80),website:z.string().max(0).optional(), // honeypot
  name:z.string().min(2).max(80).transform(clean),phone,whatsapp:phone,email:z.string().email().optional().or(z.literal("")),
  city:z.string().refine(v=>v.trim().toLowerCase()==="karachi","We deliver in Karachi only").transform(()=>"Karachi"),area:z.string().min(2).max(80).transform(clean),
  address:z.string().min(10).max(300).transform(clean),landmark:z.string().max(120).optional().transform(v=>v?clean(v):v),
  instructions:z.string().max(300).optional().transform(v=>v?clean(v):v),
  lines:z.array(z.object({id:z.string(),qty:z.number()})).min(1).max(10)});
export async function POST(req:Request){
  const ip=req.headers.get("x-forwarded-for")?.split(",")[0]??"x"; const now=Date.now();
  const recent=(hits.get(ip)??[]).filter(t=>now-t<600000); if(recent.length>=10) return NextResponse.json({error:"Too many orders. Please WhatsApp us."},{status:429});
  const parsed=schema.safeParse(await req.json().catch(()=>null));
  if(!parsed.success) return NextResponse.json({error:"Please check your details.",fields:parsed.error.flatten().fieldErrors},{status:400});
  const d=parsed.data;
  let priced; try{priced=priceOrder(d.lines);}catch(e:any){return NextResponse.json({error:e.message},{status:400});}
  let db; try{db=serverDb();}catch(e){
    console.error("[orders] backend unavailable:",e instanceof ConfigError?`missing env vars: ${e.missing.join(", ")}`:String(e));
    return NextResponse.json({error:"Ordering is temporarily unavailable. Please order on WhatsApp."},{status:503});}
  const existing=await db.from("orders").select("ref").eq("idempotency_key",d.key).maybeSingle();
  if(existing.error) console.error("[orders] lookup failed:",existing.error.code,existing.error.message,existing.error.hint);
  if(existing.data) return NextResponse.json({ref:existing.data.ref}); // repeated click / refresh
  const newRef=()=>`RS-2026-${Math.random().toString(36).slice(2,7).toUpperCase()}`; let ref=newRef();
  const row={ref,idempotency_key:d.key,customer_name:d.name,phone:d.phone,whatsapp:d.whatsapp,email:d.email||null,city:d.city,area:d.area,address:d.address,
    landmark:d.landmark??null,instructions:d.instructions??null,items:priced.items,order_type:priced.type,subtotal_rs:priced.subtotal,delivery_rs:priced.delivery,
    total_rs:priced.total,is_test:process.env.ORDER_TEST_MODE==="true"};
  let ins=await db.from("orders").insert(row);
  for(let i=0;i<3&&ins.error?.code==="23505";i++){ref=newRef();row.ref=ref;ins=await db.from("orders").insert(row);} // reference collision: new reference
  if(ins.error?.code==="23505"){const ex=await db.from("orders").select("ref").eq("idempotency_key",d.key).maybeSingle(); if(ex.data) return NextResponse.json({ref:ex.data.ref});} // double-click race
  if(ins.error) console.error("[orders] insert failed:",ins.error.code,ins.error.message,ins.error.hint,ins.error.code==="42501"?"(permission denied: SUPABASE_SERVICE_ROLE_KEY is probably the anon key)":"");  // no customer data logged
  if(ins.error) return NextResponse.json({error:"We could not save your order. Nothing was placed. Please try again or WhatsApp us."},{status:500});
  hits.set(ip,[...recent,now]); // only saved orders count toward the limit (mobile networks share IPs)
  const n=await notify({ref,name:d.name,phone:d.phone,email:d.email,city:d.city,area:d.area,address:d.address,items:priced.items,subtotal:priced.subtotal,delivery:priced.delivery,total:priced.total,type:priced.type});
  await db.from("orders").update({email_status:n.email,whatsapp_status:n.wa,notify_error:n.err}).eq("ref",ref);
  return NextResponse.json({ref});
}
