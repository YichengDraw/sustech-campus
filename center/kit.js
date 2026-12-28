// Small geometry and batching utilities for the center. Plan units are metres in X/Z.
// The scene root adds the site datum once, independent of the interactive bodies.
import * as T from 'three';
import {optimizeGroups,makeVisibility} from './visibility.js';
export const PI=Math.PI,TAU=2*PI,rad=PI/180;
export const clamp=(x,l,r)=>Math.min(r,Math.max(l,x));
export const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
export const yaw=(a,b)=>Math.atan2(a[1]-b[1],b[0]-a[0]);
export const at=(a,b,t,side=0)=>{
 const x=b[0]-a[0],z=b[1]-a[1],n=Math.hypot(x,z)||1;
 return [a[0]+x*t-side*z/n,a[1]+z*t+side*x/n];
};
export const shift=(p,theta,x,z)=>[p[0]+x*Math.cos(theta)+z*Math.sin(theta),p[1]-x*Math.sin(theta)+z*Math.cos(theta)];
export const arc=(p,r,start,end,count)=>Array.from({length:count+1},(_,i)=>{let a=(start+(end-start)*i/count)*rad;return [p[0]+r*Math.cos(a),p[1]+r*Math.sin(a)];});
export const p3=(p,y)=>[p[0],y,p[1]];
export const boxRing=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];
export function contains(r,p){
 let hit=false;const [x,z]=p;
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const a=r[i],b=r[j];
  if(((a[1]>z)!==(b[1]>z))&&x<a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1]))hit=!hit;
 }
 return hit;
}
export const edgeLoop=(ring,fn)=>ring.forEach((p,i)=>fn(p,ring[(i+1)%ring.length],i));
export const positive=(ring)=>ring.reduce((s,p,i)=>s+p[0]*ring[(i+1)%ring.length][1]-p[1]*ring[(i+1)%ring.length][0],0)>0;
export const mix=(a,b,k)=>a*(1-k)+b*k;
export function seedRand(seed=50331) {
 return function(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
}
function asColor(c) {return c?.isColor?c:new T.Color(c);}
function canvas(size,height=size){
 if(typeof document==='undefined')return {};
 const el=document.createElement('canvas');el.width=size;el.height=height;
 const ctx=el.getContext('2d',{alpha:true});
 return {el,ctx};
}
function textureFor(el,color=true){
 if(!el)return null;
 const t=new T.CanvasTexture(el);if(color)t.colorSpace=T.SRGBColorSpace;
 t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t;
}
// The shade canopy is clad in long, recessed satin aluminium panels.
function soffitTex(){
 const {el,ctx:c}=canvas(256,512);
 if(!c)return null;
 const rand=seedRand(3731),g=c.createLinearGradient(0,0,256,0);
 for(const [t,color]of [[0,'#60676a'],[.005,'#b6b8bc'],[.019,'#e6e7e8'],[.13,'#f3f3f2'],[.52,'#e8e9e8'],[.96,'#eeefef'],[.998,'#a7a8a5']])g.addColorStop(t,color);
 c.fillStyle=g;c.fillRect(0,0,256,512);
 c.fillStyle='#81888b';c.fillRect(0,0,256,1.5);c.fillStyle='#ffffff';c.fillRect(0,2,256,1);
 for(let i=0;i<512;i++){c.fillStyle='rgba(100,101,99,'+rand()*.025+')';c.fillRect(0,i,256,1);}
 return textureFor(el);
}
function occlusionTex(){
 const {el,ctx}=canvas(128);
 if(!ctx)return null;
 const grd=ctx.createRadialGradient(64,64,3,64,64,64);
 grd.addColorStop(0,'rgba(11,15,11,.52)');grd.addColorStop(.31,'rgba(13,16,12,.34)');
 grd.addColorStop(.64,'rgba(13,16,14,.12)');grd.addColorStop(1,'rgba(8,12,14,0)');
 ctx.fillStyle=grd;ctx.fillRect(0,0,128,128);return textureFor(el);
}
function satinVeneer(){
 const {el,ctx}=canvas(512);if(!ctx)return null;
 const rd=seedRand(733),data=ctx.createImageData(512,512);
 const streak=Array.from({length:512},()=>rd()*1.7-1);
 for(let i=0;i<512;i++){
  const y=i/512*TAU;
  for(let j=0;j<512;j++){
   const x=j/512*TAU;
   const phase=x*64+Math.sin(7*x+.38*Math.sin(y))*2.6+Math.sin(3*y+2*x)*.74+Math.cos(y*2+.5)*.46;
   const f=Math.sin(phase)*7+Math.sin(phase*2)*3+Math.sin(phase*3)*1.28+Math.cos(9*x+Math.sin(y)*.25)*9+streak[j]*11+rd()*9;
   const o=(i*512+j)*4;
   data.data[o]=231+f;data.data[o+1]=216+f*.84;data.data[o+2]=197+f*.61;data.data[o+3]=255;
  }
 }
 ctx.putImageData(data,0,0);return textureFor(el);
}
function makeNoise(seed,lines=false){
 const rand=seedRand(seed);const {el,ctx}=canvas(256);
 if(!ctx)return null;
 const data=ctx.createImageData(256,256);
 for(let y=0;y<256;y++){
  const dy=lines?(rand()*11+5*Math.sin(y*.29)):0;
  for(let x=0;x<256;x++){
    let t=4*(y*256+x),u=Math.round(253-dy-rand()*11);
    data.data[t]=u;data.data[t+1]=u;data.data[t+2]=u;data.data[t+3]=255;
  }
 }
 ctx.putImageData(data,0,0);return textureFor(el);
}
class Atlas {
 constructor(dense,h=2048){
  this.dense=dense;this.h=h;this.rows=Array(h/64).fill(0);
  const {el,ctx}=canvas(2048,h);this.ctx=ctx;this.tex=textureFor(el);
  if(this.tex){this.tex.minFilter=T.LinearMipmapLinearFilter;this.tex.magFilter=T.LinearFilter;}
  this.lookup=new Map();
 }
 label(text,color='#f7f5ee',bg='',fontSize=69){
  const id=[text,color,bg,fontSize].join(',');
  if(this.lookup.has(id))return this.lookup.get(id);
  const c=this.ctx,fs=Math.min(fontSize,53);
  if(c)c.font='600 '+fs+'px "PingFang SC", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif';
  // With the centre's small cabinet labels, reserve the measured width rather
  // than a full 512-pixel column. The canvas and GPU allocation stay fixed.
  const r=bg?254:Math.min(254,(c?c.measureText(text).width:text.length*fs)*.5+4);
  const w=this.dense?Math.min(512,8*Math.ceil((r*2+6)/8)):512;
  const row=this.rows.findIndex(x=>x+w<=2048);
  if(row<0)return null;
  const x=this.rows[row],cx=x+w/2,y=row*64;
  this.rows[row]+=w;
  if(c){
   if(bg){c.fillStyle=bg;c.fillRect(x+1,y+1,w-2,62);}
   c.textBaseline='middle';c.textAlign='center';c.fillStyle=color;
   c.fillText(text,cx,y+32,499);
   this.tex.needsUpdate=true;
  }
  const uv=[[cx-r,y+62],[cx+r,y+62],[cx+r,y+2],[cx-r,y+2]].map(([a,b])=>[a/2048,1-b/this.h]);
  this.lookup.set(id,uv);return uv;
 }
}
class Batch {
 constructor(){this.pos=[];this.colors=[];this.uv=[];this.ind=[];this.matrices=[];this.tint=[];}
 face(pts,color,uvs){
  const n=this.pos.length/3,c=asColor(color);
  for(let i=0;i<pts.length;i++){
   this.pos.push(...pts[i]);this.colors.push(c.r,c.g,c.b);this.uv.push(...(uvs?.[i]||[0,0]));
  }
  for(let j=2;j<pts.length;j++)this.ind.push(n,n+j-1,n+j);
 }
 instance(matrix,color){
  this.matrices.push(...matrix.elements);const c=asColor(color);this.tint.push(c.r,c.g,c.b);
 }
 geometry(){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(this.pos,3));g.setIndex(this.ind);
  if(this.colors.length)g.setAttribute('color',new T.Float32BufferAttribute(this.colors,3));
  if(this.uv.length)g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2));
  if(this.colors.length)g.computeVertexNormals();g.computeBoundingSphere();return g;
 }
 collision(pts,triangles){
  const offset=this.pos.length/3;for(const p of pts)this.pos.push(...p);
  for(let i=0;i<triangles.length;i++)this.ind.push(offset+triangles[i]);
 }
}
const CUBE=[0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,2,3,7,2,7,6,0,4,7,0,7,3,1,2,6,1,6,5];
const up= new T.Vector3(0,1,0), scale=new T.Vector3(),pos=new T.Vector3(),qua=new T.Quaternion(),mat=new T.Matrix4();
function zonesMaterials(kit,assets){
 const materials={};
 const cached=new Map();
 const texture=(name,isColor=true)=>{
  if(cached.has(name))return cached.get(name);
  if(!assets[name]||typeof document==='undefined')return null;
  const tex=new T.TextureLoader().load(assets[name]);
  tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=6;
  if(isColor)tex.colorSpace=T.SRGBColorSpace;cached.set(name,tex);return tex;
 };
 const paint=makeNoise(77),terra=makeNoise(78,true),wood=satinVeneer();
 function add(key,rough=.73,metal=.03,opt={}){
  let {indoor=0,...extra}=opt;
  const m=new T.MeshStandardMaterial({color:0xffffff,roughness:rough,metalness:metal,...extra});
  if(indoor){
   // Diffuse fill from the reading hall's permanent ceiling luminaires.
   m.onBeforeCompile=s=>{
     s.uniforms.centerNight=kit.night;
     s.fragmentShader='uniform float centerNight;\n'+s.fragmentShader.replace('#include <opaque_fragment>',
       'outgoingLight += diffuseColor.rgb * vec3(1.0,0.91,0.77) * ('+indoor.toFixed(3)+' + centerNight*0.35);\n#include <opaque_fragment>');
   };
   m.customProgramCacheKey=()=>String(indoor);
  }
  materials[key]=m;
 }
 add('stone',.87,.025,{map:paint});
 add('solid',.77,.02);
 add('clay',.68,.055,{map:terra});
 add('alum',.4,.34);
 add('sheet',.32,.47,{map:soffitTex(),envMapIntensity:.63});
 add('steel',.25,.67);
 add('rubber',.77,.01);
 add('desk',.52,.055,{map:paint,indoor:.14});
 add('wood',.6,.035,{map:wood||terra,indoor:.14});
 add('read',.69,.04,{indoor:.19});
 add('textile',.95,.01,{map:paint,indoor:.14});
 add('roof',.83,.08,{map:texture('concrete.jpg'),side:T.DoubleSide});
 add('slabs',.76,.02,{map:texture('slabs.jpg'),normalMap:texture('slabsN.jpg',false),normalScale:new T.Vector2(.37,.37),side:T.DoubleSide});
 add('tile',.6,.035,{map:texture('tiles.jpg'),normalMap:texture('tilesN.jpg',false),normalScale:new T.Vector2(.27,.27),side:T.DoubleSide,indoor:.19});
 add('lawn',.94,0,{map:texture('meadow.jpg')||texture('grass.jpg'),side:T.DoubleSide});
 add('leaf',.89,0,{side:T.DoubleSide});
 add('floor',.78,.035,{map:paint,side:T.DoubleSide,indoor:.19});
 add('veneer',.56,.04,{map:wood||terra,side:T.DoubleSide,indoor:.16});
 add('glass',.105,.25,{transparent:true,opacity:.34,depthWrite:false,envMapIntensity:1.45,side:T.DoubleSide,forceSinglePass:true});
 add('glaze',.13,.44,{transparent:true,opacity:.54,depthWrite:false,envMapIntensity:1.75,side:T.DoubleSide,forceSinglePass:true});
 add('mirror',.135,.61,{envMapIntensity:1.4});
 add('lamp',.35,.04,{emissive:0xffe9c8,emissiveIntensity:1.2});
 add('line',.5,.06,{emissive:0xe7f6ff,emissiveIntensity:.19});
 // The shared albedo swatches are dark. Convert their base reflectance to the finish of the interior.
 for(const [name,scale] of Object.entries({slabs:[8.1,8.7,10.2],roof:[3.9,4.6,5.5],tile:[4.9,5.55,6.7],wood:[1.44,1.56,1.78],veneer:[1.47,1.56,1.72]})){
  if(materials[name].map&&materials[name].map!==terra)materials[name].color.setRGB(...scale);
 }
 materials.sign=new T.MeshBasicMaterial({map:kit.atlas.tex,alphaTest:.23,transparent:false,toneMapped:false});
 materials.ao=new T.MeshBasicMaterial({map:occlusionTex(),transparent:true,opacity:.87,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 return materials;
}
export class Kit {
 constructor({ground=23.4,assets={},rawBake=false,denseLabels=false}={}){
  this.rawBake=rawBake;
  this.ground=ground;this.assets=assets;this.rand=seedRand();
  this.group=new T.Group();this.group.name='南科大中心与一丹图书馆';this.group.position.y=ground;
  this.zone='shell';this.batches=new Map();this.zones={};this.hit=new Batch();
  this.colliders=[];this.extraTrees=[];this.kinematics=[];this.motions=[];this.lights=[];this.toys=[];this.doors=[];this.spawns=[];this.seating=[];this.interact=[];this.updaters=[];
  this.night={value:0};this.atlas=new Atlas(denseLabels);this.mm=zonesMaterials(this,assets);
  this.geos={
   block:new T.BoxGeometry(1,1,1),round:new T.CylinderGeometry(.5,.5,1,16),tube:new T.CylinderGeometry(.5,.5,1,7),
   disc:new T.CylinderGeometry(.5,.5,1,24),blur:new T.PlaneGeometry(1,1).rotateX(-PI/2),
   globe:new T.IcosahedronGeometry(.5,0),smooth:new T.IcosahedronGeometry(.5,1)
  };
 }
 // Store transforms for moving pieces while still rendering them in the same
 // instanced batches as fixed fittings. Only those affected by a turn are updated.
 bind(pivot,callback){
  const outer=this.binding;
  pivot.updateWorldMatrix(true,false);
  const initial=pivot.matrixWorld.clone();
  const binding={pivot,items:[],last:initial.clone(),inverse:initial.invert()};
  this.motions.push(binding);this.binding=binding;
  callback();
  this.binding=outer;return binding;
 }
 light(p,y,intensity=17,radius=11,c=0xffdcaa){
  const l={x:p[0],y:y+this.ground,z:p[1],intensity,radius,c};this.lights.push(l);return l;
 }
 getZone(){
  if(!this.zones[this.zone]){let g=new T.Group();g.name='Center '+this.zone;this.group.add(g);this.zones[this.zone]=g;}
  return this.zones[this.zone];
 }
 batch(type,material,cast=false){
  const key=this.zone+(this.movingZone&&this.binding?'-mov-':'-')+type+'-'+material+'-'+Number(cast);
  let b=this.batches.get(key);
  if(!b){
   if(!this.mm[material])throw Error('Unknown center material '+material);
   b=new Batch();b.zone=this.zone;b.cast=cast;b.type=type;b.mat=material;b.root=this.getZone();this.batches.set(key,b);
  }
  return b;
 }
 blend(color,factor=.055){
  return asColor(color).clone().multiplyScalar(1+(this.rand()-.5)*2*factor);
 }
 primitive(type,p,y,w,h,d,color,material='solid',rot=0,cast=false){
  if(!(w>.00001&&h>.00001&&d>.00001))return;
  pos.set(p[0],y,p[1]);scale.set(w,h,d);
  if(rot?.isQuaternion)qua.copy(rot);else qua.setFromAxisAngle(up,rot);
  mat.compose(pos,qua,scale);
  const b=this.batch(type,material,cast);
  if(this.binding){b.dynamic=true;this.binding.items.push({b,i:b.matrices.length/16,base:mat.clone()});}
  b.instance(mat,color);
 }
 box(p,y,w,h,d,color,material='solid',rot=0,cast=false,collision=false){
  this.primitive('block',p,y,w,h,d,color,material,rot,cast);
  if(collision)this.solidBox(p,y,w,h,d,rot);
 }
 cyl(p,y,r,h,color,material='alum',cast=false,collision=false,type='round'){
  this.primitive(type,p,y,r*2,h,r*2,color,material,0,cast);
  if(collision)this.solidBox(p,y,r*1.79,h,r*1.79);
 }
 rod(a,b,r,color,material='alum',type='tube'){
  const dir=new T.Vector3().fromArray(b).sub(new T.Vector3().fromArray(a)),length=dir.length();if(length<.001)return;
  const q=new T.Quaternion().setFromUnitVectors(up,dir.divideScalar(length));
  this.primitive(type,[(a[0]+b[0])/2,(a[2]+b[2])/2],(a[1]+b[1])/2,r*2,length,r*2,color,material,q);
 }
 solidBox(p,y,w,h,d,rot=0){
  if(!(w>.001&&h>.001&&d>.001))return;
  const pts=[];
  for(const z of [-d*.5,d*.5])for(const [x,t] of [[-w*.5,-h*.5],[w*.5,-h*.5],[w*.5,h*.5],[-w*.5,h*.5]])pts.push(p3(shift(p,rot,x,z),y+t));
  this.hit.collision(pts,CUBE);
 }
 wall(a,b,floor,h,d,color,material='solid',cast=false,collision=false,off=0){
  this.box(at(a,b,.5,off),floor+h*.5,distance(a,b),h,d,color,material,yaw(a,b),cast,collision);
 }
 barrier(a,b,floor,h,d=.14){
  this.solidBox(at(a,b,.5),floor+h*.5,distance(a,b),h,d,yaw(a,b));
 }
 face(points,c,m='solid',uv=null,cast=false){
  this.batch('shape',m,cast).face(points,c,uv);
 }
 panel(a,b,bottomA,bottomB,topA,topB,c,m='solid',cast=false) {
  const L=distance(a,b);
  this.face([p3(a,bottomA),p3(b,bottomB),p3(b,topB),p3(a,topA)],c,m,[[0,0],[L*.33,0],[L*.33,(topB-bottomB)*.3],[0,(topA-bottomA)*.3]],cast);
 }
 // A roof or floor can slope, and may have real cut-outs made for stairs and courtyards.
 slab(outline,top,t=.24,color=0xe1e1da,material='slabs',holes=[],opts={}){
  const {cast=true,collision=true,edge=0xd2d3ce,under=0xdcdad1,uv=.21,side='solid'}=opts;
  const fn=typeof top==='function'?top:()=>top;
  const ring=[outline,...holes].map(poly=>poly.map(p=>new T.Vector2(...p)));
  const idx=T.ShapeUtils.triangulateShape(ring[0],ring.slice(1)),pts=ring.flat().map(v=>[v.x,v.y]);
  const upper=pts.map(p=>p3(p,fn(...p))),lower=pts.map(p=>p3(p,fn(...p)-t));
  const tri=[];
  for(let [a,b,c] of idx) {
   const ha=pts[a],hb=pts[b],hc=pts[c];
   if((hb[0]-ha[0])*(hc[1]-ha[1])>(hb[1]-ha[1])*(hc[0]-ha[0]))[b,c]=[c,b];
   tri.push(a,b,c);
   this.face([upper[a],upper[b],upper[c]],color,material,[a,b,c].map(i=>[pts[i][0]*uv,pts[i][1]*uv]),cast);
   if(t>0)this.face([lower[c],lower[b],lower[a]],under,opts.soffit||side,opts.soffit?[c,b,a].map(i=>[pts[i][0]*.645,pts[i][1]*.313]):null,cast);
  }
  if(collision){
   this.hit.collision(upper,tri);
   if(t>0)this.hit.collision(lower,[...tri].reverse());
  }
  if(t>0)[outline,...holes].forEach((poly,k)=>edgeLoop(poly,(a,b)=>{
   if(positive(poly)===(k===0))[a,b]=[b,a];
   const x=fn(...a),y=fn(...b);
   this.panel(a,b,x-t,y-t,x,y,edge,side,cast);
   if(collision)this.hit.collision([p3(a,x-t),p3(b,y-t),p3(b,y),p3(a,x)],[0,1,2,0,2,3]);
  }));
 }
 sign(a,b,y,h,text,color='#fff6e6',bg='',font=52){
  let uv=this.atlas.label(text,color,bg,font),ink='sign';
  if(!uv){
   const pages=this.signPages??=[];
   for(let i=0;!uv;i++){
    ink='sign'+(i+2);
    if(!pages[i]){
     pages[i]=new Atlas(true,512);
     this.mm[ink]=this.mm.sign.clone();this.mm[ink].map=pages[i].tex;
    }
    uv=pages[i].label(text,color,bg,font);
   }
  }
  this.face([p3(a,y-h/2),p3(b,y-h/2),p3(b,y+h/2),p3(a,y+h/2)],0xffffff,ink,uv);
 }
 shadow(p,y,w,d,theta=0) {
  this.primitive('blur',p,y+.012,w,1,d,0xffffff,'ao',theta);
 }
 spawn(name,p,level,to,lookAt=level+1.5){
  this.spawns.push({name,pos:p3(p,this.ground+level+1.65),target:p3(to,this.ground+lookAt)});
 }
 seat(p,base,theta,label='坐下阅读',height=.45){
  this.seating.push({x:p[0],y:base+this.ground+height,z:p[1],a:theta,label});
 }
 action(p,base,label,action,reach=2.9){this.interact.push({pos:p3(p,this.ground+base),label,action,reach});}
 finish(){
  const cloned=new Map(),used=new Set();
  if(!this.rawBake)optimizeGroups(this.batches,this.geos);
  for(const [key,b]of this.batches){
   const base=this.mm[b.mat];let mesh;
   if(b.type==='shape'){
    if(!b.pos.length)continue;
    if(!cloned.has(base)){
     const m=base.clone();m.vertexColors=true;
     m.onBeforeCompile=base.onBeforeCompile;m.customProgramCacheKey=base.customProgramCacheKey;
     cloned.set(base,m);
    }
    mesh=new T.Mesh(b.geometry(),cloned.get(base));
   } else {
    const n=b.matrices.length/16;if(!n)continue;
    const g=this.geos[b.type];mesh=new T.InstancedMesh(g,base,n);
    mesh.instanceMatrix.array.set(b.matrices);
    mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(b.tint),3);
    mesh.computeBoundingSphere();
   }
   mesh.name=key;mesh.castShadow=b.cast;mesh.receiveShadow=!['sign','ao','lamp','line'].includes(b.mat);
   if(b.mat==='ao')mesh.renderOrder=-1;
   if(b.mat==='glass'||b.mat==='glaze'||b.mat==='centrePane'||b.mat==='studyGlass')mesh.renderOrder=1;
   b.root.add(mesh);used.add(mesh.material);b.mesh=mesh;
  }
  for(const binding of this.motions){
   for(const item of binding.items){item.mesh=item.b.mesh;delete item.b;}
  }
  const visibility=this.rawBake?()=>{}:makeVisibility(this.batches,this.ground,this.movingZone);
  this.batches.clear();
  const collider=new T.Mesh(this.hit.geometry(),this.mm.solid);
  collider.position.y=this.ground;collider.updateMatrixWorld();
  this.colliders.push({mesh:collider});this.hit=null;
  const {bakedTextures,group,extraTrees,loose,colliders,kinematics,motions,lights,toys,doors,spawns,seating,interact,updaters,mm,night,zones}=this;
  const move=new T.Matrix4(),tmp=new T.Matrix4(),Tg=new T.Matrix4().makeTranslation(0,this.ground,0),Ti=Tg.clone().invert();
  group.updateMatrixWorld(true);
  function update(dt,time,camera,ng=0) {
   night.value=ng;
   mm.lamp.emissiveIntensity=1.27+ng*2.65;mm.line.emissiveIntensity=.11+ng*.95;
   if(camera){
    if(!group.userData.lockLOD)visibility(camera);
    const eye=camera.position;
    const d=Math.hypot(eye.x+210,eye.y-group.position.y-9,eye.z+15);
    if(zones.rooms)zones.rooms.visible=Math.hypot(eye.x+184,eye.z+32)<110;
    if(zones.commons)zones.commons.visible=Math.hypot(eye.x+239,eye.z-2)<135&&eye.y-group.position.y<27;
    if(zones.detail)zones.detail.visible=d<138;
    if(zones.green)zones.green.visible=d<245;
    if(zones.small)zones.small.visible=d<135;
   }
   for(const f of updaters)f(dt,time,camera,ng);
   for(const b of motions){
    if(!b.dirty)continue;
    b.dirty=false;b.pivot.updateWorldMatrix(true,false);
    if(b.last.equals(b.pivot.matrixWorld))continue;
    b.last.copy(b.pivot.matrixWorld);
    move.multiplyMatrices(Ti,b.last).multiply(b.inverse).multiply(Tg);
    for(const {i,base,mesh}of b.items){
     mesh.setMatrixAt(i,tmp.multiplyMatrices(move,base));mesh.instanceMatrix.needsUpdate=true;
    }
   }
  }
  function dispose(){
   const materials=new Set([...Object.values(mm),...used]),geos=new Set([collider.geometry]);
   group.traverse(o=>{if(o.geometry)geos.add(o.geometry);if(o.material)materials.add(o.material);if(o.isInstancedMesh)o.dispose();});
   loose?.traverse(o=>{if(o.geometry)geos.add(o.geometry);});
   geos.forEach(g=>g.dispose());
   const textures=new Set();
   materials.forEach(m=>{for(const t of [m.map,m.normalMap])if(t)textures.add(t);m.dispose();});
   textures.forEach(t=>t.dispose());bakedTextures?.forEach(t=>t.dispose());
  }
  return {group,extraTrees,loose,colliders,kinematics,lights,toys,doors,spawns,seating,interact,update,dispose};
 }
}
