/* Phases 1–3 browser adapter */
(function browserApp(){
  "use strict";
  const $=id=>document.getElementById(id),key="zdc-break-studio-v2";
  let s=Core.initial(),undo=null,lastText="",lastStatus="",wake=null,wakePending=false;
  try{const stored=localStorage.getItem(key);if(stored)s=Core.restore(JSON.parse(stored),Date.now());else{const legacy=JSON.parse(localStorage.getItem("zdc-break-studio-v1"));if(legacy)s=Core.restore({...legacy,completed:legacy.done?Date.now():null},Date.now())}}catch{}
  const brandKey="zdc-break-studio-brand-v2";let p=Brand.defaults(s);try{p=Brand.normalize(JSON.parse(localStorage.getItem(brandKey)),s)}catch{}
  const viewer=document.body.dataset.view==="broadcast",themeKey="zdc-studio-design-v3",profilesKey="zdc-studio-profiles-v3";
  let token=new URLSearchParams(location.hash.slice(1)).get("relay")||"";if(!SyncSchema.validToken(token))token="";
  let d=Design.defaults(),themeProfiles=[];try{d=Design.normalize(JSON.parse(localStorage.getItem(themeKey)));themeProfiles=Design.profiles(JSON.parse(localStorage.getItem(profilesKey)))}catch{}
  let seenState=!viewer&&!token,studioSync=null,appliedDesign="";
  const syncStatus=t=>{setText("syncStatus",t);if(!viewer&&token){const connected=t.includes("connected")&&!t.includes("disconnected")||t.startsWith("Conflict");document.querySelector(".control-grid").inert=!connected;$("brandSettings").inert=!connected;$("designSettings").inert=!connected;}if(viewer&&(!seenState||t.includes("disconnected"))){document.body.dataset.waiting="1";$("syncWait").hidden=false;setText("syncWait",t.includes("disconnected")?"Relay disconnected · waiting for reconnection":"Waiting for the control dashboard…")}else if(viewer){document.body.dataset.waiting="0";$("syncWait").hidden=true}};
  function saveBrand(){if(viewer)return;try{localStorage.setItem(brandKey,JSON.stringify(p))}catch{}}
  function saveDesign(){if(viewer)return;try{localStorage.setItem(themeKey,JSON.stringify(d))}catch{note("Theme storage unavailable; settings are temporary.")}}
  function receiveState(state){s=state.timer;p=state.brand;d=state.design;seenState=true;if(!viewer){save();saveBrand();saveDesign();syncFields();syncDesignFields()}else{document.body.dataset.waiting="0";$("syncWait").hidden=true}render()}
  function broadcastURL(){const url=new URL("broadcast.html",location.href);if(token){const reader=$("readerKey").value.trim();if(!SyncSchema.validToken(reader))return null;url.hash="relay="+reader}return url.href}
  function updatePreview(){if(viewer)return;const u=broadcastURL();$("openBroadcast").href=u||"broadcast.html";$("openBroadcast").ariaDisabled=String(!u);if(!$("previewWrap").hidden&&u&&$("livePreview").src!==u)$("livePreview").src=u;else if(!u)$("livePreview").removeAttribute("src")}
  function syncDesignFields(){if(viewer)return;$("outputLayout").value=d.layout;$("accentColor").value=d.accent||Design.themes[d.theme].accent;$("backgroundStyle").value=d.background;$("motionSpeed").value=d.speed;$("glowIntensity").value=d.glow;$("timerFont").value=d.font;$("fontScale").value=d.fontScale;for(const k of ["logo","clock","timer","social","progress"])$("layout"+k[0].toUpperCase()+k.slice(1)).checked=d[k];document.querySelectorAll("[data-theme-choice]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.themeChoice===d.theme)));const [w,h]=Design.sizes[d.layout];setText("outputSize",w+" × "+h);$("previewWrap").style.aspectRatio=w+"/"+h}
  function fitStage(){if(!viewer)return;const f=Design.fit(window.innerWidth,window.innerHeight,d.layout);$("stage").style.setProperty("--fit-w",f.width+"px");$("stage").style.setProperty("--fit-h",f.height+"px")}
  function applyDesign(){const raw=JSON.stringify(d);if(raw===appliedDesign)return;appliedDesign=raw;const stage=$("stage"),t=Design.themes[d.theme];stage.dataset.theme=d.theme;stage.dataset.bg=d.background;stage.dataset.layout=d.layout;for(const k of ["bg","middle","panel","text","muted","accent","blue"])stage.style.setProperty("--theme-"+k,k==="accent"?(d.accent||t.accent):t[k]);stage.style.setProperty("--motion-speed",d.speed);stage.style.setProperty("--glow",d.glow);stage.style.setProperty("--timer-font",Design.fonts[d.font]);stage.style.setProperty("--font-scale",d.fontScale);stage.style.setProperty("--custom-image",d.image?'url("'+d.image+'")':"none");for(const k of ["logo","clock","timer","social","progress"])stage.dataset["hide"+k[0].toUpperCase()+k.slice(1)]=d[k]?"0":"1";document.body.dataset.overlay=viewer&&d.layout==="overlay"?"1":"0";fitStage()}
  function changeDesign(patch){if(viewer)return;d=Design.normalize({...d,...patch});saveDesign();syncDesignFields();render()}
  function refreshProfiles(){const el=$("themeProfiles");el.replaceChildren();const empty=document.createElement("option");empty.value="";empty.textContent="Choose profile";el.append(empty);themeProfiles.forEach((p,i)=>{const o=document.createElement("option");o.value=String(i);o.textContent=p.name;el.append(o)})}
  function storeProfiles(){try{localStorage.setItem(profilesKey,JSON.stringify(themeProfiles));return true}catch{note("Unable to save profiles: browser storage is full or unavailable.");return false}}
  function initDesign(){
    if(viewer){document.body.dataset.waiting="1";$("syncWait").hidden=false;window.addEventListener("resize",fitStage);return}
    Object.entries(Design.themes).forEach(([key,t])=>{const b=document.createElement("button");b.type="button";b.dataset.themeChoice=key;b.textContent=t.name;b.style.background=t.panel;b.style.color=t.text;b.onclick=()=>changeDesign({theme:key,accent:""});$("themeSwatches").append(b)});
    for(const [id,k,num] of [["outputLayout","layout",false],["accentColor","accent",false],["backgroundStyle","background",false],["motionSpeed","speed",true],["glowIntensity","glow",true],["timerFont","font",false],["fontScale","fontScale",true]])$(id).oninput=e=>changeDesign({[k]:num?Number(e.target.value):e.target.value});
    $("clearAccent").onclick=()=>changeDesign({accent:""});$("clearImage").onclick=()=>{changeDesign({image:"",background:"neural"});$("backgroundFile").value=""};
    $("backgroundFile").onchange=async e=>{const file=e.target.files[0];if(!file)return;if(!["image/png","image/jpeg","image/webp"].includes(file.type)||file.size>300000){note("Choose a PNG, JPEG or WebP image no larger than 300 KB.");e.target.value="";return}const reader=new FileReader();reader.onload=()=>{if(Design.imageOK(reader.result)){const img=new Image();img.onload=()=>changeDesign({image:reader.result,background:"image"});img.onerror=()=>note("The selected image could not be decoded.");img.src=reader.result}else note("Image format not supported.")};reader.readAsDataURL(file)};
    for(const k of ["logo","clock","timer","social","progress"])$("layout"+k[0].toUpperCase()+k.slice(1)).onchange=e=>changeDesign({[k]:e.target.checked});
    $("saveTheme").onclick=()=>{const name=$("profileName").value.trim().slice(0,40);if(!name){note("Enter a profile name.");return}const prev=themeProfiles;themeProfiles=Design.profiles([{name,design:d},...themeProfiles.filter(x=>x.name!==name)]);if(!storeProfiles())themeProfiles=prev;refreshProfiles();note("Theme profile updated on this device.")};
    $("loadTheme").onclick=()=>{const v=$("themeProfiles").value;if(v!==""&&themeProfiles[Number(v)])changeDesign(themeProfiles[Number(v)].design)};
    $("deleteTheme").onclick=()=>{const v=$("themeProfiles").value;if(v==="")return;const prev=themeProfiles;themeProfiles=themeProfiles.filter((_,i)=>i!==Number(v));if(!storeProfiles())themeProfiles=prev;refreshProfiles()};
    $("readerKey").oninput=updatePreview;$("openBroadcast").onclick=e=>{if(!broadcastURL()){e.preventDefault();note("Enter the relay’s read-only key first.")}};
    $("copyBroadcast").onclick=async()=>{const u=broadcastURL();if(!u){note("Enter the relay’s read-only key first.");return}try{await navigator.clipboard.writeText(u);note("Read-only broadcast URL copied.")}catch{window.prompt("Copy the read-only broadcast URL:",u)}};
    $("togglePreview").onclick=()=>{if($("previewWrap").hidden&&!broadcastURL()){note("Enter the read-only relay key first.");return}$("previewWrap").hidden=!$("previewWrap").hidden;setText("togglePreview",$("previewWrap").hidden?"Show live preview":"Hide live preview");if(!$("previewWrap").hidden)updatePreview()};
    refreshProfiles();syncDesignFields();updatePreview();
  }
  function save(){if(viewer)return;try{localStorage.setItem(key,JSON.stringify(s))}catch{}}
  const tr=k=>Brand.tr(p.language,k);
  const brandChecks=["showLogo","showCreator","showYouTubeQR","showPortfolioQR","showSocial","showSubscribe","showFeatured","showStats","ticker"];
  let logoFailed=false;
  function initBrand(){
    const d=Brand.data;const img=$("channelLogo");img.onerror=()=>{logoFailed=true;img.hidden=true;$("logoFallback").hidden=false};img.onload=()=>{logoFailed=false;img.hidden=!p.showLogo;$("logoFallback").hidden=p.showLogo};img.src=d.logo;
    $("youtubeQR").href=d.links.YouTube;$("portfolioQR").href=d.links.Portfolio;
    $("youtubeQRImage").querySelector("path").setAttribute("d",Brand.qrPath("YouTube"));$("portfolioQRImage").querySelector("path").setAttribute("d",Brand.qrPath("Portfolio"));
    Object.entries(d.links).forEach(([name,url])=>{const a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener noreferrer";a.textContent=name;$("socialBar").append(a)});
    d.videos.forEach(v=>{const o=document.createElement("option");o.value=v.id;o.textContent=v.title;$("featuredSelect").append(o)});
    $("featuredThumb").onerror=()=>{$("featuredThumb").hidden=true};$("featuredThumb").onload=()=>{$("featuredThumb").hidden=false};
    $("broadcastLanguage").onchange=e=>{p=Brand.normalize({...p,language:e.target.value});saveBrand();syncBrandFields();render()};
    $("featuredSelect").onchange=e=>{p=Brand.normalize({...p,videoId:e.target.value});saveBrand();render()};
    $("subscribeInterval").onchange=e=>{p=Brand.normalize({...p,subscribeInterval:Number(e.target.value)});e.target.value=p.subscribeInterval;saveBrand();render()};
    $("announcementInput").oninput=e=>{p.announcement=e.target.value.slice(0,240);saveBrand();render()};
    brandChecks.forEach(k=>{$(k).onchange=e=>{p[k]=e.target.checked;saveBrand();render()}});
    syncBrandFields();
  }
  function syncBrandFields(){
    const sel=$("mode");sel.replaceChildren();Object.entries(Brand.modes).forEach(([key,m])=>{const o=document.createElement("option");o.value=key;o.textContent=m.label[p.language==="bn"?1:0];sel.append(o)});sel.value=p.mode;
    $("customMessage").value=p.headline;$("customSubtitle").value=p.subtitle;$("customMessage").hidden=$("customSubtitle").hidden=p.mode!=="custom";
    $("broadcastLanguage").value=p.language;$("featuredSelect").value=p.videoId;$("subscribeInterval").value=p.subscribeInterval;$("announcementInput").value=p.announcement;brandChecks.forEach(k=>{$(k).checked=p[k]});
  }
  function renderBrand(running,done,elapsed){
    const d=Brand.data,stage=$("stage");stage.dataset.mode=p.mode;stage.dataset.lang=p.language;stage.lang=p.language==="en"?"en":"bn";
    document.querySelectorAll("[data-copy]").forEach(el=>{const t=tr(el.dataset.copy);if(el.textContent!==t)el.textContent=t});
    setText("brandSubtitle",tr("sub"));setText("creatorIdentity",tr("creator")+" · "+d.creator);$("creatorIdentity").hidden=!p.showCreator;
    $("channelLogo").hidden=!p.showLogo||logoFailed||!$("channelLogo").complete||!$("channelLogo").naturalWidth;$("logoFallback").hidden=!$("channelLogo").hidden;
    $("youtubeQR").hidden=!p.showYouTubeQR;$("portfolioQR").hidden=!p.showPortfolioQR;$("socialBar").hidden=!p.showSocial;
    const v=Brand.video(p.videoId);$("featuredCard").hidden=!p.showFeatured;
    if(p.showFeatured&&$("featuredCard").dataset.video!==v.id){$("featuredCard").dataset.video=v.id;$("featuredCard").href="https://www.youtube.com/watch?v="+v.id;setText("featuredTitle",v.title);$("featuredThumb").src=v.thumbnail}
    $("statsCard").hidden=!p.showStats;
    const stats=$("statsValues"),labels=p.language==="bn"?["সাবস্ক্রাইবার","ভিউ","ভিডিও"]:["Subscribers","Views","Videos"];if(stats.dataset.lang!==p.language){stats.dataset.lang=p.language;stats.replaceChildren();[d.stats.subscribers,d.stats.views,d.stats.videos].forEach((n,i)=>{const wrap=document.createElement("span"),b=document.createElement("b");b.textContent=n.toLocaleString("en-US");wrap.append(b,document.createTextNode(labels[i]));stats.append(wrap)})}setText("statsDate",tr("date")+": "+d.stats.asOf+" · vidIQ");
    $("broadcastExtras").hidden=!(p.showYouTubeQR||p.showPortfolioQR||p.showFeatured||p.showStats);
    const announcement=Brand.announcement(p);$("announcementBar").hidden=!announcement;$("announcementBar").classList.toggle("moving",p.ticker);setText("announcementText",announcement);
    $("subscribeBanner").hidden=!Brand.subscribeVisible(p,running,elapsed);setText("subscribeBanner",tr("subscribe"));
    setText("full",document.fullscreenElement?"⛶ "+tr("exitFull"):"⛶ "+tr("full"));
    setText("reset","↺ "+tr("reset"));
  }
  function note(t){$("note").textContent=t}
  function setText(id,t){const el=$(id);if(el.textContent!==t)el.textContent=t}
  function animate(el,cls){el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls)}
  function record(){undo={...s,presets:[...s.presets]};$("undo").disabled=false}
  function confirmChange(){return s.end===null||window.confirm("Replace the running countdown? You can undo this change.")}
  function setDuration(n){if(!Core.valid(n)){note("Enter a duration from 1 second to 12 hours.");return}if(!confirmChange())return;record();s=Core.duration(s,n);save();render();note("Duration set. Press Start.")}
  async function updateWake(){const wanted=$("wake").checked&&s.end!==null&&document.visibilityState==="visible";if(!wanted){if(wake){try{await wake.release()}catch{}wake=null}return}if(!wake&&!wakePending){wakePending=true;try{if(!navigator.wakeLock)throw Error("unsupported");const lock=await navigator.wakeLock.request("screen");if(!$("wake").checked||s.end===null||document.visibilityState!=="visible"){await lock.release();return}wake=lock;lock.addEventListener("release",()=>{if(wake===lock)wake=null});}catch{$("wake").checked=false;note("Screen wake lock unavailable in this browser or context.")}finally{wakePending=false}}}
  function render(){
    if(viewer&&!seenState)return;
    applyDesign();
    const now=Date.now(),settled=Core.settle(s,now);if(settled!==s){s=settled;save();note("Break complete. Reset or start again.");}
    const l=Core.left(s,now),running=s.end!==null,done=s.completed!==null&&l===0,txt=done&&s.overtime?"+"+Core.fmt(now-s.completed):Core.fmt(l),status=done?tr("done"):running?tr("running"):l<s.total?tr("paused"):tr("standby");
    if(lastText!==txt){setText("timer",txt);animate($("timer"),"tick");lastText=txt}
    $("timer").classList.toggle("long",txt.replace("+","").length>5);
    const u=txt.replace("+","").length>5?[tr("hours"),tr("minutes"),tr("seconds")]:[tr("minutes"),tr("seconds")];if([...$("units").children].map(x=>x.textContent).join("|")!==u.join("|"))$("units").replaceChildren(...u.map(t=>{const el=document.createElement("span");el.textContent=t;return el}));
    $("stage").classList.toggle("running",running);$("stage").classList.toggle("completed",done);$("stage").dataset.level=running&&l<=60000?"urgent":running&&l<=300000?"soon":"normal";
    if(lastStatus!==status){animate(document.querySelector(".hero"),"state-change");lastStatus=status}
    const words=Brand.words(p,done);setText("status",p.mode==="ending"?(p.language==="bn"?"লাইভ শেষ":"STREAM ENDING"):status);setText("eyebrow",p.mode==="ending"?(p.language==="bn"?"সমাপ্তি":"STREAM ENDING"):p.mode==="starting"?(done?tr("complete"):(p.language==="bn"?"শিগগিরই শুরু":"STARTING SOON")):done?tr("complete"):tr("intermission"));setText("headline",words[0]);setText("message",words[1]);renderBrand(running,done,Core.elapsed(s,now));
    const pct=Math.max(0,Math.min(100,l/s.total*100));$("bar").style.width=pct+"%";$("ringProgress").setAttribute("stroke-dashoffset",String(100-pct));$("track").setAttribute("aria-valuenow",String(Math.ceil(pct)));setText("percent",Math.ceil(pct)+"%");
    setText("duration",Core.fmt(s.total));setText("clock",Core.clock(now,s.hour12,true));setText("today",Core.dateLabel(now));setText("return",running?Core.clock(s.end,s.hour12):"—");setText("returnDate",running&&Core.dateKey(s.end)!==Core.dateKey(now)?Core.dateLabel(s.end):"");setText("started",s.started!==null?Core.clock(s.started,s.hour12):"—");setText("elapsed",Core.fmt(Core.elapsed(s,now)));setText("toggle",running?"Ⅱ "+tr("pause"):done?"▶ "+tr("restart"):l<s.total?"▶ "+tr("resume"):"▶ "+tr("start"));
    document.querySelectorAll("[data-min]").forEach(b=>b.classList.toggle("active",Number(b.dataset.min)*60000===s.total));document.querySelectorAll("[data-adjust]").forEach(b=>b.disabled=done||!Core.valid(l+Number(b.dataset.adjust)*60000)||!Core.valid(s.total+Number(b.dataset.adjust)*60000));
    if(!viewer&&(wake||$("wake").checked))void updateWake();
    if(!viewer&&studioSync&&studioSync.isReady())studioSync.publish(SyncSchema.snapshot(s,p,d));
  }
  function toggle(){s=Core.toggle(s,Date.now());save();render();note(s.end!==null?"Countdown running.":"Timer paused.")}
  function reset(){if(!confirmChange())return;record();s=Core.duration(s,s.total);save();render();note("Timer reset.")}
  function syncFields(){$("hour12").checked=s.hour12;$("overtime").checked=s.overtime;saved();syncBrandFields()}
  function saved(){const el=$("savedPresets");el.replaceChildren();s.presets.forEach(n=>{const b=document.createElement("button");b.textContent=Core.fmt(n);b.title="Use saved preset";b.onclick=()=>setDuration(n);const x=document.createElement("button");x.textContent="×";x.setAttribute("aria-label","Remove preset "+Core.fmt(n));x.onclick=()=>{record();s.presets=s.presets.filter(v=>v!==n);save();saved()};el.append(b,x)})}
  function hide(){const b=$("shell").classList.toggle("broadcast");if(b)$("show").blur();else $("hide").focus()}
  async function full(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{note("Fullscreen unavailable. Use your browser’s fullscreen option.")}}
  function neural(){const el=$("neural"),ns="http://www.w3.org/2000/svg",points=[];for(let i=0;i<38;i++){const x=(i*197+73)%1600,y=(i*i*29+i*47+41)%900;points.push([x,y])}function add(tag,attrs){const e=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,String(v)));el.append(e);return e}for(let i=0;i<points.length;i++){for(let j=i+1;j<points.length;j++){const [x,y]=points[i],[a,b]=points[j];if(Math.hypot(x-a,y-b)<230)add("line",{x1:x,y1:y,x2:a,y2:b})}const [x,y]=points[i];const e=add("circle",{cx:x,cy:y,r:1.5+(i%3)*.6});e.style.animationDelay=-(i%11)*.7+"s"}}
  initBrand();syncFields();neural();initDesign();
  studioSync=createStudioSync({viewer,token,storage:localStorage,onState:receiveState,onStatus:syncStatus,fetcher:fetch.bind(window),now:Date.now});
  if(token&&!viewer){document.querySelector(".control-grid").inert=true;$("brandSettings").inert=true;$("designSettings").inert=true;$("readerKey").placeholder="Paste read-only relay key";$("syncStatus").textContent="Connecting to private relay…"}
  $("mode").onchange=e=>{p.mode=e.target.value;syncBrandFields();saveBrand();render()};$("customMessage").oninput=e=>{p.headline=e.target.value.slice(0,85);saveBrand();render()};$("customSubtitle").oninput=e=>{p.subtitle=e.target.value.slice(0,180);saveBrand();render()};
  $("hour12").onchange=e=>{s.hour12=e.target.checked;save();render()};$("overtime").onchange=e=>{s.overtime=e.target.checked;save();render()};$("wake").onchange=()=>{void updateWake()};
  $("presets").onclick=e=>{const b=e.target.closest("[data-min]");if(b)setDuration(Number(b.dataset.min)*60000)};
  $("customForm").onsubmit=e=>{e.preventDefault();setDuration((Number($("hours").value)*3600+Number($("minutes").value)*60+Number($("seconds").value))*1000)};
  $("returnForm").onsubmit=e=>{e.preventDefault();const h=Number($("returnHour").value)%12+($("returnPeriod").value==="PM"?12:0),m=Number($("returnMinute").value),now=Date.now(),end=Core.nextReturn(h,m,now);if(end===null){note("Return must be within the next 12 hours.");return}if(!confirmChange())return;record();s=Core.toggle(Core.duration(s,end-now),now);save();render();note("Countdown started for the specified return time.")};
  document.querySelectorAll("[data-adjust]").forEach(b=>b.onclick=()=>{const n=Core.adjust(s,Number(b.dataset.adjust)*60000,Date.now());if(n===s){note("Adjustment exceeds supported duration.");return}record();s=n;save();render()});
  $("savePreset").onclick=()=>{if(s.presets.includes(s.total)){note("Preset already saved.");return}if(s.presets.length>=12){note("Remove a saved preset first (maximum 12).");return}record();s.presets=[...s.presets,s.total];save();saved();note("Preset saved.")};
  $("undo").onclick=()=>{if(!undo)return;s=Core.settle(undo,Date.now());undo=null;$("undo").disabled=true;syncFields();save();render();note("Previous timer state restored.")};
  $("toggle").onclick=toggle;$("reset").onclick=reset;$("hide").onclick=hide;$("show").onclick=hide;$("full").onclick=full;
  document.addEventListener("fullscreenchange",render);
  document.addEventListener("keydown",e=>{if(viewer||(token&&(!studioSync||!studioSync.isReady()))||e.repeat||e.ctrlKey||e.metaKey||e.altKey||["INPUT","SELECT","TEXTAREA"].includes(document.activeElement?.tagName))return;const k=e.key.toLowerCase();if(k===" "&&document.activeElement?.tagName!=="BUTTON"){e.preventDefault();toggle()}if(k==="r")reset();if(k==="h")hide();if(k==="f")full()});
  document.addEventListener("visibilitychange",()=>{render();if(!viewer)void updateWake();void studioSync.poll()});window.addEventListener("storage",()=>studioSync.localRead());
  if(viewer||token)void studioSync.poll();if(!viewer&&!token)render();else if(!viewer)applyDesign();setInterval(()=>{if(!viewer&&token&&!studioSync.isReady())return;render()},200);setInterval(()=>void studioSync.poll(),token?800:400);
})();
