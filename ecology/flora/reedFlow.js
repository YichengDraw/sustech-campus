// Emergent foliage only. The hydro solver has just updated the CPU-side spray
// and wave buffers. Read the surviving droplets; stone contacts take priority.
// This is a passive visual response, leaving water and rigid-body motion intact.
const reedKinds=new Set(['sedge','cattail','umbrella','penny','thalia','canna','pickerel']);
const bands=6;
function canopy(g){
 const a=g.attributes.position.array,ix=g.index.array;
 let h=0,r=0,weighted=0;
 for(let i=0;i<a.length;i+=3)h=Math.max(h,a[i+1]);
 const rows=Array.from({length:bands},()=>({r:.0009,x:0,y:0,z:0}));
 // Projected leaf area per height band, and effective mass at the tip
 // under the same cantilever mode as the shader. Dimensions in local metres.
 for(let i=0;i<ix.length;i+=3){
   const k=ix[i]*3,l=ix[i+1]*3,m=ix[i+2]*3;
   const u=a[l]-a[k],v=a[l+1]-a[k+1],w=a[l+2]-a[k+2];
   const x=a[m]-a[k],y=a[m+1]-a[k+1],z=a[m+2]-a[k+2];
   const X=Math.abs(v*z-w*y)*.5,Y=Math.abs(w*x-u*z)*.5,Z=Math.abs(u*y-v*x)*.5;
   const t=(a[k+1]+(v+y)/3)/h;if(t<=0)continue;
   const row=rows[Math.min(bands-1,t*bands|0)];
   row.x+=X;row.y+=Y;row.z+=Z;
   for(const j of [k,l,m])row.r=Math.max(row.r,a[j]**2+a[j+2]**2);
   weighted+=Math.sqrt(X*X+Y*Y+Z*Z)*(.5*t*t*(3-t))**2;
 }
 for(const b of rows){
   b.r=(Math.sqrt(b.r)+.018)**2;r=Math.max(r,b.r);
   const inv=2*bands/(Math.PI*h*b.r);
   b.x*=inv;b.y*=inv;b.z*=inv;
 }
 return {h,r,rows,weighted};
}
export function reedFlow(T,D){
 const layers=[],active=new Map();
 const stats={ms:0,hits:0,wet:0,peak:0,active:0};
 const measure=typeof __DEV__!=='undefined'&&__DEV__;
 let last,cloud;
 function add(kind,mesh){
   if(!reedKinds.has(kind))return;
   const items=[],shape=canopy(mesh.geometry);
   // Non-floating plants share the existing four-component vertex input.
   const attr=new T.InstancedBufferAttribute(new Float32Array(mesh.instanceMatrix.count*4),4);
   attr.setUsage(T.DynamicDrawUsage);mesh.geometry.setAttribute('immersion',attr);
   layers.push({mesh,items,shape,attr,used:0});return items;
 }
 function advance(t){
   const u=D.waterMats?.[0]?.material.uniforms;
   const patches=u?.ipPatch?.value,field=u?.ipLattice?.value?.image;
   if(!patches||!field)return;
   const dt=t-last;last=t;
   if(!(dt>=0&&dt<.35))active.clear();
   const step=dt>0&&dt<.35?dt:0;
   let live=false;
   for(const g of patches)if(g.w){live=true;break}
   if(!live&&!active.size&&!layers.some(l=>l.used))return;
   if(live&&!cloud)cloud=D.waterGroup?.children.find(m=>m.isPoints&&m.geometry.attributes.motion);
   const spray=live&&cloud?.visible?cloud.geometry:null;
   const xyz=spray?.attributes.position.array,motion=spray?.attributes.motion.array;
   const n=field.width,A=field.data;
   for(const layer of layers){
     const {mesh,items,shape,attr}=layer;
     const count=mesh.visible?mesh.count:0;
     if(layer.used)attr.array.fill(0,0,4*layer.used);
     let hi=0;
     for(let i=0;i<count;i++){
       const p=items[i],x=p[0],y=p[1],z=p[2],sx=p[3],sy=p[4],sz=p[5],c=p[6],s=p[7];
       const H=shape.h*sy;
       let q=active.get(p),dx=0,dz=0,ax=0,az=0,inside=false;
       for(let j=0;j<patches.length&&live&&step;j++){
         const g=patches[j];
         if(!g.w||y>g.z||y<g.z-.052)continue;
         const a=(x-g.x)*g.w,b=(z-g.y)*g.w;
         if(a<0||b<0||a>=n-1||b>=n-1)continue;
         // Bilinear slopes of hydro/impact/field, including the dry-cell mask.
         const m=4*((a|0)+(b|0)*n+j*n*n),f=a%1,h=b%1,o=m+4*n;
         dx+=(1-h)*((1-f)*A[m+1]+f*A[m+5])+h*((1-f)*A[o+1]+f*A[o+5]);
         dz+=(1-h)*((1-f)*A[m+2]+f*A[m+6])+h*((1-f)*A[o+2]+f*A[o+6]);
         inside=true;
       }
       if(inside&&spray){
         const width=shape.r*Math.max(sx*sx,sz*sz),mass=.0028+.34*shape.weighted*sy*Math.sqrt(sx*sz);
         for(let j=0;j<spray.drawRange.count;j++){
           const f=j*3,h=(xyz[f+1]-y)/H;
           if(h<=0||h>=1)continue;
           const mode=.5*h*h*(3-h),rx=xyz[f]-x-(q?q.x*mode:0),rz=xyz[f+2]-z-(q?q.z*mode:0);
           if(rx*rx+rz*rz>width)continue;
           const u=(c*rx-s*rz)/sx,v=(s*rx+c*rz)/sz;
           const row=shape.rows[h*bands|0],cover=1-(u*u+v*v)/row.r;
           if(cover<=0)continue;
           const k=j*4,vx=motion[k],vy=motion[k+1],vz=motion[k+2],r=motion[k+3];
           // Projected-area interception probability over one path segment.
           const a=row.x*(c*vx-s*vz)/sx,b=row.y*vy/sy,d=row.z*(s*vx+c*vz)/sz;
           const fraction=-Math.expm1(-step*cover*Math.sqrt(a*a+b*b+d*d));
           // Sphere mass, rho = 997.8 kg/m³. Scale by the modal lever arm.
           const force=4179.6*r*r*r*mode*fraction/(mass*step);
           ax+=force*vx;az+=force*vz;
           if(measure&&force>0)stats.hits++;
         }
       }
       if(!q&&(ax*ax+az*az>1e-6||dx*dx+dz*dz>1e-6)){
         q={x:0,z:0,vx:0,vz:0};active.set(p,q);
       }
       if(!q)continue;
       if(step){
         // Small gravity-wave acceleration plus the intercepted momentum.
         // Bending frequency, damping and wet leaf mass are visual estimates.
         const w=8.2+3.2/Math.sqrt(H+.13),d=4.7,k=w*w+d*d;
         const e=Math.exp(-d*step),a=Math.cos(w*step)*e,b=Math.sin(w*step)*e/w;
         const X=(ax-9.81*dx)/k,Z=(az-9.81*dz)/k,rx=q.x-X,rz=q.z-Z;
         q.x=X+(a+d*b)*rx+b*q.vx;q.z=Z+(a+d*b)*rz+b*q.vz;
         q.vx=(a-d*b)*q.vx-k*b*rx;q.vz=(a-d*b)*q.vz-k*b*rz;
         const len=Math.hypot(q.x,q.z),max=Math.min(.135,H*.21);
         if(len>max){
           const a=q.x/len,b=q.z/len,out=Math.max(0,a*q.vx+b*q.vz);
           q.x=a*max;q.z=b*max;q.vx-=a*out;q.vz-=b*out;
         }
         if(measure){if(inside)stats.wet++;stats.peak=Math.max(stats.peak,Math.min(len,max))}
       }
       q.t=t;
       if(q.x*q.x+q.z*q.z<2e-9&&q.vx*q.vx+q.vz*q.vz<1e-6){
         active.delete(p);continue;
       }
       attr.setXYZW(i,(c*q.x-s*q.z)/sx,(s*q.x+c*q.z)/sz,-1/shape.h,-.6*(q.x*q.x+q.z*q.z)/(H*sy));
       hi=i+1;
     }
     if(hi||layer.used){
       attr.clearUpdateRanges();attr.addUpdateRange(0,4*Math.max(hi,layer.used));attr.needsUpdate=true;
     }
     layer.used=hi;
   }
   for(const [p,q] of active)if(q.t!==t)active.delete(p);
 }
 function update(t){
   if(!measure){advance(t);return}
   const start=performance.now();stats.peak=stats.wet=stats.hits=0;
   advance(t);stats.ms=performance.now()-start;stats.active=active.size;
 }
 const api={add,update};
 if(measure)Object.assign(api,{layers,active,stats});
 return api;
}
