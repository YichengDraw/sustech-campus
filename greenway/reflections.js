import {signal} from '../src/base.js';
import {probeCells} from './probes.js';
import {reflectionField} from '../science/glazing.js';

const helpers=`
 uniform sampler2D scProbeImages;
 uniform vec3 gwOrigin[16],gwLow[16],gwHigh[16];
 uniform vec2 gwAxis[16];
 uniform float gwMix,gwNight,gwCloud,gwRows,gwDamp;
 float gwDist(int k,vec3 p){vec3 q=p-gwOrigin[k];return dot(q,q);}
 vec3 gwRead(int k,vec3 p,vec3 d,float level){
    vec3 delta=p-gwOrigin[k];
    vec2 a=gwAxis[k];
    mat2 basis=mat2(a.x,-a.y,a.y,a.x);
    vec3 ray=d,src=delta;
    ray.xz=basis*d.xz;
    src.xz=basis*delta.xz;
    vec3 face=mix(gwLow[k],gwHigh[k],step(vec3(0.),ray));
    vec3 reach=(face-src)/(ray+vec3(.00005));
    float t=max(.345,min(reach.x,min(reach.y,reach.z)));
    vec3 v=normalize(delta+t*d);
    return shResolve(delta,d,v,gwNight,vec2(float(k%4),float(k/4)),vec2(.25,.5/gwRows),level);
 }
`;
const effects={
 shade:`
   if(gwRows>3.5){
      // The folded translucent roof shows the valley on the underside,
      // retaining a sharper image of the sky on its upper face.
      int i=gwDist(11,P)<gwDist(12,P)?11:12;
      if(gwDist(13,P)<gwDist(i,P))i=13;
      if(gwDist(14,P)<gwDist(i,P))i=14;
      if(gwDist(15,P)<gwDist(i,P))i=15;
      vec3 sky=gwRead(i,P,R,mix(2.49,1.272,gwDamp));
      float k=clamp(.179+.709*fresnel+.071*gwDamp,.03,.927);
      outgoingLight=mix(outgoingLight,sky*vec3(.858,.956,.992),k);
      diffuseColor.a=clamp(.421+.437*fresnel+.072*gwDamp,.235,.853);
   }
 `,
 oak:`
   if(gwRows>3.5&&N.y>.792&&gwDist(8,P)<61.){
      int i=gwDist(9,P)<gwDist(8,P)?9:(gwDist(10,P)<gwDist(8,P)?10:8);
      vec3 band=gwRead(i,P,R,3.47-1.19*gwDamp);
      outgoingLight=mix(outgoingLight,band,min(.173,.011+(.09+.121*gwDamp)*fresnel));
   }
 `,
 rivets:`
   // Chrome handrail and panel clamps, with the gallery's actual view
   // of the deck below the horizon and the tree canopy above it.
   if(gwRows>3.5&&gwDist(9,P)<23.){
      vec3 steel=gwRead(9,P,R,1.657-.503*gwDamp);
      vec3 localBase=max(vec3(0.),outgoingLight-reflectedLight.indirectSpecular);
      outgoingLight=.938*localBase+steel*mix(vec3(.38,.39,.393),vec3(.82),fresnel);
   }
 `,
 tapMetal:`
   int k=P.x<0.?5:(gwDist(4,P)<gwDist(0,P)?4:(gwDist(1,P)<gwDist(0,P)?1:0));
   vec3 shine=gwRead(k,P,R,2.232);
   vec3 base=max(vec3(0.),outgoingLight-reflectedLight.indirectSpecular);
   outgoingLight=base+shine*mix(vec3(.546,.565,.587),vec3(.961,.974,.987),fresnel);
 `,
 cupWater:`
   int i=P.x<0.?5:(gwDist(0,P)<gwDist(4,P)?0:4);
   float nearStation=1.-smoothstep(5.,26.,gwDist(i,P));
   if(nearStation>.0){
      vec3 sky=gwRead(i,P,R,1.11);
      float F=.0204+.861*pow(max(0.,1.-abs(dot(E,N))),5.);
      outgoingLight+=sky*(F*nearStation*2.971);
   }
 `,
 rill:`
   int k=P.x<0.?5:(gwDist(4,P)<gwDist(0,P)?4:(gwDist(1,P)<gwDist(0,P)?1:0));
   vec3 across=gwRead(k,P,refract(E,N,.7503),1.259);
   vec3 fres=gwRead(k,P,R,1.479);
   vec3 bent=mix(across,fres,.045+.88*fresnel);
   outgoingLight=.237*outgoingLight+.804*bent*vec3(.857,.946,.973);
   diffuseColor.a=.336+.42*fresnel;
 `,
 basinChrome:`
   int k=P.x<0.?5:(gwDist(0,P)<gwDist(4,P)?0:4);
   vec3 shine=gwRead(k,P,R,1.264);
   vec3 base=max(vec3(0.),outgoingLight-reflectedLight.indirectSpecular);
   outgoingLight=base+shine*mix(vec3(.617,.67,.666),vec3(.971,.985,.996),fresnel);
 `,
 mirrorGlass:`
   outgoingLight=.914*gwRead(1,P,R,.326)*vec3(.968,.992,.988)+.157*reflectedLight.directSpecular;
 `,
 clear:`
   if(gwRows>3.5&&gwDist(9,P)<32.){
      vec3 panel=gwRead(9,P,R,.794);
      outgoingLight=mix(outgoingLight,panel*vec3(.93,.983,1.),.546+.42*fresnel);
      diffuseColor.a=.102+.554*fresnel;
   }else if(gwDist(7,P)<196.){
      int k=P.y>35.12?2:(gwDist(3,P)<gwDist(7,P)?3:7);
      vec3 panel=gwRead(k,P,R,.781);
      float a=mix(.383,.891,fresnel);
      outgoingLight=mix(outgoingLight,panel*vec3(.93,.992,1.),a);
      diffuseColor.a=clamp(.223+.541*fresnel,.184,.751);
   }
 `,
 aggregate:`
   if(N.y>.792&&gwDist(0,P)<143.){
      int k=gwDist(0,P)<gwDist(1,P)?0:1;
      vec3 sheen=gwRead(k,P,R,3.82);
      float a=clamp(.013+.172*fresnel,.013,.15);
      outgoingLight=mix(outgoingLight,sheen,a);
   }
 `,
 pearl:`
   if(gwDist(1,P)<18.){
      vec3 glaze=gwRead(1,P,R,2.279);
      outgoingLight=mix(outgoingLight,glaze,.046+.166*fresnel);
   }
 `
};
export function stationReflections(k,source){
 if(!source?.byteLength)return;
 const {T,out,mat}=k,cells=probeCells(out);
 const url=URL.createObjectURL(new Blob([source],{type:'image/webp'}));
 let resolve;
 out.reflectionsReady=new Promise(done=>{resolve=done});
 const weight={value:0},rows={value:2},finish=ok=>{
    URL.revokeObjectURL(url);
    if(ok)rows.value=atlas.image.width===atlas.image.height?4:2;
    weight.value=ok?1:0;resolve(ok)
 };
 const atlas=new T.TextureLoader().load(url,()=>finish(true),undefined,()=>finish(false));
 atlas.colorSpace=T.NoColorSpace;atlas.minFilter=T.LinearMipMapLinearFilter;atlas.name='绿道 · 驿站日夜反射';
 k.materials.own.push(atlas);
 const coords=i=>({value:cells.map(c=>new T.Vector3(...c[i]))});
 const uniforms={scProbeImages:{value:atlas},gwRows:rows,gwDamp:signal.wet,gwOrigin:coords(0),gwLow:coords(1),gwHigh:coords(2),
      gwAxis:{value:cells.map(c=>new T.Vector2(...c[3]))},gwMix:weight,gwCloud:signal.cloud,gwNight:signal.night};
 const field=reflectionField(k,uniforms,helpers);
 for(let [id,effect]of Object.entries(effects)){
   const m=mat[id];if(!m)continue;
   const old=m.onBeforeCompile,cache=m.customProgramCacheKey();
   m.onBeforeCompile=(s,r)=>{
     old.call(m,s,r);Object.assign(s.uniforms,uniforms);
     s.fragmentShader=field+s.fragmentShader.replace('#include <opaque_fragment>',`
       if(gwMix>.5){
          vec3 P=cameraPosition-vViewPosition*mat3(viewMatrix);
          vec3 E=normalize(P-cameraPosition),N=inverseTransformDirection(normal,viewMatrix);
          vec3 R=reflect(E,N);
          float fresnel=pow(max(.0,1.-abs(dot(E,N))),3.71);
          ${effect}
       }
       #include <opaque_fragment>
     `)
   };
   m.customProgramCacheKey=()=>cache+'__greenway_environment_v3_'+id;
 }
}
