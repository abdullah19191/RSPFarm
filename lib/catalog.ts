export type Product = { id:string; slug:string; name:string; category:"eggs"|"subscription"; description:string;
  priceRs:number|null; eggs?:number; freeDelivery?:boolean; image:string; active:boolean; };
export const WA = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923314497788";
export const waLink = (t="Assalam o Alaikum, I would like to order from R&S Poultry Family Farm.") => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
// Source of truth for prices. The server recalculates every order from here, never from the browser.
// The 15-egg tray is left out until its price is confirmed.
export const PRODUCTS: Product[] = [
 {id:"egg-6",slug:"6-desi-golden-misri-eggs",name:"6 Desi Golden Misri Eggs",category:"eggs",priceRs:599,image:"/images/pack-6.png",active:true,description:"Freshly collected Desi Golden Misri eggs from R&S Poultry Family Farm."},
 {id:"egg-12",slug:"12-desi-golden-misri-eggs",name:"12 Desi Golden Misri Eggs",category:"eggs",priceRs:1149,image:"/images/pack-12.png",active:true,description:"Enjoy a larger pack of freshly collected Desi Golden Misri eggs from our farm."},
 {id:"egg-30",slug:"30-egg-tray",name:"30-Egg Tray (2.5 dozen)",category:"eggs",priceRs:2199,image:"/images/trays.png",active:true,description:"A full tray of 30 freshly collected Desi Golden Misri eggs (2.5 dozen)."},
 {id:"plan-dozen",slug:"weekly-dozen",name:"Weekly Dozen",category:"subscription",eggs:12,priceRs:1149,freeDelivery:true,image:"/images/pack-12.png",active:true,description:"12 eggs every week with free delivery. Pay cash at each delivery. No automatic billing."},
 {id:"plan-tray",slug:"weekly-tray",name:"Weekly Tray",category:"subscription",eggs:30,priceRs:2199,image:"/images/trays.png",active:true,description:"30 eggs every week. Delivery charges apply depending on your area. Pay cash at each delivery. No automatic billing."},
];
export const purchasable = (p:Product)=> p.active && p.priceRs!==null;
export const rs = (n:number)=>"Rs. "+n.toLocaleString("en-PK");
export const bySlug = (s:string)=>PRODUCTS.find(p=>p.slug===s);
export const byId = (s:string)=>PRODUCTS.find(p=>p.id===s);
