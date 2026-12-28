import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
// The same window and masonry profiles are reused by many separate addressable
// rooms. Gather their matrices into per-material GPU streams; individual visibility
// remains driven by the original local distance cutoffs and the view frustum.
export function compact(T,root,layers,mat){
 const heap=new T.Group();heap.name='教师公寓 · 公用构件';root.add(heap);
 const all=new Map(),packs=[],pages=pagesOf(T,root,heap,layers);
 const tmp=new T.Matrix4(),view=new T.Frustum();
 const source=(layer,mesh)=>{
   if(!mesh.boundingSphere)mesh.computeBoundingSphere();
   const bounds=mesh.boundingSphere.clone(),p=bounds.center;
   const r=bounds.radius;
   bounds.radius+=Math.min(6.7,1.225+r*.116);
   return {layer,p,bounds,shadow:mesh.castShadow?r+22.6:0,visible:false,
    trans:mesh.instanceMatrix.array,colors:mesh.instanceColor.array,count:mesh.count,mesh}
 };
 for(let layer of layers){
   if(layer.g.parent!==root){
     // Small moving subassemblies (fitness wheels, fans and carryable items)
     // can also share a single draw while keeping their animated pivot.
     if(layer.g.children.length>1)weldSmall(T,layer.g);
     continue
   }
   for(let obj of layer.g.children){
    if(!obj.isInstancedMesh||!obj.instanceColor||!obj.visible)continue;
    const id=obj.geometry.id*100000+obj.material.id;
    let pack=all.get(id);
    if(!pack){
      pack={items:[],size:0,mesh:obj};all.set(id,pack)
    }
    pack.items.push(source(layer,obj));pack.size+=obj.count
   }
 }
 for(let b of all.values()){
  if(b.items.length<2)continue;
  const source=b.mesh;
  const mesh=new T.InstancedMesh(source.geometry,source.material,b.size);
  mesh.name=source.material.name+' · 合批';mesh.frustumCulled=false;
  mesh.castShadow=source.castShadow;mesh.receiveShadow=source.receiveShadow;
  mesh.matrixAutoUpdate=false;
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(3*b.size),3);
  mesh.instanceColor.setUsage(T.DynamicDrawUsage);
  let cursor=0;
  for(let item of b.items){
    item.layer.g.remove(item.mesh);item.mesh.dispose();delete item.mesh;
    mesh.instanceMatrix.array.set(item.trans,16*cursor);
    mesh.instanceColor.array.set(item.colors,3*cursor);
    item.visible=true;cursor+=item.count
  }
  mesh.computeBoundingSphere();heap.add(mesh);
  b.mesh=mesh;packs.push(b)
 }
 function update(camera){
   view.setFromProjectionMatrix(tmp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
   const eye=camera.position;
   for(const page of pages){
     const {items,mesh}=page;
     let dirty=false;
     for(const part of items){
       const visible=part.group.visible&&(view.intersectsSphere(part.bounds)||part.shadow>0&&eye.distanceToSquared(part.bounds.center)<part.shadow);
       if(visible!==part.show){part.show=visible;dirty=true}
     }
     if(!dirty)continue;
     const g=mesh.geometry,v=g.index;
     let n=0;
     for(const part of items)if(part.show){v.array.set(part.ids,n);n+=part.ids.length}
     mesh.visible=n>0;g.setDrawRange(0,n);
     if(n){v.clearUpdateRanges();v.addUpdateRange(0,n);v.needsUpdate=true}
   }
   for(const {items,mesh} of packs){
     let write=0,dirty=-1;
     for(let item of items){
       const draw=item.layer.g.visible&&(view.intersectsSphere(item.bounds)||(item.shadow>0&&eye.distanceToSquared(item.p)<item.shadow*item.shadow));
       if(draw!==item.visible){dirty=dirty<0?write:dirty;item.visible=draw}
       if(!draw)continue;
       if(dirty>=0){
         mesh.instanceMatrix.array.set(item.trans,write*16);
         mesh.instanceColor.array.set(item.colors,write*3)
       }
       write+=item.count
     }
     if(dirty>=0&&write>dirty){
      for(let attr of [mesh.instanceMatrix,mesh.instanceColor]){
        // Multiple physics or preview updates can precede the next GPU draw.
        // Keep the earliest pending change when the camera crosses cells.
        const start=Math.min(dirty*attr.itemSize,attr.updateRanges[0]?.start??Infinity);
        attr.clearUpdateRanges();attr.addUpdateRange(start,write*attr.itemSize-start);
        attr.needsUpdate=true
      }
     }
     mesh.count=write;mesh.visible=write>0
   }
 }
 return update
}
function weldSmall(T,parent){
 const groups=new Map();
 for(let o of parent.children){
  if(!o.isInstancedMesh||!o.instanceColor)continue;
  if(!groups.has(o.material))groups.set(o.material,[]);
  groups.get(o.material).push(o)
 }
 for(let [material,list] of groups){
   if(list.length<2)continue;
   const n=list.reduce((a,m)=>a+m.geometry.attributes.position.count*m.count,0);
   if(n>11620)continue;
   const p=[],u=[],norm=[],c=[],index=[];
   const transform=new T.Matrix4(),normal=new T.Matrix3(),vec=new T.Vector3(),tint=new T.Color();
   for(let o of list){
    const {position:P,normal:N,color:C,uv:U}=o.geometry.attributes,idx=o.geometry.index;
    for(let j=0;j<o.count;j++){
      o.getMatrixAt(j,transform);normal.getNormalMatrix(transform);o.getColorAt(j,tint);
      const start=p.length/3;
      for(let v=0;v<P.count;v++){
       vec.fromBufferAttribute(P,v).applyMatrix4(transform);p.push(vec.x,vec.y,vec.z);
       vec.fromBufferAttribute(N,v).applyMatrix3(normal).normalize();norm.push(vec.x,vec.y,vec.z);
       c.push(tint.r*C.getX(v),tint.g*C.getY(v),tint.b*C.getZ(v));
       u.push(U?.getX(v)||0,U?.getY(v)||0)
      }
      for(let i=0;i<(idx?.count||P.count);i++)index.push(start+(idx?idx.getX(i):i))
    }
    parent.remove(o);o.dispose()
   }
   const g=new T.BufferGeometry();
   for(let [name,data,size] of [['position',p,3],['normal',norm,3],['color',c,3],['uv',u,2]])g.setAttribute(name,new T.Float32BufferAttribute(data,size));
   g.setIndex(index);g.computeBoundingSphere();const mesh=new T.Mesh(g,material);
   mesh.name=material.name;mesh.matrixAutoUpdate=false;mesh.castShadow=list[0].castShadow;mesh.receiveShadow=list[0].receiveShadow;parent.add(mesh)
 }
}


