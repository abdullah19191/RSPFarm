// Sends every prepared order to the owner's Google Sheet (Apps Script web app), which saves it and emails the owner.
// This happens before the customer is sent to WhatsApp, so an order is never lost if they don't press Send.
// Set ORDER_WEBHOOK_URL (the Apps Script web app URL) and ORDER_WEBHOOK_SECRET in Vercel. With no URL set, nothing is sent.

export type OrderNotice = {
  ref: string; createdAt: string; type: string;
  name: string; phone: string; whatsapp: string; email?: string;
  area: string; address: string; landmark?: string; instructions?: string; deliveryDay?: string;
  items: string; subtotal: number; delivery: number | null; total: number;
  message: string; waUrl: string;
};

export async function notifyOrder(o: OrderNotice): Promise<boolean> {
  const url = process.env.ORDER_WEBHOOK_URL?.trim();
  if (!url) return false;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 6000);
  try {
    const res = await fetch(url, {
      method: "POST",
      // text/plain keeps Google Apps Script happy (no preflight); the body is JSON.
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ secret: process.env.ORDER_WEBHOOK_SECRET || "", ...o }),
      redirect: "follow",
      signal: ctrl.signal,
    });
    if (!res.ok) console.error("order webhook failed", o.ref, res.status);
    return res.ok;
  } catch (e) {
    console.error("order webhook error", o.ref, (e as Error).message);
    return false;
  } finally {
    clearTimeout(timer);
  }
}
