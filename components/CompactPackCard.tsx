"use client";
import Link from "next/link"; import Image from "next/image"; import { useState } from "react"; import { Product, rs } from "@/lib/catalog"; import { useCart } from "./CartProvider";
// Compact horizontal card for the mobile Shop page.
export default function CompactPackCard({p}:{p:Product}){const {add}=useCart();const [added,setAdded]=useState(false);const href=`/product/${p.slug}`;const hi=p.id==="egg-12";
 return(<article data-pack-card={p.id} data-clarity-unmask="true" className={`relative flex gap-3 rounded-2xl bg-white p-3 ${hi?"border-2 border-gold":"border border-beige"}`}>
  {p.badge&&<span className={`absolute -top-2.5 left-3 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${hi?"bg-gold text-ink":"bg-forest text-cream"}`}>{p.badge}</span>}
  <Link href={href} className="relative h-[88px] w-[88px] shrink-0 overflow-hidden rounded-xl bg-white min-[380px]:h-24 min-[380px]:w-24"><Image src={p.image} alt={p.name} fill sizes="96px" priority={hi} className="object-cover"/></Link>
  <div className="flex min-w-0 flex-1 flex-col justify-center">
   <h3 className="font-semibold leading-tight"><Link href={href}>{p.name}</Link></h3><p className="text-xs text-ink/70">{p.sub}</p>
   <div className="mt-1.5 flex flex-wrap items-end justify-between gap-x-2 gap-y-1.5"><div className="min-w-0"><b className="whitespace-nowrap text-lg text-forest">{rs(p.priceRs!)}</b>
    {added?<p role="status" className="text-xs">✓ Added · <Link href="/cart" className="font-semibold text-forest underline">View cart</Link></p>:<Link href={href} className="block text-xs underline">Details</Link>}</div>
    <button onClick={()=>{add(p.id);setAdded(true);}} className="ml-auto min-h-11 whitespace-nowrap rounded-full bg-forest px-4 text-sm font-semibold text-cream">Add to cart</button></div></div></article>);}
