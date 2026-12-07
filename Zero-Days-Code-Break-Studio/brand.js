/* Phase 2 public channel metadata, broadcast copy and preference logic. */
const BrandData={
  "name": "Zero Days Code",
  "creator": "Istiaque Ahmed",
  "logo": "https://yt3.ggpht.com/Hy7xZ4YBP6edJYIZrY1-I0QcIMt7MmrIu7arsq8ro_vDKZ_auYD8IEBWYBASHmwBdfNaOVO_=s800-c-k-c0x00ffffff-no-rj",
  "links": {
    "YouTube": "https://www.youtube.com/channel/UChwWRD1sNtxCV0RG2gePamg",
    "Portfolio": "https://istiaque-ahmed-portfolio.vercel.app/",
    "GitHub": "https://github.com/istiaque-ahmed-2026",
    "LinkedIn": "https://www.linkedin.com/in/istiaque-ahmed-rohit/",
    "Instagram": "https://www.instagram.com/zero_days_code/"
  },
  "videos": [
    {
      "id": "OBxLPOzUDv0",
      "title": "CSE পড়তে চাইলে আগে থেকে কী জানতে হবে? | তুর্য ভাইয়ের প্রশ্ন | CSE প্রশ্নোত্তর Part 6",
      "thumbnail": "https://i.ytimg.com/vi/OBxLPOzUDv0/maxresdefault.jpg"
    },
    {
      "id": "P3XPik_Song",
      "title": "ChatGPT দিয়ে দৈনিক খরচের হিসাব রাখুন | Google Drive | Real-Life AI Uses Bangla Part 8",
      "thumbnail": "https://i.ytimg.com/vi/P3XPik_Song/maxresdefault.jpg"
    },
    {
      "id": "hRoK-FbcAJ4",
      "title": "DIU-তে CSE কেমন? CSE ও অন্য সেক্টরে Coding কতটা লাগে? | CSE প্রশ্নোত্তর Part 5",
      "thumbnail": "https://i.ytimg.com/vi/hRoK-FbcAJ4/maxresdefault.jpg"
    }
  ],
  "stats": {
    "subscribers": 645,
    "views": 182349,
    "videos": 669,
    "asOf": "2026-12-08",
    "source": "vidIQ public channel metadata"
  },
  "qr": {
    "YouTube": "1fc24cc7f,105fc5841,175a96d5d,175f2835d,174c2d45d,104759d41,1fd55557f,1641500,1051e86ce,14a66621d,1ff424596,a3c7323e,1e79d14f1,1aa7df6e7,be881dfa,a0e209d,efc0c5b1,1357e7ce,64c2aeed,e8dc129f,13e1b8c8b,16879e2b0,17ef38d96,1431422ec,1de8f31f2,13b7715,1fcbe8354,10441371d,174905dfb,1740962bf,174456933,1042b353c,1fd3c87ee",
    "Portfolio": "1fcc9f67f,104df9441,175a9d15d,175a51d5d,1753a495d,105a71841,1fd55557f,1a24e00,17c8ec77c,1d0d17e6f,66f258d6,5b651d1d,67226b3b,1a8df9f4f,e7782dc2,19ba53dcc,17f98a5b1,1d911b26d,14d3a85f4,7117c07f,d53f3cbb,1c1864a4d,16e775d5e,1700a4dac,1359781fb,1617b15,1fc225b56,105480f1e,1757649f9,1759f9695,175d4ade0,104853e1c,1fda5a7a2"
  }
};
function createBrand(data){
 const modes={
 break:{label:["Short break","ছোট বিরতি"],en:["Taking a short break.","Grab some water; we’ll continue shortly."],bn:["একটু বিরতি নিচ্ছি।","পানি পান করুন, একটু বিশ্রাম নিন। শিগগিরই ফিরছি।"]},
 rest:{label:["Rest break","বিশ্রাম"],en:["Taking a rest.","A little time to recharge."],bn:["একটু বিশ্রাম নিচ্ছি।","কিছুক্ষণ পর আবার শুরু করব।"]},
 study:{label:["Study break","পড়াশোনার বিরতি"],en:["Study break.","We’ll return to our study session shortly."],bn:["পড়াশোনায় একটু বিরতি।","কিছুক্ষণ পর আবার একসঙ্গে পড়ব।"]},
 meal:{label:["Meal break","খাবারের বিরতি"],en:["Taking a meal break.","Thanks for staying with the stream."],bn:["খাবারের বিরতি।","সঙ্গে থাকার জন্য ধন্যবাদ।"]},
 away:{label:["Away from desk","ডেস্কের বাইরে"],en:["Away from the desk.","I’ll be back after the countdown."],bn:["কিছুক্ষণের জন্য ডেস্কের বাইরে।","কাউন্টডাউন শেষে ফেরার প্রস্তুতি নেব।"]},
 starting:{label:["Starting soon","শিগগিরই শুরু"],en:["Starting soon.","The stream is getting ready."],bn:["শিগগিরই শুরু হবে।","লাইভ শুরু করার প্রস্তুতি চলছে।"]},
 technical:{label:["Technical break","কারিগরি বিরতি"],en:["Technical break.","Making a few technical adjustments."],bn:["কারিগরি বিরতি।","কিছু টেকনিক্যাল কাজ চলছে।"]},
 returning:{label:["Returning soon","শিগগিরই ফিরছি"],en:["Returning soon.","Getting ready to continue."],bn:["শিগগিরই ফিরছি।","আবার শুরু করার প্রস্তুতি নিচ্ছি।"]},
 ending:{label:["Stream ending","লাইভ শেষ"],en:["Thank you for joining.","See you in the next stream."],bn:["সঙ্গে থাকার জন্য ধন্যবাদ।","পরবর্তী লাইভে দেখা হবে।"]},
 custom:{label:["Custom message","নিজস্ব বার্তা"],en:["Be right back.","Thanks for being here."],bn:["একটু পরেই ফিরছি।","সঙ্গে থাকার জন্য ধন্যবাদ।"]}
 };
 const copy={
 en:{duration:"Duration",clock:"Dhaka time · UTC+06:00",return:"Expected return",started:"Started at",elapsed:"Elapsed",standby:"STANDBY",running:"COUNTDOWN RUNNING",paused:"PAUSED",done:"COUNTDOWN COMPLETE",intermission:"STREAM INTERMISSION",complete:"COUNTDOWN COMPLETE",sub:"AI / Technology / CSE",creator:"Creator",subscribe:"Subscribe to Zero Days Code",featured:"FEATURED VIDEO",stats:"CHANNEL SNAPSHOT",qrYouTube:"Scan for YouTube",qrPortfolio:"Scan for portfolio",date:"Snapshot retrieved",announcement:"ANNOUNCEMENT",code:"Code",learn:"Learn",build:"Build",hours:"HR",minutes:"MIN",seconds:"SEC",completionHeadline:"Ready to continue.",completionMessage:"Thanks for waiting. We’ll be back on screen shortly.",startingHeadline:"Starting shortly.",startingMessage:"The countdown has ended. The stream is not live until the host starts it.",endingHeadline:"Thank you for joining.",endingMessage:"See you in the next stream.",panel:"Break control panel",mode:"Screen message",quick:"Quick duration",adjust:"Adjust remaining time",settings:"Clock & display preferences",timer:"Timer & display",start:"Start",resume:"Resume",pause:"Pause",restart:"Restart",reset:"Reset",undo:"Undo",hide:"Hide controls",full:"Fullscreen",exitFull:"Exit fullscreen",show:"Show controls · H"},
 bn:{duration:"বিরতির সময়",clock:"ঢাকার সময় · UTC+06:00",return:"ফেরার সম্ভাব্য সময়",started:"শুরুর সময়",elapsed:"অতিবাহিত সময়",standby:"প্রস্তুত",running:"কাউন্টডাউন চলছে",paused:"স্থগিত",done:"কাউন্টডাউন শেষ",intermission:"লাইভের বিরতি",complete:"কাউন্টডাউন শেষ",sub:"AI / প্রযুক্তি / CSE",creator:"নির্মাতা",subscribe:"Zero Days Code সাবস্ক্রাইব করুন",featured:"নির্বাচিত ভিডিও",stats:"চ্যানেলের পরিসংখ্যান",qrYouTube:"ইউটিউবের জন্য স্ক্যান করুন",qrPortfolio:"পোর্টফোলিওর জন্য স্ক্যান করুন",date:"তথ্য সংগ্রহের তারিখ",announcement:"ঘোষণা",code:"কোড",learn:"শিখুন",build:"তৈরি করুন",hours:"ঘণ্টা",minutes:"মিনিট",seconds:"সেকেন্ড",completionHeadline:"আবার শুরু করার প্রস্তুতি চলছে।",completionMessage:"অপেক্ষা করার জন্য ধন্যবাদ। শিগগিরই পর্দায় ফিরছি।",startingHeadline:"শিগগিরই শুরু হবে।",startingMessage:"কাউন্টডাউন শেষ হয়েছে। হোস্ট লাইভ শুরু করলেই সম্প্রচার চলবে।",endingHeadline:"সঙ্গে থাকার জন্য ধন্যবাদ।",endingMessage:"পরবর্তী লাইভে দেখা হবে।",panel:"বিরতি নিয়ন্ত্রণ প্যানেল",mode:"স্ক্রিনের বার্তা",quick:"দ্রুত সময় নির্বাচন",adjust:"সময় যোগ বা বিয়োগ",settings:"সময় ও প্রদর্শন সেটিংস",timer:"টাইমার ও প্রদর্শন",start:"শুরু",resume:"চালু করুন",pause:"স্থগিত",restart:"আবার শুরু",reset:"রিসেট",undo:"পূর্বাবস্থা",hide:"কন্ট্রোল লুকান",full:"পূর্ণ পর্দা",exitFull:"পূর্ণ পর্দা বন্ধ",show:"কন্ট্রোল দেখান · H"}
 };
 const clean=(v,max)=>typeof v==="string"?v.slice(0,max):"";
 const defaults=(legacy={})=>({mode:Object.hasOwn(modes,legacy.mode)?legacy.mode:"break",language:"en",headline:clean(legacy.custom,85),subtitle:"",announcement:"",showCreator:false,showYouTubeQR:false,showPortfolioQR:false,showSocial:false,showSubscribe:false,showFeatured:false,showStats:false,videoId:data.videos[0].id,subscribeInterval:90,ticker:false,showLogo:true});
 const normalize=(value,legacy={})=>{const d=defaults(legacy),v=value&&typeof value==="object"?value:{};for(const k of Object.keys(d)){if(typeof d[k]==="boolean"&&typeof v[k]==="boolean")d[k]=v[k]}d.mode=typeof v.mode==="string"&&Object.hasOwn(modes,v.mode)?v.mode:d.mode;d.language=["en","bn","mix"].includes(v.language)?v.language:d.language;for(const [k,max] of [["headline",85],["subtitle",180],["announcement",240]])if(typeof v[k]==="string")d[k]=clean(v[k],max);if(data.videos.some(x=>x.id===v.videoId))d.videoId=v.videoId;if(Number.isInteger(v.subscribeInterval)&&v.subscribeInterval>=30&&v.subscribeInterval<=600)d.subscribeInterval=v.subscribeInterval;return d};
 const tr=(lang,key)=>copy[lang==="bn"?"bn":"en"][key]||key;
 const words=(p,done)=>{const m=modes[p.mode]||modes.break,language=p.language==="en"?"en":"bn";if(p.mode==="ending")return [tr(language,"endingHeadline"),tr(language,"endingMessage")];if(done){return p.mode==="starting"?[tr(language,"startingHeadline"),tr(language,"startingMessage")]:[tr(language,"completionHeadline"),tr(language,"completionMessage")]};const [headline,subtitle]=m[language];return [p.mode==="custom"&&p.headline.trim()?p.headline:headline,p.mode==="custom"&&p.subtitle.trim()?p.subtitle:p.language==="mix"?m.en[1]:subtitle]};
 const video=id=>data.videos.find(x=>x.id===id)||data.videos[0];
 const qrPath=name=>{const rows=data.qr[name].split(",");return rows.map((r,y)=>parseInt(r,16).toString(2).padStart(33,"0").split("").map((b,x)=>b==="1"?"M"+(x+4)+" "+(y+4)+"h1v1h-1z":"").join("")).join("")};
 const subscribeVisible=(p,running,elapsed)=>p.showSubscribe&&running&&p.mode!=="ending"&&elapsed>=p.subscribeInterval*1000&&elapsed%(p.subscribeInterval*1000)<7000;
 const announcement=(p)=>p.announcement.trim();
 return {data,modes,defaults,normalize,tr,words,video,qrPath,subscribeVisible,announcement};
}
const Brand=createBrand(BrandData);
