// Pick-up items have their own rigid bodies in the shared campus physics world.
// Geometry stays in world space while it is carried out of the building.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {shift,p3} from './kit.js';
function solid(items,x,y,z,w,h,d,color){
 const geom=new T.BoxGeometry(w,h,d).translate(x,y,z),c=new T.Color(color);
 const colors=new Float32Array(geom.attributes.position.count*3);
 for(let i=0;i<colors.length;i+=3)c.toArray(colors,i);
 geom.setAttribute('color',new T.BufferAttribute(colors,3));items.push(geom);
}
function loose(k,items,p,y,rot,size,label,mass,friction,bounce){
 const geom=mergeGeometries(items);items.forEach(g=>g.dispose());
 const mesh=new T.Mesh(geom,k.mm.loose);
 mesh.name=label;mesh.position.set(p[0],k.ground+y+size[1]*.5+.013,p[1]);mesh.rotation.y=rot;
 mesh.castShadow=mesh.receiveShadow=true;k.loose.add(mesh);
 k.toys.push({mesh,pos:mesh.position.toArray(),yaw:rot,size,label,mass,friction,bounce,drag:.137});
}
function boundVolume(k,p,y,rot,color=0x357475){
 const items=[],w=.18,h=.043,d=.254;
 solid(items,0,0,0,w-.008,h-.006,d-.012,0xe7dac3);
 for(const dir of [1,-1])solid(items,0,dir*(h*.5-.0017),0,w,.0035,d,color);
 solid(items,-w*.5+.002,0,0,.005,h,d,color);
 solid(items,.016,h*.5+.0003,-.068,.104,.001,.022,0xd9bd87);
 for(let t=0;t<3;t++)solid(items,-.089,0,-.069+t*.018,.003,h*.929,.004,0xcaa97b);
 for(let i=0;i<4;i++)solid(items,.016,h*.5+.0004,-.036+i*.008,.102-.014*i,.0013,.002,0xcab99b);
 loose(k,items,p,y,rot,[w,h,d],'拿起桌上的书',.455,.756,.113);
}
function tray(k,p,y,rot){
 const items=[],w=.446,h=.049,d=.321;
 solid(items,0,-.017,0,w,.014,d,0xa37952);
 for(const s of [-1,1]){
  solid(items,(w*.5-.006)*s,.001,0,.012,.048,d,0xc89b68);
  solid(items,0,.001,(d*.5-.006)*s,w-.023,.048,.012,0xbc8856);
 }
 for(let i=0;i<6;i++)solid(items,.006,-.009,-.103+.041*i,.329,.004,.011,0xaa825e);
 loose(k,items,p,y,rot,[w,h,d],'拿起餐盘',.347,.57,.111);
}
export function items(k){
 k.loose=new T.Group();k.loose.name='一丹图书与餐厅托盘';
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.59,metalness:.041});k.mm.loose=mat;
 boundVolume(k,[-190.303,-16.057],.058+.756,.097,0x316667);
 boundVolume(k,[-175.362,-22.811],15+.756,.182,0x955a43);
 boundVolume(k,[-176.251,-12.402],15+.756,-.103,0x58637d);
 for(let i=0;i<2;i++){
  const x=i?-223.021:-226.371;
  const p=[x,41.46];
  k.box(p,.514,1.04,.911,.791,0x9d805c,'wood',0,false,true);
  k.box(p,1.008,1.166,.094,.876,0xe3e1d7,'desk',0,false,true);
  k.shadow(p,.055,1.653,1.39);
  tray(k,p,1.055,i?.034:-.141);
 }
}
