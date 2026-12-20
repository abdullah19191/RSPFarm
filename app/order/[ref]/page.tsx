import { notFound } from "next/navigation"; import Link from "next/link"; import { serverDb } from "@/lib/supabase"; import { rs, waLink } from "@/lib/catalog";
export const dynamic="force-dynamic"; export const metadata={title:"Order received",robots:{index:false}};
export default async function Page({params}:{params:{ref:string}}){
 const {data:o}=await serverDb().from("orders").select("ref,items,subtotal_rs,delivery_rs,total_rs,order_type,city").eq("ref",params.ref).maybeSingle(); if(!o) notFound();
 return(<div className="mx-auto max-w-xl px-4 py-14"><h1 className="font-display text-3xl text-forest">Order received</h1><p className="mt-2">Your order reference is <b>{o.ref}</b>. We will contact you to confirm your order and delivery.</p>
 <ul className="mt-6 divide-y divide-beige">{(o.items as any[]).map(i=><li key={i.id} className="py-2 flex justify-between"><span>{i.name} × {i.qty}</span><span>{rs(i.line_rs)}</span></li>)}</ul>
 <p className="mt-4 flex justify-between">Subtotal <b>{rs(o.subtotal_rs)}</b></p><p className="flex justify-between">Delivery <b>{o.delivery_rs===null?"To be confirmed":rs(o.delivery_rs)}</b></p><p className="flex justify-between text-lg">Total <b>{rs(o.total_rs)}</b></p><p className="text-sm mt-1">Payment: Cash on Delivery</p>
 {o.order_type!=="one_time"&&<p className="mt-4 rounded-lg bg-beige p-3 text-sm">Subscription: we will message you to agree your weekly delivery schedule.</p>}
 <div className="mt-8 flex gap-3"><a href={waLink(`Assalam o Alaikum, my order reference is ${o.ref}.`)} className="rounded-full bg-forest text-cream px-6 py-3">Message us on WhatsApp</a><Link href="/shop" className="rounded-full border px-6 py-3">Keep shopping</Link></div></div>);}
