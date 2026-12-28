import {shotInfo} from './camera.js';
// One continuous departure across the wide and the tighter crossing.
// The vehicle uses the route's speed/curve limits and full suspension.
// Sample a separate free-running pass. This keeps the location of the
// crossing independent of which preceding shots were assigned to this GPU.
export function crossingCoach(S,e){
 const f=S.D.shuttle,pass=f.fleet.find(o=>o.line===1&&o.index===0),returning=f.fleet.find(o=>o.line===2&&o.index===3);
 const keys=['s','dwell','docked','next','door','speed','accel','distance'];
 function remember(b){
  const v=keys.map(k=>b[k]);
  return ()=>{keys.forEach((k,i)=>b[k]=v[i]);f.at(b,b.s,true)}
 }
 const undo=remember(pass),back=remember(returning);
 const entry=pass.stops.findIndex(o=>o.name==='一号门');
 f.dock(pass,entry,0,true);
 pass.distance=.375;pass.door=0;
 f.dock(returning,returning.stops.findIndex(o=>o.name==='行政楼'),12,true);
 // Start the wide pass just after the doors close. 240 Hz thereafter,
 // with path distance interpolated for arbitrary shutter samples.
 const sample=()=>[pass.s,pass.speed,pass.accel,pass.distance];
 const offset=e.start-shotInfo('arrival').start+.296,hz=240;
 const frames=[sample()],other={fly:true},single=[pass];
 for(let i=0;i<hz*(offset+e.N/24+.35);i++){
  f.travel(pass,1/hz,other,single);frames.push(sample())
 }
 function act(t){
  const k=Math.max(0,(t+offset)*hz),i=Math.floor(k),x=k-i,a=frames[i],b=frames[i+1];
  const v=n=>a[n]+(b[n]-a[n])*x;
  pass.speed=v(1);pass.accel=v(2);pass.distance=v(3);
  f.at(pass,v(0))
 }
 act(0);
 return {act,reset(){undo();back()},read(){
  const dx=S.camera.position.x-pass.x,dz=S.camera.position.z-pass.z;
  return [returning.x,returning.z,pass.x,pass.z,pass.speed,Math.sin(pass.yaw)*dx-Math.cos(pass.yaw)*dz,Math.cos(pass.yaw)*dx+Math.sin(pass.yaw)*dz,S.camera.position.y-pass.y].map(v=>+v.toFixed(3))
 }}
}
