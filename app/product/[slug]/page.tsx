import { notFound } from "next/navigation"; import Image from "next/image"; import ProductCard from "@/components/ProductCard";
import { bySlug, PRODUCTS, rs, waLink, purchasable } from "@/lib/catalog"; import AddBox from "./AddBox";
export const generateStaticParams=()=>PRODUCTS.map(p=>({slug:p.slug}));
export function generateMetadata({params}:{params:{slug:string}}){const p=bySlug(params.slug);return{title:p?.name}}
export default function Page({params}:{params:{slug:string}}){const p=bySlug(params.slug); if(!p) notFound();
 const sub=p.category==="subscription";
 return(<div className="mx-auto max-w-6xl px-4 py-10"><div className="grid gap-10 md:grid-cols-2">
  <div className="relative aspect-square rounded-2xl overflow-hidden bg-white"><Image src={p.image} alt={p.name} fill priority className="object-cover"/></div>
  <div><p className="text-sm font-semibold text-gold">{sub?"Monthly subscription":"One-time purchase"}</p><h1 className="font-display text-3xl text-forest mt-1">{p.name}</h1>
   {sub&&<p className="font-display text-5xl mt-3">{p.trays} trays <span className="text-lg font-body">per month</span></p>}
   <p className="mt-4">{p.description}</p>
   {purchasable(p)?<p className="mt-4 flex items-baseline gap-3">{p.regularRs&&<s className="text-ink/50">{rs(p.regularRs)}</s>}<b className="text-3xl text-forest">{rs(p.priceRs!)}</b>{p.regularRs&&<span className="text-gold font-semibold">Save {rs(p.regularRs-p.priceRs!)}</span>}</p>:<p className="mt-4 font-semibold">Price Coming Soon</p>}
   <p className="mt-2 text-sm">{purchasable(p)?"Available":"Not yet available to order"}</p>
   {sub&&<p className="mt-4 rounded-lg bg-beige p-4 text-sm">Weekly deliveries are arranged on a schedule agreed with our team. There is no automatic billing or renewal. Contact us to change or cancel.</p>}
   <AddBox id={p.id} ok={purchasable(p)}/>
   <a href={waLink(`Assalam o Alaikum, I have a question about: ${p.name}`)} className="mt-3 inline-block underline">Ask about this on WhatsApp</a></div></div>
  <h2 className="font-display text-2xl text-forest mt-16">You may also like</h2><div className="mt-6 grid gap-6 sm:grid-cols-3">{PRODUCTS.filter(x=>x.id!==p.id&&purchasable(x)).slice(0,3).map(x=><ProductCard key={x.id} p={x}/>)}</div></div>);}
