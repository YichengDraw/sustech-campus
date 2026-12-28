import {signal as sky} from '../src/base.js';
import {routeBoards} from './wayfinding.js';
import {contactMap} from './roots.js';
import {leafAtlas} from './leaves.js';

export function groveMaterials({THREE:T,textures:tex={}}){
 const mat={},local=[],time={value:0};
 const {texture:maps,repaint,uv:poster}=routeBoards(T);
 const {texture:leaf,uv:leafUV}=leafAtlas(T);
 local.push(maps,leaf);
 function surface(id,label,r,m,c,extras={},uv=[1,1],cast=true){
   let q=mat[id]=new T.MeshStandardMaterial({name:'步道公园 · '+label,roughness:r,metalness:m,
     color:0xffffff,vertexColors:true,...extras});
   q.color.setRGB(...c);
   q.userData={units:uv,cast};
   return q
 }
 const normal=(s)=>new T.Vector2(s,s);
 // Keep all global texture transforms unchanged, including those used in adjacent buildings.
 const wood=tex.wood?.clone();if(wood){wood.center.set(.5,.5);wood.rotation=Math.PI*.5;wood.needsUpdate=true;local.push(wood)}
 const boards=surface('boards','红棕塑木',.628,.018,[5.57,9.7,12.8],{map:wood},[1.52,1.03]);
 const steps=surface('aggregate','浅色洗石米',.816,.025,[1.86,2.05,2.36],{map:tex.pebble,normalMap:tex.pebbleN,normalScale:normal(.423)},[1.16,1.16],false);
 const mortar=surface('cement','细石混凝土',.818,.018,[2.47,2.87,3.42],{map:tex.concrete,normalMap:tex.concreteN,normalScale:normal(.43)},[2.4,2.4],false);
 const steel=surface('steel','拉丝钢管',.312,.623,[1.0,1.0,1.0]);
 const rail=surface('rail','深灰涂装钢',.449,.419,[1,1,1]);
 const bark=surface('branch','荔枝树皮',.914,0,[1.01,1.07,1.14],{map:tex.bark});
 const sign=surface('map','林间图牌',.56,.031,[1.03,1.035,1.04],{map:maps},undefined,false);
 sign.emissiveMap=maps;sign.emissive.setHex(0xffead5);
 const light=surface('diffuser','庭园灯罩',.401,.043,[1,1,1],{emissive:0xffd5a0},undefined,false);
 const blade=surface('botany','荔枝、海芋与山茶',.715,.021,[1.1,1.16,1.11],{map:leaf,side:T.DoubleSide,alphaTest:.385,forceSinglePass:true});
 surface('fruit','荔枝果皮',.614,.022,[1.0,1.0,.95],{normalMap:tex.pebbleN,normalScale:normal(.47)},undefined,false);
 surface('mulch','落叶与路面果皮',.847,.012,[1.05,1.06,.99],{map:leaf,side:T.DoubleSide,alphaTest:.41,forceSinglePass:true},undefined,false);
 blade.onBeforeCompile=s=>{
   s.uniforms.uT=time;s.uniforms.wind=sky.wind;s.uniforms.sunDir=sky.sun;
   s.vertexShader='uniform float uT,wind;\n'+s.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     float lean=sin(uT*1.7+position.x*.447+position.z*.635)*.37+sin(uT*.757+position.z*.312)*.61;
     transformed.xz+=vec2(.014,-.01)*lean*clamp(wind,.25,2.);
   `);
   s.fragmentShader='uniform vec3 sunDir;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
     vec3 normBack=inverseTransformDirection(normal,viewMatrix);
     float trans=clamp(dot(-normBack,sunDir),.0,1.)*.41+.057;
     outgoingLight+=diffuseColor.rgb*trans;
     #include <opaque_fragment>
   `)
 };
 blade.customProgramCacheKey=()=> 'grove_leaves_1';
 const soilTex=contactMap(T);local.push(soilTex);
 const soil=surface('soil','树根与土壤',.942,.011,[1.33,1.39,1.47],
  {map:tex.pebble,alphaMap:soilTex,transparent:true,opacity:.937,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1},[1,1],false);
 mat.contact=new T.MeshBasicMaterial({name:'座椅边缘接触阴影',color:0x1b120a,alphaMap:soilTex,transparent:true,depthWrite:false,opacity:.46});
 const wet=[[boards,.628,.341],[steps,.816,.469],[mortar,.818,.47],[steel,.312,.218],[rail,.449,.321],[bark,.914,.709],[blade,.715,.463]];
 for(let [m] of wet)m.userData.dry=m.color.clone();
 function update(night,t){
   const w=sky.wet.value;
   for(let [m,d,r] of wet){m.roughness=d+(r-d)*w;m.color.copy(m.userData.dry).multiplyScalar(1-(m.metalness>.32?.053:.225)*w)}
   sign.emissiveIntensity=.017+night*.115;light.emissiveIntensity=.022+night*3.1;time.value=t;
 }
 return {mat,poster,repaint,leafUV,update,dispose(){for(let item of local)item.dispose()}}
}
