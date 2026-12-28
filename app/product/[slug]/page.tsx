import { notFound } from "next/navigation"; import ProductCard from "@/components/ProductCard";
import { bySlug, PRODUCTS, rs, waLink, purchasable, GUARANTEE } from "@/lib/catalog"; import AddBox from "./AddBox"; import ZoomImage from "@/components/ZoomImage";
export const generateStaticParams=()=>PRODUCTS.map(p=>({slug:p.slug}));
export function generateMetadata({params}:{params:{slug:string}}){const p=bySlug(params.slug);return{title:p?.name}}
export default function Page({params}:{params:{slug:string}}){const p=bySlug(params.slug); if(!p) notFound();
 const sub=p.category==="subscription";
 return(<div data-clarity-unmask="true" className="mx-auto max-w-6xl px-4 py-10"><div className="grid gap-10 md:grid-cols-2">
  <div><ZoomImage src={p.image} alt={p.name}/></div>
  <div><p className="text-sm font-semibold text-gold">{sub?"Weekly plan":"One-time purchase"}</p><h1 className="font-display text-3xl text-forest mt-1">{p.name}</h1>
   {sub&&<p className="font-display text-5xl mt-3">{p.eggs} eggs <span className="text-lg font-body">per week</span></p>}
   <p className="mt-4">{p.description}</p>
   {purchasable(p)?<p className="mt-4 flex items-baseline gap-3"><b className="text-3xl text-forest">{rs(p.priceRs!)}</b>{sub&&<span className="text-ink/70">per week</span>}</p>:<p className="mt-4 font-semibold">Price Coming Soon</p>}
   <p className="mt-2 text-sm">{purchasable(p)?"Available":"Not yet available to order"}</p>
   {purchasable(p)&&GUARANTEE&&<p className="mt-2 text-sm font-semibold text-forest">✓ {GUARANTEE}</p>}
   {sub&&<p className="mt-4 rounded-lg bg-beige p-4 text-sm">Delivered weekly. Pay cash at each delivery. There is no automatic billing or renewal. We confirm your delivery day on WhatsApp.</p>}
   <AddBox id={p.id} ok={purchasable(p)} plan={sub}/>
   <a href={waLink(`Assalam o Alaikum, I have a question about: ${p.name}`)} data-wa-source="Product: Ask about this on WhatsApp" className="mt-3 inline-block underline">Questions? Ask about this on WhatsApp</a></div></div>
  <h2 className="font-display text-2xl text-forest mt-16">You may also like</h2><div className="mt-6 grid gap-6 sm:grid-cols-3">{PRODUCTS.filter(x=>x.id!==p.id&&purchasable(x)).slice(0,3).map(x=><ProductCard key={x.id} p={x}/>)}</div></div>);}
