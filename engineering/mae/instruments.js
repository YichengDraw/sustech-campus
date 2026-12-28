import {phaseName} from './airport.js';
import {D} from '../../src/base.js';
import {canvas,print,stroke,disc,PI,TAU,clamp} from './hardware.js';
import {deg} from './flightDynamics.js';


// The navigation dial is heading-up. Cache raw geometry for both displays
// and crop to the local circle when the pilot moves.
function navigation(){
 const data=D.g;if(!data?.buildings)return null;
 const tile=document.createElement('canvas');tile.width=tile.height=992;
 const g=tile.getContext('2d'),cx=110,cz=-374,r=1520,a=tile.width/(2*r),s=.128;
 g.translate(496,496);g.scale(a,a);g.translate(-cx,-cz);
 const fill=(ring,c)=>{
  if(!ring?.length)return;
  g.beginPath();for(const [x,z]of ring)g.lineTo(x,z);g.closePath();g.fillStyle=c;g.fill()
 };
 for(const h of data.green)fill(h.ring,'#285337');
 for(const w of data.water)fill(w.rings[0],'#237994');
 for(const r of data.roads)if(r.mode==='drive'||r.w>=6)stroke(g,r.pts,r.w>11?'#a19d6b':'#546f61',Math.max(4.2,r.w*.71));
 for(const j of data.pitches)fill(j.ring,'#438561');
 for(const b of data.buildings)fill(b.rings[0],b.h>96?'#b27b54':b.h>48?'#95aab4':'#668286');
 return (c,state)=>{
  c.drawImage(tile,s*(cx-r-state.x),s*(cz-r-state.z),2*s*r,2*s*r);

 }
}
export function flightInstruments(k,ink){
 let nav;

 const t=canvas(k,'maeAvionics',816,262,{lit:false,fast:true});
 const dials=['空速','姿态','高度'].map((s,i)=>ink.add('dial'+i,86,86,(c,w,h)=>{
  c.fillStyle='#171f26';c.fillRect(0,0,w,h);
  if(i===1){
   c.fillStyle='#397490';c.fillRect(3,3,80,39);
   c.fillStyle='#a67b46';c.fillRect(3,42,80,39);
  }
  disc(c,43,43,39,null,'#6b7379',2);
  for(let d=0;d<47;d++){
   const a=d*TAU/55,t=39-(d%5===0?10:5),x=Math.sin(a),y=-Math.cos(a);
   stroke(c,[[43+x*t,43+y*t],[43+x*37,43+y*37]],'#e3e8ed',1.4);
  }
  print(c,s,43,62,12,'#d9dee4','center');
  stroke(c,[[43,43],[53+7*i,12+i*9]],'#ebca79',2.3);disc(c,43,43,3,'#3c4345');
 }));
 const c=t.ctx;
 function display(s){
  c.fillStyle='#112331';c.fillRect(0,0,816,262);
  c.save();c.beginPath();c.rect(62,8,278,204);c.clip();
  c.translate(202,108);c.rotate(-s.bank);c.translate(0,s.pitch*368);
  c.fillStyle='#3879a8';c.fillRect(-318,-370,636,370);
  c.fillStyle='#8d6037';c.fillRect(-318,0,636,370);
  stroke(c,[[-301,0],[301,0]],'#e9e9de',2.6);
  for(let i=-6;i<7;i++){
   if(i===0)continue;
   const w=i%2===0?29:15,h=i*32.114;
   stroke(c,[[-w,h],[w,h]],'#f7f2e5',2);
   if(i%2===0)print(c,''+Math.abs(i*5),w+12,h,11,'#e1e2d8','center');
  }
  c.restore();
  for(let t of [-1,1]){
   stroke(c,[[202+65*t,108],[202+21*t,108],[202+21*t,116]],'#ffcd52',4.2);
   const arc=[];
   for(let i=0;i<=25;i++){
    const a=i*.0361;
    arc.push([202+t*Math.sin(a)*88,108-Math.cos(a)*88]);
   }
   stroke(c,arc,'#e6eae9',1.82);
  }
  disc(c,202,108,3.3,'#f4c849');
  const heading=Math.round(s.heading*deg)%360;
  const knot=s.v*1.9438445;
  const units=['KTS','FT'];
  for(let i=0;i<2;i++){
   const x=31+i*339,val=i===0?knot:s.y*3.28084,pitch=i?100:10;
   c.fillStyle='#243c4b';c.fillRect(x-27,7,58,205);
   for(let j=-3;j<=3;j++){
    const n=(Math.floor(val/pitch)+j)*pitch,h=108-29.7*(n-val)/pitch;
    if(h<27||h>199)continue;
    print(c,String(n),x,h,14,'#a5cad1','center');
   }
   c.fillStyle='#0d1318';c.fillRect(x-27,92,60,30);
   print(c,String(Math.round(val)),x+3,107,21,'#f0f2df','center');
   print(c,units[i],x+1,18,12,'#67cad6','center');
  }
  print(c,'HDG   '+String(heading).padStart(3,'0')+'°',101,234,20,'#e1e8e2','center');
  print(c,(s.climb>=0?'+':'')+s.climb.toFixed(1)+' m/s',306,234,19,'#6fdada','center');
  c.fillStyle='#163c43';c.fillRect(412,7,387,246);
  c.save();c.translate(543,129);
  disc(c,0,0,108,'#133235','#88aa96',2.8);disc(c,0,0,53,null,'#325958',1.4);
  c.save();c.beginPath();c.arc(0,0,106,0,TAU);c.clip();c.rotate(-s.heading);
  if(s.campus)nav??=navigation();
  if(s.campus&&nav){
   nav(c,s);
  }else{
  c.translate(-s.x*.027,-s.z*.027);
  for(let i=-6;i<7;i++){
   const path=[];
   for(let j=-140;j<150;j+=3){
    const r=j*.047+i*.38;
    path.push([j*2,Math.cos(r)*22+Math.sin(r*.6)*12+i*42]);
   }
   stroke(c,path,'#2c5651',1.5);
  }
  stroke(c,[[0,23],[0,-23]],'#e5e8e8',2.51);
  disc(c,0,0,29,null,'#73aa91',1.46);
  }
  c.restore();
  if(s.campus){c.setLineDash([5,5]);stroke(c,[[0,-17],[0,-93]],'#d0dc91',1);c.setLineDash([])}
  stroke(c,[[0,-14],[0,9],[-4,12],[4,12],[0,9]],'#f0d059',3.46);
  stroke(c,[[-13,1],[0,-3],[13,1]],'#efd359',2.87);
  c.rotate(-s.heading);
  for(let i=0;i<12;i++){
   const v=i%3?'':('NESW')[i/3];print(c,v,0,-94,16,'#dcf1e8','center');c.rotate(TAU/12);
  }
  c.restore();
  for(let [j,[tag,value]]of [
   ['TAS',s.v.toFixed(1)+' m/s'],['ALT',Math.round(s.y)+' m'],['BANK',Math.round(s.bank*deg)+'°'],
   ['LOAD',s.load.toFixed(2)+' g'],['PWR',Math.round(s.power/1000)+' kW']
  ].entries()){
   print(c,tag,668,28+j*44,12,'#98b6b3');print(c,value,668,47+j*44,18,'#e4f7ed');
  }
  if(s.airport){
   c.fillStyle='#102a34';c.fillRect(660,174,139,77);
   print(c,'襟翼  '+Math.round(s.flap)+'°',667,187,15,'#a6dbdf');
   print(c,s.phase==='touch'||s.phase==='halt'?'滑行  '+Math.round(s.run)+' m':'油门  '+Math.round(100*s.throttle)+'%',667,209,15,'#a6dbdf');
   print(c,s.abort||phaseName(s),667,235,17,s.abort?'#ffaf68':'#ffdc8c');
  }else if(s.rejoin>0)print(c,'重新进场',667,239,14,'#f8d18f');
  else if(s.warning)print(c,'拉起  ↑',667,239,16,'#ff814a');
  else if(s.assist)print(c,s.assist>0?'高度保护':'高度保持',667,239,14,'#f8d18f');
  t.map.needsUpdate=true;
 }
 return {dials,display};
}

