"use client"; import { useEffect } from "react"; import { usePathname } from "next/navigation";
export default function Reveal(){const p=usePathname();useEffect(()=>{
 if(matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver" in window))return;
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}),{rootMargin:"0px 0px -8% 0px"});
 document.querySelectorAll("main section:not(:first-child), main article").forEach(el=>{el.classList.add("reveal");io.observe(el);});
 return()=>io.disconnect();},[p]);return null;}
