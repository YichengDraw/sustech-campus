import {thinSheet} from './floraLight.js';
// Shared guide motion for the trunk, branches, cut-out sprays and their
// close geometry. A sample at a stem attachment always has zero local flutter.
import {setCoverage} from './floraCoverage.js';
import {T,D,signal as U} from './base.js';
export const treeView={value:new T.Vector4(0,0,0,160)};
// A long lens can resolve individual shoots several hundred metres away.
// Extend real geometry inside the photographed cone and feather back to the
// normal surrounding radius. Reflection passes and shadow passes keep the
// same primary eye for the blend. The billboard orientation follows the
// actual rendering camera independently.
export const lensDir={value:new T.Vector4(0,0,-1,160)};
export const lensCone={value:new T.Vector2(.673,.848)};
export const lensDistance=`
 uniform vec4 treeView,lensDir;
 uniform vec2 lensCone;
 float standLimit(vec3 v,float d,bool shrub){
    float along=dot(v,lensDir.xyz)/max(.0001,d);
    float a=smoothstep(lensCone.x,lensCone.y,along);
    float b=mix(treeView.w,lensDir.w,a);
    // A trimmed hedge has much less projected area than a full-grown tree.
    return shrub?min(.59*b,68.+.215*(b-treeView.w)):b;
 }
`;
export function clearBand(vec,range,quality,cam){
 const phi=Math.tan(.5*cam.fov*Math.PI/180)/Math.max(.01,cam.zoom);
 const primary=Math.atan(phi*Math.hypot(cam.aspect,1.));
 // Strong telephoto optics can resolve an individual crown from a
 // quarter kilometre away. Only extend this small central cone.
 const tele=Math.max(0,Math.min(1,(.118-phi)/.046));
 const cap=[1.125,1.353,1.977,2.692][quality]+tele*tele*(3-2*tele)*[0,.137,1.157,1.36][quality];
 const radius=range*Math.max(1,Math.min(cap,.357/Math.max(.008,phi)));
 cam.getWorldDirection(vec);
 lensDir.value.set(vec.x,vec.y,vec.z,radius);
 lensCone.value.set(Math.cos(primary+.24),Math.cos(primary+.052));
 return radius
}
export function visibilityBand(eye,ray,x,y,z,d,shrub){
 const direction=((x-eye.x)*ray.x+(y-eye.y)*ray.y+(z-eye.z)*ray.z)/Math.max(d,.0001);
 const lo=lensCone.value.x,hi=lensCone.value.y;
 const a=Math.min(1,Math.max(0,(direction-lo)/(hi-lo)));
 const span=treeView.value.w;
 const r=span+(lensDir.value.w-span)*a*a*(3-2*a);
 return shrub?Math.min(.59*r,68+.215*(r-span)):r
}

