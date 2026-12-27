"use client";
// "Order now" feedback on the Shop page. A tap on any [data-pick-pack] link (bottom bar "Order now", top banner "Order now"),
// or arriving at /shop?pick=1 from another page: scroll to the egg packs, make the 12-egg card glow, and show a short hint.
import { useCallback, useEffect, useRef, useState } from "react";

export const PICK_HINT = "Choose a pack and tap Add to cart.";

export default function PickHint() {
  const [show, setShow] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  const pick = useCallback(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("eggs")?.scrollIntoView?.({ behavior: reduce ? "auto" : "smooth", block: "start" });
    const cards = [...document.querySelectorAll<HTMLElement>('#eggs [data-pack-card="egg-12"]')];
    const card = cards.find(el => el.offsetParent !== null) || cards[0]; // the visible one (mobile or desktop layout)
    if (card) { card.classList.remove("pick-glow"); void card.offsetWidth; card.classList.add("pick-glow"); setTimeout(() => card.classList.remove("pick-glow"), 3200); }
    setShow(true); clearTimeout(timer.current); timer.current = setTimeout(() => setShow(false), 3000);
  }, []);

  useEffect(() => {
    // Arrived from another page's "Order now": run once, then tidy the address bar back to /shop.
    const u = new URL(window.location.href);
    if (u.searchParams.get("pick") === "1") { u.searchParams.delete("pick"); u.hash = ""; window.history.replaceState(window.history.state, "", u.pathname + u.search); setTimeout(pick, 150); }
    // Already on the Shop page: stop the link from navigating and give feedback instead.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("[data-pick-pack]");
      if (!a) return;
      e.preventDefault(); pick();
    };
    document.addEventListener("click", onClick, true);
    return () => { document.removeEventListener("click", onClick, true); clearTimeout(timer.current); };
  }, [pick]);

  return (
    <div role="status" aria-live="polite" className={`pointer-events-none fixed inset-x-4 z-[60] mx-auto max-w-sm rounded-full bg-ink px-4 py-2.5 text-center text-sm font-semibold text-cream shadow-lg transition-opacity duration-300 bottom-[calc(96px+env(safe-area-inset-bottom))] md:bottom-8 ${show ? "opacity-100" : "opacity-0"}`}>
      {show ? PICK_HINT : ""}
    </div>
  );
}
