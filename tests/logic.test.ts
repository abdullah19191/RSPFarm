import assert from "node:assert"; import { normalizePk } from "../lib/phone"; import { priceOrder } from "../lib/pricing";
assert.equal(normalizePk("0300 1234567"),"03001234567"); assert.equal(normalizePk("+92 300-1234567"),"03001234567"); assert.equal(normalizePk("923001234567"),"03001234567");
for(const b of ["0300123","04001234567","abc"]) assert.equal(normalizePk(b),null);
assert.equal(priceOrder([{id:"egg-6",qty:2}]).total,1198); assert.equal(priceOrder([{id:"egg-12",qty:1}]).total,1149); assert.equal(priceOrder([{id:"egg-30",qty:1}]).total,2199);
const d=priceOrder([{id:"plan-dozen",qty:1}]); assert.equal(d.total,1149); assert.equal(d.delivery,0); assert.equal(d.type,"subscription");
assert.equal(priceOrder([{id:"plan-tray",qty:1}]).delivery,null);
for(const b of [[{id:"plan-dozen",qty:1},{id:"plan-tray",qty:1}],[{id:"plan-tray",qty:2}],[{id:"tray-15",qty:1}],[{id:"sub-4",qty:1}],[{id:"egg-6",qty:0}],[{id:"egg-6",qty:1},{id:"egg-6",qty:1}]]) assert.throws(()=>priceOrder(b as any));
console.log("logic tests passed");
