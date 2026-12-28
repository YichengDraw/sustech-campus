// The public restaurant sits on a curved, glazed corner. Metal staircases
// are registered to the actual colonnade in the 2022 campus photographs.
import * as T from 'three';
import {PI,at,shift,yaw,distance,p3,seedRand} from './kit.js';
import {datum,lower} from './plan.js';
import {steps,rail,curtain,doorPair,column} from './parts.js';
import {treadLines} from './granite.js';
import {staticCycle} from '../lakeside/parking.js';
import {frame} from '../gym/frame.js';
const floor=.035,ink=0x485058,grey=0x858f92;
function outward(a,b){
 const L=distance(a,b);return (t,d=0)=>at(a,b,t/L,-d);
}
const Q=outward(lower.south[4],lower.south[5]),E=outward(lower.south[3],lower.south[4]);
export const curve=Array.from({length:17},(_,i)=>{
 const t=i/16,s=1-t;
 const p=(a,b,c,d)=>a*s*s*s+3*b*s*s*t+3*c*s*t*t+d*t*t*t;
 return [p(-213.22,-219.041,-226.86,-232.62),p(61.72,64.88,66.936,63.59)];
});
export const restaurant=[...lower.south.slice(0,5),...curve,...lower.south.slice(8)];
function trimArc(k,y){
 const upper=y>2,h=upper?4.67:4.64;
 for(let i=1;i<curve.length;i++){
  const a=curve[i-1],b=curve[i],f=y+h;
  k.panel(a,b,y+.044,y+.044,f-.112,f-.112,0x879da3,'centrePane');
  k.box(a,y+h/2,.071,h,.143,0x394545,'alum',yaw(a,b));
  k.wall(a,b,y+.017,.078,.163,0x979d93,'alum');
  k.wall(a,b,y+2.735,.068,.11,0x475154,'alum');
  if(!upper)k.wall(a,b,4.611,.734,.336,0xa8adae,'alum',true);
  if(upper&&i%4===1||!upper&&i===14){
   for(let j=0;j<5;j++)k.box(at(a,b,(j+1)/6,-.154),y+h/2,.087,h,.172,0xa05135,'clay',yaw(a,b),true);
  }
 }
 let collision=curve[0];
 for(let i=2;i<curve.length;i+=2){k.barrier(collision,curve[i],y,h,.167);collision=curve[i];}
}
function doorLogo(k){
 // The 2022 entry photo has a teal and vermilion angular S at left. 
 const x=4.416,d=.214,y=8.314,S=.583;
 const pt=([u,v])=>p3(E(x-S*u,d),y+S*v);
 const shape=(profile,color)=>{
  const vertices=profile.map(p=>new T.Vector2(...p));
  for(const tri of T.ShapeUtils.triangulateShape(vertices,[])){
   const pts=tri.map(i=>pt(profile[i]));k.face(pts,color,'alum');k.face(pts.reverse(),color,'alum');
  }
 };
 shape([[-.462,-.211],[-.297,.492],[.451,.623],[.372,.309],[-.043,.209],[-.092,.042]],0x129097);
 shape([[.432,.278],[.268,-.449],[-.421,-.532],[-.344,-.211],[.058,-.152],[.117,.011]],0xd94230);
 k.sign(E(3.928,.209),E(.972,.209),8.447,.482,'学 生 事 务 中 心','#23252a');
 k.sign(E(3.957,.211),E(.957,.211),8.104,.187,'STUDENT SERVICES CENTER','#26252a');
}
function studentEntry(k){
 const start=.24,end=5.093,pairs=3,width=1.614,top=7.783;
 const clay=0x9c4e32,drum=0x667579;
 k.panel(E(start),E(end),8.915,8.915,9.604,9.604,0x8badba,'centrePane');
 k.wall(E(start),E(end),top,1.132,.284,clay,'clay',true,true);
 k.barrier(E(start),E(end),top,9.6-top,.153);
 for(let j=0;j<=pairs;j++)k.box(E(start+j*width),8.209,.093,2.785,.164,clay,'clay',yaw(E(0),E(1)));
 for(let j=0;j<pairs;j++){
  const a=E(start+j*width),b=E(start+(j+1)*width);
  if(j===1){doorPair(k,a,b,5,'学生事务中心 · 东门',2.727,-PI*.495);continue;}
  k.panel(a,b,5.088,5.088,top-.081,top-.081,0xb2c8ce,'glass');
  for(const t of [0,.5,1])k.box(at(a,b,t),6.39,.074,2.783,.134,drum,'alum',yaw(a,b));
  for(const y of [5.049,6.217,top-.083])k.wall(a,b,y,.091,.103,drum,'alum');
  for(const t of [.442,.558])k.cyl(at(a,b,t,-.139),6.38,.019,1.574,0xc4c8c7,'steel');
  k.barrier(a,b,5,2.78,.162);
 }
 for(const [t,w]of [[.122,.25],[5.733,1.295]]){
  const a=E(t-w/2),b=E(t+w/2);
  k.wall(a,b,5,4.64,.202,clay,'clay',true,true);
  for(let i=1;i<8;i++)k.wall(a,b,5+i*.58,.012,.212,0x6f382f,'clay');
 }
 doorLogo(k);
 curtain(k,E(6.384),lower.south[4],5,4.67,{ratio:0,pitch:1.443,face:-1,vertical:true,glaze:'centrePane',framing:0x414d4f});
}
export function outerWall(k,a,b,i,y){
 if(i===5){trimArc(k,y);return true;}
 if(i===6)return true;
 if(i===3&&y>2){studentEntry(k);return true;}
 if(![3,4,7].includes(i))return false;
 const L=distance(a,b),up=y>2,P=outward(a,b);
 const entrance=i===4?(up?{t:32.628/L,width:2.4,fixed:true}:{t:13.617/L,width:2.7,fixed:true}):i===7&&!up?{t:.348,width:2.437,fixed:true}:null;
 curtain(k,a,b,y,up?4.67:4.64,{ratio:0,pitch:1.44,vertical:up,face:-1,glaze:'centrePane',doors:entrance,framing:0x344044,split:2.713});
 if(!up){
  for(let j=0;j<3;j++)k.wall(a,b,4.63+.241*j,.243,.293,0xb1b7b6,'alum',true);
  if(i===4){
   for(const [lo,hi]of [[.061,11.693],[15.429,30.887]])k.wall(P(lo),P(hi),datum,.834,.18,0xb98556,'wood',false,true);
   for(const [lo,hi]of [[26.3,30.786]]){
    k.wall(P(lo,.462),P(hi,.462),.09,.774,.928,0xa34c34,'clay',true,true);
    k.wall(P(lo,.462),P(hi,.462),2.467,1.735,.928,0xa34c34,'clay',true,true);
    for(const t of [lo+.25,hi-.25])k.box(P(t,.462),2.121,.587,3.439,.941,0xad553b,'clay',yaw(a,b),true);
    k.wall(P(lo+.53,.891),P(hi-.53,.891),.817,1.619,.045,0x546b69,'glaze',false,true);
    k.barrier(P(lo,.473),P(hi,.473),.134,3.786,.941);
   }
  }
 }
 return true;
}
function catwalk(k,P,x0,x1,d0,d1,y){
 const r=[P(x0,d0),P(x1,d0),P(x1,d1),P(x0,d1)];
 k.slab(r,y,.169,0xa0a7a8,'granite',[],{under:0x586564,edge:0x545e65,side:'alum'});
 for(const d of [d0+.069,d1-.069])k.wall(P(x0,d),P(x1,d),y-.299,.243,.116,ink,'steel');
 for(const t of [x0+.1,(x0+x1)/2,x1-.1])k.wall(P(t,d0),P(t,d1),y-.289,.209,.116,ink,'steel');
 for(const s of [1,-1]){
  const a=P(x0,s>0?d0:d1),b=P(x1,s<0?d0:d1);
  k.rod(p3(a,y-.207),p3(b,y-.207),.043,grey,'steel');
 }
}
function flight(k,A,B,w,y,h,n){
 steps(k,A,B,w,y,h-y,{stone:0x969a9c,count:n,edge:false,stairsMat:'stone',depth:.145});
 treadLines(k,A,B,w-.05,n,y,h);
 const d=distance(A,B),q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeRotationY(yaw(A,B)).multiply(new T.Matrix4().makeRotationZ(Math.atan2(h-y,d))));
 for(const sign of [-1,1]){
  const a=at(A,B,0,sign*(w/2-.046)),b=at(A,B,1,sign*(w/2-.046));
  rail(k,a,b,y+.087,{height:1.125,dy:h-y,color:ink});
  k.box(at(a,b,.5),(h+y)/2-.071,Math.hypot(d,h-y)+.127,.483,.109,ink,'steel',q,true);
 }
 k.box(at(A,B,.5),(y+h)/2-.222,Math.hypot(d,h-y)+.06,.074,w-.068,grey,'steel',q,true);
}
function cycleRack(k,P,pts){
 const rd=seedRand(1741+Math.floor(pts.at(-1)*100));
 const theta=yaw(P(0),P(1));
 
 for(const [i,t] of pts.entries()){
  const p=P(t,1.27+rd()*.167),a=theta+(rd()-.5)*.241;
  if(i===0||i===pts.length-1){
   const [x,z]=p;
   k.bikeBays.push({x,z,y:k.ground+floor,a,t:i===0?1:2});
  }else{
   staticCycle(frame(k,p,a+PI),floor,i+2);
   k.solidBox(p,floor+.492,.369,.964,1.693,a);
  }
 }
}
function glassLight(k){
 const r=[[-177.19,27.583],[-173.262,22.216],[-165.265,24.671],[-165.46,29.362],[-170.342,32.238],[-172.761,28.045]];
 k.slab(r,9.86,.055,0xabc5b9,'glass',[],{edge:0x8c9792,side:'alum',collision:false});
 for(let i=0;i<r.length;i++)k.wall(r[i],r[(i+1)%r.length],9.57,.388,.167,0x8e9696,'alum',true);
 for(let i=1;i<5;i++){
  const a=at(r[1],r[0],i/5),b=at(r[2],r[4],i/5);
  k.wall(a,b,9.64,.19,.131,0x939f9e,'alum');
 }
 for(let i=1;i<6;i++)k.wall(at(r[1],r[2],i/6),at(r[0],r[4],i/6),9.629,.221,.124,0x7e8a89,'alum');
}
export function southWalk(k){
 const old=k.zone;
 k.zone='shell';k.bikeBays=[];
 // Flight visible from the south-west corner, between the sixth and seventh columns.
 flight(k,Q(45.067,1.461),Q(34.343,1.461),2.109,floor,5,30);
 catwalk(k,Q,30.825,34.374,-.096,2.639,5);
 rail(k,Q(30.865,2.598),Q(34.324,2.598),5,{color:ink});
 rail(k,Q(30.865,.103),Q(30.865,2.623),5,{color:ink});
 column(k,Q(32.987,2.24),floor,4.69,.234);
 // Eastern return stair beside the student service entrance.
 const h=2.528;
 flight(k,E(5.76,3.553),E(10.824,3.553),1.979,floor,h,15);
 flight(k,E(10.824,1.349),E(5.76,1.349),1.979,h,5,15);
 catwalk(k,E,10.804,12.688,.155,4.67,h);
 catwalk(k,E,.062,5.794,-.083,2.471,5);
 rail(k,E(.101,2.408),E(5.704,2.408),5,{color:ink});
 rail(k,E(.119,.11),E(.119,2.443),5,{color:ink});
 rail(k,E(10.824,.209),E(12.65,.209),h,{color:ink});
 rail(k,E(12.648,.209),E(12.648,4.628),h,{color:ink});
 rail(k,E(12.65,4.628),E(10.824,4.628),h,{color:ink});
 column(k,E(11.795,2.743),floor,h-.201,.272);
 for(const u of [.469,5.57])column(k,E(u,1.928),floor,9.599,.293);
 glassLight(k);
 k.zone='detail';
 if(!k.geos.coil)k.geos.coil=new T.TorusGeometry(.457,.046,5,21).rotateY(PI/2);
 cycleRack(k,Q,[2.462,3.29,4.107,4.93,5.894,7.74,8.514,9.136]);
 cycleRack(k,Q,[16.46,17.25,18.01,18.83,20.457,21.203,22.791,23.738,24.59]);
 cycleRack(k,Q,[31.586,32.416,33.994,34.871,35.657,36.521,37.349,38.365]);
 cycleRack(k,E,[1.67,2.553,3.392,4.268]);
 k.zone=old;
}
