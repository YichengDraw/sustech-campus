import * as T from 'three';
import {frame,texture} from '../gym/frame.js';
import {PI,TAU,yaw,at,distance,edgeLoop,seedRand} from '../center/kit.js';
import {balustrade} from './finishes.js';
import {deck} from './plans.js';
// The planter is a shallow, opaque soil and foliage core, surrounded by a
// loose crown of leaf cards. Trailing stems have their own drooping profile.
function foliage(c,w,h,drape=false){
 const r=seedRand(drape?9156:1922);
 function leaf(u,v,length,turn,tone){
  c.save();c.translate(u,v);c.rotate(turn);
  c.beginPath();c.moveTo(0,0);c.bezierCurveTo(length*.6,-length*.25,length*.669,-length*.87,0,-length);
  c.bezierCurveTo(-length*.59,-length*.871,-length*.522,-length*.38,0,0);c.closePath();
  c.fillStyle='rgb('+tone*.835+','+tone+','+tone*.729+')';c.fill();
  c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-length*.008,-length*.41,0,-length*.953);
  c.strokeStyle='#e7edc36a';c.lineWidth=.027*length+.41;c.stroke();c.restore();
 }
 if(drape){
  for(let i=0;i<11;i++){
   let u=w*(.068+.86*r()),v=0,phi=TAU*r();
   const n=6+Math.floor(r()*23);
   for(let j=0;j<n;j++){
    const next=u+22*Math.sin(.52*j+phi),z=v+h/30;
    c.lineWidth=5-j*.128;c.strokeStyle='#697145';c.beginPath();c.moveTo(u,v);c.lineTo(next,z);c.stroke();
    const s=j%2?-1:1;
    leaf(u,v,61+r()*33,PI+s*(.704+r()*.581),141+88*r());
    u=next;v=z;
   }
  }
 }else{
  for(let j=0;j<152;j++){
   const a=TAU*r(),l=.393*Math.sqrt(r()),x=.5+Math.cos(a)*l,y=.513+Math.sin(a)*l;
   const turn=a+1.57+(r()-.5)*1.338;
   const length=36+r()*36;
   const tone=92+r()*105+61*(1-y);
   leaf(x*w,y*h,length,turn,tone);
  }
 }
}
function cardCluster(){
 const pos=[],uv=[],ix=[],rng=seedRand(1965);
 function panel(x,y,z,angle,w,h,lean){
  const start=pos.length/3;
  for(const [u,v]of [[-1,0],[1,0],[1,1],[-1,1]]){
   const a=u*w/2,b=(v-.5)*lean;
   pos.push(x+a*Math.cos(angle)+b*Math.sin(angle),y+(v-.5)*h,z-a*Math.sin(angle)+b*Math.cos(angle));
   uv.push((u+1)/2,v);
  }
  ix.push(start,start+1,start+2,start,start+2,start+3);
 }
 for(let i=0;i<8;i++){
  const a=i*PI/4;
  panel(.327*Math.sin(a),.03+rng()*.16,.327*Math.cos(a),a,.628,.993+rng()*.143,-.132);
 }
 for(let i=0;i<6;i++){
  const a=TAU*i/6;
  panel(.229*Math.sin(a),.384+rng()*.175,.229*Math.cos(a),a+.07,.654,.329,.51);
 }
 panel(.006,.468,.002,.56,.852,.158,.681);
 const g=new T.BufferGeometry();
 g.setIndex(ix);g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
 const normals=g.attributes.normal;
 for(let i=0;i<normals.count;i++){
  const x=pos[3*i],y=pos[3*i+1],z=pos[3*i+2];
  const n=new T.Vector3(x*.774,.33+.61*y,z*.774).normalize();
  normals.setXYZ(i,n.x,n.y,n.z);
 }
 return g;
}
export function planting(k){
 const mat=(drape=false)=>new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.811,alphaTest:.42,alphaToCoverage:true,map:texture(512,512,(...a)=>foliage(...a,drape))});
 k.mm.shrub=mat();k.mm.trailing=mat(true);k.geos.thicket=cardCluster();
}
export function tuft(k,p,y,w,d,h,c,a=0){
 // y is the planter lip. The lower layer remains visible from afar.
 k.primitive('globe',p,y+.247*h,w*.84,h*.881,d*.83,k.blend(0x304b1e,.216),'leaf',a);
 k.primitive('thicket',p,y+.271*h,w,h*.943,d,k.blend(c,.237),'shrub',a);
}
export function garden(k,a,b,y,side=.32,options={}){
 const len=distance(a,b);if(len<=.192)return;
 const {width=.607,height=.346,bloom=true,hanging=true,shade=0x668d3f,railHere=true}=options;
 if(railHere)balustrade(k,a,b,y,1.116,{color:0x51493b});
 const A=at(a,b,0,side),B=at(a,b,1,side),r=yaw(a,b);
 k.wall(A,B,y,height,width,0xe6e0d3,'solid',false,true);
 k.wall(A,B,y+height-.012,.021,width-.094,0x514732,'solid');
 const old=k.zone;k.zone='garden';
 const count=Math.ceil(len/.51);
 for(let j=0;j<count;j++){
  const t=(j+.474)/count,center=at(A,B,t);
  const col=k.blend(j%4===1?0x678337:shade,.16),h=.358+.197*k.rand();
  const d=width+.149+.128*k.rand();
  tuft(k,center,y+height,.944,d,h,col,r+(k.rand()-.5)*.517);
  if(bloom&&k.rand()<.62){
   const tone=k.rand()<.66?0xc74159:0xef8690;
   for(let i=0;i<5;i++){
    const jt=t+(k.rand()-.5)*.33/len;
    k.primitive('globe',at(A,B,jt,(k.rand()-.5)*.357),y+height+h*.683+k.rand()*.086,.082,.086,.094,k.blend(tone,.32),'leaf',r);
   }
  }
  if(hanging&&k.rand()>.326){
   const depth=.413+k.rand()*.872;
   k.primitive('screen',at(a,b,t,side>0?-.144:.144),y+height-.374*depth,.46+k.rand()*.478,depth,1,k.blend(col,.242),'trailing',r);
  }
 }
 k.zone=old;
}
export function vines(q,a,b,w){
 const {k}=q;k.zone='garden';
 for(let x=a;x<b;x+=.47)for(const s of [-1,1]){
  const z=s*w,c=k.blend(0x68893f,.184);
  tuft(k,q.p(x,z),deck+2.834,1.177,1.092,.361,c,q.a);
  const h=.436+k.rand()*.914;
  k.primitive('screen',q.p(x,z+s*.156),deck+2.903-h*.411,.481+.483*k.rand(),h,1,c,'trailing',q.a);
 }
}
export function island(k,outline,y=deck,c=0x739943){
 const t=outline.map(a=>a.slice());
 k.zone='lounge';
 k.slab(t,y+.401,.381,0x524735,'solid',[],{edge:0xe9e4d9,cast:false,collision:false});
 edgeLoop(t,(a,b)=>{
  k.wall(a,b,y,.463,.163,0xe8e0d0,'solid',false,true);
 });
 const center=[0,0];
 t.forEach(([x,z])=>{center[0]+=x/t.length;center[1]+=z/t.length;});
 k.zone='garden';
 edgeLoop(t,(a,b)=>{
  const n=Math.ceil(distance(a,b)/.452);
  for(let j=0;j<n;j++){
   const p=at(at(a,b,(j+.5)/n),center,.18);
   tuft(k,p,y+.469,.973,.937,.584+.286*k.rand(),c,j*.43);
  }
 });
 tuft(k,center,y+.415,1.859,1.738,1.02,0x648545,.923);
}
