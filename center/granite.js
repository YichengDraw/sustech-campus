import * as T from 'three';
import {at,distance,yaw,p3,seedRand,mix} from './kit.js';
// Grey granite pavers, measured against the curtain wall spindle spacing.
// Tone, grit and the small bevel are generated once at site load.
export function granite(k){
 let map=null;
 if(typeof document!=='undefined'){
  const el=document.createElement('canvas'),n=768;el.width=n;el.height=n;
  const c=el.getContext('2d'),img=c.createImageData(n,n),b=img.data,rand=seedRand(7133);
  const row=Array.from({length:16},()=>rand()*9-4.5);
  const tiles=Array.from({length:128},()=>rand()*16-8);
  const specks=Array.from({length:128*128},()=>rand()*7-3.5);
  for(let j=0;j<n;j++){
   const r=Math.floor(j/48),dz=j%48;
   const shift=r%3*32;
   for(let i=0;i<n;i++){
    const bin=((i+shift)%n)/96,dx=(i+shift)%96;
    const j0=(r*8+(bin|0)),micro=rand();
    const shade=(dx===0||dz===0)?.774:(dx===1||dz===1)?1.086:(dx===95||dz===47)?.934:1;
    const fine=specks[(j>>3)*96+(i>>3)];
    const grain=micro<.07?-39*rand():micro>.89?23*rand():micro*28-14;
    const tone=((224+tiles[j0]+row[r]+fine)*shade+grain);
    const n0=4*(j*n+i);b[n0]=tone;b[n0+1]=tone*1.007;b[n0+2]=tone*1.013;b[n0+3]=255;
   }
  }
  c.putImageData(img,0,0);
  map=new T.CanvasTexture(el);map.anisotropy=6;
  map.wrapS=map.wrapT=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace;
 }
 k.mm.granite=new T.MeshStandardMaterial({map,roughness:.736,metalness:.064,side:T.DoubleSide});
}
export function paving(k){
 const y=.042;
 function field(x,z,w,h,color){
  const pts=[[x,z],[x+w,z],[x+w,z+h],[x,z+h]];
  k.face(pts.map(p=>p3(p,y)),color,'granite',pts.map(([u,v])=>[u*.159,v*.159]));
 }
 // The forecourt runs continuously under the bottom riser.
 field(-163.372,10.509,13.963,7.04,0xd0d1cd);
 // Inlaid bands mark the route across the east colonnade to the dining hall.
 for(let i=0;i<21;i++){
  const x=-169.785+i*.957;
  field(x,17.549,.9574,20.939,i%3===1?0xb3b9bc:i%3===2?0xced3d1:0x969c9e);
 }
 for(const x of [-168.557,-164.873,-161.19,-157.505,-153.821]){
  const p=[x,37.918];k.box(p,y+.003,.23,.012,.419,0x575756,'alum');
  for(let i=0;i<10;i++)k.box([x,37.743+i*.039],y+.012,.221,.01,.012,0x2a3234,'steel');
 }
}
export function treadLines(k,start,end,width,count,base,level){
 const span=distance(start,end),run=span/count,rot=yaw(start,end);
 const num=Math.ceil(width/1.28);
 for(let i=0;i<count;i++){
  const H=mix(base,level,(i+1)/count),q=(i+.5)/count;
  k.box(at(start,end,q-.29/count),H+.002,.013,.004,width-.026,0x72777b,'alum',rot);
  k.box(at(start,end,q-.19/count),H+.002,.009,.004,width-.026,0x777e80,'alum',rot);
  for(let j=1;j<num;j++)k.box(at(start,end,q,width*(j/num-.5)),H+.0014,run-.006,.0033,.006,0x747779,'alum',rot);
 }
}
