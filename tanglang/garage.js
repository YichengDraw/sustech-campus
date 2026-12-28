import {bench} from './arcade.js';
// Tanglang Town's G1/G2 strata are documented parking levels. The following
// lobby spacing and the visible bays are estimates that link the public
// elevators to the Liuxian Avenue sidewalk. Units follow the local mall frame.
import * as T from 'three';
import {car} from '../hui/fleet.js';
import {guide} from './line.js';
import {PI} from '../center/kit.js';

export const parkingLevels=[.054,3.414],parkingLabels=['G1','G2'];
const entrances=[{x:-70.177,d:-68.064,w:3.572,keys:[0,1]},{x:2.198,d:2.938,w:2.717,keys:[2]}];
const trim=0x6a6967,sand=0xb5a58b,stone=0xb8b7b5,ink=0x263039,brass=0xad8351,ivory=0xe1dbcc;
export function garageEdge(city,f,outline,left,right,t){
 city.wall(outline,-1.452,t,2,8,0x827d73,{pitch:3.69,close:false,
  select:(a,b)=>Math.abs(f.uv(a)[1])+Math.abs(f.uv(b)[1])<.08?{skip:true}:null});
 let prev=left;
 for(const {d}of entrances){
  const x=d-1.325,X=d+1.325;
  city.edge(f.p(x,0),f.p(prev,0),-1.452,t,2,8,0x827d73,{pitch:3.69});
  city.edge(f.p(X,0),f.p(x,0),2.348,t,1,8,0x827d73,{pitch:3.69});
  prev=X;
 }
 city.edge(f.p(right,0),f.p(prev,0),-1.452,t,2,8,0x827d73,{pitch:3.69});
}

