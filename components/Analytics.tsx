"use client";
// Records page changes and WhatsApp clicks, and loads Vercel Web Analytics.
// The Meta Pixel and Microsoft Clarity base code is in app/layout.tsx (NEXT_PUBLIC_META_PIXEL_ID, NEXT_PUBLIC_CLARITY_ID).
// Vercel Web Analytics: turn it on in the Vercel project (Analytics tab); the script below then starts counting.
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { trackWhatsAppClick } from "@/lib/track";


export default function Analytics() {
  const path = usePathname();
  const first = useRef(true);

  // The Pixel base code sends the first PageView; later client-side page changes are sent here.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    try { window.fbq?.("track", "PageView"); } catch {}
  }, [path]);

  // Any click on a wa.me link (floating button, footer, "Ask about this") counts as a WhatsApp contact.
  // Clicks on the order-sent page are the order itself, which is tracked separately.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a || !a.href.startsWith("https://wa.me/")) return;
      if (window.location.pathname.startsWith("/order-sent")) return;
      trackWhatsAppClick(a.getAttribute("aria-label") || a.textContent?.trim() || window.location.pathname);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <>
      {process.env.NODE_ENV === "production" && (
        <>
          <Script id="vercel-insights-queue" strategy="afterInteractive">{`window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};`}</Script>
          <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
        </>
      )}
    </>
  );
}
