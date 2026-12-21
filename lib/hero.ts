// Set approved:true on a slide to show it. The two banners contain claims ("100% Organic", "Fresh daily",
// delivery "all over Pakistan", Omega-3/Vitamin D/B12) that need your sign-off first.
export type Slide={id:string;kind:"photo"|"banner";src:string;alt:string;title?:string;text?:string;approved:boolean};
export const HERO_SLIDES:Slide[]=[
 {id:"pack12",kind:"photo",src:"/images/pack-12.png",alt:"12-egg pack of Desi Golden Misri eggs",title:"Desi Golden Misri eggs",text:"Freshly collected eggs from R&S Poultry Family Farm, ordered with Cash on Delivery.",approved:true},
 {id:"pack6",kind:"photo",src:"/images/pack-6.png",alt:"6-egg pack of Desi Golden Misri eggs",title:"Start with a 6-egg pack",text:"A small pack for your family, Rs. 599.",approved:true},
 {id:"trays",kind:"photo",src:"/images/trays.png",alt:"A single 30-egg tray from R&S Poultry Family Farm",title:"Weekly egg plans",text:"Fresh eggs delivered every week. Pay cash at each delivery. No automatic billing.",approved:true},
 {id:"banner-delivery",kind:"banner",src:"/images/banner-delivery.png",alt:"R&S Poultry Family Farm banner: desi eggs delivered to your doorstep",approved:false},
 {id:"banner-nutrition",kind:"banner",src:"/images/banner-nutrition.png",alt:"R&S Poultry Family Farm banner: real desi nutrition",approved:false},
];
