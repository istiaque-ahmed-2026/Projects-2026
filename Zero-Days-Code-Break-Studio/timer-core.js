/* Break Studio core: Phase 1. Pure functions; time is injected for tests. */
function createCore(){
  const MIN=1000,MAX=43200000;
  const valid=n=>Number.isSafeInteger(n)&&n>=MIN&&n<=MAX;
  const initial=()=>({total:1200000,remaining:1200000,end:null,started:null,completed:null,mode:"break",custom:"",hour12:true,overtime:false,presets:[]});
  const left=(s,now)=>s.end===null?s.remaining:Math.max(0,Math.min(s.total,s.end-now));
  const settle=(s,now)=>s.end!==null&&s.end<=now?{...s,remaining:0,completed:s.end,end:null}:s;
  const duration=(s,n)=>valid(n)?{...s,total:n,remaining:n,end:null,started:null,completed:null}:s;
  const toggle=(s,now)=>{s=settle(s,now);if(s.end!==null)return {...s,remaining:left(s,now),end:null};const n=s.remaining||s.total;return {...s,remaining:n,end:now+n,started:s.completed!==null||s.started===null?now:s.started,completed:null};};
  const adjust=(s,delta,now)=>{s=settle(s,now);if(!Number.isSafeInteger(delta)||s.completed!==null)return s;const l=left(s,now),next=l+delta,total=s.total+delta;if(!valid(next)||!valid(total)||next>total)return s;return {...s,total,remaining:next,end:s.end===null?null:now+next};};
  const elapsed=(s,now)=>Math.max(0,s.total-left(s,now));
  const clock=(t,h12=true,seconds=false)=>new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Dhaka",hour:"2-digit",minute:"2-digit",...(seconds?{second:"2-digit"}:{}),hourCycle:h12?"h12":"h23"}).format(t);
  const dateKey=t=>new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Dhaka",year:"numeric",month:"2-digit",day:"2-digit"}).format(t);
  const dateLabel=t=>new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Dhaka",weekday:"short",day:"numeric",month:"short",year:"numeric"}).format(t);
  const nextReturn=(hh,mm,now)=>{if(!Number.isInteger(hh)||hh<0||hh>23||!Number.isInteger(mm)||mm<0||mm>59)return null;const shifted=new Date(now+21600000);let target=Date.UTC(shifted.getUTCFullYear(),shifted.getUTCMonth(),shifted.getUTCDate(),hh,mm)-21600000;if(target<=now)target+=86400000;const n=target-now;return valid(n)?target:null;};
  const fmt=ms=>{const n=Math.max(0,Math.ceil(ms/1000)),h=Math.floor(n/3600),m=Math.floor(n/60)%60,s=n%60,p=x=>String(x).padStart(2,"0");return (h?p(h)+":":"")+p(m)+":"+p(s);};
  const restore=(p,now)=>{const s=initial();if(!p||!valid(p.total)||!Number.isSafeInteger(p.remaining)||p.remaining<0||p.remaining>p.total)return s;const time=x=>Number.isSafeInteger(x)&&x>0&&x<=now+MAX?x:null;return settle({...s,total:p.total,remaining:p.remaining,end:time(p.end)!==null&&p.end<=now+p.total?time(p.end):null,started:time(p.started)!==null&&p.started<=now?time(p.started):null,completed:time(p.completed)!==null&&p.completed<=now&&p.remaining===0&&p.end===null?time(p.completed):null,mode:["break","rest","away","custom"].includes(p.mode)?p.mode:"break",custom:typeof p.custom==="string"?p.custom.slice(0,85):"",hour12:p.hour12!==false,overtime:p.overtime===true,presets:Array.isArray(p.presets)?[...new Set(p.presets.filter(valid))].slice(0,12):[]},now);};
  return {MIN,MAX,valid,initial,left,settle,duration,toggle,adjust,elapsed,clock,dateKey,dateLabel,nextReturn,fmt,restore};
}
const Core=createCore();
