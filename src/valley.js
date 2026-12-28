// Broad directional shadow outside the surveyed campus. The city and
// ridgelines also enter the tighter campus shadow, even behind the camera.
import {T,D,V,signal as U,smooth} from './base.js';
export const province={
  mountainLight:{value:new T.Matrix4()},
  regionalDepth:{value:null},regionalBias:{value:new T.Vector3()},
  bearingRay:U.sun
};
export const horizonShadow=`
uniform highp sampler2DShadow regionalDepth;
uniform mat4 mountainLight;
uniform vec3 regionalBias,bearingRay;
float ridgeShadow(vec3 p,vec3 N){
 if(regionalBias.z<.0001)return 1.;
 float glancing=clamp(1.-dot(N,bearingRay),0.,1.);
 vec3 v=(mountainLight*vec4(p+N*regionalBias.y*(.16+1.04*glancing),1.)).xyz;
 vec2 border=.5-abs(v.xy-.5);
 float fade=smoothstep(.0,.06,min(border.x,border.y));
 if(fade<.001)return 1.;
 v.z-=regionalBias.y*(.069+.223*glancing)/17200.;
 vec3 k1=vec3(.633,.251,0.)*regionalBias.x;
 vec3 k2=vec3(-.251,.633,0.)*regionalBias.x;
 float c=texture(regionalDepth,v+k1)+texture(regionalDepth,v-k1)+texture(regionalDepth,v+k2)+texture(regionalDepth,v-k2);
 return mix(1.,c*.25,fade*regionalBias.z);
}
`;
export function terrainSun(r,scene,climate,sun,projection,cp,right,up){
 let target=null,size=0;
 const bias=province.regionalBias.value,px=province.mountainLight.value;
 const cam=new T.OrthographicCamera(-1,1,1,-1,.5,17200);
 const record=D.valley={frames:0,enable:true};
 function render(force){
   const q=climate.quality,n=Math.min(r.capabilities.maxTextureSize,[1024,2304,3584,5376][q]);
   const sinEl=U.sun.value.y;
   const lit=(1.-smooth(.68,.976,U.night.value))*smooth(.018,.36,climate.sun.intensity);
   bias.z=record.enable?lit:0;
   if(!force&&n===size)return;
   if(size!==n){
     target?.dispose();size=n;record.size=n;
     const d=new T.DepthTexture(n,n,T.UnsignedIntType);
     d.minFilter=d.magFilter=T.LinearFilter;d.compareFunction=T.LessEqualCompare;
     target=new T.WebGLRenderTarget(n,n,{format:T.RedFormat,depthBuffer:true,depthTexture:d,generateMipmaps:false});
     province.regionalDepth.value=d
   }
   const width=4920,height=686+sinEl*4620;
   cam.left=-(cam.right=width);cam.bottom=-(cam.top=height);
   bias.x=1/n;bias.y=2*width/n;
   cam.position.copy(cp).addScaledVector(U.sun.value,8990);cam.position.y+=169;
   cam.quaternion.copy(sun.quaternion);
   cam.updateMatrixWorld();cam.updateProjectionMatrix();
   px.copy(projection).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse);
   r.setRenderTarget(target);r.render(scene,cam);record.frames++
 }
 return render
}
