import * as T from 'three';

// These two sites rotate differently. Keep material batches intact and test
// their extents in the corresponding campus block's local frame. An entire
// canteen or stairwell can otherwise be behind the camera inside a large
// merged sphere. Shadow casters and moving parts retain normal Three culling.
export function clipDistricts(k,X,L){
 if(k.rawBake)return;
 const view=new T.Matrix4(),m=new T.Matrix4(),tmp=new T.Matrix4(),point=new T.Vector3(),bounds=new T.Box3();
 const local=f=>{
  const world=new T.Matrix4().makeRotationY(f.a).setPosition(f.origin[0],k.ground,f.origin[1]);
  const inv=world.clone().invert().multiply(k.group.matrixWorld);
  const items=[],frustum=new T.Frustum();
  for(const [key,z] of Object.entries(k.zones)){
   if(key[0]!== (f===X?'X':'L'))continue;
   for(const mesh of z.children){
    if(!mesh.isMesh||mesh.castShadow||!mesh.name.startsWith(key+'-'))continue;
    const gg=mesh.geometry,box=new T.Box3();
    if(mesh.isInstancedMesh){
     if(!gg.boundingBox)gg.computeBoundingBox();
     const source=gg.boundingBox;
     for(let j=0;j<mesh.count;j++){
      mesh.getMatrixAt(j,m);tmp.multiplyMatrices(inv,m);
      box.union(bounds.copy(source).applyMatrix4(tmp));
     }
    }else{
     const p=gg.attributes.position;
     for(let j=0;j<p.count;j++)box.expandByPoint(point.fromBufferAttribute(p,j).applyMatrix4(inv));
    }
    if(box.isEmpty())continue;
    box.expandByScalar(.913);
    items.push({z,mesh,box});
   }
  }
  return ()=>{
   frustum.setFromProjectionMatrix(tmp.multiplyMatrices(view,world));
   for(const {z,mesh,box}of items)if(z.visible)mesh.visible=mesh.count!==0&&frustum.intersectsBox(box);
  };
 };
 const x=local(X),l=local(L),p=new T.Vector3(-1e7,0,0),orient=new T.Quaternion();
 let fov=0,aspect=0;
 k.updaters.push((dt,t,cam)=>{
  if(!cam||k.group.userData.lockLOD)return;
  if(cam.position.distanceToSquared(p)<.061&&Math.abs(orient.dot(cam.quaternion))>.9999991&&Math.abs(fov-cam.fov)<.18&&aspect===cam.aspect)return;
  p.copy(cam.position);orient.copy(cam.quaternion);fov=cam.fov;aspect=cam.aspect;
  cam.updateMatrixWorld();
  view.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
  l();x();
 });
}

// A few hundred simple parts keep the window silhouettes filled when the
// individual dishes, chair backs and utensils have left the near field.
export function distantDining(f,xs,zs,y,kind){
 const k=f.k;if(k.rawBake)return;
 const prev=k.zone;
 k.zone=['XMealFar','LMealLowFar','LMealHighFar'][kind];
 const box=(x,h,z,w,t,d,c)=>f.ctr(x,y+h,z,w,t,d,c,'solid');
 const plate=kind?0xe0c7ac:0xe5d5b9,chair=kind?0xc5ab84:0x9cbf76;
 for(let x of xs)for(let z of zs){
  const wide=!kind&&z>6.5&&x>-.14;
  box(x,.71,z,wide?1.847:1.433,.102,wide?1.127:.806,plate);
  box(x,.367,z,.98,.724,.332,0x736958);
  for(const i of [-1,1])box(x,.579,z+i*.705,1.042,.394,.121,chair);
 }
 if(kind){
  for(let x of [-7.04,.972,10.709,19.825])for(let z of [-5.214,4.168])box(x,1.896,z,.59,3.81,.59,0xeee7d8);
  box(-14.57,1.783,2.137,1.03,3.566,18.218,0x7a7665);
  box(-13.983,2.375,2.137,.129,.823,18.205,0x285854);
  for(let j=0;j<10;j++)for(let m=0;m<5;m++){
   f.ctr(-13.066+j*4.231,y+(kind===1?3.462:3.271),-9.423+m*4.714,1.381,.033,.21,0xf9f6ea,'lamp');
  }
 }else{
  box(.048,1.553,1.26,32.2,3.109,.693,0x8b744e);
  box(.048,1.345,1.64,32.2,1.089,.115,0x414442);
  box(.048,3.137,1.483,32.2,.513,.919,0x28518a);
  for(let j=0;j<9;j++)for(let z of [2.91,6.742]){
   box(-17.82+j*4.448,3.029,z,.732,.268,.704,0x34383a);
   f.ctr(-17.82+j*4.448,y+2.904,z,.684,.031,.684,0xfff1d8,'lamp');
  }
 }
 k.zone=prev;
}
