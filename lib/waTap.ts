// Every tap on a WhatsApp link (except on the order-sent page, whose orders are already saved by the checkout form)
// is saved to the owner's Google Sheet and emailed, with the visitor's cart. A short ref (WA-YYMMDD-XXXX) is added to
// the WhatsApp message, so the row in the Sheet can be matched to the chat. The customer's name, number and address
// are only in the WhatsApp chat.
const REUSE_MS = 10 * 60 * 1000; // the same link with the same cart within 10 minutes reuses the ref and is not saved twice

function newRef() {
  const d = new Date(Date.now() + 5 * 3600 * 1000).toISOString(); // Pakistan date
  const rnd = Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, "X");
  return `WA-${d.slice(2, 4)}${d.slice(5, 7)}${d.slice(8, 10)}-${rnd}`;
}
function readCart(): { id: string; qty: number }[] {
  try { const c = JSON.parse(localStorage.getItem("rs-cart") || "[]"); return Array.isArray(c) ? c.filter(l => l && typeof l.id === "string" && typeof l.qty === "number").slice(0, 10) : []; } catch { return []; }
}

export function handleWhatsAppTap(a: HTMLAnchorElement, source: string) {
  if (typeof window === "undefined" || window.location.pathname.startsWith("/order-sent")) return;
  let url: URL; try { url = new URL(a.href); } catch { return; }
  if (url.hostname !== "wa.me") return;
  const text = url.searchParams.get("text") || "";
  if (/Ref: WA-/.test(text)) return; // already tagged
  const lines = readCart();
  const page = window.location.pathname;
  const key = "rs-wa-tap:" + source + ":" + JSON.stringify(lines);
  let ref = "", fresh = true;
  try { const prev = JSON.parse(sessionStorage.getItem(key) || "null"); if (prev && Date.now() - prev.t < REUSE_MS) { ref = prev.ref; fresh = false; } } catch {}
  if (!ref) ref = newRef();
  try { sessionStorage.setItem(key, JSON.stringify({ ref, t: Date.now() })); } catch {}
  // Same encoding as waLink (spaces as %20), set before the browser follows the link.
  a.href = `https://wa.me${url.pathname}?text=${encodeURIComponent((text ? text + "\n\n" : "") + "Ref: " + ref)}`;
  if (!fresh) return;
  const body = JSON.stringify({ ref, source: source.slice(0, 80), page: page.slice(0, 80), lines });
  try {
    const sent = navigator.sendBeacon?.("/api/whatsapp-tap", new Blob([body], { type: "application/json" }));
    if (!sent) fetch("/api/whatsapp-tap", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {});
  } catch {}
}
