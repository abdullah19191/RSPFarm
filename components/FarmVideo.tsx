"use client";
// Real footage from the R&S farm (owner's video, trimmed to the farm shots only). Loads only when it scrolls near the screen,
// so it never slows down the first view of the Shop page. Muted, looping, inline on phones.
import { useEffect, useRef, useState } from "react";
export default function FarmVideo({ title = "See our farm", note = "Our own desi hens in Karachi. Free-roaming, natural grain feed, eggs collected daily." }: { title?: string; note?: string }) {
  const box = useRef<HTMLDivElement>(null); const [show, setShow] = useState(false);
  useEffect(() => {
    const el = box.current; if (!el) return;
    if (typeof IntersectionObserver === "undefined") { setShow(true); return; }
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { setShow(true); io.disconnect(); } }, { rootMargin: "300px" });
    io.observe(el); return () => io.disconnect();
  }, []);
  return (
    <section data-clarity-unmask="true" aria-labelledby="farm-video-title" className="mt-10">
      <h2 id="farm-video-title" className="font-display text-xl text-forest md:text-3xl">{title}</h2>
      <p className="mt-1 text-sm text-ink/80 md:text-base">{note}</p>
      <div ref={box} className="mt-4 overflow-hidden rounded-2xl bg-beige md:max-w-md">
        <div className="relative aspect-[4/5] w-full">
          {show
            ? <video className="absolute inset-0 h-full w-full object-cover" src="/videos/farm.mp4" poster="/videos/farm-poster.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="Video of our hens and freshly collected eggs at the farm" />
            // eslint-disable-next-line @next/next/no-img-element
            : <img className="absolute inset-0 h-full w-full object-cover" src="/videos/farm-poster.jpg" alt="Our hens and freshly collected eggs at the farm" loading="lazy" />}
        </div>
      </div>
    </section>
  );
}