export const air={beat:U.time,speed:U.wind,airDir:U.windDir,airflow:U.windFlow};
export const windCode=`
 uniform vec2 airDir,airflow;
 uniform float beat,speed;
 #ifdef USE_INSTANCING
 vec3 windShift(vec4 root,vec3 p,float weight,float tip,float phase){
   vec3 shape=(p-root.xyz)/max(.05,root.w);
   float elastic=smoothstep(1.241,10.28,shape.y);
   vec2 gust=root.xz-airflow*.81;
   float wave=dot(gust,vec2(.141,.059))+beat*1.179;
   float branch=sin(wave*3.478+shape.x*.54+shape.z*.727);
   float flutter=branch+.309*sin(wave*6.761+dot(shape,vec3(1.76,2.66,1.72)));
   float sway=(.025*speed+.052*sin(wave)+.025*sin(wave*.427)+.007*branch);
   vec2 side=vec2(-airDir.y,airDir.x);
   vec2 lateral=(airDir*sway+side*.041*cos(wave*.81))*elastic;
   float bend=tip*tip*(.887+.11*weight);
   float lift=(flutter*.009-.0067*speed)*elastic;
   // Individual shoot tips respond more quickly than the woody leader.
   float toss=sin(beat*5.046+phase+tip*1.573+wave);
   lateral+=bend*(airDir*(.004+.009*flutter)+side*toss*.014);
   lift+=bend*(.009*flutter+.013*toss);
   return vec3(lateral.x,lift,lateral.y)*speed*root.w;
 }
 vec3 crownMotion(vec4 root,vec3 p,float weight,float tip,float phase){
   vec3 displacement=windShift(root,p,weight,tip,phase);
   // A rotated twig under a non-uniformly scaled tree has oblique axes.
   // Invert this frame to keep the petiole on its parent through a gust.
   #ifdef EXACT_SPROUT
    return inverse(mat3(instanceMatrix))*displacement;
   #else
   mat3 basis=mat3(instanceMatrix);
   vec3 norms=vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]));
   return (displacement*basis)/max(vec3(.000001),norms);
   #endif
 }
 #endif
`;
// The far representation fades in over the same interval with complementary
// coverage. This also applies to woody stems and to their near shadow pass.
export function shareBoundary(q,shrub){
  setCoverage(q);
  Object.assign(q.uniforms,{treeView,lensDir,lensCone,shortTree:{value:shrub?1:0}});
  q.vertexShader=lensDistance+`
   uniform float shortTree;
   varying float canopyFade;
  `+q.vertexShader.replace('#include <project_vertex>',`
   canopyFade=0.;
   #ifdef USE_INSTANCING
     vec3 rootEye=instanceMatrix[3].xyz+vec3(0.,5.*length(instanceMatrix[1].xyz),0.)-treeView.xyz;
     float rangeM=length(rootEye);
     float span=standLimit(rootEye,rangeM,shortTree>.5);
     canopyFade=smoothstep(.822*span,.985*span,rangeM);
   #endif
   #include <project_vertex>
  `);
  q.fragmentShader='varying float canopyFade;\n'+q.fragmentShader.replace('#include <clipping_planes_fragment>',`
    #include <clipping_planes_fragment>
    if(canopyFade>.00001&&forestCoverage()<canopyFade)discard;
  `)
}
export function treeMaterial({frond=false,hedge=false,depth=false,royal=false,landmark=false}={}){
 const opts={side:T.DoubleSide,vertexColors:true};
 const mat=depth?new T.MeshDepthMaterial({...opts,depthPacking:T.RGBADepthPacking}):
  new T.MeshStandardMaterial({...opts,roughness:frond?.684:.914,map:frond?null:D.tex.bark,metalness:0});
 if(landmark&&!depth){mat.bumpMap=D.tex.bark;mat.bumpScale=.0281}
 mat.name=depth?'树干与棕叶投影':frond?'棕榈叶':'树皮';
 mat.customProgramCacheKey=()=>['oldStandV5',frond,depth,royal,landmark].join('');
 mat.onBeforeCompile=g=>{
   Object.assign(g.uniforms,air);
   g.vertexShader=windCode+g.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     #ifdef USE_INSTANCING
       vec4 root=vec4(instanceMatrix[3].xyz,length(instanceMatrix[1].xyz));
       vec3 p0=(instanceMatrix*vec4(transformed,1.)).xyz;
       float freeEnd=${frond?'smoothstep(.58,3.65,length(position.xz))':'0.'};
       transformed+=crownMotion(root,p0,1.,freeEnd,.986*position.y+1.37*position.x);
     #endif
   `);
   if(!depth&&frond)thinSheet(g,'0.',.74);
   if(!depth&&!frond){
     g.uniforms.trunkDamp=U.wet;
     g.vertexShader='varying vec2 barkRecord;\n'+g.vertexShader.replace('#include <project_vertex>',`
       barkRecord=vec2(position.y,0.);
       #ifdef USE_INSTANCING
        barkRecord.x*=length(instanceMatrix[1].xyz);
        barkRecord.y=fract(dot(instanceMatrix[3].xz,vec2(.04711,.04301)));
       #endif
       #include <project_vertex>
     `);
     g.fragmentShader='varying vec2 barkRecord;uniform float trunkDamp;\n'+g.fragmentShader.replace('#include <map_fragment>',`
     #include <map_fragment>
     // Pale, rough, weathered bark. The map supplies crevices and scars in
     // linear colour, while the timber at the nursery is mostly grey-tan.
     float barkMean=dot(diffuseColor.rgb,vec3(.32,.544,.136));
     vec3 pale=vec3(1.134,1.049,.907)*barkMean;
     diffuseColor.rgb=mix(diffuseColor.rgb,pale,${royal?'.883':'.723'});
     diffuseColor.rgb*=${royal?'1.471':'1.132'};
     float woodHeight=max(0.,barkRecord.x);
     float woodLow=1.-smoothstep(.06,1.35,woodHeight);
     float weathering=smoothstep(.023,.463,barkMean);
     float driftedBark=fract(barkRecord.y*7.184);
     float nearStem=1.-smoothstep(8.,34.,length(vViewPosition));
     // Thin cambium, fissures, and darker moss on the lower shaded trunk.
     vec3 warmWood=vec3(1.13,1.085,1.036);
     vec3 silverWood=vec3(1.07,1.146,1.227);
     diffuseColor.rgb*=mix(warmWood,silverWood,driftedBark);
     float woodDew=clamp(.123*woodLow+trunkDamp*.94,0.,1.);
     diffuseColor.rgb*=1.-woodDew*(.176+.195*woodLow);
     if(nearStem>.01){
       vec2 sUV=vMapUv*vec2(2.13,1.27)+vec2(barkRecord.y,.731*driftedBark);
       vec3 pores=texture2D(map,sUV).rgb;
       float patina=dot(pores,vec3(.243,.671,.086));
       float moss=woodLow*(1.-smoothstep(.033,.165,patina));
       diffuseColor.rgb*=mix(vec3(1.),vec3(.714,.921,.652),nearStem*moss*.715);
       diffuseColor.rgb*=1.+nearStem*(clamp(.496*patina,.0,.25)-.075);
     }
   `).replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     roughnessFactor=clamp(roughnessFactor-.062*weathering-.238*woodDew,.54,.96);
   `);
   }
   if(!landmark)shareBoundary(g,hedge)
 };
 return mat
}

