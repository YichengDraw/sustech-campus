import {T,D,V,H,PI,TAU,edges,inside,ringarea,col,standard,point,relative,obb,signal as U,rng,landmarkGroup,addBox,lightDot,nearestEdge,spawn,clamp,dst} from './base.js';
import {Batch,Soup,block,sign,paintTexture,billboard,pivotDoor,setObjectRange,CN} from './geom.js';
import {contextRoof,roofPaint} from './contextRoof.js';
import {bench,local} from './streets.js';
// Window bays are measured in elevation coordinates, so mitered corners, courts
// and curved facades keep the appropriate number of floors and mullions.
export const style={
 academic:{id:0,pitch:3.7,color:0xd6d1be,trim:0xe4e2d8},
 residential:{id:1,pitch:3.55,color:0xd6d8d2,trim:0xc1b7a5},
 curtain:{id:2,pitch:3.25,color:0xe0dfd7,trim:0xccbea2},
 labs:{id:3,pitch:3.47,color:0xd19556,trim:0xb98056},
 medicine:{id:4,pitch:3.19,color:0xe1e5df,trim:0xeceee6},
 city:{id:5,pitch:3.45,color:0xb8b7ae,trim:0xe1d7c5},
 clay:{id:6,pitch:2.93,color:0xa95635,trim:0x9f593e},
 screens:{id:7,pitch:2.65,color:0xe6e4da,trim:0xc3c0ad},
 workshop:{id:8,pitch:3.77,color:0xe0ded2,trim:0xdacfb1},
 stone:{id:9,pitch:3.46,color:0xb4ad9e,trim:0xb3ad9a},
 raw:{id:10,pitch:6.7,color:0x908e81,trim:0x878780},
 wall:{id:11,pitch:3.65,color:0xcdc9bd,trim:0xe0ddd2},
 teaching:{id:12,pitch:3.48,color:0xdadad5,trim:0xe1e0d5},
 gallery:{id:13,pitch:2.61,color:0x897661,trim:0xb8a68b},
 bronze:{id:14,pitch:2.97,color:0xa78d69,trim:0x998772},
};
// Procedural shallow rooms viewed through glazing, aluminium frames and sun screens.
// Distinct room depth, blind height, light colour and mullion spacing per panel.
const fw=`
varying vec4 vModule;
varying vec2 vElevation;
varying vec3 vP;
varying vec3 vN;
varying vec3 vTangent;
float fhash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float squareBand(float x,float lo,float hi,float aa){return smoothstep(lo-aa,lo+aa,x)*(1.-smoothstep(hi-aa,hi+aa,x));}
uniform float duskPhase;
uniform float cloudAmount;
uniform sampler2D detailStone;
uniform sampler2D clearMap;
uniform sampler2D amberMap;
uniform vec3 sunAngle;
uniform float redSky;
`;
const shading=`
  vec2 bay=fract(vElevation+vec2(.00001));
  vec2 address=floor(vElevation+.00001);
  float id=vModule.x;
  vec2 aa=max(vec2(.001),min(fwidth(vElevation)*.62,vec2(.168)));
  float fixedSeed=floor(vModule.y*1000.+.5)*.001;
  float rand1=fhash(address+fixedSeed*81.15);
  float rand2=fhash(address+fixedSeed*6.31+2.);
  float rand3=fhash(address*2.51+fixedSeed*61.);
  float floorStep=address.y;
  float tileWidth=vModule.z;
  float low=.174;float high=.858;float margin=.099;
  float strut=.017;float strip=.103;float metalAmount=.118;
  float residential=0.;float fins=0.;float shade=0.;
  if(id<.5){low=.201;high=.905;margin=.081;}
  else if(id<1.5){margin=.12;low=.09;high=.854;residential=1.;strip=.06;}
  else if(id<2.5){low=.018;margin=.018;high=.981;strut=.011;fins=1.;strip=.06;}
  else if(id<3.5){low=.294;high=.772;margin=.15;strut=.018;}
  else if(id<4.5){low=.126;high=.804;margin=.014;strut=.016;strip=.123;fins=.46;}
  else if(id<5.5){residential=1.;margin=.083;high=.942;low=.179;strip=.12;}
  else if(id<6.5){margin=.085;low=.077;high=.893;shade=.5;fins=.85;}
  else if(id<7.5){margin=.11;low=.128;high=.88;fins=.25;}
  else if(id<8.5){margin=.075;low=.288;high=.788;strip=.07;}
  else if(id<9.5){margin=.088;low=.15;high=.827;fins=.22;}
  else if(id<10.5){low=.12;high=.868;margin=.053;strip=.097;}
  else if(id<11.5){margin=.515;strip=.04;}
  else if(id<12.5){low=.15;high=.845;margin=.187;strip=.094;}
  else if(id<13.5){low=.117;high=.925;margin=.019;strip=.066;fins=.9;}
  else{low=.122;high=.92;margin=.048;fins=.92;strip=.054;}
  bool sidecap=tileWidth<.8;
  float openBay=squareBand(bay.x,margin,1.-margin,aa.x)*squareBand(bay.y,low,high,aa.y);
  if(sidecap||abs(id-11.)<.2)openBay=0.;
  vec3 paint=diffuseColor.rgb;
  vec3 texel=texture2D(detailStone,vec2(dot(vP,vTangent),vP.y)*.365).rgb;
  float grain=(texel.g-.282);
  paint*=clamp(.99+grain*.56,.73,1.17);
  float edgeSeam=1.-smoothstep(.002,.007+aa.x,min(bay.x,1.-bay.x));
  float wallGroove=1.-smoothstep(.002,.006+aa.y,min(bay.y,1.-bay.y));
  paint*=1.-.19*max(edgeSeam,wallGroove);
  paint*=.96+.055*rand2;
  float pin=.5-abs(fract(bay.x*3.)-.5);
  float bars=1.-smoothstep(.018,.027+aa.x*2.65,pin);
  float frames=max(bars,squareBand(bay.y,high-.179,high-.16,aa.y));
  float middle=squareBand(bay.x,.492,.508,aa.x);
  if(abs(id-3.)<.25||id<1.5||abs(id-12.)<.25)frames=max(middle,squareBand(bay.y,high-.169,high-.151,aa.y));
  if(abs(id-3.)<.25)frames=max(frames,squareBand(bay.x,.656,.674,aa.x));
  float rib=squareBand(bay.y,.012,strip,aa.y);
  float band=squareBand(bay.y,.771,.97,aa.y);
  vec3 outward=normalize(vN),E=normalize(cameraPosition-vP);
  vec3 ray=vec3(-dot(E,vTangent),-E.y,max(.07,dot(E,outward)));
  vec2 ij=(bay-vec2(margin,low))/max(vec2(.16),vec2(1.-margin*2.,high-low));
  vec3 dir=normalize(ray*vec3(.89,.82,1.));
  vec2 safe=dir.xy+vec2(.00001);
  vec2 travel=(step(vec2(0.),safe)-ij)/safe;
  float depth=min(min(travel.x,travel.y),.82/max(.01,dir.z));
  vec3 at=vec3(ij+dir.xy*depth,depth*dir.z);
  float wallLit=.03+.092*rand1+.023*rand3;
  float ceiling=smoothstep(.956,.993,at.y);
  float insideWall=step(.812,at.z);
  float roomShade=1.-smoothstep(.0,.088,min(abs(at.x-.026),abs(at.x-.965)));
  vec3 furnishings=vec3(.83,.82,.72)*(.44+.57*at.y);
  furnishings*=1.+.48*ceiling+.36*insideWall-.31*roomShade;
  float objects=step(at.y,.38+.15*rand3)*step(.055,at.y)*step(.19,fract(at.x*3.+rand2));
  furnishings*=1.-.39*objects;
  float blinds=squareBand(ij.y,.83-rand2*.73,1.,aa.y)*step(.49,rand1);
  float blindLine=.84+.13*cos(ij.y*152.)*(1.-smoothstep(.004,.036,aa.y));
  vec3 insideCol=furnishings*wallLit;
  insideCol=mix(insideCol,vec3(.165,.166,.157)*blindLine,blinds);
  vec3 rayR=reflect(-E,outward);
  vec2 skyUV=vec2((atan(rayR.z,rayR.x)-atan(sunAngle.z,sunAngle.x))*.15915494+.59961,.51+asin(clamp(rayR.y,-1.,1.))*.318309886);
  vec3 skyCol=mix(texture2D(clearMap,skyUV).rgb*vec3(1.,1.23,1.38),texture2D(amberMap,skyUV).rgb*vec3(.58,.43,.35),redSky);
  float fr=pow(1.-max(.0,dot(E,outward)),3.);
  float reflectedBuildings=step(rayR.y,.015+.21*fhash(floor(vec2(atan(rayR.x,rayR.z)*12.,1.))));
  float skyBand=smoothstep(-.018,.07,rayR.y);
  vec3 glass=vec3(.013,.042,.063)*(.51+.42*rand1);
  glass+=insideCol*vec3(.4,.62,.68);
  glass+=min(skyCol,vec3(1.31))*(.064+.148*fr)*mix(.38,1.,skyBand)*(1.-.58*reflectedBuildings);
  float upper=1.-smoothstep(0.,.13,high-bay.y);
  glass*=1.-.32*upper;
  if(fins>.5)glass*=.82+.15*(1.-band);
  if(id>10.-.3&&id<10.+.3)glass=vec3(.042,.048,.052)*(.48+.43*rand1);
  float railing=residential*max(squareBand(bay.y,.297,.319,aa.y),squareBand(bay.y,.061,.3,aa.y)*(1.-smoothstep(.022,.076+aa.x*9.,abs(fract(bay.x*14.)-.5))));
  if(id>4.6&&id<5.5)railing*=.37;
  float midbar=1.-smoothstep(.017,.031+aa.x,abs(bay.x-.5));
  float fin=0.;
  if(fins>.2)fin=fins*max(edgeSeam,midbar*.74);
  if(abs(id-13.)<.25)fin=max(fin,.67*(1.-smoothstep(.018,.12+aa.x*5.,abs(fract(bay.x*5.)-.51))));
  if(id>6.5&&id<7.5){
    float slot=mod(floor(vElevation.y*4.),2.)*.5;
    openBay=1.-squareBand(fract(vElevation.x*2.+slot),.04,.96,min(.15,aa.x*2.))*squareBand(fract(vElevation.y*4.),.08,.62,min(.15,aa.y*4.));
    frames*=.41;
  }
  vec3 metal=mix(vec3(.043,.053,.055),vec3(.28,.31,.31),.27*rand2);
  vec3 outWall=mix(paint,glass,openBay);
  outWall=mix(outWall,metal,frames*openBay*.88);
  outWall=mix(outWall,vec3(.067,.075,.082),railing*.96);
  outWall=mix(outWall,paint*.955,fin);
  outWall=mix(outWall,mix(paint*.88,vec3(.046,.064,.082),fins*.69),rib);
  float shadowBand=1.-smoothstep(.0,.113,1.-bay.y);
  outWall*=1.-.28*shadowBand;
  outWall*=mix(.55,1.,smoothstep(0.,.44,vElevation.y));
  if(id>3.5&&id<4.5)outWall=mix(outWall,vec3(.65,.193,.046),step(.897,rand1)*step(bay.x,.18)*openBay);
  if(id>2.5&&id<3.5)outWall=mix(outWall,paint*1.16,step(vElevation.y,2.)*(1.-openBay)*.75);
  diffuseColor.rgb=outWall;
  float clearGlass=openBay*(1.-min(1.,frames+rib+railing+fin));
  // The bays of one occupied room share a switch. Stair and circulation
  // strips are on separate circuits. Mask the floor slab at grazing angles.
  float circuit=fhash(floor(vec2((address.x+fixedSeed)*.432,address.y))+fixedSeed*49.);
  float shift=fhash(vec2(floor(address.y),fixedSeed*31.));
  float occupancy=.57+.155*shift+.056*residential+.049*step(2.5,id);
  float lit=smoothstep(occupancy-.014,occupancy+.014,.73*circuit+.27*rand1)*(1.-.51*blinds);
  float slope=abs(E.y)/max(.18,abs(dot(E,outward)));
  float slabBlocked=smoothstep(.04,.38,ij.y-.2*slope);
  float faceTransmission=(.235+.765*slabBlocked)*(.92-.52*fr);
  lit*=faceTransmission*(.225+.308*rand2+.225*ceiling);
  // Blend adjacent bays only when a whole bay fits inside a pixel.
  float floorMean=.11*.35*(.5+shift)*faceTransmission;
  lit=mix(lit,floorMean,smoothstep(.65,1.58,max(fwidth(vElevation.x),fwidth(vElevation.y))));
  vec3 lightColor=mix(vec3(1.257,.72,.32),vec3(.69,.89,1.09),smoothstep(.15,.87,.78*shift+.22*rand3));
  if(abs(id-10.)<.2)lit=0.;
  totalEmissiveRadiance+=clearGlass*(
   (.007+skyBand*.017)*vec3(.59,.82,.99)*(1.-duskPhase)+
   lit*lightColor*furnishings*(duskPhase+.10*redSky)*.684);
`;
function facadeMaterial(scene,weather){
 let m=standard('校园表皮',0xffffff,.85,.055,{vertexColors:true,side:T.DoubleSide});
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{duskPhase:U.night,detailStone:{value:D.tex.plaster},clearMap:{value:weather.sunTex},amberMap:{value:weather.evening},redSky:U.sky,cloudAmount:U.cloud,sunAngle:U.sun});
  s.vertexShader='attribute vec4 moduleInfo;varying vec4 vModule;varying vec2 vElevation;varying vec3 vP;varying vec3 vN;varying vec3 vTangent;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vP=position;vN=normal;vTangent=vec3(normal.z,0.,-normal.x);vModule=moduleInfo;vElevation=uv;');
  s.fragmentShader=fw+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+shading).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.77,.175+.09*rand2,clearGlass);').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=mix(.038,.32,clearGlass);')
 };
 m.customProgramCacheKey=()=> 'campusFacades';return m
}
export function kindOf(d){
 let n=d.name,k=d.k;
 if(d.zone!=='campus'){
  if(/公寓|住宅|城|苑|宿舍|\d栋|小区|[ABCDEF]栋/.test(n)||/apartments|residential|dormitory/.test(d.type))return 'city';
  return d.h>28?'curtain':d.h<11?'workshop':'academic'
 }
 if(k.startsWith('med-')&&!k.includes('dorm'))return 'medicine';
 if(/宿舍|慧园|荔园|创园|欣园|湖畔|书院楼|住宅|公寓|专家|教师|Faculty Club/.test(n))return 'residential';
 if(/附属医院/.test(n))return 'raw';
 if(/工学院/.test(n))return 'labs';
 if(/学院|教学楼|教学|理学院/.test(n))return 'curtain';
 if(/行政楼|琳恩/.test(n))return 'screens';
 if(/一丹|南科大中心/.test(n))return 'clay';
 if(/科研楼|检测|台州|生物/.test(n))return 'teaching';
 if(/书院|图书馆/.test(n))return 'gallery';
 if(/体育馆|训练馆|会堂/.test(n))return 'curtain';
 if(d.n<=2)return 'workshop';
 return 'academic'
}
export function orient(ring,hole=false){return (ringarea(ring)>0)!==hole?[...ring].reverse():ring}
export function newFacade(parent,climate){
 const walls=new Soup(),traits=[],roof=new Soup(),decks=new Soup(),paving=new Soup(),decor=new Batch('楼顶与挑檐',new T.Group(),326);
 let rng0=rng(723);
 // u runs along the face, v counts levels. The wall normal points outdoors.
 function plane(p,q,b,h,n,k='academic',color=null,repeat=0,start=0){
  let style0=typeof k==='string'?style[k]:k,l=dst(p,q);if(l<.02||h<=b+.003)return;
  let bays=repeat||Math.max(1,Math.round(l/style0.pitch));let cc=color||style0.color;
  walls.quad([p[0],b,p[1]],[q[0],b,q[1]],[q[0],h,q[1]],[p[0],h,p[1]],cc,bays,n,0,start);
  let seed=Math.round(rng0()*1000)*.001;for(let j=0;j<4;j++)traits.push(style0.id,seed,l/bays,n)
 }
 function roofTop(rings,y,c=0xd4d2c8){roof.slab(rings,y,c,3.44)}
 function finish(){
  const geo=walls.toGeo();geo.setAttribute('moduleInfo',new T.Float32BufferAttribute(traits,4));
  let envelope=new T.Mesh(geo,facadeMaterial(parent,climate));envelope.name='幕墙与窗格';envelope.castShadow=envelope.receiveShadow=true;
  let roofMat=standard('屋面',0xffffff,.84,.045,{vertexColors:true,side:T.DoubleSide,map:D.tex.plaster});roofMat.color.setRGB(1.87,1.93,2.01);
  let cap=roof.toMesh(roofMat);cap.name='楼顶';
  parent.add(envelope,cap,decor.flush());
  if(decks.p.length)parent.add(decks.toMesh(standard('檐板',0xffffff,.81,.025,{side:T.DoubleSide,vertexColors:true})));
  if(paving.p.length){
    let pm=standard('灰色台基',0xffffff,.69,.03,{side:T.DoubleSide,map:D.tex.tiles,vertexColors:true});pm.color.setRGB(2.25,2.37,2.43);
    parent.add(paving.toMesh(pm))
  }
 }
 return {walls,plane,roofTop,roof,decor,decks,paving,traits,finish}
}
function residentialColor(d){
 if(d.zone!=='campus')return d.h>70?0xa5a399:0xb9b9b3;
 if(/创园|荔园|慧园/.test(d.name))return 0xd1c4a2;
 if(/湖畔/.test(d.name))return 0xe0ddcb;
 return 0xdcdad1
}
export function trimRoof(f,d,ring,top,color,custom={}){
 let b=f.decor,r=rng((d.c[0]*1043+d.c[1]*1231)|0);
 // Cap stones, small shadows below the copings, access cores and roof plant.
 let high=custom.parapet??(d.n>2?.46:.25);
 for(let a of edges(ring))if(a.l>1){
  b.box('white',a.x,top+high*.44,a.z,a.l+.064,high,.2,a.a,color,false,false);
  b.box('tint',a.x,top+high,a.z,a.l+.06,.065,.255,a.a,0xb2b4ad,false,false);
 }
 if(d.h<6||custom.skipRoof)return;
 let z=obb(ring),count=0,max=d.zone==='campus'?Math.min(16,Math.ceil(z.w*z.d/395)):2;
 for(let j=0;j<max*4&&count<max;j++){
  let u=z.w*(r()-.5)*.89,v=z.d*(r()-.5)*.81;
  let [x,w]=point(z.x,z.z,z.a,u,v);
  if(!inside(x,w,ring)||d.rings.slice(1).some(g=>inside(x,w,g)))continue;
  if(nearestEdge(x,w,[...ring,ring[0]]).d<3.3)continue;
  let size=count===0?2.65:.93+r()*.58;
  b.box('tint',x,top+.065,w,size*2.4,.16,size*1.63,z.a,0x727973,false,false);
  b.box('white',x,top+.53*size,w,2.12*size,size,1.34*size,z.a,count===0?0xc9c7bd:0xb9b7aa,false,true);
  if(count===0)b.box('white',x,top+1.05*size,w,2.32*size,.23,size*1.46,z.a,0xebebe5,false,true);
  else if(d.zone==='campus'){
   for(let sign of [-1,1]){
    let [X,Z]=point(x,w,z.a,sign*.51*size,0);
    b.disk('darkMetal',X,top+size*1.069,Z,size*.44,.15,0,0x9eafac,9,false);
    b.disk('steel',X,top+size*1.106,Z,size*.31,.13,0,0x939690,9,false)
   }
  }
  count++
 }
}
export function generic(parent,f,d,{farOnly=false,forceKind=null,collision=true}={}){
 let terrain=d.y,kind=forceKind||kindOf(d),s=style[kind],base=d.y+d.base,n=Math.max(1,d.n||3),top=d.y+d.h;
 if(base>top-.1)base=terrain;
 let cap=d.zone==='campus',r=rng((d.c[1]*11+d.c[0]*1321)|0);
 let hue=col(kind==='residential'||kind==='city'?residentialColor(d):s.color).multiplyScalar(.9+.13*r());
 let useTile=cap&&!farOnly;
 let trim=col(s.trim),w=obb(d.rings[0]);
 let roofC=cap?(kind==='residential'?0xd2d2ca:0xcdcec5):roofPaint(d);
 let g=new T.Group(),detail=new Batch('近景立面 / '+(d.name||d.k),g),overhangs=f.decor;
 let isDorm=kind==='residential';
 let elev=top-base,fh=elev/n;
 let allRings=d.rings.map((a,i)=>orient(a,i>0));
 let stripeWidth=d.n>15?.17:.23;
 let portal=0;
 let primary=null;
 for(let i=0;i<allRings.length;i++){
  let r0=allRings[i];
  for(let e of edges(r0)){
   const {x,z,l,a,p,q}=e;
   let bays=Math.max(1,Math.round(l/s.pitch)),bw=l/bays;
   let endWall=isDorm&&l<w.w*.5&&l<22&&e.l>5;
   let blank=l<1.6||endWall&&r()<.38;
   let type=blank?'wall':kind;
   if(i===0&&l>11.28&&(!primary||primary.l<l))primary=e;
   f.plane(p,q,base,top,n,type,hue,bays);
   if(!d.base)f.decks.wall([p,q],terrain-4.75,base,0x848682);
   if(!farOnly&&collision){
    addBox(x,(base+top)/2-(d.base?.0:.31),z,l+.07,elev+(d.base?.0:.62),.262,a,{group:'wall',bid:d.k});
   }
   if(farOnly||!cap||l<2)continue;
   let loc=local(a,x,z,base);
   if(l>3.1&&!blank&&n>1){
    for(let j=1;j<n;j++){
     const proj=isDorm?.42:kind==='curtain'?.27:.146;
     let front=loc(0,proj*.38,j*fh);
     detail.box('white',...front,l+.11,stripeWidth,proj+.09,a,trim,false,true);
     if(isDorm&&l>14)detail.box('darkMetal',...loc(0,proj*.89,j*fh+.78),l,.042,.065,a,0xe2e0df,false,false)
    }
    let step=isDorm?1:kind==='curtain'?1:2;
    for(let j=0;j<=bays;j+=step){
     let u=j*bw-l/2;
     if(isDorm||kind==='curtain'||kind==='gallery'||kind==='medicine'||kind==='labs'||kind==='teaching'){
      let depth=isDorm?.37:kind==='curtain'?.41:.18;
      let c=kind==='gallery'?0xa77550:kind==='medicine'?0xcbcac2:trim;
      detail.box('white',...loc(u,depth*.38,elev/2),isDorm?.15:.102,elev+.042,depth,a,c,false,true)
     }
    }
    if(isDorm&&l>10){
     for(let i=0;i<bays;i++){
      const u=(i+.5)*bw-l/2;
      if(i%3===0&&bw>2.35){
       detail.box('white',...loc(u-1.1,.03,elev/2),.51,elev,.29,a,0xc4bcae);
       for(let j=0;j<Math.min(n,20);j++){
        let y=j*fh+.64;
        detail.box('tint',...loc(u-1.07,.32,y),.676,.53,.395,a,0xc5c7c3,false,false);
        detail.box('darkMetal',...loc(u-1.17,.52,y),.356,.32,.024,a,0xa5a59b,false,false)
       }
      }
      for(let j=1;j<n;j++){
       if(r()<.21){
        detail.box('white',...loc(u-.42,.26,j*fh+1.1),.81,.63,.05,[0,a,.04],r()<.52?0xd4d1bd:0x5a7a85,false,false)
       }
      }
     }
    }
   }
   if(l>5&&d.base<.1&&cap){
    detail.box('tint',...loc(0,.015,.115),l,.21,.14,a,0x74766c,false,false);
    if(l>13.1){let mid=loc(l*.5-.31,.114,elev*.505);detail.disk('steel',mid[0],mid[1],mid[2],.071,elev*.998,a,0xb4b1a2,6,false)}
   }
  }
 }
 f.roofTop(allRings,top,roofC);
 if(!farOnly&&collision){
  let roof=new T.Mesh((()=>{let s=new Soup();s.slab(allRings,top);return s.toGeo()})());D.colliders.push({mesh:roof,group:'roof'})
 }
 if(!cap&&!farOnly)contextRoof(f.decor,d,top);
 if(farOnly||!cap)return;
 trimRoof(f,d,allRings[0],top,hue);
 if(primary&&d.base<.5&&d.name&&!d.k.includes('link')){
  const {x,z,a,l}=primary,loc=local(a,x,z,base);
  const w0=Math.min(6.4,l*.37),wh=clamp(fh*.76,2.3,3.17);
  detail.box('darkMetal',...loc(0,.098,wh*.51),w0+.48,wh*1.02,.24,a,0xa6a7a3,true);
  for(let j=-2;j<=2;j++){
   detail.box('glass',...loc(j*w0/5,.225,wh*.5),w0/5-.06,wh-.148,.086,a,0xf3f6fa,false,false)
  }
  for(let side of [-1,1]){
   detail.disk('aluminium',...loc(side*.156,.32,1.15),.022,.78,0,0xffffff,5,false);
   detail.box('steel',...loc(side*(w0*.5-.132),2,wh*.52),.125,wh*1.04,.125,a,0xeeeaea,true)
  }
  detail.box('white',...loc(0,1.36,wh*1.06),w0+1.3,.179,2.8,a,0xcacbc5,true);
  detail.box('ink',...loc(0,2.77,wh*1.06),w0+1.32,.13,.088,a,0xffffff,false,false);
  let q=loc(0,2.85,wh*1.06+.17);detail.label(sign(d.name.replace('南方科技大学',''),'',{bg:'#34454a',ratio:6,weight:500,pixels:512}),...q,3.15,.525,a);
 }
 detail.flush();
 if(detail.instances){
  g.name=d.name||d.k;landmarkGroup(g,w.x,w.z,Math.min(291,Math.max(134,w.w+108)));parent.add(g)
 }
}

