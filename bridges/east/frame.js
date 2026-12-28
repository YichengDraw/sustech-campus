// Coordinates s,v run along the bridge and to the traveller's right.
// Height queries use the exact triangulated surface also used by the player.
import {T,D,PI,H,addBox,landmarkGroup,spawn,standard,point,rng,signal as U} from '../../src/base.js';
import {Batch,Soup,paintTexture,CN} from '../../src/geom.js';

const SURF='东岸桥 · ';
const roadColor=0xf0ecdf, amber=0xe7a846;
export function frame(parent,paint,name,from,to,width,seed){
 const dx=to[0]-from[0],dz=to[1]-from[1],L=Math.hypot(dx,dz),a=Math.atan2(-dz,dx),ct=dx/L,st=dz/L;
 const xy=(s,v=0)=>[from[0]+s*ct-v*st,from[1]+s*st+v*ct];
 const p=(s,v=0,h=0)=>{let [x,z]=xy(s,v);return [x,H(x,z)+h,z]};
 const flat=(s,v=0,h=0)=>[from[0]+s*ct-v*st,h,from[1]+s*st+v*ct];
 const r=rng(seed),center=xy(L*.5);
 const body=new Batch(name+' · 跨河结构'),rail=new Batch(name+' · 栏杆'),near=new Batch(name+' · 近景'),detail=new Batch(name+' · 铆件');
 for(const [batch,dist] of [[body,880],[rail,324],[near,128],[detail,68]]){
   parent.group.add(batch.group);landmarkGroup(batch.group,...center,dist)
 }
 const steel=standard(SURF+'细砂不锈钢',0xffffff,.34,.59,{envMapIntensity:1.01});
 const alloy=standard(SURF+'氟碳漆',0xffffff,.49,.23,{envMapIntensity:.82});
 const concrete=standard(SURF+'板底',0xffffff,.90,.013,{map:D.tex.concrete,side:T.DoubleSide});
 concrete.color.setRGB(1.98,2.0,2.02);
 const paving=new Map(),solids=new Soup();
 function face(mat,bat=body){
   let key=bat.name+'-'+(typeof mat==='string'?mat:mat.id);
   if(!paving.has(key))paving.set(key,{s:new Soup(),mat,bat});
   return paving.get(key).s
 }
 function finish(){
   for(let {s,mat,bat} of paving.values())if(s.i.length)bat.group.add(s.toMesh(mat,bat===body||bat===rail));
   if(solids.i.length>0)D.colliders.push({mesh:new T.Mesh(solids.toGeo(),D.mats.white),group:'bridgeDeck'});
   for(let batch of [body,rail,near,detail])batch.flush()
 }
 function spot(label,s,v,ds,dv,y=1.5,desc='',extra={}){
   const pos=p(s,v,1.65+(extra.rise||0)),target=p(ds,dv,y);
   return spawn(label,...pos,...target,'地标',{desc,...extra})
 }
 function plaque(s,v,label,text,h=.9){
   D.sensors.push({pos:p(s,v,h),label,action:()=>text})
 }
 // A thin vertical barrier follows a graded rail. Avoid a 40 m horizontal
 // collision box hanging halfway above or below a sloping walkway.
 function barrier(v,s0,s1,h,y0=0,w=.122,part='rail'){
   let n=Math.ceil(Math.abs(s1-s0)/2.4);
   for(let j=0;j<n;j++){
     let lo=s0+(s1-s0)*j/n,hi=s0+(s1-s0)*(j+1)/n,m=(lo+hi)*.5;
     let left=p(lo,v),right=p(hi,v),y=(left[1]+right[1])/2;
     let [x,z]=xy(m,v);addBox(x,y+(y0+h)*.5,z,Math.abs(hi-lo)+.016,h-y0+Math.abs(left[1]-right[1]),w,a,{group:part})
   }
 }
 function stripe(s0,v0,s1,v1,w,c=roadColor,h=.021){
   let ds=s1-s0,dv=v1-v0,l=Math.hypot(ds,dv);
   if(l<.003)return;
   let u=-dv/l*w*.5,v=ds/l*w*.5,n=Math.ceil(l/.86);
   let P=p(s0-u,v0-v,h),Q=p(s0+u,v0+v,h);
   for(let i=1;i<=n;i++){
    let s=s0+ds*i/n,b=v0+dv*i/n,R=p(s+u,b+v,h),S=p(s-u,b-v,h);
    paint.quad(P,Q,R,S,c,w,l/n);P=S;Q=R
   }
 }
 function bars(s,v0,v1,n=15,span=3.3){
   let u=(v1-v0)/n;
   for(let j=0;j<n;j++){let v=v0+(j+.5)*u;stripe(s-span/2,v,s+span/2,v,Math.abs(u)*.505,roadColor,.031)}
 }
 function arrow(s,v,dir=1,arms=[],stem=true){
   const Pt=(d,r)=>p(s+d*dir,v+r*dir,.025);
   function line(d,f,e,g,w){stripe(s+dir*d,v+dir*f,s+dir*e,v+dir*g,w,roadColor,.025)}
   function cap(d,f,j,k,l=.98,b=.322){
    const corner=(u,y)=>Pt(d+j*u-k*y,f+k*u+j*y);
    paint.quad(corner(0,0),corner(-l,b),corner(-l*.76,0),corner(-l,-b),roadColor)
   }
   if(stem){line(-1.951,0,1.10,0,.158);cap(1.81,0,1,0,1.14,.338)}
   else line(-1.83,0,-.69,0,.158);
   for(let side of arms){
     line(-1.39,0,-.56,side*.525,.157);
     line(-.56,side*.525,.45,side*.525,.157);
     line(.43,side*.525,.43,side*.725,.145);
     cap(.43,side*1.002,0,side,.5,.50)
   }
 }
 function diamond(s,v){
  const pts=[[-1.46,0],[0,.639],[1.46,0],[0,-.639],[-1.46,0]];
  for(let i=1;i<5;i++)stripe(s+pts[i-1][0],v+pts[i-1][1],s+pts[i][0],v+pts[i][1],.146)
 }
 function slow(s,v,dir){
  const key=SURF+'慢行';
  if(!D.mats[key]){
   let tex=paintTexture(key,512,768,(ctx,w,h)=>{
     ctx.fillStyle='#f4f0e7';ctx.textAlign='center';ctx.textBaseline='middle';
     ctx.font='700 263px Arial, sans-serif';ctx.fillText('SLOW',w/2,.259*h,.94*w);
     ctx.font='800 326px '+CN;ctx.fillText('慢行',w/2,.746*h,.946*w)
   });
   standard(key,0xffffff,.85,.022,{map:tex,alphaTest:.44,polygonOffset:true,polygonOffsetFactor:-1.9,polygonOffsetUnits:-3})
  }
  let A=face(key,near);
  const V=(u,d)=>p(s+dir*u,v+dir*d,.027);
  for(let i=0;i<8;i++){
    let u=-2.37+i*.5925;
    A.quad(V(u,-1.18),V(u,1.18),V(u+.5925,1.18),V(u+.5925,-1.18),0xf1ecdd,1,.125,0,i*.125)
  }
 }
 function joint(s,half,faceH=0){
   for(const [d,w,c] of [[0,.248,0x85847e],[-.063,.047,0x595859],[.063,.047,0x504e49],[0,.048,0x242729]]){
    const h=faceH+(d?.024:w<.1?.026:.019);
    stripe(s+d,-half,s+d,half,w,c,h)
   }
   for(let t=-half+.28;t<half;t+=.397)for(let k of [-1,1]){
    detail.disk(steel,...p(s+k*.069,t,.034+faceH),.014,.008,0,0x66635a,6,false)
   }
 }
 function capRoad(y=0){ // Low-profile embedded amber road studs
   for(let j=1.81;j<L-1;j+=2.42){
    near.box(steel,...p(j,0,y+.031),.106,.032,.112,a,0x8b8064,false,false);
    for(let dir of [-1,1])detail.box('lamp',...p(j+.049*dir,0,y+.04),.011,.012,.074,a,0xffbb41,false,false)
   }
 }
 return {parent,body,rail,near,detail,steel,alloy,concrete,xy,p,flat,a,L,ct,st,width,face,solids,r,finish,spot,plaque,barrier,stripe,bars,arrow,slow,diamond,joint,capRoad,paint}
}
export const yellow=amber,white=roadColor;

