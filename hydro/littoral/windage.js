// Relative wind on the portion of a drifting object above the waterline.
// All distances are metres. The wake and submerged drag remain in floatBody.
const pi=Math.PI, rhoAir=1.19, geometry=new WeakMap();
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));

// Neutral log profile; smooth and wave contributions to roughness length.
// Wind shelter is sampled separately from the campus fetch/obstruction field.
export function airSpeedAt(U10,height){
 if(U10<=0||height<=0)return 0;
 let u=Math.max(.006,.036*U10),z0;
 for(let i=0;i<5;i++){
   z0=.0144*u*u/9.81+.11*1.50e-5/Math.max(u,.006);
   u=.4*U10/Math.log1p(10/z0)
 }
 return u/.4*Math.log1p(Math.min(10,height)/z0)
}

// Centroid and area of the visible circular segment in a side projection.
export function exposedBall(r,zeta){
 const f=clamp(zeta/r,-1,1),s=Math.sqrt(Math.max(0,1-f*f));
 const a=Math.acos(f)-f*s;
 if(a<=1e-11)return {area:0,height:0};
 return {area:r*r*a,height:(2/3)*r*s**3/a-zeta}
}

// Local, outward-wound faces. A cylinder uses 24 sides for its aerodynamic
// silhouette only. The buoyancy solver still integrates circular sections.
function hull(o){
 if(o.displacer)return o.displacer;
 if(geometry.has(o))return geometry.get(o);
 const [h,r]=o.cylinder||[o.size[1],0];
 const rim=[];
 if(o.cylinder){
   for(let i=0;i<24;i++){
    const t=2*pi*i/24;rim.push([r*Math.cos(t),r*Math.sin(t)])
   }
 }else{
   const a=.5*o.size[0],b=.5*o.size[2];
   rim.push([-a,-b],[a,-b],[a,b],[-a,b])
 }
 const m=rim.length,verts=[],faces=[];
 for(const v of [-.5*h,.5*h])for(const [x,z] of rim)verts.push([x,v,z]);
 for(let i=0;i<m;i++){
  const j=(i+1)%m;faces.push([i,i+m,j+m,j])
 }
 faces.push(rim.map((_,i)=>i),rim.map((_,i)=>2*m-1-i));
 const g={verts,faces};geometry.set(o,g);return g
}
function rotate([X,Y,Z],q){
 const {x,y,z,w}=q;
 const a=2*(y*Z-z*Y),b=2*(z*X-x*Z),c=2*(x*Y-y*X);
 return [X+w*a+y*c-z*b,Y+w*b+z*a-x*c,Z+w*c+x*b-y*a]
}

// Clip windward faces against the actual instantaneous tangent plane. Accumulate
// the first moment of projected area, so wind on a tilted box can turn it.
export function exposedHull(o,n,zeta,q,ux,uz){
 const {verts,faces}=hull(o);
 const points=verts.map(p=>{
    const v=rotate(p,q);v.push(n.x*v[0]+n.y*v[1]+n.z*v[2]-zeta);return v
 });
 let A=0,X=0,Y=0,Z=0;
 for(const face of faces){
   const clipped=[];
   let b=points[face[face.length-1]];
   for(const j of face){
     const a=points[j];
     if((a[3]>0)!==(b[3]>0)){
       const t=a[3]/(a[3]-b[3]);
       clipped.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t])
     }
     if(a[3]>0)clipped.push(a);
     b=a
   }
   const p=clipped[0];
   for(let i=1;i<clipped.length-1;i++){
     const v=clipped[i],w=clipped[i+1];
     const ax=v[0]-p[0],ay=v[1]-p[1],az=v[2]-p[2],
           bx=w[0]-p[0],by=w[1]-p[1],bz=w[2]-p[2];
     const a=-.5*(ux*(ay*bz-az*by)+uz*(ax*by-ay*bx));
     if(a<=1e-11)continue;
     A+=a;X+=a*(p[0]+v[0]+w[0]);Y+=a*(p[1]+v[1]+w[1]);Z+=a*(p[2]+v[2]+w[2])
   }
 }
 if(A<=1e-11)return {area:0,height:0,x:0,y:0,z:0};
 const f=1/(3*A),x=X*f,y=Y*f,z=Z*f;
 return {area:A,height:Math.max(0,x*n.x+y*n.y+z*n.z-zeta),x,y,z}
}

export function applyWindage(o,p,k,v,n,zeta,rotation,effective,dt,U,hydro){
 if(!(o.immersed>0&&o.immersed<1)||!hydro?.fetch||!(dt>0))return;
 const m=U.wind10?.value,d=U.windDir?.value;
 if(!d||!(m>.0005))return;
 const field=hydro.fetch(p.x,p.z,k),attenuation=clamp(field?.shelter??1,0,1);
 const wind=m*attenuation*(U.gust?.value??1);
 if(wind<.001)return;
 const body=o.cylinder||o.size;
 let ux=d.x,uz=d.y,rx,rz,length,shape;
 for(let i=0;i<(body?2:1);i++){
   shape=body?exposedHull(o,n,zeta,rotation,ux,uz):exposedBall(o.radius,zeta);
   if(!shape.area)return;
   const local=airSpeedAt(wind,shape.height);
   rx=d.x*local-v.x;rz=d.y*local-v.z;length=Math.hypot(rx,rz);
   if(length<=1e-7)return;
   ux=rx/length;uz=rz/length
 }
 const cd=o.airCd??(o.cylinder ? .90 : o.size ? 1.04 : .47);
 // Integrate quadratic acceleration over the same fixed interval as water drag.
 const step=.5*rhoAir*cd*shape.area*length*dt/effective;
 const lambda=step/(1+step),x=rx*lambda,z=rz*lambda;
 v.x+=x;v.z+=z;
 if(body){
  const mass=o.body.mass(),ix=mass*x,iz=mass*z;
  o.body.applyTorqueImpulse({x:shape.y*iz,y:shape.z*ix-shape.x*iz,z:-shape.y*ix},true)
 }
}

