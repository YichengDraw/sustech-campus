// Keep successfully fetched pieces across retries and reloads, including visits to other stops.
(async()=>{
 const by=id=>document.getElementById(id);
 const status=by('stage'),panel=by('loader'),link=document.createElement('a');
 link.href='./'; link.textContent='←  返回入口';
 link.style.cssText='position:absolute;right:var(--border,5vw);top:3vh;font:14px system-ui;color:white;text-decoration:none;z-index:80;pointer-events:auto;text-shadow:0 1px 6px #000';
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
  const update=()=>{
   status.textContent='校园资源　'+Math.floor(done/1e6)+' / '+Math.ceil(total/1e6)+' MB';
   by('loaded').textContent=Math.round(100*done/total)+'%';
   by('fill').style.width=(100*done/total)+'%';
  };
  const delay=n=>new Promise(resolve=>setTimeout(resolve,n));
  let stopped=false;
  async function worker(){
   while(next<parts.length&&!stopped){
    const {name,size,start}=parts[next++];
    const url=new URL('packs/'+name,location.href).href;
    for(let tries=0;tries<4;tries++){
     try{
      const hit=!tries&&await cache?.match(url).catch(()=>null);
      const file=hit||await fetch(url,{cache:tries?'reload':'default',signal:AbortSignal.timeout?.(100000)});
      if(!file.ok)throw Error('HTTP '+file.status);
      const bytes=await file.arrayBuffer();
      if(bytes.byteLength!==size)throw Error('Incomplete chunk');
      data.set(new Uint8Array(bytes),start);done+=size;update();
      if(!hit&&cache)await cache.put(url,new Response(bytes)).catch(()=>{});
      break;
     }catch(err){
      if(tries===3){stopped=true;throw Error('连接中断，已缓存的部分会保留')}
      await delay(900*(tries+1));
     }
    }
   }
  }
  update();
  await Promise.all(Array.from({length:5},worker));
  window.campusBytes=data;
  status.textContent='正在展开校园模型';by('loaded').textContent='';by('fill').style.width='0';
  const script=document.createElement('script');script.src='program.js';
  script.onerror=()=>window.bootError('场景程序加载失败');
  document.body.append(script);
 }catch(e){window.bootError(e.message)}
})();
