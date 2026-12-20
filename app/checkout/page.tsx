"use client"; import { useRef, useState } from "react"; import { useRouter } from "next/navigation"; import Link from "next/link";
import { useCart } from "@/components/CartProvider"; import { byId, rs, waLink, DELIVERY_DAYS } from "@/lib/catalog"; import { normalizePk } from "@/lib/phone"; import { deliveryFor } from "@/lib/pricing";
const MOB="Enter a mobile number like 0300 1234567";
const F=({n,l,req=true,t="text",ac,err}:{n:string;l:string;req?:boolean;t?:string;ac?:string;err?:string[]})=><label className="block text-sm">{l}{req&&" *"}<input name={n} type={t} required={req} autoComplete={ac} inputMode={t==="tel"?"tel":undefined} className="mt-1 min-h-11 w-full rounded-lg border border-beige bg-white px-3 py-2.5"/>{err&&<span role="alert" className="mt-1 block text-xs text-red-700">{err[0]}</span>}</label>;
export default function Checkout(){const {lines,subtotal,clear,ready}=useCart();const r=useRouter();const ch=useRef<"whatsapp"|"email">("whatsapp");
 const [busy,setBusy]=useState("");const [error,setError]=useState("");const [fallback,setFallback]=useState("");const [fe,setFe]=useState<Record<string,string[]>>({});const [day,setDay]=useState("");
 if(!ready) return <p className="p-10">Loading…</p>;
 if(!lines.length) return <div className="p-16 text-center"><p>Your cart is empty.</p><Link className="underline" href="/shop#eggs">Back to shop</Link></div>;
 const hasPlan=lines.some((l:any)=>byId(l.id)?.category==="subscription"); const del=deliveryFor(lines.map((l:any)=>l.id)); const noDays=hasPlan&&DELIVERY_DAYS.length===0;
 async function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault(); if(busy)return; const channel=ch.current; setError("");setFallback("");setFe({});
  const f=Object.fromEntries(new FormData(e.currentTarget)) as Record<string,string>; const bad:Record<string,string[]>={};
  const p=normalizePk(f.phone||""); if(p) f.phone=p; else bad.phone=[MOB];
  if((f.whatsapp||"").trim()){const w=normalizePk(f.whatsapp); if(w) f.whatsapp=w; else bad.whatsapp=[MOB];}
  if(hasPlan&&!day) bad.deliveryDay=["Choose your weekly delivery day"];
  if(Object.keys(bad).length){setFe(bad);return;}
  setBusy(channel);
  const res=await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...f,channel,deliveryDay:hasPlan?day:undefined,lines:lines.map((l:any)=>({id:l.id,qty:l.qty}))})}).catch(()=>null);
  const j=await res?.json().catch(()=>null);
  if(res?.ok&&j?.ref){try{sessionStorage.setItem("rs-order",JSON.stringify(j));sessionStorage.removeItem("rs-order-opened");}catch{} if(channel==="email") clear(); r.push("/order-sent"); return;}
  setError(j?.error||"Something went wrong. Your order was not sent."); setFallback(j?.waUrl||waLink()); setFe(j?.fields||{}); setBusy("");}
 return(<div className="mx-auto grid max-w-5xl gap-10 px-4 py-10 md:grid-cols-[1fr_340px]"><form onSubmit={submit} noValidate={false} className="space-y-4"><h1 className="font-display text-3xl text-forest">Checkout</h1>
  <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden/>
  <F n="name" l="Full name" ac="name" err={fe.name}/><F n="phone" l="Mobile number" t="tel" ac="tel" err={fe.phone}/><F n="whatsapp" l="WhatsApp number (if different)" req={false} t="tel" ac="tel" err={fe.whatsapp}/><F n="email" l="Email (optional)" req={false} t="email" ac="email" err={fe.email}/>
  <label className="block text-sm">City<input name="city" value="Karachi" readOnly className="mt-1 min-h-11 w-full rounded-lg border border-beige bg-cream px-3 py-2.5"/><span className="text-xs text-ink/60">We deliver in Karachi only.</span></label>
  <F n="area" l="Area" err={fe.area}/><F n="address" l="Complete delivery address" ac="street-address" err={fe.address}/><F n="landmark" l="Nearby landmark (optional)" req={false}/><F n="instructions" l="Delivery instructions (optional)" req={false}/>
  {hasPlan&&(noDays
   ?<div className="rounded-lg bg-beige p-4 text-sm">Weekly delivery days aren't set up yet. Please <a className="font-semibold underline" href={waLink("Assalam o Alaikum, I would like to start a weekly plan. Which delivery days are available?")}>contact us on WhatsApp</a> to arrange your plan.</div>
   :<div role="group" aria-label="Weekly delivery day"><p className="text-sm">Weekly delivery day *</p><div className="mt-2 flex flex-wrap gap-2">{DELIVERY_DAYS.map(d=><button type="button" key={d} aria-pressed={day===d} onClick={()=>setDay(d)} className={`min-h-11 rounded-full border px-5 text-sm font-semibold ${day===d?"border-forest bg-forest text-cream":"border-forest/30 bg-white text-forest"}`}>{d}</button>)}</div>
    <p className="mt-1 text-xs text-ink/70">We deliver on this day every week. We confirm your first delivery on WhatsApp.</p>{fe.deliveryDay&&<p role="alert" className="mt-1 text-xs text-red-700">{fe.deliveryDay[0]}</p>}</div>)}
  <div className="rounded-lg bg-beige p-4"><p className="font-semibold">Cash on Delivery</p><p className="text-sm">Pay when your eggs arrive. Weekly plans are paid at each delivery.</p></div>
  <p className="flex justify-between font-semibold md:hidden"><span>Total{del===null?" (before delivery)":""}</span><span>{rs(subtotal+(del??0))}</span></p>
  {error&&<p role="alert" className="text-red-700">{error}{fe.deliveryDay?null:null}{fallback&&<> <a className="font-semibold underline" href={fallback}>Send on WhatsApp instead</a></>}</p>}
  {!noDays&&<><button onClick={()=>{ch.current="whatsapp";}} disabled={!!busy} className="min-h-12 w-full rounded-full bg-forest py-3.5 font-semibold text-cream disabled:opacity-60">{busy==="whatsapp"?"Preparing your order…":"Send order on WhatsApp"}</button>
   <button onClick={()=>{ch.current="email";}} disabled={!!busy} className="min-h-12 w-full rounded-full border-2 border-forest py-3.5 font-semibold text-forest disabled:opacity-60">{busy==="email"?"Sending…":"Send order by email"}</button>
   <p className="text-xs text-ink/70">WhatsApp opens with your order ready: press Send to place it. Or we email it to the farm for you. Either way, we confirm your order with you on WhatsApp.</p></>}</form>
  <aside className="h-fit rounded-2xl border border-beige bg-white p-5"><h2 className="font-semibold">Order summary</h2><ul className="mt-3 space-y-2 text-sm">{lines.map((l:any)=>{const p=byId(l.id)!;return <li key={l.id} className="flex justify-between gap-2"><span>{p.name} × {l.qty}{p.category==="subscription"&&" (weekly plan)"}</span><span className="whitespace-nowrap">{rs(p.priceRs!*l.qty)}</span></li>;})}</ul>
  <p className="mt-4 flex justify-between"><span>Subtotal</span><b>{rs(subtotal)}</b></p><p className="mt-1 text-sm text-ink/70">{del===0?"Delivery: Free.":"Delivery charges depend on your area and are confirmed on WhatsApp before dispatch."}{hasPlan&&" Weekly plans are paid in cash at each delivery, with no automatic billing."}</p></aside></div>);}
