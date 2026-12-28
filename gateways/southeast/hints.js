import {axis} from './access.js';

// The path and asphalt in access.js are laid over the terrain's grass faces.
// Run after static obstructions and before the shared curb penalty.
export function southeastHints({field,heights,step,x0,z0,nx,nz}){
 const c=Math.cos(.61),s=Math.sin(.61);
 const i0=Math.max(1,Math.ceil((154-x0)/step)),i1=Math.min(nx-2,Math.floor((232-x0)/step));
 const j0=Math.max(1,Math.ceil((291-z0)/step)),j1=Math.min(nz-2,Math.floor((359-z0)/step));
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){
  const k=j*nx+i;
  if(!field[k])continue;
  const x=x0+i*step-199.88,z=z0+j*step-337.16;
  const u=x*c-z*s,v=x*s+z*c,offset=u-axis(v);
  // The two end cuts are oblique where the road meets the public streets.
  const road=offset>=-5.29&&offset<=5.65&&v>=-53.295-.29*u&&v<=15.84-.005*u;
  const frontage=v>=9.36&&v<=11.85&&((u>=-14.22&&u<=.41)||(u>=11.35&&u<=28.5));
  const booth=u>=11.35&&u<=15.15&&v>=-1.82&&v<=4.33;
  if(!road&&!frontage&&!booth)continue;
  const cost=road&&Math.abs(offset)<3.51?12:10;
  if(field[k]<=cost)continue;
  // Recover the local gradient from centimetre samples, including the steeper
  // side of a crest. Keep the original terrain cost at cliffs and large steps.
  const h=heights[k],dx=Math.max(Math.abs(heights[k-1]-h),Math.abs(heights[k+1]-h));
  const dz=Math.max(Math.abs(heights[k-nx]-h),Math.abs(heights[k+nx]-h));
  const grade=Math.hypot(dx,dz)/(100*step);
  if(grade>.91||dx>55||dz>55)continue;
  const graded=Math.round(cost*(1+(Math.max(0,grade-.05)*1.57)**2));
  field[k]=Math.min(field[k],graded)
 }
}
