// Layered, working architectural model built from the same polygons as the
// full-size rooms. Small acrylic feet carry the four floors above one base.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {lower,upper,cover} from './plan.js';
import {PI,at,p3,seedRand,shift} from './kit.js';
import plates from './plates.json';
function model(k){
 const layers=[[],[],[],[]];
 function geometry(z,h,polygon,holes,c,i){
  const path=pts=>{
   const shape=new T.Shape(pts.map(([x,v])=>new T.Vector2(x+221,-v-13)));
   shape.closePath();return shape;
  };
  const outline=path(polygon);
  for(const voids of holes)outline.holes.push(path(voids));
  const o=new T.ExtrudeGeometry(outline,{depth:h,steps:1,bevelEnabled:false});
  o.rotateX(-PI/2);o.translate(0,z,0);
  const color=new T.Color(c),count=o.attributes.position.count,attr=new Float32Array(3*count);
  for(let j=0;j<count;j++)color.toArray(attr,j*3);
  o.setAttribute('color',new T.BufferAttribute(attr,3));layers[i].push(o);
 }
 geometry(.15,1,cover,[],0xa6c9bf,0);
 for(let [key,poly]of Object.entries(lower)){
  const i=key==='yidan'?0:1;
  geometry(1.14,4.59,poly,[],i?0xe9ceb3:0xe7dfd0,0);
  geometry(6.9,4.58,poly,[],i?0xd6b199:0xc5d7d9,1);
 }
 for(let set of plates.mid)geometry(5.73,1.172,set[0],set.slice(1),0xf2eada,1);
 for(let set of plates.canopy)geometry(11.48,1.229,set[0],set.slice(1),0xf2eada,2);
 for(let [key,poly]of Object.entries(upper)){
  if(key==='south')continue;
  const h=key==='north'?3.46:key==='west'?10.51:10.73;
  for(let i=0;i<2;i++){
   geometry(12.72+i*h*.51,h*.464,poly,[],key==='north'?0xb1ced6:0xbb6d50,3);
   geometry(12.72+h*.464+i*h*.51,h*.046,poly,[],0xe5bfab,3);
  }
  geometry(12.72+1.02*h,.722,poly,[],0xe6d9bc,3);
 }
 return layers.map((list,i)=>{
  const g=mergeGeometries(list);list.forEach(h=>h.dispose());g.computeBoundingSphere();
  k.geos['maquette'+i]=g;
  return g;
 });
}
export function tabletop(k,f,x,v,base,ratio,tag,store=false){
 const y=base+(store?.853:.866),L=1/ratio,t=.1*L,width=126*L,depth=171*L;
 const p=f.p(x,v);
 f.ctr(x,base+.08,v,width+.02,.152,depth+.02,0x59524d,'read');
 f.ctr(x,base+.475,v,width-.076,.686,depth-.077,0xaa7958,'wood',0,false,true);
 f.ctr(x,y-.036,v,width+.057,.071,depth+.041,0xd8c5ad,'desk',0,false,true);
 f.ctr(x,y-.081,v,width+.023,.014,depth+.018,0xdebc6b,'alum');
 k.shadow(p,base,width*1.27,depth*1.2,f.a);
 const layers=k.maquettes??=model(k);
 const mat=k.mm.maquette??=new T.MeshStandardMaterial({vertexColors:true,roughness:.68,metalness:.034});
 const objects=layers.map((geo,i)=>{
  const m=new T.Mesh(geo,mat);m.position.set(p[0],y,p[1]);m.rotation.y=f.a;m.scale.setScalar(L);
  m.name='南科大中心分层模型 '+i;m.receiveShadow=true;k.getZone().add(m);
  return m;
 });
 // Telescoping guide rods remain attached as each floor rises.

 const foot=k.geos.maquettePin??=new T.CylinderGeometry(.394,.414,1,9);
 const pins=k.mm.scissorRail??=new T.MeshStandardMaterial({color:0xcab69a,roughness:.228,metalness:.618});
 const pinsAll=new T.InstancedMesh(foot,pins,8);
 const matrix=new T.Matrix4(),unit=new T.Quaternion(),scale=new T.Vector3(),pinPos=new T.Vector3();
 const roots=[[-178,-50],[-170,-21],[-264,-8],[-271,23],[-232,-54],[-215,-72],[-231,44],[-208,44]];
 function guides(a){
  for(let i=0;i<8;i++){
   const [u,z]=roots[i],h=(12.926+a*3*9.036)*L;
   const [x,z1]=shift(p,f.a,(u+221)*L,(z+13)*L);
   matrix.compose(pinPos.set(x,y+h*.5,z1),unit,scale.set(L,h,L));
   pinsAll.setMatrixAt(i,matrix);
  }
  pinsAll.instanceMatrix.needsUpdate=true;
 }
 guides(0);pinsAll.name='分层模型立杆';pinsAll.frustumCulled=false;k.getZone().add(pinsAll);
 const buttonX=x+width*.233,buttonZ=v+depth*.5;
 const pos=f.p(buttonX,buttonZ);
 f.ctr(buttonX,y-.083,buttonZ+.057,.217,.109,.109,0x565555,'alum');
 f.ctr(buttonX,y-.05,buttonZ+.115,.127,.035,.009,0xe6d09a,'line');
 const state={open:false,d:0,speed:0};
 k.action(pos,y-.053,()=>state.open?'合拢'+tag:'展开'+tag,()=>{
  state.open=!state.open;
  return state.open?'从下往上是花园层、二层连廊、公共屋面和上层建筑。':'四片模型回到了原位。';
 },2.266);
 k.updaters.push((dt)=>{
  const goal=state.open?1:0;
  if(state.d===goal)return;
  const a=Math.min(.06,dt),u=8.95;
  state.speed+=(u*u*(goal-state.d)-1.89*u*state.speed)*a;state.d+=a*state.speed;
  if(Math.abs(state.d-goal)<.0001){state.d=goal;state.speed=0;}
  guides(state.d);
  for(let i=1;i<4;i++)objects[i].position.y=y+state.d*i*L*9.036;
 });
 k.north.models.push(state);
}
