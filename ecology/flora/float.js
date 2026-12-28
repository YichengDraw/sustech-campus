import {reedFlow} from './reedFlow.js';
import {leafContact} from './contact.js';
// The centre of a floating leaf follows the small-scale surface. The pitch
// and roll of a leaf, unlike a specular normal, depend on its entire width.
// Evaluate after hydro has advanced, including when the eye is stationary.
export function floatingLeaves(T,D,sites){
 const reeds=reedFlow(T,D);
 const touch=leafContact(T,D,sites);
 const layers=[],stats={ms:0,samples:0,bodies:0};
 function add(kind,mesh,tier){
   if(tier===2||!['pad','bloom','fading','litter'].includes(kind))return;
   const items=[];const flex=new T.InstancedBufferAttribute(new Float32Array(mesh.instanceMatrix.count*4),4);
   flex.setUsage(T.DynamicDrawUsage);mesh.geometry.setAttribute('immersion',flex);
   const tie=new T.InstancedBufferAttribute(new Float32Array(mesh.instanceMatrix.count*4),4);
   tie.setUsage(T.DynamicDrawUsage);mesh.geometry.setAttribute('tether',tie);
   layers.push({mesh,items,kind,tier,flex,tie,dirty:false});
   return items;
 }
 function update(t){
   if(!D.hydro)return;
   const measure=typeof __DEV__!=='undefined'&&__DEV__,start=measure?performance.now():0;
   touch.update(t);reeds.update(t);
   let samples=0,bodies=0;
   const sample=D.hydro.sample;
   for(const layer of layers){
     const {mesh,items,kind,tier,flex,tie}=layer;
     if(!mesh.visible)continue;
     const M=mesh.instanceMatrix,A=M.array,bloom=kind==='bloom',fall=kind==='litter';
     let hi=0;
     for(let i=0;i<mesh.count;i++){
       const it=items[i];
       if(!it){flex.setXYZW(i,0,0,0,0);tie.setXYZW(i,0,0,0,0);continue}
       const [p,d]=it,k=p[9],offset=i*16;
       const f=1-Math.min(1,Math.max(0,(Math.sqrt(d)-8.8)/5.7));
       const q=touch.active.get(p),mx=q?q.x*f:0,mz=q?q.z*f:0;
       const x=p[0]+mx,z=p[2]+mz;
       const w=sample(x,z,k,t);if(!w)continue;
       samples++;bodies++;
       // Radius is the RMS span about the midrib in metres. A centered pair on
       // each axis suppresses waves shorter than a disk while retaining heave.
       let dx=-w.nx/w.ny,dz=-w.nz/w.ny,h=w.y,kx=0,kz=0;
       const r=(fall?.047:bloom?.051:.102)*Math.sqrt(p[3]*p[5]);
       if(d<28.1){
        const east=sample(x+r,z,k,t).y,west=sample(x-r,z,k,t).y;
        const south=sample(x,z+r,k,t).y,north=sample(x,z-r,k,t).y;
        dx=.5*(east-west)/r;dz=.5*(south-north)/r;
        const ex=.5*(east+west)-w.y,ez=.5*(south+north)-w.y;
        h+=Math.max(-.0022,Math.min(.0022,.144*(ex+ez)));
        const R2=1/(r*r);
        kx=Math.max(-.49,Math.min(.49,.61*ex*R2));kz=Math.max(-.49,Math.min(.49,.61*ez*R2));
        samples+=4;
       }else{
        dx*=.53;dz*=.53;
       }
       const slope=(bloom?.49:1.)*f/Math.sqrt(1+6.9*(dx*dx+dz*dz));
       dx*=slope;dz*=slope;
       // Minimal rotation mapping the up vector to the surface normal.
       // Unlike a simple shear this preserves all blade dimensions.
       const uy=1/Math.sqrt(1+dx*dx+dz*dz),ux=-dx*uy,uz=-dz*uy;
       const w0=1/(1+uy),a=1-w0*ux*ux,b=-w0*ux*uz,c=1-w0*uz*uz,C=p[6],S=p[7];
       A[offset]=(a*C-b*S)*p[3];A[offset+1]=(-ux*C+uz*S)*p[3];A[offset+2]=(b*C-c*S)*p[3];
       A[offset+4]=ux*p[4];A[offset+5]=uy*p[4];A[offset+6]=uz*p[4];
       A[offset+8]=(a*S+b*C)*p[5];A[offset+9]=(-ux*S-uz*C)*p[5];A[offset+10]=(b*S+c*C)*p[5];
       const contact=bloom?.003:fall?-.0011:.001*p[4]+.0011;
       A[offset+12]=x;A[offset+14]=z;
       A[offset+13]=p[1]+(h+contact-p[1])*f;
       // XYZ is the shift from the seed position. Signed inverse stem depth
       // follows botany.petiole. A negative sign marks a leaf with a wind-blown tip.
       const inverse=fall?0:bloom?tier?1/.36:1/.4966:tier?0:-1/.4276;
       tie.setXYZW(i,mx,A[offset+13]-p[1],mz,inverse);
       // Water remaining after a crest or an impact drains down the blade.
       // Keep the value on the site so culling and sorting cannot reassign it.
       const wet=Math.min(1,Math.max(Math.min(1,w.foam*1.12),Math.min(1,.74*(Math.abs(w.vy)-.137)),
         (p[10]||0)*Math.exp(-Math.max(0,t-(p[11]??t))*.424)));
       p[10]=wet;p[11]=t;
       flex.setXYZW(i,kx*f,kz*f,wet,w.y-A[offset+13]);
       hi=i+1;
     }
     if(hi||layer.dirty){
       M.clearUpdateRanges();M.addUpdateRange(0,mesh.count*16);M.needsUpdate=true;
       tie.clearUpdateRanges();tie.addUpdateRange(0,mesh.count*4);tie.needsUpdate=true;
       flex.clearUpdateRanges();flex.addUpdateRange(0,mesh.count*4);flex.needsUpdate=true;
     }
     layer.dirty=hi>0;
   }
   if(measure){stats.ms=performance.now()-start;stats.samples=samples;stats.bodies=bodies}
 }
 const api={add,update,stats,layers,reeds};
 if(typeof __DEV__!=='undefined'&&__DEV__)api.touch=touch;
 return api;
}
