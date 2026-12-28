// Keep successfully fetched pieces across retries and reloads, including visits to other stops.
(async()=>{
 const by=id=>document.getElementById(id);
 const status=by('stage'),panel=by('loader'),link=document.createElement('a');
 link.href='./'; link.textContent='←  返回入口';
 link.style.cssText='position:absolute;right:var(--border,5vw);top:3vh;font:14px system-ui;color:white;text-decoration:none;z-index:80;pointer-events:auto;border-radius:6px;padding:8px 14px;background:#002f34bb;backdrop-filter:blur(12px)';
 panel.append(link);
 const retry=document.createElement('button');
 retry.textContent='重试'; retry.onclick=()=>location.reload();
 retry.style.cssText='color:#9aebe9;background:#172a24;border:1px solid;border-radius:4px;padding:.3em 1em;cursor:pointer;pointer-events:auto';
 const fail=window.bootError;
 window.bootError=text=>{fail(text);by('loaded').replaceChildren(retry)};
 try {
  const gl=document.createElement('canvas').getContext('webgl2');
  if(!gl)throw Error('需要 WebGL 2，请开启硬件加速后重试');
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  const response=await fetch('packs/index.json',{cache:'no-cache'});
  if(!response.ok)throw Error('暂时无法读取校园清单');
  let total=0,done=0,next=0;
  const parts=(await response.json()).map(([name,size])=>{
   const start=total; total+=size;return {name,size,start};
  });
  const data=new Uint8Array(total);
  let cache;
  try {cache=await caches.open('sustech-campus-rain-'+total)}catch{}
  let lastDraw=-200;
  const update=()=>{
   if(stopped || (performance.now()-lastDraw<110 && done<total))return;
   lastDraw=performance.now();
   status.textContent='下载校园资源　'+(done/1e6).toFixed(done<1e7?1:0)+' / '+Math.ceil(total/1e6)+' MB';
   by('loaded').textContent=Math.floor(50*done/total)+'%';
   by('fill').style.width=(50*done/total)+'%';
  };
  const delay=n=>new Promise(resolve=>setTimeout(resolve,n));
  let stopped=false;
  async function worker(){
   while(next<parts.length&&!stopped){
    const {name,size,start}=parts[next++];
    const url=new URL('packs/'+name,location.href).href;
    for(let tries=0;tries<4;tries++){
     let filled=0, timer;
     const request=new AbortController();
     const arm=()=>{clearTimeout(timer);timer=setTimeout(()=>request.abort(),60000)};
     try{
      arm();
      const hit=!tries&&await cache?.match(url).catch(()=>null);
      const file=hit||await fetch(url,{cache:tries?'reload':'default',signal:request.signal});
      if(!file.ok)throw Error('HTTP '+file.status);
      const stream=file.body.getReader();
      while(true){
       const packet=await stream.read();
       if(packet.done)break;
       arm();
       if(filled+packet.value.length>size)throw Error('Oversized chunk');
       data.set(packet.value,start+filled);
       filled+=packet.value.length;done+=packet.value.length;update();
      }
      if(filled!==size)throw Error('Incomplete chunk');
      clearTimeout(timer);
      if(!hit&&cache)await cache.put(url,new Response(data.subarray(start,start+size))).catch(()=>{});
      break;
     }catch(err){
      clearTimeout(timer);done-=filled;
      if(tries===3){stopped=true;throw Error('连接中断，已缓存的部分会保留')}
      await delay(900*(tries+1));
     }
    }
   }
  }
  update();
  await Promise.all(Array.from({length:5},worker));
  window.campusBytes=data;
  status.textContent='正在展开校园模型';by('loaded').textContent='50%';by('fill').style.width='50%';
  const script=document.createElement('script');script.src='program.js?v=5';
  script.onerror=()=>window.bootError('场景程序加载失败');
  document.body.append(script);
 }catch(e){window.bootError(e.message)}
})();
