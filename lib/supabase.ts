import { createClient } from "@supabase/supabase-js";
export class ConfigError extends Error{missing:string[];constructor(m:string[]){super("Missing env: "+m.join(", "));this.missing=m;}}
// Vercel values often carry stray spaces/newlines/quotes from copy-paste; trim them. Accepts common alternative names.
const clean=(v?:string)=>v?.trim().replace(/^["']|["']$/g,"")||undefined;
export const serviceKey=()=>clean(process.env.SUPABASE_SERVICE_ROLE_KEY)||clean(process.env.SUPABASE_SECRET_KEY);
export const serverDb=()=>{ // server only; never import from a client component
  let u=clean(process.env.NEXT_PUBLIC_SUPABASE_URL)||clean(process.env.SUPABASE_URL); const k=serviceKey();
  const missing=[!u&&"NEXT_PUBLIC_SUPABASE_URL",!k&&"SUPABASE_SERVICE_ROLE_KEY"].filter(Boolean) as string[];
  if(missing.length) throw new ConfigError(missing);
  u=u!.replace(/\/+$/,"").replace(/\/rest\/v1$/,""); // accept a URL pasted with a trailing slash or /rest/v1
  return createClient(u,k!,{auth:{persistSession:false}});
};
export const keyRole=(k?:string)=>{ if(!k) return "missing"; if(k.startsWith("sb_secret_")) return "service_role"; if(k.startsWith("sb_publishable_")) return "anon";
  try{return String(JSON.parse(Buffer.from(k.split(".")[1],"base64url").toString()).role);}catch{return "unknown";}};
