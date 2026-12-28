import layout from './layout.json';
import routes from './route.json';
// Preserve the surveyed centre lines across narrow handrail buffers in the 64 cm routing grid.
export function pathHints(k){
 const ramps=[];
 const ramp=k.ramp;
 k.ramp=(x,z,u,v,w,a,b)=>{ramps.push({x,z,u,v,w,a,b});ramp(x,z,u,v,w,a,b)};
 k.out.pathHints=({field,heights,x0,z0,nx,nz,step})=>{
   function mark(x,z,u,v,r,a,b,cost,allow){
      let dx=u-x,dz=v-z,len=dx*dx+dz*dz;
      let ax=Math.ceil((Math.min(x,u)-r-x0)/step),az=Math.ceil((Math.min(z,v)-r-z0)/step);
      let bx=Math.floor((Math.max(x,u)+r-x0)/step),bz=Math.floor((Math.max(z,v)+r-z0)/step);
      for(let j=az;j<=bz;j++)for(let i=ax;i<=bx;i++){
         const index=i+j*nx;if(!allow&&field[index]===0)continue;
         let X=x0+step*i-x,Z=z0+step*j-z,t=len?Math.max(0,Math.min(1,(X*dx+Z*dz)/len)):0;
         if((X-dx*t)**2+(Z-dz*t)**2>r*r)continue;
         if(a!==null)heights[index]=Math.round(100*(a+(b-a)*t));
         field[index]=cost
      }
   }
   for(let l of Object.values(routes.paths))for(let j=1;j<l.length;j++)mark(...l[j-1],...l[j],.512,null,null,10,false);
   for(let d of layout.decks)mark(d.x,d.z,d.x,d.z,d.r-.15,d.ground+.117,d.ground+.117,10,false);
   for(let r of ramps)mark(r.x,r.z,r.u,r.v,.519,r.a,r.b,10,true);
 }
}
