/* Phase 1 browser adapter */
(function browserApp(){
  "use strict";
  const $=id=>document.getElementById(id),key="zdc-break-studio-v2";
  let s=Core.initial(),undo=null,lastText="",lastStatus="",wake=null,wakePending=false;
  const modes={break:["Taking a short break.","Grab some water, stretch, and we’ll continue shortly."],rest:["Taking a rest.","A little time to recharge. We’ll continue when the break is over."],away:["Away for a while.","Thanks for being here. I’ll be back after the countdown."],custom:["Be right back.","Thanks for being here. We’ll continue shortly."]};
  try{const stored=localStorage.getItem(key);if(stored)s=Core.restore(JSON.parse(stored),Date.now());else{const legacy=JSON.parse(localStorage.getItem("zdc-break-studio-v1"));if(legacy)s=Core.restore({...legacy,completed:legacy.done?Date.now():null},Date.now())}}catch{}
  function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{}}
  function note(t){$("note").textContent=t}
  function setText(id,t){const el=$(id);if(el.textContent!==t)el.textContent=t}
  function animate(el,cls){el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls)}
  function record(){undo={...s,presets:[...s.presets]};$("undo").disabled=false}
  function confirmChange(){return s.end===null||window.confirm("Replace the running countdown? You can undo this change.")}
  function setDuration(n){if(!Core.valid(n)){note("Enter a duration from 1 second to 12 hours.");return}if(!confirmChange())return;record();s=Core.duration(s,n);save();render();note("Duration set. Press Start.")}
  async function updateWake(){const wanted=$("wake").checked&&s.end!==null&&document.visibilityState==="visible";if(!wanted){if(wake){try{await wake.release()}catch{}wake=null}return}if(!wake&&!wakePending){wakePending=true;try{if(!navigator.wakeLock)throw Error("unsupported");const lock=await navigator.wakeLock.request("screen");if(!$("wake").checked||s.end===null||document.visibilityState!=="visible"){await lock.release();return}wake=lock;lock.addEventListener("release",()=>{if(wake===lock)wake=null});}catch{$("wake").checked=false;note("Screen wake lock unavailable in this browser or context.")}finally{wakePending=false}}}
  function render(){
    const now=Date.now(),settled=Core.settle(s,now);if(settled!==s){s=settled;save();note("Break complete. Reset or start again.");}
    const l=Core.left(s,now),running=s.end!==null,done=s.completed!==null&&l===0,txt=done&&s.overtime?"+"+Core.fmt(now-s.completed):Core.fmt(l),status=done?"BREAK COMPLETE":running?"BREAK IN PROGRESS":l<s.total?"PAUSED":"STANDBY";
    if(lastText!==txt){setText("timer",txt);animate($("timer"),"tick");lastText=txt}
    $("timer").classList.toggle("long",txt.replace("+","").length>5);
    const u=txt.replace("+","").length>5?["HR","MIN","SEC"]:["MIN","SEC"];if($("units").children.length!==u.length)$("units").replaceChildren(...u.map(t=>{const el=document.createElement("span");el.textContent=t;return el}));
    $("stage").classList.toggle("running",running);$("stage").classList.toggle("completed",done);$("stage").dataset.level=running&&l<=60000?"urgent":running&&l<=300000?"soon":"normal";
    if(lastStatus!==status){animate(document.querySelector(".hero"),"state-change");lastStatus=status}
    setText("status",status);setText("eyebrow",done?"INTERMISSION COMPLETE":"STREAM INTERMISSION");setText("headline",done?"Ready to continue.":s.mode==="custom"?(s.custom.trim()||modes.custom[0]):modes[s.mode][0]);setText("message",done?"Thanks for waiting. We’ll be back on screen shortly.":modes[s.mode][1]);
    const pct=Math.max(0,Math.min(100,l/s.total*100));$("bar").style.width=pct+"%";$("ringProgress").setAttribute("stroke-dashoffset",String(100-pct));$("track").setAttribute("aria-valuenow",String(Math.ceil(pct)));setText("percent",Math.ceil(pct)+"%");
    setText("duration",Core.fmt(s.total));setText("clock",Core.clock(now,s.hour12,true));setText("today",Core.dateLabel(now));setText("return",running?Core.clock(s.end,s.hour12):"—");setText("returnDate",running&&Core.dateKey(s.end)!==Core.dateKey(now)?Core.dateLabel(s.end):"");setText("started",s.started!==null?Core.clock(s.started,s.hour12):"—");setText("elapsed",Core.fmt(Core.elapsed(s,now)));setText("toggle",running?"Ⅱ Pause":done?"▶ Restart":l<s.total?"▶ Resume":"▶ Start");
    document.querySelectorAll("[data-min]").forEach(b=>b.classList.toggle("active",Number(b.dataset.min)*60000===s.total));document.querySelectorAll("[data-adjust]").forEach(b=>b.disabled=done||!Core.valid(l+Number(b.dataset.adjust)*60000)||!Core.valid(s.total+Number(b.dataset.adjust)*60000));
    if(wake||$("wake").checked)void updateWake();
  }
  function toggle(){s=Core.toggle(s,Date.now());save();render();note(s.end!==null?"Countdown running.":"Timer paused.")}
  function reset(){if(!confirmChange())return;record();s=Core.duration(s,s.total);save();render();note("Timer reset.")}
  function syncFields(){$("hour12").checked=s.hour12;$("overtime").checked=s.overtime;$("mode").value=s.mode;$("customMessage").value=s.custom;$("customMessage").hidden=s.mode!=="custom";saved()}
  function saved(){const el=$("savedPresets");el.replaceChildren();s.presets.forEach(n=>{const b=document.createElement("button");b.textContent=Core.fmt(n);b.title="Use saved preset";b.onclick=()=>setDuration(n);const x=document.createElement("button");x.textContent="×";x.setAttribute("aria-label","Remove preset "+Core.fmt(n));x.onclick=()=>{record();s.presets=s.presets.filter(v=>v!==n);save();saved()};el.append(b,x)})}
  function hide(){const b=$("shell").classList.toggle("broadcast");if(b)$("show").blur();else $("hide").focus()}
  async function full(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{note("Fullscreen unavailable. Use your browser’s fullscreen option.")}}
  function neural(){const el=$("neural"),ns="http://www.w3.org/2000/svg",points=[];for(let i=0;i<38;i++){const x=(i*197+73)%1600,y=(i*i*29+i*47+41)%900;points.push([x,y])}function add(tag,attrs){const e=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,String(v)));el.append(e);return e}for(let i=0;i<points.length;i++){for(let j=i+1;j<points.length;j++){const [x,y]=points[i],[a,b]=points[j];if(Math.hypot(x-a,y-b)<230)add("line",{x1:x,y1:y,x2:a,y2:b})}const [x,y]=points[i];const e=add("circle",{cx:x,cy:y,r:1.5+(i%3)*.6});e.style.animationDelay=-(i%11)*.7+"s"}}
  syncFields();neural();
  $("mode").onchange=e=>{s.mode=e.target.value;$("customMessage").hidden=s.mode!=="custom";save();render()};$("customMessage").oninput=e=>{s.custom=e.target.value;save();render()};
  $("hour12").onchange=e=>{s.hour12=e.target.checked;save();render()};$("overtime").onchange=e=>{s.overtime=e.target.checked;save();render()};$("wake").onchange=()=>{void updateWake()};
  $("presets").onclick=e=>{const b=e.target.closest("[data-min]");if(b)setDuration(Number(b.dataset.min)*60000)};
  $("customForm").onsubmit=e=>{e.preventDefault();setDuration((Number($("hours").value)*3600+Number($("minutes").value)*60+Number($("seconds").value))*1000)};
  $("returnForm").onsubmit=e=>{e.preventDefault();const h=Number($("returnHour").value)%12+($("returnPeriod").value==="PM"?12:0),m=Number($("returnMinute").value),now=Date.now(),end=Core.nextReturn(h,m,now);if(end===null){note("Return must be within the next 12 hours.");return}if(!confirmChange())return;record();s=Core.toggle(Core.duration(s,end-now),now);save();render();note("Countdown started for the specified return time.")};
  document.querySelectorAll("[data-adjust]").forEach(b=>b.onclick=()=>{const n=Core.adjust(s,Number(b.dataset.adjust)*60000,Date.now());if(n===s){note("Adjustment exceeds supported duration.");return}record();s=n;save();render()});
  $("savePreset").onclick=()=>{if(s.presets.includes(s.total)){note("Preset already saved.");return}if(s.presets.length>=12){note("Remove a saved preset first (maximum 12).");return}record();s.presets=[...s.presets,s.total];save();saved();note("Preset saved.")};
  $("undo").onclick=()=>{if(!undo)return;s=Core.settle(undo,Date.now());undo=null;$("undo").disabled=true;syncFields();save();render();note("Previous timer state restored.")};
  $("toggle").onclick=toggle;$("reset").onclick=reset;$("hide").onclick=hide;$("show").onclick=hide;$("full").onclick=full;
  document.addEventListener("fullscreenchange",()=>setText("full",document.fullscreenElement?"Exit fullscreen":"⛶ Fullscreen"));
  document.addEventListener("keydown",e=>{if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||["INPUT","SELECT","TEXTAREA"].includes(document.activeElement?.tagName))return;const k=e.key.toLowerCase();if(k===" "&&document.activeElement?.tagName!=="BUTTON"){e.preventDefault();toggle()}if(k==="r")reset();if(k==="h")hide();if(k==="f")full()});
  document.addEventListener("visibilitychange",()=>{render();void updateWake()});render();setInterval(render,200);
})();
