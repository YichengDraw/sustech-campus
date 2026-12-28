// Plane cut of a sphere, a solid cylinder and an oriented rectangular solid.
// Distances in metres. The normal points toward air in the body's local frame.
// In each function zeta is the signed depth of the centre: positive underwater.
const pi=Math.PI;
export function sphereCap(r,zeta,n=[0,1,0]){
 let h=Math.max(0,Math.min(2*r,r+zeta)),volume=pi*h*h*(r-h/3);
 // first moment of the circular slices between -r and -r+h
 let q=volume>0?-pi*(h*(2*r-h))**2/(4*volume):0;
 return {plane:pi*h*(2*r-h),volume,full:4*pi*r**3/3,center:n.map(x=>x*q),height:h,extent:r}
}
export function boxCut(dims,zeta,n=[0,1,0]){
 let len=[],axes=[],weight=1,extent=0;
 const full=dims[0]*dims[1]*dims[2];
 for(let i=0;i<3;i++){
  let q=Math.abs(n[i])*dims[i];extent+=q*.5;
  if(q>1.e-7){len.push(q);axes.push(i);weight*=q}
 }
 if(zeta<=-extent||zeta>=extent)return {full,extent,plane:0,volume:zeta<0?0:full,center:[0,0,0]};
 // Integrate the half-cube by inclusion-exclusion on a simplex. Mirroring
 // the dry half avoids subtracting near-identical large polynomial terms.
 let k=len.length,area=0,section=0,moment=[0,0,0];
 for(let mask=0;mask<(1<<k);mask++){
  let sign=1,h=extent-Math.abs(zeta);
  for(let j=0;j<k;j++)if(mask&(1<<j)){h-=len[j];sign=-sign}
  if(h<=0)continue;
  let a=sign*(h**k)/(k===3?6:k===2?2:1);
  area+=a;section+=k*a/h;
  for(let j=0;j<k;j++)moment[axes[j]]+=a*(h/(k+1)/len[j]+((mask>>j)&1)-.5)
 }
 let f=Math.min(.5,Math.max(0,area/weight));
 if(zeta>0)f=1-f;
 let center=moment.map((v,i)=>f>1e-9?Math.max(-.5,Math.min(.5,v/(f*weight)))*Math.sign(n[i])*dims[i]:0);
 return {full,extent,plane:Math.max(0,section*full/weight),volume:f*full,center}
}
export function cylinderCut(h,r,zeta,n=[0,1,0]){
 const u=Math.hypot(n[0],n[2]),v=n[1],extent=Math.abs(v)*h/2+u*r,full=pi*r*r*h;
 if(Math.abs(zeta)>=extent)return {full,extent,plane:0,volume:zeta>0?full:0,center:[0,0,0]};
 if(u<1e-5){
  const height=Math.min(h,Math.max(0,zeta/Math.abs(v)+h*.5));
  return {full,extent,plane:pi*r*r/Math.abs(v),volume:pi*r*r*height,center:[0,(height-h)*.5*Math.sign(v),0]}
 }
 // Integrate exact circular segments only over the interval that cuts the
 // rim. A nearly upright cylinder can have a very narrow partial interval.
 const H=h*.5,tilt=Math.abs(v),s=v>=0?1:-1;
 const low=tilt<1.e-8?-H:Math.max(-H,Math.min(H,(zeta-u*r)/tilt));
 const high=tilt<1.e-8?H:Math.max(-H,Math.min(H,(zeta+u*r)/tilt));
 const delta=(high-low)/20;
 let volume=(low+H)*pi*r*r,ay=volume*(low-H)*.5,ac=0;
 for(let i=0;i<20;i++){
  let y=low+(i+.5)*delta,x=Math.max(-r,Math.min(r,(zeta-tilt*y)/u)),a=Math.sqrt(Math.max(0,r*r-x*x));
  let piece=(r*r*(Math.asin(x/r)+.5*pi)+x*a)*delta;
  volume+=piece;ac-=2/3*a*a*a*delta;ay+=y*piece
 }
 const f=volume>1e-16?1/volume:0;
 const segment=y=>{
  const x=Math.max(-r,Math.min(r,(zeta-tilt*y)/u));
  return r*r*Math.asin(x/r)+x*Math.sqrt(Math.max(0,r*r-x*x))
 };
 const plane=tilt<1e-7?2*h*Math.sqrt(Math.max(0,r*r-(zeta/u)**2))/u:(segment(-H)-segment(H))/tilt;
 return {full,extent,volume,plane,center:[ac*f*n[0]/u,s*ay*f,ac*f*n[2]/u]}
}

