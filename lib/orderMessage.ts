import { rs } from "./catalog";
export type OrderIn={ref:string;name:string;phone:string;whatsapp:string;email?:string;area:string;address:string;landmark?:string;instructions?:string;deliveryDay?:string;
 items:{name:string;qty:number;line_rs:number;category:string}[];subtotal:number;delivery:number|null;total:number};
const esc=(s:string)=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c] as string));
// One builder for the WhatsApp message and the email, so both always say the same thing.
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
 const row=([k,v]:[string,string])=>`<tr><td style="padding:4px 14px 4px 0;color:#666;vertical-align:top">${esc(k)}</td><td style="padding:4px 0"><b>${esc(v)}</b></td></tr>`;
 const sec=(t:string,r:string)=>`<h3 style="margin:18px 0 6px;color:#244B35;font-size:13px;text-transform:uppercase;letter-spacing:.6px">${t}</h3><table style="border-collapse:collapse;font-size:15px">${r}</table>`;
 const html=`<div style="font-family:Arial,sans-serif;max-width:560px;color:#292929"><div style="background:#244B35;color:#FAF7F0;padding:16px 20px"><div style="font-size:18px">New ${plan?"weekly plan ":""}order — R&amp;S Poultry Family Farm</div><div style="color:#C69A45;margin-top:4px">Ref ${esc(o.ref)}</div></div>`+
  `<div style="padding:4px 20px 20px;border:1px solid #EDE5D6">${sec("Customer",customer.map(row).join(""))}${sec("Delivery (Karachi only)",where.map(row).join(""))}`+
  sec("Order",items.map(x=>`<tr><td colspan="2" style="padding:4px 0">${esc(x)}</td></tr>`).join("")+row(["Subtotal",rs(o.subtotal)])+row(["Delivery",deliv])+row([totalLabel,rs(o.total)]))+
  `<p style="margin-top:16px;padding:10px 12px;background:#EDE5D6"><b>Payment:</b> ${esc(pay)}</p></div></div>`;
 return {text,html,subject:`${plan?"NEW WEEKLY PLAN ORDER":"NEW ORDER"} — R&S Poultry Family Farm — ${o.ref}`};
}
