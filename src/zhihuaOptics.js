// Raised demonstration platform, six suspended board washers and the folding
// document trolley in the SJ106/SJ108 classroom guide. The room coordinates
// start at the centre of the front wall. +Z points towards the clocks.
import {T,D,PI,TAU,standard,rng,addBox,signal as U} from './base.js';
import {Batch,sign,paintTexture,CN} from './geom.js';
import {measuredFinish,lampReturn} from './zhihuaFinishes.js';
import {console106} from './zhihuaHardware.js';
import {tierChair} from './zhihuaChair.js';

function roundel(){
 const tag='SJ · 讲台标记';
 if(D.mats[tag])return D.mats[tag];
 const tex=paintTexture(tag,384,384,(ctx,W,H)=>{
  ctx.translate(W*.5,H*.5);
  ctx.fillStyle='#fbfaf6';ctx.beginPath();ctx.arc(0,0,183,0,TAU);ctx.fill();
  ctx.lineWidth=3;ctx.strokeStyle='#cddbdb';ctx.stroke();
  ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillStyle='#354458';
  ctx.font='bold 26px '+CN;
  for(let [i,ch]of [...'南方科技大学'].entries()){
   ctx.save();ctx.rotate((i-2.5)*.29);ctx.fillText(ch,0,-150);ctx.restore()
  }
  ctx.save();
  ctx.beginPath();ctx.arc(0,-12,87,0,TAU);ctx.clip();ctx.beginPath();
  ctx.fillStyle='#db611b';ctx.rect(-92,-103,184,110);ctx.fill();
  ctx.lineWidth=9.4;ctx.strokeStyle='#fbfaf6';
  for(let n=-1;n<=1;n++){
   ctx.beginPath();ctx.moveTo(20*n-61,32);ctx.bezierCurveTo(-74+18*n,-29,32+40*n,-36,44+21*n,-101);ctx.stroke()
  }
  ctx.restore();ctx.fillStyle='#dd631c';ctx.font='bold 33px Arial';ctx.fillText('SUSTech',0,54);
  ctx.fillStyle='#586779';ctx.font='600 22px Arial';ctx.fillText('2010',0,123)
 });
 return standard(tag,0xffffff,.49,.022,{map:tex,alphaTest:.5})
}
function railMap(){
 const tag='SJ · 滑轨丝印';
 if(D.mats[tag])return D.mats[tag];
 const tex=paintTexture(tag,256,448,(c,w,h)=>{
  c.fillStyle='#f2f2ed';c.fillRect(0,0,w,h);
  c.fillStyle='#c96838';c.fillRect(4,4,w-8,64);
  c.fillStyle='#fff';c.font='bold 34px '+CN;c.fillText('教室须知',22,49);
  c.fillStyle='#474e54';c.font='23px '+CN;
  for(let [i,s]of ['教学设备使用后','请关闭并复位','保持课桌整洁','垃圾随手带走','离开时请确认','个人随身物品'].entries())c.fillText(s,23,114+i*38+Math.floor(i*.5)*20);
  c.font='bold 16px Arial';c.fillText('SUSTech   |   CLASSROOM',23,415)
 });
 return standard(tag,0xffffff,.78,0,{map:tex})
}
export function platform(q,b,detail,whole,by,H,z){
 const {l,h,a,w,half,ref}=q,base=.157;
 q.stageRise=base-.013;
 const g=new Batch(q.tag+' · 讲台地板和展示灯'),d=new Batch(q.tag+' · 板槽五金');
 const part=(B,m,x,z,y,W,H,L,c,rot=a)=>B.box(m,...l(x,z,y),W,H,L,rot,c,false,false);
 const box=(m,...p)=>part(g,m,...p),small=(m,...p)=>part(d,m,...p);
 const bar=(m,p,r,rad,c,segments=8)=>d.rod(m,l(...p),l(...r),rad,c,segments,1,false);
 const deck=whole+2.018,url=railMap();
 box('veneer',0,.934,.081,deck,.136,1.633,0xdab184);
 box('veneer',0,.937,base-.009,deck+.009,.018,1.643,0xf5d5aa);
 box('darkMetal',0,1.756,base-.017,deck+.024,.019,.027,0x6f7468);
 box('satin',0,1.763,base-.005,deck+.023,.006,.015,0xcfad74);
 for(const s of [-1,1])box('darkMetal',s*deck*.5,.93,base-.013,.017,.019,1.658,0x868a84);
 addBox(...l(0,.934,.081),deck,.152,1.642,a,{group:'讲台'});
 // Bevelled slide guides run to the floor of the dais. A separate lower panel
 // catches the spill from the board so the dark slate never hangs in midair.
 const top=by+H*.5,bottom=by-H*.5,fullTop=top+.26;
 box('satin',0,.169,(fullTop+base)*.5,whole+.178,fullTop-base,.087,0xd5d9d9);
 box('darkMetal',0,.217,fullTop-.04,whole+.164,.053,.029,0x66727b);
 for(let j=-1;j<=1;j++){
   let m=whole/3,x=j*m,W=m-.116;
   box('enamel',x,.245,.5*(bottom+base),W,bottom-base+.002,.041,0xeaeae7);
   box('satin',x,.255,base+.057,W,.067,.065,0xc2c7cb);
   box('satin',x,.233,top+.105,W,.193,.057,0xdee5e3);
   box('chalkboard',x,.231,by,W,H,.056,0xffffff);
   if(j){
    box('enamel',x,.263,by+.141,W-.042,H-.288,.023,0x7388d9);
    box('satin',x,.291,top+.126,W+.012,.128,.074,0xd1cbe3);
    box('satin',x,.291,by-H*.5+.293,W-.029,.017,.029,0x8394cd);
   }
   for(const s of [-1,1]){
    box('satin',x+s*(W*.5+.019),.268,.5*(base+fullTop),.044,fullTop-base,.081,0xfffdfa);
    small('aluminium',x+s*(W*.5+.041),.305,.5*(base+fullTop),.009,fullTop-base,.019,0xc9cbcf);
    small('satin',x+s*(W*.5-.116),.331,by+.048,.152,.031,.055,0xc0c3c8);
    for(let i=0;i<4;i++){
     d.disk('satin',...l(x+s*(W*.5+.018),.312,.287+i*1.082),.006,.005,[PI/2,a,0],0x797c80,8,false)
    }
   }
   box('satin',x,.294,by+.083,W,.046,.047,0xdce0de);
   box('satin',x,.281,bottom-.025,W+.012,.051,.107,0xb8bfc4);
   small('aluminium',x,.333,bottom-.013,W,.021,.013,0xe1dfd4);
   for(let i=-1;i<=1;i++)small('white',x+i*.14+.13*j,.289,bottom+.01,.084,.019,.017,i===1?0xffea91:0xf9f9f6,[0,a+.13*i,.034]);
   small('satin',x-W*.29,.301,bottom+.019,.153,.037,.053,0x665853);
   small('timber',x-W*.29,.301,bottom+.042,.147,.02,.049,0xcca282)
 }
 for(let s of [-1,1]){
  box('enamel',s*(whole*.5+.159),.221,(base+fullTop)*.5,.196,fullTop-base,.136,0xdde1e0);
  const x=s*(whole*.5+.531);
  small('satin',x,.139,1.323,.318,.105,.046,0xd2d4d3);
  for(let j=-2;j<=2;j++)small('satin',x+.056*j,.168,1.327,.038,.051,.016,j===0?0x9c9c9e:0xf6f7f4);
  if(s===1)d.label(url,...l(x,.15,1.698),.272,.489,a);
  box('satin',s*(whole*.5+.865),.247,h-.541,.254,.343,.214,0xf3f0e7);
  small('satin',s*(whole*.5+.865),.357,h-.526,.216,.293,.009,0xbebebc);
  for(let t=-7;t<=7;t++)small('satin',s*(whole*.5+.865),.364,h-.526+.017*t,.192,.009,.004,0xe9e9e8)
 }
 const hang=h-.548;
 for(let j=0;j<6;j++){
  let x=whole*(j-2.5)/6,len=whole*.133;
  for(let s of [-1,1]){
   const t=x+s*len*.333;
   bar('satin',[t,.782,h-.164],[t,.782,hang],.006,0xd9dee1);
   d.disk('satin',...l(t,.782,h-.159),.048,.021,0,0xe6e7e6,16,false);
   d.disk('satin',...l(t,.782,hang+.024),.014,.029,0,0xa3a4a6,10,false)
  }
  box('satin',x,.782,hang,len,.045,.093,0xc9cbce);
  box('luminaire',x,.762,hang-.023,len-.024,.022,.061,0xf1f4ff,[.326,a,0]);
  for(let s of [-1,1])small('satin',x+s*.5*len,.782,hang,.009,.046,.094,0x929a9d)
 }
 // Grey lectern with a separate adjustable projection cart and lapel stand.
 const topDesk=base+1.013,lecternWidth=ref===106?1.726:1.395;
 box('satin',0,z,topDesk-.039,lecternWidth,.078,.628,0x62666d);
 box('tint',0,z+.299,base+.944,lecternWidth-.001,.663,.068,ref===106?0x868690:0x777883);
 box('tint',0,z+.298,base+1.286,lecternWidth+.012,.033,.072,0x777c82);
 for(let s of [-1,1]){
  box('satin',s*.588,z,base+.475,.079,.94,.484,0x76787c);
  box('satin',s*.588,z,base+.048,.099,.081,.573,0xb3b7b8);
  small('aluminium',s*(lecternWidth*.5-.0395),z+.334,base+.958,.012,.609,.011,0xc7c9ca)
 }
 d.label(roundel(),...l(0,z+.336,base+.983),.376,.376,a);
 box('satin',0,z+.047,topDesk+.239,.612,.366,.061,0x4f5155,[-.095,a,0]);
 box('smokedTV',0,z+.011,topDesk+.244,.579,.32,.013,0x525461,[-.095,a,0]);
 box('darkMetal',0,z+.094,topDesk+.064,.087,.097,.062,0xffffff);
 if(ref===106)console106(q,d);
 else{
 small('satin',0,z-.163,topDesk+.013,.414,.026,.146,0x111317);
 small('satin',.327,z-.169,topDesk+.021,.058,.031,.101,0x292b2d);
 }
 addBox(...l(0,z,base+.564),lecternWidth+.025,1.106,.67,a,{group:'讲台桌'});
 if(ref===106){
  // A mobile document demonstrator visible below the monitor in the survey.
  // The wheeled document cart stands just in front of the step.
  // Keep 35 mm below the rear casters clear of the platform nosing and
  // 620 mm or more across the centre aisle at the curved front row.
  let tx=-.066,tz=1.944;
  const wire=(p,q,c,rad=.004)=>{
   let a=p;for(let i=1;i<=13;i++){
    const t=i/13,b=p.map((v,k)=>v*(1-t)**2+c[k]*2*(1-t)*t+q[k]*t*t);
    bar('ink',a,b,rad,0xa3a3a3,6);a=b;
   }
  };
  const socket=[-.267,z+.351,1.263];
  const hub=[-.418,z+.366,1.103];
  const foot=[tx-.367,tz+.046,.811];
  wire(socket,hub,[-.435,z+.392,1.319]);
  wire(hub,foot,[-.625,1.76,.759]);
  wire(foot,[tx+.222,tz,.849],[-.109,tz-.09,.831]);
  small('enamel',socket[0],socket[1],socket[2],.029,.081,.037,0xdad5ca);
  for(let j=0;j<12;j++)small('ink',-.213+.039*j,z+.091,topDesk+.337,.021,.003,.007,0xf7f7f7);
  small('satin',0,z+.096,topDesk+.337,.183,.061,.013,0x52555a);
  box('satin',tx,tz,.789,1.521,.047,.326,0xd8ddde);
  box('satin',tx,tz,.207,1.271,.041,.059,0x626669);
  for(let s of [-1,1]){
   let x=tx+s*.694;
   box('satin',x,tz,.428,.047,.684,.061,0xabaeb1);
   box('satin',x,tz,.088,.069,.039,.306,0x7b8085);
   for(let m of [-1,1])bar('ink',[x-.017,tz+.111*m,.049],[x+.017,tz+.111*m,.049],.034,0x757474,14)
  }
  small('tint',tx+.374,tz,.848,.36,.074,.252,0x333842);
  small('tint',tx+.345,tz,.916,.187,.066,.14,0xfaf7ee);
  small('white',tx+.324,tz,.952,.174,.01,.145,0xffffff);
  addBox(...l(tx,tz,.405),1.519,.811,.327,a,{group:'演示车'});
  for(let j=0;j<3;j++){
   const t=j*TAU/3;
   bar('darkMetal',[-1.841,1.138,.546],[-1.841+.222*Math.sin(t),1.138+.222*Math.cos(t),base],.011,0x656e73);
  }
  bar('darkMetal',[-1.841,1.138,.343],[-1.841,1.138,1.938],.013,0x505457);
  bar('satin',[-1.841,1.053,1.951],[-1.841,1.193,1.951],.025,0x4d5051);
  addBox(...l(-1.841,1.138,1.052),.086,1.789,.091,a);
  const sx=-whole*.5-.46;
  tierChair(d,...l(sx,1.112,base-.009),a+PI-.183,1.14,'rostrum');
  addBox(...l(sx,1.112,base+.369),.516,.787,.483,a-.183,{group:'椅'});
 }
 b.group.add(g.flush());detail.group.add(d.flush());
}

