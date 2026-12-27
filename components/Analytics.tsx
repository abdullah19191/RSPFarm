"use client";
// Records page changes and WhatsApp clicks.
// The Meta Pixel and Microsoft Clarity base code is in app/layout.tsx (NEXT_PUBLIC_META_PIXEL_ID, NEXT_PUBLIC_CLARITY_ID).
// Vercel Web Analytics is the <VercelAnalytics/> component in app/layout.tsx.
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { trackWhatsAppClick } from "@/lib/track";
import { handleWhatsAppTap } from "@/lib/waTap";


export default function Analytics() {
  const path = usePathname();
  const first = useRef(true);

  // The Pixel base code sends the first PageView; later client-side page changes are sent here.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    try { window.fbq?.("track", "PageView"); } catch {}
  }, [path]);

  // Any click on a wa.me link (floating button, footer, "Ask about this") counts as a WhatsApp contact and is saved to the Sheet.
  // Clicks on the order-sent page are the order itself, which is tracked separately.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a || !a.href.startsWith("https://wa.me/")) return;
      if (window.location.pathname.startsWith("/order-sent")) return;
      const source = a.dataset.waSource || a.getAttribute("aria-label") || a.textContent?.trim() || window.location.pathname;
      handleWhatsAppTap(a as HTMLAnchorElement, source); // saves it to the Google Sheet + email and adds a ref to the message
      trackWhatsAppClick(source);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
