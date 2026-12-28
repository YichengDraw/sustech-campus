import {knots} from './riverTrack.js'
export const runtime=96
const arc=(a,b,t)=>{const s=Math.max(0,Math.min(1,(t-a)/(b-a)));return s*s*(3-2*s)}
export function flightPath(t){
 const z=Math.max(.00001,Math.min(knots.length-1.00001,t*8)),i=Math.floor(z),s=z-i
 const a=knots[Math.max(0,i-1)],b=knots[i],c=knots[i+1],d=knots[Math.min(knots.length-1,i+2)];
 const [x,y,v,yaw,pitch,fov,roll,logR]=b.map((p,j)=>{
   const q=c[j],m=i?(q-a[j])*.5:q-p,n=(d[j]-p)*.5
   return p+s*(m+s*(3*(q-p)-2*m-n+s*(2*(p-q)+m+n)))
 })
 const r=Math.exp(logR),rh=r*Math.cos(pitch)
 return {eye:[x,y,v],at:[x+Math.sin(yaw)*rh,y+Math.sin(pitch)*r,v-Math.cos(yaw)*rh],
  roll,yaw,pitch,fov,focus:r,stop:5.61-.91*arc(57,72,t),hour:9.284,weather:0,wind:2,bearing:155,day:265,
  exposure:-.27+.235*arc(0,23,t)+.119*arc(31,48,t)+.233*arc(59,65,t)-.188*arc(83,87,t),
  white:[1.012,1,.989],travel:t/runtime}
}
export function directDoors(S){
 const {D,player}=S,w=player.world;
 const room=D.classes.find(c=>c.code==='106'&&c.school==='sj');
 const gate=D.doors.find(o=>o.label==='智华教学楼正门');
 const schedule=[[gate,60.93],[room.doors[0],81.596]]
 const orig=schedule.map(([leaf])=>leaf.open)
 let last=-1
 function set(leaf,target,silent=false){if(leaf.open!==target)w.toggle(leaf,silent)}
 function seek(t){
  for(const [leaf,start] of schedule){
   if(t<start+.81){set(leaf,false,true);w.advanceDoors(1,leaf)}
   if(t>=start){set(leaf,true,true);w.advanceDoors(Math.min(1,t-start),leaf)}
  }
  last=t
 }
 seek(0);
 return {seek,act(t,dt){
  let lag=0
  for(const [leaf,start]of schedule){
   set(leaf,t>=start)
   if(t>=start)lag=Math.max(lag,t-Math.max(start,last)-dt)
  }
  if(lag>.032)w.advanceDoors(lag)
  last=t
 },reset(){
   schedule.forEach(([leaf],i)=>{set(leaf,orig[i],true);w.advanceDoors(1,leaf)})
 }}
}