// One seamless, linear mask supplies fine paint stipple, cloudy variation and
// oriented wood fibres. All three channels share a centre value of 0.5.
let surfaceMask;
function finishMask(){
 if(surfaceMask)return surfaceMask;
 const side=512,raw=new Uint8Array(side*side*4),r=rng(905027);
 const band=(W,H)=>{
  const row=Float32Array.from({length:W*H},()=>r()-.5);
  return (x,y)=>{
   const X=x*W/side,Y=y*H/side,ix=Math.floor(X),iy=Math.floor(Y);
   const a=(iy&(H-1))*W,b=((iy+1)&(H-1))*W,l=ix&(W-1),u=(ix+1)&(W-1);
   const v=X-ix,w=Y-iy,f=v*v*(3-2*v),g=w*w*(3-2*w);
   return (row[a+l]*(1-f)+row[a+u]*f)*(1-g)+(row[b+l]*(1-f)+row[b+u]*f)*g
  }
 };
 const base=band(8,8),medium=band(32,32),fine=band(128,128),long=band(128,4),taper=band(32,4),threads=band(256,16);
 for(let j=0;j<side;j++)for(let i=0;i<side;i++){
  const u=(j*side+i)*4,b=base(i,j),f=fine(i,j),warp=i+7.75*taper(i,j)+1.566*b,v=medium(i,j),a=r()-.5;
  raw[u]=128+214*a+26*f;raw[u+1]=128+124*b+84*v+45*f;
  raw[u+2]=128+107*long(warp,j)+56*threads(warp,j)+52*taper(i,j)+29*a;
  raw[u+3]=128+98*v+117*f+32*a
 }
 const map=new T.DataTexture(raw,side,side,T.RGBAFormat,T.UnsignedByteType);
 map.name='教学楼 · 饰面微结构';map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4;
 map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter;map.needsUpdate=true;
 return surfaceMask=map
}
const vertexPrelude=`
#ifdef ZX_BOX
 varying vec4 zxFace;
#endif
`;
const vertexBead=`
 #ifdef ZX_BOX
  vec3 measure=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
  vec2 section=(abs(normal.x)>.5)?measure.zy:(abs(normal.y)>.5)?measure.xz:measure.xy;
  zxFace=vec4(uv,section);
 #endif
`;
const fragmentHead=vertexPrelude+`
uniform vec4 zxRoom,zxAnchor,zxLight,zxGrid;
uniform vec3 zxTrait;
uniform sampler2D zxPattern;
uniform float zxNight;
float zxBand(float p,float halfLength,float width){
 vec2 u=(halfLength+vec2(-p,p))/width;return dot(u*inversesqrt(1.+u*u),vec2(.5));
}
float zxScore(float gap,float alpha){
 float t=abs(gap)/alpha;
 return 1./(1.+t*t);
}
`;
const face=`
 vec3 zxPoint=cameraPosition-vViewPosition*mat3(viewMatrix);
 mat2 zxRot=mat2(zxRoom.x,zxRoom.y,-zxRoom.y,zxRoom.x);
 vec3 zxP=zxPoint-zxAnchor.xyz;
 zxP.xz=zxRot*zxP.xz;
 vec3 zxN=inverseTransformDirection(normal,viewMatrix);
 vec3 zxR=zxN;zxR.xz=zxRot*zxR.xz;
 float zxTop=zxAnchor.w-zxP.y;
 float zxDepth=zxP.z+zxRoom.w;
 float zxBack=zxRoom.w-zxP.z;
 float zxSide=zxRoom.z-abs(zxP.x);
 int zxMaterial=int(zxTrait.x+.25);
 bool zxMaple=zxTrait.y>.5;
 vec2 zxPlane=abs(zxR.y)>.686?zxP.xz:(abs(zxR.z)>.686?zxP.xy:zxP.zy);
 vec4 zxFine=texture2D(zxPattern,zxPlane/.73)-.5;
 vec4 zxLarge=texture2D(zxPattern,zxPlane/vec2(2.161,2.517))-.5;
 float zxRadius=.003;
 float zxRough=.062*zxFine.r+.113*zxLarge.g;
 if(zxMaterial==1){
   // High pressure laminate and colour-matched edge tape.
   zxRadius=.00338;
   diffuseColor.rgb*=vec3(1.006,.995,.967)*(1.+zxFine.r*.086+zxFine.g*.042+zxLarge.g*.059);
   roughnessFactor=.326+zxRough;
   metalnessFactor=.013;
 }else if(zxMaterial==2){
   zxRadius=.00311;
   vec2 zxGrain=abs(zxR.y)>.68?zxPlane.yx:zxPlane;
   vec4 zxT=texture2D(zxPattern,zxGrain/vec2(.742,2.19))-.5;
   diffuseColor.rgb*=vec3(1.,.974,.947)*(1.+zxT.b*.417+zxFine.r*.089+zxLarge.g*.119);
   roughnessFactor=.383+zxT.b*.098+zxRough;
   metalnessFactor=.017;
 }else if(zxMaterial==3){
   vec4 zxDust=texture2D(zxPattern,zxPlane.yx*vec2(.847,.413))-.5;
   float zxPowder=.009+max(0.,zxDust.b*.014+zxFine.r*.018+zxLarge.g*.018);
   diffuseColor.rgb=vec3(.058,.159,.121)*(1.+zxDust.b*.158)+vec3(zxPowder);
   roughnessFactor=.453+zxRough;metalnessFactor=.012;
 }else if(zxMaterial==4){
   float zxCourse=mod(floor(zxPlane.x*2.)+floor(zxPlane.y*2.),2.);
   vec2 tile=mix(zxPlane,zxPlane.yx,zxCourse);
   vec4 f=texture2D(zxPattern,tile*vec2(.514,1.861))-.5;
   float joint=min(abs(fract(zxPlane.x*2.+.5)-.5),abs(fract(zxPlane.y*2.+.5)-.5));
   float pen=max(.002,.5*fwidth(joint));
   vec3 dark=zxMaple?vec3(.039,.053,.109):diffuseColor.rgb;
   diffuseColor.rgb=dark*(.972+zxFine.r*.262+zxLarge.g*.218+f.b*.427)*(1.-.227*zxScore(joint,pen+.001)*.003/(pen+.001));
   roughnessFactor=.91+zxRough*.49;
 }else if(zxMaterial==5){
   diffuseColor.rgb*=1.+zxFine.r*.156+zxLarge.a*.063;
   metalnessFactor=.027;roughnessFactor=.516+zxRough;
 }else if(zxMaterial==6){
   zxRadius=.00234;
   float brushed=texture2D(zxPattern,zxPlane.yx*vec2(1.72,.74)).b-.5;
   diffuseColor.rgb*=1.+.097*brushed+zxLarge.g*.063;
   roughnessFactor=.239+.088*brushed+zxRough;
   metalnessFactor=max(.341,metalnessFactor);
 }else if(zxMaterial==7){
   zxRadius=.00383;
   diffuseColor.rgb*=1.+.049*zxLarge.g+.04*zxFine.r;
   roughnessFactor=.271+zxRough;metalnessFactor=.016;
 }else if(zxMaterial==8){
   zxRadius=.00199;
   diffuseColor.rgb*=vec3(1.,.985,.961)*(1.+zxFine.r*.059+zxLarge.g*.067);
   roughnessFactor=.586+zxRough;metalnessFactor=.008;
   bool isRoof=zxTop<.175&&zxR.y<-.814;
   bool isSide=zxSide<.2&&abs(zxR.x)>.737&&zxMaple;
   if(isRoof||isSide){
    vec2 uv=isRoof?vec2(zxP.x+.423,zxDepth+1.177)/vec2(1.224,1.231):vec2(zxDepth,zxP.y)/vec2(1.27,1.141);
    vec2 delta=abs(fract(uv+.5)-.5);
    float dist=min(delta.x,delta.y);
    float sw=.00138+.616*fwidth(dist);
    float seam=.45*zxScore(dist,sw)*.00151/sw;
    diffuseColor.rgb*=1.-seam;
   }
 }
 #ifdef SJ_SAMPLES
 ${measuredFinish}
 #endif
 #ifdef ZX_BOX
  // Physical face coordinates keep the edge radius stable when the boxes
  // have uneven non-uniform scale. Preserve the stored lightmap normals.
  vec2 zxQ=zxFace.xy,zxDim=max(zxFace.zw,vec2(.0001));
  vec2 zxDU=dFdx(zxQ),zxDV=dFdy(zxQ);
  vec3 zxDX=dFdx(zxPoint),zxDY=dFdy(zxPoint);
  float zxOrient=sign(zxDU.x*zxDV.y-zxDU.y*zxDV.x);
  vec3 zxTx=zxOrient*(zxDX*zxDV.y-zxDY*zxDU.y),zxTy=zxOrient*(zxDY*zxDU.x-zxDX*zxDV.x);
  vec2 zxPixel=abs(zxDU)+abs(zxDV);
  float zxr=min(zxRadius,.215*min(zxDim.x,zxDim.y));
  vec2 zxAA=max(vec2(zxr),zxPixel*zxDim*.586);
  vec2 zxW=sign(zxQ-.5)*(1.-smoothstep(vec2(0.),zxAA,min(zxQ,1.-zxQ)*zxDim))*min(vec2(.975),zxr/zxAA);
  vec2 zxM=vec2(zxFine.r+.314*zxFine.g,zxFine.a)*(zxTrait.y>1.5?.005:.012);
  zxW+=zxM;
  zxN=normalize(zxN+.921*(zxTx*inversesqrt(max(dot(zxTx,zxTx),1.e-24))*zxW.x+zxTy*inversesqrt(max(dot(zxTy,zxTy),1.e-24))*zxW.y));
  normal=normalize(mat3(viewMatrix)*zxN);
 #endif
`;
const optics=`
 vec3 zxView=normalize(cameraPosition-zxPoint);zxView.xz=zxRot*zxView.xz;
 vec3 zxN2=zxN;zxN2.xz=zxRot*zxN2.xz;
 float zxNV=clamp(dot(zxView,zxN2),.001,1.);
 vec3 zxRefl=reflect(-zxView,zxN2);
 float zxLevel=zxLight.x*zxLight.w;
 vec3 zxLED=vec3(1.03,.975,.927);
 float zxLambert=max(.0,zxN2.y);
 float zxReflect=.033+.93*pow(1.-zxNV,5.);
 if(zxMaple){
   bool amph=zxTrait.y>1.5;
   float wallExp=.0;
   if(amph){
    zxLED=vec3(1.096,1.016,1.028);
    float wall=max(0.,dot(zxN2,vec3(-sign(zxP.x),0.,0.)));
    float nearSurface=smoothstep(.56,.99,wall)*(1.-smoothstep(.13,.45,zxSide));
    float pool=zxScore(zxDepth-6.4,3.1);
    float level=zxLevel*(1.-.731*zxTrait.z);
    float soft=zxScore(zxTop-.875,2.21)*nearSurface;
    float shade=mix(.057,.28,nearSurface*pool)+soft*(.082+pool*.611);
    float up=clamp(zxN2.y+.06,0.,1.);
    float diffuseHouse=1.-smoothstep(.16,1.85,zxSide);
    float dais=zxScore(zxDepth-1.,2.894);
    float lowLight=zxMaterial==1?.261:zxMaterial==2?.248:zxMaterial==5?.177:.072;
    shade+=lowLight*smoothstep(.33,1.12,zxTop);
    shade+=dais*(.133+.176*up);
    float pitch=zxRoom.w*2./zxGrid.y;
    float lateral=abs(fract(zxDepth/pitch)-.5)*pitch;
    float cone=zxScore(lateral,.175+.312*max(.0,zxTop-.12));
    float spread=1.-smoothstep(.181,2.41,zxTop);
    shade+=cone*spread*diffuseHouse*nearSurface*(.502+pool*8.251);
    shade+=zxScore(zxDepth-zxRoom.w*2.,1.12)*(.256+.382*(1.-zxNight));
    shade+=.288*zxScore(zxBack,1.646)*(1.-smoothstep(.08,1.24,zxTop));
    shade+=.047*zxScore(zxTop,1.434);
    reflectedLight.indirectDiffuse+=vec3(1.071,.987,1.096)*shade*diffuseColor.rgb*level;
    float topPlate=(1.-smoothstep(.125,.18,zxTop))*clamp(-zxN2.y,0.,1.);
    reflectedLight.indirectDiffuse*=1.-(vec3(.233,.387,.392)+smoothstep(8.425,11.34,zxDepth)*.322)*topPlate;
    float wide=zxScore(lateral,.205)*topPlate;
    reflectedLight.indirectDiffuse+=vec3(1.128,.985,.976)*wide*diffuseColor.rgb*.143*level;
   }
   // Photometric splash from the six hooded narrow optics mounted at 0.78 m.
   if(zxDepth<.59&&abs(zxP.x)<6.91){
    float dd=max(.001,zxTop-.552),dz=max(.04,.785-zxDepth);
    float axis=clamp(round(zxP.x/1.856-.5),-3.,2.)+.5;
    float du=max(abs(zxP.x-1.856*axis)-.659,0.);
    float d2=du*du+dd*dd+dz*dz;
    float cone=dot(normalize(vec3(du,dd,dz)),vec3(0.,.938,.347));
    float against=clamp(dot(zxN2,vec3(0.,.516,.857)),0.,1.);
    wallExp=.622*pow(max(.001,cone),4.)*against/(.392+d2*.23);
    wallExp*=1.-smoothstep(5.593,6.802,abs(zxP.x));
    float level=zxLight.x*(1.-.799*zxTrait.z);
    reflectedLight.indirectDiffuse+=vec3(.927,.974,1.156)*wallExp*level*diffuseColor.rgb;
    if(zxMaterial==3||zxMaterial==1){
     float shine=zxScore(zxP.y-(2.977+.284*zxView.y),.834)*.031;
     reflectedLight.directSpecular+=shine*level*vec3(.882,.934,1.13);
    }
   }
   float glow=zxTrait.z*.153*zxScore(zxDepth,2.254)*zxScore(zxP.x,2.741);
   reflectedLight.indirectDiffuse+=vec3(.768,.924,1.07)*glow*diffuseColor.rgb;
   float zg=clamp(zxSide/.642,0.,1.);
   if(zxTop<1.562){
    float tube=zxRoom.w*2./zxGrid.y;
    float ds=max(.0,abs(fract(zxDepth/tube)-.5)*tube-.062);
    float pool=1./(1.+1.146*ds*ds/(.035+max(.0,zxTop-.141)*.44));
    reflectedLight.indirectDiffuse+=zxLED*diffuseColor.rgb*zxLevel*pool*(.219+.49*(1.-zg))*(1.-smoothstep(.19,1.562,zxTop));
   }
   // A small amount of light transmitted by the woven back blinds.
   if(zxBack<.42&&abs(zxP.x)>.401&&zxP.y>1.74&&zxP.y<zxAnchor.w-.249){
    float daylight=(1.-zxNight)*.251;
    reflectedLight.indirectDiffuse+=vec3(.838,.953,1.1)*daylight*diffuseColor.rgb;
   }
   // Deepen the shadow under desk overhangs and where the steel rails are
   // fastened against the wood. The divider spacing follows the stepped rows.
   if(zxDepth>2.391&&zxDepth<13.75&&zxP.y<2.466){
    float row=clamp(floor((zxDepth-2.391)/1.115),0.,9.);
    float height=zxP.y-.165*row;
    float arc=.531*(.45-1.78*pow(abs(zxP.x)/16.667,2.));
    float sx=abs(zxP.x),centre=sx<2.94?.0:5.99,side=sx<2.94?2.81:2.34;
    float curve=.241-.282*(sx*sx/69.447)-.041*min(1.,(sx-centre)*(sx-centre)/(side*side));
    arc=mix(arc,curve,.94);
    float front=zxDepth-2.391-row*1.115-arc-.321;
    if(amph){
     float along=zxDepth+.030296*sx*sx-.308+.335/(1.+exp((3.498-sx)*2.473));
     float seat=clamp(floor((along-8.321+.322)/1.076+3.),0.,7.);
     if(along<7.999)seat=along<5.135?0.:(along<6.455?1.:2.);
     height=zxP.y-.161*seat;
     front=along-(seat<3.?(seat<1.?4.436:seat<2.?5.457:6.777):8.321+(seat-3.)*1.076);
    }
    float m=1.-smoothstep(.179,.631,abs(front));
    float occl=m*(1.-smoothstep(.092,.648,height));
    reflectedLight.indirectDiffuse*=1.-.267*occl;
   }
 }
 if(zxRefl.y>.029&&zxTop>.218&&roughnessFactor<.672&&zxDepth>-.125){
   float tr=(zxTop-.179)/zxRefl.y;
   vec2 hit=zxP.xz+tr*zxRefl.xz;
   vec2 pitch=2.*zxRoom.zw/zxGrid.xy;
   vec2 centre=(clamp(floor((hit+zxRoom.zw)/pitch),vec2(0.),zxGrid.xy-1.)+.5)*pitch-zxRoom.zw;
   vec2 delta=hit-centre;
   float alpha=roughnessFactor*roughnessFactor;
   float blur=.023+alpha*(.472*tr+.058);
   vec2 sigma=blur*(1.+abs(zxRefl.xz)*(.892/max(.26,zxRefl.y)-.652));
   float flux=zxBand(delta.x,zxGrid.z*.5,sigma.x)*zxBand(delta.y,zxGrid.w*.5,sigma.y);
   float fresnel=mix(zxReflect,.398,metalnessFactor);
   reflectedLight.directSpecular+=zxLED*(7.77*flux*fresnel*zxLevel);
 }
 #ifdef SJ_SAMPLES
 ${lampReturn}
 #endif
 if(zxMaterial==7){
  // Return of the long ceiling strip in the corridor on the door enamel.
  vec3 ray=zxRefl;
  float across=max(.043,-ray.z);
  float distance=1.931/across,dy=zxTop-.294-distance*ray.y;
  float spill=zxScore(dy,.184+distance*.027);
  reflectedLight.directSpecular+=vec3(1.06,1.025,.935)*zxReflect*(.117+.839*spill);
 }
`;


