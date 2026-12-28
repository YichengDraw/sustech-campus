import {installDrips} from './canopy.js';
// Public paving shares several source finishes with foyers, classrooms and
// dining rooms. Select the finished outdoor batches, after the baked lighting
// and the two dining-room shaders have been installed.
import {D,T} from '../../src/base.js';
import {rainFinish} from '../../second/rainskin.js';

const paving={
 XPaving:{salmon:'brick',apron:'slab',asphalt:'asphalt'},
 XPatio:{salmon:'brick',apron:'slab'},
 XFire:{apron:'slab'},
 LCourt:{salmon:'brick',asphalt:'asphalt'},
 LDeck:{parquet:'wood'},
 LFoodPatio:{salmon:'brick'},
 LCanteen:{slabs:'granite'},
 LMarketTrim:{salmon:'brick'},
 LTeachStreet:{salmon:'brick'},
 LArcade:{apron:'slab'}
};
// The stair canopies use the same instanced block material as the vertical
// glazing. Read only broad, thin horizontal panels from that batch.
function stairRoof(mesh){
 const mat=new T.Matrix4(),center=new T.Vector3(),size=new T.Vector3();
 for(let i=0;i<mesh.count;i++){
  mesh.getMatrixAt(i,mat);mat.premultiply(mesh.matrixWorld);
  size.setFromMatrixScale(mat);
  if(size.y>.17||size.x<1||size.z<1)continue;
  center.setFromMatrixPosition(mat);
  (D.rainCovers||=[]).push({size:size.toArray(),center:center.toArray(),yaw:Math.atan2(mat.elements[8],mat.elements[10])});
 }
}
const sheltered=new Set(['XFire','XPatio','LArcade','LFoodPatio','LCanteen']);
export function gardenRain(k){
 if(k.rawBake)return;
 const cache=new Map();
 for(const [zone,root] of Object.entries(k.zones)){
  for(const mesh of root.children){
   if(!mesh.isMesh)continue;
   const key=mesh.name.split('-').at(-2);
   // Canvas tops, bicycle shelter, arcade roofs and entry hoods stop rain.
   // The source triangles retain the actual drip-edge slope. No colliders.
   if(key==='glaze'&&(zone==='XFire'||zone==='LFire')&&mesh.isInstancedMesh)stairRoof(mesh);
   if(!mesh.isInstancedMesh&&(
      key==='shadeCanvas'&&mesh.castShadow||
      key==='glaze'&&zone==='LCanteen'||
      key==='stone'&&mesh.castShadow&&(zone==='LNorth'||zone==='XHomes')
   ))(D.rainCovers||=[]).push({mesh});
   const kind=paving[zone]?.[key];
   if(!kind)continue;
   const prev=mesh.material,shelter=+sheltered.has(zone);
   const id=prev.id+':'+kind+':'+shelter;
   if(!cache.has(id)){
    const m=prev.clone();
    m.onBeforeCompile=prev.onBeforeCompile;
    m.customProgramCacheKey=prev.customProgramCacheKey;
    cache.set(id,rainFinish(m,{kind,shelter}));
   }
   mesh.material=cache.get(id);
  }
 }
 installDrips(k);
}
