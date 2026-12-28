// Courtyard detail measured from the forward, down and side faces of node 15.
// Leave the collision groups unchanged while matching the two welded panels.
export function galleryRail(k,left,right,z,d){
 const a=k.axis(left,z,right,z),p=0x252529;
 const panels=Math.ceil(a.L/1.85),H=1.006,L=a.L;
 for(let i=0;i<panels;i++)a.solid((i+.5)*L/panels,d+H*.5,0,L/panels+.012,H,.059);
 for(const [y,h,w,c]of [[.007,.014,.064,p],[.704,.021,.057,p],[1.001,.01,.053,0x5e5d5d]]){
   a.box('metal',L/2,d+y,0,L,h,w,c)
 }
 const small=L<5,n=small?44:182;
 const pitch=(L-.011)/n;
 for(let i=0;i<=n;i++){
  const x=.0055+i*pitch,anchor=(i%14===0||i===n);
  const f=small?n-i:i;
  const flat=Math.min(.025,.0066+f*.00328);
  a.box('rail',x,d+.505,0,anchor?.011:flat,.984,anchor?.052:.03,0x191618);
  if(anchor&&i>0&&i<n){
   a.box('metal',x,d+.012,0,.091,.023,.078,0x303134);
   for(let j of [-1,1])a.box('metal',x+.032*j,d+.025,0,.01,.006,.013,0x777671)
  }
 }
}
export function galleryStair(k,d,u){
 const alloy=0x232225,x=12.082,rest=d+2.195;
 // The welded flat bars reach the nosing of each tread. A short horizontal
 // section ties the flights across their landing.
 const run=(z,Z,lo,hi,n)=>{
   const a=k.axis(x,z,x,Z),rise=hi-lo,W=Z-z;
   const h=1.006,angle=Math.atan2(rise,-W);
   const cap=(y,w,th,c=alloy)=>k.shape('metal','box',[x,(lo+hi)/2+y,(z+Z)/2],
     [Math.hypot(W,rise)+.009,th,w],c,Math.PI/2,0,angle);
   const parts=Math.ceil(-W/1.85);
   for(let i=0;i<parts;i++){
    const f=(i+.5)/parts;a.solid(-W*f,lo+rise*f+h/2,0,-W/parts+.012,h+rise/parts,.059)
   }
   cap(h,.053,.016,0x39393b);cap(.736,.041,.022);
   let m=n?n*3:34;
   for(let i=0;i<m;i++){
    let t=(i+.5)/m,y=lo+(n?Math.ceil(t*n)*rise/n:0),high=lo+t*rise+h;
    a.box('rail',-W*t,(high+y)/2,0,.016,high-y,.035,alloy);
    if(i%3===0)a.box('metal',-W*t,y+.012,0,.035,.024,.047,alloy)
   }
 };
 run(27.553,23.447,d,rest,14);
 run(23.447,19.871,rest,rest,0);
 run(19.871,15.749,rest,u,14);
 // At the foot of the flight the railing ends at the two corner posts.
 for(const [z,y]of [[27.553,d],[23.447,rest],[19.871,rest],[15.749,u]]){
  k.box('metal',x,y+.502,z,.049,1.006,.022,alloy)
 }
}
function grains(T){
 const w=256,data=new Uint8Array(w*w*4);
 let seed=0xf79541;
 for(let i=0;i<data.length;i++){
  seed=(Math.imul(1664525,seed)+1013904223)>>>0;
  data[i]=seed>>>24
 }
 const texture=new T.DataTexture(data,w,w,T.RGBAFormat);
 texture.wrapS=texture.wrapT=T.RepeatWrapping;
 texture.magFilter=T.LinearFilter;texture.minFilter=T.LinearMipMapLinearFilter;
 texture.anisotropy=4;texture.generateMipmaps=true;texture.needsUpdate=true;
 return texture
}
const functions=`
 uniform sampler2D glrMinerals;
 vec4 glrAggregate(vec2 p){return texture2D(glrMinerals,p*(1./256.))-.5;}
 float glrLot(vec2 ij){
  vec3 p=fract(ij.xyx*vec3(.1917,.2582,.3636));
  p+=dot(p,p.yzx+33.17);
  return fract((p.x+p.y)*p.z)-.5;
 }
`;
const tile=`
 bool glrPave=abs(sciP.y-1.856)<.0025&&sciP.x>.37&&sciP.x<35.96&&
              ((sciP.z>27.54&&sciP.z<29.9)||(sciP.z>11.91&&sciP.z<14.28));
 vec3 glrBounce=vec3(1.);
 if(!glrPave){
  #include <map_fragment>
 }else{
  // The 27 cm insert at the studs breaks the regular 54 cm running bond.
  bool south=sciP.z>20.;
  vec2 p=vec2(sciP.x-(south?17.366:33.113),south?sciP.z-27.638:14.169-sciP.z);
  mat2 twist=mat2(.932,.362,-.362,.932);
  vec2 q=twist*p;
  vec4 worn=glrAggregate(p*3.98);
  vec4 dirt=glrAggregate(q*13.45+.38*worn.xz);
  vec4 pore=glrAggregate(p*81.21+.74*dirt.xy);
  vec4 fleck=glrAggregate(q*267.6+.82*pore.zx);
  vec4 chip=glrAggregate(q*411.5+.46*fleck.yx);
  float x=abs(p.x)-.135;
  float ix=floor(x/.54)+1.;
  float y=p.y-.124-.27*mod(ix+step(0.,p.x),2.);
  if(x<0.)y=p.y-.124;
  float dy=abs(fract(y/.54+.5)-.5)*.54;
  float dx=x<0.?-x:abs(fract(x/.54+.5)-.5)*.54;
  float seam=min(dx,dy)+.0019*pore.y+.0013*fleck.w;
  float aa=clamp(fwidth(sciP.x)+fwidth(sciP.z),.0004,.063);
  float joint=1.-smoothstep(.0006-aa*.27,.0024+aa*.24,seam);
  float shade=1.-smoothstep(.0,.052+.043*worn.r+.021*dirt.g,seam);
  float lot=glrLot(vec2(sign(p.x)*ix,floor(y/.54)));
  float flecks=.97*fleck.y+.84*chip.x+.62*chip.z-.31*fleck.z;
  float crystal=smoothstep(.178,.413,fleck.g-.37*chip.b);
  float wet=smoothstep(.1,.91,.88*worn.g+.54*dirt.g+.37*pore.a+.463*shade);
  float scale=1.+.117*lot+.081*dirt.x+.105*worn.x+.18*pore.y+flecks-.35*crystal;
  float mm=1.-.38*joint-.054*shade-.145*wet;
  float nearWall=1.-smoothstep(.0,.089,min(p.y,2.207-p.y));
  float tileShade=mm*(1.-.285*nearWall);
  vec3 base=vec3(.793,.757,.683)+lot*vec3(.023,.004,-.031);
  if(x<0.)base*=vec3(.956,.952,.934);
  diffuseColor.rgb*=base*tileShade*clamp(scale,.19,1.79);
  glrBounce=vec3(1.662,1.489,1.346);
 }
`;
const render=`
 vec3 glrBounce=vec3(1.);
 #include <map_fragment>
 bool glrSouth=abs(sciP.z-29.8435)<.0018&&sciP.x>11.94;
 bool glrNorth=abs(sciP.z-12.0245)<.0018&&sciP.x>10.47;
 if((glrSouth||glrNorth)&&sciP.x<35.95&&sciP.y>1.856&&sciP.y<5.966){
   vec2 p=sciP.xy;
   vec4 wash=glrAggregate(p*1.63);
   vec4 stip=glrAggregate(p*36.33+.51*wash.zx);
   vec4 seed=glrAggregate(p*127.5+.89*stip.wz);
   vec4 tone=glrAggregate(mat2(.8,.6,-.6,.8)*p*264.2+.77*seed.yw);
   float quartz=.25*stip.x+.61*seed.x+.82*tone.z;
   float pits=smoothstep(.235,.58,quartz);
   float chips=smoothstep(.39,.62,-quartz);
   float lower=1.-smoothstep(2.17,5.82,sciP.y);
   float veil=.071*wash.a+.042*wash.x+.084*stip.b+.32*seed.z+.48*tone.x-.49*pits+.73*chips;
   diffuseColor.rgb*=1.+veil;
   if(glrSouth){
    diffuseColor.rgb*=vec3(1.092,1.172,1.326);
    glrBounce=mix(vec3(2.64,2.86,4.93),vec3(1.97,2.106,2.75),lower);
    glrBounce*=mix(vec3(.972,.923,.93),vec3(1.),smoothstep(12.12,17.37,sciP.x));
   }else{
    diffuseColor.rgb*=vec3(1.15,1.081,.87);
    glrBounce=mix(vec3(1.51,1.34,1.21),vec3(6.03,5.144,3.49),lower);
   }
 }
`;
export function installGallery({T,mat,out}){
 const micro=grains(T);
 for(const [m,body]of [[mat.lime,render],[mat.granite,tile]]){
  const old=m.onBeforeCompile,key=m.customProgramCacheKey();
  m.onBeforeCompile=function(s,r){
   old.call(this,s,r);
   if(!s.fragmentShader.includes('varying vec3 sciP;'))return;
   s.uniforms.glrMinerals={value:micro};
   s.fragmentShader=functions+s.fragmentShader.replace('#include <map_fragment>',body)
    .replace('vec3 totalDiffuse =',`reflectedLight.indirectDiffuse*=mix(glrBounce,vec3(1.),sciNight);
     vec3 totalDiffuse =`);
  };
  m.customProgramCacheKey=()=>key+':gallery4'
 }
 const dispose=out.dispose;
 out.dispose=()=>{micro.dispose();dispose()}
}
