import {setCoverage} from './floraCoverage.js';
import {thinSheet} from './floraLight.js';
import {windCode,shareBoundary} from './floraWind.js';
import {twigDistance,twigFrame,twigLook,detailedHeader,detailedVertex,shellTest} from './twigDetail.js';
import {T,V,D,PI,TAU,signal as U,smooth,clamp,lerp} from './base.js';
// Phenology for the 2026 calendar. Species placement follows identified
// photo groups. Every unlabelled tree is an estimate within that group.
export const botanical=['荔枝','榕树','香樟与秋枫','凤凰木','大王椰子','灌丛','黄花风铃木','紫花风铃木','木棉','红花羊蹄甲','疏枝行道树','伞形行道树','银叶扇棕','垂枝乔木','湖岸椰棕'];
const stands=[
 // x, z, radius, species, potential fraction
 [-267,132,81,6,.27],[-316,263,70,6,.26],[-3,-218,67,6,.244],[-79,342,77,6,.196],[83,153,69,6,.26],
 [-303,200,64,8,.254],[-22,-812,100,8,.131],[40,-764,87,6,.17],[233,-1196,112,6,.235],
 [-138,-12,85,7,.249],[-202,6,95,7,.19],[-165,303,85,7,.16],[-353,-128,72,7,.174],[-210,-259,68,7,.21],
 [-397,-374,146,2,.562],[-178,260,72,3,.196],[-211,294,97,3,.245],[-261,133,82,3,.195],[-314,220,85,3,.1],
 [295,-242,153,3,.159],[170,-54,110,3,.138],[-84,294,89,3,.21],
 [-407,130,77,9,.216],[-344,96,90,9,.15],[-246,93,82,9,.16],[-322,267,75,9,.165],
 [-77,-269,123,1,.414],[-85,-186,62,1,.399],[-212,-23,76,1,.482],[-205,310,81,1,.409],[-36,-501,162,1,.384]
];
function dust(x,z){
 let a=(x*45211+z*16477)|0;
 a=Math.imul(a^a>>>16,0x45d9f3b);a=Math.imul(a^a>>>16,0x45d9f3b);
 return ((a^a>>>16)>>>0)/4294967296;
}
export function woodland(x,z,t,h){
 if(t>=4)return t;
 let u=dust(x,z),v=dust(Math.floor(x*.047),Math.floor(z*.047));
 const high=h>11.65;
 if(x<-713||x>862||z>555||z< -1368)return u<.47?1:u<.7?0:2;
 if(z< -662&&x> -389&&x<686||z< -11&&z> -330&&x>103&&x<508||x>356&&x<812&&z< -327){
   if((high?.31:.136)<u&&v<.797)return 0;
 }
 const pick=dust(x*.102-7.,z*.363);
 for(let [ox,oz,R,k,w] of stands){
   if((x-ox)**2+(z-oz)**2>R*R||high&&(k===6||k===7))continue;
   let p=dust(Math.floor((x+9*k)/16),Math.floor((z-2*k)/16));
   if(.38*pick+.44*p+.18*dust(x,k*z)<w*.82+.12)return k;
 }
 if(x< -200&&z< -524||x< -380&&z<122||z> -584&&z< -167&&x>149||z< -730&&z> -1192){
  return v*.59+.41*u<.718?0:1;
 }
 return u<.22?0:u<.60?1:u<.927?2:3
}
export const seasons=[0,3,6,7,8,9];
export const layerFor=[15,1,2,16,4,5,17,18,19,20,10,11,12,13,14];
export const leaflet=[0,1,2,3,4,5,6,6,6,7,6,3,4,0,4];
const canopyHeights=[.97,1,1.075,.906,1,1,1,1,1.11,1],spread=[1.1,1.112,.901,1.219,1,1,.936,.892,.838,.934];
export function form(t,tree){
 if(t===4||t===5||t>=10)return;
 tree.scaleX*=spread[t]/canopyHeights[t];
 tree.s*=canopyHeights[t];
}
export function pollen(t,day){
 const window=(s,a,b,e)=>smooth(s,a,day)*(1.-smooth(b,e,day));
 let active=0,tile=0,shed=0;
 switch(t){
  case 0:{
    let blossoms=window(48,68,83,102),fruit=window(132,160,176,204);
    active=fruit>0?.129*fruit:.168*blossoms;tile=fruit>0?12:15;break
  }
  case 3:active=.137*window(108,142,177,216);tile=10;break;
  case 6:active=.536*window(53,65,80,98);tile=8;shed=.434*window(34,55,85,117);break;
  case 7:active=.427*Math.max(window(-1,0,57,99),smooth(319,351,day));tile=9;shed=.292*Math.max(window(-1,0,46,99),smooth(306,348,day));break;
  case 8:active=.226*window(48,67,84,117);tile=11;shed=.549*window(23,51,78,136);break;
  case 9:active=.224*Math.max(window(-1,0,36,72),smooth(334,367,day));tile=13;break;
 }
 return [active,tile,shed]
}
export function sprig(s,a,b,width,twist,color,core,t,r){
 const dir=b.clone().sub(a),n=dir.clone().normalize();
 const across=V().crossVectors(n,Math.abs(n.y)>.94?V(1,0,0):V(0,1,0)).normalize().applyAxisAngle(n,twist);
 const face=V().crossVectors(across,n).normalize(),threshold=r(),dry=r(),st=leaflet[t];
 const bend=(r()-.41)*.277*width,droop=(r()-.11)*.143*width,angle=(r()-.5)*.521;
 let k=s.p.length/3;s.twig??=[];s.guide??=[];s.shoots??=[];
 const center=a.clone().lerp(b,.5).addScaledVector(face,bend);center.y-=droop*.25;
 const axis=across.clone().multiplyScalar(width),model=new T.Matrix4().makeBasis(axis,dir,face.clone().multiplyScalar(width)).setPosition(a);
 s.shoots.push({model,center,dry,threshold,color,bend:bend/width,drop:droop/dir.length(),twist:angle});
 // Each shoot bends at the middle and twists as it reaches its youngest leaves.
 const u0=(st%4+.004)/4,v0=(3-Math.floor(st/4)+.004)/4;
 for(let j=0;j<3;j++)for(let m=0;m<2;m++){
   const v=j/2;
   const p=a.clone().addScaledVector(dir,v).addScaledVector(across,(m-.5)*width);
   p.addScaledVector(face,bend*(1-Math.abs(2*v-1))+angle*(m-.5)*v*width);p.y-=droop*v*v;
   const normal=p.clone().sub(core);
   normal.y=normal.y*.819+.88;normal.normalize().addScaledVector(n,.292).normalize();
   if(face.dot(normal)<0)normal.addScaledVector(face,-.168);else normal.addScaledVector(face,.168);
   normal.normalize();
   s.p.push(p.x,p.y,p.z);s.n.push(normal.x,normal.y,normal.z);
   s.c.push(color.r,color.g,color.b);s.uv.push(u0+m*.248,v0+v*.248);
   s.guide.push(center.x,center.y,center.z);
   s.twig.push((st%4)*.25,(3-Math.floor(st/4))*.25,threshold,dry)
 }
 s.i.push(k,k+1,k+3,k,k+3,k+2,k+2,k+3,k+5,k+2,k+5,k+4)
}
export function leavesGeo(s){
 const geo=s.toGeo();
 if(s.twig)geo.setAttribute('shoot',new T.Float32BufferAttribute(s.twig,4));
 if(s.guide)geo.setAttribute('clusterCenter',new T.Float32BufferAttribute(s.guide,3));
 geo.userData.sprays=s.shoots;
 return geo
}
export const selectFrond=`
 vec2 twigUV=uv;
 float bud=0.;
 #ifdef FLOWERING
 if(shoot.w<phen.z){gl_Position=vec4(5.,5.,5.,1.);return;}
 if(shoot.z<phen.x){
   twigUV=uv-shoot.xy+vec2(mod(phen.y,4.),3.-floor(phen.y/4.))*.25;
   bud=1.;
 }
 #endif
`;
const blade=windCode+`
 attribute vec4 shoot;
 uniform vec3 phen;
 varying vec4 ph;
 varying vec3 leafW;
`;
const deform=`
  #include <begin_vertex>
  #ifdef USE_INSTANCING
   vec4 root=vec4(instanceMatrix[3].xyz,length(instanceMatrix[1].xyz));
   vec3 p0=(instanceMatrix*vec4(transformed,1.)).xyz;
   float tip=4.*(uv.y-shoot.y);
   transformed+=crownMotion(root,p0,1.,tip,shoot.z*31.8);
   leafW=(instanceMatrix*vec4(transformed,1.)).xyz;
  #else
   leafW=transformed;
  #endif
  ph=vec4(normal.y,bud,shoot.z,shoot.w);
`;
const relief=`
 #include <normal_fragment_begin>
 if(!gl_FrontFacing)normal=-normal;
 float nearLeaf=1.-smoothstep(7.,31.,length(vViewPosition));
 if(nearLeaf>.003){
   vec3 os=texture2D(sprigField,vMapUv).rgb;
   vec2 du=dFdx(vMapUv),dv=dFdy(vMapUv);
   vec3 vA=-dFdx(vViewPosition),vB=-dFdy(vViewPosition);
   vec3 axisX=normalize(vA*dv.y-vB*du.y+vec3(.00000001));
   vec3 axisY=normalize(vB*du.x-vA*dv.x+vec3(.00000001));
   float sense=sign(du.x*dv.y-du.y*dv.x);
   vec3 perturb=(axisX*(os.x-.498)+axisY*(os.y-.498))*1.064*sense;
   normal=normalize(normal+nearLeaf*perturb);
 }
`;
export function canopyMaterial(t,phen,depth=false,landmark=false){
 let opts={map:D.tex.foliage,side:T.DoubleSide,alphaTest:.342,vertexColors:true};
 let m=depth?new T.MeshDepthMaterial({...opts,depthPacking:T.RGBADepthPacking}):new T.MeshStandardMaterial({...opts,roughness:.615,metalness:0});
 m.defines={...m.defines,FLOWERING:1};
 m.name=(depth?'叶影 · ':'树冠 · ')+botanical[t];
 m.customProgramCacheKey=()=>(depth?'sprigDepth39':'sprigShade39')+(landmark?'_landmark':'');
 m.onBeforeCompile=q=>{
   Object.assign(q.uniforms,{twigDistance,twigFrame,twigLook,phen,beat:U.time,speed:U.wind,airDir:U.windDir,airflow:U.windFlow,sprigField:{value:D.tex.foliageField}});
   q.vertexShader=detailedHeader+blade+q.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n'+detailedVertex+selectFrond+'\n vMapUv=twigUV;').replace('#include <begin_vertex>',deform);
   q.fragmentShader='varying float detailed;\n'+q.fragmentShader.replace('#include <alphatest_fragment>','#include <alphatest_fragment>\n'+shellTest);
   if(landmark)setCoverage(q);else shareBoundary(q,t===5);
   if(depth)return;
   q.fragmentShader='uniform sampler2D sprigField;varying vec4 ph;varying vec3 leafW;\n'+q.fragmentShader.replace('#include <normal_fragment_begin>',relief);
   thinSheet(q,'ph.z*2.-1.');
 };
 return m
}

