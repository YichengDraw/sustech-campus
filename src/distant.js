import {D,T,bytes,signal as U} from './base.js';
// Camera-independent exterior triangles distilled from the close model.
// Light transport shares the world sun and uses the switches of the near rooms.
import {windowAtlas,roomGlazing} from './afterHours.js';
let store,blocks,material,windows;
const meshList=[];
function directory(){
 blocks=new Map();
 if(!D.data['distant.bin']||(__DEV__&&location.search.includes('simpleFar')))return;
 store=bytes('distant.bin');delete D.data['distant.bin'];
 const v=new DataView(store),read=new TextDecoder();
 if(v.getUint32(0,true)!==0x33594b53)return;
 let p=8;
 for(let j=0;j<v.getUint32(4,true);j++){
   const name=read.decode(new Uint8Array(store,p,24)).replace(/\0.*/,'');
   const c=[24,28,32].map(i=>v.getFloat32(p+i,true));
   const s=v.getFloat32(p+36,true),n=v.getUint32(p+40,true);
   p+=48;
   blocks.set(name,{p,n,c,s});p+=26*n
 }
 D.farReport={groups:0,faces:0,panes:0,controlled:0,active:0};windows=windowAtlas(blocks);
}
const dim=new Uint8Array(256);dim.fill(255);
const gains=new T.DataTexture(dim,256,1,T.RedFormat,T.UnsignedByteType);
gains.needsUpdate=true;
function exterior(){
 const mat=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.71,flatShading:true,side:T.DoubleSide});
 mat.name='建筑远景 · 屋面和窗灯';mat.customProgramCacheKey=()=> 'building-panorama-3';
 mat.defaultAttributeValues={after:[0,0]};
 mat.onBeforeCompile=s=>{
  Object.assign(s.uniforms,windows.uniforms,{latePhase:U.night,eveningPhase:U.sky,switches:{value:gains},cloudCover:U.cloud});
  s.vertexShader=`
  attribute vec2 after;
  uniform vec2 inversePage;
  varying vec2 windowPage;
  attribute vec4 lot;
  attribute vec2 lamp;
  varying vec4 nightSide;
  varying vec2 exposureLot;
  varying vec3 worldLot;
  `+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  windowPage=(after+.5)*inversePage;
  nightSide=lot;exposureLot=lamp;
  worldLot=(modelMatrix*vec4(position,1.)).xyz;`);
  s.fragmentShader=`
  varying vec2 windowPage;
  uniform sampler2D switches,facadeRadiance;
  uniform float latePhase,eveningPhase,cloudCover;
  varying vec4 nightSide;
  varying vec2 exposureLot;
  varying vec3 worldLot;
  `+s.fragmentShader
  .replace('#include <color_fragment>',`#include <color_fragment>
   int mode=int(nightSide.w*255.+.5);
   bool virtualPane=mode==4;
   bool glazed=(mode&7)==1;
   bool source=mode==2;
   float skyOpen=exposureLot.x*exposureLot.x;
   float roomID=exposureLot.y*255.;
   float sw=texture2D(switches,vec2((floor(roomID+.5)+.5)/256.,.5)).r;
   float transition=latePhase+.12*eveningPhase*(1.-latePhase);
   vec3 baseFlat=vColor.rgb*vColor.rgb*1.18;
   diffuseColor.rgb=baseFlat*(.724+.286*skyOpen);
   if(virtualPane)diffuseColor.rgb=baseFlat*.146;
   if(glazed){
     diffuseColor.rgb=mix(vec3(.052,.109,.169),baseFlat,.142)*(.72+.39*skyOpen);
   }
   `)
  .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   if(glazed)roughnessFactor=.275;
   if(virtualPane)roughnessFactor=.151;
   if(mode==3)roughnessFactor=.48;
  `).replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
   if(glazed)metalnessFactor=.195;
   if(virtualPane)metalnessFactor=.239;
   if(mode==3)metalnessFactor=.24;
  `).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
   vec3 luminance=nightSide.rgb*nightSide.rgb*2.778;
   if(glazed){
     vec3 reflection=normalize(reflect(worldLot-cameraPosition,normal*mat3(viewMatrix)));
     float vis=smoothstep(-.12,.22,reflection.y);
     vec3 skyTint=mix(vec3(.034,.066,.08),vec3(.17,.27,.35),vis);
     totalEmissiveRadiance+=skyTint*(.265+.25*cloudCover)*(1.-latePhase)*skyOpen;
     if(roomID>.5)luminance+=vec3(.27,.231,.177);
     else if(mode==9)luminance+=vec3(.053,.039,.024);
   }
   float gain=source?.57+transition*.56:(glazed?.081+.91*transition:.028+.673*transition);
   if(virtualPane){
      float face=abs(dot(normalize(vViewPosition),normal));
      float transmission=mix(.303,.918,face);
      vec3 room=vec3(.029,.049,.062)*transmission+vec3(.014,.038,.063)*(.37+.7*(1.-face));
      totalEmissiveRadiance+=mix(room,luminance*transmission,latePhase)*.947;
   }else totalEmissiveRadiance+=luminance*gain*sw;
  `).replace('#include <opaque_fragment>',`
  if(latePhase>.014){
    vec4 cell=texture2D(facadeRadiance,windowPage);
    vec3 lit=(exp2(cell.rgb*(255./26.))-1.)*(1./64.);
    // Lamp overrides operate on the light above the residual blue-hour fill.
    vec3 floorLight=min(lit,vec3(.008,.014,.022));
    lit=mix(floorLight,lit,sw);
    float a=cell.a*smoothstep(.024,.951,latePhase);
    vec3 projected=lit*1.176;
    vec3 exteriorFill=outgoingLight*(1.-smoothstep(.01,.941,latePhase))*.28;
    outgoingLight=mix(outgoingLight,projected+exteriorFill,a);
  }
  #include <opaque_fragment>`)
 };
 return mat
}
export function distantSkin(key){
 if(!blocks)directory();
 const id=key==='风雨操场'?'sportHall':key,reg=blocks.get(id);
 if(!reg||reg.n<180)return;
 const {p,n,c,s}=reg;
 const raw=new Uint8Array(store,p,n*26),iq=new Int16Array(store,p,n*13);
 const geo=new T.BufferGeometry(),pos=new Int16Array(n*9),col=new Uint8Array(n*9);
 const lamp=new Uint8Array(n*6),lot=new Uint8Array(n*12);
 const track=['sj','sxy','index','administration'].includes(key);
 let count=0;const panes=[];
 for(let i=0;i<n;i++){
   let j=i*26,k=i*9;
   let type=raw[j+25];
   for(let a=0;a<9;a++)pos[k+a]=iq[i*13+a];
   for(let a=0;a<3;a++){
     let u=k+a*3,l=i*12+a*4;
     col[u]=raw[j+18];col[u+1]=raw[j+19];col[u+2]=raw[j+20];
     lot[l]=raw[j+22];lot[l+1]=raw[j+23];lot[l+2]=raw[j+24];lot[l+3]=type;
     lamp[i*6+a*2]=raw[j+21]
   }
   if((type&7)===1||type===4)count++;
   if(track&&((type&7)===1||type===2))panes.push(i)
 }
 geo.setAttribute('position',new T.BufferAttribute(pos,3));
 geo.setAttribute('color',new T.BufferAttribute(col,3,true));
 geo.setAttribute('lot',new T.BufferAttribute(lot,4,true));
 geo.setAttribute('lamp',new T.BufferAttribute(lamp,2,true));
 windows.bind(id,geo,n);
 let o=new T.Mesh(geo,material??=exterior());
 o.name='建筑轮廓 · '+key;o.scale.set(1/s,1/234,1/s);o.position.fromArray(c);o.receiveShadow=true;
 o.userData.spatialShell=true;
 meshList.push({o,key,panes});D.farReport.groups++;D.farReport.faces+=n;D.farReport.panes+=count;
 return o
}
export function linkWindows(){
 if(!meshList.length)return;
 const panels=D.practicals?.panels||[];
 const keyIndex=(pt,key)=>{
  let best=1.65,id=0;
  for(let i=0;i<panels.length&&i<255;i++){
   const v=panels[i],b=v.origin;
   if(pt.y<b.y-.093||pt.y>b.y+b.w+.07)continue;
   const x=pt.x-b.x,z=pt.z-b.z,r=v.room;
   if(x*x+z*z>(r.z+r.w+2)**2)continue;
   let dx=Math.abs(x*r.x-z*r.y)-r.z,dz=Math.abs(x*r.y+z*r.x)-r.w;
   let d=Math.max(dx,dz);if(d<best){best=d;id=i+1}
  }
  return id
 };
 let assigned=0;const used=new Set(),pt=new T.Vector3();
 for(let {o,key,panes}of meshList){
   const {position,lot,lamp}=o.geometry.attributes,P=position.array;
   for(let i of panes){
    let j=i*9;
    pt.set(P[j]+P[j+3]+P[j+6],P[j+1]+P[j+4]+P[j+7],P[j+2]+P[j+5]+P[j+8]).multiplyScalar(1/3).multiply(o.scale).add(o.position);
    const id=keyIndex(pt,key);if(!id)continue;
    used.add(id);assigned++;
    for(let s=i*6+1;s<i*6+6;s+=2)lamp.array[s]=id
   }
   if(panes.length)roomGlazing(o,U);
   panes.length=0
 }
 D.farReport.controlled=assigned;D.farReport.active=used.size;
 D.farBuildings=meshList;
 D.updates.push(()=>{
   let changed=false;
   for(let id of used){
     let k=Math.round(255*panels[id-1].gain);
     if(k!==dim[id]){dim[id]=k;changed=true}
   }
   if(changed)gains.needsUpdate=true
 });
 store=null;
 if(__DEV__)console.log("ready DATA roof",JSON.stringify(D.farReport))
}

