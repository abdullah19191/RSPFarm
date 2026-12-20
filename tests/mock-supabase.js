// Local stand-in for Supabase's REST API (in-memory). Lets the order route be exercised end to end WITHOUT your real database.
const http=require("http");const rows=[];
http.createServer((req,res)=>{let b="";req.on("data",c=>b+=c);req.on("end",()=>{const u=new URL(req.url,"http://x");const q=Object.fromEntries(u.searchParams);const J={"content-type":"application/json"};
 if(u.pathname==="/dump"){res.writeHead(200,J);return res.end(JSON.stringify(rows));}
 if(req.method==="HEAD"){res.writeHead(200,{"content-range":`*/${rows.length}`});return res.end();}
 if(req.method==="POST"){const r=JSON.parse(b);if(rows.some(x=>x.idempotency_key===r.idempotency_key||x.ref===r.ref)){res.writeHead(409,J);return res.end(JSON.stringify({code:"23505",message:"duplicate key"}));}rows.push(r);res.writeHead(201);return res.end();}
 if(req.method==="PATCH"){const m=rows.find(x=>x.ref===(q.ref||"").slice(3));if(m)Object.assign(m,JSON.parse(b));res.writeHead(204);return res.end();}
 let out=rows;for(const[k,v]of Object.entries(q))if(String(v).startsWith("eq."))out=out.filter(x=>String(x[k])===v.slice(3));
 if((req.headers.accept||"").includes("pgrst.object")){if(out.length!==1){res.writeHead(406,J);return res.end(JSON.stringify({code:"PGRST116",message:"0 rows",details:"The result contains 0 rows"}));}res.writeHead(200,J);return res.end(JSON.stringify(out[0]));}
 res.writeHead(200,J);res.end(JSON.stringify(out));});}).listen(3222);
