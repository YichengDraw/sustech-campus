// The first film is embedded. Browsers allow muted autoplay. Surface audio
// controls after detecting an audio track, and keep the page usable without it.
export function introduction(video){
 const header=Buffer.from(video,'base64');
 const sound=header.includes(Buffer.from('hdlr\0\0\0\0\0\0\0\0soun'));
 return '<script type="application/octet-stream">'+video+'</script><script>('+enter.toString()+')('+sound+');</script>';
}
function enter(sound){
 const me=document.currentScript,blob=me.previousElementSibling;
 try{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const f=document.createElement('video');
  if(!f.canPlayType('video/mp4; codecs="avc1.64001f"'))return;
  f.muted=true;f.defaultMuted=true;f.loop=true;f.autoplay=true;
  f.playsInline=true;f.disablePictureInPicture=true;f.tabIndex=-1;
  f.setAttribute('aria-hidden','true');
  const src=blob.textContent;
  const bytes=Uint8Array.fromBase64?Uint8Array.fromBase64(src):new Uint8Array((()=>{
   const a=atob(src),b=new Uint8Array(a.length);for(let j=0;j<a.length;j++)b[j]=a.charCodeAt(j);return b.buffer
  })());
  const url=URL.createObjectURL(new Blob([bytes],{type:'video/mp4'}));
  const bar=document.createElement('div');
  bar.className='openingControl';bar.setAttribute('role','group');bar.setAttribute('aria-label','片头');
  const button=(name,first,second)=>{
   const b=document.createElement('button');b.type='button';
   b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+first+'"/><path d="'+second+'"/></svg>';
   b.title=name;b.setAttribute('aria-label',name);b.onkeydown=b.onkeyup=e=>e.stopPropagation();bar.append(b);return b;
  };
  const stamp=seconds=>Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0');
  const play=button('暂停片头','M8 5v14M16 5v14','M7 4l12 8-12 8z');
  const caption=document.createElement('span');
  caption.textContent='片头';bar.append(caption);
  const volume=sound&&button('打开片头声音','M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5','M3 9h4l5-4v14l-5-4H3z M16 9a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12');
  function update(){
   if(f.duration>0)caption.textContent=stamp(f.currentTime)+' / '+stamp(f.duration);
   play.classList.toggle('other',f.paused);
   play.setAttribute('aria-label',play.title=f.paused?'播放片头':'暂停片头');
   if(volume){
    volume.classList.toggle('other',!f.muted);
    volume.setAttribute('aria-label',volume.title=f.muted?'打开片头声音':'静音');
   }
  }
  play.onclick=()=>f.paused?f.play().catch(update):f.pause();
  if(volume)volume.onclick=()=>{f.muted=!f.muted;update()};
  f.onplaying=()=>{f.classList.add('inView');update()};
  f.onloadedmetadata=()=>{document.getElementById('loader').append(bar);update()};
  f.ontimeupdate=f.onpause=update;
  f.onerror=()=>{f.classList.remove('inView');bar.remove()};
  window.releaseOpening=()=>{
   f.onloadedmetadata=f.ontimeupdate=f.onpause=null;
   f.pause();f.removeAttribute('src');f.load();f.remove();bar.remove();
   URL.revokeObjectURL(url);delete window.releaseOpening;
  };
  document.querySelector('.lakeImage').append(f);f.src=url;
  f.play().catch(update);
 }finally{blob.remove();me.remove()}
}
