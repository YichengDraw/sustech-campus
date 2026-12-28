import {D,T,V,col,PI,standard} from './base.js';
import {Batch} from './geom.js';
const storage=new Map(),ve=V(),nv=V(),mtx=new T.Matrix4(),rot=new T.Matrix3();
// Merge small, uniquely oriented hardware into one indexed coloured mesh.
// Only members that articulate relative to one another are left separate.
export function solid(name,builder,mat=null,cache=true){
 if(cache&&storage.has(name))return storage.get(name).clone();
 const b=new Batch(name),p=[],n=[],c=[],idx=[];
 const standardPart=mat||standard('hardwareEnamel',0xffffff,.426,.296,{vertexColors:true});
 function merge(g,mat,clr,base=1){
   const a=g.attributes.position,nrm=g.attributes.normal,index=g.index?.array,co=g.attributes.color,first=p.length/3;
   rot.getNormalMatrix(mat);
   for(let k=0;k<a.count;k++){
     ve.fromBufferAttribute(a,k).applyMatrix4(mat);nv.fromBufferAttribute(nrm,k).applyMatrix3(rot).normalize();
     p.push(ve.x,ve.y,ve.z);n.push(nv.x,nv.y,nv.z);
     if(co)c.push(co.getX(k)*clr.r*base,co.getY(k)*clr.g*base,co.getZ(k)*clr.b*base);
     else c.push(clr.r*base,clr.g*base,clr.b*base)
   }
   if(index)for(let id of index)idx.push(first+id);
   else for(let k=0;k<a.count;k++)idx.push(first+k)
 }
 function part(o){
  o.updateMatrixWorld(true);
  o.traverse(m=>{if(m.isMesh)merge(m.geometry,m.matrixWorld,m.material.color||col(0xffffff))})
 }
 builder(b,part);
 for(let {g,m,matrices,colors} of b.buffers.values()){
  const ca=new T.Color(),base=m.color||new T.Color();
  for(let i=0;i<matrices.length/16;i++)merge(g,mtx.fromArray(matrices,i*16),ca.fromArray(colors,i*3).multiply(base))
 }
 let geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('normal',new T.Float32BufferAttribute(n,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(c,3));geo.setIndex(idx);geo.computeBoundingSphere();
 let obj=new T.Mesh(geo,standardPart);obj.name=name;obj.castShadow=obj.receiveShadow=true;
 if(cache)storage.set(name,obj);
 return obj
}
export function arcWire(b,points,r,c,n=9,steps=13){
 let g=new T.TubeGeometry(new T.CatmullRomCurve3(points.map(q=>V().fromArray(q))),steps,r,n,false);
 b.put(g,'white',0,0,0,1,1,1,0,c)
}
export function rings(b,center,r,th,c,a=[0,PI*.5,0],n=12,k=48,turn=2*PI){
 let e=new T.TorusGeometry(r,th,n,k,turn);
 b.put(e,'white',...center,1,1,1,a,c)
}
export function groupOf(parent,name,p=[0,0,0]){
 let o=new T.Group();o.name=name;o.position.fromArray(p);if(parent)parent.add(o);return o
}

