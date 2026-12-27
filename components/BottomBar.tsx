"use client"; import Link from "next/link"; import { usePathname } from "next/navigation"; import { useCart } from "./CartProvider"; import { rs, waLink } from "@/lib/catalog"; import { cartWaText } from "@/lib/waOrder";
// Mobile only (md:hidden). Desktop keeps its own floating buttons.
export default function BottomBar(){const {count,subtotal,lines}=useCart();const p=usePathname(); if(p.startsWith("/checkout")) return null;
 const price=rs(subtotal).replace(" ","\u00a0"); const items=`${count}\u00a0${count===1?"item":"items"}`;
 return(<div data-clarity-unmask="true" className="md:hidden"><div aria-hidden className="h-[calc(84px+env(safe-area-inset-bottom))]"/>
  <div className="fixed inset-x-0 bottom-0 z-50 border-t border-beige bg-cream px-4 pt-2.5" style={{paddingBottom:"calc(10px + env(safe-area-inset-bottom))"}}><div className="flex gap-2">{count>0?<>
   <Link href="/cart" className="flex min-h-12 min-w-0 flex-1 items-center justify-center whitespace-nowrap rounded-full bg-forest px-3 text-[13px] font-semibold text-cream min-[400px]:text-sm"><span className="min-[400px]:hidden">Cart&nbsp;·&nbsp;</span><span className="hidden min-[400px]:inline">View&nbsp;cart&nbsp;·&nbsp;</span>{items}&nbsp;·&nbsp;{price}</Link>
   <a href={waLink(cartWaText(lines))} data-wa-source="Bottom bar: WhatsApp (with cart)" className="flex min-h-12 w-[104px] shrink-0 items-center justify-center rounded-full border-2 border-forest bg-white text-sm font-semibold text-forest">WhatsApp</a></>
   :<a href={waLink()} data-wa-source="Bottom bar: Order on WhatsApp" className="flex min-h-12 w-full items-center justify-center rounded-full bg-forest text-base font-semibold text-cream">Order on WhatsApp</a>}</div></div></div>);}