// The ramps, triangular returns and atlas labels are already in world coordinates.
// Join each opaque material once. Only the list of visible triangle indices changes.
function pagesOf(T,root,heap,layers){
 const sources=new Map(),out=[];
 for(const layer of layers){
   if(layer.g.parent!==root)continue;
   for(const m of layer.g.children){
     if(!m.isMesh||m.isInstancedMesh||!m.visible||!m.geometry.index||m.material.transparent||m.geometry.index.count>6144)continue;
     const list=sources.get(m.material)||[];
     list.push(m);sources.set(m.material,list)
   }
 }
 for(const [mat,parts] of sources){
   if(parts.length<2)continue;
   const merged=mergeGeometries(parts.map(p=>p.geometry),false);
   const indices=merged.index.array.slice(),items=[];
   merged.index.setUsage(T.DynamicDrawUsage);
   let i=0;
   for(const p of parts){
     const g=p.geometry,n=g.index.count,bounds=g.boundingSphere.clone();
     items.push({group:p.parent,bounds,shadow:p.castShadow?(bounds.radius+22.6)**2:0,ids:indices.subarray(i,i+n),show:true});
     i+=n;p.removeFromParent();g.dispose()
   }
   const mesh=new T.Mesh(merged,mat);
   mesh.name=mat.name+' · 合并立面';mesh.frustumCulled=false;mesh.matrixAutoUpdate=false;
   mesh.castShadow=parts[0].castShadow;mesh.receiveShadow=parts[0].receiveShadow;
   heap.add(mesh);out.push({mesh,items})
 }
 return out
}
