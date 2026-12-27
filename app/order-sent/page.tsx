"use client"; import { useEffect, useState } from "react"; import Link from "next/link"; import { useCart } from "@/components/CartProvider"; import { rs, waLink } from "@/lib/catalog"; import { trackOrderSentConfirmed } from "@/lib/track";
type O={ref:string;waUrl:string;message:string;delivery:number|null;total:number;saved?:boolean};
export default function Sent(){const {clear}=useCart();const [o,setO]=useState<O|null|undefined>(undefined);const [done,setDone]=useState(false);const [copied,setCopied]=useState(false);
 useEffect(()=>{let v:O|null=null;try{const raw=sessionStorage.getItem("rs-order");v=raw?JSON.parse(raw):null;}catch{} setO(v);
  if(v?.waUrl){try{if(sessionStorage.getItem("rs-order-opened")!==v.ref){sessionStorage.setItem("rs-order-opened",v.ref);setTimeout(()=>{window.location.href=v!.waUrl;},500);}}catch{}}},[]);
 if(o===undefined) return <p className="p-10">Loading…</p>;
 if(!o) return <div className="mx-auto max-w-xl px-4 py-20 text-center"><h1 className="font-display text-3xl text-forest">No recent order</h1><Link href="/shop#eggs" className="mt-6 inline-block rounded-full bg-forest px-7 py-3 text-cream">Shop Fresh Eggs</Link></div>;
 const totals=<p data-clarity-unmask="true" className="mt-4">Order reference <b>{o.ref}</b><br/>Total <b>{rs(o.total)}</b>{o.delivery===null?" before delivery charge (confirmed on WhatsApp)":o.delivery===0?" (free delivery)":` (includes ${rs(o.delivery)} delivery)`} · Cash on Delivery</p>;
 const number=<p className="mt-4 text-sm">WhatsApp: <a className="font-semibold underline" href={waLink()}>+92 331 4497788</a></p>;
 // Saved to the Google Sheet + email: the order is placed. WhatsApp is only for quick confirmation, and the cart is emptied.
 if(o.saved) return <SavedOrder o={o} totals={totals} number={number} clear={clear}/>;
 if(done) return <div className="mx-auto max-w-xl px-4 py-14"><h1 className="font-display text-3xl text-forest">Thank you</h1><p className="mt-2">We'll confirm your order with you on WhatsApp. If you haven't pressed Send yet, please open WhatsApp again below.</p>{totals}{number}
  <div className="mt-8 flex gap-3"><a href={o.waUrl} className="rounded-full bg-forest px-6 py-3 text-cream">Open WhatsApp</a><Link href="/shop#eggs" className="rounded-full border px-6 py-3">Keep shopping</Link></div></div>;
 return <div className="mx-auto max-w-xl px-4 py-14"><h1 className="font-display text-3xl text-forest">One last step: send your order on WhatsApp</h1>
  <p className="mt-2">Your order is ready in WhatsApp. <b>It isn't placed until you press Send.</b> WhatsApp should open in a moment.</p>{totals}{number}
  <div className="mt-6 space-y-3"><a href={o.waUrl} className="flex min-h-12 items-center justify-center rounded-full bg-forest px-6 py-3 font-semibold text-cream">Open WhatsApp</a>
   <button onClick={async()=>{try{await navigator.clipboard.writeText(o.message||"");setCopied(true);}catch{}}} className="min-h-12 w-full rounded-full border-2 border-forest px-6 py-3 font-semibold text-forest">{copied?"Copied. Paste it in WhatsApp":"Copy order message"}</button>
   <button onClick={()=>{trackOrderSentConfirmed(o.ref,o.total);clear();try{sessionStorage.removeItem("rs-order-opened");}catch{} setDone(true);}} className="min-h-12 w-full rounded-full px-6 py-3 underline">I've sent my order</button></div></div>;}

function SavedOrder({o,totals,number,clear}:{o:O;totals:JSX.Element;number:JSX.Element;clear:()=>void}){
 useEffect(()=>{clear();},[]); // eslint-disable-line react-hooks/exhaustive-deps
 return <div className="mx-auto max-w-xl px-4 py-14"><h1 className="font-display text-3xl text-forest">Order received</h1>
  <p className="mt-2">Thank you. Your order is saved and we will contact you to confirm delivery. WhatsApp should open in a moment so you can send it to us for a quicker confirmation.</p>{totals}{number}
  <div className="mt-6 space-y-3"><a href={o.waUrl} className="flex min-h-12 items-center justify-center rounded-full bg-forest px-6 py-3 font-semibold text-cream">Send on WhatsApp for quick confirmation</a>
   <Link href="/shop#eggs" className="flex min-h-12 items-center justify-center rounded-full border-2 border-forest px-6 py-3 font-semibold text-forest">Keep shopping</Link></div></div>;}
