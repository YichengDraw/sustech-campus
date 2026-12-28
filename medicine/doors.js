// Keep the actual hinges for Rapier. Draw every leaf of one material in a single
// mesh, updating each span only while its hinge is turning.
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export function doorPanels(k){
 const {T}=k,groups=new Map(),items=[],dirty=new Set();
 for(const {pivot} of k.out.doors)for(let mesh of [...pivot.children]){
   if(!mesh.isMesh)continue;
   let tag=(pivot.position.z<-130?'生活区':'教学区')+' · '+mesh.material.name;
   let b=groups.get(tag);
   if(!b)groups.set(tag,b=[]);
   b.push({mesh,pivot})
 }
 for(let [tag,b] of groups){
   const geometry=mergeGeometries(b.map(t=>t.mesh.geometry),false);
   const {position,normal}=geometry.attributes;
   position.setUsage(T.DynamicDrawUsage);normal.setUsage(T.DynamicDrawUsage);
   let offset=0;
   for(const {mesh,pivot} of b){
     const {position:p,normal:n}=mesh.geometry.attributes;
     items.push({pivot,p:p.array,n:n.array,offset,geometry,old:NaN});
     offset+=p.array.length;
     pivot.remove(mesh);mesh.geometry.dispose()
   }
   const src=b[0].mesh;
   const g=new T.Mesh(geometry,src.material);
   g.castShadow=src.castShadow;g.receiveShadow=src.receiveShadow;
   g.renderOrder=src.renderOrder;g.name=tag;
   k.group.add(g);
   const home=b[0].pivot.position.z<-130;
   k.doorMeshes??=[];k.doorMeshes.push({g,home})
 }
 function step(){
   for(const leaf of items){
     const a=leaf.pivot.rotation.y;
     if(a===leaf.old)continue;
     leaf.old=a;
     const {pivot,p,n,offset,geometry}=leaf;
     const {position,normal}=geometry.attributes;
     const {x,y,z}=pivot.position,c=Math.cos(a),s=Math.sin(a);
     const coord=position.array,norm=normal.array;
     for(let i=0,j=offset;i<p.length;i+=3,j+=3){
       coord[j]=x+c*p[i]+s*p[i+2];coord[j+1]=y+p[i+1];coord[j+2]=z-s*p[i]+c*p[i+2];
       norm[j]=c*n[i]+s*n[i+2];norm[j+1]=n[i+1];norm[j+2]=-s*n[i]+c*n[i+2]
     }
     dirty.add(geometry)
   }
   for(const g of dirty){
     g.attributes.position.needsUpdate=true;g.attributes.normal.needsUpdate=true;
     if(!g.boundingSphere){g.computeBoundingSphere();g.boundingSphere.radius+=2.51}
   }
   dirty.clear()
 }
 step();
 return step
}
