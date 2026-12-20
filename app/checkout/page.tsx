"use client"; import { useRef, useState } from "react"; import { useRouter } from "next/navigation"; import Link from "next/link"; import { normalizePk } from "@/lib/phone"; import { deliveryFor } from "@/lib/pricing";
import { useCart } from "@/components/CartProvider"; import { byId, rs, waLink } from "@/lib/catalog";
const F=({n,l,req=true,t="text",err}:{n:string;l:string;req?:boolean;t?:string;err?:string[]})=><label className="block text-sm">{l}{req&&" *"}<input name={n} type={t} required={req} className="mt-1 w-full rounded-lg border border-beige bg-white px-3 py-2.5"/>{err&&<span className="text-red-700 text-xs">{err[0]}</span>}</label>;
export default function Checkout(){const {lines,subtotal,clear,ready}=useCart();const r=useRouter();const key=useRef("");
 const [busy,setBusy]=useState(false);const [error,setError]=useState("");const [fe,setFe]=useState<Record<string,string[]>>({});
 if(!ready) return <p className="p-10">Loading…</p>;
 if(!lines.length) return <div className="p-16 text-center"><p>Your cart is empty.</p><Link className="underline" href="/shop">Back to shop</Link></div>;
 const del=deliveryFor(lines.map((l:any)=>l.id)); const hasPlan=lines.some((l:any)=>l.id.startsWith("plan-"));
 async function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault(); if(busy)return; setBusy(true);setError("");setFe({});
  const f=Object.fromEntries(new FormData(e.currentTarget)) as Record<string,string>;
  const bad:Record<string,string[]>={}; for(const k of ["phone","whatsapp"]){const n=normalizePk(f[k]||""); if(!n) bad[k]=["Enter a mobile number like 0300 1234567"]; else f[k]=n;}
  if(Object.keys(bad).length){setFe(bad);setBusy(false);return;}
  key.current=key.current||crypto.randomUUID();
  const res=await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...f,key:key.current,lines:lines.map((l:any)=>({id:l.id,qty:l.qty}))})}).catch(()=>null);
  const j=await res?.json().catch(()=>null);
  if(res?.ok&&j?.ref){clear();r.push(`/order/${j.ref}`);return;}
  setError(j?.error||"Something went wrong. Your order was not placed.");setFe(j?.fields||{});setBusy(false);}
 return(<div className="mx-auto max-w-5xl px-4 py-10 grid gap-10 md:grid-cols-[1fr_340px]"><form onSubmit={submit} className="space-y-4"><h1 className="font-display text-3xl text-forest">Checkout</h1>
  <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden/>
  <F n="name" l="Full name" err={fe.name}/><F n="phone" l="Mobile number" t="tel" err={fe.phone}/><F n="whatsapp" l="WhatsApp number" t="tel" err={fe.whatsapp}/><F n="email" l="Email (optional)" req={false} t="email" err={fe.email}/>
  <label className="block text-sm">City<input name="city" value="Karachi" readOnly className="mt-1 w-full rounded-lg border border-beige bg-cream px-3 py-2.5"/><span className="text-xs text-ink/60">We deliver in Karachi only.</span></label>
  <F n="area" l="Area" err={fe.area}/><F n="address" l="Complete delivery address" err={fe.address}/><F n="landmark" l="Nearby landmark (optional)" req={false}/><F n="instructions" l="Delivery instructions (optional)" req={false}/>
  <p className="rounded-lg bg-beige p-3 text-sm">Payment method: <b>Cash on Delivery</b>. Pay when your order arrives.</p>
  {error&&<p role="alert" className="text-red-700">{error} <a className="underline" href={waLink()}>Order on WhatsApp instead</a></p>}
  <button disabled={busy} className="w-full rounded-full bg-forest text-cream py-3.5 font-semibold disabled:opacity-60">{busy?"Placing order…":"Place Order"}</button></form>
  <aside className="h-fit rounded-2xl bg-white border border-beige p-5"><h2 className="font-semibold">Order summary</h2><ul className="mt-3 space-y-2 text-sm">{lines.map((l:any)=>{const p=byId(l.id)!;return <li key={l.id} className="flex justify-between gap-2"><span>{p.name} × {l.qty}{p.category==="subscription"&&" (weekly plan)"}</span><span>{rs(p.priceRs!*l.qty)}</span></li>;})}</ul>
  <p className="mt-4 flex justify-between"><span>Subtotal</span><b>{rs(subtotal)}</b></p><p className="text-sm text-ink/70 mt-1">{del===0?"Delivery: Free.":"Delivery charges depend on your area and will be confirmed on WhatsApp before dispatch."}{hasPlan&&" Weekly plans are paid in cash at each delivery, with no automatic billing. We confirm your weekly delivery day on WhatsApp."}</p></aside></div>);}
