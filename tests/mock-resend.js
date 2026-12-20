// Local stand-in for Resend (development tests only). POST / stores the email; GET /dump returns them.
const http=require("http");const mails=[];
http.createServer((req,res)=>{let b="";req.on("data",c=>b+=c);req.on("end",()=>{
 if(req.url==="/dump"){res.writeHead(200,{"content-type":"application/json"});return res.end(JSON.stringify(mails));}
 mails.push({auth:req.headers.authorization,body:JSON.parse(b)});res.writeHead(200,{"content-type":"application/json"});res.end('{"id":"test"}');});}).listen(3223);
