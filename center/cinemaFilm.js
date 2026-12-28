// A silent excerpt from our own 4K campus tour. There is no remote media
// dependency. Allocate and start the decoder only when a visitor presses E.
import * as T from 'three';
import {D} from '../src/base.js';
import {contains,clamp} from './kit.js';
function frustum(k,q,lamp){
 const {lens:[x,ly,lz],y,z,cx,w,h}=q;
 const pts=[];
 for(const [l,b,L,B] of [[0,0,0,1],[0,1,1,1],[1,1,1,0],[1,0,0,0]]){
  pts.push(x,ly,lz,cx+(l-.5)*w,y-b*h,z,cx+(L-.5)*w,y-B*h,z);
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));
 const m=new T.ShaderMaterial({
  uniforms:{beamState:lamp,lens:{value:new T.Vector3(x,ly,lz)}},
  transparent:true,side:T.DoubleSide,forceSinglePass:true,depthWrite:false,
  blending:T.AdditiveBlending,toneMapped:false,
  vertexShader:`varying vec3 vP;
   void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 vP;
   uniform vec3 lens;
   uniform vec4 beamState;
   void main(){
    float d=length(vP-lens);
    float falloff=beamState.a*(1.-smoothstep(2.,5.3,d))/(.14+6.8*d*d);
    gl_FragColor=vec4(mix(vec3(.49,.64,.81),beamState.rgb,.72)*falloff*.122,1.);
   }`
 });
 const cone=new T.Mesh(geo,m);
 cone.name='101 投影光路';cone.visible=false;
 cone.renderOrder=5;k.getZone().add(cone);
 return cone;
}
export function makeProjection(k,q,bytes,outline){
 const {lens,y,z,cx,w,h}=q;
 const zone=k.getZone();
 const picture={value:null};
 const signal=k.cinemaColour={value:new T.Vector4(.25,.29,.31,0)};
 const screen=new T.Group();screen.position.set(cx,y,z);zone.add(screen);
 const bar=new T.Group();screen.add(bar);
 const stripe=(x,Y,Z,W,H,D,col,parent=bar)=>{
  const g=new T.Mesh(new T.BoxGeometry(W,H,D),new T.MeshStandardMaterial({color:col,roughness:.62,metalness:.13}));
  g.position.set(x,Y,Z);g.receiveShadow=true;parent.add(g);
  return g;
 };
 stripe(0,-h*.5,-.011,w+.046,h,.012,0x211f1e);
 const fabric=stripe(0,-h*.5,0,w,h,.006,0xe8dfcd);
 fabric.material.emissive.setHex(0xddceb2);fabric.material.emissiveIntensity=.429;
 const rod=stripe(0,-h-.024,.002,w+.084,.049,.027,0x373534,screen);
 const film=new T.Mesh(new T.PlaneGeometry(w-.009,h-.009),new T.MeshBasicMaterial({color:new T.Color().setRGB(1.189,1.163,1.145),toneMapped:false}));
 film.position.set(0,-h*.5,.009);film.visible=false;
 film.name='一丹 101 · 书窗之间';screen.add(film);
 (k.displays??={})['放映机']=film;
 const pilot=new T.Mesh(new T.CircleGeometry(.041,22),new T.MeshBasicMaterial({color:0xdcecfa}));
 pilot.position.fromArray(lens);pilot.rotation.y=Math.PI;pilot.visible=false;zone.add(pilot);
 const beam=frustum(k,q,signal),target=new T.Color(.224,.272,.305);
 let video=null,url=null,texture=null,failure='',colourClock=0,canvas=null,c=null;
 let phase=1,goal=1,running=false,ready=false,near=false,requested=false,dead=false;
 function initialize(){
  if(video||failure||dead)return;
  if(!bytes?.byteLength||typeof document==='undefined'){failure='请检查本地放映资料';return;}
  const v=video=document.createElement('video');
  v.playsInline=true;v.muted=true;v.loop=true;v.preload='auto';v.disablePictureInPicture=true;
  url=URL.createObjectURL(new Blob([bytes],{type:'video/mp4'}));
  v.addEventListener('error',()=>{if(!dead){failure='浏览器无法读取这段影片';requested=running=false;}});
  v.addEventListener('loadeddata',()=>{if(!dead&&video===v)ready=true;});
  v.src=url;
  texture=new T.VideoTexture(v);texture.colorSpace=T.SRGBColorSpace;
  texture.minFilter=T.LinearFilter;texture.magFilter=T.LinearFilter;texture.generateMipmaps=false;
  film.material.map=texture;picture.value=texture;film.material.needsUpdate=true;
  canvas=document.createElement('canvas');canvas.width=10;canvas.height=6;
  c=canvas.getContext('2d',{willReadFrequently:true,alpha:false});
 }
 function suspend(){
  if(video&&!video.paused)video.pause();
  running=false;
 }
 function run(){
  if(!near||!requested||phase<.999||failure||dead)return;
  initialize();
  if(!video||failure||running)return;
  running=true;
  const pending=video.play();
  pending?.catch(e=>{
   if(dead||e.name==='AbortError')return;
   if(e.name==='NotAllowedError'){running=false;requested=false;return;}
   failure='浏览器无法放映短片';requested=running=false;
  });
 }
 function label(){
  if(failure)return failure;
  if(requested)return '暂停 · 书窗之间';
  return video?.currentTime>.11?'继续放映 · 书窗之间':'放映 · 书窗之间';
 }
 function play(){
  if(failure)return failure;
  D.sound?.projector?.(!requested);
  if(requested){requested=false;suspend();return '放映暂停';}
  requested=true;goal=1;near=true;
  initialize();run();
  return failure||'书窗之间 · 一丹图书馆短片';
 }
 function roll(){
  goal=1-goal;requested=false;suspend();
  if(video&&ready)video.currentTime=0;
  ready=ready&&!!video;
  D.sound?.projector?.(goal);
  return goal?'幕布下降':'幕布正在收起';
 }
 const heightLabel=()=>goal?'收起幕布':'放下幕布';
 function takeSample(){
  if(!c||!video||video.readyState<2)return;
  c.drawImage(video,0,0,10,6);
  const rgb=c.getImageData(0,0,10,6).data;
  let r=0,g=0,b=0;
  for(let i=0;i<rgb.length;i+=4){r+=rgb[i]**2;g+=rgb[i+1]**2;b+=rgb[i+2]**2;}
  const scale=1/(60*255*255);
  target.setRGB(Math.sqrt(r*scale),Math.sqrt(g*scale),Math.sqrt(b*scale));
 }
 function far(){
  if(near||running){near=false;suspend();}
 }
 k.updaters.push((dt,t,camera,night)=>{
  const p=camera?.position;
  near=!!p&&p.y-k.ground<3.761&&p.y-k.ground>0&&p.x> -203.49&&p.x< -195.31&&p.z> -30.658&&p.z< -20.34&&contains(outline,[p.x,p.z]);
  if(!near&&running)suspend();
  if(phase!==goal){
   phase+=Math.sign(goal-phase)*Math.min(Math.abs(goal-phase),.41*dt);
   const u=phase*phase*(3-2*phase);
   bar.scale.y=Math.max(.001,u);rod.position.y=-h*u-.018;
  }
  if(near&&requested&&!running)run();
  const visible=near&&ready&&phase>.999&&goal===1&&!failure&&(requested||video?.currentTime>.042);
  film.visible=pilot.visible=beam.visible=!!visible;
  if(visible&&running){
   colourClock+=dt;
   if(colourClock>=.163){colourClock=0;takeSample();}
  }
  const f=1-Math.exp(-Math.max(0,dt)*6.776),p0=signal.value;
  p0.x+=(target.r-p0.x)*f;p0.y+=(target.g-p0.y)*f;p0.z+=(target.b-p0.z)*f;
  p0.w+=((visible?1:0)-p0.w)*f;
  if(Math.abs(p0.w)<1e-4)p0.w=0;
  k.mm.filmSpot.emissiveIntensity=(2.636+night*1.478)*(1-.971*p0.w);
 });
 function dispose(){
  dead=true;suspend();
  if(video){video.removeAttribute('src');video.load();}
  if(url)URL.revokeObjectURL(url);
  texture?.dispose();
  url=video=texture=null;
 }
 return {play,label,roll,heightLabel,far,dispose,signal,picture,film,get phase(){return phase;},get running(){return running;},get near(){return near;},get video(){return video;},get failure(){return failure;}};
}

