// Ideal hydraulics and small-deflection beam examples. Display units are SI.
export const g=9.80665;
export const taps=[.046,.038,.029,.025,.036,.046];
export function waterStep(state,dt){
 let target=[.293,.614,.931,1.183][state.speed]*.001;
 state.flux+=(target-state.flux)*(1-Math.exp(-dt*3.92));
 state.valve+=(state.speed-state.valve)*(1-Math.exp(-dt*5.7));
 const q=state.flux;
 state.speeds=taps.map(d=>4*q/(Math.PI*d*d));
 const ref=state.speeds[0]**2;
 const n=Math.max(1,Math.ceil(dt*120)),h=dt/n;
 for(let i=0;i<taps.length;i++){
  const z=.449+(ref-state.speeds[i]**2)/(2*g);
  state.targets[i]=z;
  for(let j=0;j<n;j++){
   state.vertical[i]+=((z-state.levels[i])*56.371-5.436*state.vertical[i])*h;
   state.levels[i]+=state.vertical[i]*h;
  }
 }
 return state;
}
export function waterTable(){
 const s={speed:1,flux:.000614,valve:1,speeds:[],targets:Array(6).fill(0),vertical:Array(6).fill(0),levels:Array(6).fill(.449)};
 waterStep(s,0);s.levels=s.targets.slice();return s;
}
export const length=1.36,young=69e9,width=.028;
export function moment(s){return width*s.thickness**3/12;}
export function deflection(s,x){
 const d=Math.max(0,length*.5-Math.abs(x));
 return s.force*d*(3*length*length-4*d*d)/(48*young*moment(s));
}
export function beamState(){return {massIndex:1,thickness:.008,v:0,force:15};}
export function beamStep(s,dt){
 // Damped motion of the loading mechanism. The bar follows the instantaneous
 // quasi-static deflection profile at the applied load.
 const n=Math.max(1,Math.ceil(dt*150)),h=dt/n;
 const target=15*s.massIndex;
 for(let j=0;j<n;j++){
   s.v+=(158.8*(target-s.force)-25.24*s.v)*h;s.force+=s.v*h;
 }
 return s;
}

