import ProductCard from "@/components/ProductCard"; import { PRODUCTS } from "@/lib/catalog"; export const metadata={title:"Shop"};
const Sec=({id,t,sub,c}:{id:string;t:string;sub?:string;c:string})=><section id={id} className="mt-14 scroll-mt-24"><h2 className="font-display text-3xl text-forest">{t}</h2>{sub&&<p className="mt-2 max-w-2xl text-ink/80">{sub}</p>}<div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{PRODUCTS.filter(p=>p.category===c).map(p=><ProductCard key={p.id} p={p}/>)}</div></section>;
export default function Shop(){return(<div className="mx-auto max-w-6xl px-4 py-10"><h1 className="font-display text-4xl text-forest">Shop</h1>
<Sec id="eggs" t="Desi Golden Misri egg packs" c="eggs"/>
<Sec id="subscriptions" t="Monthly subscription plans" sub="These are monthly plans, not automatic billing. Deliveries are arranged weekly on a schedule we agree with you on WhatsApp. Payment is Cash on Delivery and nothing renews without your consent." c="subscription"/>
<Sec id="trays" t="Egg trays" c="tray"/></div>);}
