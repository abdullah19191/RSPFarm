export type Product = { id:string; slug:string; name:string; category:"eggs"|"subscription"|"tray"; description:string;
  priceRs:number|null; regularRs?:number; trays?:number; image:string; active:boolean; };
export const WA = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923314497788";
export const waLink = (t="Assalam o Alaikum, I would like to order from R&S Poultry Family Farm.") => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
// Source of truth for prices. The server recalculates every order from here, never from the browser.
export const PRODUCTS: Product[] = [
 {id:"egg-6",slug:"6-desi-golden-misri-eggs",name:"6 Desi Golden Misri Eggs",category:"eggs",priceRs:599,image:"/images/pack-6.png",active:true,description:"Freshly collected Desi Golden Misri eggs from R&S Poultry Family Farm."},
 {id:"egg-12",slug:"12-desi-golden-misri-eggs",name:"12 Desi Golden Misri Eggs",category:"eggs",priceRs:1149,image:"/images/pack-12.png",active:true,description:"Enjoy a larger pack of freshly collected Desi Golden Misri eggs from our farm."},
 {id:"sub-4",slug:"weekly-subscription-4-trays",name:"Weekly Egg Subscription — 4 Trays Per Month",category:"subscription",trays:4,regularRs:9960,priceRs:9560,image:"/images/trays.png",active:true,description:"4 trays per month, delivered weekly on a schedule we agree with you."},
 {id:"sub-8",slug:"monthly-subscription-8-trays",name:"Monthly Egg Subscription — 8 Trays Per Month",category:"subscription",trays:8,regularRs:19800,priceRs:18800,image:"/images/trays.png",active:true,description:"8 trays per month, delivered weekly on a schedule we agree with you."},
 {id:"sub-16",slug:"monthly-subscription-16-trays",name:"Monthly Egg Subscription — 16 Trays Per Month",category:"subscription",trays:16,regularRs:48640,priceRs:36640,image:"/images/trays.png",active:true,description:"16 trays per month, delivered weekly on a schedule we agree with you."},
 {id:"tray-15",slug:"15-egg-tray",name:"15-Egg Tray",category:"tray",priceRs:null,image:"/images/trays.png",active:false,description:"Price coming soon."},
 {id:"tray-30",slug:"30-egg-tray",name:"30-Egg Tray (2.5 dozen)",category:"tray",priceRs:null,image:"/images/trays.png",active:false,description:"Price coming soon."},
];
export const purchasable = (p:Product)=> p.active && p.priceRs!==null;
export const rs = (n:number)=>"Rs. "+n.toLocaleString("en-PK");
export const bySlug = (s:string)=>PRODUCTS.find(p=>p.slug===s);
export const byId = (s:string)=>PRODUCTS.find(p=>p.id===s);
