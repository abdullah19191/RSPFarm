import { byId, purchasable } from "./catalog";
export type Line = { id:string; qty:number };
export function priceOrder(lines:Line[]){
  const items=[]; let subtotal=0, subs=0, once=0;
  for(const l of lines){
    const p=byId(l.id);
    if(!p||!purchasable(p)) throw new Error(`Product unavailable: ${l.id}`);
    if(!Number.isInteger(l.qty)||l.qty<1||l.qty>20) throw new Error("Invalid quantity");
    const line=p.priceRs!*l.qty; subtotal+=line; p.category==="subscription"?subs++:once++;
    items.push({id:p.id,name:p.name,qty:l.qty,unit_rs:p.priceRs!,line_rs:line,category:p.category,trays:p.trays??null});
  }
  if(!items.length) throw new Error("Cart is empty");
  const fee=process.env.DELIVERY_FEE_RS?Number(process.env.DELIVERY_FEE_RS):null;
  const delivery=fee!==null&&!Number.isNaN(fee)?fee:null;
  return {items,subtotal,delivery,total:subtotal+(delivery??0),type:subs&&once?"mixed":subs?"subscription":"one_time"} as const;
}
