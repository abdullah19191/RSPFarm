import assert from "node:assert"; import { normalizePk } from "../lib/phone"; import { priceOrder } from "../lib/pricing"; import { buildOrder } from "../lib/orderMessage";
assert.equal(normalizePk("0300 1234567"),"03001234567"); assert.equal(normalizePk("+92 300-1234567"),"03001234567"); assert.equal(normalizePk("123"),null);
// Prices match the Meta ad (28 Dec 2026): 12 eggs Rs 1,149 and 30 eggs Rs 2,199 with free delivery; 6 eggs Rs 599 + Rs 150 delivery when the order is only 6-egg packs.
assert.equal(priceOrder([{id:"egg-6",qty:1}]).total,749); assert.equal(priceOrder([{id:"egg-6",qty:2}]).delivery,150); assert.equal(priceOrder([{id:"egg-6",qty:2}]).total,1348);
assert.equal(priceOrder([{id:"egg-12",qty:1}]).delivery,0); assert.equal(priceOrder([{id:"egg-12",qty:1}]).total,1149); assert.equal(priceOrder([{id:"egg-30",qty:1}]).delivery,0); assert.equal(priceOrder([{id:"egg-30",qty:1}]).total,2199);
assert.equal(priceOrder([{id:"egg-30",qty:1},{id:"egg-6",qty:1}]).delivery,0);
const d=priceOrder([{id:"plan-dozen",qty:1}]); assert.equal(d.delivery,0); assert.equal(priceOrder([{id:"plan-tray",qty:1}]).delivery,0); assert.equal(priceOrder([{id:"plan-dozen",qty:1},{id:"egg-6",qty:1}]).delivery,0); assert.equal(priceOrder([{id:"plan-tray",qty:1},{id:"egg-12",qty:1}]).delivery,0);
for(const b of [[{id:"plan-dozen",qty:1},{id:"plan-tray",qty:1}],[{id:"plan-tray",qty:2}],[{id:"tray-15",qty:1}],[{id:"egg-6",qty:0}]]) assert.throws(()=>priceOrder(b as any));
const p=priceOrder([{id:"plan-tray",qty:1},{id:"egg-6",qty:2}]); const m=buildOrder({ref:"RS-T",name:"A B",phone:"03001234567",whatsapp:"03001234567",area:"Clifton",address:"Block 5 Clifton Karachi",deliveryDay:"Tuesday",items:p.items,subtotal:p.subtotal,delivery:p.delivery,total:p.total});
for(const s of ["Tuesday (every week)","Cash on Delivery","No automatic billing","Rs. 3,397","Delivery: Free","Weekly Tray","6 Desi Eggs x 2"]) assert(m.text.includes(s),s);
const o=buildOrder({ref:"RS-U",name:"A B",phone:"03001234567",whatsapp:"03001234567",area:"X Y",address:"Some long address",items:priceOrder([{id:"egg-12",qty:1}]).items,subtotal:1149,delivery:0,total:1149}); assert(!o.text.includes("delivery day")&&!o.text.includes("Weekly delivery day"));
// Example order: 12 eggs + 6 eggs = Rs. 1,748 with free delivery (the 12-egg pack includes delivery)
const ex=priceOrder([{id:"egg-12",qty:1},{id:"egg-6",qty:1}]); assert.equal(ex.subtotal,1748); assert.equal(ex.delivery,0); assert.equal(ex.total,1748);
const em=buildOrder({ref:"RS-261222-ZN5G",name:"Abdullah Rashid",phone:"03001234567",whatsapp:"03001234567",area:"K02",address:"Gulistan e Jauhar, Block 18",items:ex.items,subtotal:ex.subtotal,delivery:ex.delivery,total:ex.total}).text;
for(const s of ["Subtotal: Rs. 1,748","Delivery: Free","Total: Rs. 1,748"]) assert(em.includes(s),s);
assert(!em.includes("To be confirmed")&&!em.includes("before delivery"));
console.log(em); console.log("logic tests passed");
