// Stone fins are strongly coupled to one another. The outer cheeks see blue
// skylight, the reveal sees light returned from its neighbour and from glass.
export function fins(k){
 const {T,climate,mat}=k,u=climate?.sky?.material?.uniforms,m=mat.blade;
 m.userData.solarLabel=true;
 const qa=k.group.rotation.y,old=m.onBeforeCompile,key=m.customProgramCacheKey();
 m.onBeforeCompile=(shader,r)=>{
   old.call(m,shader,r);
   Object.assign(shader.uniforms,{
     finRotation:{value:new T.Vector2(Math.cos(qa),Math.sin(qa))},
     finRay:u?.solarRay??{value:new T.Vector3(0,.91,.42)},
     finCloud:u?.cloudy??{value:.05},finNight:k.materials.night});
   shader.vertexShader='attribute vec4 panel; flat out vec4 finFace;\n'+shader.vertexShader
       .replace('#include <begin_vertex>','#include <begin_vertex>\nfinFace=panel;');
   shader.fragmentShader='flat in vec4 finFace;uniform vec3 finRay;uniform vec2 finRotation;uniform float finCloud,finNight;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    if(finFace.z>.1){
      vec3 inward=vec3(0.);
      inward.xz=mat2(finRotation.x,-finRotation.y,finRotation.y,finRotation.x)*finFace.xy;
      vec3 finSide=inverseTransformDirection(normal,viewMatrix);
      float front=clamp(abs(dot(inward,finSide)),0.,1.);
      float side=(1.-front)*(1.-abs(finSide.y));
      float facing=dot(inward,finRay);
      float clear=(1.-finCloud*.89)*(1.-finNight)*smoothstep(-.037,.22,finRay.y);
      float strength=smoothstep(-.178,.457,facing);
      float direct=pow(max(.00001,facing),.8);
      float receive=clear*(1.-.38*abs(finSide.y));
      vec3 tint=mix(vec3(.452,.61,.919),vec3(1.006,1.065,1.128),strength);
      // Side return decreases toward the gap between adjacent floors.
      float light=.068*front+.404*side+.173*abs(finSide.y);
      outgoingLight*=mix(vec3(1.),tint,receive*.868);
      outgoingLight+=diffuseColor.rgb*vec3(1.,.982,.914)*light*direct*receive;
      outgoingLight*=mix(vec3(1.),vec3(.866,.947,1.086),clear);
    }
    #include <opaque_fragment>`);
 };
 m.customProgramCacheKey=()=>key+'-science-solar-1'
}
