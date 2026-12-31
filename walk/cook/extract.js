// Run on one dev build of the full campus. vault(name, bytes, append) saves
// a local file. The public walking client never needs this export pass.
async function extractCampus(vault,site) {
 const {scene,D,THREE:T}=site;
 scene.updateMatrixWorld(true);
 const geometries=new Map,materials=new Map,sources=new Map,groups=new Map(D.landmarks.map(a=>[a.group,a.name]));
 const ranges=new Map(D.lod.map(a=>[a.obj,[a.min,a.max]]));
 const water=new Map(D.waterMats.map(({surface,k})=>[surface,k]));
 const textures=[],mats=[],shapes=[],objects=[],assets=[];
 let parts=[],length=0,size=0,initial=true;
 const place=data=>{
   if(!data?.length)return;
   const bytePos=length;
   parts.push(data);length+=data.byteLength;size+=data.byteLength;
   return [bytePos,data.length]
 };
 async function flush(){
   if(size){
     await vault('shapes.bin',new Blob(parts),!initial);
     initial=false;parts=[];size=0
   }
 }
 function record(t){
   const a=t?.image;
   if(!a||!a.width||a.width*a.height<4||t.isRenderTargetTexture||t.isCubeTexture||t.isDataTexture)return;
   if(t.matrixAutoUpdate)t.updateMatrix();
   if(!sources.has(a)){
     sources.set(a,assets.length);assets.push(a);
     textures.push({name:t.name,width:a.width,height:a.height,kind:a.constructor.name})
   }
   return [sources.get(a),+t.flipY,+(t.wrapS===T.RepeatWrapping),t.matrix.toArray()]
 }
 function surface(m){
   if(materials.has(m))return materials.get(m)
   const index=mats.length;materials.set(m,index);
   mats.push({name:m.name||'',type:m.type,albedo:m.color?.toArray()||[1,1,1],rough:m.roughness??.71,metal:m.metalness??0,
    transparent:m.transparent,alpha:m.alphaTest,opacity:m.opacity,side:m.side,depthWrite:m.depthWrite,visible:m.visible,colors:m.vertexColors,
    emission:m.emissive?.toArray(),intensity:m.emissiveIntensity,map:record(m.map)})
   return index
 }
 function channel(a,n=3){
   if(!a)return;
   if(!a.normalized && a.itemSize===n && a.array instanceof Float32Array&&!a.isInterleavedBufferAttribute)return place(a.array)
   const values=new Float32Array(a.count*n)
   for(let i=0;i<a.count;i++){
    values[n*i]=a.getX(i);values[n*i+1]=a.getY(i);if(n>=3)values[n*i+2]=a.getZ(i)
   }
   return place(values)
 }
 function shape(g){
   if(geometries.has(g))return geometries.get(g)
   const id=shapes.length;geometries.set(g,id)
   const a=g.attributes;
   shapes.push({p:channel(a.position),n:channel(a.normal),uv:channel(a.uv,2),rgb:channel(a.color),i:g.index?place(new Uint32Array(g.index.array)):null,groups:g.groups,range:g.drawRange});
   return id
 }
 const mat=new T.Matrix4, rgb=new T.Color;
 const skip=/^(?:校园植被|大榕树 · 盘根与气根|阔叶 · |棕榈 · |灌木 · |远处的山林与行道树|建筑轮廓 · )/;
 function gather(o,path,district){
   if(skip.test(o.name)||(ranges.get(o)?.[0]||0)>0||o.userData?.spatialShell)return;
   if(groups.has(o))district=groups.get(o);
   if(o.name)path.push(o.name);
   const g=o.userData.staticSurface||o.geometry
   if(o.isMesh&&!o.isSkinnedMesh&&g?.attributes?.position?.count&&(!o.isInstancedMesh||o.count>0)&&g!==D.hills&&g!==D.district) {
     const ms=(Array.isArray(o.material)?o.material:[o.material])
     const q=water.get(o);
     if(q||o===D.land.terrain||ms.some(m=>m.visible && !m.isShaderMaterial && !m.isRawShaderMaterial)) {
       const n=o.isInstancedMesh?o.count:1,block=new Float32Array(n*15);
       for(let i=0;i<n;i++){
         rgb.setRGB(1,1,1)
         if(o.isInstancedMesh){
           o.getMatrixAt(i,mat);mat.premultiply(o.matrixWorld)
           if(o.instanceColor)o.getColorAt(i,rgb)
         }else mat.copy(o.matrixWorld)
         const a=mat.elements;
         for(let row=0;row<3;row++){
           for(let col=0;col<4;col++)block[i*15+row*4+col]=a[row+4*col]
         }
         rgb.toArray(block,i*15+12)
       }
       objects.push({path:path.slice(),district,mesh:shape(g),materials:ms.map(surface),inst:place(block),water:q?.k,ground:o===D.land.terrain,visible:o.visible})
     }
   }
   for(const c of o.children)gather(c,path,district)
   if(o.name)path.pop()
 }
 for(const top of scene.children){
   const branch=top.isGroup&&top.children.length>200&&!groups.has(top)?top.children:[top]
   for(let o of branch){
     gather(o,[],'')
     if(size>14e6)await flush()
   }
 }
 // The full client packs faculty by the live camera. At the banyan its
 // instance buffers contain no outside walls. Keep the known material IDs,
 // but export the building layers before any view-dependent packing.
 if(groups.size && D.modules?.faculty?.buildFaculty){
   const block=D.modules.faculty.buildFaculty({
     THREE:T,H:site.H,assets:D.assets,textures:D.tex,data:D.data,climate:site.climate,
     land:D.land,streams:false
   })
   for(const o of objects)if(o.district==='faculty')o.preview=true
   block.group.updateMatrixWorld(true)
   gather(block.group,[],'faculty')
 }
 await flush()
 window.walkTextures=assets;
 const meta={objects,shapes,mats,textures,length};
 await vault('shapes.json',new Blob([JSON.stringify(meta)]),false);
 return {length,objects:objects.length,shapes:shapes.length,materials:mats.length,textures:textures.length}
}