export function masonry(k,mod,kind='pave'){
 const mkey=SURF+k;if(D.mats[mkey])return D.mats[mkey];
 const base=D.land.terrain.material.find(m=>m.name==='地表 / '+kind);
 const m=base.clone();m.name=mkey;
 m.polygonOffset=true;m.polygonOffsetFactor=-1.3;m.polygonOffsetUnits=-1;
 m.side=T.DoubleSide;m.normalScale?.set(.075,.075);
 m.onBeforeCompile=(sh,r)=>{
   base.onBeforeCompile(sh,r);
   sh.uniforms.bridgeStoneMap={value:k.startsWith("二号桥")?D.tex.granite:D.tex.stone};
   sh.uniforms.bridgeDustMap={value:D.tex.concrete};
   sh.vertexShader='varying vec2 brUV;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n brUV=uv;');
   sh.fragmentShader='varying vec2 brUV; uniform sampler2D bridgeStoneMap,bridgeDustMap;\n'+sh.fragmentShader;
   sh.fragmentShader=sh.fragmentShader.replace('float pools=0.;',mod+'\n float pools=0.;');
 };
 m.customProgramCacheKey=()=>mkey;D.mats[mkey]=m;return m
}
export function pavingStone(tile=false){
 let mod=tile?`
  vec2 cell=vec2(.148,.148);
  float level=.33;
 `:`
  vec2 cell=vec2(.74,.74);
  float lateral=abs(brUV.y);
  float level=.565;
  if(abs(lateral-1.765)<.142||abs(lateral-6.971)<.136){level=.249;cell=vec2(.745,.375);}
  if(lateral>7.76)level=.39;
 `;
 return masonry(tile?'桥侧灰方砖':'二号桥 · 浅灰花岗岩',mod+`
  vec2 units=brUV/cell;
  vec2 df=max(fwidth(units),vec2(.00001));
  vec2 lines=1.-smoothstep(vec2(0.),.0055/cell+.54*df,abs(fract(units+.5)-.5));
  vec2 id=fract(floor(units)*vec2(.11753,.17735));
  float variation=fract(dot(id,id.yx+vec2(16.9867,15.082)));
  float joint=max(lines.x,lines.y)*(1.-smoothstep(.13,.46,max(df.x,df.y)));
  float stone=texture2D(bridgeStoneMap,brUV*.65).g;
  float dust=texture2D(bridgeDustMap,brUV*vec2(-3.3,4.34)).g;
  vec3 granite=vec3(.998,.997,.975)*level*(.883+.206*variation-.53*joint)*(.59+.61*stone+1.36*dust);
  diffuseColor.rgb*=granite/max(albedo*vec3(2.18,2.24,2.04),vec3(.004));
 `)
}
