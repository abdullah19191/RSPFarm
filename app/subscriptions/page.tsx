import ProductCard from "@/components/ProductCard"; import { PRODUCTS } from "@/lib/catalog"; export const metadata={title:"Subscription Plans"};
export default function Page(){return(<div className="mx-auto max-w-6xl px-4 py-10"><h1 className="font-display text-4xl text-forest">Subscription Plans</h1>
<p className="mt-2 max-w-2xl text-ink/80">Fresh eggs delivered every week. Pay cash at each delivery. There is no automatic billing, and nothing renews without your consent. We confirm your weekly delivery day with you on WhatsApp.</p>
<div className="mt-8 grid gap-6 sm:grid-cols-2">{PRODUCTS.filter(p=>p.category==="subscription").map(p=><ProductCard key={p.id} p={p}/>)}</div>
<p className="mt-8 text-sm text-ink/70">We deliver in Karachi only. Weekly Dozen includes free delivery; Weekly Tray delivery charges depend on your area.</p></div>);}
