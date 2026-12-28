// April 2022, east end, view 568. Nine panels follow the edge of the
// reading room. Slot heights and the two projecting lights can be read
// on the first three levels. The upper and return elevations extrapolate.
import * as T from 'three';
import {seedRand} from '../center/kit.js';
import {texture} from '../gym/frame.js';
import {white} from './finishes.js';
const fronts=[
 '', 'ls-l-l-ls','s-l--ls-l','l-l--sl-s','sl-s---ll','s-l-ls-sl'
];
const returns=[
 '', 'sl-lsl-ll-s-', 'l-s-sl--l-ls', 's-l-sl-l-l-l', 'll-s-s-sl--l', 'ls-l--lss-ll'
];
const northWalls=['','l-ls-l-ls','s-ll--s-l','ls--ll-s-','sll--ll-s','-l-lls-s-'];
const encode=(p,ch)=>Array.from(p).reduce((v,t,i)=>v+Number(ch.includes(t))*(1<<i),0);
export const cutMasks=new Int32Array([fronts,returns,northWalls].flatMap(row=>row.slice(1).flatMap(p=>[encode(p,'ls'),encode(p,'l')])));
// The shallow folds continue where the slots stop. Resolve the sub-centimetre
// detail in a mipmapped texture. The perforations and flanges remain geometry.
export function foldedFinish(){
 return texture(384,768,(c,w,h)=>{
  const rand=seedRand(68141),raw=c.createImageData(w,h);
  const tone=Array.from({length:w},()=>rand()*8.75-4.375);
  for(let x=0;x<w;x++){
   const phase=.5+(x/w-.5)/(1-.087/.668)*7;
   const q=phase-Math.floor(phase)-.5,edge=Math.min(x,w-1-x);
   const lip=Math.abs(phase-.5)<3.29;
   const fold=lip? -55*Math.exp(-q*q*2222)+12*Math.exp(-720*(q-.042)**2):0;
   for(let y=0;y<h;y++){
    const i=4*(w*y+x),v=rand()*5.3+244+tone[x]+fold+
      1.71*Math.sin(x*2.591+y*.016)+2.43*Math.cos(x*.267-y*.007)
      -13*Math.exp(-edge*.54)-6*Math.exp(-Math.min(y,h-y)*.062);
    raw.data[i]=v-6;raw.data[i+1]=v;raw.data[i+2]=v+1.7;raw.data[i+3]=255;
   }
  }
  c.putImageData(raw,0,0);
 },true,5);
}
export function timberPanel(q,u,v,y,pitch,h,tall,side,random) {
 // Seven rectangular perforations in a folded bronze sheet.
 const top=y+h-.027, low=y+.017;
 const head=tall?y+2.473:y+1.461,foot=tall?y+.957:y+1.034;
 const width=pitch-.018;
 const dark=0x51332a, gap=.0378,span=(width-.087)/7;
 const c=new T.Color(random()>.73?0x947057:0x846047).multiplyScalar(.816+random()*.261);
 const at=(x,b,t,w,col=c,off=0,depth=.037,material='slotOak')=>{
  q.ctr(x,(b+t)/2,v+off*side,w,t-b,depth,col,material,0,true);
 };
 // The solid parts have hairline folds touching the cut-outs. No alpha cards.
 for(const [b,t]of [[low,foot],[head,top]]){
  at(u,b,t,width,c,0,.037,'folded');
 }
 for(let i=0;i<8;i++){
  const left=i===0?-width/2:(i-4)*span+gap/2;
  const right=i===7?width/2:(i-3)*span-gap/2;
  at(u+(left+right)/2,foot,head,right-left);
 }
 for(const s of [-1,1])at(u+s*(width/2-.008),low,top,.016,dark,-.026,.087);
 q.ctr(u,low+.013,v-side*.038,width,.034,.051,dark,'alum');
 q.ctr(u,top-.013,v-side*.038,width,.027,.051,dark,'alum');
}
function vent(q,u,z,w,b,t,dir){
 const low=z+dir*.286,hi=z+dir*.054,dk=0x1e2729;
 const panel=(x,y)=>q.pt(u+x*w,y? t:b, y?hi:low);
 q.k.face([panel(-.5,0),panel(.5,0),panel(.5,1),panel(-.5,1)],0x7796a2,'studyGlass',[[0,0],[w*.33,0],[w*.33,.24],[0,.24]]);
 for(const side of [-1,1]){
  const x=u+side*(w/2-.024);
  q.beam(x,b,low,x,t,hi,.031,dk,'alum');
  q.beam(x,b+.029,low-dir*.026,x,b+.205,z,.009,0x929290,'steel');
 }
 q.ctr(u,b,low,w,.069,.061,dk,'alum',0,true);
 q.ctr(u,t,hi,w,.048,.062,dk,'alum',0,true);
 q.ctr(u,b+.037,low-dir*.045,.098,.018,.091,0x65635f,'steel');
}
export function eastStudy(q,x,z,L,y,h,s,j,part){
 const {k}=q;
 const ret=part===1,pattern=(ret?returns:s<0?northWalls:fronts)[j];
 const pitch=L/pattern.length;
 const frameColor=0x283032,iron=0x242b2a;
 k.zone='struct';
 k.barrier(q.p(x,z),q.p(x+L,z),y,h,.139);
 for(let i=0;i<=pattern.length;i++){
  const xp=x+i*pitch;
  q.ctr(xp,y+h/2,z,.055,h,.127,frameColor,'alum');
  if(i===pattern.length)break;
  const center=xp+pitch/2;
  const awning=!ret&&s>0&&j===2&&(i===3||i===4);
  const lower=y+.925,upper=y+1.874;
  const pane=(a,b)=>k.panel(q.p(xp,z),q.p(xp+pitch,z),a,a,b,b,0x789399,'studyGlass');
  if(awning){
   pane(y+.023,lower);pane(upper,y+h-.042);
   vent(q,center,z,pitch-.063,lower+.037,upper-.008,s);
  }else pane(y+.023,y+h-.042);
  for(const v of [lower,upper])q.ctr(center,v,z,pitch,.033,.082,frameColor,'alum');
  if(pattern[i]==='-'&&(i%2===0||i===1||i===3)&&!awning){
   k.zone='balconies';
   const n=Math.round(pitch/.115);
   for(let r=0;r<n;r++)q.ctr(xp+pitch*(r+.5)/n,y+1.32,z+s*.081,.015,2.566,.018,iron,'alum');
   for(const b of [.056,2.594])q.ctr(center,y+b,z+s*.081,pitch,.027,.021,iron,'alum');
   k.zone='struct';
  }
 }
 for(const v of [y+.025,y+h-.037])q.ctr(x+L/2,v,z,L,.064,.167,frameColor,'alum');
 k.zone='sunScreen';
 const random=seedRand(8173+part*197+j*453+(s<0?971:0));
 for(let i=0;i<pattern.length;i++){
  const ch=pattern[i];
  if(ch!=='-')timberPanel(q,x+(i+.5)*pitch,z+s*.523,y,pitch,h,ch==='l',s,random);
 }
 for(const v of [y+.021,y+h-.023])q.ctr(x+L/2,v,z+s*.524,L,.036,.111,iron,'alum');
 k.zone='struct';
 q.ctr(x+L/2,y-.076,z+s*.305,L,.158,.692,white,'solid',0,true);
 q.ctr(x+L/2,y-.156,z+s*.568,L,.009,.031,0x94998b,'solid');
 // Keep all surrounding furniture and planting on the original random stream.
 for(let i=0;i<Math.max(1,Math.round(L/1.045));i++)k.rand();
 for(let i=0;i<Math.ceil(L/.795);i++)if((i+2*j)%5!==0&&(i+3*j+1)%7!==0)k.rand();
}