// Close-up highlights on the chromed wheel hubs and armrests. The wall,
// floor, ceiling and screen are intersected in the same space as the chair,
// so a turning seat reflects the film at the right end of the room.
export function screenReflections(k){
 if(!k.bakedTextures||!k.cinema)return;
 const {ctrl}=k.cinema;
 const m=k.mm.filmChrome;
 const base=m.onBeforeCompile,key=m.customProgramCacheKey();
 m.onBeforeCompile=function(s,r){
  base.call(this,s,r);
  s.uniforms.screenTint=ctrl.signal;
  s.uniforms.screenMap=ctrl.picture;
  s.fragmentShader='uniform vec4 screenTint;\nuniform sampler2D screenMap;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   {
   vec3 dir101=reflect(normalize(vCWorld-cameraPosition),cN);
   vec3 corner=mix(vec3(-203.31,23.479,-30.46),vec3(-195.48,27.09,-20.51),step(vec3(0.),dir101));
   vec3 ray=(corner-vCWorld)*sign(dir101)/max(vec3(.0001),abs(dir101));
   float t=min(ray.x,min(ray.y,ray.z));
   vec3 q=vCWorld+t*dir101;
   float fog=screenTint.w;
   vec3 wall=vec3(.207,.107,.052);
   vec3 sky101=mix(vec3(.232,.204,.178),vec3(.658,.57,.463),smoothstep(-.4,.38,dir101.y));
   vec3 room=mix(wall,sky101,1.-smoothstep(-.14,.26,ray.y-t));
   float deck=1.-smoothstep(.054,.447,abs(q.y-27.09));
   vec2 cells=clamp(floor(((q.xz-vec2(-201.749,-29.912))/vec2(2.369,2.145))+.5),vec2(.0),vec2(2.,4.));
   vec2 gap=q.xz-(vec2(-201.749,-29.912)+cells*vec2(2.369,2.145));
   room+=vec3(1.,.908,.758)*3.6*deck*exp(-5.65*dot(gap,gap));
   room*=1.-fog*.881;
   vec2 atlas=((q.xy-vec2(-200.159,25.445))/vec2(4.106,2.31))+.5;
   float border=max(abs(atlas.x-.5),abs(atlas.y-.5));
   float projection=(1.-smoothstep(.477,.546,border))*(1.-smoothstep(-30.44,-30.25,q.z));
   if(projection>.001){
    vec3 fill=vec3(.959,.863,.702);
    if(fog>.001)fill=mix(fill,.68*texture2D(screenMap,clamp(atlas,0.,1.)).rgb+.32*screenTint.rgb,fog);
    room=mix(room,fill,projection);
   }
   float grazing=1.-abs(dot(cN,normalize(vCWorld-cameraPosition)));
   outgoingLight=outgoingLight*(.642-.279*fog)+room*(.608+.396*grazing);
   }
   #include <opaque_fragment>
  `);
 };
 m.customProgramCacheKey=()=>key+'-screening-chrome';
}
