"use client"; import { useEffect, useState } from "react"; import { trackViewProduct } from "@/lib/track"; import { useCart } from "@/components/CartProvider"; import Link from "next/link";
export default function AddBox({id,ok,plan}:{id:string;ok:boolean;plan?:boolean}){const {add}=useCart();const [q,setQ]=useState(1);const [done,setDone]=useState(false);
 useEffect(()=>{trackViewProduct(id);},[id]);
 return(<div className="mt-6"><div className="flex items-center gap-3">
 {!plan&&<><button aria-label="Decrease" onClick={()=>setQ(Math.max(1,q-1))} className="h-10 w-10 rounded-full border">−</button><span className="w-6 text-center">{q}</span><button aria-label="Increase" onClick={()=>setQ(Math.min(20,q+1))} className="h-10 w-10 rounded-full border">+</button></>}
 <button disabled={!ok} onClick={()=>{add(id,q);setDone(true);}} className="rounded-full bg-forest text-cream px-8 py-3 disabled:bg-beige disabled:text-ink/40">{plan?"Select Plan":"Add to Cart"}</button></div>
 {done&&<p role="status" className="mt-3 text-sm">Added. <Link href="/cart" className="underline">View cart</Link></p>}</div>);}
