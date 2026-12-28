// Indoor chairs and lamps are numerous. A grid packs the visible ranges into
// the original instance buffer when the eye moves, retaining one call per finish.
import * as T from 'three';
export function optimizeGroups(batches,geos){
 const temp=new T.Matrix4(),point=new T.Vector3();
 for(const [key,b]of [...batches]){
  if(b.type==='shape'||b.dynamic||b.mat==='ao'||b.mat==='taskDiffuser'||b.mat==='glass'||b.mat==='glaze'||b.type==='covers')continue;
  const geom=geos[b.type],idx=geom.index?.array,p=geom.attributes.position,q=geom.attributes.uv;
  const triangles=(idx?.length||p.count)/3*b.matrices.length/16;
  if(!triangles||triangles>3100)continue;
  const name=b.zone+'-shape-'+b.mat+'-'+Number(b.cast);
  let sink=batches.get(name);
  if(!sink){
   sink=new b.constructor();sink.type='shape';sink.mat=b.mat;sink.root=b.root;sink.cast=b.cast;sink.zone=b.zone;
   batches.set(name,sink);
  }
  for(let m=0;m<b.matrices.length/16;m++){
   temp.fromArray(b.matrices,m*16);
   const j=m*3,offset=sink.pos.length/3;
   for(let i=0;i<p.count;i++){
    point.fromBufferAttribute(p,i).applyMatrix4(temp);
    sink.pos.push(point.x,point.y,point.z);
    sink.colors.push(b.tint[j],b.tint[j+1],b.tint[j+2]);sink.uv.push(q?q.getX(i):0,q?q.getY(i):0);
   }
   for(let i=0;i<(idx?.length||p.count);i++)sink.ind.push(offset+(idx?idx[i]:i));
  }
  batches.delete(key);
 }
}
function scope(b,x,y,z,d0,d1,d2){
 const radius=Math.hypot(d0,d1,d2)*.5+1.8;
 if(b.scope)return b.scope+radius;
 const sorted=[d0,d1,d2].sort((a,b)=>a-b);
 if(b.zone==='rooms'&&y>=18.8&&sorted[2]>=.95&&sorted[1]>.139)return 115+radius;
 if(b.zone==='shell'){
  if(b.mat==='clay'&&sorted[1]<.072)return 102+radius;
  if(b.mat==='leaf')return 79+radius;
  if(sorted[1]<.045)return 94+radius;
  if(sorted[1]<.12)return 191+radius;
  return 475+radius;
 }
 if(b.zone==='green')return 108+radius;
 if(b.mat==='ao')return 28+radius;
 if(b.type==='chairbase')return 27+radius;
 if(b.type==='shell')return 43+radius;
 if(b.type==='tube'||b.type==='circle')return 32+radius;
 if(b.mat==='lamp')return 67+radius;
 if(sorted[2]<.3||sorted[1]<.05)return 27+radius;
 if(sorted[2]<1.142)return 39+radius;
 if(sorted[2]<3.24)return 51+radius;
 return 71+radius;
}
function plan(b,mesh,center){
 if(b.dynamic||(b.cast&&!b.localShadows)||!mesh.isInstancedMesh||mesh.count<72)return;
 const md=mesh.instanceMatrix.array,col=mesh.instanceColor.array,bins=new Map();
 for(let i=0;i<mesh.count;i++){
  const j=16*i,x=md[j+12],y=md[j+13],z=md[j+14];
  const s=o=>Math.hypot(md[j+o],md[j+o+1],md[j+o+2]);
  const radius=Math.ceil(scope(b,x,y,z,s(0),s(4),s(8))/6)*6;
  const bx=Math.floor(x/7)*7+3.5,by=Math.floor((y+.029)/5)*5+2.5,bz=Math.floor(z/7)*7+3.5;
  const id=bx+' '+by+' '+bz+' '+radius;
  let record=bins.get(id);
  if(!record){record={x:bx,y:by,z:bz,r2:(radius+4.24)**2,items:[],on:true};bins.set(id,record);}
  record.items.push(i);
 }
 const allM=new Float32Array(md.length),allC=new Float32Array(col.length),visible=Array.from(bins.values());
 let n=0;
 for(const cell of visible){
  cell.start=n;cell.count=cell.items.length;
  for(const i of cell.items){
   for(let j=0;j<16;j++)allM[16*n+j]=md[16*i+j];
   for(let j=0;j<3;j++)allC[3*n+j]=col[3*i+j];
   n++;
  }
  delete cell.items;
 }
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.instanceColor.setUsage(T.DynamicDrawUsage);
 const inside=b.zone==='rooms'||b.zone==='commons';
 const small=!b.cast&&['leaf','wood','read','steel','stone','alum','rubber','floor','veneer','textile','desk','seat','mirror','sedum'].includes(b.mat);
 const canopy=b.zone==='shell';
 return (x,y,z,inLib,inDining)=>{
  let changed=false,count=0;
  for(const cell of visible){
   const d2=(cell.x-x)**2+(cell.z-z)**2+1.7*(cell.y-y)**2;
   const hidden=inside&&((inLib&&b.zone!=='rooms'||inDining&&b.zone!=='commons')&&d2>34*34||
    (inLib||inDining)&&Math.abs(Math.min(17.51,cell.y)-Math.min(17.51,y))>4.93&&d2>22*22);
   let on=!hidden&&d2<cell.r2;
   if(center&&on){
    // Roof railings and seats one or two storeys away are occluded by
    // opaque slabs. Retain the full central atrium cone and the exterior.
    if(inLib){
     const own=cell.x>=-205.5&&cell.z<6;
     if(canopy&&own&&((y<8.72&&cell.y>14.882)||(y>10.86&&cell.y<5.254)))on=false;
     if(canopy&&small&&!b.cast&&d2>73*73&&cell.r2<213*213)on=false;
     if(b.zone==='green'&&d2>52*52)on=false;
    }
    if(canopy&&b.type==='tuft'&&d2>38*38)on=false;
    if(small&&inside&&(inLib||inDining)&&y>=0){
     const tier=Math.min(3,Math.floor(y/5)),target=Math.min(3,Math.floor(cell.y/5));
     if(tier!==target&&d2>20*20&&cell.r2<73*73)on=false;
    }
   }
   if(cell.on!==on){cell.on=on;changed=true;}
  }
  if(!changed)return;
  for(const c of visible)if(c.on){
   md.set(allM.subarray(16*c.start,16*(c.start+c.count)),16*count);
   col.set(allC.subarray(3*c.start,3*(c.start+c.count)),3*count);
   count+=c.count;
  }
  mesh.count=count;mesh.visible=!!count;
  if(count){
   mesh.instanceMatrix.clearUpdateRanges();mesh.instanceColor.clearUpdateRanges();
   mesh.instanceMatrix.addUpdateRange(0,count*16);mesh.instanceColor.addUpdateRange(0,count*3);
   mesh.instanceMatrix.needsUpdate=mesh.instanceColor.needsUpdate=true;
  }
 };
}
export function makeVisibility(batches,ground,center=false){
 const actions=[];
 for(const b of batches.values()){
  if(!b.mesh)continue;const f=plan(b,b.mesh,center);if(f)actions.push(f);
 }
 let last=new T.Vector3(Infinity,Infinity,Infinity);
 return camera=>{
  if(last.distanceToSquared(camera.position)<3.06)return;
  last.copy(camera.position);
  const x=last.x,y=last.y-ground,z=last.z;
  const inLib=y>0&&y<10&&z<-13&&x>-206&&x<-166.51&&z>-69.1&&x>-193+.36*(-z-46)||y>=10.1&&y<26&&x>-197&&x<-162&&z<1.44&&z>-72;
  const inDining=(x<-200.9&&x>-249.1&&z>24.05&&z<52.3||x<-263.1&&x>-276.7&&z>0&&z<34.7||z<-43.1&&x<-219&&x>-240)&&y<9.8;
  for(const f of actions)f(x,y,z,inLib,inDining);
 };
}
