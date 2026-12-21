import "./globals.css"; import type { Metadata } from "next"; import { Fraunces, Hanken_Grotesk } from "next/font/google";
import Link from "next/link"; import CartProvider from "@/components/CartProvider"; import Header from "@/components/Header"; import Reveal from "@/components/Reveal"; import FloatingCart from "@/components/FloatingCart"; import BottomBar from "@/components/BottomBar"; import { waLink } from "@/lib/catalog";
const display=Fraunces({subsets:["latin"],variable:"--font-display"}); const body=Hanken_Grotesk({subsets:["latin"],variable:"--font-body"});
export const metadata:Metadata={title:{default:"R&S Poultry Family Farm — Desi Golden Misri Eggs",template:"%s | R&S Poultry Family Farm"},
 description:"Order freshly collected Desi Golden Misri eggs from R&S Poultry Family Farm. Cash on delivery in Karachi.",metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000")};
export default function RootLayout({children}:{children:React.ReactNode}){return(
<html lang="en" className={`${display.variable} ${body.variable}`}><body className="font-body"><CartProvider><Header/><main>{children}</main>
<footer className="mt-24 bg-forest text-cream"><div className="mx-auto max-w-6xl px-4 pt-12 pb-12 md:pb-28 grid gap-8 md:grid-cols-3">
 <div><p className="font-display text-2xl">R&amp;S Poultry Family Farm</p><p className="mt-2 text-cream/80">Freshness from Our Farm to Your Family.</p></div>
 <nav className="grid gap-2 text-sm"><Link href="/shop">Shop</Link><Link href="/subscriptions">Subscription Plans</Link><Link href="/#faq">FAQs</Link></nav>
 <p className="text-sm">WhatsApp: <a className="underline" href={waLink()}>+92 331 4497788</a></p></div></footer>
<a href={waLink()} aria-label="Chat on WhatsApp" className="hidden md:block fixed bottom-4 right-4 z-50 rounded-full bg-[#25D366] text-white px-5 py-3 shadow-lg text-sm font-semibold">WhatsApp</a>
<Reveal/><FloatingCart/><BottomBar/></CartProvider></body></html>);}
