type N={ref:string;name:string;phone:string;email?:string|null;city:string;area:string;address:string;items:any[];subtotal:number;delivery:number|null;total:number;type:string};
const rs=(n:number)=>"Rs. "+n.toLocaleString("en-PK");
const body=(o:N)=>`NEW WEBSITE ORDER — R&S POULTRY FAMILY FARM\nOrder Reference: ${o.ref}\nCustomer: ${o.name}\nPhone: ${o.phone}\nCity: ${o.city}\nArea: ${o.area}\nAddress: ${o.address}\n\nOrder Items:\n${o.items.map(i=>`- ${i.name} x ${i.qty} = ${rs(i.line_rs)}`).join("\n")}\n\nSubtotal: ${rs(o.subtotal)}\nDelivery: ${o.delivery===null?"To Be Confirmed":rs(o.delivery)}\nTotal: ${rs(o.total)}\nPayment: Cash on Delivery\nOrder Type: ${o.type}\n\nPlease review and confirm this order.`;
export async function notify(o:N){
  const test=process.env.ORDER_TEST_MODE==="true";
  let email="skipped",wa="skipped",err:string[]=[];
  if(test) return {email:"test_mode",wa:"test_mode",err:null};
  if(process.env.RESEND_API_KEY&&process.env.BUSINESS_EMAIL){
    try{const r=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,"Content-Type":"application/json"},
      body:JSON.stringify({from:process.env.EMAIL_FROM,to:[process.env.BUSINESS_EMAIL],subject:`NEW ORDER RECEIVED — R&S Poultry Family Farm — ${o.ref}`,text:body(o)})});
      email=r.ok?"sent":"failed"; if(!r.ok) err.push("email "+r.status);}catch(e){email="failed";err.push("email "+String(e));}
  }
  if(process.env.WHATSAPP_TOKEN&&process.env.WHATSAPP_PHONE_NUMBER_ID){
    try{ // Business-initiated messages need an approved template; free text only works inside a 24h customer window.
      const tpl=process.env.WHATSAPP_TEMPLATE_NAME;
      const payload:any={messaging_product:"whatsapp",to:"923314497788",...(tpl?{type:"template",template:{name:tpl,language:{code:"en"},components:[{type:"body",parameters:[{type:"text",text:`${o.ref} | ${o.name} | ${o.phone} | ${rs(o.total)}`}]}]}}:{type:"text",text:{body:body(o)}})};
      const r=await fetch(`https://graph.facebook.com/v20.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,{method:"POST",headers:{Authorization:`Bearer ${process.env.WHATSAPP_TOKEN}`,"Content-Type":"application/json"},body:JSON.stringify(payload)});
      wa=r.ok?"sent":"failed"; if(!r.ok) err.push("wa "+r.status+" "+(await r.text()).slice(0,200));}catch(e){wa="failed";err.push("wa "+String(e));}
  }
  return {email,wa,err:err.join("; ")||null};
}
