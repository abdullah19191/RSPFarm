"use client";
import { createContext, useContext, useEffect, useState } from "react"; import { byId, purchasable } from "@/lib/catalog"; import { trackAddToCart } from "@/lib/track";
type L={id:string;qty:number}; const Ctx=createContext<any>(null); export const useCart=()=>useContext(Ctx);
const isPlan=(id:string)=>byId(id)?.category==="subscription";
export default function CartProvider({children}:{children:React.ReactNode}){
  const [lines,setLines]=useState<L[]>([]); const [ready,setReady]=useState(false);
  useEffect(()=>{try{setLines(JSON.parse(localStorage.getItem("rs-cart")||"[]"));}catch{} setReady(true);},[]);
  useEffect(()=>{if(ready)try{localStorage.setItem("rs-cart",JSON.stringify(lines));}catch{}},[lines,ready]);
  const add=(id:string,q=1)=>{const p=byId(id); if(!p||!purchasable(p))return; trackAddToCart(id,isPlan(id)?1:q);
    setLines(ls=>{ if(isPlan(id)) return [...ls.filter(l=>!isPlan(l.id)),{id,qty:1}]; // one weekly plan per order, quantity always 1
      const e=ls.find(l=>l.id===id); return e?ls.map(l=>l.id===id?{...l,qty:Math.min(20,l.qty+q)}:l):[...ls,{id,qty:q}];});};
  const setQty=(id:string,q:number)=>setLines(ls=>q<1?ls.filter(l=>l.id!==id):ls.map(l=>l.id===id?{...l,qty:isPlan(id)?1:Math.min(20,q)}:l));
  const clear=()=>setLines([]);
  const valid=lines.filter(l=>{const p=byId(l.id);return p&&purchasable(p);});
  const count=valid.reduce((s,l)=>s+l.qty,0); const subtotal=valid.reduce((s,l)=>s+byId(l.id)!.priceRs!*l.qty,0);
  return <Ctx.Provider value={{lines:valid,add,setQty,clear,count,subtotal,ready}}>{children}</Ctx.Provider>;
}
