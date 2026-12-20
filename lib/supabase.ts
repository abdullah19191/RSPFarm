import { createClient } from "@supabase/supabase-js";
export class ConfigError extends Error{missing:string[];constructor(m:string[]){super("Missing env: "+m.join(", "));this.missing=m;}}
export const serverDb=()=>{ // server only; never import from a client component
  const u=process.env.NEXT_PUBLIC_SUPABASE_URL,k=process.env.SUPABASE_SERVICE_ROLE_KEY;
  const missing=[!u&&"NEXT_PUBLIC_SUPABASE_URL",!k&&"SUPABASE_SERVICE_ROLE_KEY"].filter(Boolean) as string[];
  if(missing.length) throw new ConfigError(missing);
  return createClient(u!,k!,{auth:{persistSession:false}});
};
export const keyRole=(k?:string)=>{ if(!k) return "missing"; if(k.startsWith("sb_secret_")) return "service_role"; if(k.startsWith("sb_publishable_")) return "anon";
  try{return String(JSON.parse(Buffer.from(k.split(".")[1],"base64url").toString()).role);}catch{return "unknown";}};
