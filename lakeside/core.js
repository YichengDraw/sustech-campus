import {regions,changeOfLevel} from './split.js';
import {PI,p3,at,shift,yaw,distance,edgeLoop} from '../center/kit.js';
import {frame} from '../gym/frame.js';
import {base,deck,storey,level} from './plans.js';
import {balustrade,ivory,render,iron,white} from './finishes.js';

// Floors stop at the edges of the stair and lift wells. A stair is one
// pair of flights, plus an intermediate slab and a centre banister.
export function stairData(r,[x,w]){
 const s=r.direction,d=r.depth,v=-s*(d-.016),run=d>8?3.94:3.535,turn=v+s*run;
 return {x,w,s,v,run,turn,landing:turn+s*1.489};
}
export function liftData(r,[x,w]){
 const s=r.direction,v=-s*(r.depth-.019),d=2.431;
 return {x,w,s,v,d};
}
export function place(k,plan){
 const f=frame(k,plan.origin,plan.angle);
 f.rows=plan.rows.map((r,i)=>({...r,raise:plan.split&&i<2?plan.split:0,f:frame(k,f.p(r.x,r.z),f.a+r.a)}));f.plan=plan;f.top=level(plan.floors);
 return f;
}
export function frameStructure(f){
 const {plan:p,rows,k,top}=f;
 const rim=f.q(p.outline),areas=regions(f);
 k.zone='struct';
 for(const r of rows){
  const q=r.f,top=f.top+r.raise,shafts=areas[r.raise?1:0].shafts;
  for(const square of r.lifts){
   const {x,w,s,v,d}=liftData(r,square),[cx,cz]=q.p(x+w/2,v+s*d/2);
   shafts.push(q.rect(x,v,x+w,v+s*d));
   k.lifts.push({x:cx,z:cz,yaw:q.a+(s>0?PI:0),width:w,depth:d,levels:Array.from({length:p.floors},(_,i)=>k.ground+level(i)),label:'湖畔 '+p.id+' 栋电梯'});
   const stop=s<0?-.66:.66;
   q.block(x,v+s*d,x+w,stop,base,top-.19,ivory,'stucco',true,true);
   q.block(x-.16,stop-.18,x+w+.16,stop+.18,top,top+2.91,ivory,'stucco',true,false);
   q.block(x,v+.09*s,x+w,stop,top,top+2.82,ivory,'stucco',true,true);
  }
  for(const rect of r.stairs){
   const S=stairData(r,rect),{x,w,s,v,turn,landing}=S;
   shafts.push(q.rect(x+.034,v,x+w-.034,landing));
   for(const U of [x,x+w])q.wall(U,v,U,landing,base,top,.113,render,'stucco',false,true);
   const back=landing+.053*s;
   q.wall(x,back,x+w,back,base,top,.14,render,'stucco',true,true);
   k.zone='transit';
   for(let j=1;j<p.floors;j++)flights(q,S,j,r.raise);
   k.zone='struct';
   q.wall(x+w*.5,v,x+w*.5,turn,level(p.floors-1)+r.raise,top,.136,render,'stucco',false,true);
   q.wall(x,v,x+w*.5,v,level(p.floors-1)+r.raise,top,.116,render,'stucco',false,true);
  }
 }
 // Ground is continuous below each stair. Rectangular floor holes are
 // cut only at the upper levels. The open centre keeps daylight flowing.
 k.zone='struct';
 k.slab(rim,base,.34,0xe0dfd8,'tile',[],{uv:.323,edge:0xb6b3ab,under:0xbfbfb8,cast:false});
 for(const {rim,roof,voids,roofVoids,offset,shafts}of areas){
 const top=f.top+offset;
 for(let j=1;j<p.floors;j++){
  const y=level(j)+offset;
  k.slab(rim,y,.188,0xd3d1c5,'tile',[...voids,...shafts],{edge:ivory,under:0xe7e5d9,uv:.32});
  k.zone='atrium';
  for(const r of voids)edgeLoop(r,(a,b)=>balustrade(k,a,b,y,1.106));
  k.zone='struct';
  if(j===1)edgeLoop(rim,(a,b)=>{if(distance(a,b)>1.9)k.wall(a,b,y-.425,.24,.183,render,'solid',true,false);});
 }
 k.slab(roof,top,.256,0xbbbcb5,'roof',roofVoids,{edge:ivory,under:white,uv:.18});
 for(const r of roofVoids){
  edgeLoop(r,(a,b)=>k.wall(a,b,top,.335,.104,ivory,'solid'));
  k.slab(r,top+.315,.04,0x8ca5a2,'glass',[],{side:'glass',edge:0x8daaaa,cast:false});
  const n=Math.max(1,Math.floor(distance(r[0],r[1])/1.368));
  for(let j=1;j<n;j++)k.wall(at(r[0],r[1],j/n),at(r[3],r[2],j/n),top+.288,.047,.073,iron,'alum');
 }
 edgeLoop(roof,(a,b)=>k.wall(a,b,top,.423,.152,ivory,'solid',true,true));
 }
 changeOfLevel(f);
 corridorEnds(f);
 solar(f);
}
function flights(q,S,j,raise=0){
 const {k}=q,{x,w,v,turn,landing,s,run}=S;
 const y=level(j-1)+(j>1?raise:0),t=level(j)+raise,h=(y+t)/2;
 const left=x+w*.25,right=x+w*.75,wide=w*.5-.104;
 q.stairs(left,v,left,turn,wide,y,h,{edge:false,depth:.182,stone:0xb9b6ad,count:j===1?(raise?17:14):10});
 q.stairs(right,turn,right,v,wide,h,t,{edge:false,depth:.182,stone:0xb9b6ad,count:j===1?(raise?17:14):10});
 q.deck(x+.032,turn-s*.023,x+w-.032,landing+s*.006,h,0xc0beb5,'tile',.178,[],{cast:false});
 q.wall(x+w/2,v,x+w/2,turn,y,t,.102,0xe1dfd1,'solid',false,true);
 const beam=(u,a,b)=>q.beam(u,a+.92,v,u,b+.92,turn,.034,0x95684d,'wood');
 beam(left-wide*.5+.063,y,h);beam(right+wide*.5-.063,t,h);
 // Stainless handrails on the exposed edge at the upper landing.
 q.beam(x+w/2,t+.922,v,x+w/2,h+.926,turn,.034,0x966446,'wood');
 for(let i=0;i<5;i++)q.ctr(x+w/2,t+.452-(t-h)*i/4,v+s*run*i/4,.025,.919,.025,iron,'alum');
 q.ctr(x+w/2,h+1.96,landing-s*.172,w*.42,.092,.103,0xfff2cf,'lamp');
 const vu=v-s*.085;
 const U=x+w*.5;
 q.ctr(U,t-.571,vu,.466,.284,.031,0x356358,'alum');
 const a=[U-.163,vu-s*.018],b=[U+.163,vu-s*.018];
 q.sign(...(s<0?[...a,...b]:[...b,...a]),t-.576,.185,'0'+(j+1)+'F','#fcfff3','#356358',47);
}
function corridorEnds(f){
 const {plan:p,k}=f,[u,v,U,V]=p.gallery;
 const spans=({1:[6.13,12.4,8.3,12.4],2:[8.23,12.4,3.72,12.4],3:[8.3,12.4,16.6,20.7],4:[6.5,10.95,6.5,10.38],5:[6.5,10.6,6.5,10.6],6:[7.4,11.5,7.4,11.5]})[p.id];
 k.zone='struct';
 const west=f.p(u,spans[0]),west2=f.p(u,spans[1]),east=f.p(U,spans[2]),east2=f.p(U,spans[3]);
 for(let j=1;j<p.floors;j++){
  const y=level(j);
  // A continuous collision rail also guards balconies reached from flight.
  // The open gallery ledges use the same visible welded balusters.
  const balconies={1:[0,4,14,18],2:[2,16,20],3:[0,4,14,17,21],4:[0,4,18,22],5:[0,4,8,14],6:[0,4,10,14]};
  const exposed={1:[12],2:[0,14,24,25],3:[12,16],4:[2],5:[2,16],6:[12]};
  for(const i of balconies[p.id])k.barrier(f.p(...p.outline[i]),f.p(...p.outline[(i+1)%p.outline.length]),y+(p.id===3&&(i===0||i>=17)?p.split:0),1.063,.073);
  for(const i of exposed[p.id])balustrade(k,f.p(...p.outline[i]),f.p(...p.outline[(i+1)%p.outline.length]),y);
  balustrade(k,west,west2,y+(p.split||0));
  if(p.id===4){
   balustrade(k,f.p(24.892,17.043),f.p(31.679,17.712),y);
   if(j>1)balustrade(k,f.p(45.473,15.716),f.p(48.261,15.323),y);
  }
  if(j>1||p.id>3)balustrade(k,east,east2,y);
  else if(p.id===2){
   balustrade(k,east,f.p(U,V-1.642),y);
   balustrade(k,f.p(U,V+1.642),east2,y);
  }
 }
 for(const [x,z,Z]of [[u,spans[0],spans[1]],[U,spans[2],spans[3]]]){
  const high=f.top+(x===u&&p.split?p.split:0);
  for(const a of [z,Z])f.ctr(x,(high+base)/2,a,.27,high-base,.32,ivory,'stucco',0,true,true);
 }
 // Pendant-mounted LED strips illuminate the two long faces of each void.
 k.zone='atrium';
 for(let i=0;i<p.floors;i++){
  const y=level(i),height=level(i+1)-y;
  for(const r of f.rows){
   for(const [x,n]of r.rooms)for(let j=0;j<n;j+=2){
    const v=-r.direction*(r.depth+.625),u=x+3.5*j+1.7;
    r.f.ctr(u,y+height+r.raise-.313,v,1.431,.052,.166,0xede7d7,'lamp');
    if(i<2)k.light(r.f.p(u,v),y+height+r.raise-.416,6.5,5.9,0xffe4bb);
   }
  }
 }
 k.zone='struct';
}
function solar(f){
 const {k,top}=f;k.zone='solar';
 for(const r of f.rows){
  const s=r.direction,q=r.f,top=f.top+r.raise;
  for(const [x,n]of r.rooms){
   const w=n*3.5,half=Math.floor((w-.6)/1.042),start=x+(w-1.04*half)/2;
   for(let i=0;i<half;i++)for(let j=0;j<2;j++){
    const a=start+1.042*(i+.5),v=-s*(1.76+2.015*j);
    k.primitive('pvFace',q.p(a,v),top+.488,1.017,1,1.972,0xffffff,'pv',q.a);
   }
   if(half>0)for(const v of [1.024,2.471,3.06,4.483])q.ctr(x+w*.5,top+.277,-v*s,w-.4,.39,.074,0x8b9495,'alum');
  }
 }
 k.zone='struct';
}
