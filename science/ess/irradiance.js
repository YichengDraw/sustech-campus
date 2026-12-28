import {inverse} from '../kit.js';
// Camera-space light reads keep the old 516-slice bounds on the original
// floor. The 108-slice upper wing rotates XZ and has independent edge guards.
export const earthLights=`
 vec3 scOffset=sciP+scN*.233+vec3(0.,.064*(1.-abs(scN.y)),0.);
 vec3 scUVW=(scOffset-scBase)*scInv;
 vec3 scField=clamp(scUVW,vec3(.002),vec3(.998));
 if(textureSize(scGI,0).z>516){
   scField.z=min(scField.z,515.45/624.);
   scUVW.z*=624./516.;
   if(sciP.y>7.971&&sciP.y<16.386&&sciP.x>89.476&&sciP.x<113.528&&sciP.z>57.411&&sciP.z<142.187){
     vec3 rot=vec3((scOffset.z-54.92)/.298,(scOffset.y-7.64)/.286,516.+(115.91-scOffset.x)/.268);
     scField=clamp(rot,vec3(.53,.53,516.53),vec3(299.47,31.47,623.47))/vec3(300.,32.,624.);
     scUVW=vec3(.5,.5,.5);
   }
 }
 vec3 ipLight=texture(scGI,scField).rgb;`;
export function wingSection(K,name,area,y0,y1,distance,fn){
 const [x,z,u,v]=area;
 const group=K.zone(name,.5*(x+u),.5*(z+v),Math.hypot(u-x,v-z)*.51+distance+31,fn);
 (K.internal??=[]).push({g:group,test:(a,y,b)=>{
   if(y<y0-1.34||y>y1+1.25)return false;
   const dx=Math.max(x-a,a-u,0),dz=Math.max(z-b,b-v,0);
   return dx*dx+dz*dz<distance*distance
 }});
 return group
}
export function earthVisibility(k,out){
 const prev=out.update;
 out.update=(dt,t,cam,night)=>{
   prev(dt,t,cam,night);
   const [x,z]=inverse(cam.position.x,cam.position.z);
   const y=cam.position.y-k.elevation;
   for(let b of k.internal||[])b.g.visible=b.test(x,y,z)
 };
 return out
}

// The curtain covers only the window of E3152. Reduce the sky component
// entering through that opening. Keep the electrical lighting, switches and
// screen emission independent. Evaluate the moving teaching screen separately.
const daylight=`
 if(essClosure>.001&&sciP.x>100.406&&sciP.x<112.685&&sciP.z>70.61&&sciP.z<77.89&&sciP.y>8.267&&sciP.y<11.47){
    float roomDay=essClosure*(.647+.29*smoothstep(104.,112.,sciP.x));
    reflectedLight.directDiffuse*=1.-roomDay;
    reflectedLight.directSpecular*=1.-roomDay;
    reflectedLight.indirectDiffuse*=1.-roomDay*.581;
    reflectedLight.indirectSpecular*=1.-roomDay*.581;
 }
`;
const polish=`
  {
   vec3 here=scLocalOf(cameraPosition-scRoot);
   vec3 n=scLocalOf(inverseTransformDirection(normal,viewMatrix));
   vec3 d=reflect(normalize(sciP-here),n);
   float fres=pow(1.-clamp(dot(d,n),0.,1.),4.);
   if(d.y>.01&&n.y>.69){
      vec2 hit=sciP.xz+d.xz*(11.303-sciP.y)/d.y;
      vec2 dist=abs(hit-vec2(106.553,74.254));
      vec2 margin=dist-vec2(5.601,1.204);
      float line=abs(max(margin.x,margin.y));
      float width=.267+.37*(1.-d.y);
      float band=pow(max(0.,1.-line/width),2.);
      outgoingLight+=scPower*(.098+.172*fres)*band*vec3(1.,.899,.811);
   }
   if(n.y>.668&&d.x<-.038){
      vec2 hit=sciP.zy+(100.512-sciP.x)*d.zy/d.x;
      vec2 uv=.5+(hit-vec2(74.4,10.143))/vec2(-2.712,1.781);
      vec2 k=1.-smoothstep(vec2(.454),vec2(.628),abs(uv-.5));
      if(k.x*k.y>.002){
        vec3 lit=textureLod(essSheet,clamp(uv,.016,.984),4.84+1.729*fres).rgb;
        outgoingLight+=k.x*k.y*vec3(1.,.901,.84)*lit*(.056+.241*fres);
      }
   }
  }
`;
export function woodAndCurtain(k){
 if(!k.essCurtain)return;
 for(let key of ['essHide','essTile','essVelvet','essWeave','essChrome','essLaminate','essLacquer','essWalnut','honey','plaster','inside','trim','seatBase','essPrint','essBadge','fabric']){
   const m=k.mat[key];
   if(!m)continue;
   const before=m.onBeforeCompile,cache=m.customProgramCacheKey();
   m.onBeforeCompile=function(s,r){
      before.call(this,s,r);
      if(!s.fragmentShader.includes('varying vec3 sciP'))return;
      s.uniforms.essClosure=k.essCurtain;
      const head='#include <aomap_fragment>';
      s.fragmentShader='uniform float essClosure;\n'+s.fragmentShader.replace(head,daylight+'\n'+head);
      if(key==='essWalnut'){
         s.uniforms.essSheet={value:k.mat.essView1.map};
         const finish='#include <opaque_fragment>';
         s.fragmentShader='uniform sampler2D essSheet;\n'+s.fragmentShader.replace(finish,polish+'\n'+finish)
      }
   };
   m.customProgramCacheKey=()=>cache+'-ess-blind'+(key==='essWalnut'?'-oak':'');
 }
}
