import {edgeLoop} from '../center/kit.js';
import {balustrade,ivory,render,iron,white} from './finishes.js';
import {base,deck,level} from './plans.js';
// The third block is drawn as two wings with a six-riser change of
// level at the east edge of the central well. Draw both plates separately.
// Six 175 mm risers are assumed, since the plan gives no spot elevation.
export function regions(f){
 const {plan:p}=f;
 const toWorld=(raw,up=false)=>{
  const a=f.q(raw);
  return {rim:a,roof:a,offset:up?p.split:0,voids:[],roofVoids:[],shafts:[]};
 };
 if(!p.split){
  const one=toWorld(p.outline);
  one.voids=one.roofVoids=p.voids.map(t=>f.q(t));return [one];
 }
 const w=toWorld([[0,0],[42,0],[42,14.437],[38.286,14.437],[38.286,12.518],[31.56,12.518],[31.56,20.7],...p.outline.slice(17)],true);
 const e=toWorld([...p.outline.slice(2,17),[31.56,20.7],[31.56,16.242],[42,16.242]]);
 w.roof=f.q([[0,0],[42,0],[42,16.45],[31.56,16.45],[31.56,20.7],...p.outline.slice(17)]);
 e.roof=f.q([...p.outline.slice(2,17),[31.56,20.7],[31.56,16.45],[42,16.45]]);
 w.voids=p.voids.slice(0,3).map(r=>f.q(r));
 w.roofVoids=p.voids.slice(0,4).map(r=>f.q(r));
 e.voids=e.roofVoids=p.voids.slice(4).map(r=>f.q(r));
 return [e,w];
}
export function changeOfLevel(f){
 const {plan:p,k,top}=f;
 if(!p.split)return;
 const shift=p.split;
 const cap=top+shift;
 f.wall(42,11.083,42,16.55,top-.234,cap,.161,ivory,'solid');
 f.wall(31.508,16.45,42.009,16.45,top-.221,cap,.163,ivory,'solid');
 for(let j=1;j<p.floors;j++){
  const low=level(j),high=low+shift,u=40.146;
  k.zone='struct';
  f.stairs(u,16.26,u,14.416,3.724,low,high,{count:6,stone:0xc9c8c1,glass:true,depth:.205});
  balustrade(k,f.p(31.54,12.458),f.p(38.333,12.458),high);
  balustrade(k,f.p(38.331,12.458),f.p(38.331,14.484),high);
  balustrade(k,f.p(31.583,16.283),f.p(38.315,16.283),low);
  balustrade(k,f.p(42.067,11.139),f.p(49.083,11.139),low);
  balustrade(k,f.p(42.063,11.129),f.p(42.063,16.193),low);
  balustrade(k,f.p(41.944,8.347),f.p(41.944,14.49),high);
  f.ctr(45.423,low+1.177,16.403,4.511,2.355,1.056,0xd8d9c9,'solid',0,true,true);
  f.ctr(45.414,low+1.095,16.934,4.286,2.17,.046,0xbfc9c2,'alum');
  for(let i=0;i<7;i++){
   f.ctr(43.47+i*.647,low+1.093,16.97,.018,2.154,.029,iron,'alum');
   f.ctr(43.64+i*.647,low+1.08,16.992,.018,.113,.024,0x939993,'steel');
  }
  for(const t of [43.915,46.511]){
   f.ctr(t,low+.231,11.781,1.718,.462,.662,0xa47851,'wood',0,false,true);
   k.seat(f.p(t,11.781),low,Math.PI-f.a,'在休息平台坐下',.461);
  }
  const P=(x,z,b=low)=>[...f.p(x,z),b];
  const A=P(39.897,11.757,high),B=P(39.897,17.601,low);
  k.visits.push(['3 栋错层 '+j+' 上行',B,[A],high]);
  k.visits.push(['3 栋错层 '+j+' 下行',A,[B],low]);
  if(j===1)k.visits.push(['3 栋西楼至东连桥',P(24.06,11.675,high),[A,B,P(48.519,17.561),P(69.328,17.349),P(70.109,18.671),P(80.371,18.671)],low]);
 }
}
