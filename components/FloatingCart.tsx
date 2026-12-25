"use client"; import Link from "next/link"; import { usePathname } from "next/navigation"; import { useCart } from "./CartProvider"; import { rs } from "@/lib/catalog";
export default function FloatingCart(){const {count,subtotal}=useCart();const p=usePathname();
 if(!count||/^\/(cart|checkout|order)/.test(p)) return null;
 return <Link data-clarity-unmask="true" href="/cart" className="hidden md:block fixed z-50 bottom-4 left-4 right-28 sm:right-auto sm:left-1/2 sm:-translate-x-1/2 rounded-full bg-forest text-cream px-6 py-3.5 text-center font-semibold shadow-xl ring-2 ring-gold">View Cart · {count} {count===1?"Item":"Items"} · {rs(subtotal)}</Link>;}
