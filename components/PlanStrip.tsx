"use client";
import Link from "next/link"; import { useState } from "react"; import { byId, rs } from "@/lib/catalog"; import { useCart } from "./CartProvider";
// Weekly plans on the Shop page, below the one-time packs (first-time buyers try a pack first).
const PLANS = [{ id: "plan-tray", note: "30 eggs every week" }, { id: "plan-dozen", note: "12 eggs every week" }];
export default function PlanStrip() { const { add } = useCart(); const [added, setAdded] = useState("");
  return (<section data-clarity-unmask="true" className="mt-10"><div className="flex items-baseline justify-between gap-3"><h2 className="font-display text-xl text-forest md:text-3xl">Weekly home plans</h2><Link href="/subscriptions" className="shrink-0 text-xs font-semibold text-forest underline md:text-sm">How plans work</Link></div>
    <p className="mt-1 text-sm text-ink/80 md:text-base">Fixed delivery day and free delivery. Pay cash at each delivery. Pause or cancel anytime.</p>
    <div className="mt-3 grid gap-3 md:grid-cols-2">{PLANS.map(x => { const p = byId(x.id)!; return (
      <article key={p.id} className="rounded-2xl border-2 border-forest/70 bg-white p-4"><h3 className="font-semibold">{p.name}</h3><p className="text-xs text-ink/70">{x.note} · Free delivery</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-2"><div><b className="text-lg text-forest">{rs(p.priceRs!)}</b><span className="text-sm text-ink/70"> / week</span><p className="text-xs text-ink/70">{rs(p.priceRs! * 4)} for 4 weeks · no advance payment</p></div>
          <button onClick={() => { add(p.id); setAdded(p.id); }} className="min-h-11 rounded-full bg-forest px-4 text-sm font-semibold text-cream">{added === p.id ? "✓ Added" : "Start plan"}</button></div></article>); })}</div></section>);
}
