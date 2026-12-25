// Visitor activity tracking. Sends each event to Vercel Web Analytics, and to Meta Pixel and Microsoft Clarity when they are set up
// (NEXT_PUBLIC_META_PIXEL_ID / NEXT_PUBLIC_CLARITY_ID in Vercel).
import { byId } from "./catalog";
import { track as vercelTrack } from "@vercel/analytics";

declare global { interface Window { fbq?: (...a: any[]) => void; clarity?: (...a: any[]) => void } }

type Params = Record<string, unknown>;
const CURRENCY = "PKR";

export function track(event: string, params?: Params, opts?: { custom?: boolean; eventID?: string }) {
  if (typeof window === "undefined") return;
  toVercel(event, params);
  try { window.fbq?.(opts?.custom ? "trackCustom" : "track", event, params, opts?.eventID ? { eventID: opts.eventID } : undefined); } catch {}
  try { window.clarity?.("event", event); clarityTags(event, params); } catch {}
}

// Clarity custom tags: let you filter recordings in Clarity (Filters > Custom tags) by what the visitor did.
const STEP: Record<string, [string, number]> = { ViewContent: ["1 viewed product", 1], AddToCart: ["2 added to cart", 2], InitiateCheckout: ["3 started checkout", 3], Purchase: ["4 order sent to WhatsApp", 4], OrderSentConfirmed: ["5 confirmed sent", 5] };
// Remembered for the browser tab's session, so a page reload never lowers the step already reached.
function clarityTags(event: string, params?: Params) {
  const c = window.clarity; if (!c) return;
  const step = STEP[event];
  if (step) {
    let furthest = 0; try { furthest = Number(sessionStorage.getItem("rs-furthest-step")) || 0; } catch {}
    if (step[1] > furthest) { try { sessionStorage.setItem("rs-furthest-step", String(step[1])); } catch {} c("set", "furthest_step", step[0]); }
  }
  if (event === "AddToCart") { c("set", "added_to_cart", "yes"); if (typeof params?.content_name === "string") c("set", "product_added", params.content_name); }
  if (event === "InitiateCheckout") c("set", "checkout_started", "yes");
  if (event === "Purchase") { c("set", "order_placed", "yes"); if (typeof params?.order_id === "string") c("set", "order_ref", params.order_id); if (typeof params?.value === "number") c("set", "order_value_rs", String(params.value)); c("upgrade", "order placed"); }
  if (event === "Contact") c("set", "whatsapp_clicked", "yes");
}

// Vercel Web Analytics custom events (shown in Vercel > Analytics > Events; needs the Pro plan, ignored on Hobby).
// Product views are already counted as page views (/product/...), so they are not sent again here.
const NAMES: Record<string, string> = { AddToCart: "Add to Cart", InitiateCheckout: "Checkout Started", Purchase: "Order Placed", OrderSentConfirmed: "Order Sent Confirmed", Contact: "WhatsApp Click" };
function toVercel(event: string, params?: Params) {
  if (!NAMES[event]) return;
  const flat: Record<string, string | number> = {};
  const name = params?.content_name, value = params?.value, items = params?.num_items, ids = params?.content_ids, ref = params?.order_id;
  if (typeof name === "string") flat.product = name.slice(0, 200);
  if (Array.isArray(ids)) flat.items = ids.join(", ").slice(0, 200);
  if (typeof value === "number") flat.value_rs = value;
  if (typeof items === "number") flat.quantity = items;
  if (typeof ref === "string") flat.order_ref = ref;
  try { vercelTrack(NAMES[event], flat); } catch {}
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
