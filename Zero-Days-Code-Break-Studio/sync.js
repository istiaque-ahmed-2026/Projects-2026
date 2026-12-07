/* Phase 3 local and optional authenticated relay synchronization. */
function createSyncSchema(Core,Brand,Design){
 const snapshot=(s,p,d)=>({timer:s,brand:p,design:Design.normalize(d)});
 const normalize=(x,now)=>{if(!x||typeof x!=="object"||!x.timer||!Core.valid(x.timer.total)||!Number.isSafeInteger(x.timer.remaining)||x.timer.remaining<0||x.timer.remaining>x.timer.total||!x.brand||typeof x.brand!=="object"||Array.isArray(x.brand)||!x.design||typeof x.design!=="object"||Array.isArray(x.design))return null;return snapshot(Core.restore(x.timer,now),Brand.normalize(x.brand),Design.normalize(x.design))};
 const validToken=x=>typeof x==="string"&&/^[a-f0-9]{64}$/.test(x);
 const packet=x=>x&&Number.isSafeInteger(x.revision)&&x.revision>=0&&(x.state===null||typeof x.state==="object");
 return {snapshot,normalize,validToken,packet};
}
const SyncSchema=createSyncSchema(Core,Brand,Design);

function createStudioSync(opts){
 const {viewer,token,storage,onState,onStatus,fetcher,now}=opts;
 const key="zdc-studio-snapshot-v3";
 let lastLocal="",lastRemote="",revision=-1,ready=!token,busy=false,pending=null;
 function safeParse(x){try{return JSON.parse(x)}catch{return null}}
 function localRead(){if(token)return;try{const raw=storage.getItem(key);if(raw&&raw!==lastLocal){lastLocal=raw;const clean=SyncSchema.normalize(safeParse(raw),now());if(clean){onState(clean);onStatus("Local sync · connected")}}}catch{onStatus("Local storage unavailable")}}
 function localWrite(state){if(viewer||token)return;const raw=JSON.stringify(state);if(raw!==lastLocal){lastLocal=raw;try{storage.setItem(key,raw);onStatus("Local sync · ready")}catch{onStatus("Local storage unavailable")}}}
 async function request(method,body){return fetcher("./api/session",{method,headers:{Authorization:"Bearer "+token,...(body?{"Content-Type":"application/json"}:{})},...(body?{body:JSON.stringify(body)}:{}),cache:"no-store",referrerPolicy:"no-referrer"})}
 function ingest(packet){if(!SyncSchema.packet(packet))throw Error("Malformed relay reply");revision=packet.revision;const clean=packet.state&&SyncSchema.normalize(packet.state,now());if(packet.state!==null&&!clean)throw Error("Invalid relay snapshot");if(clean){lastRemote=JSON.stringify(clean);ready=true;onState(clean)}else ready=true}
 async function poll(){if(!token){localRead();return}if(busy)return;busy=true;try{
   if(!ready||viewer||!pending){const res=await request("GET");if(!res.ok)throw Error("Relay access or connection unavailable");const q=await res.json();if(!SyncSchema.packet(q))throw Error("Invalid relay state");if(!ready||q.revision!==revision){if(q.state!==null)pending=null;ingest(q)}}
   if(ready&&!viewer&&pending){const state=pending;pending=null;let res;try{res=await request("PUT",{revision,state})}catch(e){pending=state;throw e}const q=await res.json();if(res.status===409){pending=null;ingest(q);onStatus("Conflict: latest controller state restored");return}if(!res.ok){pending=state;throw Error("Relay write rejected")}if(!SyncSchema.packet(q))throw Error("Invalid relay response");revision=q.revision;lastRemote=JSON.stringify(state)}
   onStatus("Private relay · connected");
 }catch{ready=false;onStatus("Private relay · disconnected / waiting")}finally{busy=false}}
 function publish(state){if(viewer)return;if(!token){localWrite(state);return}const raw=JSON.stringify(state);if(raw!==lastRemote&&(!pending||JSON.stringify(pending)!==raw))pending=state}
 return {poll,publish,localRead,isReady:()=>ready,viewer};
}
