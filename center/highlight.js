// A point-spread profile for the compact high-output emitters. Emitters are
// attached to the actual housing positions. Depth-testing clips them at
// rafters, walls and other opaque surfaces. The rest uses the main bloom.
import * as T from 'three';
export function compactSources(k,positions,opt={}){
 if(!positions.length||k.rawBake)return;
 const {radius=.041,falloff=33,limit=78,power=1.1,tint=0xe1efff,star=.18}=opt;
 const g=new T.InstancedBufferGeometry();
 g.copy(new T.PlaneGeometry(2,2));
 g.instanceCount=positions.length;
 g.setAttribute('apertureCentre',new T.InstancedBufferAttribute(new Float32Array(positions.flat()),3));
 const mat=new T.ShaderMaterial({
  depthTest:true,depthWrite:false,blending:T.AdditiveBlending,transparent:true,forceSinglePass:true,
  uniforms:{spread:{value:new T.Vector4(radius,falloff,limit,power)},tint:{value:new T.Color(tint)},star:{value:star}},
  vertexShader:`
   attribute vec3 apertureCentre;
   uniform vec4 spread;
   varying vec2 beam;
   varying float energy;
   void main(){
    vec4 p=modelViewMatrix*vec4(apertureCentre,1.);
    vec3 centre=(modelMatrix*vec4(apertureCentre,1.)).xyz;
    float r=length(p.xyz);
    vec3 delta=cameraPosition-centre;
    float cone=smoothstep(.061,.49,-delta.y/max(.1,r));
    energy=spread.w*cone*(1.-smoothstep(.67*spread.z,spread.z,r))/(.65+pow(r/spread.y,2.));
    if(energy<.008||p.z>-.065){gl_Position=vec4(2.,2.,2.,1.);return;}
    beam=position.xy;
    float radius=spread.x*clamp(-p.z,2.8,spread.z*.72);
    p.xy+=beam*radius;
    gl_Position=projectionMatrix*p;
   }`,
  fragmentShader:`
   uniform vec3 tint;
   uniform float star;
   varying vec2 beam;
   varying float energy;
   void main(){
    vec2 q=beam;
    float d2=dot(q,q);
    float core=6.13*exp(-43.56*d2);
    float veil=.286*exp(-5.85*d2);
    float w=.007+min(.036,.43*fwidth(q.x));
    vec2 line=abs(vec2(q.y,.8660254*q.x-.5*q.y));
    float nearLine=min(abs(.8660254*q.x+.5*q.y),min(line.x,line.y));
    float spokes=exp(-nearLine/w)*(1.-smoothstep(.02,.899,d2));
    float strength=energy*(core+veil+star*spokes);
    gl_FragColor=vec4(tint*strength,1.);
   }`
 });
 const mesh=new T.Mesh(g,mat);mesh.name='灯组光晕';mesh.frustumCulled=false;
 mesh.renderOrder=4;k.getZone().add(mesh);return mesh;
}
