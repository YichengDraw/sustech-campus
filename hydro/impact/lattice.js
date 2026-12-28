// Local, finite-depth free surface on a 9-point wet-cell graph.
// Its Neumann walls keep the flux across dry faces zero. The two-cell diagonal
// fluxes also close at corners so fluid cannot leak between disconnected pools.
export const N=96,L=N*N,DT=1/32,order=16;
const G=9.81;
const buf=()=>new Float32Array(L);
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export function coefficients(dx,depth){
 // Chebyshev interpolation in the spectrum of P=I-3*Laplacian/8.
 // -4 sin²(k dx / 2) is the axial stencil symbol. Use the low-k series
 // of its inverse, bounded at the diagonal Nyquist mode.
 const out=new Float64Array(order+1);
 for(let j=0;j<=order;j++){
   let theta=j*Math.PI/order,lambda=(1-Math.cos(theta))*(8/3);
   let k=Math.sqrt(lambda)*(1+lambda*(1/24+lambda*(3/640+5*lambda/7168)))/dx;
   const omega=Math.sqrt((G+.000073*k*k)*k*Math.tanh(depth*k));
   // Exact undamped time recursion h(t+dt) + h(t-dt) = 2 cos(w dt) h(t)
   const response=2*(Math.cos(omega*DT)-1)/DT;
   for(let i=1;i<=order;i++)out[i]+=response*Math.cos(theta*i)*(j&&j<order?2:1)/order
 }
 out[order]*=.5;
 return out
}
function makeMask(water,solids,x,z,dx,y,mask){
 // Scan-line rasterisation with even/odd holes. Union adjacent water polygons
 // sharing the same level rather than introducing walls on tile boundaries.
 mask.fill(0);
 for(const k of water){
   if(Math.abs(k.y-y)>.02)continue;
   if(k.b&&(x+N*dx<k.b.minx||x>k.b.maxx||z+N*dx<k.b.minz||z>k.b.maxz))continue;
   const rows=Array.from({length:N},()=>[]);
   for(const r of k.rings)for(let i=0,j=r.length-1;i<r.length;j=i++){
     const [a,b]=r[i],[u,v]=r[j];
     let start=Math.max(1,Math.ceil((Math.min(b,v)-z)/dx)),end=Math.min(N-1,Math.ceil((Math.max(b,v)-z)/dx));
     for(let m=start;m<end;m++)rows[m].push(Math.ceil((a+(u-a)*(z+m*dx-b)/(v-b)-x)/dx))
   }
   for(let m=1;m<N-1;m++){
     const r=rows[m].sort((a,b)=>a-b);
     for(let i=1;i<r.length;i+=2){
       let a=Math.max(1,r[i-1]),b=Math.min(N-1,r[i]);if(a<b)mask.fill(1,m*N+a,m*N+b)
     }
   }
 }
 for(const o of solids){
   const [a,h,b]=o.center,angle=o.yaw||0,c=Math.cos(angle),s=Math.sin(angle);
   if(Math.abs(h-y)>(o.size?.[1]??o.cylinder[0])*.5+.015)continue;
   const r=o.cylinder?.[1]??Math.hypot(o.size[0],o.size[2])*.5;
   if(a+r<x||a-r>x+N*dx||b+r<z||b-r>z+N*dx)continue;
   for(let j=Math.max(1,Math.floor((b-r-z)/dx));j<=Math.min(N-2,(b+r-z)/dx);j++)
    for(let i=Math.max(1,Math.floor((a-r-x)/dx));i<=Math.min(N-2,(a+r-x)/dx);i++){
      const u=x+i*dx-a,v=z+j*dx-b;
      if(o.cylinder?u*u+v*v<r*r:Math.abs(u*c-v*s)<o.size[0]*.5&&Math.abs(u*s+v*c)<o.size[2]*.5)mask[j*N+i]=0
    }
 }
}
export function lattice(water,solids){
 let h=buf(),vel=buf(),a=buf(),b=buf(),tmp=buf(),dv=buf(),damp=buf(),mask=new Uint8Array(L),coeff;
 // All eight neighbors of interior nodes are wet, so the hot loop needs no
 // wet/dry condition. Store the reflecting neighbor stencil only at shores.
 const core=new Int32Array(L),faces=new Int32Array(L*9),seen=new Uint8Array(L);
 let count=0,edge=0;
 const tint=buf(),ux=buf(),uz=buf();
 let bubbly=0;
 const grid={h,vel,mask,set,step,inject,copy,ends:-1};
 for(let i=0;i<L;i++){
   const x=i%N,z=(i/N)|0,pad=Math.min(x,z,N-1-x,N-1-z);
   damp[i]=Math.exp(-DT*(.86+31*Math.max(0,1-pad/14)**3))
 }
 function set(sheet,X,Z,dx,keep=false){
   let x=Math.round(X/dx)*dx-N*.5*dx,z=Math.round(Z/dx)*dx-N*.5*dx;
   if(keep){
     let u=Math.round((x-grid.x)/dx),v=Math.round((z-grid.z)/dx);
     tmp.fill(0);dv.fill(0);a.fill(0);b.fill(0);
     const scratch=buf();
     for(let j=0;j<N;j++)for(let i=0;i<N;i++){
       if(i+u<0||i+u>=N||j+v<0||j+v>=N)continue;
       const m=i+j*N,f=m+u+N*v;tmp[m]=h[f];dv[m]=vel[f];a[m]=tint[f];b[m]=ux[f];scratch[m]=uz[f]
     }
     h.set(tmp);vel.set(dv);tint.set(a);ux.set(b);uz.set(scratch)
   }else{h.fill(0);vel.fill(0);tint.fill(0);ux.fill(0);uz.fill(0);bubbly=0}
   Object.assign(grid,{x,z,y:sheet.y,dx});
   makeMask(water,solids,x,z,dx,sheet.y,mask);
   coeff=coefficients(dx,sheet.depth??1.45);
   count=edge=0;a.fill(0);b.fill(0);tmp.fill(0);dv.fill(0);
   for(let i=0;i<L;i++){
    if(!mask[i]){h[i]=vel[i]=tint[i]=ux[i]=uz[i]=0;continue}
    let w=mask[i-1],e=mask[i+1],n=mask[i-N],s=mask[i+N];
    if(w&&e&&n&&s&&mask[i-N-1]&&mask[i-N+1]&&mask[i+N-1]&&mask[i+N+1]){core[count++]=i;continue}
    faces[edge++]=i;
    faces[edge++]=w?i-1:i;faces[edge++]=e?i+1:i;
    faces[edge++]=n?i-N:i;faces[edge++]=s?i+N:i;
    faces[edge++]=w&&n&&mask[i-N-1]?i-N-1:i;faces[edge++]=e&&n&&mask[i-N+1]?i-N+1:i;
    faces[edge++]=w&&s&&mask[i+N-1]?i+N-1:i;faces[edge++]=e&&s&&mask[i+N+1]?i+N+1:i
   }
 }
 function inject(x,z,radius,amp,foam=0,vx=0,vz=0){
   // A pressure pulse with a circular return flow. Renormalise after clipping
   // on the bank so even a shore entry injects zero net surface volume.
   const {dx}=grid,X=(x-grid.x)/dx,Z=(z-grid.z)/dx,w=Math.max(.55*radius/dx,1.08);
   // Grow through wet cells only. A narrow pier may bisect the footprint.
   let seed=Math.round(X)+Math.round(Z)*N;
   if(!mask[seed])return;
   let n=1,ws=0,weighted=0;
   tmp[0]=seed;seen[seed]=1;
   for(let i=0;i<n;i++){
     const k=tmp[i],d=((k%N-X)**2+((k/N|0)-Z)**2)/w**2;
     const g=Math.exp(-.5*d);
     dv[k]=g;a[k]=d;ws+=g;weighted+=g*d;
     if(d>12.25)continue;
     for(let v=0;v<4;v++){
       const j=k+(v===0?-1:v===1?1:v===2?-N:N);
       if(mask[j]&&!seen[j]){seen[j]=1;tmp[n++]=j}
     }
   }
   const scale=amp*Math.sqrt(G/(dx*w)),mean=weighted/ws;
   for(let i=0;i<n;i++){
     const k=tmp[i],q=(a[k]/Math.max(.00001,mean)-1)*dv[k];
     seen[k]=0;vel[k]+=q*scale;
     h[k]+=q*.38*amp;
     if(foam>0){
       const x=(k%N-X)/w,z=((k/N|0)-Z)/w;
       const noise=((Math.imul(k+19,1512613031)>>>13)&255)/255;
       const shell=Math.exp(-.186*(a[k]-2.84)**2);
       tint[k]=Math.min(1,tint[k]+foam*(.86*shell+.37*dv[k])*(.41+1.07*noise));
       ux[k]+=.18*shell*vx+.19*x*shell*foam;uz[k]+=.18*shell*vz+.19*z*shell*foam;
       bubbly=108
     }
   }
 }
 // Transport entrained air as a passive surface scalar. Approximate the
 // transient horizontal velocity by a damped pressure-gradient kick plus
 // the wind's surface drift. Do not transport foam through dry faces.
 function bubbles(wind){
   const d=grid.dx,drag=Math.exp(-DT*4.6),fade=Math.exp(-DT*1.52),drift=.016*(wind?.actual??0);
   const wx=(wind?.ux??0)*drift,wz=(wind?.uz??0)*drift;
   for(let i=N+1;i<L-N-1;i++){
     if(!mask[i])continue;
     ux[i]=ux[i]*drag-(h[i+1]-h[i-1])*(G*.5*DT/d)*mask[i-1]*mask[i+1];
     uz[i]=uz[i]*drag-(h[i+N]-h[i-N])*(G*.5*DT/d)*mask[i-N]*mask[i+N];
     let x=(ux[i]+wx)*DT/d,z=(uz[i]+wz)*DT/d;
     const ix=x<0?1:-1,iz=z<0?N:-N;
     x=Math.min(Math.abs(x),1)*mask[i+ix];z=Math.min(Math.abs(z),1)*mask[i+iz];
     tmp[i]=fade*((1-z)*((1-x)*tint[i]+x*tint[i+ix])+z*((1-x)*tint[i+iz]+x*tint[i+ix+iz]))
   }
   tint.set(tmp);bubbly--;
   if(!bubbly)tint.fill(0)
 }
 function step(wind){
   // Polynomial of a symmetric graph operator. T_j(P) h - h removes the
   // constant mode exactly even on narrow, disconnected water patches.
   dv.fill(0);a.set(h);b.fill(0);tmp.fill(0);
   for(let j=1;j<=order;j++){
     const m=j===1?.25:.5,c=coeff[j];
     for(let l=0;l<count;l++){
       const i=core[l];
       let v=m*(a[i-1]+a[i+1]+a[i-N]+a[i+N]-a[i]+.25*(a[i-N-1]+a[i-N+1]+a[i+N-1]+a[i+N+1]))-b[i];
       tmp[i]=v;dv[i]+=c*(v-h[i])
     }
     for(let l=0;l<edge;l+=9){
       const i=faces[l];
       const v=m*(a[faces[l+1]]+a[faces[l+2]]+a[faces[l+3]]+a[faces[l+4]]-a[i]+
          .25*(a[faces[l+5]]+a[faces[l+6]]+a[faces[l+7]]+a[faces[l+8]]))-b[i];
       tmp[i]=v;dv[i]+=c*(v-h[i])
     }
     let old=b;b=a;a=tmp;tmp=old
   }
   for(let i=0;i<L;i++){
     const v=(vel[i]+dv[i])*damp[i];
     vel[i]=v;h[i]=(h[i]+v*DT)*Math.min(1,damp[i]*1.053)
   }
   if(bubbly)bubbles(wind)
 }
 function copy(atlas,off){
   const f=.5/grid.dx;
   for(let i=0;i<L;i++){
    const o=off+4*i;
    if(!mask[i]){atlas[o]=atlas[o+1]=atlas[o+2]=atlas[o+3]=0;continue}
    atlas[o]=h[i];atlas[o+1]=(h[i+1]-h[i-1])*mask[i-1]*mask[i+1]*f;
    atlas[o+2]=(h[i+N]-h[i-N])*mask[i-N]*mask[i+N]*f;atlas[o+3]=Math.round(vel[i]*8192)+.5*tint[i]
   }
 }
 return grid
}
