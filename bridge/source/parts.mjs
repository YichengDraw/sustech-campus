import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

export const pi=Math.PI, tau=Math.PI*2;
export const clamp=(v,min=0,max=1)=>Math.min(max,Math.max(min,v));
export const mix=(a,b,t)=>a+(b-a)*t;
export const smooth=(a,b,t)=>{const p=clamp((t-a)/(b-a));return p*p*(3-2*p)};
export const point=(a,b,t)=>a.map((val,i)=>mix(val,b[i],t));

export function group(parent,x=0,y=0,z=0){
  const g=new T.Group();
  g.position.set(x,y,z);
  parent.add(g);
  return g;
}
export function mesh(g,m,geometry,x=0,y=0,z=0){
  const o=new T.Mesh(geometry,m);
  o.position.set(x,y,z);
  o.castShadow=!m.transparent;
  o.receiveShadow=true;
  g.add(o);
  return o;
}
export function box(g,m,x,y,z,w,d,h,r=0,n=2){
  const geom=r?new RoundedBoxGeometry(w,d,h,n,Math.min(r,w/2,d/2,h/2)):new T.BoxGeometry(w,d,h);
  return mesh(g,m,geom,x,y,z);
}
export function mat(color,roughness=.56,metalness=.05,options={}){
  return new T.MeshStandardMaterial({color,roughness,metalness,...options});
}
export function tube(g,m,points,r=.005,rings=6,steps=points.length*3){
  const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
  return mesh(g,m,new T.TubeGeometry(path,steps,r,rings,false));
}
export function sample(n,f){
  return Array.from({length:n+1},(_,j)=>f(j/n));
}
// Bicontour patch with one shared vertex per intersection. Positive sense
// means the normal points along the cross product of the U and V tangents.
export function patch(g,m,U,V,f,sense=1){
  const pos=[],uv=[],ids=[];
  for(let j=0;j<=V;j++){
    const v=j/V;
    for(let i=0;i<=U;i++){
      const u=i/U;
      pos.push(...f(u,v));
      uv.push(u,v);
      if(i<U&&j<V){
        const a=j*(U+1)+i,b=a+1,c=b+U+1,d=a+U+1;
        if(sense>0)ids.push(a,b,d,d,b,c);
        else ids.push(a,d,b,d,c,b);
      }
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.setIndex(ids);
  geo.computeVertexNormals();
  return mesh(g,m,geo);
}
// Piecewise monotonic cubic profile. The first column is station in metres.
export function profile(keys){
  const m=keys.map((p,i)=>p.map((y,j)=>{
    const a=keys[Math.max(0,i-1)],b=keys[Math.min(keys.length-1,i+1)];
    const l=i?(y-a[j])/(p[0]-a[0]):0, r=i+1<keys.length?(b[j]-y)/(b[0]-p[0]):0;
    return !i?r:i===keys.length-1?l:l*r<=0?0:2*l*r/(l+r);
  }));
  return x=>{
    let k=0;
    while(k<keys.length-2&&keys[k+1][0]<x)k++;
    const a=keys[k],b=keys[k+1],span=b[0]-a[0],t=clamp((x-a[0])/span);
    const p=t*t*(3-2*t);
    return a.slice(1).map((y,j)=>mix(y,b[j+1],p)+span*t*(1-t)*((1-t)*m[k][j+1]-t*m[k+1][j+1]));
  };
}
// Draw static trim in material batches. Dynamic axles, moving glass and
// animated dashboard elements are separated by their parent groups.
export function batch(root){
  const materials=new Map();
  root.updateMatrixWorld(true);
  const undo=root.matrixWorld.clone().invert();
  for(const p of root.children.slice()){
    if(!p.isMesh||p.material.transparent)continue;
    const parts=materials.get(p.material)||[];
    const g=p.geometry;
    if(!g.index)g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i));
    g.applyMatrix4(new T.Matrix4().multiplyMatrices(undo,p.matrixWorld));
    parts.push(g);
    materials.set(p.material,parts);
    root.remove(p);
  }
  for(const [material,parts] of materials){
    if(parts.length===1){mesh(root,material,parts[0]);continue;}
    mesh(root,material,mergeGeometries(parts));
    parts.forEach(q=>q.dispose());
  }
}

