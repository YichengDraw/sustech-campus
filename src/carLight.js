import {T} from './base.js';

// Two ceiling diffusers move with the cab. Integrate their cosine terms
// in cab space. The reflected strips are projected onto the ceiling plane
// and widened by the angular spread of the metallic finish.
const header=`
 uniform vec3 carOrigin;
 uniform vec4 carAxes;
 vec3 carBasis(vec3 v){
  return vec3(dot(v.xz,vec2(carAxes.x,-carAxes.y)),v.y,dot(v.xz,carAxes.yx));
 }
 float carPatch(vec2 p,vec2 halfSize,vec2 sigma){
   vec2 outside=max(vec2(0.),abs(p)-halfSize);
   return exp(-dot(outside/sigma,outside/sigma))
        *min(1.,.877*halfSize.x/sigma.x)*min(1.,.877*halfSize.y/sigma.y);
 }
`;
const scatter=`
 {
   vec3 wEye=vViewPosition*mat3(viewMatrix);
   vec3 cp=carBasis(cameraPosition-carOrigin-wEye);
   vec3 cn=normalize(carBasis(normal*mat3(viewMatrix)));
   vec3 cv=normalize(carBasis(wEye));
   vec3 cr=reflect(-cv,cn);
   vec2 halfCar=carAxes.zw;
   float span=halfCar.y-.0865,dx=halfCar.x-.228;
   float h=max(.05,2.507-cp.y);
   float flux=0.;
   for(int i=0;i<2;i++){
     float x=dx*(2.*float(i)-1.)-cp.x;
     for(int j=0;j<6;j++){
       vec3 v=vec3(x,h,(float(j)-2.5)*span/3.-cp.z);
       float r2=dot(v,v)+.017;
       flux+=max(0.,dot(cn,v))*h/(r2*r2);
     }
   }
   float e=min(1.92,flux*(.203*span/3.)*.95);
   vec2 gap=halfCar-abs(cp.xz);
   float corner=.71+.29*smoothstep(.006,.263,min(gap.x+.353*abs(cn.x),gap.y+.353*abs(cn.z)));
   float cove=.77+.23*smoothstep(0.,.316,cp.y+.37*max(0.,cn.y));
   float bounce=(.127+.064*clamp(cp.y/2.52,0.,1.)+.046*cn.y)*corner*cove;
   vec3 strip=vec3(1.,.941,.814);
   float metal=clamp(metalnessFactor,0.,1.);
   float reflection=0.;
   if(cr.y>.01){
     float s=h/cr.y;
     vec2 pt=cp.xz+cr.xz*s;
     vec2 sigma=max(vec2(.009),vec2(1.22,1.96)*s*roughnessFactor*roughnessFactor);
     reflection=carPatch(vec2(abs(pt.x)-dx,pt.y),vec2(.1015,span),sigma);
   }
   float g=pow(1.-clamp(dot(cv,cn),0.,1.),5.);
   float fresnel=mix(.04,1.,g)+metal*.557*(1.-g);
   vec3 shine=strip*reflection*(min(1.,fresnel)*1.486);
   // Interior finish faces see the stainless return, wood inlay and tile.
   float brushed=metal*(.15+.47*(1.+cn.y)*.5);
   float line=.39+.61*smoothstep(-.51,.172,cr.y);
   vec3 wall=mix(vec3(.97,.977,.965),vec3(.871,.688,.497),smoothstep(.66,.97,-cr.z));
   reflectedLight.indirectSpecular*=.59;
   reflectedLight.directSpecular*=.63;
   totalEmissiveRadiance+=strip*diffuseColor.rgb*(bounce+e)*mix(.945,.522,metal)
    +shine+wall*diffuseColor.rgb*brushed*line*.357;
 }
`;

