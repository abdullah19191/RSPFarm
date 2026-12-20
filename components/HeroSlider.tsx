"use client";
import Image from "next/image"; import Link from "next/link"; import { useEffect, useState } from "react"; import { HERO_SLIDES } from "@/lib/hero";
export default function HeroSlider(){
 const slides=HERO_SLIDES.filter(s=>s.approved); const [i,setI]=useState(0); const [paused,setPaused]=useState(false);
 useEffect(()=>{ if(paused||slides.length<2||window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const t=setInterval(()=>setI(x=>(x+1)%slides.length),6000); return()=>clearInterval(t);},[paused,slides.length]);
 const go=(n:number)=>{setPaused(true);setI((n+slides.length)%slides.length);};
 if(!slides.length) return null;
 return(<section aria-roledescription="carousel" aria-label="R&S Poultry Family Farm highlights" className="mx-auto max-w-6xl px-4 mt-6 sm:mt-8"
   onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocus={()=>setPaused(true)} onTouchStart={()=>setPaused(true)}>
  <div className="relative overflow-hidden rounded-3xl bg-forest text-cream shadow-lg h-[460px] md:h-auto md:aspect-[1493/640]">
   {slides.map((s,n)=>(
    <div key={s.id} role="group" aria-label={`${n+1} of ${slides.length}`} aria-hidden={n!==i} className={`absolute inset-0 transition-opacity duration-700 ${n===i?"opacity-100":"opacity-0 pointer-events-none"}`}>
     {s.kind==="banner"
      ? <>{/* blurred copy fills the sides on narrow screens so the banner is never cropped or stretched */}
         <Image src={s.src} alt="" aria-hidden fill sizes="100vw" className="object-cover blur-2xl scale-110 opacity-50 md:hidden"/>
         <Image src={s.src} alt={s.alt} fill sizes="(min-width:1152px) 1120px,100vw" priority={n===0} className="object-contain"/></>
      : <div className="grid h-full grid-rows-[minmax(0,1fr)_auto] md:grid-rows-1 md:grid-cols-2">
         <div className="order-1 md:order-2 relative"><Image src={s.src} alt={s.alt} fill priority={n===0} sizes="(min-width:768px) 560px,100vw" className="object-cover"/></div>
         <div className="order-2 md:order-1 flex flex-col justify-center gap-3 md:gap-4 px-6 md:px-12 pt-5 pb-14 md:py-12">
          <h2 className="font-display text-2xl md:text-4xl">{s.title}</h2><p className="max-w-md text-cream/90 text-sm md:text-base">{s.text}</p>
          <Link href="/shop#eggs" className="self-start rounded-full bg-gold text-ink px-8 py-3 md:px-9 md:py-4 text-base md:text-lg font-semibold shadow-lg">Order Now</Link></div></div>}
    </div>))}
   {slides.length>1&&<>
    <button aria-label="Previous slide" onClick={()=>go(i-1)} className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-cream/90 text-forest text-xl">‹</button>
    <button aria-label="Next slide" onClick={()=>go(i+1)} className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-cream/90 text-forest text-xl">›</button>
    <div className="absolute bottom-4 inset-x-0 flex justify-center gap-2">{slides.map((s,n)=><button key={s.id} aria-label={`Go to slide ${n+1}`} aria-current={n===i} onClick={()=>go(n)} className={`h-2.5 rounded-full transition-all ${n===i?"w-7 bg-gold":"w-2.5 bg-cream/60"}`}/>)}</div></>}
  </div></section>);}
