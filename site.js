function bindTrack(tryPlay){const box=document.querySelector('.media-bar');if(!box)return;const b=box.querySelector('button'),a=box.querySelector('audio');const sync=()=>{const p=!a.paused;b.textContent=(p?'Ⅱ ':'▶ ')+(p?b.dataset.stop:b.dataset.play);b.setAttribute('aria-pressed',String(p));box.classList.toggle('playing',p)};a.onplay=sync;a.onpause=sync;b.onclick=()=>{if(a.paused)a.play().catch(sync);else a.pause()};if(tryPlay)a.play().catch(sync);}function bindVideo(){const stage=document.querySelector('.video-stage');if(!stage)return;const v=stage.querySelector('video'),b=stage.querySelector('button'),icon=b.querySelector('span'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;const sync=()=>{const playing=!v.paused&&!v.ended;b.dataset.playing=String(playing);b.setAttribute('aria-label',playing?b.dataset.pause:b.dataset.play);icon.textContent=playing?'Ⅱ':'▶';};const start=()=>{const p=v.play();if(p)p.then(sync,sync);sync();};['playing','play','pause','ended','error'].forEach(e=>v.addEventListener(e,sync));b.onclick=()=>{if(v.paused||v.ended)start();else v.pause();};v.muted=true;if(reduce){v.autoplay=false;v.pause();sync();}else start();}bindVideo();bindTrack(true);
;
(()=> {
  if(location.protocol!=="https:"||!["epicdance.online","www.epicdance.online"].includes(location.hostname))return;
  if(navigator.globalPrivacyControl||navigator.doNotTrack==="1")return;
  const path=location.pathname.replace(/\.html$/,"").replace(/\/$/,"");
  const page=({"":"home","/index":"home","/ru":"home","/en":"home","/ru-solo-latina":"latina","/en-solo-latina":"latina","/ru-argentine-tango":"tango","/en-argentine-tango":"tango","/ru-online":"online","/en-online":"online"})[path];
  if(!page)return;
  const key="edo:visit-alert:until";
  try {if(Number(sessionStorage.getItem(key))>Date.now())return;}catch{return;}
  let generation=0,timer,finished=false;
  const send=(payload)=>fetch("/__visit-notify",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"omit",referrerPolicy:"no-referrer",body:JSON.stringify({page,lang:document.documentElement.lang,...payload})});
  const cancel=()=>{generation++;clearTimeout(timer);};
  const start=async()=>{
    cancel();
    if(finished||document.visibilityState!=="visible")return;
    const run=generation;
    try {
      const res=await send({action:"start"});
      if(!res.ok||res.status!==200||run!==generation||document.visibilityState!=="visible")return;
      const {ticket}=await res.json();
      if(typeof ticket!=="string"||run!==generation||document.visibilityState!=="visible")return;
      timer=setTimeout(()=>{
        if(run!==generation||document.visibilityState!=="visible"||finished)return;
        finished=true;
        try {sessionStorage.setItem(key,String(Date.now()+1800000));}catch{}
        void send({action:"report",ticket}).catch(()=>{});
      },25100);
    } catch {}
  };
  document.addEventListener("visibilitychange",()=>void start());
  window.addEventListener("pagehide",cancel);
  window.addEventListener("pageshow",e=>{if(e.persisted)void start();});
  void start();
})();

