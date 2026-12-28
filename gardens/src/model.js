// The college survey uses a common local datum for both sites. Source notes in README.
import * as T from 'three';
import {frame,texture} from '../../gym/frame.js';
import {PI,seedRand,clamp} from '../../center/kit.js';
import {finishes} from '../../lakeside/finishes.js';
import {glazing} from './glazing.js';
import {D} from '../../src/base.js';
export const G=49.5, GX=2.7, ivory=0xeceae4, chalk=0xe3e1dd, ash=0xbcbcbc, steel=0x8a9495, iron=0x343a40, ink=0x21272b, rust=0xa14c34,jade=0x236c64;
export const xFrame=k=>frame(k,[186,-1246],-.743), lFrame=k=>frame(k,[-13,-826],-.254);
export const child=(q,x,z,r=0)=>frame(q.k,q.p(x,z),q.a+r);
export const foyer=(q,x,z,r=0)=>child(q,x,z,r);
export const room=(q,x,z,dx,dz,r=0)=>child(q,x+dx,z+dz,r);
export const side=(q,dir,x,z)=>child(q,x,z,dir*PI/2);
export const group=(k,name,draw)=>{const z=k.zone;k.zone=name;draw();k.zone=z};
export const route=(f,name,from,points,level=from[2]||0)=>{
 const p=([x,z,h])=>[...f.p(x,z),h??.037];
 f.k.visits.push([name,p(from),points.map(p),level]);
};
export function spot(f,name,x,z,floor,X,Z,Y=floor+1.49,kind='建筑',desc=''){
 f.spawn(name,x,z,floor,X,Z,Y);const s=f.k.spawns.at(-1);s.kind=kind;if(desc)s.desc=desc;
}
export function projectHeight(f,u,v){
 const [x,z]=f.p(u,v);
 return f.k.H?.(x,z)-G||0;
}
export function makeFinishes(k){
 finishes(k);
 for(const [key,tex,gain]of [['slabs','slabs',[8.1,8.7,10.2]],['roof','concrete',[3.9,4.6,5.5]],['tile','tiles',[4.9,5.55,6.7]],['lawn','meadow',[1.4,1.42,1.28]]]){
  if(D.tex[tex]){
   k.mm[key].map=D.tex[tex];if(D.tex[tex+'N']){k.mm[key].normalMap=D.tex[tex+'N'];k.mm[key].normalScale.setScalar(.21)}
   k.mm[key].color.setRGB(...gain);
  }
 }
 if(D.tex.plaster){
  const m=k.mm.stucco;m.map=D.tex.plaster;m.normalMap=D.tex.plasterN||null;m.normalScale.setScalar(.11);
  m.onBeforeCompile=s=>s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',
   'vec3 wallLime=texture2D(map,vMapUv).rgb*vec3(3.27,3.52,4.2); diffuseColor.rgb*=mix(vec3(.97),wallLime,.36);');
  m.customProgramCacheKey=()=>'garden-brushed-plaster';
 }
 function surface(key,opts){return k.mm[key]=new T.MeshStandardMaterial({roughness:.81,metalness:.042,side:T.DoubleSide,...opts})}
 const rand=seedRand(1248);
 // Standard running bond and two local sizes of public terrazzo.
 for(const [id,n,m,line,bond] of [['salmon',10,20,1.35,true],['apron',8,8,1.4,false],['parquet',18,4,2,true],['interior',5,5,.82,false]]){
  const map=texture(512,512,(c,w,h)=>{
   c.fillStyle=bond?'#8c827c':'#a19d94';c.fillRect(0,0,w,h);
   for(let j=0;j<m;j++)for(let i=-1;i<n+1;i++){
    const x=((j%2&&bond?.5:0)+i)*w/n,z=j*h/m,t=bond?(id==='salmon'?205:217):239;
    const v=Math.floor(t+(bond?47:id==='interior'?18:11)*(rand()-.5));
    c.fillStyle='rgb('+v+','+(v-(bond?5:1))+','+(v-(bond?9:3))+')';
    c.fillRect(x+line*.5,z+line*.5,w/n-line,h/m-line);
    c.fillStyle='rgba(255,255,255,.39)';c.fillRect(x+line,z+line,w/n-2*line,.74);
    c.fillStyle='rgba(56,50,49,.135)';c.fillRect(x+line,z+h/m-line*1.86,w/n-2*line,.9);
    if(id==='parquet')for(let l=0;l<9;l++){
     c.fillStyle='rgba(115,75,50,'+(.03+.08*rand())+')';c.fillRect(x+rand()*w/n,z,.69+rand(),h/m);
    }
   }
   const pixels=c.getImageData(0,0,w,h),ar=pixels.data;
   for(let i=0;i<ar.length;i+=4){
    const d=(rand()-.5)*(bond?34:id==='interior'?21:11);ar[i]+=d;ar[i+1]+=d;ar[i+2]+=d;
   }
   c.putImageData(pixels,0,0);
  });
  surface(id,{map,bumpMap:map,bumpScale:bond?.011:.0024,roughness:bond?.81:id==='interior'?.286:.655,metalness:id==='interior'?.094:.014});
 }
 surface('vent',{map:texture(96,256,(ctx,w,h)=>{
  for(let j=0;j<12;j++){
   const y0=j*h/12;const g=ctx.createLinearGradient(0,y0,0,y0+h/12);
   for(const [v,c]of [[0,'#717677'],[.19,'#979b9b'],[.39,'#c9c9c7'],[.73,'#efebe3'],[.84,'#ffffff'],[1,'#a6a39e']])g.addColorStop(v,c);
   ctx.fillStyle=g;ctx.fillRect(0,y0,w,h/12+.5);
  }
 }),roughness:.54,metalness:.33});
 surface('screenCeil',{map:texture(256,256,(ctx,w,h)=>{
  for(let i=0;i<6;i++)for(let j=0;j<6;j++){
   const x=i*w/6,y=j*h/6,t=w/6;ctx.fillStyle='#585658';ctx.fillRect(x,y,t+.4,t+.4);
   ctx.fillStyle='#3f4143';ctx.fillRect(x+1,y+1,t-4,t-4);
   ctx.fillStyle='#a7a49e';ctx.fillRect(x+1,y+1,t-5,8);ctx.fillRect(x+1,y+1,6,t-5);
   ctx.fillStyle='#e8e5da';ctx.fillRect(x,y,t,2.2);ctx.fillRect(x,y,2.2,t);
  }
 }),roughness:.86,metalness:.06});
 // Dark reflection and muted interior curtains, using a repeatable per-room seed.
 surface('sash',{roughness:.218,metalness:.389,envMapIntensity:.89});
 surface('duskSash',{roughness:.27,metalness:.37,envMapIntensity:.72,emissive:0xffd3a5,emissiveIntensity:.011});
 glazing(k);
 k.mm.glass.opacity=.275;k.mm.glass.envMapIntensity=1.048;
 surface('shadeCanvas',{roughness:.86,metalness:.031,map:texture(256,256,(c,w,h)=>{
  c.fillStyle='#e9e7e3';c.fillRect(0,0,w,h);
  for(let x=0;x<256;x+=3){c.fillStyle='rgba(255,255,255,'+rand()*.32+')';c.fillRect(x,0,.66,h)}
  c.fillStyle='rgba(102,100,99,.17)';c.fillRect(0,0,1,h);
  c.fillStyle='rgba(83,72,67,.16)';c.fillRect(0,h-3,w,3);
 })});
 surface('plotGrass',{map:D.tex.meadow||D.tex.grass||null,roughness:.963,metalness:.013});
 if(k.mm.plotGrass.map)k.mm.plotGrass.color.setRGB(.91,1.35,1.04);
 surface('asphalt',{map:D.tex.asphalt||null,roughness:.93,metalness:0,normalMap:D.tex.asphaltN||null,normalScale:new T.Vector2(.23,.23)});
 if(k.mm.asphalt.map)k.mm.asphalt.color.setRGB(2.76,2.94,3.14);
}
export function pave(f,x,z,X,Z,y,c=0xdd9b82,m='salmon',size=1.92){
 const a=[[x,z],[x,Z],[X,Z],[X,z]];
 if((X-x)*(Z-z)<0)a.reverse();
 f.k.face(a.map(([u,v])=>f.pt(u,y,v)),c,m,a.map(([u,v])=>[u/size,v/size]));
}
export function stripe(f,x,z,X,Z,y,c=0xe6d2a2,w=.105){
 f.k.wall(f.p(x,z),f.p(X,Z),y,.007,w,c,'solid');
}
export function deck(f,x,z,X,Z,y,c=ivory,m='interior',size=3.0,thickness=.22,ceil='solid'){
 const b=Math.min(x,X),t=Math.max(x,X),r=Math.min(z,Z),v=Math.max(z,Z);
 f.block(b,r,t,v,y-thickness,y-.003,c,ceil,true,false);
 f.k.solidBox(f.p((b+t)/2,(r+v)/2),y-thickness/2,t-b,thickness,v-r,f.a);
 pave(f,b,r,t,v,y,c,m,size);
}
export function slope(f,x,z,X,Z,w,y,Y,c=0xb7b3aa,t=.089){
 const p=f.p(x,z),q=f.p(X,Z),len=Math.hypot(X-x,Z-z);
 const d=child(f,x,z,Math.atan2(X-x,Z-z));
 d.k.slab(d.rect(-w/2,0,w/2,len),(a,b)=>y+(Y-y)*d.uv([a,b])[1]/len,t,c,'slabs',[],{cast:false,uv:.361});
}
export function fins(f,x,y,z,w,h,c=0xe7e6df,n=1,dir=1,m='vent'){
 const a=x-dir*w/2,b=x+dir*w/2;
 f.k.face([f.pt(a,y-h/2,z),f.pt(b,y-h/2,z),f.pt(b,y+h/2,z),f.pt(a,y+h/2,z)],c,m,[[0,0],[1,0],[1,n],[0,n]]);
}
export function pane(f,x,y,z,w,h,opt={}){
 const {dir=1,lit=f.k.rand()<.24,c,frames=2,fr=iron,vent=0}=opt;
 const color=c??[0x435157,0x485359,0x2b3d42,0x617072,0x48545a,0x465154][Math.floor(f.k.rand()*6)];
 const Y=y+vent*.5,H=h-vent;
 f.ctr(x,y-vent*.5,z,w,H,.045,opt.gain?new T.Color(color).lerp(new T.Color(0x7f7565),.768).multiplyScalar(opt.gain):color,lit?'duskSash':'sash');
 for(let i=0;i<=frames;i++)f.ctr(x-w*.5+i*w/frames,y-vent*.5,z+dir*.025,i===0||i===frames?.061:.041,H+.033,.073,fr,'alum');
 for(const t of [-1,1])f.ctr(x,y-vent*.5+t*H*.5,z+dir*.023,w+.085,.062,.088,fr,'alum');
 if(vent>0)fins(f,x,y+h*.5-vent*.5,z+dir*.065,w,vent,0xacb3b5,1,dir);
 if(H>1.63)f.ctr(x,y+H*.16-vent*.5,z+dir*.023,w,.044,.067,fr,'alum');
}
export function acUnit(f,x,y,z,dir=1){
 const q=dir>0?f:child(f,x,z,PI),u=dir>0?x:0,v=dir>0?z:0;
 q.ctr(u,y,v+.179,.96,.664,.368,0xe0dfd5,'solid');
 q.k.primitive('screen',q.p(u,v+.37),y,.952,.647,1,0xffffff,'ac',q.a);
 for(const s of [-1,1])q.ctr(u+.306*s,y-.36,v+.205,.048,.065,.432,0x747a7c,'alum');
 q.beam(u+.462,y-.1,v+.2,u+.467,y-.486,v+.066,.017,0xa2a79b);
}
export function awning(f,x,y,z,w,d=1.41,shade=0xad2f29,fall=.32){
 const {k}=f;const q=new T.Quaternion().setFromEuler(new T.Euler(Math.atan2(fall,d),f.a,0,'YXZ'));
 k.box(f.p(x,z+d*.5),y-fall/2,w,.048,Math.hypot(d,fall),shade,'shadeCanvas',q,true);
 f.ctr(x,y-fall-.087,z+d,w,.206,.04,shade,'shadeCanvas');
 f.ctr(x,y-fall-.189,z+d,w,.017,.046,0x7d4434,'alum');
 const n=Math.ceil(w/3.62);
 for(let i=0;i<=n;i++){
  const u=x+(i/n-.5)*(w-.132);
  f.beam(u,y-.058,z,u,y-fall-.032,z+d,.032,steel);
  f.beam(u,y-.785,z,u,y-fall-.037,z+d*.864,.019,0x3e4446);
  if(i&&i<n)f.beam(u,y+.008,z,u,y-fall+.008,z+d,.008,0x854935);
 }
}
export function banner(f,x,y,z,t,district='荔园',color=0x396a73){
 f.ctr(x,y,z,1.075,1.709,.067,color,'solid');
 f.sign(x-.46,z+.043,x+.46,z+.043,y+.225,1.04,t,'#f5f3e2');f.sign(x-.46,z+.043,x+.46,z+.043,y-.395,.32,district,'#fff5df');
 f.sign(x-.484,z+.045,x+.484,z+.045,y-.654,.128,district==='荔园'?'LYCHEE HILLS':'JOY HIGHLAND','#ede5dc');
}
export function windowWall(f,x,X,z,y,h,gate,label,doorW=2.26,tint=0x374346,reverse=false,doorH=2.489){
 f.gate(x,z,X,z,y,h,{pitch:1.15,sill:.104,framing:tint,split:doorH+.056,doors:gate!==null?{t:(gate-x)/(X-x),width:doorW,doorH,label,reverse}:null});
}
export function flowerPot(f,x,z,y,h=.32,d=.48){
 const {k}=f;
 k.cyl(f.p(x,z),y+h*.5,d*.5,h,0xd7caad,'stone',false,true);
 k.cyl(f.p(x,z),y+h+.018,d*.49,.045,0x472e22,'stone');
 k.cyl(f.p(x,z),y+h-.029,d*.538,.064,0xc3b28f,'stone');
 for(let i=0;i<9;i++){
  const a=i*2.399,l=d*(.18+.29*k.rand()),u=x+Math.sin(a)*d*.32,v=z+Math.cos(a)*d*.32;
  k.primitive('globe',f.p(u,v),y+h+l*.24,l,.29*l,l*.7,k.blend(0x445c31,.39),'leaf',a);
  if(i%3)k.primitive('smooth',f.p(u,v),y+h+l*.44,l*.56,.11,l*.5,i%2?0xbd4c77:0xde6e98,'leaf',a);
 }
}
export function tree(f,x,z,y,h=6,t=0,width=.84){
 f.k.extraTrees.push([...f.p(x,z),t,h,width,G+y-.057,true]);
}
export function lamp(f,x,z,y,h=4.2,dir=0){
 const {k}=f,c=0x374248,q=child(f,x,z,dir),p=q.origin;
 k.cyl(p,y+h*.5,.046,h,c,'alum',false,true,'tube');
 k.cyl(p,y+.245,.092,.49,c,'alum');
 k.cyl(p,y+h-.104,.098,.219,c,'alum');
 k.cyl(p,y+h+.244,.376,.051,c,'alum');
 k.cyl(p,y+h+.274,.281,.029,c,'alum');
 if(!k.geos.lampBowl){
  const profile=[[.082,-.092],[.118,-.072],[.18,-.016],[.241,.053],[.306,.151],[.351,.224]].map(([u,v])=>new T.Vector2(u,v));
  k.geos.lampBowl=new T.LatheGeometry(profile,16);
 }
 k.primitive('lampBowl',p,y+h,1,1,1,0xffdfac,'lamp');
 for(let i=0;i<5;i++){
  const a=PI*.4*i;
  q.beam(.064*Math.sin(a),y+h-.14,.064*Math.cos(a),.346*Math.sin(a),y+h+.228,.346*Math.cos(a),.013,c);
 }
 k.light(p,y+h-.041,7.2,7.4,0xffd3a5);
}

