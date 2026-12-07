/* Phase 3 design preferences */
function createDesign(){
 const themes={cyber:{name:"Cyber Blue",bg:"#050c19",middle:"#113b55",panel:"#10263b",text:"#ecf7ff",muted:"#a0bdd0",accent:"#5eead4",blue:"#59a8ff"},neural:{name:"Neural Purple",bg:"#120b26",middle:"#3c245f",panel:"#271943",text:"#f5efff",muted:"#cbb8e4",accent:"#d2a8ff",blue:"#8a9aff"},matrix:{name:"Matrix Green",bg:"#04140d",middle:"#123e28",panel:"#102b20",text:"#e8fff3",muted:"#a9d4b7",accent:"#65f99c",blue:"#5eb5a4"},crimson:{name:"Crimson Red",bg:"#1a0810",middle:"#512138",panel:"#321725",text:"#fff0f3",muted:"#e3b9c5",accent:"#ff8da4",blue:"#f29d77"},arctic:{name:"Arctic White",bg:"#e5edf7",middle:"#c1d8ea",panel:"#f4f8fc",text:"#12314a",muted:"#38556d",accent:"#12639f",blue:"#146eb0"},gold:{name:"Golden Tech",bg:"#181206",middle:"#53401d",panel:"#332913",text:"#fff5dc",muted:"#d8c39d",accent:"#f4cf72",blue:"#dab26b"}};
 const sizes={hd:[1920,1080],qhd:[2560,1440],uhd:[3840,2160],vertical:[1080,1920],overlay:[1920,1080]};
 const fonts={mono:"ui-monospace, SFMono-Regular, Consolas, monospace",sans:"Inter, 'Segoe UI', Arial, sans-serif",tech:"'Trebuchet MS', 'Segoe UI', sans-serif"};
 const backgrounds=["grid","neural","terminal","abstract","image"];
 const defaults=()=>({theme:"cyber",accent:"",background:"neural",image:"",speed:1,glow:1,font:"mono",fontScale:1,layout:"hd",logo:true,clock:true,timer:true,social:true,progress:true,performance:false,reducedMotion:false});
 const imageOK=x=>typeof x==="string"&&x.length<=420000&&/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(x);
 const inRange=(x,min,max,def)=>typeof x==="number"&&Number.isFinite(x)?Math.max(min,Math.min(max,x)):def;
 const normalize=x=>{const p=defaults();if(!x||typeof x!=="object")return p;for(const k of ["theme","layout","font"]){const o=k==="theme"?themes:k==="layout"?sizes:fonts;if(typeof x[k]==="string"&&Object.hasOwn(o,x[k]))p[k]=x[k]}if(typeof x.accent==="string"&&/^#[0-9a-fA-F]{6}$/.test(x.accent))p.accent=x.accent;if(backgrounds.includes(x.background))p.background=x.background;if(imageOK(x.image))p.image=x.image;if(p.background==="image"&&!p.image)p.background="neural";p.speed=inRange(x.speed,.25,2,1);p.glow=inRange(x.glow,0,2,1);p.fontScale=inRange(x.fontScale,.65,1.35,1);for(const k of ["logo","clock","timer","social","progress","performance","reducedMotion"])if(typeof x[k]==="boolean")p[k]=x[k];return p};
 const profiles=x=>{if(!Array.isArray(x))return [];const out=[];for(const e of x.slice(0,8)){if(!e||typeof e.name!=="string"||!e.name.trim())continue;const name=e.name.trim().slice(0,40);if(out.some(p=>p.name===name))continue;out.push({name,design:normalize(e.design)})}return out};
 const fit=(w,h,layout)=>{const [a,b]=sizes[layout]||sizes.hd;const scale=Math.min(Math.max(1,w)/a,Math.max(1,h)/b);return {width:a*scale,height:b*scale}};
 return {themes,sizes,fonts,backgrounds,defaults,normalize,profiles,fit,imageOK};
}
const Design=createDesign();
