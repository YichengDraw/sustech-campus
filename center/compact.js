// Two banks of seventeen double-sided six-bay mobile stacks. Selecting a hand
// wheel moves the run of shelves between it and the single open aisle.
import * as T from 'three';
import {PI,TAU,shift,at,p3,mix,clamp} from './kit.js';
import {shelf,overhead,notice} from './furniture.js';
import {datum} from './plan.js';
const X=-171.284,W=5.496,N=17,DEPTH=.539,PITCH=.569,GAP=1.24;
function bank(k,z0,id){
 const rows=[];
 let gap=8,goal=gap,progress=1,blocked=false;
 const position=(i,slot)=>z0+i*PITCH+(i>=slot?GAP:0);
 const end=z0+(N-1)*PITCH+GAP,mid=(end+z0)/2;
 for(let i=0;i<4;i++){
  const p=[X+(i/3-.5)*(W-.359),mid];
  k.box(p,datum+.015,.067,.021,end-z0+.748,0x62676b,'alum');
  k.box(p,datum+.027,.024,.012,end-z0+.731,0xb2b8b7,'alum');
 }
 for(let i=0;i<N;i++){
  const z=position(i,gap),pivot=new T.Group(),wheel=new T.Group(),x=X-W*.5-.124;
  pivot.position.set(X,datum,z);pivot.name='密集架 '+(id*N+i+1);
  k.getZone().add(pivot);
  wheel.position.set(x-X,1.136,0);pivot.add(wheel);
  const main=k.bind(pivot,()=>{
   shelf(k,[X,z],datum+.038,0,W,{height:2.17,depth:DEPTH,back:0x858682,frame:0xc5c7bb,collision:false});
   k.box([x+.084,z],datum+1.138,.094,2.113,DEPTH-.006,0xebebe6,'read');
   k.box([x+.031,z],datum+1.826,.021,.225,.391,0x5d7884,'desk');
   for(let n=0;n<3;n++)k.box([x+.017,z+.014*n],datum+1.879-.045*n,.009,.024,.242-.06*n,0xe9e6db,'read');
   k.box([x+.024,z],datum+.194,.042,.177,.178,0x858b8b,'alum');
   k.primitive('circle',[x,z],datum+1.136,.326,.326,.554,0x2a3031,'alum',-PI/2);
   k.box([x,z],datum+1.135,.167,.068,.069,0x6b7478,'alum');
   k.shadow([X,z],datum,W+.83,.862);
  });
  const spins=k.bind(wheel,()=>{
   for(let n=0;n<3;n++){
    const t=TAU*n/3,d=datum+1.136;
    k.rod([x,d,z],[x,d+.161*Math.cos(t),z+.161*Math.sin(t)],.013,0x454954);
   }
   k.box([x-.051,z],datum+1.282,.128,.024,.024,0x384242,'alum');
  });
  const sensor={
   pos:[x-.101,datum+k.ground+1.136,z],reach:2.35,
   label:()=>progress<1?(blocked?'移开后继续摇架':'书架移动中'):'转动第 '+(id*N+i+1)+' 列手轮',
   action:()=>{
    if(progress<1)return blocked?'请先走出书架过道':'书架正在移动';
    goal=i<gap?i:i+1;progress=0;
    return '正在移开书架，腾出一条过道';
   }
  };
  k.interact.push(sensor);
  const body={pivot,offset:[-.051,1.114,0],size:[W+.145,2.21,DEPTH],active:false};
  k.kinematics.push(body);
  rows.push({body,i,pivot,wheel,main,spins,sensor,angle:0});
 }
 const changed=rows.slice();
 k.updaters.push((dt,time,camera)=>{
  if(progress>=1)return;
  const next=Math.min(1,progress+dt/2.22);
  const smooth=next*next*(3-2*next),eye=camera?.position;
  changed.length=0;blocked=false;
  for(const row of rows){
   const z=mix(position(row.i,gap),position(row.i,goal),smooth);
   const delta=z-row.pivot.position.z;
   if(Math.abs(delta)<.0000001)continue;
   // A reader in the closing passage stops the rail before contact.
   if(eye&&eye.y-k.ground<4.18&&eye.y-k.ground>-.05&&eye.x>X-W/2-.49&&eye.x<X+W/2+.34&&Math.abs(eye.z-z)<DEPTH*.5+.385&&delta*(eye.z-z)>0){
    blocked=true;return;
   }
   row.next=z;row.angleStep=delta*TAU*1.48;
   changed.push(row);
  }
  for(const row of changed){
   row.pivot.position.z=row.next;
   row.wheel.rotation.x+=row.angleStep;
   row.main.dirty=row.spins.dirty=row.body.active=true;
   row.sensor.pos[2]=row.next;
  }
  progress=next;if(progress>=1)gap=goal;
 });
}
export function compactStacks(k){
 overhead(k,[-176.6,-41.37],3.327,0,'密集书库  Compact Shelves',2.93,.394,.828);
 bank(k,-63.63,0);bank(k,-51.39,1);
 k.spawn('一丹一层密集书库',[-176.22,-53.09],datum,[-171.6,-50.17],1.35);
}
