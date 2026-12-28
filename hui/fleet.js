import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {makeMoped} from './moped.js';
import {makeCar} from './vehicles.js';
import {PI,seedRand} from '../center/kit.js';
const palette=[0xe3e5e2,0xc3c7c6,0x282f31,0x43474a,0xd8dada,0xe9e7df,0x304453,0xa29f9a,0x374846,0xe1e2dd,0x4c575c,0xa3a7a6,0xe3e4e4,0x262f36,0x9a382e,0x79909b,0x595351,0xdbdede,0xc9c6bf];
const Y=new T.Vector3(0,1,0);
const builds=new Map();
// Store the paint mask and the local gloss/metalness in a single vertex field.
// Each archetype then takes just one opaque draw plus a close-up glass pass.
function prepared(type,level){
 const id=type+':'+level;
 if(builds.has(id))return builds.get(id);
 const car=type==='moped'?makeMoped(0xffffff,level):makeCar(type,0xffffff,level);
 const body=[];let glass;
 car.updateMatrixWorld(true);
 car.traverse(o=>{
  if(!o.isMesh)return;
  const m=o.material,variant=m.userData.carPart;
  const g=o.geometry.clone().applyMatrix4(o.matrixWorld);
  if(variant==='window'){glass={g,m};return;}
  const count=g.attributes.position.count,wear=new Uint8Array(count*3);
  for(let j=0;j<count;j++){
   wear[j*3]=variant==='paint'?255:0;
   wear[j*3+1]=Math.round(255*m.roughness);
   wear[j*3+2]=Math.round(255*m.metalness);
  }
  g.setAttribute('wear',new T.BufferAttribute(wear,3,true));
  body.push(g);
 });
 const g=mergeGeometries(body);g.computeBoundingSphere();
 body.forEach(x=>x.dispose());
 const prep={g,glass};builds.set(id,prep);return prep;
}
function opaque(){
 const m=new T.MeshStandardMaterial({roughness:.4,metalness:.4,envMapIntensity:1.43,vertexColors:true});
 m.name='Vehicle finishes';
 m.customProgramCacheKey=()=> 'vehiclePark';
 m.onBeforeCompile=s=>{
  s.vertexShader='attribute vec3 wear;varying vec2 coating;\n'+s.vertexShader.replace('#include <color_vertex>',
    'vColor = vec4(color*mix(vec3(1.0),instanceColor,wear.x),1.0); coating=wear.yz;');
  s.fragmentShader='varying vec2 coating;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>',
    'float roughnessFactor = coating.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = coating.y;');
 };
 return m;
}
// Coordinates and Y rotation follow makeCar. Each item is {x,y,z,a,type,color}
// with optional scale. update(camera) recomputes the tier lists only after a
// meaningful camera movement. The meshes live in group coordinates.
export function createFleet(items,{anchor=0,near=11.6,mid=47.5,far=184}={}){
 const material=opaque(),group=new T.Group(),levels=[],instances=[];
 group.name='路边停车';
 const matrix=new T.Matrix4(),q=new T.Quaternion();
 for(let type of ['suv','sedan','moped']){
  const cars=items.filter(p=>p.type===type);
  if(!cars.length)continue;
  const tiers=[];
  for(let i=0;i<=2;i++){
   const {g,glass}=prepared(type,i),count=cars.length;
   const mesh=new T.InstancedMesh(g,material,count);
   mesh.name='park '+type+' '+i;mesh.receiveShadow=true;mesh.castShadow=i>0;mesh.count=0;mesh.frustumCulled=false;
   mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(count*3),3);
   mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.instanceColor.setUsage(T.DynamicDrawUsage);
   group.add(mesh);
   let window=null;
   if(glass){
    window=new T.InstancedMesh(glass.g,glass.m,count);window.name='park glazing '+type;
    window.renderOrder=1;window.count=0;window.frustumCulled=false;
    window.instanceMatrix=mesh.instanceMatrix;group.add(window);
   }
   const tier={mesh,window,n:0};
   levels.push(tier);tiers.push(tier);
  }
  for(const o of cars){
   const m=matrix.compose(new T.Vector3(o.x,o.y,o.z),o.orientation||q.setFromAxisAngle(Y,o.a??0),new T.Vector3().setScalar(o.scale??1));
   instances.push({p:new T.Vector3(o.x,o.y+anchor+.75,o.z),m:new Float32Array(m.elements),color:new T.Color(o.color),tiers,moped:type==='moped'});
  }
 }
 const last=new T.Vector3(1e6,0,0),before=new T.Vector3(),dir=new T.Vector3(),v=new T.Vector3();
 function update(camera,force=false){
  const eye=camera.position;
  camera.getWorldDirection(dir);
  if(!force&&last.distanceToSquared(eye)<.316&&dir.dot(before)>.989)return;
  last.copy(eye);before.copy(dir);
  const angle=camera.isPerspectiveCamera?Math.tan(camera.fov*PI/360)/camera.zoom:Infinity;
  const limit=1/Math.sqrt(1+angle*angle*(1+camera.aspect*camera.aspect));
  for(const t of levels)t.n=0;
  for(const o of instances){
   v.subVectors(o.p,eye);
   const d=v.lengthSq();
   if(d>far*far||v.dot(dir)<Math.sqrt(d)*limit-9.19)continue;
   const h=o.moped?d*2.07:d;
   if(o.moped&&h>17531)continue;
   const t=o.tiers[h>mid*mid?0:h>near*near?1:2],mesh=t.mesh,i=t.n++;
   mesh.instanceMatrix.array.set(o.m,i*16);
   o.color.toArray(mesh.instanceColor.array,i*3);
  }
  for(const {n,mesh,window}of levels){
   mesh.count=n;mesh.visible=n>0;
   if(window){window.count=n;window.visible=n>0;}
   if(n){mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true;}
  }
 }
 return {group,update};
}
export function car(f,x,z,a,b,id=0,{dx=0,dz=0,compact=false,finish,body}={}){
 const {k}=f;
 const rand=seedRand(Math.abs(Math.round((x+42.07)*1573+z*72.3+f.origin[0]*31.8+77*id)));
 const variant=rand()<.33?'suv':'sedan',tone=palette[Math.floor(rand()*palette.length)]
 const type=body??variant,color=finish??tone;
 const p=f.p(x,z),turn=a+f.a,scale=(compact?.899:.924)+rand()*(compact?.046:.083);
 const orientation=dx||dz?new T.Quaternion().setFromEuler(new T.Euler(Math.atan(-Math.sin(a)*dx-Math.cos(a)*dz),turn,Math.atan(Math.cos(a)*dx-Math.sin(a)*dz),'YXZ')):null;
 const length=type==='suv'?4.73:4.66,width=type==='suv'?1.89:1.80,height=type==='suv'?1.72:1.46;
 k.zone='parking';
 k.solidBox(p,b+.514*scale,width*scale,.822*scale,length*scale,turn);
 k.solidBox(p,b+(height*.5+.386)*scale,(width-.21)*scale,(height-.77)*scale,(type==='suv'?3.124:2.56)*scale,turn);
 k.shadow(p,b,3.944*scale,6.26*scale,orientation||turn);k.shadow(p,b,2.635*scale,5.41*scale,orientation||turn);
 (k.parked??=[]).push({type,color,x:p[0],y:b,z:p[1],scale,a:turn,orientation});
}
export function addFleet(k){
 if(k.rawBake||!k.parked?.length)return;
 const {group,update}=createFleet(k.parked,{anchor:k.ground,near:10.625,mid:32.61,far:151});k.fleetGroup=group;
 k.group.add(group);
 k.updaters.push((dt,t,camera)=>{if(camera)update(camera)});
}
