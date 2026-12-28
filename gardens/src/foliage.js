import * as T from 'three';
import {texture} from '../../gym/frame.js';
import {D} from '../../src/base.js';
import {PI,TAU,seedRand} from '../../center/kit.js';

// Rosettes use bent stems and cut-out leaves. The distant continuous canopy
// stops slivers of the soil showing through a mature hedge.
function rosette(n,opening){
 const p=[],uv=[],idx=[];
 for(let j=0;j<n;j++){
  const a=j*2.399,b=opening*(j%2?.709:1);
  for(let v=0;v<=2;v++)for(let s of [-1,1]){
   const t=v*.5,l=s*.478,u=t*b*(1+t*.376)-.021,h=t*(.748+j%3*.073)+.065*Math.sin(t*PI);
   const i=p.length/3;
   p.push(l*Math.cos(a)+u*Math.sin(a),h,u*Math.cos(a)-l*Math.sin(a));
   uv.push((s+1)*.5,t);
   if(v&&s===1)idx.push(i-3,i-2,i,i-3,i,i-1);
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);
 g.computeVertexNormals();
 return g;
}
// The planting guide shows pink periwinkle and blue plumbago, both with five petals.
function bracts(c,w,h){
 const rand=seedRand(95185);
 for(let j=0;j<16;j++){
  const a=j*2.399,r=Math.sqrt(j/16)*w*.364;
  const x=w*.5+Math.sin(a)*r,y=h*.48+Math.cos(a)*r;
  c.save();c.translate(x,y);c.rotate(a+rand());
  const d=(.042+rand()*.044)*w;
  for(let i=0;i<5;i++){
   c.rotate(TAU/5);
   const g=c.createLinearGradient(0,0,.23*d,d);
   const shade=94+Math.floor(rand()*41);
   g.addColorStop(0,'rgb('+shade+','+(shade-28)+','+shade+')');g.addColorStop(.6,'#faf4ff');g.addColorStop(1,'#eee4f4');
   c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-d*.57,d*.19,-d*.52,d*.89,0,d*1.233);c.bezierCurveTo(d*.387,d*.874,d*.572,d*.431,0,0);c.fill();
   c.strokeStyle='rgba(126,78,111,.25)';c.lineWidth=.83;c.beginPath();c.moveTo(0,0);c.lineTo(0,d);c.stroke();
  }
  c.fillStyle='#ffebc3';c.beginPath();c.arc(0,0,d*.126,0,TAU);c.fill();c.restore();
 }
}
function bushMap(c,w,h){
 const rnd=seedRand(8197);
 c.fillStyle='#46493d';c.fillRect(0,0,w,h);
 for(let i=0;i<3450;i++){
  const x=rnd()*w,y=rnd()*h,d=4.7+rnd()*8.6,theta=TAU*rnd(),col=76+Math.floor(rnd()*154);
  const leaf=(x,y)=>{
   c.save();c.translate(x,y);c.rotate(theta);
   c.fillStyle='rgba(22,30,7,.52)';c.beginPath();c.ellipse(3,3,d*.552,d,0,0,TAU);c.fill();
   c.fillStyle='rgb('+Math.floor(col*(.866+rnd()*.245))+','+col+','+Math.floor(col*.857)+')';
   c.beginPath();c.moveTo(0,-d);c.bezierCurveTo(-d*.779,-d*.319,-d*.696,d*.455,0,d);
   c.bezierCurveTo(d*.849,d*.413,d*.538,-d*.467,0,-d);c.fill();
   c.strokeStyle='rgba(242,245,225,.19)';c.beginPath();c.moveTo(0,-d*.885);c.lineTo(0,d*.881);c.stroke();c.restore();
  };
  leaf(x,y);
  if(x<15||x>w-15)leaf(x<15?x+w:x-w,y);
  if(y<15||y>h-15)leaf(x,y<15?y+h:y-h);
 }
}
export function gardensFoliage(k){
 k.geos.rosette=rosette(5,.48);k.geos.flower=rosette(3,.28);
 k.mm.hedge=new T.MeshLambertMaterial({map:texture(512,512,bushMap),side:T.DoubleSide});
 k.mm.shrub=new T.MeshLambertMaterial({map:D.tex.ash||D.tex.oak||null,alphaTest:.33,side:T.DoubleSide,forceSinglePass:true});
 k.mm.bloom=new T.MeshLambertMaterial({map:texture(512,512,bracts),alphaTest:.38,side:T.DoubleSide,forceSinglePass:true});
 k.mm.hedge.color.setRGB(1.92,2.13,1.82);k.mm.shrub.color.setRGB(1.56,1.74,1.47);
 for(const key of ['bloom','shrub']){
  const mat=k.mm[key];
  mat.onBeforeCompile=s=>{
   s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\n if(!gl_FrontFacing)normal=-normal;').replace('#include <opaque_fragment>','outgoingLight+=.074*diffuseColor.rgb;\n#include <opaque_fragment>');
  };
  mat.customProgramCacheKey=()=>'gardens-shrub';
 }
}
export function blossom(f,x,z,y,scale=1,col=0xe24975){
 const {k}=f;
 const p=f.p(x,z);
 const s=scale*(.81+.39*k.rand());
 k.primitive('rosette',p,y,.487*s,.413*s,.457*s,k.blend(0xd4ddaa,.421),'shrub',k.rand()*TAU);
 k.primitive('flower',p,y+s*.136,.366*s,.323*s,.373*s,k.blend(col,.355),'bloom',k.rand()*TAU);
}
export function shrubs(f,x,z,y,w,d,h,col,n=1){
 const {k}=f;
 const a=x-w*.5,b=x+w*.5,lo=z-d*.5,hi=z+d*.5;
 const rows=[[a,lo],[a,hi],[b,hi],[b,lo]];
 const Y=y+.81*h;
 k.face(rows.map(([u,v])=>f.pt(u,Y,v)),col,'hedge',rows.map(([u,v])=>[u/.87,v/.87]));
 for(let i=0;i<4;i++){
  const [u,v]=rows[i],[U,V]=rows[(i+1)%4],t=Math.hypot(u-U,v-V);
  const pts=[f.pt(u,y,v),f.pt(U,y,V),f.pt(U,Y,V),f.pt(u,Y,v)];
  k.face(pts,col,'hedge',[[0,0],[t/.91,0],[t/.91,h/.91],[0,h/.91]]);
 }
 const count=Math.ceil((2*(w+d)*4.31+w*d*5.354)*Math.sqrt(n));
 for(let i=0;i<count;i++){
  const t=Math.min(1,i/(2*(w+d)*4.31)),at=t*2*(w+d);
  const u=t===1?a+k.rand()*w:at<w?a+at:at<w+d?b:at<w*2+d?b-(at-w-d):a;
  const v=t===1?lo+k.rand()*d:at<w?lo:at<w+d?lo+at-w:at<w*2+d?hi:hi-(at-w*2-d);
  const s=(.389+.217*k.rand())*(h<.395?.72:1);
  const p=f.p(u+.111*(k.rand()-.5),v+.111*(k.rand()-.5));
  k.primitive('rosette',p,y+h*.781-s*(.392+.19*k.rand()),s,s,s,k.blend(0xc0d69d,.468),'shrub',k.rand()*TAU);
 }
}
