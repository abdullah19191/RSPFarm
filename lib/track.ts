// Visitor activity tracking. Sends each event to Meta Pixel and Microsoft Clarity when they are set up
// (NEXT_PUBLIC_META_PIXEL_ID / NEXT_PUBLIC_CLARITY_ID in Vercel). With neither set, nothing is sent.
import { byId } from "./catalog";

declare global { interface Window { fbq?: (...a: any[]) => void; clarity?: (...a: any[]) => void } }

type Params = Record<string, unknown>;
const CURRENCY = "PKR";

export function track(event: string, params?: Params, opts?: { custom?: boolean; eventID?: string }) {
  if (typeof window === "undefined") return;
  try { window.fbq?.(opts?.custom ? "trackCustom" : "track", event, params, opts?.eventID ? { eventID: opts.eventID } : undefined); } catch {}
  try { window.clarity?.("event", event); } catch {}
}

const productParams = (id: string, qty = 1) => {
  const p = byId(id);
  return { content_ids: [id], content_name: p?.name, content_type: "product", value: (p?.priceRs ?? 0) * qty, currency: CURRENCY };
};

type Line = { id: string; qty: number };
const cartParams = (lines: Line[], total: number) => ({
  content_ids: lines.map(l => l.id),
  contents: lines.map(l => ({ id: l.id, quantity: l.qty })),
  content_type: "product",
  num_items: lines.reduce((s, l) => s + l.qty, 0),
  value: total,
  currency: CURRENCY,
});

export const trackViewProduct = (id: string) => track("ViewContent", productParams(id));
export const trackAddToCart = (id: string, qty: number) => track("AddToCart", { ...productParams(id, qty), contents: [{ id, quantity: qty }] });
export const trackCheckoutStart = (lines: Line[], total: number) => track("InitiateCheckout", cartParams(lines, total));
// Fired when the order is prepared and WhatsApp is about to open. The customer still has to press Send in WhatsApp.
export const trackOrderPlaced = (lines: Line[], total: number, ref: string) =>
  track("Purchase", { ...cartParams(lines, total), order_id: ref }, { eventID: ref });
export const trackOrderSentConfirmed = (ref: string, total: number) => track("OrderSentConfirmed", { order_id: ref, value: total, currency: CURRENCY }, { custom: true });
export const trackWhatsAppClick = (where: string) => track("Contact", { content_name: where });
