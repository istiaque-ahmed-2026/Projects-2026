'use strict';
(async()=>{
const el=id=>document.getElementById('gh-'+id),root=document.getElementById('root');
const status=s=>{el('status').textContent=s};
const copy=x=>JSON.parse(JSON.stringify(x));
let client,owner=null,epoch=0,polling=null,fileOwner=null;
const GH=window.GH={saved:Object.create(null),revs:Object.create(null),current:null,draft:null,busy:false};
function controls(){root.inert=GH.busy;for(const id of ['sync','import','legacy','legacy-backup','logout'])el(id).disabled=GH.busy;el('backup').disabled=GH.busy;}
function reset(){polling=null;fileOwner=null;el('file').value='';if(window.GHUnmount)window.GHUnmount();root.hidden=true;GH.saved=Object.create(null);GH.revs=Object.create(null);GH.current=null;GH.draft=null;GH.busy=false;controls();el('profile').textContent='';el('profile').hidden=true;el('controls').hidden=true;}
function validMonth(s){return typeof s==='string'&&/^[0-9]{4}-(0[1-9]|1[0-2])$/.test(s)&&s.slice(0,4)!=='0000'}
function amount(v){return typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=100000000&&Math.abs(v*100-Math.round(v*100))<0.0001}
function normalize(r){
 if(!r||!validMonth(r.month)||!amount(r.extra)||typeof r.note!=='string'||!Array.isArray(r.expenses)||r.expenses.length>1000||!Array.isArray(r.members)||r.members.length!==4)throw Error('হিসাবের ফরম্যাট সঠিক নয়।');
 function items(a){const ids=new Set();return a.map(x=>{if(!x||typeof x.id!=='string'||!x.id||ids.has(x.id)||typeof x.name!=='string'||!x.name.trim()||!amount(x.amount))throw Error('নাম, ID বা টাকার পরিমাণ সঠিক নয়।');ids.add(x.id);return{id:x.id,name:x.name,amount:x.amount}})}
 return {month:r.month,extra:r.extra,note:r.note,expenses:items(r.expenses),members:items(r.members)};
}
function parseBackup(raw){
 if(raw.length>5*1024*1024)throw Error('Backup 5 MB-এর বেশি।');
 const b=JSON.parse(raw);if(!b||typeof b!=='object'||!b.saved||Array.isArray(b.saved)||typeof b.saved!=='object')throw Error('Version 1/2 JSON Backup প্রয়োজন।');
 const map=new Map();for(const [m,v] of Object.entries(b.saved)){const r=normalize(v);if(m!==r.month)throw Error('মাসের মিল নেই।');map.set(m,r)}
 if(b.current){const r=normalize(b.current);map.set(r.month,r)}
 if(!map.size||map.size>120)throw Error('একবারে ১–১২০টি মাস Import করা যায়।');
 return [...map.values()].sort((a,b)=>a.month.localeCompare(b.month));
}
async function rpc(name,args,who,gen){
 if(!who||owner!==who||epoch!==gen)throw Error('অ্যাকাউন্ট পরিবর্তিত হয়েছে।');
 const {data,error}=await client.rpc(name,{p_user:who,...args});
 if(owner!==who||epoch!==gen)throw Error('অ্যাকাউন্ট পরিবর্তিত হয়েছে।');
 if(error){if(error.code==='40001')throw Error('এই মাসের নতুন Cloud রেকর্ড আছে। Backup নিন; Cloud থেকে আপডেট করুন।');throw Error('Cloud request ব্যর্থ ('+(error.code||'network')+')।')}
 return data;
}
function consume(data,keepMonth){
 const records=Object.create(null),revs=Object.create(null);
 if(!data||!Array.isArray(data.records))throw Error('Cloud response সঠিক নয়।');
 for(const raw of data.records){const r=normalize(raw);if(!Number.isSafeInteger(raw.revision)||raw.revision<1)throw Error('Revision সঠিক নয়।');records[r.month]=r;revs[r.month]=raw.revision}
 const before=JSON.stringify([GH.saved,GH.revs]);const after=JSON.stringify([records,revs]);
 const previous=keepMonth&&GH.current?.month;
 GH.saved=records;GH.revs=revs;GH.current=records[previous]||records[data.current_month]||records[Object.keys(records).sort().at(-1)]||null;
 return before!==after;
}
async function reload(force=false){
 if(!owner||GH.busy||polling||(!force&&(GH.draft||document.querySelector('.overlay'))))return;
 if(GH.draft&&force){status('সেভ না হওয়া হিসাব আছে। আগে JSON Backup নিন; তারপর নিশ্চিত করে Cloud থেকে পুনরায় লোড করুন।');if(!confirm('বর্তমান unsaved পরিবর্তন বাদ দিয়ে Cloud থেকে খুলবেন? আগে Backup নিয়ে থাকলে OK দিন।'))return;}
 const who=owner,gen=epoch,ticket={};polling=ticket;GH.busy=true;controls();
 try{const data=await rpc('gh_load_snapshot',{},who,gen);const changed=consume(data,true);GH.draft=null;if(changed||force||root.hidden){root.hidden=false;window.GHMount()}status('Cloud সংযুক্ত — হিসাব আপডেট আছে।')}
 catch(e){if(owner===who&&epoch===gen)status(e.message||'Cloud load ব্যর্থ।')}
 finally{if(owner===who&&epoch===gen){GH.busy=false;controls()}if(polling===ticket)polling=null}
}
GH.setDraft=r=>{GH.draft=copy(r);GH.current=copy(r)};
GH.select=r=>{GH.current=copy(r);GH.draft=null};
GH.save=async r=>{
 if(GH.busy||!owner)throw Error('Busy');
 const record=normalize(r),who=owner,gen=epoch;GH.busy=true;controls();status('Cloud-এ সেভ হচ্ছে…');
 try{const rev=await rpc('gh_save_for_user',{p_record:record,p_expected_revision:GH.revs[record.month]||0},who,gen);if(!Number.isSafeInteger(rev)||rev<1)throw Error('Save নিশ্চিত হয়নি।');GH.saved[record.month]=copy(record);GH.revs[record.month]=rev;GH.current=copy(record);GH.draft=null;status('Cloud Save সফল।');return rev}
 catch(e){if(owner===who&&epoch===gen)status(e.message||'Save ব্যর্থ। JSON Backup নিতে পারবেন।');throw e}
 finally{if(owner===who&&epoch===gen){GH.busy=false;controls()}}
};
function downloadBackup(){if(!owner||GH.busy)return;const current=GH.draft||GH.current;const blob=new Blob([JSON.stringify({format:'ghorer-hisab-backup-v2',saved:GH.saved,current},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='ghorer-hisab-backup-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status('Backup ডাউনলোড হয়েছে। এতে ব্যক্তিগত হিসাব থাকতে পারে; নিরাপদে রাখুন।')}
async function importRaw(raw,expectedOwner=owner,expectedEpoch=epoch){
 if(!expectedOwner||owner!==expectedOwner||epoch!==expectedEpoch)return;
 if(!owner||GH.busy||GH.draft){status('আগে বর্তমান হিসাব সেভ করুন।');return}
 const who=owner,gen=epoch;let records;
 try{records=parseBackup(raw)}catch(e){status(e.message||'JSON সঠিক নয়।');return}
 const clashes=records.filter(r=>GH.saved[r.month]);if(clashes.length){const missing=records.filter(r=>!GH.saved[r.month]);if(!missing.length){status('Import বাতিল: সব মাস Cloud-এ আগে থেকেই আছে। মূল Backup অপরিবর্তিত রাখুন।');return}if(!confirm('Cloud-এ আগে থেকেই আছে: '+clashes.map(r=>r.month).join(', ')+'. এগুলো অপরিবর্তিত রেখে শুধু '+missing.length+'টি অনুপস্থিত মাস Import করবেন?')){status('Import বাতিল।');return}records=missing;}
 if(!confirm(el('profile').textContent+' — এই অ্যাকাউন্টে '+records.length+'টি মাস Import করবেন? পুরোনো Backup অপরিবর্তিত থাকবে।'))return;
 GH.busy=true;controls();
 try{const n=await rpc('gh_import_new_months',{p_records:records},who,gen);if(n!==records.length)throw Error('Import নিশ্চিত হয়নি।');const data=await rpc('gh_load_snapshot',{},who,gen);consume(data,false);root.hidden=false;window.GHMount();status(n+'টি মাস Cloud-এ Import হয়েছে। মূল Backup রাখুন।')}
 catch(e){if(owner===who&&epoch===gen)status(e.message||'Import বা যাচাই ব্যর্থ। আবার Cloud থেকে লোড করুন।')}
 finally{if(owner===who&&epoch===gen){GH.busy=false;controls()}}
}
function loadScript(src){return new Promise((resolve,reject)=>{const s=document.createElement('script');const timer=setTimeout(()=>{s.remove();reject(Error('timeout'))},12000);s.src=src;s.onload=()=>{clearTimeout(timer);window.supabase?.createClient?resolve():reject(Error('SDK'))};s.onerror=()=>{clearTimeout(timer);s.remove();reject(Error('SDK'))};document.head.appendChild(s)})}
for(const url of ['https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0','https://unpkg.com/@supabase/supabase-js@2.120.0']){if(window.supabase?.createClient)break;try{await loadScript(url)}catch{}}
el('retry').onclick=()=>location.reload();
if(!window.supabase?.createClient){status('Authentication library লোড হয়নি।');el('retry').hidden=false;return}
client=window.supabase.createClient('https://nillajebexfcwdoxfcrg.supabase.co','sb_publishable_M60W3op6prRF8zPMiIUOTw_d-VLXdxN',{auth:{flowType:'pkce',persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,storageKey:'ghorer-hisab-v2-auth'}});
let authSequence=0;
async function auth(session){
 const seq=++authSequence;
 if(!session||owner!==session.user?.id){++epoch;owner=null;reset();el('login').hidden=false;el('login').disabled=true}
 if(!session){el('login').disabled=false;status('Google দিয়ে লগইন করুন।');return}
 if(owner===session.user?.id)return;
 status('অ্যাকাউন্ট যাচাই হচ্ছে…');
 try{const {data,error}=await client.auth.getUser();if(seq!==authSequence)return;if(error||!data?.user||data.user.id!==session.user.id)throw Error('সেশন যাচাই হয়নি।');if(data.user.is_anonymous||!data.user.identities?.some(x=>x.provider==='google'))throw Error('এই অ্যাপের জন্য Google Account প্রয়োজন।');owner=data.user.id;el('login').hidden=true;el('profile').textContent=data.user.email||'Google ব্যবহারকারী';el('profile').hidden=false;el('controls').hidden=false;try{const hasLegacy=!!localStorage.getItem('ghorer-hisab-v1');el('legacy').hidden=!hasLegacy;el('legacy-backup').hidden=!hasLegacy}catch{el('legacy').hidden=true;el('legacy-backup').hidden=true}await reload(true)}
 catch(e){if(seq===authSequence){status(e.message||'লগইন যাচাই হয়নি।');el('login').hidden=false;el('login').disabled=false}}
}
el('login').onclick=async()=>{el('login').disabled=true;status('Google-এ যাচ্ছি…');try{const {error}=await client.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname,queryParams:{prompt:'select_account'}}});if(error)throw error}catch{status('Google লগইন শুরু করা যায়নি।');el('login').disabled=false}};
el('logout').onclick=async()=>{if(GH.busy)return;if(GH.draft&&!confirm('সেভ না হওয়া হিসাব আছে। Backup নিয়ে থাকলে লগআউট করুন।'))return;const who=owner,gen=epoch;GH.busy=true;controls();try{const {error}=await client.auth.signOut({scope:'local'});if(error)throw error;if(owner===who&&epoch===gen){++epoch;owner=null;reset();el('login').hidden=false;el('login').disabled=false;status('লগআউট হয়েছে।')}}catch{if(owner===who&&epoch===gen){GH.busy=false;controls();status('লগআউট নিশ্চিত হয়নি। আবার চেষ্টা করুন।')}}};
el('sync').onclick=()=>void reload(true);el('backup').onclick=downloadBackup;el('import').onclick=()=>{if(!owner||GH.busy)return;fileOwner={id:owner,epoch};el('file').click()};el('file').onchange=async()=>{const f=el('file').files?.[0],bound=fileOwner;fileOwner=null;el('file').value='';if(!f||!bound||bound.id!==owner||bound.epoch!==epoch)return;if(f.size>5*1024*1024){status('ফাইল 5 MB-এর বেশি।');return}try{await importRaw(await f.text(),bound.id,bound.epoch)}catch{if(bound.id===owner&&bound.epoch===epoch)status('ফাইল পড়া যায়নি।')}};
el('legacy-backup').onclick=()=>{if(!owner||GH.busy)return;try{const raw=localStorage.getItem('ghorer-hisab-v1');if(!raw){status('পুরোনো হিসাব পাওয়া যায়নি।');return}const url=URL.createObjectURL(new Blob([raw],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='ghorer-hisab-v1-original-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status('পুরোনো হিসাবের মূল JSON Backup ডাউনলোড হয়েছে।')}catch{status('পুরোনো Backup নেওয়া যায়নি।')}};
el('legacy').onclick=()=>{try{const raw=localStorage.getItem('ghorer-hisab-v1');if(raw)void importRaw(raw,owner,epoch)}catch{status('পুরোনো হিসাব পড়া যায়নি।')}};
client.auth.onAuthStateChange((event,session)=>{setTimeout(()=>void auth(session),0)});
const {data}=await client.auth.getSession();await auth(data?.session||null);
window.addEventListener('focus',()=>void reload());window.addEventListener('online',()=>{if(GH.draft)status('ইন্টারনেট ফিরেছে। হিসাব সেভ করুন বাটনে চাপুন।');else void reload()});
window.addEventListener('beforeunload',e=>{if(GH.draft||GH.busy){e.preventDefault();e.returnValue=''}});
setInterval(()=>{if(document.visibilityState==='visible')void reload()},30000);
})();
