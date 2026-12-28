"use client";
import Link from "next/link"; import { useEffect, useRef } from "react"; import { usePathname } from "next/navigation"; import { useCart } from "./CartProvider"; import { PHONE_DISPLAY, DELIVERY_DAYS } from "@/lib/catalog";
const nav=[["/","Home"],["/shop","Shop"],["/subscriptions","Subscription Plans"],["/#farm","Our Farm"],["/#contact","Contact"]];
export default function Header(){const {count}=useCart();
 const menu=useRef<HTMLDetailsElement>(null); const path=usePathname(); const close=()=>{menu.current?.removeAttribute("open");};
 useEffect(close,[path]); // closes after any route change
 useEffect(()=>{ // closes on a tap outside the menu, or Escape
  const outside=(e:Event)=>{const m=menu.current; if(m?.open&&!m.contains(e.target as Node)) close();};
  const esc=(e:KeyboardEvent)=>{if(e.key==="Escape")close();};
  document.addEventListener("pointerdown",outside); document.addEventListener("keydown",esc);
  return()=>{document.removeEventListener("pointerdown",outside);document.removeEventListener("keydown",esc);};},[]);
 return(
<header data-clarity-unmask="true" className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-beige">
 <a href="tel:+923314497788" className="block bg-forest py-1 text-center text-xs font-medium text-cream">Call or WhatsApp: {PHONE_DISPLAY}{DELIVERY_DAYS.length>0&&<> · Delivery {DELIVERY_DAYS.map(d=>d.slice(0,3)).join(" & ")}</>}</a>
 <div className="mx-auto max-w-6xl flex items-center justify-between px-4 h-14 md:h-16">
  <Link href="/" className="font-display text-xl text-forest leading-none">R&amp;S Poultry<span className="block text-[11px] tracking-wide text-gold font-body">Family Farm</span></Link>
  <nav className="hidden md:flex gap-6 text-sm">{nav.map(([h,l])=><Link key={l} href={h} className="hover:text-forest">{l}</Link>)}</nav>
  <div className="flex items-center gap-2">
   <Link href="/cart" aria-label={`Cart, ${count} items`} className={`relative flex items-center gap-1.5 rounded-full px-3 py-2 ${count?"bg-forest text-cream":"border border-forest/30 text-forest"}`}>
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M3 4h2l2.4 11h10.2L20 7H6"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/></svg>
    <span className="text-sm font-semibold">{count?`${count}`:"Cart"}</span></Link>
   {count>0?<Link href="/cart" className="hidden sm:block rounded-full bg-gold text-ink px-5 py-2 text-sm font-semibold">Checkout</Link>
    :<Link href="/shop#eggs" className="hidden sm:block rounded-full bg-forest text-cream px-5 py-2 text-sm font-semibold">Order Now</Link>}
   <details ref={menu} className="md:hidden relative"><summary className="list-none cursor-pointer px-2 py-2">Menu</summary>
    <div className="absolute right-0 mt-2 w-56 rounded-lg bg-white shadow-lg border border-beige p-2">{nav.map(([h,l])=><Link key={l} href={h} onClick={close} className="block px-3 py-2.5">{l}</Link>)}<Link href={count?"/cart":"/shop#eggs"} onClick={close} className="block px-3 py-2.5 font-semibold text-forest">{count?"Checkout":"Order Now"}</Link></div></details>
  </div></div></header>);}
