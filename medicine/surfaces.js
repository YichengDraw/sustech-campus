import {finTexture} from './finprofile.js';
import {finishes} from '../academic/finishes.js';
import {transplant} from '../academic/landscape.js';
import {rand} from '../science/kit.js';
export function finishesMed(k,args){
 const art=finishes(k);
 transplant(k,args);
 const {mat,T}=k;
 const maps=[],random=rand(239);
 function tex(label,w,h,paint,repeats=true){
   const g=document.createElement('canvas');g.width=w;g.height=h;
   const p=g.getContext('2d');paint(p,w,h);
   const src=new T.CanvasTexture(g);src.name=label;src.colorSpace=T.SRGBColorSpace;
   src.anisotropy=8;
   if(repeats)src.wrapT=src.wrapS=T.RepeatWrapping;
   maps.push(src);return src
 }
 function standard(id,name,rough,metal,cast,extra={}){
   const m=mat[id]=new T.MeshStandardMaterial({name,vertexColors:true,roughness:rough,metalness:metal,...extra});
   m.userData.cast=cast;
   return m
 }
 const coat=tex('烤漆铝单板 · 接缝',512,128,(p,w,h)=>{
   p.fillStyle='#fbfcfd';p.fillRect(0,0,w,h);
   for(let i=0;i<12000;i++){
    p.fillStyle='rgba(125,135,140,.052)';p.fillRect(random()*w,random()*h,random()*2,.75)
   }
   p.fillStyle='rgba(141,149,153,.68)';p.fillRect(0,0,.91,h);
   p.fillStyle='rgba(255,255,255,.8)';p.fillRect(1,0,2.8,h);
   p.fillStyle='rgba(156,162,165,.39)';p.fillRect(0,0,w,.87)
 });
 standard('shell','弧形氟碳铝板',.272,.055,true,{map:coat,envMapIntensity:.793});
 finTexture(k,standard,tex);
 const slat=tex('设备层水平通风口',96,512,(p,w,h)=>{
   p.clearRect(0,0,w,h);
   for(let j=0;j<16;j++){
    const y=j*32;
    p.fillStyle='#c8cbd2';p.fillRect(0,y,w,18);
    p.fillStyle='#ffffff';p.fillRect(0,y,w,5);
    p.fillStyle='#949aa5';p.fillRect(0,y+13,w,6)
   }
 });
 const louvers=standard('slotted','水平金属百叶',.329,.382,false,{side:T.DoubleSide,map:slat,transparent:true,forceSinglePass:true,depthWrite:false,opacity:.961});
 louvers.onBeforeCompile=s=>{
   s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',[
    '#include <map_fragment>',
    'float slotView=abs(dot(normalize(vViewPosition),normalize(vNormal)));',
    'diffuseColor.a=min(.978,diffuseColor.a*(1.178+(1.-slotView)*.43));'
   ].join('\n'))
 };
 const profile=tex('立面下缘金铜条',64,512,(p,w,h)=>{
   for(let j=0;j<16;j++){
    const y=32*j,g=p.createLinearGradient(0,y,0,y+32);
    for(let [l,c]of [[0,'#9e8670'],[.17,'#fff9e9'],[.41,'#f2ebe4'],[.88,'#e4d9c7'],[1,'#5e5148']])g.addColorStop(l,c);
    p.fillStyle=g;p.fillRect(0,y,w,32)
   }
 });
 standard('goldRib','暖金条形板',.43,.274,true,{map:profile});
 standard('sealBay','铝合金窗套',.307,.492,false,{side:T.DoubleSide});
 standard('backing','遮阳翼背板',.644,.038,true,{side:T.DoubleSide});
 standard('drape','百叶内衬板',.83,.013,true,{side:T.BackSide});
 const vision=standard('vision','低辐射玻璃',.115,.059,false,{side:T.DoubleSide,forceSinglePass:true,transparent:true,depthWrite:false,opacity:.477,envMapIntensity:1.23});
 vision.onBeforeCompile=s=>{
   s.uniforms.medNight=k.materials.night;
   s.fragmentShader='uniform float medNight;\n'+s.fragmentShader.replace('#include <opaque_fragment>', [
    'float medOblique=1.-abs(dot(normalize(vViewPosition),normal));',
    'float medK=smoothstep(4.5,27.,length(vViewPosition));',
    'diffuseColor.a=gl_FrontFacing?mix(.43+medOblique*.228,.839+.144*medOblique,medK)*mix(1.,.703,medNight):.215;',
    'outgoingLight=gl_FrontFacing?outgoingLight*vec3(.106,.233,.274)+vec3(.002,.014,.022)*(1.-medNight):outgoingLight*.624;',
    '#include <opaque_fragment>'
   ].join('\n'))
 };
 vision.customProgramCacheKey=()=>'med-clear-fresnel-1';
 mat.window.opacity=.276;mat.window.envMapIntensity=.985;
 mat.glass.color.setHex(0xbcdfdf);mat.glass.envMapIntensity=1.126;
 const glass=mat.glass.onBeforeCompile;
 mat.glass.onBeforeCompile=(s,r)=>{
    glass(s,r);
    s.fragmentShader=s.fragmentShader.replace('vec2 scUv=scPane.xy;','vec2 scUv=vec2(fract(scPane.x),scPane.y);')
      .replace('vec3(.047,.072,.103)','vec3(.023,.051,.081)')
      .replace('.07+scLit*.12','.062+scLit*.135');
 };
 mat.glass.customProgramCacheKey=()=>'medical-panes-02';
 const release=k.materials.dispose;k.materials.dispose=()=>{release();maps.forEach(t=>t.dispose())};
 return {...art,tex,standard}
}
