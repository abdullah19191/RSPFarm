"use client";
import Link from "next/link"; import Image from "next/image"; import { useState } from "react";
import { Product, purchasable, rs } from "@/lib/catalog"; import { useCart } from "./CartProvider";
export default function ProductCard({p}:{p:Product}){const {add}=useCart(); const ok=purchasable(p); const [added,setAdded]=useState(false);
 return(<article className="flex flex-col rounded-2xl bg-white border border-beige overflow-hidden">
  <Link href={`/product/${p.slug}`} className="relative aspect-square bg-white overflow-hidden"><Image src={p.image} alt={p.name} fill sizes="(min-width:768px) 33vw,100vw" className="object-cover"/></Link>
  <div className="p-5 flex flex-col gap-2 flex-1">
   {p.trays&&<p className="font-display text-3xl text-forest">{p.trays} trays <span className="text-base text-ink/70 font-body">per month</span></p>}
   <h3 className="font-semibold">{p.name}</h3><p className="text-sm text-ink/75">{p.description}</p>
   <div className="mt-auto pt-3">
    {ok?<><p className="flex items-baseline gap-2">{p.regularRs&&<s className="text-ink/50 text-sm">{rs(p.regularRs)}</s>}<b className="text-xl text-forest">{rs(p.priceRs!)}</b></p>
      {p.regularRs&&<p className="text-sm text-gold font-semibold">You save {rs(p.regularRs-p.priceRs!)}</p>}</>
     :<p className="font-semibold text-ink/60">Price Coming Soon</p>}
    <div className="mt-3 flex gap-2">
     <button disabled={!ok} onClick={()=>{add(p.id);setAdded(true);}} className="flex-1 rounded-full bg-forest text-cream py-2.5 disabled:bg-beige disabled:text-ink/40">{ok?"Add to Cart":"Not yet available"}</button>
     <Link href={`/product/${p.slug}`} className="rounded-full border border-forest/30 px-4 py-2.5 text-sm">Details</Link></div>
    {added&&<p role="status" className="mt-3 flex items-center justify-between rounded-lg bg-beige px-3 py-2 text-sm"><span>✓ Added to cart</span><Link href="/cart" className="font-semibold text-forest underline">View Cart</Link></p>}</div></div></article>);}