export function lightCabin(lift,w,d){
 const cabin=lift.car,mat=new Map(),a=lift.yaw||0;
 const direction=new T.Vector4(Math.cos(a),Math.sin(a),w*.5,d*.5);
 cabin.traverse(o=>{
  const src=o.material;
  if(!o.isMesh||!src?.isMeshStandardMaterial||src.name==='luminaire'||src.emissiveIntensity>1.05||src.alphaTest>.2)return;
  if(!mat.has(src)){
   const m=src.clone(),base=src.onBeforeCompile,key=src.customProgramCacheKey();
   m.onBeforeCompile=function(shader,renderer){
    base.call(this,shader,renderer);
    shader.uniforms.carOrigin={value:cabin.position};
    shader.uniforms.carAxes={value:direction};
    shader.fragmentShader=header+shader.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n'+scatter)
   };
   m.customProgramCacheKey=()=>key+'-car-emitter-2';
   mat.set(src,m)
  }
  o.material=mat.get(src)
 })
}


export function jointLight(D){
 const position=Array.from({length:3},()=>new T.Vector4()),axis=position.map(()=>new T.Vector4());
 const count={value:0},fog={carGate:{value:position},carPose:{value:axis},carCount:count};
 const here=[];
 D.updates.push((dt,t,cam)=>{
  here.length=0;
  const eye=cam.position;
  for(const o of D.lifts||[]){
   if(o.opening<.012)continue;
   const dist=(eye.x-o.x)**2+(eye.z-o.z)**2+2.56*(eye.y-o.y-1.05)**2;
   if(dist<20*20)here.push([dist,o]);
  }
  here.sort((a,b)=>a[0]-b[0]);count.value=Math.min(3,here.length);
  for(let i=0;i<count.value;i++){
   const [d,o]=here[i],s=o.sideAt(o.at),c=Math.cos(o.yaw||0)*s,b=Math.sin(o.yaw||0)*s;
   const alpha=Math.min(1,(20-Math.sqrt(d))*.226);
   position[i].set(o.x+b*(o.depth*.5-.014),o.y,o.z+c*(o.depth*.5-.014),Math.max(.951,Math.min(1.45,(o.width-.326)*.5))*.5*o.opening*o.opening*(3.-2.*o.opening));
   axis[i].set(c,b,Math.max(.45,.5*o.depth),alpha);
  }
 });
 return fog
}
export const gateField=`
uniform vec4 carGate[3],carPose[3];
uniform int carCount;
`;
export const gateLight=`
 if(carCount>0){
   for(int k=0;k<carCount;k++){
     vec3 rCar=w-carGate[k].xyz;
     if(dot(rCar,rCar)>9.||rCar.y<-.055||rCar.y>2.41)continue;
     vec2 sideCar=vec2(carPose[k].x,-carPose[k].y);
     vec2 forwardCar=carPose[k].yx;
     float longitudinal=dot(rCar.xz,forwardCar);
     if(longitudinal<-.13)continue;
     float lateral=dot(rCar.xz,sideCar);
     float depth=carPose[k].z;
     float span=carGate[k].w;
     // Visible luminous aperture at the level of the landing door.
     float t=clamp(depth/(depth+longitudinal),.03,1.);
     float width=.048+.689*(1.-t);
     float jamb=1.-smoothstep(span-width,span+width,abs(lateral*t));
     float lintel=1.-smoothstep(2.295-.163*(1.-t),2.384,2.018*(1.-t)+t*rCar.y);
     float power=jamb*lintel*carPose[k].w*smoothstep(.0,.301,span)*(1.-smoothstep(2.22,2.91,longitudinal));
     vec3 source=vec3(-forwardCar.x*depth,2.018,-forwardCar.y*depth)-rCar;
     float rr=dot(source,source);
     vec3 ray=source*inversesqrt(max(rr,.01));
     float direct=max(0.,dot(normal,mat3(viewMatrix)*ray));
     float indirect=.115*exp(-max(0.,longitudinal)*1.11);
     totalEmissiveRadiance+=vec3(1.,.934,.802)*diffuseColor.rgb*power*(direct*.854/(.61+rr)+indirect);
   }
 }
`;

