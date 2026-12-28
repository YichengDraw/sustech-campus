import R from '@dimforge/rapier3d-compat';

// Reuse the exact streamed 2 m tiles. The original coarse floor remains
// underneath. Only the tiles touched by an immersed body enter Rapier.
export function installSupport({D},shore,bed){
 const patches=new Map(),basins=shore.basins;
 const pos=bed.cobble.attributes.position.array,idx=bed.cobble.index.array;
 const stats={active:0,created:0,removed:0,peak:0,triangles:0,peakTris:0};
 let world,frame=0,active=true,entry=null,onBed=false,settle=false;
 const wet=new Map(),still={x:0,y:0,z:0};
 // The render path splits the two stone meshes at a 6.1 cm semiaxis.
 // Fine loose gravel remains decoration. Larger cobbles join the same
 // collider as their sand patch, with matching instanced rotation and scale.
 function add(tile){
  const a=tile.pebbles;
  let large=0;
  for(let i=0;i<tile.np;i+=8)if(a[i+3]>.061)large++;
  const v=new Float32Array(tile.vertices.length+large*pos.length);
  const ix=new Uint32Array(tile.ni+large*idx.length);
  v.set(tile.vertices);ix.set(tile.indices.subarray(0,tile.ni));
  let n=tile.vertices.length,j=tile.ni;
  for(let i=0;i<tile.np;i+=8){
   if(a[i+3]<=.061)continue;
   const cos=Math.cos(a[i+6]),sin=Math.sin(a[i+6]);
   const start=n/3;
   for(let q=0;q<pos.length;q+=3){
    const x=a[i+3]*pos[q],y=a[i+4]*pos[q+1],z=a[i+5]*pos[q+2];
    v[n++]=a[i]+x*cos+z*sin;v[n++]=a[i+1]+y;v[n++]=a[i+2]-x*sin+z*cos
   }
   for(let q=0;q<idx.length;q++)ix[j++]=start+idx[q]
  }
  const shape=R.ColliderDesc.trimesh(v,ix,R.TriMeshFlags.FIX_INTERNAL_EDGES);
  const collider=world.createCollider(shape.setContactSkin(.0012).setFriction(.766).setRestitution(.041));
  stats.created++;stats.active++;stats.triangles+=j/3;
  stats.peak=Math.max(stats.peak,stats.active);stats.peakTris=Math.max(stats.peakTris,stats.triangles);
  return {collider,n:j/3,frame}
 }
 function touch(point,r){
  const {x,y,z}=point;let hit=false;
  for(let id=0;id<basins.length;id++){
   const k=basins[id],b=k.b;
   if(y>k.y-k.depth+.862||y<k.y-k.depth-.35||
    x+r<b.minx||x-r>b.maxx||z+r<b.minz||z-r>b.maxz)continue;
   const X=Math.floor((x+r)*.5),Z=Math.floor((z+r)*.5);
   for(let u=Math.floor((x-r)*.5);u<=X;u++)for(let v=Math.floor((z-r)*.5);v<=Z;v++){
    const key=bed.tileKey(id,u,v);
    let p=patches.get(key);
    if(p){p.frame=frame;hit||=!!p.collider;continue}
    const tile=bed.getTile(id,u,v);
    p=tile?add(tile):{frame};
    patches.set(key,p);hit||=!!p.collider
   }
  }
  return hit;
 }
 function remove(p,key){
  if(p.collider){
   world.removeCollider(p.collider,true);
   stats.active--;stats.removed++;stats.triangles-=p.n
  }
  patches.delete(key)
 }
 // A raw warp may have used the original planar floor before the local
 // patch existed. Seat the capsule once using Rapier's own shape cast.
 function arrive(p){
  const w=p.world,{capsule,player,height}=w;
  const loc=player.translation(),pos={x:loc.x,y:loc.y+.26,z:loc.z};
  const shape=capsule.shape,q=capsule.rotation();
  let up=0;
  for(const a of patches.values())if(a.collider&&a.frame===frame){
   const fit=a.collider.castShape(still,shape,pos,q,w.DOWN,.012,.26,true);
   if(fit)up=Math.max(up,.26-fit.time_of_impact)
  }
  if(up<.0001||up>.232)return;
  pos.y=loc.y+up;
  if(!w.free(pos))return;
  player.setTranslation(pos,true);player.setNextKinematicTranslation(pos);
  p.feet.y=pos.y-height*.5;
  return true
 }
 function restore(body,s){
  if(body.isValid())body.setSoftCcdPrediction(s.original);
  wet.delete(body)
 }
 function update(){
  const p=D.player;
  if(!p||!active)return;
  world=p.world.world;frame++;
  const here=!p.fly&&!p.bus&&!p.bike&&!p.seat&&!p.lift&&!p.shore&&touch(p.feet,.746);
  // A first physics step can still snap to the previous query tree.
  const entered=here&&(!onBed||entry!==p.here);
  if(entered||here&&settle)settle=!!arrive(p)&&entered;
  else settle=false;
  onBed=here;entry=p.here;
  // A stone can fall off camera. Its simulation position, including while
  // asleep, retains the patch until it leaves the lake or is picked up.
  for(const o of D.toys)if(o.immersed>.03&&o!==p.held&&o.enabled!==false&&touch(o.last,.731)){
   const body=o.body;
   let state=wet.get(body);
   if(!state){
    // Predict contacts ahead of a fast impact on the thin relief.
    const original=body.softCcdPrediction();
    wet.set(body,state={original});
    body.setSoftCcdPrediction(Math.max(original,.077));
   }
   state.frame=frame;
  }
  for(const [body,s] of wet)if(s.frame!==frame)restore(body,s);
  for(const [key,patch] of patches)if(patch.frame!==frame)remove(patch,key)
 }
 function enabled(on){
  active=on;
  if(!on){onBed=false;for(const [key,p] of patches)remove(p,key);for(const [body,s] of wet)restore(body,s)}
 }
 return {update,enabled,stats}
}
