import Link from "next/link"; import ProductCard from "@/components/ProductCard"; import { PRODUCTS } from "@/lib/catalog"; export const metadata={title:"Shop"};
export default function Shop(){return(<div className="mx-auto max-w-6xl px-4 py-10"><h1 className="font-display text-4xl text-forest">Shop</h1>
<section id="eggs" className="mt-14 scroll-mt-24"><h2 className="font-display text-3xl text-forest">Desi Golden Misri egg packs</h2><div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{PRODUCTS.filter(p=>p.category==="eggs").map(p=><ProductCard key={p.id} p={p}/>)}</div></section>
<p className="mt-10">Want eggs every week? <Link href="/subscriptions" className="font-semibold text-forest underline">See Subscription Plans</Link>.</p>
<p className="mt-2 text-sm text-ink/70">We deliver in Karachi only. Delivery charges depend on your area and are confirmed on WhatsApp before dispatch.</p></div>);}
