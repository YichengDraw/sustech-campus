// Public interiors, scoped to the two iPark addresses with useful photography.
// The angled sides of both buildings are retained through the real door cutout.
import * as T from 'three';
import {distance,at,mix,p3,edgeLoop} from '../center/kit.js';
import {frame} from '../gym/frame.js';
import {faceFrame} from './highrise.js';
import {autoGates} from './autogates.js';
import {forecourt} from './forecourt.js';
import {officeMaterials} from './officeLight.js';
import {makeCourtyard} from './court.js';
import {makeReadingRoom} from './study.js';
import {polishPlanes} from '../center/polished.js';
const white=0xe4e4df,glass=0x96bbbf,zinc=0x657071;
const tag=t=>t.name==='A3'?'A3 · 门厅':'B1 · 书吧';
export function officePlan(city,t){
 const a3=t.name==='A3';
 if(!a3&&!t.B1)return null;
 // West end of A3 and south gallery of B1 benchmarked in officePlan.py.
 const face=a3?0:51;
 const c=t.shell(0),f=faceFrame(city.k,c[face],c[face+1]);
 const y=t.datum+(a3?.245:.123),w=a3?11.68:10.81;
 const x=a3?0:6.02;
 const floor=a3?[[-12.3,13.81,-26.81,.74,y,7.21]]:[[-20.98,15.81,-10.33,.61,y,4.74],[4.39,14.71,-17.05,-10.29,y,4.74]];
 return {id:t.name,name:tag(t),face,f,w,x,y,a3,replace:a3,areas:floor,lights:[],holes:[],origin:f.origin,angle:f.a};
}

export function officeEdge(city,t,a,b,A,B,y,Y){
 const {w,f}=t.public,l=f.l;
 const [X,U]=f.uv(A),[Z,V]=f.uv(B);
 for(const [u,v] of [[-l/2,-w],[w,l/2]]){
  const lo=(u+l/2)/l,hi=(v+l/2)/l;
  const s=lo<.001?0:(u-X)/(Z-X),q=hi>.999?1:(v-X)/(Z-X);
  city.edge(at(a,b,lo),at(a,b,hi),y,Y,1,10,0x435d66,{A:at(A,B,s),B:at(A,B,q),repeat:1});
 }
 t.public.upper=mix(U,V,-X/(Z-X));
}

export function officeRoof(city,t,p,g){
 const k=city.k,{f}=t.public,y=t.wallTop;
 const well=[[-3.87,-3.58],[5.761,-3.58],[13.636,-26.109],[-4.916,-28.298]];
 const roof=f.q(well);
 city.cap(p,y,0xb6baba,true,true,[roof]);
 city.band(p,y-.012,t.top,.247,0xd5dada,.044);
 city.band(p,t.top-.097,t.top+.041,.401,0xabb2b2,.134,0,g);
 city.band(roof,y-.183,y+.338,.196,0xdfdfd5,.171,0,g);
 const pv=(i,j)=>{
  const u=i/4,v=j/8;
  const q=at(at(roof[0],roof[3],v),at(roof[1],roof[2],v),u);
  // Raised central ridge and transverse laminated panels.
  return p3(q,y+.363+.642*(1-Math.abs(u-.5)*2.));
 };
 city.zone('A3 · 天窗',t.c,743);
 for(let i=0;i<=4;i++)for(let j=0;j<=8;j++){
  const a=pv(i,j);
  if(i<4)g.bar(a,pv(i+1,j),.063,0x59676b,5);
  if(j<8)g.bar(a,pv(i,j+1),i===2?.108:.057,0x758388,5);
  if(i<4&&j<8){
   const pts=[a,pv(i,j+1),pv(i+1,j+1),pv(i+1,j)];
   k.face(pts,0xb3d1dc,'iRoof');
   k.hit.collision(pts,[0,1,2,0,2,3]);
  }
 }
 const ducts=[[-11.35,-11.51,3.063,8.3],[-10.57,-23.62,5.441,12.41],[17.74,-20.026,3.463,9.906],[8.618,-33.747,14.63,3.627]];
 for(const [u,v,w,d]of ducts){
  city.box(f,u,y+.828,v,w,1.656,d,0xb3babd,0,g);
  city.box(f,u,y+1.769,v,w+.261,.226,d+.278,0xdcdcd5,0,g);
  const q=w>d?2:1,r=w>d?1:3;
  for(let j=0;j<q;j++)for(let h=0;h<r;h++){
   const x=u+w*((j+.5)/q-.5),z=v+d*((h+.5)/r-.5);
   city.box(f,x,y+2.028,z,w*.791/q,.341,.821*d/r,0x848f91,0,g);
   for(let l=-2;l<=2;l++)city.box(f,x+w*.131*l/q,y+2.239,z,w*.052/q,.089,.78*d/r,0xbcc3c3,0,g);
  }
 }
 for(const s of [-1,1]){
  const q=f.p(s*14.56,-18.71);
  g.bar(p3(q,y),p3(q,y+2.216),.054,0x6b7576,5);
  g.bar(p3(q,y+2.219),p3(q,y+2.39),.082,0xd5321a,5,-2.483);
 }
}

