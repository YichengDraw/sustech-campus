// Keep the pre-existing campus seating lottery and register ordinary lunch
// groups afterwards. Reserve their chair only while the guest is visible.
import {D,PI,rng} from '../src/base.js';
import {shift} from './kit.js';
import {datum} from './plan.js';
const tints=[0x6b544c,0xedd8b6,0xebe7e2,0x484c56,0x688995,0x90423e,0xd3ddd7,0x63706c,0x8a9295,0xe0a766,0xc5dfd1,0xc1b3ad];
const types=[0,7,3,1,9,5,4,6,2];
// Original lottery samples for the long bay, now re-oriented to face
// in pairs across the table as in the university's dining hall photo.
export function lottery(k,index,q,a){
 for(const s of [-1,1])for(const d of [-.3485,.3485]){
  const [x,z]=shift(q,a,d,s*.6825);
  const y=datum+k.ground+.456*.943;
  const target=k.seating[index++];
  target.lottery={retired:true,label:target.label,x,y,z,a:-(a+(s===1?0:PI))};
  target.separateAudience=true;
 }
}
export function visitors(k,service,seats,staff=false){
 if(!service.diner||k.rawBake)return;
 const base=staff?130841:130101;
 const id=staff?'ch-meal':'center-meal';
 const groups=staff?[
  [3,0,0,8],[6,1,1,0],[9,0,2,5],[15,0,1,3],[21,1,1,9],[23,0,2,0]
 ]:[
  [1,1,0,4],[3,0,1,2],[8,3,1,3],[12,0,0,10],[18,0,2,1],
  [20,1,1,6],[22,1,0,9],[27,0,2,0],[34,1,1,7],[39,0,2,10],
  [43,1,1,1],[46,1,2,2],[50,0,2,6],[54,1,1,5],[59,0,2,3],
  [66,1,1,4],[72,0,0,6],[78,1,1,7],[81,0,2,9],[91,1,1,5],
  [99,0,2,4],[103,3,1,10],[110,1,0,6],[117,0,1,1],[123,1,2,2],
  [134,0,0,14],[135,1,3,14]
 ];
 const programmes=[
  [[7.48,8.23],[11.34,12.68],[17.53,18.62]],
  [[11.15,12.33],[17.22,18.34]],
  [[11.86,13.13],[17.91,19.14]],
  [[8.07,8.67],[11.91,12.97],[18.31,19.44]]
 ];
 for(const [i,periods]of programmes.entries())(D.programmes??={})[id+i]=periods;
 for(const s of seats){
  if(!s.separateAudience){s.lottery={...s,retired:true};s.separateAudience=true;}
 }
 let n=0;
 function install(s,period,dish,companion){
  const key=base+n++,rand=rng(15837*key);
  const {x,y,z,a}=s;
  const audience=id+period;
  s.theatre=audience;
  s.hallCrowd=()=>{
   const actor={
    x,y,z,yaw:PI-a,key,id:-1,seed:rand(),active:rand(),activity:'sit',audience,place:s,
    type:types[~~(rand()*types.length)],top:tints[~~(rand()*tints.length)],
    scale:.923+.046*rand(),width:1,reading:false,standing:false,
    neutralYaw:companion?.108*(rand()-.5):.049*(rand()-.5),
    neutralPitch:.345+.134*rand(),palmReach:.351,
   };
   service.diner(actor,dish);
   return actor;
  };
 }
 for(const [table,slot,period,dish]of groups){
  if(!seats[table*4+slot])continue;
  install(seats[table*4+slot],period,dish,false);
  if(!staff&&(slot===1&&table%3===1||table===135))
   install(seats[table*4+(slot^2)],period,dish===14?14:[2,6,1,4,9,0][table%6],true);
 }
}

