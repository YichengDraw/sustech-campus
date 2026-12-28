import {evenly,moon,wideBeam,gap} from './course.js';
export function bridgeLanterns(k,r){
 let j=0;
 for(let d of evenly(8,r.L-11,r.k===moon?59.81:61.72)){
   if(r.arcs.some(c=>gap(c,d)<11.05))continue;
   if(r.k!==moon&&d>416&&d<437)d=412.88;
   const side=1;
   let {x,z,yaw}=r.basis(d),u=r.edge(d,side)+.08*side;
   let p=(off,h,along=0)=>r.at(d+along,u-side*off,h),tone=j%3===0?0x65584e:0x5c534c;
   k.nearby(x,z,'base',()=>{
      k.beam('paint',p(0,-.301),p(0,4.153),.087,tone,.81,10);
      k.beam('enamel',p(0,3.93),p(.771,3.93),.038,0x6d6662);
      k.beam('enamel',p(.771,3.946),p(.771,3.819),.039,0x6f675d);
      k.shape('enamel','cyl0.584',p(.771,3.724),[.132,.196,.132],0x625b55);
      k.shape('led','cyl1',p(.771,3.617),[.113,.023,.113],0xf9ead0)
   });
   k.nearby(x,z,'fix',()=>{
      k.shape('web','box',p(.036,-.155),[.242,.317,.196],0x777f80,yaw);
      for(let h of [.208,.392,3.826,4.032])k.beam('rivets',p(0,h),p(0,h+.022),h<1?.094:.084,0xa29889);
      k.beam('rivets',p(.141,3.91),p(0,3.781),.013,0x787064);
      for(let s of [-1,1])k.shape('rivets','cyl1_6',p(.061,-.029,s*.084),[.024,.027,.024],0x8f887d)
   });
   let source=p(.771,3.447);
   k.out.lights.push({x:source[0],y:source[1],z:source[2],intensity:26,radius:8.3,c:0xffe2b8,aim:p(1.756,.063),cone:.338,inner:.756});
   j++
 }
}
export function pathHints(k){
 // The outdoor planner has a single-layer height grid. At the two overpasses
 // the path follows the upper walk. The physics world keeps both levels.
 k.out.pathHints=({field,heights,x0,z0,nx,nz,step})=>{
   const set=(a,b,r,w,floor)=>{
     let dx=b[0]-a[0],dz=b[1]-a[1],l=dx*dx+dz*dz;
     const x1=Math.ceil((Math.min(a[0],b[0])-r-x0)/step),x2=Math.floor((Math.max(a[0],b[0])+r-x0)/step);
     const z1=Math.ceil((Math.min(a[1],b[1])-r-z0)/step),z2=Math.floor((Math.max(a[1],b[1])+r-z0)/step);
     for(let j=z1;j<=z2;j++)for(let i=x1;i<=x2;i++){
       if(i<1||j<1||i>=nx-1||j>=nz-1)continue;
       const x=x0+i*step-a[0],z=z0+j*step-a[1],idx=i+j*nx;
       const t=Math.max(0,Math.min(1,(x*dx+z*dz)/l));
       if((x-t*dx)**2+(z-t*dz)**2>r*r)continue;
       if(floor)heights[idx]=Math.round((a[2]+(b[2]-a[2])*t)*100);
       if(floor||field[idx])field[idx]=w
     }
   };
   for(const f of k.out.routes){
     const p=f.points;
     for(let j=1;j<p.length;j++)set(p[j-1],p[j],f.bridge?1.236:.805,10,f.bridge)
   }
 }
}
