import * as T from 'three';
import {D} from '../src/base.js';
import {patches} from './museum-floor.js';
const n=x=>Number(x).toFixed(7);
const v=x=>'vec'+x.length+'('+x.map(n).join(',')+')';
export function acquire(k){
 const url=k.assets['museum-irradiance.webp'];
 if(!url)return null;
 const old=D.tex?.['museum-irradiance'];
 const map=old??new T.TextureLoader().load(url);
 map.flipY=false;map.colorSpace=T.NoColorSpace;map.wrapS=map.wrapT=T.ClampToEdgeWrapping;
 map.minFilter=T.LinearMipmapLinearFilter;map.anisotropy=3;map.needsUpdate=true;
 if(!old)k.bakedTextures.push(map);
 return map;
}
// Fully diffuse receivers use the cached finite-area lamp integral; the
// polished and movable pieces retain the live angular lamp calculation.
export function transfer(name){
 const {width:w,height:h}=patches;
 return patches.patches.filter(q=>q.materials.includes(name)).map(q=>{
  return `
    if(dot(cN,${v(q.n)})>.822){
      vec3 rel=mp-${v(q.p)};
      if(abs(dot(rel,${v(q.n)}))<${n(q.edge)}){
        vec2 st=vec2(dot(rel,${v(q.u)}),dot(rel,${v(q.v)}))*${v([1/q.w,1/q.h])};
        if(min(st.x,st.y)>=0.&&max(st.x,st.y)<=1.){
          vec2 uv=${v([q.x/w,q.y/h])}+st*${v([q.W/w,q.H/h])};
          vec3 energy=textureLod(mDirect,uv,clamp(log2(.158*length(vViewPosition)),0.,2.)).rgb;
          vec2 direct=energy.gb*energy.gb*2.;
          litWall=vec3(1.,.787,.554)*direct.x+vec3(.883,.939,1.)*direct.y;
          mOcc=.052+.948*smoothstep(.0,.971,energy.x);
          mCached=true;
        }
      }
    }`;
 }).join('\n');
}

