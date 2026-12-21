import assert from "node:assert"; import { normalizePk } from "../lib/phone"; import { priceOrder } from "../lib/pricing"; import { buildOrder } from "../lib/orderMessage";
assert.equal(normalizePk("0300 1234567"),"03001234567"); assert.equal(normalizePk("+92 300-1234567"),"03001234567"); assert.equal(normalizePk("123"),null);
assert.equal(priceOrder([{id:"egg-6",qty:2}]).total,1198); assert.equal(priceOrder([{id:"egg-12",qty:1}]).total,1149); assert.equal(priceOrder([{id:"egg-30",qty:1}]).total,2199);
const d=priceOrder([{id:"plan-dozen",qty:1}]); assert.equal(d.delivery,0); assert.equal(priceOrder([{id:"plan-tray",qty:1}]).delivery,null);
for(const b of [[{id:"plan-dozen",qty:1},{id:"plan-tray",qty:1}],[{id:"plan-tray",qty:2}],[{id:"tray-15",qty:1}],[{id:"egg-6",qty:0}]]) assert.throws(()=>priceOrder(b as any));
const p=priceOrder([{id:"plan-tray",qty:1},{id:"egg-6",qty:2}]); const m=buildOrder({ref:"RS-T",name:"A B",phone:"03001234567",whatsapp:"03001234567",area:"Clifton",address:"Block 5 Clifton Karachi",deliveryDay:"Tuesday",items:p.items,subtotal:p.subtotal,delivery:p.delivery,total:p.total});
for(const s of ["Tuesday (every week)","Cash on Delivery","No automatic billing","Rs. 3,397","before delivery charge","Weekly Tray","6 Desi Eggs x 2"]) assert(m.text.includes(s),s);
const o=buildOrder({ref:"RS-U",name:"A B",phone:"03001234567",whatsapp:"03001234567",area:"X Y",address:"Some long address",items:priceOrder([{id:"egg-12",qty:1}]).items,subtotal:1149,delivery:null,total:1149}); assert(!o.text.includes("delivery day")&&!o.text.includes("Weekly delivery day"));
console.log("logic tests passed");
