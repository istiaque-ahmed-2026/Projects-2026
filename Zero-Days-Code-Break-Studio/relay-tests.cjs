/* Actual loopback HTTP integration; never logs access keys. */
"use strict";
const assert=require("node:assert/strict"),http=require("node:http"),{spawn}=require("node:child_process"),path=require("node:path");
(async()=>{
 const probe=http.createServer();await new Promise(r=>probe.listen(0,"127.0.0.1",r));const port=probe.address().port;await new Promise(r=>probe.close(r));
 const env={...process.env,BREAK_HOST:"127.0.0.1",BREAK_PORT:String(port)};delete env.BREAK_TLS_CERT;delete env.BREAK_TLS_KEY;
 const child=spawn(process.execPath,[path.join(__dirname,"relay-server.cjs")],{env,stdio:["ignore","pipe","pipe"]});
 try{
  const keys=await new Promise((resolve,reject)=>{let out="";const timeout=setTimeout(()=>reject(Error("Relay startup timeout")),8000);child.stdout.on("data",buf=>{out+=buf;const found=[...out.matchAll(/#relay=([a-f0-9]{64})/g)];if(found.length>=2){clearTimeout(timeout);resolve([found[0][1],found[1][1]])}});child.once("exit",()=>{clearTimeout(timeout);reject(Error("Relay exited before startup"))})});
  const [owner,reader]=keys,origin="http://127.0.0.1:"+port,api=origin+"/api/session";
  const send=(method,token,data,extra={})=>fetch(api,{method,headers:{...(token?{Authorization:"Bearer "+token}:{}),...(data?{"Content-Type":"application/json"}:{}),...extra},...(data?{body:JSON.stringify(data)}:{})});
  assert.equal((await send("GET",null)).status,401);assert.equal((await send("PUT",reader,{revision:0,state:{}})).status,403);assert.equal((await send("GET",owner,null,{Origin:"https://example.invalid"})).status,403);
  assert.equal((await send("PUT",owner,{revision:0,state:{timer:{total:0},brand:{},design:{}}})).status,400);
  const now=Date.now(),state={timer:{total:60000,remaining:60000,end:now+60000,started:now,completed:null},brand:{mode:"study"},design:{theme:"matrix"}};
  assert.equal((await send("PUT",owner,{revision:0,state})).status,200);
  const read=await send("GET",reader);assert.equal(read.status,200);assert.equal((await read.json()).state.design.theme,"matrix");assert.equal(read.headers.get("cache-control"),"no-store");
  assert.equal((await send("PUT",owner,{revision:0,state})).status,409);
  assert.equal((await fetch(origin+"/relay-server.cjs")).status,404);assert.equal((await fetch(origin+"/quality.js")).status,200);assert.equal((await fetch(origin+"/icon-192.png")).status,200);
  console.log("PASS actual relay loopback: authentication, origin, schema, CAS, no-store, public allowlist");
 }finally{child.kill()}
})().catch(e=>{console.error(e.message);process.exitCode=1});