function palette(f){
 const {k}=f;
 const mat=new T.Matrix4().makeRotationY(-f.a).multiply(new T.Matrix4().makeTranslation(-f.origin[0],-k.ground,-f.origin[1]));
 for(let [name,rough,metal,kind]of [['parkingStone',.273,.105,1],['parkingWall',.554,.09,0],['parkingMetal',.264,.453,0]]){
  const m=k.mm[name]=new T.MeshStandardMaterial({roughness:rough,metalness:metal,side:T.DoubleSide,envMapIntensity:.19});
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{garageSpace:{value:mat},garageNight:k.night});
   s.vertexShader='varying vec3 g1point;uniform mat4 garageSpace;\n'+s.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    vec4 g1p=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      g1p=instanceMatrix*g1p;
    #endif
    g1point=(garageSpace*modelMatrix*g1p).xyz;`);
   s.fragmentShader='varying vec3 g1point;uniform float garageNight;uniform mat4 garageSpace;\n'+s.fragmentShader.replace('#include <aomap_fragment>',`
    #include <aomap_fragment>
    vec3 g1n=inverseTransformDirection(normal,viewMatrix);
    float g1x=g1point.x<-40.?-70.177:2.198;
    float g1w=g1point.x<-40.?2.115:1.514;
    float g1z=abs(fract((g1point.z-1.34)/3.268+.5)-.5)*3.268;
    float g1s=abs(abs(g1point.x-g1x)-g1w);
    float g1t=g1point.y<3.225?2.908:6.612;
    float g1d=1./(1.+.667*g1s*g1s+.411*g1z*g1z);
    float g1day=(1.-garageNight)*(1.-smoothstep(.13,11.36,g1point.z));
    float g1fade=(1.-smoothstep(g1w+.23,g1w+1.62,abs(g1point.x-g1x)));
    vec3 g1color=mix(vec3(.73,.89,1.),vec3(1.,.901,.728),g1fade);
    float g1edge=smoothstep(.0,.33,min(abs(g1point.y-g1t),abs(g1point.y-(g1t<3.?0.:3.414))));
    vec3 g1ambient=g1color*(.186+.214*g1d+.079*g1fade)*(.763+.236*g1edge);
    g1ambient+=vec3(.54,.63,.78)*g1day;
    reflectedLight.indirectDiffuse*=.206+.379*g1day;
    reflectedLight.indirectSpecular*=.27+.481*g1day;
    reflectedLight.directDiffuse*=.071+.794*g1day;
    totalEmissiveRadiance+=diffuseColor.rgb*g1ambient;
    ${kind?`
    if(g1n.y>.81){
     vec2 g1uv=abs(fract(g1point.xz/.774)-.5);
     float seam=smoothstep(.492,.5,max(g1uv.x,g1uv.y));
     vec3 eye=(garageSpace*vec4(cameraPosition,1.)).xyz;
     vec3 ref=normalize(g1point-eye);
     vec2 hit=g1point.xz+ref.xz*(g1t-g1point.y)/max(.058,-ref.y);
     float dz=abs(fract((hit.y-1.34)/3.268+.5)-.5);
     float trace=1.-smoothstep(.055,.209,abs(abs(hit.x-g1x)-g1w));
     float sw=(1.-smoothstep(.192,.338,dz))*trace*smoothstep(.084,.402,-ref.y);
     totalEmissiveRadiance=totalEmissiveRadiance*(1.-.287*seam)+vec3(1.,.922,.836)*.156*sw;
    }
    `:''}
    `);
  };
  m.customProgramCacheKey=()=>name+'-lobby-1';
 }
}
function parkBays(g,b,t,side){
 const {x,w}=g;
 const f=g.f,k=f.k;
 const X=x+side*(w+5.672),Z=18.068,L=27.831;
 const near=x+side*(w+.206),far=x+side*(w+11.352),color=b<1?0xb68539:0x397386;
 const previous=k.zone;
 f.ctr(X,b-.144,Z,11.351,.288,L,0x777a79,'parkingWall');
 f.ctr(X,t+.048,Z,11.351,.133,L,0x717a82,'parkingWall');
 f.wall(far,4.135,far,32.001,b,t,.17,stone,'parkingWall',false,false);
 for(let a of [4.194,31.954])f.wall(near,a,far,a,b,t,.131,stone,'parkingWall',false,false);
 for(let a of [5.08,11.837,18.594,25.351,31.167]){
  const q=x+side*(w+4.998);
  f.ctr(q,(b+t)*.5,a,.53,t-b,.55,stone,'parkingWall');
  f.ctr(q,b+1.244,a,.558,.759,.579,color,'parkingWall');
  f.ctr(q,b+.664,a,.56,.284,.582,ink,'parkingMetal');
 }
 f.ctr(far-side*.131,b+1.29,Z,.131,.581,L,color,'parkingWall');
 f.beam(far-side*.446,t-.205,4.21,far-side*.446,t-.205,31.883,.068,0x87372d,'parkingMetal');
 for(let i=0;i<=9;i++){
  const z=5.628+i*2.74;
  f.ctr(x+side*(w+8.314),b+.011,z,5.413,.012,.059,ivory,'parkingWall');
  if(i===9)break;
  if(i%3!==1){
   car(f,x+side*(w+8.546),z+1.378,side*PI*.5,b,i+side*17,{compact:true});
   k.zone=previous;
  }
  if(i%2===0)f.ctr(x+side*(w+4),t-.146,z+.53,2.439,.062,.123,ivory,'bright');
 }
}
function lobby(f,g,shafts,levels,index,liftLobby,liftX){
 const {x,d,w,keys}=g,{k}=f;
 const b=parkingLevels[index],t=(parkingLevels[index+1]??levels[0])-(index?.789:.324);
 const name=parkingLabels[index],w1=keys.length===2?2.115:1.514;
 const light=index?0xc29863:0xb8af8c;
 if(index===0){
  const prev=k.zone;
  for(let s of [-1,1]){
   const p=d+1.284*s;
   f.ctr(p,b+1.165,-.271,.115,2.33,.682,sand,'parkingMetal',0,true,true);
   f.ctr(p-.072*s,b+1.141,-.574,.044,2.22,.084,ivory,'galleryLine');
  }
  f.ctr(d,b+2.562,-.923,3.043,.493,.179,ink,'parkingMetal');
  f.sign(d+1.4,-1.022,d-1.4,-1.022,b+2.549,.379,'客梯   LIFT    G1','#f7e6bf','#242c32');
  f.ctr(d,b+2.284,-.475,2.651,.065,.947,trim,'parkingMetal');
  f.deck(d-1.464,-2.65,d+1.464,.045,b,stone,'parkingStone',.139);
  f.spawn('塘朗城 · '+(keys.length===2?'西':'东')+'侧街道入口',d,-7.912,.034,d,5.47,1.944);
  guide(k,f,'塘朗城 '+d+' 北口去客梯',[[d,-9.714,.034],[d,1.717,b],[x,4.68,b],[x,32.737,b]]);
  guide(k,f,'塘朗城 '+d+' 客梯返路面',[[x,33.726,b],[x,4.49],[d,1.664],[d,-7.71,.034]]);
  k.zone=prev;
 }else f.wall(x-w,.306,x+w,.306,b,t,.179,stone,'parkingWall',false,true);
 const cut=index?keys.map(j=>shafts[j]):[];
 f.deck(x-w,.0,x+w,38.675,b,0xaaaba7,'parkingStone',index?.324:.141,cut,{side:'parkingWall',soffit:'parkingWall'});
 f.ctr(x,t+.018,17.511,w*2-.018,.053,35.025,0x88878a,'parkingWall');
 for(let a of [-1,1]){
  const u=x+w*a,y=b+.763;
  for(let [z,Z]of [[0,4.383],[31.821,35.19]])f.wall(u,z,u,Z,b,t,.221,stone,'parkingWall',true,true);
  f.wall(u,4.31,u,31.94,b,y,.176,stone,'parkingWall',true,true);
  f.wall(u,4.31,u,31.94,t-.429,t,.217,stone,'parkingWall',true,true);
  f.wall(u,4.31,u,31.94,y,t-.428,.059,0x9aa5ad,'galleryPane',false,true);
  for(let i=0;i<10;i++){
   const z=4.41+i*3.034;
   f.ctr(u,y+(t-y)*.5,z,.139,t-y,.074,trim,'parkingMetal');
  }
  for(let h of [b+.18,y+.017,t-.427])f.ctr(u,h,17.469,.24,.06,34.905,trim,'parkingMetal');
  for(let h of [b+.257,t-.193])f.ctr(u-a*.121,h,17.482,.049,.041,34.903,light,'galleryLine');
  for(let i=0;i<10;i++){
   const z=1.34+i*3.268;
   f.ctr(x+a*w1,t-.048,z,.199,.084,2.656,trim,'parkingMetal');
   f.ctr(x+a*w1,t-.093,z,.131,.028,2.213,ivory,'galleryLine');
   if(i%4===0)k.light(f.p(x+a*w1,z),t-.194,4.314,7.551,0xffecd4);
  }
  parkBays(g,b,t,a);
 }
 for(let z of [6.717,19.48,30.473]){
  f.ctr(x,t-.261,z,2.82,.339,.143,ink,'parkingMetal');
  for(const d of [-1,1]){
   const sign=d<0?'↑  客梯   Lift    '+name:index?'G2    停车层':'↑  出口   Exit    G1';
   f.sign(x-1.317*d,z+.078*d,x+1.317*d,z+.078*d,t-.259,.281,sign,'#fff6d5','#1f272b');
  }
 }
 const bounds=keys.length===2?[-73.694,-66.703]:[.21,4.15];
 liftLobby(f,...bounds,b,t,index-2);
 for(const i of keys)guide(k,f,'塘朗城 '+name+' 客梯 '+i,[[x,6.791,b],[x,31.763],[liftX[i][0],33.961]]);
}
export function parking(city,f,shafts,levels,liftLobby,liftX){
 palette(f);forecourt(city,f);
 for(const e of entrances){
  const key='塘朗城地下大堂'+e.d;
  city.zone(key,f.p(e.x,17.29),68);
  for(let j=0;j<2;j++)lobby(f,{...e,f},shafts,levels,j,liftLobby,liftX);
 }
}
function forecourt(city,f){
 const {k}=f;
 city.zone('商业前庭',f.p(-42,-5),253);
 const b=.034;
 f.deck(-157,-10.43,73,-.238,b,0xc6c2b5,'slabs',.164,[],{uv:.248});
 for(let u of [-151.882,-125.717,-88.468,-51.471,-24.913,11.289,34.785,55.279,66.273]){
  bench(f,u,-6.722,b,PI,4,'街边休憩');
  for(const s of [-1,1]){
   const x=u+s*1.823;
   f.ctr(x,b+.294,-6.71,.154,.588,.154,0x435154,'parkingMetal',0,true,true);
   f.ctr(x,b+.664,-6.71,.152,.164,.152,0xffdbb1,'line');
   f.ctr(x,b+.761,-6.71,.185,.038,.185,ink,'parkingMetal');
  }
 }
 for(let z of [-10.129,-9.811,-7.176,-6.164,-3.718]){
  f.ctr(-42,b+.007,z,230,.013,.091,0x817869,'stone');
 }
 for(let i=0;i<35;i++){
  const x=-153.31+i*6.448;
  f.ctr(x,b+.004,-5.278,.044,.012,10.038,0x7b776e,'stone');
 }
 for(const x of [-117.282,-78.318,-9.635,28.172]){
  const [X,Z]=f.p(x,-6.983);
  k.bikeBays.push({x:X,z:Z,y:b+k.ground,a:f.a+.442,t:x<0?0:1});
  f.ctr(x,b+.015,-6.983,2.013,.008,.022,0xe1dcd4,'solid');
  for(let j of [-1,1]){
   f.ctr(x+.88*j,b+.014,-6.982,.025,.011,1.963,0xe8e4d6,'solid');
   f.beam(x+1.032*j,b,-6.773,x+1.032*j,b+.54,-6.773,.03,0x58646a,'steel');
   f.beam(x+1.032*j,b,-7.55,x+1.032*j,b+.54,-7.55,.03,0x58646a,'steel');
   f.beam(x+1.032*j,b+.54,-6.773,x+1.032*j,b+.54,-7.55,.03,0x58646a,'steel');
   k.solidBox(f.p(x+1.032*j,-7.16),b+.271,.061,.551,.824,f.a);
  }
 }
 for(const {d} of entrances){
  for(let j=-2;j<=2;j++){
   const x=d+j*.21;
   f.ctr(x,b+.014,-6.461,.108,.024,6.598,0x9c8c72,'stone');
  }
  for(let j of [-1,1]){
   const u=d+j*1.74;
   f.ctr(u,b+.247,-4.342,.177,.497,.177,sand,'parkingMetal',0,true,true);
   f.ctr(u,b+.531,-4.342,.149,.071,.149,0xffeed4,'galleryLine');
  }
 }
 guide(k,f,'塘朗城 临街人行道西段',[[-150.115,-8.725,b],[-70.165,-8.725,b],[-8.413,-8.725,b]]);
 guide(k,f,'塘朗城 临街人行道东段',[[-10.605,-8.725,b],[49.573,-8.725],[50.062,-10.717],[55.37,-10.717],[57.938,-8.725],[65.831,-8.725,b]]);
}
