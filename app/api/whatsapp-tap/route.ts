import { NextResponse } from "next/server"; import { z } from "zod";
import { priceOrder } from "@/lib/pricing"; import { notifyOrder } from "@/lib/notify";
export const runtime = "nodejs";
// Saves a WhatsApp link tap to the owner's Google Sheet and emails it (same Apps Script as website orders, no changes needed there).
const schema = z.object({
  ref: z.string().regex(/^WA-\d{6}-[A-Z0-9]{4}$/),
  source: z.string().max(80).transform(s => s.replace(/[<>=+@]/g, "").trim() || "WhatsApp link"),
  page: z.string().max(80).regex(/^\/[\w\-\/]*$/).catch("/"),
  lines: z.array(z.object({ id: z.string().max(40), qty: z.number() })).max(10).catch([]),
});
// Light protection against someone flooding the inbox: at most 20 taps per visitor address per 10 minutes (per server instance).
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now(); const list = (hits.get(ip) || []).filter(t => now - t < 600000); list.push(now); hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 20;
}
export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400 });
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false }, { status: 429 });
  const { ref, source, page, lines } = parsed.data;
  let priced: ReturnType<typeof priceOrder> | null = null;
  try { priced = lines.length ? priceOrder(lines) : null; } catch { priced = null; }
  const items = priced ? priced.items.map(i => `${i.name} x ${i.qty} = Rs. ${i.line_rs.toLocaleString("en-PK")}`).join("\n") : "Cart empty (the customer will say what they want in WhatsApp)";
  const message = [
    "WhatsApp order started on the website", `Ref: ${ref}`, `Tapped: "${source}" on ${page}`, "",
    "Cart:", items,
    ...(priced ? [`Delivery: ${priced.delivery === 0 ? "Free" : "Rs. " + priced.delivery}`, `Total: Rs. ${priced.total.toLocaleString("en-PK")}`] : []), "",
    `The customer was sent to WhatsApp with "Ref: ${ref}" in the message. Their name, number and address will be in that WhatsApp chat.`,
    "If no WhatsApp message with this ref arrives, they did not press Send.",
  ].join("\n");
  const saved = await notifyOrder({
    ref, createdAt: new Date().toLocaleString("en-PK", { timeZone: "Asia/Karachi" }), type: "WhatsApp order (details in chat)",
    name: "In WhatsApp chat", phone: "", whatsapp: "", area: "via WhatsApp",
    address: `Tapped "${source}" on ${page}. Customer details are in the WhatsApp chat (look for ${ref}).`,
    items, subtotal: priced?.subtotal ?? 0, delivery: priced ? priced.delivery : null, total: priced?.total ?? 0, message, waUrl: "",
  });
  return NextResponse.json({ ok: saved, ref });
}
