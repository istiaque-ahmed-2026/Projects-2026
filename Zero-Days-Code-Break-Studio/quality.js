/* Phase 5 keyboard and input validation. */
function createQuality(){
 const defaults=()=>({toggle:"Space",reset:"r",hide:"h",fullscreen:"f"});
 const key=v=>typeof v==="string"?(v===" "||v==="Space"?"Space":/^[a-zA-Z0-9]$/.test(v)?v.toLowerCase():/^F(?:[2-9]|1[0-2])$/.test(v)?v:null):null;
 function shortcuts(x){const d=defaults();if(!x||typeof x!=="object")return d;const out={};for(const k of Object.keys(d)){const v=key(x[k]);if(!v||Object.values(out).includes(v))return d;out[k]=v}return out}
 const action=(x,e,a)=>{if(!e||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||a?.isContentEditable||["INPUT","TEXTAREA","SELECT","BUTTON","A"].includes(a?.tagName))return null;const v=key(e.key);return Object.keys(x).find(k=>x[k]===v)||null};
 const object=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
 const boundedInt=(x,min,max)=>Number.isSafeInteger(x)&&x>=min&&x<=max;
 return {defaults,key,shortcuts,action,object,boundedInt};
}
const Quality=createQuality();
