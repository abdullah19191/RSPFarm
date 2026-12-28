"use client"; import Link from "next/link"; import { usePathname } from "next/navigation"; import { useCart } from "./CartProvider"; import { rs } from "@/lib/catalog"; import { deliveryFor } from "@/lib/pricing";
// Mobile only (md:hidden). Every order goes through the website form, so this bar never sends people straight to WhatsApp.
// Empty cart: "Order now" jumps to the egg packs. With items: one full-width button straight to checkout.
export default function BottomBar(){const {count,subtotal,lines}=useCart();const p=usePathname(); if(p.startsWith("/checkout")||p.startsWith("/order-sent")) return null;
 const price=rs(subtotal+(count>0?deliveryFor(lines.map((l:any)=>l.id)):0)).replace(" ","\u00a0"); const items=`${count}\u00a0${count===1?"item":"items"}`;
 return(<div data-clarity-unmask="true" className="md:hidden"><div aria-hidden className="h-[calc(84px+env(safe-area-inset-bottom))]"/>
  <div className="fixed inset-x-0 bottom-0 z-50 border-t border-beige bg-cream px-4 pt-2.5" style={{paddingBottom:"calc(10px + env(safe-area-inset-bottom))"}}>{count>0
   ?<Link href="/checkout" className="flex min-h-12 w-full items-center justify-center whitespace-nowrap rounded-full bg-forest px-3 text-[15px] font-semibold text-cream">Checkout&nbsp;·&nbsp;{items}&nbsp;·&nbsp;{price}</Link>
   :<Link href="/shop?pick=1" data-pick-pack className="flex min-h-12 w-full flex-col items-center justify-center rounded-full bg-forest px-3 py-1.5 text-cream"><span className="text-base font-semibold leading-tight">Order now</span><span className="text-[11px] leading-tight text-cream/85">Free delivery on 12 and 30 eggs</span></Link>}</div></div>);}
