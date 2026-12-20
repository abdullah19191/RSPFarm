import { NextResponse } from "next/server"; import { serverDb, keyRole, ConfigError } from "@/lib/supabase";
export const dynamic="force-dynamic";
// Reports which settings exist (true/false only) and whether the orders table is reachable. Never returns secrets or order data.
export async function GET(){
  const env=Object.fromEntries(["NEXT_PUBLIC_SUPABASE_URL","SUPABASE_SERVICE_ROLE_KEY","BUSINESS_EMAIL","RESEND_API_KEY","WHATSAPP_TOKEN","WHATSAPP_PHONE_NUMBER_ID"].map(k=>[k,!!process.env[k]]));
  const out:any={env,serviceKeyRole:keyRole(process.env.SUPABASE_SERVICE_ROLE_KEY),testMode:process.env.ORDER_TEST_MODE==="true",database:"unchecked"};
  try{const {error}=await serverDb().from("orders").select("id",{count:"exact",head:true});
    out.database=error?`error ${error.code??""}: ${error.message}`:"ok";
  }catch(e){out.database=e instanceof ConfigError?"not configured":"unreachable";}
  if(out.serviceKeyRole==="anon") out.hint="SUPABASE_SERVICE_ROLE_KEY holds the anon/publishable key. Use the service_role/secret key.";
  return NextResponse.json(out,{status:out.database==="ok"?200:503});
}
