/* Optional local/private-LAN relay. No cloud deployment required. */
"use strict";
const http=require("node:http"),https=require("node:https"),fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto");
const {createRelayGate}=require("./relay-gate.cjs");
const host=process.env.BREAK_HOST||"127.0.0.1",port=Number(process.env.BREAK_PORT||8787),tls=Boolean(process.env.BREAK_TLS_CERT&&process.env.BREAK_TLS_KEY);
if(!Number.isInteger(port)||port<1024||port>65535)throw Error("Invalid port");
if(!tls&&!["127.0.0.1","::1","localhost"].includes(host))throw Error("Non-loopback relay requires trusted TLS certificate and key.");
if(!/^[a-zA-Z0-9.:-]+$/.test(host))throw Error("Invalid host");
const owner=crypto.randomBytes(32).toString("hex"),reader=crypto.randomBytes(32).toString("hex");
const equal=(a,b)=>typeof a==="string"&&a.length===b.length&&crypto.timingSafeEqual(Buffer.from(a),Buffer.from(b));
const vm=require("node:vm");const schema=vm.runInNewContext(["timer-core.js","brand.js","design.js","sync.js"].map(n=>fs.readFileSync(path.join(__dirname,n),"utf8")).join("\n")+"\nSyncSchema",{Intl,Date},{timeout:1000});const gate=createRelayGate(owner,reader,equal,x=>schema.normalize(x,Date.now()));
const allowed=new Set(["index.html","broadcast.html","quality.js","timer-core.js","brand.js","design.js","sync.js","app.js","studio.css","extras.js","extras.css","pwa.js","sw.js","manifest.webmanifest","icon-192.png","icon-512.png"]);
const types={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".webmanifest":"application/manifest+json",".png":"image/png"};
const authority=host.includes(":")?"["+host+"]":host,origin=(tls?"https":"http")+"://"+authority+":"+port;
function headers(res){res.setHeader("Cache-Control","no-store");res.setHeader("Referrer-Policy","no-referrer");res.setHeader("X-Content-Type-Options","nosniff");res.setHeader("Content-Security-Policy","default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://yt3.ggpht.com https://i.ytimg.com; connect-src 'self'; media-src 'self' blob:; manifest-src 'self'; worker-src 'self'; frame-src 'self'; frame-ancestors 'self'; base-uri 'none'; form-action 'self'; object-src 'none'");}
function json(res,status,body){res.writeHead(status,{"Content-Type":"application/json; charset=utf-8"});res.end(JSON.stringify(body))}
async function handler(req,res){
 headers(res);
 if(req.headers.host!==authority+":"+port)return json(res,403,{error:"Host not allowed"});
 const u=new URL(req.url,origin);
 if(u.pathname==="/api/session"){
  if(req.headers.origin&&req.headers.origin!==origin)return json(res,403,{error:"Origin not allowed"});
  const token=(req.headers.authorization||"").replace(/^Bearer /,"");
  if(!/^[a-f0-9]{64}$/.test(token))return json(res,401,{error:"Unauthorized"});
  if(req.method==="GET"){const r=gate.read(token);return json(res,r.status,r.body)}
  if(req.method!=="PUT")return json(res,405,{error:"Method not allowed"});
  if(!equal(token,owner))return json(res,403,{error:"Controller access required"});
  if(!String(req.headers["content-type"]||"").startsWith("application/json"))return json(res,415,{error:"JSON required"});
  let size=0,parts=[];try{for await(const chunk of req){size+=chunk.length;if(size>600000){json(res,413,{error:"State too large"});return}parts.push(chunk)}const r=gate.write(token,JSON.parse(Buffer.concat(parts).toString("utf8")));return json(res,r.status,r.body)}catch{return json(res,400,{error:"Invalid JSON"})}
 }
 if(req.method!=="GET"&&req.method!=="HEAD")return json(res,405,{error:"Method not allowed"});
 const name=u.pathname==="/"?"index.html":u.pathname.slice(1);if(!allowed.has(name))return json(res,404,{error:"Not found"});
 try{const file=fs.readFileSync(path.join(__dirname,name));res.writeHead(200,{"Content-Type":types[path.extname(name)]||"application/octet-stream"});res.end(req.method==="HEAD"?undefined:file)}catch{json(res,404,{error:"Not found"})}
}
const server=tls?https.createServer({cert:fs.readFileSync(process.env.BREAK_TLS_CERT),key:fs.readFileSync(process.env.BREAK_TLS_KEY)},handler):http.createServer(handler);
server.requestTimeout=15000;server.headersTimeout=10000;
server.listen(port,host,()=>{console.log("Private control URL (do not share): "+origin+"/index.html#relay="+owner);console.log("Read-only OBS URL: "+origin+"/broadcast.html#relay="+reader);console.log("For phone control use the private control URL only on your own device. Keep the relay on a trusted network; do not expose it publicly. Session resets on server restart.")});
