// WhatsApp order text built from the cart. Used by the checkout "Send your order on WhatsApp" link and the bottom bar.
import { byId, rs } from "./catalog";
import { deliveryFor } from "./pricing";
type Line = { id: string; qty: number };
export function cartWaText(lines: Line[]): string {
  const ok = lines.filter(l => byId(l.id));
  if (!ok.length) return "Assalam o Alaikum, I would like to order from R&S Poultry Family Farm.";
  const subtotal = ok.reduce((s, l) => s + byId(l.id)!.priceRs! * l.qty, 0);
  const del = deliveryFor(ok.map(l => l.id));
  return [
    "Assalam o Alaikum, I would like to order from R&S Poultry Family Farm:",
    ...ok.map(l => { const p = byId(l.id)!; return `- ${p.name} x ${l.qty} (${rs(p.priceRs! * l.qty)})`; }),
    `Delivery: ${del === 0 ? "Free" : rs(del)}`,
    `Total: ${rs(subtotal + del)} (Cash on Delivery)`,
    "Please confirm my order.",
  ].join("\n");
}
