"use client";
// "Popular with your order": suggests the 30-egg tray (best value, free delivery) when it isn't in the cart yet.
import { byId, rs } from "@/lib/catalog"; import { useCart } from "./CartProvider";
export default function CartSuggest() { const { lines, add } = useCart(); const ids = lines.map((l: any) => l.id);
  if (!ids.length || ids.includes("egg-30") || ids.includes("plan-tray")) return null;
  const t = byId("egg-30")!;
  return (<div data-clarity-unmask="true" className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-gold/60 bg-gold/10 p-4">
    <div className="min-w-0"><p className="text-xs font-semibold uppercase tracking-wide text-ink/70">Popular with your order</p><p className="font-semibold">30-egg tray · {rs(t.priceRs!)}</p><p className="text-xs text-ink/70">Best value at Rs 73 per egg · Free delivery</p></div>
    <button onClick={() => add("egg-30")} className="min-h-11 shrink-0 rounded-full bg-forest px-4 text-sm font-semibold text-cream">Add tray</button></div>);
}
