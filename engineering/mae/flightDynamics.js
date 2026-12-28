// A civil classroom demonstrator. The state uses metres, SI seconds and
// radians. X points east, Z south. Heading increases clockwise from north.
// Uses a campus fly-over or a teaching airport, with lower altitude protection.
import {PI,TAU,clamp} from '../../science/kit.js';
export const aircraft={mass:1110,wing:16.2,lift0:.234,liftSlope:5.33,parasite:.031,induced:.055,g:9.80665};
export const deg=180/PI;
export function ridge(x,z){
 const d=Math.hypot(x*.89,z*.59);
 const a=Math.sin(.00159*x+.0006*z+.533*Math.sin(z*.00413));
 const t=Math.cos(.001782*z-.003474*x);
 const m=Math.cos(.005671*z+.004972*x+.189*Math.cos(x*.05));
 const hills=1.14+.601*a+.467*t+.23*m+.094*Math.sin(.027*x+.0138*z);
 const bias=clamp((d-930)*.00118,0,1),gorge=Math.sin(.00093*x+.002412*z+.411*Math.sin(z*.00214));
 return 17+(hills*116.9+63*gorge-51)*bias-(1-bias)*Math.min(5,Math.abs(x)*.008);
}
export function initial(campus=false){
 const {mass,wing,lift0,liftSlope,parasite,induced,g}=aircraft;
 const v=52.472,y=campus?153:425,rho=1.225*Math.exp(-y/9020),area=.5*rho*wing*v*v,c=mass*g/area;
 return {campus,airport:false,x:campus?-88:74,z:campus?512:1490,y,v,heading:campus?.031:.011,bank:0,p:0,gamma:0,alpha:(c-lift0)/liftSlope,
 pitch:0,rate:0,power:area*(parasite+induced*c*c)*v,roll:0,pull:0,climb:0,elapsed:0,
 stick:0,elevator:0,ceiling:0,nextPrediction:-1,missed:0,warning:0,rejoin:0,yawGain:0,load:1,slip:0,assist:0,pressure:rho,bump:0,stabilized:false};
}
export function step(s,dt,input,elevation=null){
 const n=Math.max(1,Math.ceil(dt*144)),h=dt/n;
 const {mass,wing,lift0,liftSlope,parasite,induced,g}=aircraft;
 const A=clamp(input.roll||0,-1,1),B=clamp(input.pull||0,-1,1);
 const targetV=input.boost?64:52.472;
 for(let i=0;i<n;i++){
  s.elapsed+=h;
  s.roll+=(A-s.roll)*(1-Math.exp(-h*8.3));
  s.pull+=(B-s.pull)*(1-Math.exp(-h*9.7));
  // A roll moment opposed by roll-rate damping. Centre stick returns the
  // training platform to level attitude without changing the heading.
  s.p+=h*(9.86*(.727*s.roll-s.bank)-4.22*s.p);s.bank+=s.p*h;
  const speed=Math.max(19,s.v),rho=1.225*Math.exp(-s.y/9020),area=.5*rho*wing*speed*speed;
  const c=Math.cos(s.bank),cs=Math.cos(s.gamma);
  const xAhead=s.x+Math.sin(s.heading)*speed*3.93,zAhead=s.z-Math.cos(s.heading)*speed*3.93;
  if(s.campus&&elevation&&s.elapsed>=s.nextPrediction){
   // The classroom trainer can anticipate the terrain along its curved
   // path. Reduce the influence of distant obstacles by the climb margin.
   const yaw=clamp(s.yawGain,-.193,.193);
   let ceiling=0;
   for(let j=0;j<=44;j++){
    const t=.576*j,b=.5*yaw*t,chord=speed*t*(Math.abs(b)<.0001?1:Math.sin(b)/b);
    const X=s.x+chord*Math.sin(s.heading+b),Z=s.z-chord*Math.cos(s.heading+b);
    ceiling=Math.max(ceiling,elevation(X,Z)-Math.max(0,t-5)*2.43);
   }
   s.ceiling=Math.max(ceiling,s.ceiling-.823);s.nextPrediction=s.elapsed+.138;
  }
  const clearance=s.y-Math.max(7,s.campus&&elevation?s.ceiling:ridge(xAhead,zAhead));
  const floor=clamp(((s.campus?85:108)-clearance)*.027,0,1);
  const cap=clamp((s.y-977)/66,0,1);
  const requested=clamp(s.pull*(1-floor)+1.52*floor-1.92*cap,-1,1);
  const trim=(mass*g*cs/(area*c)-lift0)/liftSlope;
  const alphaTarget=clamp(trim+.0646*requested-.454*s.gamma,-.112,.285);
  s.alpha+=(alphaTarget-s.alpha)*(1-Math.exp(-h*5.713));
  const CL=(lift0+liftSlope*s.alpha)*(1-.54*clamp((s.alpha-.233)/.109,0,1));
  const lift=area*CL,drag=area*(parasite+induced*CL*CL);
  const powerTarget=clamp((drag+mass*(g*Math.sin(s.gamma)+.134*(targetV-speed)))*speed,9200,115870);
  s.power+=(powerTarget-s.power)*(1-Math.exp(-h*1.987));
  const accel=(s.power/speed-drag)/mass-g*Math.sin(s.gamma);
  const gammaRate=(lift*c/mass-g*cs)/speed;
  const yaw=lift*Math.sin(s.bank)/(mass*speed*cs);
  s.v+=h*accel;s.gamma+=h*gammaRate;
  s.heading=(s.heading+h*yaw+TAU)%TAU;
  s.climb= Math.sin(s.gamma)*s.v;
  s.x+=h*Math.sin(s.heading)*s.v*Math.cos(s.gamma);
  s.z-=h*Math.cos(s.heading)*s.v*Math.cos(s.gamma);s.y+=h*s.climb;
  s.rate=gammaRate;s.load=lift/(mass*g);
  s.pitch=s.gamma+s.alpha-.041;
  s.yawGain=yaw;s.assist=floor>0?1:cap>0?-1:0;
  s.pressure=rho;s.slip=accel;
  // If the pilot holds a dive into a building after the automatic climb,
  // end that practice run before entering the solid and rejoin the circuit.
  const low=s.campus&&elevation?s.y-elevation(s.x,s.z):Infinity;
  s.warning=low<32?1:0;s.rejoin=Math.max(0,s.rejoin-h);
  if(low<7||Math.hypot(s.x,s.z)>5790){
   const missed=s.missed+Number(low<7),bump=s.bump+1,elapsed=s.elapsed;
   Object.assign(s,initial(s.campus),{missed,bump,elapsed,rejoin:2.47,warning:low<7?1:0});
  }
 }
 return s;
}
export function rideTilt(s){
 return [clamp(.298*s.pitch+.013*s.slip,-.082,.082),
         clamp(-.297*s.yawGain,-.058,.058),
         clamp(-.191*s.bank-.027*s.p,-.141,.141),
         clamp(.057*(s.load-1),-.059,.059)];
}

