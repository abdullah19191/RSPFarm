import { rs } from "./catalog";
export type OrderIn={ref:string;name:string;phone:string;whatsapp:string;email?:string;area:string;address:string;landmark?:string;instructions?:string;deliveryDay?:string;
 items:{name:string;qty:number;line_rs:number;category:string}[];subtotal:number;delivery:number|null;total:number};
// Builds the WhatsApp order message.
export function buildOrder(o:OrderIn){
 const plan=o.items.some(i=>i.category==="subscription");
 const deliv=o.delivery===null?"To be confirmed (depends on area)":o.delivery===0?"Free":rs(o.delivery);
 const totalLabel=o.delivery===null?"Total (before delivery charge)":"Total";
 const customer:[string,string][]=[["Name",o.name],["Phone",o.phone],["WhatsApp",o.whatsapp]]; if(o.email) customer.push(["Email",o.email]);
 const where:[string,string][]=[["City","Karachi"],["Area",o.area],["Address",o.address]];
 if(o.landmark) where.push(["Landmark",o.landmark]); if(o.instructions) where.push(["Notes",o.instructions]); if(plan&&o.deliveryDay) where.push(["Weekly delivery day",`${o.deliveryDay} (every week)`]);
 const items=o.items.map(i=>`${i.name} x ${i.qty}${i.category==="subscription"?" (weekly plan, first week)":""} = ${rs(i.line_rs)}${i.category==="subscription"?" per week":""}`);
 const pay="Cash on Delivery (pay when the eggs arrive)"+(plan?". Weekly plan: pay cash at each delivery. No automatic billing.":"");
 const kv=(r:[string,string][])=>r.map(([k,v])=>`${k}: ${v}`).join("\n");
 const text=[`NEW ORDER — R&S POULTRY FAMILY FARM`,`Order ref: ${o.ref}`,`Type: ${plan?"Weekly plan order":"One-time order"}`,"","CUSTOMER",kv(customer),"","DELIVERY (Karachi only)",kv(where),"","ORDER",...items.map(x=>`- ${x}`),
  `Subtotal: ${rs(o.subtotal)}`,`Delivery: ${deliv}`,`${totalLabel}: ${rs(o.total)}`,"",`Payment: ${pay}`].join("\n");
 return {text};
}
