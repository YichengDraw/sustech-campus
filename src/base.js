import * as T from 'three';
import {unzipSync,strFromU8} from 'fflate';
import {nativeUnpack} from './unpack.js';
import earcut from 'earcut';
export {T};
export const PI=Math.PI,TAU=PI*2,rad=PI/180;
export const clamp=(x,a,b)=>Math.max(a,Math.min(x,b)), lerp=(a,b,t)=>a+(b-a)*t;
export function smooth(a,b,x){let t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}
export function wrap(a){return Math.atan2(Math.sin(a),Math.cos(a))}
export const X=113.995,Z=22.600,xy=(lon,lat)=>[(lon-X)*102800,(Z-lat)*110750],ll=(x,z)=>[X+x/102800,Z-z/110750];
export function rng(seed=231){let n=seed|0;return function(){n=(Math.imul(1664525,n)+1013904223)|0;return (n>>>0)/4294967296}}
export const yAxis=new T.Vector3(0,1,0);
export const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),vec=v=>new T.Vector3(...v),col=v=>new T.Color(v);
export const $=x=>document.getElementById(x);
export function point(x,z,a,dx,dz){return [x+Math.cos(a)*dx+Math.sin(a)*dz,z-Math.sin(a)*dx+Math.cos(a)*dz]}
export function relative(x,z,a,X,Z){return point(0,0,-a,X-x,Z-z)}
export function dst(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
export function ringarea(p){let a=0;for(let i=0,j=p.length-1;i<p.length;j=i++)a+=p[j][0]*p[i][1]-p[i][0]*p[j][1];return a*.5}
export function inside(x,z,poly){let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++)if((poly[i][1]>z)!=(poly[j][1]>z)&&x<(poly[j][0]-poly[i][0])*(z-poly[i][1])/(poly[j][1]-poly[i][1])+poly[i][0])c=!c;return c}
export function nearestEdge(x,z,r){
 let b=Infinity,_x=0,_z=0,i0=0;
 for(let i=1;i<r.length;i++){let a=r[i-1],m=r[i],dx=m[0]-a[0],dz=m[1]-a[1],q=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1),0,1),xx=a[0]+dx*q,zz=a[1]+dz*q,d=(x-xx)**2+(z-zz)**2;
 if(d<b){b=d;_x=xx;_z=zz;i0=i}}
 return {d:Math.sqrt(b),x:_x,z:_z,i:i0};
}
export function* edges(list,closed=true){
 for(let i=0;i<list.length-(closed?0:1);i++){
  let p=list[i],q=list[(i+1)%list.length],dx=q[0]-p[0],dz=q[1]-p[1],l=Math.hypot(dx,dz);
  if(l<.002)continue;yield {i,p,q,x:(p[0]+q[0])*.5,z:(p[1]+q[1])*.5,dx:dx/l,dz:dz/l,a:Math.atan2(-dz,dx),l}
 }
}
export function bounds(r){let minx=1e6,minz=1e6,maxx=-1e6,maxz=-1e6;for(let [x,z] of r){minx=Math.min(minx,x);maxx=Math.max(maxx,x);minz=Math.min(minz,z);maxz=Math.max(maxz,z)}return {minx,minz,maxx,maxz,x:(minx+maxx)*.5,z:(minz+maxz)*.5,w:maxx-minx,d:maxz-minz}}
export function obb(r){
 let best=Infinity,ans;
 for(let e of edges(r)){let a=e.a,b=bounds(r.map(p=>point(0,0,-a,...p)));if(b.w*b.d<best){best=b.w*b.d;let [x,z]=point(0,0,a,b.x,b.z);ans=b.w>=b.d?{a,x,z,w:b.w,d:b.d}:{a:a+PI/2,x,z,w:b.d,d:b.w}}}
 if(ans){while(ans.a>PI/2)ans.a-=PI;while(ans.a<-PI/2)ans.a+=PI}
 return ans;
}
export function flatMesh(rings,y=0,uvscale=1){
 let flat=[],holes=[],pos=[],uv=[];
 for(let [i,r] of rings.entries()){if(i)holes.push(flat.length/2);for(let [x,z] of r){flat.push(x,z);pos.push(x,typeof y=='function'?y(x,z):y,z);uv.push(x/uvscale,-z/uvscale)}}
 let ind=earcut(flat,holes);for(let i=0;i<ind.length;i+=3)[ind[i+1],ind[i+2]]=[ind[i+2],ind[i+1]];
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ind);geo.computeVertexNormals();return geo
}
export const signal={sun:{value:new T.Vector3(.65,.57,.3).normalize()},wet:{value:0},night:{value:0},time:{value:0},haze:{value:new T.Color(0xbfd2dd)},sky:{value:0},cloud:{value:0},wind:{value:1},windDir:{value:new T.Vector2(.829,-.559)},windFlow:{value:new T.Vector2()},wind10:{value:2.4},gust:{value:1},rainRate:{value:0},lightning:{value:0},airVis:{value:15000}};
export const D={g:null,assets:{},tex:{},mats:{},data:{},height:null,spawns:[],colliders:[],seats:[],doors:[],updates:[],lights:[],anim:[],sensors:[],kinematics:[],liftSpecs:[],lifts:[],basketball:[],toys:[],hoops:[],landmarks:[],overlays:[],landmarkIDs:new Set(),lod:[]};
export function ground(x,z){let [x0,z0,n,m,s]=D.g.grid,i=clamp((x-x0)/s,0,n-1.001),j=clamp((z-z0)/s,0,m-1.001),u=i|0,v=j|0,l=u+v*n,h=D.height;return .01*lerp(lerp(h[l],h[l+1],i-u),lerp(h[l+n],h[l+n+1],i-u),j-v)}
export function H(x,z){return D.surface?D.surface(x,z):ground(x,z)}
export function bytes(name){let b=D.data[name];return b.byteOffset==0&&b.buffer.byteLength==b.length?b.buffer:b.buffer.slice(b.byteOffset,b.byteOffset+b.length)}
export function extract(){
 if(window.campusBytes){
   const bin=window.campusBytes;delete window.campusBytes;
   if(typeof DecompressionStream!=='undefined')return nativeUnpack(bin).then(install);
   install(unzipSync(bin));return
 }
 if(__DEV__&&window.campusDirect){
   const request=window.campusDirect;window.campusDirect=null;
   return request.then(buf=>nativeUnpack(new Uint8Array(buf))).then(install)
 }
 const island=$('island');
 let s=window.campusData||island?.textContent;window.campusData=null;
 if(island){island.textContent='';island.remove()}
 let bin;if(Uint8Array.fromBase64){bin=Uint8Array.fromBase64(s)}else{let a=atob(s);bin=new Uint8Array(a.length);for(let i=0;i<a.length;i++)bin[i]=a.charCodeAt(i)}
 s=null;
 if(island&&!__DEV__&&typeof DecompressionStream!=='undefined')return nativeUnpack(bin).then(install);
 install(unzipSync(bin))
}
function install(data){
 D.data=data;D.g=JSON.parse(strFromU8(data['world.json']));D.height=new Int16Array(bytes('height.bin'));
 delete data['world.json'];
 for (const [name,raw] of Object.entries(data)){
  let m={png:'image/png',webp:'image/webp',jpg:'image/jpeg',jpeg:'image/jpeg',wav:'audio/wav',mp3:'audio/mpeg',ogg:'audio/ogg',woff2:'font/woff2'}[name.split('.').pop()];
  if(!m)continue;
  D.assets[name]=URL.createObjectURL(new Blob([raw],{type:m}));delete data[name];
 }
}
export function spawn(name,x,y,z,tx,ty,tz,kind='地标',extra={}){let o={name,pos:[x,y,z],target:[tx,ty,tz],kind,...extra};D.spawns.push(o);return o}
export function addBox(x,y,z,w,h,d,yaw=0,custom={}){if(w>.001&&h>.001&&d>.001)D.colliders.push({center:[x,y,z],size:[w,h,d],yaw,...custom})}
export function addSeat(x,y,z,a,label='坐下'){D.seats.push({x,y,z,a,label})}
export function moveBearing(pos,target){return Math.atan2(target[0]-pos[0],pos[2]-target[2])}
export function configureTexture(t,color=true,rep=1){if(color)t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=6;t.repeat.set(rep,rep);return t}
export async function textureSet(){
 let l=new T.TextureLoader();
 await Promise.all(Object.entries(D.assets).filter(([n])=>!n.endsWith('-reflections.webp')&&/\.(jpg|png|webp)$/.test(n)).map(async ([n,url])=>{
  let t=configureTexture(await l.loadAsync(url),!/([NR]\.jpg|foliageField\.webp)$/.test(n));t.name=n;D.tex[n.split('.')[0]]=t;
 }));
}
export function textured(k,repeat=1,color=true){
 let name=k+'_'+repeat;if(D.tex[name])return D.tex[name];
 let ori=D.tex[k];if(!ori)return null;let t=ori.clone();configureTexture(t,color,repeat);t.needsUpdate=true;return D.tex[name]=t
}
export function standard(k,color=0xffffff,roughness=.72,metalness=0,extra={}){
 return D.mats[k]|| (D.mats[k]=new T.MeshStandardMaterial({name:k,color,roughness,metalness,...extra}));
}
export function createMaterials(){
 let M=D.mats;
 standard('chalk',0xe6e3d9,.66,.02);standard('cement',0xbab8af,.88,.01);standard('aluminium',0xe5e6df,.38,.5);
 standard('bronze',0x8b7659,.48,.59);standard('steel',0x788184,.34,.68);standard('darkMetal',0x334043,.42,.53);
 standard('glass',0x42616a,.16,.42,{envMapIntensity:1.05});
 standard('glass2',0x6e8a8e,.17,.2,{transparent:true,opacity:.3,depthWrite:false,side:T.DoubleSide,forceSinglePass:true});
 standard('ink',0x182126,.74,.1);standard('timber',0xb19471,.65,.04,{map:D.tex.wood});
 standard('brass',0xb59a63,.37,.61);standard('slate',0x505655,.69,.05);
 standard('white',0xffffff,.77);standard('tint',0xffffff,.6,.19);
 standard('dark',0x162428,.8);standard('tile',0xe0ddd7,.58,.03,{map:D.tex.tiles});
 standard('trunk',0xad9976,.96,0,{map:D.tex.bark});standard('concrete',0xc5c0b3,.93,.01,{map:D.tex.concrete});
 standard('orange',0xea672a,.61,.11);standard('leaf',0x436425,.9,0,{side:T.DoubleSide});
 standard('lamp',0xfff6d6,.42,.17,{emissive:0xffcf82,emissiveIntensity:.12});
 M.contact=new T.MeshBasicMaterial({color:0x17231e,transparent:true,opacity:.48,depthWrite:false,map:discTexture(),polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
}
export function discTexture(){
 if(D.tex.disc)return D.tex.disc;
 let n=96,dt=new Uint8Array(n*n*4);
 for(let z=0,i=0;z<n;z++)for(let x=0;x<n;x++,i+=4){let r=Math.hypot(x+.5-n/2,z+.5-n/2)*2/n;dt[i]=dt[i+1]=dt[i+2]=255;dt[i+3]=255*Math.pow(Math.max(0,1-r*r),2.6)}
 let t=new T.DataTexture(dt,n,n);t.minFilter=T.LinearFilter;t.magFilter=T.LinearFilter;t.needsUpdate=true;D.tex.disc=t;return t
}
export function landmarkGroup(obj,x,z,distance,min=0,extra=0){
 D.lod.push({obj,x,z,max:distance,min,extra});return obj
}
export function updateLOD(camera){
 let p=camera.position;
 for(let k of D.lod){let d=Math.hypot(p.x-k.x,p.z-k.z,Math.max(0,p.y-67)*.68);k.obj.visible=d<k.max&&d>=k.min}
}
export function lightDot(x,y,z,intensity,radius,c=0xffcd88){D.lights.push({x,y,z,intensity,radius,c})}

