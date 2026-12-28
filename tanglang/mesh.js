// Re-usable indexed geometry for vehicles and urban buildings. Diffuse tint
// and local ambient lighting are stored per vertex so repeated pieces can be
// combined into one instanced draw even when they have several finishes.
import * as T from 'three';
const palette=new Map();
export const col=x=>{
 if(x?.isColor)return x;
 if(!palette.has(x))palette.set(x,new T.Color(x));
 return palette.get(x);
};
export function shade(c,s){return col(c).clone().multiplyScalar(s);}
export class Panels {
 constructor(){this.p=[];this.c=[];this.uv=[];this.e=[];this.i=[];}
 vertex(x,y,z,color,emit=0,u=0,v=0){
  const q=col(color);
  this.p.push(x,y,z);this.c.push(q.r,q.g,q.b);this.uv.push(u,v);this.e.push(emit);
 }
 face(points,c,emit=0,uv=null){
  const n=this.p.length/3;
  for(let i=0;i<points.length;i++){
   const q=points[i];this.vertex(q[0],q[1],q[2],Array.isArray(c)?c[i]:c,emit,uv?.[i]?.[0],uv?.[i]?.[1]);
   if(i>1)this.i.push(n,n+i-1,n+i);
  }
 }
 rect(x,y,z,X,Y,Z,c,e=0,uv=null){
  this.face([[x,y,z],[X,y,Z],[X,Y,Z],[x,Y,z]],c,e,uv);
 }
 floor(x,y,z,X,Z,c,e=0,uv=null){
  this.face([[x,y,z],[x,y,Z],[X,y,Z],[X,y,z]],c,e,uv);
 }
 quad(x,y,z,w,h,c,e=0){this.rect(x-w*.5,y-h*.5,z,x+w*.5,y+h*.5,z,c,e);}
 box(x,y,z,w,h,d,c,e=0){
  let X=x+w*.5,Y=y+h*.5,Z=z+d*.5;
  x-=w*.5;y-=h*.5;z-=d*.5;
  this.rect(x,y,Z,X,Y,Z,c,e);this.rect(X,y,z,x,Y,z,c,e);
  this.rect(X,y,Z,X,Y,z,c,e);this.rect(x,y,z,x,Y,Z,c,e);
  this.floor(x,Y,z,X,Z,c,e);this.floor(X,y,z,x,Z,c,e);
 }
 bar(a,b,r,c,n=6,e=0,cap=false){
  const v=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize();
  const ref=Math.abs(v.y)<.87?new T.Vector3(0,1,0):new T.Vector3(1,0,0);
  const d=new T.Vector3().crossVectors(v,ref).normalize().multiplyScalar(r);
  const f=new T.Vector3().crossVectors(v,d);
  let base=this.p.length/3;
  for(let i=0;i<n;i++){
   const a0=2*Math.PI*i/n,A=Math.cos(a0),B=Math.sin(a0);
   const dx=d.x*A+f.x*B,dy=d.y*A+f.y*B,dz=d.z*A+f.z*B;
   this.vertex(a[0]+dx,a[1]+dy,a[2]+dz,c,e);
   this.vertex(b[0]+dx,b[1]+dy,b[2]+dz,c,e);
   const j=base+2*i,k=base+(2*i+2)%(n*2);
   this.i.push(j,k,j+1,k,k+1,j+1);
   if(cap&&i>=2)this.i.push(base,j,j-2,base+1,j-1,j+1);
  }
 }
 profile(x,X,pts,c,e=0){
  for(let i=0;i+1<pts.length;i++){
   const [y,z,t]=pts[i],[Y,Z]=pts[i+1];
   this.face([[x,y,z],[X,y,z],[X,Y,Z],[x,Y,Z]],t??c,e);
  }
 }
 build(){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));
  g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2));
  g.setAttribute('illum',new T.Float32BufferAttribute(this.e,1));
  g.setIndex(this.i);g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();
  return g;
 }
}
export function finish(k,opt={}){
 const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.42,metalness:.31,...opt});
 m.onBeforeCompile=sh=>{
  sh.uniforms.dim={value:0};sh.uniforms.metroNight=k.night;
  sh.vertexShader='attribute float illum; varying float vRailLight;\n'+sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vRailLight=illum;');
  sh.fragmentShader='varying float vRailLight; uniform float metroNight;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>',`
  #include <emissivemap_fragment>
  totalEmissiveRadiance+=diffuseColor.rgb*(vRailLight<0.?-vRailLight*metroNight:vRailLight*(1.0+.119*metroNight));`);
 };
 m.customProgramCacheKey=()=> 'TanglangV1';
 return m;
}
export function setInstances(root,name,geo,m,count,shadow=false){
 const mesh=new T.InstancedMesh(geo,m,count);
 mesh.name=name;mesh.count=0;mesh.frustumCulled=false;
 mesh.castShadow=shadow;mesh.receiveShadow=true;
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);root.add(mesh);
 return mesh;
}
export function draw(list){
 list.visible=list.count>0;
 if(list.count){
  list.instanceMatrix.clearUpdateRanges();list.instanceMatrix.addUpdateRange(0,list.count*16);
  list.instanceMatrix.needsUpdate=true;
 }
}
