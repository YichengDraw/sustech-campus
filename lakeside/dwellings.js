// Repeated 3.5-m bays. Alternating wet walls leave the condenser outside
// the room and away from the graded timber screen. Two bays are open mock-ups.
import {PI,seedRand,shift,distance} from '../center/kit.js';
import {frame} from '../gym/frame.js';
import {base,deck,level,storey} from './plans.js';
import {balustrade,screen,ivory,render,iron,white,clay} from './finishes.js';
import {suite} from './suite.js';
import {timberPanel} from './zhirenScreen.js';
const greenGlass=0x6c8589;
function hardware(q,x,z,b,dir,t){
 const {k}=q;
 const w=.681+.128*k.rand(),cx=x+t*1.28;
 q.ctr(cx,b+.324,z,w,.514,.297,0xe0ded4,'solid');
 screen(q,cx,b+.33,z+.151*dir,w,.506,0xffffff,'ac',dir);
 q.ctr(cx,b+.064,z,w-.04,.067,.297,0x646763,'alum');
 q.ctr(cx+t*.29,b+1.377,z-.237*dir,.028,2.38,.025,0xbebbae,'solid');
}
function privateBay(q,r,x,y,h,index,besideOffice){
 const {k}=q,s=r.direction,t=index%2?1:-1,bright=k.rand()<.27;
 const edge=-s*r.depth;
 k.zone='struct';
 const wet=x+1.152*t;
 q.ctr(wet,y+h*.5,-s*1.234,1.195,h,2.093,0xe3dece,'stucco',0,true);
 q.ctr(x-t*.575,y+h-.23,-s*.26,2.32,.472,.37,render,'solid');
 q.ctr(x-t*1.73,y+h/2,-s*1.181,.091,h,2.204,0xe4dfce,'solid');
 q.ctr(x-t*.583,y+(h-.417)*.5,-s*2.266,2.264,h-.422,.063,0x495b60,bright?'warmPane':'pane');
 k.zone='balconies';
 q.ctr(x-t*.583,y+1.244,-s*2.19,.072,2.473,.112,0x283334,'alum');
 q.ctr(x-t*.584,y+2.188,-s*2.18,2.26,.079,.134,iron,'alum');
 k.zone='bayGlass';
 let drop=k.rand(),cw=drop<.14?.12:drop<.35?.66:drop<.56?1.247:2.15;
 const tone=[0xf7f6e7,0xecebdc,0xeee9de,0xf4f3ea,0xdadbcf,0xd7d5cf,0xdbe4e1,0xf6eee2][Math.floor(k.rand()*8)];
 if(drop>.088){
  const cx=x-t*.579+(k.rand()<.55?1:-1)*(2.15-cw)*.48;
  const ht=(h-.641)-k.rand()*.106;
  screen(q,cx,y+ht/2+.145,-s*(.456+k.rand()*.163),cw,ht,tone,bright?'litShade':'cloth',s,false,'curtain');
 }
 if(drop<.355){
  k.zone='balconies';
  const level=y+2.314;
  q.ctr(x-t*.51,level,-s*.915,2.29,.019,.024,0x5b6567,'alum');
  for(let i=0;i<3;i++){
   const a=x-t*(.136+i*.436),b=level-.148;
   q.beam(a,b+.15,-s*.915,a-.211,b,-s*.915,.009,0x4d5d5c,'alum');
   q.beam(a,b+.15,-s*.915,a+.211,b,-s*.915,.009,0x4d5d5c,'alum');
   const color=[0xefefdc,0x868e9c,0x613e47,0x383f4b,0x687a86][Math.floor(k.rand()*5)];
   q.ctr(a,b-.264,-s*.918,.38,.577,.068,color,'cloth',.38);
   q.ctr(a,b-.067,-s*.92,.476,.195,.117,color,'cloth',.38);
  }
 }
 k.zone='bayGlass';
 q.ctr(x-t*.578,y+1.037,.056*s,2.319,.045,.047,iron,'alum');
 screen(q,x-t*.581,y+.542,.047*s,2.303,.989,0x333c3c,'ironwork',s);
 k.zone='sunScreen';
 const mid=x-t*.572,xx=mid+(.49*k.rand()-.245)*t;
 const c=k.blend(0xe8c3ac,.107);
 if(besideOffice){
  // The bays above the coffee bar have the same perforated shutter
  // family as the reading room. Keep the original condenser positions.
  const rand=seedRand(25111+Math.round(100*y)+index);
  timberPanel(q,xx,.461*s,y,.784,h,(index+Math.round(y*2))%3!==0,s,rand);
 }else{
  screen(q,xx+y*.0001,y+h*.499,.461*s,.784,h-.041,c,'louver',s,true);
  k.zone='balconies';
  for(const side of [-1,1])q.ctr(xx+side*.389,y+h/2,.441*s,.028,h-.037,.065,clay,'solid');
  q.ctr(xx,y+h*.485,.472*s,.779,.023,.045,0x875138,'solid');
 }
 k.zone='balconies';
 if(k.rand()<.844)hardware(q,x,.238*s,y,s,t);
 // Dark reveals, lever handle and a narrow high light on the gallery side.
 k.zone='atrium';
 const doorX=x-t*.899;
 q.ctr(doorX,y+1.127,edge-.042*s,1.058,2.254,.08,0x674f43,'solid');
 q.ctr(doorX,y+1.094,edge-.089*s,.958,2.188,.026,0xa47c59,'wood');
 q.ctr(doorX+.326*t,y+1.054,edge-.141*s,.167,.043,.063,0x859092,'steel');
 q.ctr(x+t*.718,y+1.988,edge-.045*s,.824,.348,.072,0x445055,'alum');
 q.ctr(x+t*.718,y+1.988,edge-.091*s,.743,.277,.025,greenGlass,'pane');
 q.ctr(doorX-.683*t,y+1.565,edge-.035*s,.231,.126,.042,0x2e5449,'solid');
 q.ctr(x,y+.041,edge-.016*s,3.493,.079,.03,0x6f746a,'solid');
}
function flats(f,r,ri){
 const {k,plan:p}=f,q=r.f,s=r.direction,D=r.depth;
 const bottom=deck+r.raise,top=f.top+r.raise;
 const suites=p.suites.filter(a=>a.row===ri);
 for(const [x,n]of r.rooms){
  const length=n*3.5;
  k.zone='struct';
  for(const i of [x,x+length])q.ctr(i,(top+bottom)/2,-s*(D*.5),.131,top-bottom,D+.048,ivory,'stucco',0,true,true);
  for(let j=1;j<p.floors;j++){
   const y=level(j)+r.raise,h=storey-.188;
   const room=suites.find(a=>a.floor===j&&a.start>=x&&a.start<x+length);
   k.zone='struct';
   q.ctr(x+length/2,y-.083,s*.283,length+.135,.166,.677,0xf1ebdb,'solid',0,true);
   const solid=(a,b)=>{
    if(b<=a)return;
    q.block(a,-s*D,b,-s*2.286,y,y+h,0xdad8c9,'stucco',true,true);
   };
   if(room){solid(x,room.start);solid(room.start+3.5,x+length);}
   else solid(x,x+length);
   for(let i=0;i<n;i++){
    const u=x+i*3.5;
    if(room&&Math.abs(room.start-u)<.07){
     suite(q,r,u,y,j,room,p.id);continue;
    }
    privateBay(q,r,u+1.75,y,h,i,p.id===1&&ri===0&&u>=35);
   }
  }
  k.zone='struct';
  q.ctr(x+length/2,top-.019,.281*s,length+.174,.527,.695,ivory,'stucco',0,true);
 }
 for(const [start,width] of r.rest){
  if(width<1.25)continue;
  const end=start+width,outer=-s*(D<7?1.39:2.423);
  for(let j=1;j<p.floors;j++){
   const y=level(j)+r.raise;

   balustrade(k,q.p(start,outer),q.p(end,outer),y);
   q.ctr(start+width/2,y+storey-.359,outer,width,.287,.192,render,'solid');
  }
 }
}
export function dormFloors(f){
 f.rows.forEach((r,ri)=>flats(f,r,ri));
}
