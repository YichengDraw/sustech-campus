import {banyan} from './banyan.js';
import {sprig} from './foliage.js';
import {treadLines} from './granite.js';
// East entrance geometry reconstructed from the built project. The three flights
// run along the slant of the inner courtyard, rising towards the north-west.
import * as T from 'three';
import {PI,at,p3,shift,distance,mix} from './kit.js';
import {column,rail,steps,recLight} from './parts.js';
const F=.035,angle=.4349,L=14.445;
const u0=[-183.27,10.737];
const c=Math.cos(angle),s=Math.sin(angle);
const W=(u0[1]+1.125)/c;
export const eastP=(t,u)=>[u0[0]+t*c+u*s,u0[1]+t*s-u*c];
export const eastLip=[eastP(0,0),eastP(0,W)];
export const eastGallery=[
 eastP(0,W),eastP(0,0),eastP(-43.4,0),eastP(-43.4,5.29),
 [-219.424,-14.87],[-197.383,-3.51],[-191.2,-1.41],[-188.778,-2.237],[-185.37,-2.384]
];
const P=eastP;
const profile=[[0,5],[2.31,4.02],[3.73,4.02],[6.02,3.025],[9.602,3.025],[L,F]];
const separators=[[.643,1.21],[5.162,1.346],[9.656,1.421]];
const side=0xe1e2df;
function stringers(k,a,b,y,h){
 const span=b-a,dy=y-h;
 const axes=new T.Matrix4().makeRotationY(-angle).multiply(new T.Matrix4().makeRotationZ(-Math.atan2(dy,span)));
 const turn=new T.Quaternion().setFromRotationMatrix(axes);
 function trim(u,width,height,offset,color=side,mat='solid'){
  k.box(P((a+b)/2,u),(y+h)/2+offset,Math.hypot(span,dy)+.086,height,width,color,mat,turn,true);
 }
 for(const [u,w]of separators){
  for(const sign of [-1,1])trim(u+w*.5*sign,.14,.729,-.174);
  trim(u,w-.019,.293,.026,0x47442f,'leaf');
  let n=Math.ceil(span/.71);
  for(let i=0;i<n;i++){
   const q=(i+.5)/n,base=mix(y,h,q);
   k.solidBox(P(mix(a,b,q),u),base-.05,span/n+.008,.483+dy/n,w+.094,-angle);
  }
  for(let i=0;i<span*w*25;i++){
   const q=k.rand(),p=P(mix(a,b,q),u+(k.rand()-.5)*(w-.35)),r=.171+k.rand()*.19;
   const cl=dy>.1?i%2?0x43472e:0x4e5d2c:i%3?0x3c5e27:0x747f41;
   k.primitive('globe',p,mix(y,h,q)+.206,r,.142,r*.844,k.blend(cl,.31),'leaf',k.rand()*PI);
   if(i%4===0)sprig(k,p,mix(y,h,q)+.253,.155+k.rand()*.098,k.rand()*PI,dy<.1&&i%8===0);
  }
 }
 trim(.017,.19,.788,-.145);
 trim(W-.06,.177,.586,-.12);
 rail(k,P(b,.075),P(a,.075),h+.204,{dy});
 if(b<10)rail(k,P(b,W-.066),P(a,W-.066),h+.115,{dy});
 else{
  // The final run meets the granite return wall. A joint in the coping marks the seam.
  for(let i=0;i<6;i++){
   const q=(i+.5)/6;
   k.solidBox(P(mix(a,b,q),W-.037),mix(y,h,q)+.1,span/6+.01,.341+dy/6,.173,-angle);
  }
 }
 // Slab underside follows the pitch, independent of the visible stone nosings.
 trim(W/2,W-.135,.117,-.405,0xc8cac6,'alum');
}
function mainStair(k){
 for(let i=1;i<profile.length;i++){
  const [a,y]=profile[i-1],[b,h]=profile[i];
  if(y-h>.01){
   const count=i===5?17:6;
   steps(k,P(b,W/2),P(a,W/2),W-.039,h,y-h,{count,edge:false,stone:0xabaead,stairsMat:'stone',depth:.294});
   treadLines(k,P(b,W/2),P(a,W/2),W-.064,count,h,y);
  }else k.slab([P(a,0),P(b,0),P(b,W),P(a,W)],h,.41,0xbfc5c5,'granite');
  stringers(k,a,b,y,h);
 }
 // Two colonnade axes transmit the canopy load through planters, not traffic.
 for(const t of [0,9.605])for(const u of [.397,5.17,9.68]){
  column(k,P(t,u),F,u<6?9.62:t<1?4.73:3.01,u<1?.352:.323);
 }
 for(let i=1;i<=5;i++){
  const t=-8.62*i,p=P(t,.384);
  column(k,p,F,9.62,.321);
  recLight(k,P(t+4.31,1.493),9.568,.348,.229,-angle);
 }
 for(let i=1;i<=4;i++)column(k,P(-8.62*i,5.137),F,4.71,.313);
 // The permanent downlights over the west flight all sit within the
 // sheet-metal return. The eastern flights open to the sky.
 for(const t of [2.996,7.76,12.527])recLight(k,P(t,2.81),9.592,.296,.201,-angle); // riser wash
 // Closed service undercroft leaves a planted strip by each flight.
 const wall=[[4.98,3.53],[6.02,3.025],[9.602,3.025],[L,F]];
 for(let i=1;i<wall.length;i++){
  const [a,y]=wall[i-1],[b,h]=wall[i],u=3.73;
  const t=h<.4?b-.71:b;
  const A=P(a,u),B=P(t,u);
  k.panel(A,B,F,F,y-.28,Math.max(.076,h-.22),0xe1e1dd,'solid',true);
  k.panel(B,A,F,F,Math.max(.076,h-.22),y-.28,0xc9cac7,'solid',true);
  k.barrier(A,B,F,Math.max(.32,y-.267),.153);
 }
 const A=P(wall[0][0],3.73),B=P(wall[0][0],W);
 k.wall(B,A,F,3.22,.141,0xe4e4e1,'solid',true,true);
 const rack=P(7.356,3.208);
 for(let i=-2;i<=2;i++){
  const q=shift(rack,-angle,i*.693,.28);
  k.rod(p3(q,F+.071),p3(q,F+.618),.026,0x516068);
  k.rod(p3(q,F+.618),p3(shift(q,-angle,0,.72),F+.618),.026,0x516068);
  k.rod(p3(shift(q,-angle,0,.72),F+.618),p3(shift(q,-angle,0,.72),F+.071),.026,0x516068);
 }
 k.solidBox(shift(rack,-angle,0,.59),F+.32,2.93,.64,.82,-angle);
}
function quay(k){
 const deck=1.948,front=4.02,back=-61.88,x0=-163.38,x1=-150.875,centre=(x0+x1)/2;
 const bed=[[x0,front],[x0,back],[x1,back],[x1,-18.02],[-149.414,front]];
 k.slab(bed,deck,2.758,0xe1e1df,'granite',[],{edge:0xbcc2bc,uv:.169,side:'granite'});
 for(const [start,end,width,n] of [
   [[(x0-149.414)/2,10.543],[(x0-149.414)/2,front-.023],-149.414-x0,13],
   [[centre,-68.39],[centre,back+.018],x1-x0,13]
 ]){
  steps(k,start,end,width,F,deck-F,{count:n,edge:false,stone:0xbfc3c0,stairsMat:'stone',depth:.48});
  treadLines(k,start,end,width,n,F,deck);
  for(const side of [-1,1]){
   const x=start[0]+side*(width*.5-.037);
   const a=[x,start[1]],b=[x,end[1]];
   for(let i=0;i<n;i++){
    const t=(i+.5)/n;
    k.box(at(a,b,t),(F-.68+mix(F,deck,(i+1)/n))*.5,.106,mix(F,deck,(i+1)/n)+.68-F,distance(a,b)/n+.023,0xb7bcb8,'stone',0,false,true);
   }
  }
 }
 // A barrier at the western edge protects the library service lane below.
 // The east edge is open at the bridge aprons. Keep the guard only
 // on the west, where the service path continues below the landing.
 rail(k,[x0,front-3.55],[x0,back],deck,{height:1.076,color:0x878f8e});
 // The raised pavement abuts the third flight along its north edge.
 const a=P(9.48,W),b=P(L,W);
 const foot=[[...b],[x0,front],[x0,.47],a];
 rail(k,a,[x0,.47],deck,{height:1.05});
 k.slab(foot,deck,deck+.48,0xecdfc4,'granite',[],{side:'granite',edge:0xc6c3bc});
 for(let i=0;i<3;i++){
  let u=i/3,v=(i+1)/3;
  k.wall(at(a,b,u,.008),at(a,b,v,.008),.055,deck-.055,.142,0xb3b9b8,'granite',false,true);
 }
 // Long paving insets and small bolted lamps line the water side.
 for(let i=0;i<19;i++){
  let z=-58+i*3.25;
  for(const side of [0,1])k.box([x0+1.04+side*.74,z],deck+.002,.038,.005,3.24,0x979f9d,'granite');
  if(i%2||i===18)continue;
  if(i>=8)z+=2.231;
  const x=-152.21+(z>-18?(z+18)*.058:0),p=[x,z];
  k.cyl(p,deck+.284,.095,.576,0x4b5254,'steel',false,true);
  k.cyl(p,deck+.6,.103,.097,0xd9c8a6,'lamp');
  k.cyl(p,deck+.687,.125,.062,0x474e51,'alum');
  k.light(p,deck+.72,2.7,4.5,0xffe0b8);
 }
 // Low flower troughs in the immediate corner, as in the east-facing view.
 for(const x of [-160.56,-155.774]){
  const p=[x,-2.857];
  k.box(p,deck+.258,2.24,.515,1.16,0xb2aea2,'stone',0,true,true);
  k.box(p,deck+.528,2.03,.044,.966,0x4c4e35,'leaf');
  for(let i=0;i<62;i++){
   const q=shift(p,0,(k.rand()-.5)*1.95,(k.rand()-.5)*.844);
   k.primitive('smooth',q,deck+.602,.236,.183,.265,k.blend(i%2?0x56752d:0x849e42,.3),'leaf');
   if(i%3===1)k.primitive('globe',q,deck+.694,.121,.106,.12,i%2?0xbf4731:0xd0b242,'leaf');
  }
 }

}
export function eastApproach(k){mainStair(k);quay(k);banyan(k);}
