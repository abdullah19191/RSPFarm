import { byId, purchasable } from "./catalog";
export type Line = { id:string; qty:number };
export function deliveryFor(ids:string[]){
  if(ids.length&&ids.every(i=>byId(i)?.freeDelivery)) return 0; // Weekly Dozen only: free delivery
  const fee=process.env.DELIVERY_FEE_RS?Number(process.env.DELIVERY_FEE_RS):NaN; return Number.isNaN(fee)?null:fee; // null = confirmed on WhatsApp
}
export function priceOrder(lines:Line[]){
  const items=[]; const seen=new Set<string>(); let subtotal=0, subs=0, once=0;
  for(const l of lines){
    const p=byId(l.id);
    if(!p||!purchasable(p)) throw new Error(`Product unavailable: ${l.id}`);
    if(seen.has(l.id)) throw new Error("Duplicate cart line"); seen.add(l.id);
    const max=p.category==="subscription"?1:20;
    if(!Number.isInteger(l.qty)||l.qty<1||l.qty>max) throw new Error("Invalid quantity");
    const line=p.priceRs!*l.qty; subtotal+=line; p.category==="subscription"?subs++:once++;
    items.push({id:p.id,name:p.name,qty:l.qty,unit_rs:p.priceRs!,line_rs:line,category:p.category,eggs:p.eggs??null});
  }
  if(!items.length) throw new Error("Cart is empty");
  if(subs>1) throw new Error("Only one weekly plan can be ordered at a time");
  const delivery=deliveryFor(items.map(i=>i.id));
  return {items,subtotal,delivery,total:subtotal+(delivery??0),type:subs&&once?"mixed":subs?"subscription":"one_time"} as const;
}
