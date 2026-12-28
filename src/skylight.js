import {readAnnual,declarations,applySun} from './indirectSun.js';
// Visibility of the sky in direction of a surface's normal. The sparse grid
// stores the energy and 3 directional moments of an ensemble of paths. Sunlight,
// the night sky and the electrical circuits remain independent.
import {T, D, signal as U} from './base.js';
function unpack(src){
 const h=new DataView(src.buffer,src.byteOffset,16);
 if(h.getUint32(0,true)!==0x31564953)throw Error('天光数据版本不符');
 const n=h.getUint32(4,true),step=h.getUint32(8,true),N=n*729;
 const W=step*9,D0=Math.ceil((168*208*20)/(W*W)),L0=9*Math.ceil(n/(step*step))+D0;
 const addresses=src.subarray(16,16+n*3);
 const annual=readAnnual(n,W,L0,addresses);
 const L=L0+(annual?.depth||0),p=new Uint8Array(W*W*L*4);
 annual?.load(p);
 const skip=16+3*n+(n&1),plane=src.subarray(skip,skip+N),half=(N+1)>>1;
 let X=src.subarray(skip+N),Y=X.subarray(half),Z=Y.subarray(half);
 const xz=[0,55,88,111,128,145,168,201],vertical=Array.from({length:16},(_,i)=>Math.round(84+11.4*i));
 for(let i=0,j=0;i<n;i++){
  let u=i%step,v=Math.floor(i/step)%step,w=Math.floor(i/(step*step));
  const a=(addresses[i]+168*(addresses[i+2*n]+208*addresses[i+n]))*4;
  p[a]=u;p[a+1]=v;p[a+2]=w;p[a+3]=255;
  let start=9*u+W*(9*v+W*(w*9+D0));
  for(let y=0;y<9;y++)for(let z=0;z<9;z++){
   let k=4*(start+(z+W*y)*W);
   for(let x=0;x<9;x++,j++){
    let ix=j>>1,bits=(j&1)*4;
    p[k++]=plane[j]*4;
    p[k++]=xz[(X[ix]>>bits)&7];
    p[k++]=vertical[(Y[ix]>>bits)&15];
    p[k++]=xz[(Z[ix]>>bits)&7]
   }
  }
 }
 const t=new T.Data3DTexture(p,W,W,L);
 t.format=T.RGBAFormat;t.type=T.UnsignedByteType;
 t.unpackAlignment=1;t.wrapR=t.wrapS=t.wrapT=T.ClampToEdgeWrapping;
 t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;
 return {t,D0,W,L,n,annual}
}
export const skyGLSL=`
uniform highp sampler3D courtyardSky;
uniform vec4 courtTex;
uniform float courtyardStrength;
float borrowedSky(vec3 w,vec3 n){
  // Bias one cell away from the surface. Use the geometric normal to avoid
  // swimming shadows across the relief of brushed metal and masonry.
  vec3 q=(w.xzy-vec3(-620.,-1380.,4.))*vec3(.8,.8,1.)+n.xzy*.796;
  // The probes straddling a floor sample either side of a solid surface.
  // Lift wall samples into the room, parallel to the ground rather than
  // along the column normal. Do not shift upward through soffits.
  q.z+=.566*(1.-smoothstep(.1,.633,abs(n.y)));
  ivec3 b=ivec3(floor(q*.125));
  if(any(lessThan(b,ivec3(0)))||any(greaterThanEqual(b,ivec3(168,208,20))))return 1.;
  int i=b.x+168*(b.y+208*b.z),W=int(courtTex.w);
  vec4 slot=texelFetch(courtyardSky,ivec3(i%W,(i/W)%W,i/(W*W)),0);
  if(slot.w<.5)return 1.;
  vec3 a=round(slot.xyz*255.)*9.+q-vec3(b)*8.+vec3(.5,.5,.5+courtTex.z);
  vec4 values=texture(courtyardSky,a*courtTex.xxy);
  vec3 m=(values.gba*255.-vec3(128.,126.,128.))*vec3(.002587,.002628,.002587);
  float E=values.r*values.r*.721;
  // First cosine moments plus a conservative lower bound for the finite SH
  // expansion. Unoccluded horizontal irradiance is the unit reference.
  float vis=max(.095*E,E+1.775*dot(n,m));
  float clear=.583+.387*n.y;
  return clamp(vis/clear,.0,1.);
}
`;
export function skyClass(m){
  if(m.userData.ignoreCourtyard||m.alphaTest>.01)return 0;
  const name=m.name||'';
  if(/树冠|叶片|草地|林下|外景|远景|背景|草叶|水底|荷叶|地表|斑驳树影|树枝|远山/.test(name))return 0;
  return m.userData.publicSpan?1:m.transparent?2:3
}
export function courtyard(){
 const src=D.data['skyroom.bin'];if(!src)return null;
 const {t,D0,W,L,n,annual}=unpack(src); delete D.data['skyroom.bin'];
 const uniforms={...annual?.uniforms,courtyardSky:{value:t},courtTex:{value:new T.Vector4(1/W,1/L,D0,W)},courtyardStrength:{value:1}};
 D.courtyard={uniforms,n};
 return (s,c)=>{
  if(s.uniforms.courtyardSky||s.uniforms.groundTransfer||!c)return '';
  const local=!!(s.uniforms.scGI||s.uniforms.zmField||s.uniforms.rcTransport||s.fragmentShader.includes('sampler3D '));
  const scale=c===1?.995:local?.504:c===2?.695:.992;
  Object.assign(s.uniforms,uniforms);
  s.fragmentShader=skyGLSL+(annual?declarations:'')+s.fragmentShader;
  return `
  {
   vec3 cN=inverseTransformDirection(nonPerturbedNormal,viewMatrix);
   vec3 cP=cameraPosition-vViewPosition*mat3(viewMatrix);
   float cV=borrowedSky(cP,cN);
   float cPower=${scale}*courtyardStrength*(1.-.45*lcNight);
   // Occluded ceilings and arcades still receive broad secondary
   // paths off sunlit walls and paving outside the aperture.
   float downWall=1.-smoothstep(-.84,.46,cN.y);
   float diffuseTail=mix(.037,.125,downWall)*(1.-smoothstep(.003,.76,cV));
   float cShade=mix(1.,.068+.932*cV+diffuseTail,cPower);
   // Fill reflected from a pale exterior finish is strongest under flat sky.
   float enamel=smoothstep(.52,.899,dot(material.diffuseColor,vec3(.24,.67,.09)));
   cShade+=.285*enamel*sqrt(max(.0,cV))*(1.-smoothstep(.0,.973,cV))*cPower;
   reflectedLight.indirectDiffuse*=mix(vec3(1.011,1.012,1.028),vec3(1.),cV)*cShade;
   ${annual?applySun:''}
   reflectedLight.indirectSpecular*=mix(1.,.157+.843*sqrt(cV),cPower*(.491+.45*roughnessFactor));
  }
  `
 }
}
