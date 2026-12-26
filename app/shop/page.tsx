import Link from "next/link"; import WhyDifferent from "@/components/WhyDifferent"; import Reviews from "@/components/Reviews"; import ProductCard from "@/components/ProductCard"; import CompactPackCard from "@/components/CompactPackCard"; import { PRODUCTS } from "@/lib/catalog"; export const metadata={title:"Shop"};
const chips=["Free-roaming desi hens","No antibiotics or hormones","Collected daily","Cash on Delivery","Karachi delivery"];
const packs=["egg-12","egg-6","egg-30"].map(id=>PRODUCTS.find(p=>p.id===id)!);
export default function Shop(){return(<div className="mx-auto max-w-6xl px-4 pb-10 pt-3 md:py-10">
 <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:px-0 [scrollbar-width:none]">{chips.map(c=><span key={c} className="shrink-0 whitespace-nowrap rounded-full bg-gold/20 px-3 py-1.5 text-xs font-medium text-forest">{c}</span>)}</div>
 <h1 className="mt-3 font-display text-2xl text-forest md:mt-8 md:text-4xl">Shop desi eggs</h1>
 <p className="mt-1 text-sm text-ink/80 md:text-base">Straight from our farm in Karachi. Order here or on WhatsApp.</p>
 <section id="eggs" className="mt-4 scroll-mt-20 md:mt-10"><h2 className="font-display text-xl text-forest md:text-3xl">Egg packs</h2>
  <div className="mt-4 space-y-4 md:hidden">{packs.map(p=><CompactPackCard key={p.id} p={p}/>)}</div>
  <div className="mt-6 hidden gap-6 md:grid md:grid-cols-3">{packs.map(p=><ProductCard key={p.id} p={p}/>)}</div></section>
 <Reviews/>
 <section className="mt-10"><h2 className="font-display text-xl text-forest md:text-3xl">Weekly home plans</h2><p className="mt-1 text-sm text-ink/80 md:text-base">Fresh eggs on a fixed day every week. Pay cash at each delivery. No automatic billing.</p>
  <Link href="/subscriptions" className="mt-3 inline-block rounded-full bg-forest px-6 py-3 text-cream">See Subscription Plans</Link></section>
 <p className="mt-8 text-sm text-ink/70">We deliver in Karachi only. Delivery is Rs. 200 anywhere in Karachi.</p><WhyDifferent/></div>);}
