// Fixed panes only. The two top-hung openings have angled water sheets.
// Moving double doors and the opaque louvre above the entry are omitted.
import * as T from 'three';
import {createPaneWater} from '../library/beads.js';
import {plans,level} from './plans.js';
import {shift} from '../center/kit.js';
export function zhirenRain(k,image,points,status){
 const {origin,angle}=plans[0];
 const p=(x,z)=>shift(origin,angle,x,z);
 const box=(x,z,b,X,Z,h)=>{
  const a=p(x,z),d=p(X,Z),c=p(x,Z),r=p(X,z);
  return [[a[0],b,r[1]],[d[0],h,c[1]]];
 };
 const probeRooms=points.map((q,i)=>[q,...(
   i===12?box(51.84,12.57,.069,57.627,20.542,4.32):
   i===13?box(51.70,12.40,4.55,57.8,20.70,7.51):
   i===14?box(51.84,.164,.069,57.627,8.135,4.32):
   i===15?box(35.25,12.667,.069,47.712,20.496,4.32):
   box(45.2,-5,.029,60.2,28.7,22.701))]);
 const group=k.group;
 const water=createPaneWater({T,group,mirrorAtlas:image,probeRooms,columns:4,label:'致仁书院',decodeLog:true,focus:.493,maxArea:5.12});
 const front=(x,X,z,b,h,opt={})=>water.wall(p(x,z),p(X,z),b,h,opt);
 const side=(z,Z,x,b,h,opt={})=>water.wall(p(x,z),p(x,Z),b,h,opt);
 const base={efficiency:.48,bar:.038,lip:.079,cover:.655,index:12,stile:.086};
 front(51.842,52.5555,20.54,.102,3.555,{...base,bars:[.851]});
 front(52.5555,53.9825,20.54,.102,4.226,{...base,bays:2,bars:[.851]});
 front(55.4435,57.625,20.54,.102,4.226,{...base,bays:3,bars:[.851]});
 front(53.9825,55.4435,20.54,2.44,4.226,{...base,bays:2});
 side(20.54,12.558,57.625,.102,4.226,{...base,bays:11,bars:[.852]});
 front(51.842,57.625,.149,.103,4.23,{...base,face:-1,index:14,bays:5,bars:[2.662]});
 side(8.131,.149,57.625,.103,4.23,{...base,index:14,bays:7,bars:[2.662]});
 front(35.263,42.589,20.496,.102,4.227,{...base,bays:7,bars:[2.662],index:15});
 front(44.539,47.689,20.496,.102,4.227,{...base,bays:3,bars:[2.662],index:15});
 for(let j=1;j<plans[0].floors;j++){
  const y=level(j);
  const std={efficiency:.281,bar:.036,stile:.061,cover:.673,lip:.042,index:13};
  const bars=[y+.925,y+1.874],w=6.1/9;
  const lower=y+.04,upper=y+2.918;
  side(20.7,12.4,57.8,lower,upper,{...std,bars,bays:12});
  if(j!==2){front(51.7,57.8,20.7,lower,upper,{...std,bars,bays:9});continue;}
  front(51.7,51.7+3*w,20.7,lower,upper,{...std,bars,bays:3});
  front(51.7+5*w,57.8,20.7,lower,upper,{...std,bars,bays:4});
  const tilt=Math.atan2(.232,.904);
  for(let i of [3,4]){
   const x=51.7+i*w;
   front(x,x+w,20.7,lower,bars[0],std);
   front(x,x+w,20.7,bars[1],upper,std);
   front(x,x+w,20.762,y+.93,y+1.866,{...std,angle:()=>tilt,stile:.119,cover:.312,bar:.066,efficiency:.427});
  }
 }
 // Avoid simulating rain in this wing while the player is across campus.
 status.panes=water.panes.length;
 status.drops=0;
 k.updaters.push((dt,t,cam)=>{
  if(!cam||!group.visible)return;
  const {x,y,z}=cam.position;
  if(!water.visible.length&&!water.instances&&(x< -148||x> -111||z< -241||z> -206||y>60.2))return;
  water.update(dt,t,cam,x,y-k.ground,z);
  status.drops=water.instances;
 });
 return water;
}
