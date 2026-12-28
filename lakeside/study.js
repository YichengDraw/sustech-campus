import {eastStudy} from './zhirenScreen.js';
import {PI} from '../center/kit.js';
import {table,plant,volume} from '../center/furniture.js';
import {frame} from '../gym/frame.js';
import {base,level,deck,storey} from './plans.js';
import {screen,ivory,render,iron,white,clay} from './finishes.js';
const trim=0x293639;
function fins(q,x,z,length,y,h,side,j){
 const {k}=q;
 const spacing=length/Math.ceil(length/.795);
 for(let i=0;i<length/spacing-.02;i++){
  const open=((i+2*j)%5===0||(i+3*j+1)%7===0);
  if(open)continue;
  const a=x+(i+.5)*spacing;
  k.zone='sunScreen';
  screen(q,a,y+h/2,z+side*.521,spacing-.021,h-.038,k.blend(0xb39d85,.136),'louver',side,true);
  k.zone='balconies';
  q.ctr(a-spacing/2+.007,y+h*.5,z+side*.493,.028,h-.076,.057,clay,'alum');
 }
 k.zone='struct';
 q.ctr(x+length/2,y-.076,z+side*.305,length,.158,.692,white,'solid',0,true);
}
function windowWall(q,x,z,length,y,h,s,j){
 const {k}=q;
 k.zone='struct';
 const frame=0x2f3636;
 q.gate(x,z,x+length,z,y,h,{pitch:1.045,glaze:'glaze',framing:frame,shadows:false,sill:.035,split:2.096});
 fins(q,x,z,length,y,h,s,j);
}
function space(f,r,item,j,featured){
 const [x,w]=item,s=r.direction,D=r.depth,z=-s*D,q=r.f,{k}=f;
 const y=level(j),h=storey-.194;
 const outer=x<.01?-1:1;
 const left=outer===1?x:x+w,corner=outer===1?x+w:x;
 k.zone='struct';
 q.wall(left,z,left,0,y,y+h,.139,ivory,'stucco',true,true);
 const px=left+outer*1.61;
 q.wall(x,z,px-.831,z,y,y+h,.132,0xdedccd,'solid',false,true);
 q.wall(px+.831,z,x+w,z,y,y+h,.132,0xdedccd,'solid',false,true);
 q.wall(px-.831,z,px+.831,z,y+2.412,y+h,.132,ivory,'solid',false,true);
 for(const a of [px-.805,px+.805])q.ctr(a,y+1.226,z,.069,2.453,.18,trim,'alum');
 q.ctr(px,y+2.394,z,1.68,.078,.177,trim,'alum');
 const pz=z-s*.107;
 const endX=px+outer*1.58;
 const span=s>0?-.627:.627;
 q.sign(endX-span,pz,endX+span,pz,y+1.544,.294,'自习室  STUDY','#f0ede5','#304941',44);
 const a=outer>0?PI*.5:-PI*.5;
 const start=s*outer>0?0:z;
 const side=frame(k,q.p(corner,start),q.a+a);
 if(f.plan.id===1){
  eastStudy(q,x,0,w,y,h,s,j,0);eastStudy(side,0,0,D,y,h,1,j,1);
 }else {windowWall(q,x,0,w,y,h,s,j);windowWall(side,0,0,D,y,h,1,j);}
 q.ctr(corner+outer*.27,y-.076,.29*s,.687,.156,.68,white,'solid');
 q.ctr(corner,y+h/2,0,.13,h,.13,trim,'alum');
 if(j===f.plan.floors-1){
  q.ctr(x+w/2,y+h+.174,.317*s,w+1.173,.47,.79,ivory,'stucco',0,true);
  q.ctr(corner+.293*outer,y+h+.174,z*.5,.751,.472,D+.251,ivory,'stucco',0,true);
 }
 k.zone='reading';
 q.ctr(x+w/2,y+.014,z*.5,w-.096,.021,D-.196,0xdbc09f,'wood');
 for(const r0 of [.245,.63])q.ctr(x+w/2,y+h-.103,z*r0,w*.47,.085,.192,0xffefd5,'lamp');
 const label='在窗旁自习';
 const col=[0xd8d3bc,0xb8bcaa,0x929881,0x637467];
 const u=x+w*.532;
 const count=D>7?2:1;
 for(let i=0;i<count;i++){
  const v=count===1?.426:.284+i*.363;
  table(k,q.p(u,z*v),y+.026,q.a,3,{width:3.384,depth:1.137,offset:.335,lamps:false,frame:0x575c57,color:0xe6cda7,material:'wood',chairColor:col,seatSize:.947,props:featured?.6:.071,label});
  if(!i)volume(k,q.p(u+.264,z*v),y+.789,q.a+.083,0x668682);
 }
 if(j<3)k.light(q.p(u,z*.42),y+h-.218,12.8,8.2,0xffe6bd);
 const col0=outer>0?.77:-.77;
 q.ctr(corner-.97*outer,y+.474,z+.311*s,1.632,.896,.476,0xb99b74,'wood',0,false,true);
 for(const t of [-1,1])q.ctr(corner-(.967+.411*t)*outer,y+.474,z+.555*s,.799,.814,.027,0xd9bd90,'wood');
 if(featured){
  plant(k,q.p(corner-.41*outer,z+.342*s),y+.923,.71);
  q.spawn('湖畔 1 栋 · 临湖自习室',px,z+.81*s,y+.026,u,-.24*s,y+1.21);
 }
 k.zone='struct';
}
export function studies(f){
 for(const r of f.rows)for(const item of r.study)for(let j=1;j<f.plan.floors;j++){
  space(f,r,item,j,f.plan.id===1&&j===1&&r.direction>0);
 }
}
