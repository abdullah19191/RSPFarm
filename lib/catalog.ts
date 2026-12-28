export type Product = { id:string; slug:string; name:string; category:"eggs"|"subscription"; description:string;
  priceRs:number|null; badge?:string; sub?:string; eggs?:number; freeDelivery?:boolean; image:string; active:boolean; };
export const WA = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923314497788";
// Weekly Tray delivery charge (per delivery).
export const DELIVERY_FEE_RS = Number(process.env.NEXT_PUBLIC_DELIVERY_FEE_RS) > 0 ? Number(process.env.NEXT_PUBLIC_DELIVERY_FEE_RS) : 200;
// Delivery for an order of only 6-egg packs. The 12-egg pack and 30-egg tray include delivery in their price.
export const SMALL_PACK_DELIVERY_RS = 150;
// Shown on the Shop page, product pages and checkout. Set to "" to hide it everywhere.
export const GUARANTEE = "Not happy with your eggs? Tell us at delivery and we will replace them.";
export const PHONE_DISPLAY = "0331-4497788";
export const waLink = (t="Assalam o Alaikum, I would like to order from R&S Poultry Family Farm.") => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
// Weekly delivery days: Thursday and Sunday. To change them later, edit DEFAULT_DAYS here,
// or set NEXT_PUBLIC_DELIVERY_DAYS in Vercel (e.g. "Tuesday,Friday"), which overrides this.
const DEFAULT_DAYS="Thursday,Sunday";
const WEEK=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
export const DELIVERY_DAYS:string[]=Array.from(new Set((process.env.NEXT_PUBLIC_DELIVERY_DAYS||DEFAULT_DAYS).split(",").map(x=>x.trim().toLowerCase())
 .map(x=>WEEK.find(d=>d.toLowerCase()===x||d.slice(0,3).toLowerCase()===x)).filter(Boolean))) as string[];
// Source of truth for prices. The server recalculates every order from here, never from the browser.
// The 15-egg tray is left out until its price is confirmed.
export const PRODUCTS: Product[] = [
 {id:"egg-6",slug:"6-desi-golden-misri-eggs",name:"6 Desi Eggs",category:"eggs",priceRs:599,badge:"Try us first",sub:"Half dozen · + Rs 150 delivery",image:"/images/pack-6.png",active:true,description:"Freshly collected Desi Golden Misri eggs from R&S Poultry Family Farm."},
 {id:"egg-12",slug:"12-desi-golden-misri-eggs",name:"12 Desi Eggs",category:"eggs",priceRs:1149,badge:"Most popular",sub:"1 dozen · Free delivery",freeDelivery:true,image:"/images/pack-12.png",active:true,description:"Enjoy a larger pack of freshly collected Desi Golden Misri eggs from our farm."},
 {id:"egg-30",slug:"30-egg-tray",name:"30 Desi Eggs Tray",category:"eggs",priceRs:2199,badge:"Best value",sub:"2.5 dozen · Rs 73 per egg · Free delivery",freeDelivery:true,image:"/images/trays.png",active:true,description:"A full tray of 30 freshly collected Desi Golden Misri eggs (2.5 dozen)."},
 {id:"plan-dozen",slug:"weekly-dozen",name:"Weekly Dozen",category:"subscription",eggs:12,priceRs:1149,freeDelivery:true,image:"/images/pack-12.png",active:true,description:"12 eggs every week with free delivery. Pay cash at each delivery. No automatic billing."},
 {id:"plan-tray",slug:"weekly-tray",name:"Weekly Tray",category:"subscription",eggs:30,priceRs:2199,freeDelivery:true,image:"/images/trays.png",active:true,description:"30 eggs every week with free delivery. Pay cash at each delivery. No automatic billing."},
];
export const purchasable = (p:Product)=> p.active && p.priceRs!==null;
export const rs = (n:number)=>"Rs. "+n.toLocaleString("en-PK");
export const bySlug = (s:string)=>PRODUCTS.find(p=>p.slug===s);
export const byId = (s:string)=>PRODUCTS.find(p=>p.id===s);
