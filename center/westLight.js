// The upper two storeys at the west end of the centre share the same
// sampler slot as the library's high field. Their floor plates do not overlap.
import * as T from 'three';
import {field,markBaked} from './lightTexture.js';
import {core,C} from './westCore.js';
const pre=`
 uniform vec4 westBasis;
 uniform float westBase,westShade,westKind;
`;
const contribution=`
 // Compute projection in metres, with +X pointing out through the blinds
 // and the screen perpendicular to the long Z axis at Z=.78.
 vec2 wx=vec2(westBasis.z,-westBasis.w);
 vec2 wz=westBasis.wz;
 vec2 wdelta=vCWorld.xz-westBasis.xy;
 vec3 rp=vec3(dot(wx,wdelta),vCWorld.y-westBase,dot(wz,wdelta));
 vec3 rn=vec3(dot(wx,cN.xz),cN.y,dot(wz,cN.xz));
 vec3 rv=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
 vec3 viewRay=vec3(dot(wx,rv.xz),rv.y,dot(wz,rv.xz));
 // Integrate two portions of the opening. The bottom part below the shade
 // is always clear, while the roller varies the area of exposed upper glass.
 float wX=max(.05,-rp.x);
 float wFloor=1.003+2.056*westShade;
 float wV=(atan((wFloor-rp.y)/wX)-atan((.146-rp.y)/wX));
 wV+=.267*(atan((3.225-rp.y)/wX)-atan((wFloor-rp.y)/wX));
 wV*=.347+.127*rn.x;
 float wZ=atan((10.756-rp.z)/wX)-atan((.409-rp.z)/wX);
 float aperture=max(.0,wV)*wZ;
 float wDay=1.-cNight;
 float wAngle=.477+.324*rn.x+.136*rn.y;
 float wSide=.034+max(0.,wAngle)*aperture;
 vec3 westFill=vec3(.633,.772,.907)*wDay*wSide;
 float edge=1.-smoothstep(.12,.69,wX);
 float wRim=1.-abs(dot(viewRay,rn));
 westFill+=vec3(.075,.078,.082)*(.613+.49*hemi+.22*wDay);
 reflectedLight.indirectDiffuse*=vec3(.994,1.026,1.061);
 totalEmissiveRadiance*=mix(vec3(.951,1.,1.084),vec3(1.,1.088,1.207),cNight);
 // Apparent solid angle of the large TV. The frontal fill falls away from
 // its rounded corners. This also catches the return on the grey carpet.
 vec3 off=vec3(-3.072,1.474,.822)-rp;
 off.xy-=clamp(off.xy*.741,vec2(-1.014,-.576),vec2(1.014,.576));
 float ds=dot(off,off)+.148;
 float cosA=clamp(dot(off,rn)*inversesqrt(ds),0.,1.);
 float panel=(.17+cosA)*max(0.,-off.z*inversesqrt(ds))/(1.+ds);
 westFill+=vec3(.127,.164,.204)*panel;
 // Small diffusers in two banks. Use a cosine-weighted soft footprint.
 vec3 fixture=vec3(-3.042+(rp.x< -3.042?-1.338:1.338),3.285,1.091+3.033*clamp(round((rp.z-1.091)/3.033),0.,3.));
 vec3 src=fixture-rp;
 float di2=.059+dot(src,src);
 float cone=max(0.,src.y*inversesqrt(di2));
 float incident=max(0.,dot(src,rn)*inversesqrt(di2));
 westFill+=vec3(1.,.951,.853)*incident*cone*(.119+.137*cNight)/(.172+di2);
 if(westKind==1.){
  // Transmission from the shaded section of the north curtain wall.
  diffuseColor.a*=.992;
  totalEmissiveRadiance+=vec3(.288,.319,.358)*wDay*(.64+.36*hemi);
 }else if(westKind==2.){
  // Analytic soft reflections of the overcast window and warm downlights
  // on the satin hardwood. Clip to the actual opening, including the cord gaps.
  vec3 ray=reflect(-viewRay,rn);
  float fres=.022+.29*pow(max(.0,wRim),3.);
  float angleX=max(.031,ray.x);
  vec3 foot=rp+ray*(wX/angleX);
  float gap=max(.0,max(.423-foot.z,foot.z-10.74));
  float above=max(0.,foot.y-3.287);
  float below=max(0.,.125-foot.y);
  vec2 blur=vec2(.367+.177*wX,.153+.156*wX);
  float mask=exp(-length(vec2(gap,above+below)/blur))*smoothstep(.0,.22,ray.x);
  float faceShade=.427+.583*(1.-smoothstep(wFloor-blur.y,wFloor+blur.y,foot.y));
  vec3 hSpot=rp+ray*((3.305-rp.y)/max(.054,ray.y));
  vec2 fh=vec2(abs(hSpot.x+3.042)-1.338,hSpot.z-(1.091+3.033*clamp(round((hSpot.z-1.091)/3.033),0.,3.)));
  float gloss=exp(-3.632*dot(fh,fh))*smoothstep(.04,.18,ray.y);
  reflectedLight.indirectSpecular+=vis*fres*(vec3(.741,.854,1.)*wDay*mask*faceShade+vec3(1.,.914,.83)*gloss*.277);
 }else if(westKind==4.){
  vec3 waterRay=reflect(-viewRay,rn);
  float winStripe=pow(abs(waterRay.x),20.)*(.3+.7*wDay);
  float reflectL=pow(abs(waterRay.z),65.)*.369;
  float edgeLift=.135+.833*wRim*wRim;
  float fresnelDrop=max(winStripe,max(reflectL,edgeLift));
  diffuseColor.a=.116+.451*fresnelDrop;
  reflectedLight.indirectSpecular+=vec3(.819,.912,.981)*(.067+.889*fresnelDrop);
  reflectedLight.indirectDiffuse*=.586;
 }else if(westKind==3.){
  reflectedLight.indirectSpecular+=vis*(.011+.067*wRim*wRim)*vec3(.516,.584,.614)*(.36+.77*wDay);
 }
 totalEmissiveRadiance+=diffuseColor.rgb*westFill*vis;
`;
export function westLight(k,data){
 const raw=data?.['center-light.bin'];
 if(k.rawBake||!raw||!k.bakedTextures)return;
 const offset=k.bakedTextures.slice(0,2).reduce((n,t)=>n+t.image.data.byteLength,80);
 const high=field(raw,offset,k.ground);
 if(!high)return;
 k.bakedTextures.push(high.t);
 markBaked(k.lights,[high],l=>!l.accent&&l.radius!==2.15);
 const O=C(4.125,-25.115),a=core(k).a+Math.PI*.5+Math.atan2(2.051,15.422);
 const basis={
  westBasis:{value:new T.Vector4(O[0],O[1],Math.cos(a),Math.sin(a))},
  westShade:k.west.conference.transmit,westBase:{value:k.ground+10.019}
 };
 const highUniforms={cHigh:{value:high.t},cHighMin:{value:high.origin},cHighScale:{value:high.inv}};
 for(const b of k.batches.values()){
  if(!b.zone.startsWith('west'))continue;
  const id=b.mat,m=k.mm[id],meeting=b.zone==='westMeeting';
  if(!m?.isMeshStandardMaterial||['line','lamp','leaf','lawn','litbooks'].includes(id))continue;
  const room=meeting?'meeting_':'west_';
  b.mat=room+id;
  if(k.mm[b.mat])continue;
  const prior=m.onBeforeCompile,cache=m.customProgramCacheKey(),copy=k.mm[b.mat]=m.clone();
  const kind={value:id==='cottonShade'?1:id==='teak'?2:id==='waterDrop'?4:id==='rubber'||id==='braid'?3:0};
  copy.onBeforeCompile=function(s,r){
   prior.call(this,s,r);
   Object.assign(s.uniforms,highUniforms);
   if(!meeting||!s.fragmentShader.includes('vec3 cN='))return;
   Object.assign(s.uniforms,basis,{westKind:kind});
   s.fragmentShader=pre+s.fragmentShader.replace('vec3 totalDiffuse =',contribution+'\nvec3 totalDiffuse =');
  };
  copy.customProgramCacheKey=()=>cache+room+'302-r1';
 }
}

