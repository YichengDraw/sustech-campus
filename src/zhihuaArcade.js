// 智华教学楼面向未来广场。参照 202204 #397 下柱廊、#403 连廊。
// All detail follows the facade and the sun. No screen-space colour lookup.
import {D,T,H,signal as U,standard,col} from './base.js';
const footLight=`
 {
   vec3 wall=cameraPosition-vViewPosition*mat3(viewMatrix);
   vec3 normalWorld=inverseTransformDirection(normal,viewMatrix);
   float elevation=wall.y-sjBase;
   float base=1.-smoothstep(.002,.213,elevation);
   float head=smoothstep(8.638,9.113,elevation);
   float bounce=.5+.5*dot(normalWorld.xz,vec2(-.620986,.783822));
   float day=max(0.,1.-sjNight);
   float ambient=.048+.123*bounce;
   reflectedLight.indirectDiffuse+=vec3(.931,.976,.956)*diffuseColor.rgb*ambient*day*day;
   reflectedLight.indirectDiffuse*=1.-.238*base-.411*head;
 }
`;
const lime=`
 vec3 sjP=cameraPosition-vViewPosition*mat3(viewMatrix);
 vec3 sjN=inverseTransformDirection(normal,viewMatrix);
 float sjY=sjP.y-sjBase;
 vec2 sjWall=vec2(atan(sjN.x,sjN.z),sjY);
 vec2 sjUV=vec2(.159154943*sjWall.x,.47619*sjY);
 float sjRind=texture2D(sjCement,sjUV*vec2(2.,1.73)).r-.5;
 float sjDust=texture2D(sjCement,sjUV*vec2(6.,.354)).g-.5;
 float sjNear=1.-smoothstep(.019,.237+.198*sjDust,sjY);
 float sjRun=(.311+.652*sjDust)*sjNear;
 float sjJoint=abs(fract((sjY-.931)/3.128+.5)-.5)*3.128;
 float sjFW=.0023+fwidth(sjY)*.86;
 float sjGap=.0041/sjFW*(1.-smoothstep(0.,sjFW,sjJoint));
 float sjWet=sjWater*(.255+sjNear*.729)*(.923+.167*sjDust);
 diffuseColor.rgb*=vec3(.956,.994,.981)*(1.+.074*sjRind+.033*sjDust-.251*sjRun-.124*sjGap-.196*sjWet);
 roughnessFactor=.624+.13*sjRind+.12*sjNear-.356*sjWet;
`;
export function limeColumns(kit){
 const name='智华 · 米白氟碳砂浆';
 if(D.mats[name])return D.mats[name];
 const m=standard(name,0xffffff,.645,.018);
 m.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{sjBase:{value:kit.ground+kit.F[0]},sjNight:U.night,sjWater:U.wet,sjCement:{value:D.tex.concrete}});
  shader.fragmentShader='uniform float sjBase,sjNight,sjWater;\nuniform sampler2D sjCement;\n'+shader.fragmentShader
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+lime)
   .replace('vec3 totalDiffuse =',footLight+'\nvec3 totalDiffuse =')
 };
 m.customProgramCacheKey=()=>'zhihua-porch-lime1';
 return m
}
export function colonnade(kit){
 const {F,P,para,a,b,trim,box}=kit;
 const coat=limeColumns(kit);
 const column=(u,v,r)=>{
  b.disk(coat,...para(u,v,.5*F[2]),r,F[2],0,0xf9fbfb,44,true);
  // A recessed seal meets the paving at the foot, a 16 mm shadow at the cap.
  trim.disk('tint',...para(u,v,F[0]+.004),r+.004,.012,0,0x898984,40,false);
  trim.disk(coat,...para(u,v,F[0]+.014),r+.002,.011,0,0xeaeae5,40,false);
  trim.disk('tint',...para(u,v,F[2]-.315),r+.006,.023,0,0x666767,32,false);
  trim.contact(...para(u,v,F[0]-.011),1.307,1.307,a);
  D.colliders.push({center:para(u,v,F[2]*.5),cylinder:[F[2],r+.003]})
 };
 for(let i=0;i<=20;i++){
  const u=1.8001+i*2.61381;
  column(u,.5622,.34277);
  // Slim joint caps between the perforated panels. A continuous narrow
  // opal lens is recessed in the lower flange on the low arcade.
  box('tint',P(u,3.037),.073,4.987,F[2]-.335,F[2]-.293,0x474d4c,a,false,trim,false);
  box('satin',P(u,3.037),.053,4.928,F[2]-.344,F[2]-.335,0xf3f1df,a,false,trim,false)
 }
 return column
}
export function guidance(kit){
 const {F,P,ground,a,trim,box}=kit;
 // Fitted to points on the 397 threshold and projected back onto the
 // granite fall. Each rib is individually bedded along that fall.
 const step=.499;
 const start=12.887;
 const angle=a+Math.atan(.0249);
 function path(u,off=0){
  const v=-4.552+.0249*(u-28.55)+off;
  const p=P(u,v);
  const y=H(...p)-ground;
  const slope=Math.min(1,Math.max(0,(v+5.662)/(5.662-2.272)));
  return [p,Math.max(y,.0026+(F[0]-.0026)*slope)]
 }
 for(let j=0;j<85;j++){
   const u=start+j*step,[x,y]=path(u);
   if(y>F[0]+.15)continue;
   const gray=col(0x847f71).multiplyScalar(.986+.047*Math.cos(2.15*j));
   box('tint',x,step-.002,.268,y-.006,y+.003,gray,angle,false,trim,false);
   for(let i=-1;i<=1;i++){
    const [p,h]=path(u,i*.077);
    box('tint',p,.446,.034,h+.0015,h+.007,0x716e62,angle,false,trim,false);
    box('satin',p,.443,.025,h+.006,h+.0087,0x7f7d68,angle,false,trim,false)
   }
 }
}
export function coatedLite(rail=false){
 const name=rail?'智华 · 无色夹胶栏板':'智华 · 连廊外片';
 if(D.mats[name])return D.mats[name];
 const m=standard(name,0xffffff,rail?.087:.128,.094,{
  transparent:true,opacity:rail?.323:.412,depthWrite:false,
  side:T.DoubleSide,forceSinglePass:true,envMapIntensity:1.26
 });
 m.onBeforeCompile=s=>{
  s.uniforms.sjSunset=U.night;
  s.fragmentShader='uniform float sjSunset;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   {
    vec3 dir=normalize(vViewPosition);
    float mu=abs(dot(dir,normal));
    float f=.0414+.959*pow(1.-mu,5.);
    float pathLength=inversesqrt(.566+.434*mu*mu);
    vec3 tint=vec3(.579,1.,.978);
    float sun=max(0.,1.-sjSunset);
    float sjTrans=pow(1.-f,${rail?'2.':'4.'})*exp(-pathLength*${rail?'.285':'.552'});
    vec3 diffuse=reflectedLight.indirectDiffuse;
    vec3 image=reflectedLight.indirectSpecular+reflectedLight.directSpecular;
    vec3 scatter=tint*sun*sun*${rail?'.0266':'.0399'};
    vec3 coat=(.008+.046*f)*diffuse+scatter+(.098+.51*f)*image;
    float alpha=clamp(1.-sjTrans,.066,.911);
    outgoingLight=coat/max(.22,alpha);
    diffuseColor.a=alpha;
   }
   #include <opaque_fragment>`)
 };
 m.customProgramCacheKey=()=>'sj-laminated-lite'+Number(rail);
 return m
}
