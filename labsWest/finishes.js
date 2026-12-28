import {oxide} from './courtDetail.js';
import {textiles} from '../engineering/furnishings.js';
import {rand} from '../science/kit.js';
// Use the common carpet and micro-perforated maple panels. The red atrium stair in VR 21
// has a granular paint finish, with silver skirting and brushed metal on its handrails.
export function finishes(K){
 textiles(K);
 const {T,mat}=K,r=rand(411);
 const field=(n,fn,color=false)=>{
  const canvas=document.createElement('canvas');canvas.width=canvas.height=n;
  const c=canvas.getContext('2d'),im=c.createImageData(n,n),p=im.data;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    let v=fn(x,y),i=(x+y*n)*4;
    p[i]=p[i+1]=p[i+2]=v;p[i+3]=255
  }
  c.putImageData(im,0,0);
  const tex=new T.CanvasTexture(canvas);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=5;
  if(color)tex.colorSpace=T.SRGBColorSpace;K.dynamic.push(tex);return tex
 };
 // Large, lightly mottled cement panels with fine recessed joints.
 mat.pier.userData.units=[10.29,8.54];
 mat.pier.map=field(512,(x,y)=>{
   const q=x%128,v=y%128;
   const seam=v===0?20:q===0?10:v===1?-3:0;
   return 237-seam+(r()+r()+r()-1.5)*7+3*Math.sin(x*.047+y*.011)*Math.sin(y*.062)
     +2.6*Math.cos(x*.135+y*.027)*Math.sin(y*.188+x*.023)-(r()<.004?25:0)
 },true);
 mat.pier.color.setRGB(.948,.967,.978);
 mat.pier.roughness=.714;mat.pier.bumpMap=mat.pier.map;mat.pier.bumpScale=.0028;
 mat.pave.roughness=.813;mat.pave.bumpMap=mat.pave.map;mat.pave.bumpScale=.008;
 mat.pave.color.setRGB(.83,.773,.741);
 mat.carpet.color.setScalar(1.72);
 mat.fabric.map=field(256,(x,y)=>238+(.5-r())*15+((x+~~(y*.5))%3===0?-11:5)+(y%2===1?6:-4),true);
 mat.plaster.bumpMap=field(256,()=>128+(r()+r()+r()-1.5)*89);
 mat.plaster.bumpScale=.00178;
 // Matte PVC and stippled orange render. The second scale of irregular
 // flecks keeps the rough finish visible from the far side of the stairs.
 const tiled=n=>Float32Array.from({length:n*n},()=>r()-.5);
 const grid=tiled(64),small=tiled(128),broad=tiled(16);
 const noise=(a,x,y)=>{
   let n=Math.sqrt(a.length),u=x*n/512,v=y*n/512,l=Math.floor(u),b=Math.floor(v);
   const at=(s,t)=>a[(l+s)%n+((b+t)%n)*n];
   u-=l;v-=b;
   return ((1-u)*at(0,0)+u*at(1,0))*(1-v)+((1-u)*at(0,1)+u*at(1,1))*v
 };
 mat.terracotta=mat.plaster.clone();
 mat.terracotta.name='中庭橘红颗粒涂层';
 oxide(mat.terracotta,r,field,noise,small,grid,broad);
 mat.courtCoat=mat.trim.clone();
 mat.courtCoat.name='一科中庭 · 扶手烤漆';
 mat.courtCoat.roughness=.52;mat.courtCoat.metalness=.22;mat.courtCoat.envMapIntensity=.64;
 mat.terracotta.roughness=.861;
 mat.terracotta.userData.units=[1,1];
 mat.vinyl=mat.plaster.clone();
 mat.vinyl.name='一科中庭哑光卷材';mat.vinyl.roughness=.64;mat.vinyl.color.setRGB(1.059,.993,.97);
 mat.vinyl.map=field(512,(x,y)=>243+5*(r()+r()-1)+6*noise(broad,x,y)+4*noise(grid,x,y),true);
 mat.vinyl.userData.units=[2.18,2.18];
 mat.vinyl.onBeforeCompile=mat.plaster.onBeforeCompile;
 mat.vinyl.customProgramCacheKey=()=> 'west_vinyl';
 mat.guide=mat.strip.clone();mat.guide.name='中庭楼梯侧灯';
 mat.guide.emissive.set(0xfff8d9);mat.guide.emissiveIntensity=1.18;
 mat.guide.map=mat.guide.emissiveMap=field(128,(x,y)=>145+98*Math.exp(-((x-64)**2)/407)+9*Math.sin(y*Math.PI/128),true);
 // The courtyard roof is translucent. The evening sky remains visible through it.
 mat.diffuser=mat.screen.clone();mat.diffuser.name='一科漫射采光顶';
 mat.diffuser.opacity=.739;mat.diffuser.roughness=.446;
 mat.diffuser.onBeforeCompile=s=>{
   s.uniforms.dayRoof=K.materials.night;
   s.fragmentShader='uniform float dayRoof;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`
     #include <emissivemap_fragment>
     totalEmissiveRadiance+=vec3(.93,.98,1.)*mix(1.97,.015,dayRoof);
   `)
 };
 mat.diffuser.customProgramCacheKey=()=> 'west_skylight';
 mat.roomLED=mat.glow.clone();mat.roomLED.name='会议室嵌灯';
 mat.roomLED.emissive.set(0xf3f7ff);mat.roomLED.emissiveIntensity=2.91;
 mat.lightPanel=mat.glow.clone();mat.lightPanel.name='漫射顶灯';
 mat.lightPanel.emissive.set(0xffebbf);mat.lightPanel.emissiveIntensity=1.37;
 // Filtered daylight through cloth blinds. The reveal darkens at the perimeter
 // and warms up to room colour when the exterior gets dark.
 mat.blind=mat.inside.clone();mat.blind.name='窗帘布';mat.blind.side=T.DoubleSide;mat.blind.roughness=.884;
 mat.blind.onBeforeCompile=s=>{
   s.uniforms.filmNight=K.materials.night;
   s.vertexShader='varying vec2 blindUv;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nblindUv=uv;');
   s.fragmentShader='varying vec2 blindUv; uniform float filmNight;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`
    #include <emissivemap_fragment>
    float blendEdge=smoothstep(.0,.093,min(min(blindUv.x,1.-blindUv.x),min(blindUv.y,1.-blindUv.y)));
    float ribs=1.+.081*sin(blindUv.y*397.)*(1.-smoothstep(.002,.01,fwidth(blindUv.y)));
    float shade=.397+.234*blendEdge+.247*blindUv.y;
    totalEmissiveRadiance+=ribs*shade*diffuseColor.rgb*mix(vec3(.35,.401,.479),vec3(.094,.103,.112),filmNight);
   `)
 };
 mat.blind.customProgramCacheKey=()=> 'west_roller';
 mat.screen.opacity=.266;mat.screen.envMapIntensity=1.141;
 // The float left a smoother finish on the horizontal and sloping caps.
 const plasterLayer=mat.plaster.onBeforeCompile;
 mat.terracotta.onBeforeCompile=(s,r)=>{
   plasterLayer(s,r);
   s.vertexShader='varying float westCap;\n'+s.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     westCap=smoothstep(.63,.89,normal.y);
   `);
   s.fragmentShader='varying float westCap;\n'+s.fragmentShader.replace('#include <map_fragment>',`
     vec3 paintWest=texture2D(map,vMapUv).rgb;
     diffuseColor.rgb*=mix(paintWest,vec3(.689),westCap*.76);
   `)
 };
 mat.terracotta.customProgramCacheKey=()=> 'west_rust';
 mat.glass.side=T.DoubleSide;mat.glass.forceSinglePass=true
}
