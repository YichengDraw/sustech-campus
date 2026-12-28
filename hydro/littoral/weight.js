// Construct a closed, outward-wound shell from coaxial extrusions. Adjacent
// collars overlap at the handle; only the outer profile displaces water.
export function wetProfile(parts,sides=12){
 const cells=parts.map(([r,h,z])=>[z-h/2,z+h/2,r]);
 const stations=Array.from(new Set(cells.flatMap(([a,b])=>[a,b]))).sort((a,b)=>a-b);
 const strip=[],ring=[],verts=[],faces=[],radial=[],ts=2*Math.PI/sides;
 let full=0;
 for(let j=0;j<sides;j++)radial.push([Math.sin(j*ts),-Math.cos(j*ts)]);
 for(let j=1;j<stations.length;j++){
  const a=stations[j-1],b=stations[j],x=.5*(a+b);
  const r=Math.max(...cells.filter(([p,q])=>x>=p&&x<=q).map(v=>v[2]));
  if(!(r>0))throw Error('Disjoint solid');
  const last=strip.at(-1);
  if(last?.[2]===r)last[1]=b;else strip.push([a,b,r]);
  full+=.5*sides*Math.sin(ts)*r*r*(b-a)
 }
 for(const [a,b,r] of strip){
   for(const z of [a,b]){
    const i=verts.length;
    for(const [u,v]of radial)verts.push([r*u,r*v,z]);
    if(i)for(let j=0;j<sides;j++){
     const k=(j+1)%sides;
     faces.push([i-sides+j,i-sides+k,i+k,i+j])
    }
    ring.push(Array.from({length:sides},(_,j)=>i+j))
   }
 }
 faces.push(ring[0].reverse(),ring.at(-1));
 return {verts,faces,full}
}
// Integrate clipped polygon faces using an apex on the free surface. The
// missing lid contributes zero volume. Flux through the submerged facets
// gives the lid area for the existing heave damping term.
export function wetSection(profile,zeta,n){
 const {full,verts,faces}=profile,[nx,ny,nz]=n,depth=new Float64Array(verts.length);
 const X=nx*zeta,Y=ny*zeta,Z=nz*zeta;
 let hi=-Infinity,lo=Infinity;
 for(let j=0;j<verts.length;j++){
  const p=verts[j],v=p[0]*nx+p[1]*ny+p[2]*nz;
  depth[j]=v-zeta;hi=Math.max(hi,v);lo=Math.min(lo,v)
 }
 const extent=Math.max(hi,-lo);
 if(lo>=zeta||hi<=zeta)return {full,extent,volume:hi<=zeta?full:0,center:[0,0,0],plane:0};
 let V=0,A=0,u=0,v=0,w=0;
 const part=[];
 for(const f of faces){
   part.length=0;let i=f.at(-1);
   for(const j of f){
    const a=verts[i],b=verts[j],D=depth[i],F=depth[j];
    if((D<0)!==(F<0)){
     const t=D/(D-F);
     part.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1]),a[2]+t*(b[2]-a[2])])
    }
    if(F<0)part.push(b);
    i=j
   }
   const p=part[0];
   for(let j=1;j<part.length-1;j++){
     const q=part[j],r=part[j+1],ax=q[0]-p[0],ay=q[1]-p[1],az=q[2]-p[2],bx=r[0]-p[0],by=r[1]-p[1],bz=r[2]-p[2];
     const a=ay*bz-az*by,b=az*bx-ax*bz,c=ax*by-ay*bx;
     const s=(a*(p[0]-X)+b*(p[1]-Y)+c*(p[2]-Z));
     V+=s;A-=a*nx+b*ny+c*nz;
     u+=s*(p[0]+q[0]+r[0]+X);
     v+=s*(p[1]+q[1]+r[1]+Y);
     w+=s*(p[2]+q[2]+r[2]+Z)
   }
 }
 const k=V>full*1.e-11?.25/V:0;
 return {full,extent,volume:Math.max(0,Math.min(full,V/6)),plane:Math.max(0,A*.5),center:[u*k,v*k,w*k]}
}
