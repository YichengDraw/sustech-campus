import {D,T,V,rad,PI,TAU,X,Z,signal as U,clamp,lerp,smooth} from './base.js';

// Shenzhen local standard time. Solar declination & equation of time use
// NOAA General Solar Position Calculations, fractional year for 2026.
const lat=Z*rad,sl=Math.sin(lat),cl=Math.cos(lat);
const C=Math.cos,S=Math.sin;
export function solarPosition(hr,day){
 const g=TAU*(day-1+(hr-12)/24)/365;
 let eq=229.18*(.000075+.001868*C(g)-.032077*S(g)-.014615*C(2*g)-.040849*S(2*g));
 let dec=.006918-.399912*C(g)+.070257*S(g)-.006758*C(2*g)+.000907*S(2*g)-.002697*C(3*g)+.00148*S(3*g);
 const h=(hr*15+(eq+4*X-480)*.25-180)*rad;
 return {sx:-C(dec)*S(h),sy:sl*S(dec)+cl*C(dec)*C(h),sz:sl*C(dec)*C(h)-cl*S(dec)}
}
export const skies=[
 {name:'晴',cloud:.052,wet:0,mm:0,level:2,bearing:236,vis:15},
 {name:'阴',cloud:.938,wet:0,mm:0,level:3,bearing:62,vis:7.5},
 {name:'雨',cloud:.904,wet:.43,mm:17,level:4,bearing:141,vis:2.35},
 {name:'多云',cloud:.493,wet:0,mm:0,level:3,bearing:183,vis:10.5},
 {name:'晨雾',cloud:.48,wet:.21,mm:0,level:1,bearing:15,vis:.54},
 {name:'雷雨',cloud:.99,wet:.84,mm:62,level:6,bearing:108,vis:.88}
];
// Representative mean winds between Beaufort interval bounds, in m/s.
const speeds=[0,.9,2.4,4.4,6.7,9.35,12.3,15.5,18.95,22.6,26.45,30.5,34.8];
const names=['北','东北偏北','东北','东北偏东','东','东南偏东','东南','东南偏南','南','西南偏南','西南','西南偏西','西','西北偏西','西北','西北偏北'];
export const windName=bearing=>names[Math.round(bearing/22.5)%16]+'风';
export function monthDay(day){
 let d=new Date(Date.UTC(2026,0,day));
 return (d.getUTCMonth()+1)+' 月 '+d.getUTCDate()+' 日'
}
export const windSpeed=level=>speeds[level];
export function installWeather(w){
 let windTarget=new T.Vector2(),windNow=new T.Vector2(),start=true,connected=false;
 Object.assign(w,{
  day:273,skyID:0,windLevel:2,bearing:236,visibility:15,rate:0,windManual:false,airSpeed:2.4,flash:0,
  setDay(x){this.day=clamp(Math.round(x),1,365);this.update(0,0,true)},
  setWind(level,bearing=this.bearing,manual=true){
   this.windLevel=clamp(Math.round(level),0,12);this.bearing=((+bearing%360)+360)%360;
   this.windManual=manual;
   if(D.hydro?.setWind){D.hydro.setWind(this.windLevel,this.bearing);connected=true}
   sync(this);return this.airSpeed
  },
  setRate(mm){
   this.rate=clamp(mm,0,100);
   this.rain=this.rate===0?0:Math.min(1,Math.pow(this.rate/66,.457));
  },
  setWeather(id){
   let s=skies[id]||skies[0];this.skyID=skies.indexOf(s);
   this.cloud=s.cloud;this.visibility=s.vis;this.wet=Math.max(s.wet,this.wet);this.setRate(s.mm);
   if(!this.windManual)this.setWind(s.level,s.bearing,false);
   this.update(0,0,true)
  },
  resetWind(){const s=skies[this.skyID];this.setWind(s.level,s.bearing,false)},
  climateStep(dt,t){
   if(!connected&&D.hydro?.setWind)this.setWind(this.windLevel,this.bearing,this.windManual);
   let storm=this.skyID===5&&this.rate>4;
   const phase=(t+28)%53.37;
   const pulse=(start,duration)=>Math.exp(-Math.pow((phase-start)/duration,2)*.5);
   this.flash=storm?(.28*pulse(4.85,.23)+.74*pulse(22.98,.146)+.32*pulse(39.33,.27)):0;
   U.lightning.value=this.flash;
   const gust=1+.103*Math.sin(t*.972+.2)+.086*Math.sin(t*.361)+.06*Math.sin(t*1.75+1.5);
   windNow.lerp(windTarget,1-Math.exp(-1.06*dt));
   U.windDir.value.copy(windNow);
   const speed=windNow.length();
   if(speed>.0001)U.windDir.value.multiplyScalar(1/speed);
   else U.windDir.value.set(-S(this.bearing*rad),C(this.bearing*rad));
   U.wind10.value=speed;U.gust.value=gust;
   U.windFlow.value.addScaledVector(windNow,dt*gust);
   U.wind.value=clamp((Math.sqrt(speed)*.586+.022*speed)*gust,0,4.54);
   U.airVis.value=this.visibility*1000;
   U.rainRate.value=this.rate
  }
 });
 function sync(w){
  w.airSpeed=D.hydro?.wind?.speed??speeds[w.windLevel];
  let a=rad*w.bearing;
  windTarget.set(-S(a)*w.airSpeed,C(a)*w.airSpeed);
  if(start){windNow.copy(windTarget);start=false}
 }
 w.cueWind=t=>{
  windNow.copy(windTarget);U.windFlow.value.copy(windNow).multiplyScalar(t);
  w.climateStep(0,t);
 };
 w.setWeather(0)
}
