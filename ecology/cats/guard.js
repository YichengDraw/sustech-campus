// Sparse tapered locks break up the silhouette at arm's length. All five cats
// share the four surfaces. The geometry is only generated when first needed.
export function guardFur(T,g,pose){
  const face=pose==='head',standing=pose==='stand';
  let seed=face?83275:3267;
  const random=()=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  const points=g.attributes.position.array,normals=g.attributes.normal.array,index=g.index.array;
  const sum=new Float32Array(index.length/3);
  let area=0;
  for(let q=0,j=0;q<index.length;q+=3,j++){
    const l=index[q]*3,m=index[q+1]*3,r=index[q+2]*3;
    const x=points[m]-points[l],y=points[m+1]-points[l+1],z=points[m+2]-points[l+2];
    const i=points[r]-points[l],o=points[r+1]-points[l+1],u=points[r+2]-points[l+2];
    const a=y*u-z*o,b=z*i-x*u,c=x*o-y*i;
    area+=Math.sqrt(a*a+b*b+c*c);sum[j]=area;
  }
  const count=face?6400:11200;
  const pos=new Float32Array(9*count),nrm=new Float32Array(9*count);
  let k=0,j=0;
  for(let i=0;i<count;i++){
    const sample=area*(i+random())/count;
    while(j<sum.length-1&&sample>sum[j])j++;
    const l=index[3*j]*3,m=index[3*j+1]*3,r=index[3*j+2]*3;
    let a=random(),b=random();
    if(a+b>1){a=1-a;b=1-b}
    const c=1-a-b,x=points[l]*a+points[m]*b+points[r]*c,
      y=points[l+1]*a+points[m+1]*b+points[r+1]*c,
      z=points[l+2]*a+points[m+2]*b+points[r+2]*c;
    if(face?(z>36&&Math.abs(x)<35&&y<23&&y>-40):y<8)continue;
    const nx=normals[l]*a+normals[m]*b+normals[r]*c,
      ny=normals[l+1]*a+normals[m+1]*b+normals[r+1]*c,
      nz=normals[l+2]*a+normals[m+2]*b+normals[r+2]*c;
    let tx=(random()-.5)*.42,ty=(random()-.5)*.49,tz=(random()-.5)*.48;
    if(face){
      tx+=x*.026;ty+=y*.029-.02;tz-=1.217;
    }else{
      tx+=x*.002;ty-=(standing&&y>113) ? .61:1.84;tz-=y>(standing?131:68)?1.61:.12;
    }
    const dot=nx*tx+ny*ty+nz*tz;
    tx-=nx*dot;ty-=ny*dot;tz-=nz*dot;
    const inv=1/Math.sqrt(tx*tx+ty*ty+tz*tz+.001);
    tx*=inv;ty*=inv;tz*=inv;
    const length=(face?4.7:7.1)*(.35+random()*.89),width=(face ? .265:.41)*(.35+random()*.96);
    const lift=length*(.19+random()*.32);
    const bx=(ny*tz-nz*ty)*width,by=(nz*tx-nx*tz)*width,bz=(nx*ty-ny*tx)*width;
    pos[k]=x+bx-nx*.29;pos[k+1]=y+by-ny*.29;pos[k+2]=z+bz-nz*.29;
    pos[k+3]=x-bx-nx*.29;pos[k+4]=y-by-ny*.29;pos[k+5]=z-bz-nz*.29;
    pos[k+6]=x+tx*length+nx*lift;pos[k+7]=y+ty*length+ny*lift;pos[k+8]=z+tz*length+nz*lift;
    const shade=.29*(random()-.5);
    for(let h=0;h<3;h++){
      nrm[k++]=nx+tx*shade;nrm[k++]=ny+ty*shade;nrm[k++]=nz+tz*shade;
    }
  }
  const guard=new T.BufferGeometry();
  guard.setAttribute('position',new T.BufferAttribute(pos.subarray(0,k),3));
  guard.setAttribute('normal',new T.BufferAttribute(nrm.subarray(0,k),3));
  return guard;
}