function threshold(city,t,autoDoors){
 const {face,f,w,x,y,a3,upper}=t.public,{k,pt}=f;
 const v=a3?.366:.118;
 const jamb=a3?4.463:3.154;
 const top=t.level(1);
 const gateName='南山智园 '+t.name+' 感应门';
 const door=frame(k,f.p(x,v-.42),f.a);
 autoDoors.push(...autoGates(city,door,[0],y,gateName));
 city.zone(tag(t)+' · 门外',f.origin,316);
 const g=city.near(tag(t)+' · 雨棚',f.origin,323);
 const trim=0xcdcdc0,rim=0xd6d9d4;
 const height=y+3.262,cap=y+(a3?4.37:3.986),cw=a3?8.19:4.57;
 const box=(u,b,z,w,h,d,c,m='iMetal',hit=false)=>f.ctr(u,b,z,w,h,d,c,m,0,false,hit);
 const wind=(u,U,lo,hi,z0,z1,hit)=>{
  const n=Math.max(1,Math.round((U-u)/1.48));
  const q=(x,Y)=>pt(x,Y,mix(z0,z1,(Y-lo)/(hi-lo)));
  for(let j=0;j<n;j++){
   const left=mix(u,U,j/n),right=mix(u,U,(j+1)/n);
   const pts=[q(left,lo),q(right,lo),q(right,hi),q(left,hi)];
   for(const mat of ['iGlass','iWindowView'])k.face(pts,glass,mat,[[0,0],[1,0],[1,1],[0,1]]);
   if(hit)k.hit.collision(pts,[0,1,2,0,2,3]);
   g.bar(q(left,lo),q(left,hi),.036,0x354246,4);
   g.bar(q(left,lo),q(right,lo),.033,0x384448,4);
   g.bar(q(left,hi),q(right,hi),.033,0x455155,4);
  }
  g.bar(q(U,lo),q(U,hi),.036,0x354246,4);
 };
 const front=Y=>upper*(Y-t.datum)/(top-t.datum);
 for(const [u,U] of [[-w,x-jamb],[x+jamb,w]]){
  wind(u,U,y-.049,y+1.436,front(y),front(y+1.436),true);
  wind(u,U,y+1.436,height,front(y+1.436),front(height),true);
  box((u+U)/2,y+.056,front(y),U-u,.249,.215,0x94978c,'iMetal',true);
 }
 wind(-w,w,height,top,front(height),upper,true);
 const mount=front(cap)-.109,end=mount+(a3?2.82:2.58);
 const cl=a3?11:7;
 for(let j=0;j<cl;j++){
  const u=x+cw*2*((j+.5)/cl-.5);
  city.box(f,u,cap,(mount+end)*.5,cw*2/cl-.012,.139,end-mount,rim,0,g);
  if(j>0&&j%3===1)city.box(f,u,cap-.079,end-.421,.069,.019,.526,0xffefd5,-2.26,g);
 }
 city.box(f,x,cap+.016,end,2*cw+.035,.151,.072,white,0,g);
 city.box(f,x,cap-.004,mount+.019,cw*2+.14,.226,.252,0x4c5658,0,g);
 // Thick honed limestone surrounds the centre sliders and two sidelights.
 for(const sign of [-1,1]){
  const l=x+sign*(jamb-.142);
  box(l,y+1.558,v-.016,.272,3.128,.586,trim,'iIvory',true);
  if(a3){
   const q=x+2.435*sign;
   box(q,y+1.562,v-.049,.288,3.119,.557,trim,'iIvory',true);
   box(x+3.446*sign,y+1.47,v-.064,1.789,2.935,.039,0xbdd4ce,'iPane',true);
   box(x+3.446*sign,y+1.431,v-.061,1.73,.123,.053,0xc0cec6,'iPane');
   for(const a of [-1,1]){
    box(x+(3.46+.127*a)*sign,y+1.427,v+.092,.038,1.054,.044,0xe7e6dd);
    for(const v1 of [1.004,1.866])box(x+(3.46+.127*a)*sign,y+v1,v+.012,.037,.037,.167,0xd1d0c7);
   }
  }else{
   box(x+sign*2.664,y+1.482,v-.043,.424,2.956,.172,0x929b9d,'iMetal',true);
  }
 }
 box(x,y+3.108,v-.023,2*jamb,.318,.594,trim,'iIvory',true);
 box(x,y+.018,v+.073,2*jamb,.039,.713,0x717575);
 const z0=v+.388,z1=z0+1.46;
 t.public.approach={x,v,z0,z1,jamb};
 // Warp the exterior pavers to meet the modelled public pavement.
 const low=(x,z)=>mix(y,Math.max(k.H(x,z)-k.ground+.049,y-.248),Math.min(1,Math.max(0,(f.uv([x,z])[1]-z0)/(z1-z0))));
 t.public.approach.low=low;
 for(let i=0;i<8;i++){
  const X=x+(i/4-1)*jamb;
  f.deck(X,z0,X+jamb/4,z1,low,0xb6aca0,'iExternal',.091,[],{cast:false,side:'iExternal'});
 }
 box(x,y-.059,(z0-.41)/2,2*jamb,.117,z0+.41,0xb0a79a,'iExternal',true);
 const profile=t.shell(2),Y=t.level(2);
 const far=at(profile[face],profile[face+1],.5),qf=f.uv(far)[1];
 const yy=top+.774,Ypos=mix(upper,qf,(yy-top)/(Y-top))+.168;
 f.sign(x-.881,Ypos,x+.881,Ypos,yy,.916,t.name,'#ffffff','',53);
 if(!a3)f.sign(x-2.386,v+.288,x+2.386,v+.288,y+3.115,.276,'南山智园党群服务中心','#574337','',52);
 const q=f.p(x,1.776),r=f.p(x,4.31),p=f.p(x+4.462,4.31);
 k.light(f.p(x,1.63),cap-.229,8.7,7.53,0xffe6bd);
 k.visits.push([t.name+' 门前',[...p,k.H(...p)-k.ground],[r,q],k.H(...q)-k.ground]);
 if(a3)f.spawn('南山智园 · A3栋前',-.113,8.745,k.H(...f.p(-.113,8.745))-k.ground,0,-5.72,y+3.329);
 // Preserve an unbroken mass in distant campus panoramas, outside the room LOD.
 const backing=new T.Mesh(new T.PlaneGeometry(2*w+.171,top-y+.047),new T.MeshStandardMaterial({color:0x344e5b,side:T.DoubleSide,roughness:.334,metalness:.439}));
 backing.name=t.name+' · 远景门厅';backing.position.fromArray(pt(0,(top+y)/2,-.308));backing.rotation.y=f.a;k.group.add(backing);
 k.updaters.push((dt,t,c)=>{backing.visible=Math.hypot(c.position.x-f.origin[0],c.position.z-f.origin[1])>107.41;});
}
export function officeFoyer(city,t,autoDoors){
 threshold(city,t,autoDoors);
 forecourt(city,t.public);
 city.zone(tag(t),t.c,178);
 if(t.A)makeCourtyard(city,t);else makeReadingRoom(city,t);
}
export function officeFinish(k,open,raw){
 const areas=open.map(o=>[...o.f.origin,o.f.a,o.areas]);
 const polish=polishPlanes(k,areas);
 const reflections=officeMaterials(k,open,raw);
 return {dispose(){polish.dispose();reflections?.dispose();},plans:open.map(o=>({id:o.id,origin:o.origin,angle:o.angle,base:o.y,lights:o.lights}))};
}
