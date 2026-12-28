"use client";
// Product photo that opens full screen when tapped (visitors were trying to zoom in on the eggs).
import Image from "next/image"; import { useEffect, useState } from "react";
export default function ZoomImage({ src, alt }: { src: string; alt: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => { if (!open) return; const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); }; document.addEventListener("keydown", k); return () => document.removeEventListener("keydown", k); }, [open]);
  return (<>
    <button type="button" onClick={() => setOpen(true)} aria-label={`Enlarge photo: ${alt}`} className="group relative block aspect-square w-full overflow-hidden rounded-2xl bg-white">
      <Image src={src} alt={alt} fill priority sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
      <span className="absolute bottom-3 right-3 rounded-full bg-ink/70 px-3 py-1.5 text-xs font-semibold text-cream">Tap to zoom</span>
    </button>
    {open && <div role="dialog" aria-modal="true" aria-label={alt} onClick={() => setOpen(false)} className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-2">
      <div className="relative h-full w-full"><Image src={src} alt={alt} fill sizes="100vw" className="object-contain" /></div>
      <button type="button" onClick={() => setOpen(false)} className="absolute right-4 top-4 min-h-11 rounded-full bg-cream px-4 text-sm font-semibold text-ink">Close</button>
    </div>}
  </>);
}