const finishByName=new Map([
 ['enamel',1],['veneer',2],['chalkboard',3],['eduCarpet',4],['equipment',5],['lectureMesh',5],['智华 · 银灰针织',9],
 ['satin',6],['alloy',6],['steel',6],['aluminium',6],['eduFrame',6],['通廊烤漆',7],
 ['教学楼 · 烤漆钢板',7],['white',8],['tint',8],['darkMetal',6],['punched',6]
]);
function fitMaterial(src,room,slot,isBox,setting){
 const m=src.clone(),key=src.customProgramCacheKey();
 const c=room.circuit;
 const measured=setting.y>1.5;
 const prep=(isBox?'#define ZX_BOX 1\n':'')+(measured?'#define SJ_SAMPLES 1\n':'');
 m.onBeforeCompile=function(shader,r){
  src.onBeforeCompile.call(this,shader,r);
  Object.assign(shader.uniforms,{zxAnchor:{value:c.origin},zxRoom:{value:c.room},zxLight:{value:c.level},zxGrid:{value:c.grid},
    zxNight:U.night,zxTrait:{value:setting},zxPattern:{value:finishMask()}});
  shader.vertexShader=prep+vertexPrelude+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+vertexBead);
  shader.fragmentShader=prep+fragmentHead+shader.fragmentShader
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+face)
   .replace('vec3 totalDiffuse =',optics+'\n vec3 totalDiffuse =');
 };
 m.customProgramCacheKey=()=>key+'-sj-edge-v2-'+(+isBox)+'-'+(+measured);
 return m
}
export function schoolOptics(id){
 const moving=[];
 for(const q of D.classes){
  if(q.school!==id||!q.circuit)continue;
  if(q.stageRise&&q.tutorial)q.tutorial.presenter[1]+=q.stageRise;
  const local=new Map(),maple=q.interior==='maple';
  for(const g of [q.shell,q.furnishing,q.detail,q.door])g.traverse(o=>{
   if(!o.isMesh)return;
   const m=o.material,slot=finishByName.get(m.name);
   if(!slot||!m.isMeshStandardMaterial||m.transparent)return;
   const isBox=o.isInstancedMesh&&o.geometry.type==='BoxGeometry';
   const key=m.id*2+(+!!isBox);
   if(!local.has(key)){
    const setting=new T.Vector3(slot,maple&&q.code==='106'?2:+maple,0);
    if(maple)moving.push([setting,q]);
    local.set(key,fitMaterial(m,q,slot,!!isBox,setting))
   }
   o.material=local.get(key)
  })
 }
 if(moving.length)D.updates.push(()=>{for(let [m,room] of moving)m.z=room.openAmount});
}

