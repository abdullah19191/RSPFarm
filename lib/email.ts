export const businessEmail=()=>process.env.BUSINESS_EMAIL?.trim()||"osama.rashid.se@gmail.com";
// Server only. Never log the API key or customer details.
export async function sendOrderEmail(m:{subject:string;text:string;html:string;replyTo?:string}):Promise<{ok:true}|{ok:false;reason:string}>{
 const key=process.env.RESEND_API_KEY?.trim(); if(!key) return {ok:false,reason:"RESEND_API_KEY is not set"};
 try{const res=await fetch(process.env.RESEND_API_URL||"https://api.resend.com/emails",{method:"POST",headers:{Authorization:`Bearer ${key}`,"Content-Type":"application/json"},signal:AbortSignal.timeout(10000),
  body:JSON.stringify({from:process.env.EMAIL_FROM?.trim()||"R&S Poultry Orders <onboarding@resend.dev>",to:[businessEmail()],subject:m.subject,text:m.text,html:m.html,...(m.replyTo?{reply_to:m.replyTo}:{})})});
  if(!res.ok) return {ok:false,reason:`Resend answered ${res.status}: ${(await res.text()).slice(0,160)}`}; return {ok:true};
 }catch(e){return {ok:false,reason:String(e)};}
}
