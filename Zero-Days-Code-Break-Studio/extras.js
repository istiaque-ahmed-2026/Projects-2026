/* Phase 4: local audio preferences, observed session ledger and validated settings backups. */
function createExtras(Core,Brand,Design){
 const MAX=200,DAY=86400000,OFFSET=21600000;
 const sounds={soft:[523.25,659.25,783.99],digital:[660,880,660],gentle:[392,523.25]};
 const prefs=(x={})=>({sound:Object.hasOwn(sounds,x.sound)?x.sound:"soft",volume:typeof x.volume==="number"&&Number.isFinite(x.volume)?Math.min(1,Math.max(0,x.volume)):.35,mute:x.mute!==false,reminder:x.reminder!==false,completion:x.completion!==false,musicVolume:typeof x.musicVolume==="number"&&Number.isFinite(x.musicVolume)?Math.min(1,Math.max(0,x.musicVolume)):.15,name:typeof x.name==="string"?x.name.slice(0,60):"",group:Number.isSafeInteger(x.group)&&x.group>0?x.group:0});
 const validTime=x=>Number.isSafeInteger(x)&&x>0&&x<4102444800000;
 const dayKey=t=>new Date(t+OFFSET).toISOString().slice(0,10);
 const nextDay=t=>(Math.floor((t+OFFSET)/DAY)+1)*DAY-OFFSET;
 const blank=()=>({rows:[],last:null});
 function normalizeLedger(x){
  if(!x||!Array.isArray(x.rows))return blank();
  const rows=[],seen=new Set();
  for(const r of x.rows.slice(-MAX)){if(!r||!validTime(r.id)||seen.has(r.id))continue;seen.add(r.id);
   const days={};if(r.days&&typeof r.days==="object")for(const [k,v] of Object.entries(r.days).slice(-60))if(/^\d{4}-\d{2}-\d{2}$/.test(k)&&Number.isSafeInteger(v)&&v>=0&&v<=DAY)days[k]=v;
   rows.push({id:r.id,name:typeof r.name==="string"?r.name.slice(0,60):"",group:Number.isSafeInteger(r.group)?r.group:0,days,status:["running","paused","completed","stopped"].includes(r.status)?r.status:"stopped"});
  }
  const a=x.last,last=a&&validTime(a.id)&&validTime(a.at)&&(a.end===null||validTime(a.end))&&rows.some(r=>r.id===a.id)?{id:a.id,at:a.at,end:a.end}:null;
  return {rows,last};
 }
 function observe(ledger,s,p,now){
  const previous=ledger.last,old=previous&&ledger.rows.find(r=>r.id===previous.id),id=validTime(s.started)?s.started:null;
  if(old&&previous.end!==null&&now>=previous.at){
   let until=Math.min(now,previous.end);
   if(id===previous.id&&s.end===null&&s.completed===null)until=Math.min(until,previous.end-s.remaining);
   let from=Math.max(previous.at,until-Core.MAX);while(from<until){const end=Math.min(until,nextDay(from)),day=dayKey(from);old.days[day]=Math.min(DAY,(old.days[day]||0)+end-from);from=end}
  }
  if(old&&old.id!==id&&old.status!=="completed")old.status="stopped";
  if(!id){ledger.last=null;return ledger}
  let row=ledger.rows.find(r=>r.id===id);
  if(!row){row={id,name:p.name||"Break",group:p.group,days:{},status:"paused"};ledger.rows.push(row);ledger.rows=ledger.rows.slice(-MAX)}
  row.status=s.completed!==null?"completed":s.end!==null?"running":"paused";
  ledger.last={id,at:now,end:s.end};
  return ledger;
 }
 const total=r=>Object.values(r.days).reduce((a,b)=>a+b,0);
 function summarize(ledger,group,now){
  const rows=ledger.rows,done=rows.filter(r=>r.status==="completed");
  return {today:rows.reduce((a,r)=>a+(r.days[dayKey(now)]||0),0),sessionCount:rows.filter(r=>r.group===group).length,total:rows.length,completed:done.length,average:done.length?Math.round(done.reduce((a,r)=>a+total(r),0)/done.length):0};
 }
 const csvCell=v=>'"'+String(v).replace(/^[\s\u0000-\u001f]*[=+\-@]/,"'$&").replace(/"/g,'""')+'"';
 const csv=ledger=>["Started (ISO UTC),Session name,Stream group,Status,Observed active seconds",...ledger.rows.map(r=>[new Date(r.id).toISOString(),r.name,r.group,r.status,Math.round(total(r)/1000)].map(csvCell).join(","))].join("\r\n");
 const backup=(s,p,d,profiles,a)=>({format:"zdc-settings",schema:1,timer:{total:s.total,hour12:s.hour12,overtime:s.overtime,presets:s.presets},brand:Brand.normalize(p),design:Design.normalize(d),profiles:Design.profiles(profiles),audio:prefs({...a,group:0,name:""})});
 function parseBackup(x){if(!x||x.format!=="zdc-settings"||x.schema!==1||!x.timer||!Core.valid(x.timer.total)||!x.brand||typeof x.brand!=="object"||Array.isArray(x.brand)||!x.design||typeof x.design!=="object"||Array.isArray(x.design)||!x.audio||typeof x.audio!=="object"||Array.isArray(x.audio)||!Array.isArray(x.profiles))return null;return backup(Core.restore({...Core.initial(),...x.timer,end:null,started:null,completed:null,remaining:x.timer.total},Date.now()),x.brand,x.design,x.profiles,x.audio)}
 function alerts(previous,s,now){
  if(!s.started||previous.id!==s.started)return {id:s.started,remaining:Core.left(s,now),end:s.end,completed:s.completed,events:[]};
  const rem=Core.left(s,now),events=[];
  if(previous.end!==null&&s.end!==null&&previous.remaining>60000&&rem<=60000&&rem>0&&previous.end===s.end)events.push("reminder");
  if(s.completed!==null&&previous.completed!==s.completed&&previous.end!==null&&now-s.completed<15000)events.push("completion");
  return {id:s.started,remaining:rem,end:s.end,completed:s.completed,events};
 }
 return {sounds,prefs,dayKey,nextDay,blank,normalizeLedger,observe,total,summarize,csv,backup,parseBackup,alerts};
}
const Extras=createExtras(Core,Brand,Design);
