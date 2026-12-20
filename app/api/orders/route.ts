import { NextResponse } from "next/server"; import { z } from "zod";
import { priceOrder } from "@/lib/pricing"; import { normalizePk } from "@/lib/phone"; import { DELIVERY_DAYS, WA, waLink } from "@/lib/catalog";
import { buildOrder } from "@/lib/orderMessage"; import { sendOrderEmail } from "@/lib/email";
export const runtime="nodejs";
// No database: the order is validated and priced here, then handed to WhatsApp (prefilled link) or email. Nothing is stored.
const hits=new Map<string,number[]>(); const clean=(s:string)=>s.replace(/[<>]/g,"").trim(); const MOB="Enter a mobile number like 0300 1234567";
const phone=z.string().transform(v=>normalizePk(v)).refine(v=>v!==null,MOB).transform(v=>v as string);
const optPhone=z.string().optional().default("").transform(v=>v.trim()===""?"":normalizePk(v)).refine(v=>v!==null,MOB).transform(v=>v as string);
const schema=z.object({channel:z.enum(["whatsapp","email"]),website:z.string().max(0).optional(),
 name:z.string().regex(/^[\p{L}][\p{L} .'-]{1,78}$/u,"Enter your full name").transform(clean),phone,whatsapp:optPhone,
 email:z.string().email().optional().or(z.literal("")),city:z.string().refine(v=>v.trim().toLowerCase()==="karachi","We deliver in Karachi only"),
 area:z.string().min(2,"Enter your area").max(80).transform(clean),address:z.string().min(10,"Enter your complete delivery address").max(300).transform(clean),
 landmark:z.string().max(120).optional().transform(v=>v?clean(v):v),instructions:z.string().max(300).optional().transform(v=>v?clean(v):v),
 deliveryDay:z.string().max(20).optional(),lines:z.array(z.object({id:z.string(),qty:z.number()})).min(1).max(10)});
export async function POST(req:Request){
 const parsed=schema.safeParse(await req.json().catch(()=>null));
 if(!parsed.success) return NextResponse.json({error:"Please check your details.",fields:parsed.error.flatten().fieldErrors},{status:400});
 const d=parsed.data; let priced; try{priced=priceOrder(d.lines);}catch(e:any){return NextResponse.json({error:e.message},{status:400});}
 const hasPlan=priced.items.some(i=>i.category==="subscription");
 if(hasPlan){
  if(!DELIVERY_DAYS.length) return NextResponse.json({error:"Please contact us on WhatsApp to arrange your weekly delivery day.",waUrl:waLink("Assalam o Alaikum, I would like to start a weekly plan. Which delivery days are available?")},{status:400});
  if(!d.deliveryDay||!DELIVERY_DAYS.includes(d.deliveryDay)) return NextResponse.json({error:"Choose your weekly delivery day.",fields:{deliveryDay:["Choose your weekly delivery day"]}},{status:400});}
 const ref=`RS-${new Date().toISOString().slice(2,10).replace(/-/g,"")}-${Math.random().toString(36).slice(2,6).toUpperCase()}`;
 const {text,html,subject}=buildOrder({ref,name:d.name,phone:d.phone,whatsapp:d.whatsapp||d.phone,email:d.email||undefined,area:d.area,address:d.address,landmark:d.landmark,instructions:d.instructions,
  deliveryDay:hasPlan?d.deliveryDay:undefined,items:priced.items,subtotal:priced.subtotal,delivery:priced.delivery,total:priced.total});
 const waUrl=`https://wa.me/${WA}?text=${encodeURIComponent(text)}`; const summary={ref,subtotal:priced.subtotal,delivery:priced.delivery,total:priced.total};
 if(d.channel==="whatsapp") return NextResponse.json({...summary,channel:"whatsapp",waUrl,message:text});
 const ip=req.headers.get("x-forwarded-for")?.split(",")[0]??"x"; const now=Date.now(); const recent=(hits.get(ip)??[]).filter(t=>now-t<600000);
 if(recent.length>=10) return NextResponse.json({error:"Too many orders from this connection. Please send it on WhatsApp.",waUrl,message:text,ref},{status:429});
 const r=await sendOrderEmail({subject,text,html,replyTo:d.email||undefined});
 if(!r.ok){console.error("[orders] email not sent:",r.reason); // reason only; no customer data
  return NextResponse.json({error:"We couldn't send your order by email. Please send it on WhatsApp instead. Your order message is ready.",waUrl,message:text,ref},{status:502});}
 hits.set(ip,[...recent,now]); return NextResponse.json({...summary,channel:"email"});
}
