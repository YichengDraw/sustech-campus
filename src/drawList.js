import {T,V,D,clamp,signal as U} from './base.js';

// A single forward pass and a possible mirror pass share these transforms.
// Unloaded floors retain their most recent transforms. A newly visible floor
// receives the entire parent chain on its first frame.
function visit(node){
 if(!node.visible)return;
 node.updateWorldMatrix(false,false,true);
 for(let i=0,k=node.children;i<k.length;++i)visit(k[i])
}
export function visibleWorld(scene){
 scene.matrixWorldAutoUpdate=false;
 return ()=>{for(let o of scene.children)visit(o)}
}

// Screen-space bounds for moveable props. Only affect the renderer, never
// Rapier, object placement, navigation, or what the player can pick up.
// A prop near a mirror remains in the pass for off-axis reflections.
const loose=[]
export function portableDetail(){
 loose.length=0
 for(let item of D.toys){
  if(!item.mesh)continue
  let rad=item.radius||0
  if(item.size)rad=Math.max(rad,Math.hypot(...item.size)*.5)
  if(item.cylinder)rad=Math.max(rad,Math.hypot(.5*item.cylinder[0],item.cylinder[1]))
  if(rad<=0||rad>2)continue
  loose.push({m:item.mesh,rad:rad+.029})
 }
}
export function screenDetail(cam,r,quality){
 const every=D.filmTake||D.photoSize||quality>=3||(__DEV__&&location.search.includes('noCompact'))
 const pixels=quality===0?3.22:quality===1?2.1:1.21
 const factor=r.domElement.height*cam.projectionMatrix.elements[5]/pixels
 let n=0
 for(let i=0;i<loose.length;i++){
  const {m,rad}=loose[i]
  const dx=cam.position.x-m.matrixWorld.elements[12],dy=cam.position.y-m.matrixWorld.elements[13],dz=cam.position.z-m.matrixWorld.elements[14]
  const cutoff=Math.max(48,factor*rad+10)
  m._campusFar=!every&&dx*dx+dy*dy+dz*dz>cutoff*cutoff
  if(m._campusFar)n++
 }
 if(__DEV__)D.smallSkipped=n
}

// The full buffers stay in D.land for walking, ray casts and navigation.
// Render only surface tiles in front of the camera. Keep original vertex
// normals and coincident boundaries, including at the material seams.
const registry=[];
export function pagedSurface(mesh,cell=100,range=2300){
 let src=mesh.geometry,index=src.index.array,p=src.attributes.position.array;
 let sets=src.groups.length?src.groups:[{start:0,count:index.length,materialIndex:0}];
 let visible=new T.BufferGeometry();
 for(let [k,v] of Object.entries(src.attributes))visible.setAttribute(k,v);
 const out=new index.constructor(index.length),v=new T.BufferAttribute(out,1);
 v.setUsage(T.DynamicDrawUsage);visible.setIndex(v);
 let bins=[],last=0,ordered=new index.constructor(index.length);
 for(let g of sets){
  let cells=new Map(),gx=0,gz=0;
  for(let j=g.start,e=g.start+g.count;j<e;j+=3){
   let a=index[j]*3,b=index[j+1]*3,c=index[j+2]*3;
   let x=p[a]+p[b]+p[c],z=p[a+2]+p[b+2]+p[c+2],key=Math.floor(x/(cell*3))+8192*Math.floor(z/(cell*3));
   let tile=cells.get(key);
   if(!tile){
    tile={x0:Infinity,x1:-Infinity,z0:Infinity,z1:-Infinity,y0:Infinity,y1:-Infinity,ids:[],show:false};
    cells.set(key,tile)
   }
   tile.x0=Math.min(tile.x0,p[a],p[b],p[c]);tile.x1=Math.max(tile.x1,p[a],p[b],p[c]);
   tile.y0=Math.min(tile.y0,p[a+1],p[b+1],p[c+1]);tile.y1=Math.max(tile.y1,p[a+1],p[b+1],p[c+1]);
   tile.z0=Math.min(tile.z0,p[a+2],p[b+2],p[c+2]);tile.z1=Math.max(tile.z1,p[a+2],p[b+2],p[c+2]);
   tile.ids.push(index[j],index[j+1],index[j+2])
  }
  let list=[];
  for(let tile of cells.values()){
   ordered.set(tile.ids,last);
   let end=last+tile.ids.length;
   tile.ids=ordered.subarray(last,end);last=end;
   tile.x=(tile.x0+tile.x1)*.5;tile.y=(tile.y0+tile.y1)*.5;tile.z=(tile.z0+tile.z1)*.5;
   tile.r=Math.hypot(tile.x1-tile.x,tile.y1-tile.y,tile.z1-tile.z)+1.5;
   list.push(tile)
  }
  bins.push({id:g.materialIndex,list})
 }
 if(__DEV__)mesh.userData.staticSurface=src;
 registry.push({mesh,bins,visible,out,v,range,scheduled:true});
 mesh.geometry=visible;mesh.frustumCulled=false;
 return mesh
}
let last=V(-99000,0,0),old=V(),dir=V(),viewAngle=-10;
export function drawSurfaces(cam){
 cam.getWorldDirection(dir);
 let edge=Math.atan(Math.hypot(1/cam.projectionMatrix.elements[0],1/cam.projectionMatrix.elements[5]));
 if(viewAngle===edge&&last.distanceToSquared(cam.position)<3.1**2&&old.dot(dir)>.9982)return;
 viewAngle=edge;old.copy(dir);last.copy(cam.position);
 let alpha=edge+.084,sin=Math.sin(alpha),cos=Math.cos(alpha),slope=Math.abs(dir.y);
 for(let g of registry){
  let changed=g.scheduled;g.scheduled=false;
  for(let b of g.bins)for(let k of b.list){
    let dx=k.x-last.x,dy=k.y-last.y,dz=k.z-last.z,d2=dx*dx+dy*dy+dz*dz;
    let f=dx*dir.x+dz*dir.z+dy*dir.y;
    // A reflected view shares the horizontal direction. The extra horizon
    // allowance keeps near banks, bridge surfaces and reflected hills intact.
    let near=k.r+6.1,dotSlack=near+Math.min(130,Math.abs(dy)*slope*.82);
    const d=Math.sqrt(d2),limit=Math.max(g.range,last.y*2.9);
    const show=d<limit+near&&(d<near+31||(f>-dotSlack&&f*sin+dotSlack>=cos*Math.sqrt(Math.max(0,d2-f*f))));
    if(k.show!==show){k.show=show;changed=true}
  }
  if(!changed)continue;
  let start=0;g.visible.clearGroups();
  for(let b of g.bins){
   let count=0;
   for(let k of b.list)if(k.show){g.out.set(k.ids,start+count);count+=k.ids.length}
   if(count>0&&Array.isArray(g.mesh.material))g.visible.addGroup(start,count,b.id);
   start+=count
  }
  g.visible.setDrawRange(0,start);
  if(start){
   g.v.clearUpdateRanges();g.v.addUpdateRange(0,start);g.v.needsUpdate=true
  }
 }
}
