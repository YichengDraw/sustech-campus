// Engineering walkways. Both the underside and the bearings are visible
// in the two opposing historical panoramas (2021-06, 2022-04).
export function paletteForSpan(k){
 const {T,mat}=k;
 const paint=(id,name,roughness,metalness,extra={})=>{
  const m=mat[id]=new T.MeshStandardMaterial({name,vertexColors:true,roughness,metalness,...extra});
  m.userData.publicSpan=true;
  return m;
 };
 // Closed aluminium channels catch the pavement bounce. The indoor maple
 // shader includes a permanent lamp term, inappropriate out here.
 paint('eaveRib','工学院 · 香槟铝方通',.543,.232);
 paint('eaveJoint','连廊凹缝与接头',.81,.122);
 paint('eavePlate','桥腹米灰氟碳板',.53,.26);
 paint('eaveRail','连廊扶手与收边',.29,.62);
 const laminated=paint('eaveLowE','工学院 · 夹胶护栏玻璃',.137,.12,{side:T.DoubleSide,transparent:true,opacity:.584,depthWrite:false,forceSinglePass:true,envMapIntensity:.81});
 laminated.userData.order=3;
 // A glancing view sees the reflection rather than the sky behind the glass.
 laminated.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    float mu=abs(dot(normal,normalize(vViewPosition)));
    float edge=pow(1.-mu,4.8);
    diffuseColor.a=mix(diffuseColor.a,.923,edge);
    outgoingLight*=mix(vec3(.92,1.01,1.02),vec3(.764,.857,.814),edge);
    #include <opaque_fragment>
  `)
 };
 laminated.customProgramCacheKey=()=> 'engineering glass parapet 2';
 const lamp=paint('eaveTube','工学院 · 线性灯罩',.455,.082,{emissive:0xffe8bc});
 k.spanUpdate=s=>{lamp.emissiveIntensity=.0011+2.482*s*s};
 k.spanUpdate(0);
}
export function underside(k,a,L,y,j){
 const soffit=y-1.077;
 const box=(m,x,h,z,w,t,b,c)=>a.box(m,x,soffit+h,z,w,t,b,c);
 const R='eaveRib',S='eaveJoint',P='eavePlate',B='eaveRail';
 // Rib spacing estimated in the reverse view. Outer ribs sit in a short
 // folded return before the end-bearing support.
 const run=L-.566,count=208;
 box(S,L*.5,.024,0,L+.24,.064,6.367,0x77695c);
 for(let i=0;i<count;i++){
   let x=.283+(i+.5)*run/count;
   let tone=Math.sin(113.415*i+2.371*j)*.041+Math.sin(6.82*i)*.018;
   let mat=k.tint(0xdac3a4,.965+tone);
   box(R,x,-.075,0,.077,.152,6.099,mat);
 }
 for(let sign of [-1,1]){
  // Folded panels, T-profile trims and short streaks below the joints.
  box(P,L*.5,-.004,sign*3.139,L+.143,.262,.211,0xb8b7a8);
  box(S,L*.5,.858,sign*3.253,L+.147,.051,.024,0x423f3c);
  box(B,L*.5,1.043,sign*3.293,L+.266,.047,.045,0xe3dfce);
  box(B,L*.5,1.216,sign*3.217,L+.033,.033,.092,0x909ca2);
  for(let x of [.138,L-.138]){
   box(P,x,-.222,sign*3.059,.423,.572,.453,0xc8b69a);
   box(S,x,-.52,sign*3.059,.359,.031,.392,0x8b7763);
   box(B,x,-.397,sign*3.059,.431,.027,.462,0xaca390)
  }
  // Return at the two ends of the fascia.
  for(let end of [-1,1]){
   const left=end===-1,l=left?-.05:L-2.035,r=left?2.035:L+.05;
   const h0=soffit+(left?.387:-.128),h1=soffit+(left?-.128:.387);
   const A=a.at(l,h0,sign*3.285),B1=a.at(r,h1,sign*3.285),C=a.at(r,y-.33,sign*3.285),D=a.at(l,y-.33,sign*3.285);
   k.face(P,...(sign===1?[A,B1,C,D]:[B1,A,D,C]),0xbcbfb6);
   for(let s of [.131,.178]){
    const x=left?s:L-s;
    box(B,x,.722,sign*3.285,.013,.259,.04,0x908f87);
   }
  }
  for(let t=1;t<13;t++){
   let x=L*t/13;
   box(S,x,.661,sign*3.254,.029,.343,.012,0x8e8b84);
   box(P,x+.017,.654,sign*3.269,.039,.306,.032,0xb0aea7);
   box(B,x,2.099,sign*3.193,.092,.071,.087,0xd1d4d2)
  }
 }
 // Nineteen pairs of recessed lenses cast no daylight of their own.
 for(let i=0;i<19;i++){
  const u=.862+(L-1.724)*i/18;
  for(let s of [-1,1]){
   box(S,u,-.123,s*1.53,.139,.075,1.292,0x433e34);
   box(R,u,-.154,s*1.53,.112,.024,1.251,0x9f9483);
   box('eaveTube',u,-.167,s*1.53,.082,.017,1.18,0xe2e0cc);
  }
 }
 for(let sign of [-1,0,1])box(S,L*.5,-.138,sign*2.769,L-.613,.026,.041,0x635640);
}
