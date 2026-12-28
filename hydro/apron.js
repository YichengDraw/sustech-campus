// Metric reconstruction from the pool lip and fence in Sparktour's
// 2019-07-23 overhead view. No image textures from the photograph.
import {T,D,PI,TAU,standard,signal as U,addBox,addSeat,col} from '../src/base.js';
import {line} from '../src/architecture.js';
import {timber} from './timber.js';
import {poolStairs} from './substeel.js';
import {planar} from '../src/lacquer.js';
import {laneCoords,rope,floats} from './racing.js';

const edging=laneCoords+`
varying vec3 copingP;
uniform float deckRain,deckPlane,deckDusk,deckDiameter;
uniform mat4 deckVP;
uniform sampler2D deckLake;
uniform sampler2D apronGrain;
float grainAt(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float deckFBM(vec2 p){
 vec2 f=fract(p);f=f*f*(3.-2.*f);
 vec2 i=floor(p);
 return mix(mix(grainAt(i),grainAt(i+vec2(1.,0.)),f.x),mix(grainAt(i+vec2(0.,1.)),grainAt(i+vec2(1.)),f.x),f.y);
}
void tileFinish(vec2 p,out vec3 colour,out float wet,out float seam,out float shadow){
 vec2 m=abs(p)-halfBasin;
 float d=max(m.x,m.y);
 float px=max(.00021,length(fwidth(p)));
 vec2 uv=(p+vec2(.041,.073))/.305;
 vec2 joint=abs(fract(uv+.5)-.5)*.305;
 float gmin=min(joint.x,joint.y);
 float fine=1.-smoothstep(.029,.26,px);
 seam=(1.-smoothstep(.001,.003+px*.64,gmin))*fine;
 float grit=grainAt(floor(p*379.))-.5;
 vec2 cell=floor(uv);
 float pigment=(grainAt(cell)-.5)*fine;
 float bleed=deckFBM(p*2.943)+.38*deckFBM(p*7.6)+.191*deckFBM(p*25.31)+.154*grit;
 vec3 grain=texture2D(apronGrain,mat2(.419,.138,-.138,.419)*p).rgb;
 float body=clamp(dot(grain,vec3(.41,.5,.09))-.137,-.16,.374);
 float damp=deckFBM(p*.563+1.91)+bleed*.483+.386*body;
 float runoff=1.-smoothstep(.098,1.43,d);
 float fills=smoothstep(.814,1.315,damp+.217*runoff);
 float sheen=(.3+.692*exp(-.427*d))*smoothstep(.749,1.184,damp+.049);
 wet=clamp(sheen*.712+fills*.392+deckRain*(.645+.207*fills)+.093*runoff,0.,1.);
 float edge=1.-smoothstep(.587-px*.5,.614+px*.5,d);
 float frame=smoothstep(.55-px*.5,.66+px*.5,d)*(1.-smoothstep(1.791-px*.5,1.803+px*.5,d));
 colour=mix(vec3(.49,.462,.424),vec3(.215,.157,.168),frame);
 colour=mix(colour,vec3(.713,.705,.632),edge);
 colour*=1.+pigment*.183+.073*(bleed-.63)+.594*body+.16*grit*(1.-smoothstep(.002,.011,px));
 colour*=1.-seam*.566;
 // Along the outside of the drain, retained water follows grout and feet.
 float scale=1.-smoothstep(.013+px*.41,.076+px*.61,d);
 colour=mix(colour,vec3(.078,.196,.267),scale);
 colour*=1.-.334*wet;
 float dirt=.103*smoothstep(.656,.815,bleed);
 shadow=(1.-dirt)*(1.-.18*exp(-12.*max(.0,d-.079)));
}
vec3 deckBounce(vec3 colour,float wet,float seam){
 if(abs(deckPlane-copingP.y)>.012||wet<.013)return colour;
 vec3 eye=normalize(cameraPosition-copingP);
 if(eye.y<=.002)return colour;
 vec4 h=deckVP*vec4(copingP,1.);
 if(h.w<.005)return colour;
 vec2 uv=.5+.5*h.xy/h.w;
 float edge=smoothstep(.002,.046,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
 if(edge<=0.)return colour;
 vec2 p=poolSpace(copingP.xz);
 float px=length(fwidth(p));
 vec2 pores=vec2(deckFBM(p*6.73),deckFBM(p.yx*7.16+21.62))-.5;
 vec2 grain=vec2(deckFBM(p*31.883),deckFBM(p.yx*33.311-7.26))-.5;
 vec2 cell=floor((p+vec2(.041,.073))/.305);
 vec2 pitch=vec2(grainAt(cell),grainAt(cell+30.))-.5;
 float fine=1.-smoothstep(.011,.088,px);
 // Local puddles attenuate the porous surface without bridging every
 // grout joint. The long highlight axis lives in the plane of incidence.
 float fill=smoothstep(.47,.961,wet-.17*seam);
 vec2 angle=.0028*pitch+.0057*pores+fine*grain*(.0086-.0062*fill);
 uv+=angle*vec2(.27+.66*eye.y,1.)*(1.-smoothstep(.038,.196,px));
 float blur=.00136+.0117*(1.-fill)+.0025*seam;
 vec2 major=vec2(.043,.999)*blur;
 float level=clamp(log2(max(1.,(.315+eye.y)*blur*.94*deckDiameter)),.0,5.);
 vec3 mirror=textureLod(deckLake,uv,level).rgb*.354;
 mirror+=(textureLod(deckLake,uv+major,level+.12).rgb+textureLod(deckLake,uv-major,level+.12).rgb)*.242;
 mirror+=(textureLod(deckLake,uv+major*2.,level+.57).rgb+textureLod(deckLake,uv-major*2.,level+.57).rgb)*.081;
 float power=dot(mirror,vec3(.2126,.7152,.0722));
 mirror/=1.+.154*max(.0,power-2.311);
 float F=.021+.974*pow(1.-clamp(eye.y,.0,1.),4.7);
 float view=smoothstep(.006,.103,cameraPosition.y-copingP.y)*(1.-smoothstep(3.29,4.25,cameraPosition.y-copingP.y));
 vec2 at=poolSpace(cameraPosition.xz);
 vec2 toRim=abs(at)-halfBasin;
 vec2 planeEdge=min(at+vec2(31.62,17.33),vec2(36.62,21.38)-at);
 view*=smoothstep(-4.27,-1.65,max(toRim.x,toRim.y))*smoothstep(.0,1.143,min(planeEdge.x,planeEdge.y));
 return mix(colour,mirror,F*edge*wet*(.57+.391*fill)*(1.-.63*seam)*view);
}
`;
function makeCoping(f,level){
 // Clip at the actual tile plane. The pool mirror, 243mm below this
 // one, sees the underside of the slab when looking along the gallery.
 const y=f.y+level,prior=D.polishedFloor;
 const active={p:{y}},c=Math.cos(f.a),s=Math.sin(f.a);
 D.polishedFloor=(p,q)=>{
   if(q>=2&&(q>=3||D.filmTake||U.wet.value>.13)&&p.y>y+.006&&p.y<y+4.25){
    const x=p.x-f.x,z=p.z-f.z,u=x*c-z*s,v=x*s+z*c;
    const reach=Math.max(Math.abs(u)-f.L*.5,Math.abs(v)-f.W*.5);
    if(reach> -4.27&&u> -31.62&&u<36.62&&v> -17.33&&v<21.38)return active;
   }
   return prior?.(p,q);
 };
 const u={deckLake:planar.tex,deckVP:planar.view,deckPlane:planar.plane,deckDiameter:planar.diam,deckRain:U.wet,deckDusk:U.night,apronGrain:{value:D.tex.concrete}};
 const mat=standard('poolApron',0xffffff,.626,.036,{side:T.DoubleSide,vertexColors:true});
 mat.onBeforeCompile=s=>{
  Object.assign(s.uniforms,u);
  s.vertexShader='varying vec3 copingP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n copingP=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader=edging+s.fragmentShader.replace('#include <color_fragment>','vec3 dry; float wetEdge,joint,mask;tileFinish(poolSpace(copingP.xz),dry,wetEdge,joint,mask);diffuseColor.rgb*=dry*mask;')
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=mix(.783,.174,wetEdge*(1.-.64*joint));')
   .replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*poolFlood(poolSpace(copingP.xz),-.243,deckDusk);outgoingLight=deckBounce(outgoingLight,wetEdge,joint);\n#include <opaque_fragment>');
 };
 mat.customProgramCacheKey=()=> 'pool-apron-2';
}


function drain(){
 const mat=standard('poolDrainGrate',0xe9e5db,.374,.02);
 mat.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 gratePosition;\n'+s.vertexShader.replace('#include <project_vertex>',`
    vec4 gratePoint=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     gratePoint=instanceMatrix*gratePoint;
    #endif
    gratePosition=(modelMatrix*gratePoint).xyz;
    #include <project_vertex>`);
  s.fragmentShader='varying vec3 gratePosition;\n'+laneCoords+s.fragmentShader.replace('#include <color_fragment>',`
    vec2 localP=poolSpace(gratePosition.xz);
    bool across=abs(localP.y)-halfBasin.y<abs(localP.x)-halfBasin.x;
    float u=across?localP.y:localP.x;
    float v=across?abs(localP.x)-halfBasin.x:abs(localP.y)-halfBasin.y;
    float cap=1.-smoothstep(.073,.096,abs(v-.278));
    float pitch=.0231;
    float px=max(.00004,fwidth(u));
    float d=abs(fract(u/pitch+.5)-.5)*pitch;
    float flutes=1.-smoothstep(.00297-px*.48,.00297+px*.48,d);
    float dark=mix(flutes,.276,smoothstep(.003,.024,px));
    float insert=mix(1.,.646,smoothstep(.469,.493,abs(fract(u/.487)-.5)));
    diffuseColor.rgb*=mix(.86,1.-.884*dark,cap)*insert;
   `);
 };
 mat.customProgramCacheKey=()=> 'lap-slots';
 return mat;
}

function parasol({b,trim},f,u,v,level){
 const {l,a}=f,J=(x,y,z)=>l(u+x,v+z,level+y);
 b.disk('white',...J(0,.071,0),.312,.134,a,0xe5d8c4,18,false,.67);
 b.disk('aluminium',...J(0,1.334,0),.021,2.641,a);
 addBox(...J(0,1.257,0),.103,2.514,.103,a);
 for(let y of [1.64,2.07,2.31])trim.disk('steel',...J(0,y,0),.037,.035,a);
 const fabric=standard('swimCanopy',0xffffff,.782,.012,{side:T.DoubleSide,vertexColors:true});
 const g=new T.BufferGeometry(),pos=[],colours=[];
 const tri=(A,B,C,c)=>{pos.push(...A,...B,...C);const shade=col(c);for(let i=0;i<3;i++)colours.push(shade.r,shade.g,shade.b)};
 const n=10;
 function point(i,d,fall=0){
  const phase=TAU*i/n,dist=1.158*d;
  return J(Math.cos(phase)*dist,2.649-.227*d-.248*d*d-fall,Math.sin(phase)*dist);
 }
 for(let j=0;j<n;j++){
  const colour=j%2?0x214b8a:0x2457a6;
  for(let r=0;r<4;r++){
   const d=r/4,h=d+.25;
   for(let t=0;t<2;t++){
    const tr=(idx,d)=>point(j+.5*idx,d,idx===1?.061*d:0);
    let A=tr(t,d),B=tr(t,h),C=tr(t+1,h),D=tr(t+1,d);
    tri(A,C,B,colour);if(r)tri(A,D,C,colour);
    if(r===3){
     const B1=point(j+.5*t,1,t===1?.164:.102),C1=point(j+.5*(t+1),1,!t?.164:.102);
     tri(B,C,B1,colour);tri(C,C1,B1,colour)
    }
   }
   trim.rod('aluminium',point(j,d,.012),point(j,h,.012),.007,0xe3e5cc,5,1,false)
  }
  trim.rod('steel',J(0,2.025,0),point(j,.546,.027),.009,0xaaa69b,5,1,false)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(colours,3));
 g.computeVertexNormals();const shade=new T.Mesh(g,fabric);shade.name='游泳池 · 遮阳伞';shade.receiveShadow=true;shade.castShadow=true;b.group.add(shade)
}
function bleachers({b,trim},f,u,v,level,w,rot){
 const angle=f.a+rot,C=Math.cos(rot),S=Math.sin(rot),J=(x,z,y)=>f.l(u+C*x+S*z,v+C*z-S*x,level+y);
 const n=Math.floor(w/.673);
 for(let i=0;i<3;i++){
  let z=(i-1)*.891,h=.439+.202*i;
  b.box('steel',...J(0,z,h-.056),w,.093,.542,angle,0x7a8a85);
  for(let j of [-1,0,1])b.box('white',...J(0,z+j*.155,h),w-.071,.045,.143,angle,0x196061,false,false);
  addBox(...J(0,z,h/2),w,h+.023,.481,angle);
  for(let t=0;t<n;t++)addSeat(...J(((t+.5)/n-.5)*w,z,h+.023),-angle,'泳池看台');
  for(let x=-w*.5+.09;x<=w*.5;x+=w/4-.046){
   trim.box('aluminium',...J(x,z,h*.48),.056,h*.913,.407,angle);
   trim.box('steel',...J(x,z,.021),.091,.033,.553,angle)
  }
 }
}
function flood({b,trim},f,u,v,level,material){
 const J=(x,z,y)=>f.l(u+x,v+z,level+y);
 const {a}=f,h=8.137;
 b.disk('white',...J(0,0,h/2),.084,h,a,0xe6e0d1,12,true,.577);
 b.disk('steel',...J(0,0,.048),.171,.09,a);
 trim.box('white',...J(0,0,.092),.301,.04,.299,a,0x9f9f9d);
 for(let x of [-.118,.118])for(let z of [-.118,.118])trim.disk('steel',...J(x,z,.13),.018,.041,a,0x9a9e9b,6,false);
 addBox(...J(0,0,1.7),.164,3.4,.164,a);
 b.box('white',...J(0,0,h-.04),1.575,.061,.075,a,0xb2bbb4);
 for(let x of [-.56,0,.56]){
  const rot=[-.663,a,0];
  b.box('white',...J(x,.012,h+.211),.512,.366,.113,rot,0x6d7779);
  b.box(material,...J(x,-.044,h+.168),.453,.306,.02,rot,0xffffff,false,false);
  for(let q of [-.233,.233])trim.box('white',...J(x+q,.024,h+.057),.019,.243,.049,a,0xbfbfb3,false,false);
  for(let q=-3;q<=3;q++)trim.box('darkMetal',...J(x+q*.051,.081,h+.247),.018,.296,.05,rot,0xc2c4bd,false,false)
 }
}


export function poolDeck(k,f,level){
 const {b,trim}=k,L=f.L*.5,R=f.W*.5,J=f.l,A=f.a,P=(u,v)=>f.P(u,v);
 makeCoping(f,level);
 // The deck drains toward a narrow grate. The photo shows a broad
 // rounded apron on the tree side, and a straight return at the arcade.
 const ring=[[-30.26,-15.733],[29.244,-15.733],[36.724,-10.984],[36.538,2.773],[36.289,6.738]];
 const arc=(u,v,r,from,to,n)=>{for(let i=1;i<=n;i++){
   const q=from+(to-from)*i/n;ring.push([u+Math.cos(q)*r,v+Math.sin(q)*r])
 }};
 arc(26.815,6.059,9.497,.072,1.465,12);
 ring.push([-16.32,20.698],[-19.23,20.692]);
 arc(-19.23,9.662,11.03,PI*.5,PI,14);
 const inner=[[-L,-R],[L,-R],[L,R],[-L,R]];
 const w=f.y+level-k.ground;
 k.floor([ring.map(q=>P(...q)),inner.map(q=>P(...q))],w,'poolApron',{depth:.084,finish:0xffffff,rim:0x999285});
 timber(k,P,ring,w);
 // Half-height panel joints, fine rails and the upright spacing are visible
 // beyond both straights at water level. The public arcade stays open.
 for(let i=2;i<ring.length;i++){
  let m=line(P(...ring[i]),P(...ring[(i+1)%ring.length]));
  let n=Math.max(1,Math.round(m.L/1.85));
  const pt=(d,y)=>k.pos(m.at(d),w+y);
  b.rod('aluminium',pt(0,1.174),pt(m.L,1.174),.023,0xced3ca,8,1,false);
  for(let h of [.069,.608,1.059])trim.rod('aluminium',pt(0,h),pt(m.L,h),.012,0x9da4a7,6,1,false);
  for(let t=0;t<n;t++){
   const d=m.L*t/n;
   b.disk('aluminium',...pt(d,.593),.022,1.186,m.a,0xaab6b6,6,false);
   trim.box('steel',...pt(d,.016),.102,.031,.091,m.a,0xb1b5b2,false,false);
   let count=Math.ceil(m.L/n/.133);
   for(let j=1;j<count;j++)trim.rod('steel',pt(d+m.L*j/(n*count),.078),pt(d+m.L*j/(n*count),1.057),.0065,0xa1abab,4,1,false)
  }
  addBox(...pt(m.L*.5,.604),m.L,1.208,.048,m.a)
 }
 const fixtureMat=standard('poolFlood',0xe6edeb,.344,.03,{emissive:0xfff0cd});
 D.updates.push(()=>{fixtureMat.emissiveIntensity=.013+4.65*U.night.value});
 for(let i=0;i<8;i++)flood(k,f,-20.043+i*5.664,15.356,level,fixtureMat);
 parasol(k,f,-12.07,14.264,level);
 parasol(k,f,28.16,.191,level);
 bleachers(k,f,5.801,16.803,level,5.99,0);
 bleachers(k,f,34.191,3.23,level,5.86,PI*.5);
 for(const s of [-1,1]){
  for(let i=0;i<floats;i++){
   let z=rope(i),u=s*(L+.041);
   trim.rod('steel',J(u,z,.155),J(u-s*.116,z,.155),.052,0xcad0d1,10,1,false);
   trim.rod('aluminium',J(u-.1*s,z,.155),J(u-.13*s,z,.032),.009,0xe7ebec,7,1,false)
  }
 }
 return drain();
}


// A continuous bent handrail avoids the faceted elbows and discontinuous
// highlights that closely spaced cylinder instances made at eye level.
export function steelLadders(k,f,level){
 const {trim}=k,{l,a}=f,R=f.W*.5;
 const rail=standard('ladderSteel',0xc5c7c9,.184,.894,{envMapIntensity:.861});
 const profile=[[.482,level-.024,1,0]];
 for(let j=0;j<=28;j++){
   let th=j*PI/28,c=Math.cos(th),s=Math.sin(th);
   let v=.268*c,h=.408*s,m=1/Math.hypot(v,h);
   profile.push([.074+.408*c,1.041+.268*s,v*m,h*m])
 }
 profile.push([-.334,-1.077,-1,0]);
 let g=new T.BufferGeometry(),p=[],n=[],uv=[],idx=[];
 const sectors=16;
 for(let k=0;k<profile.length;k++){
  let [z,y,dz,dy]=profile[k];
  for(let j=0;j<sectors;j++){
    let t=j*TAU/sectors,x=Math.cos(t),s=Math.sin(t);
    p.push(x*.0226,y+.0226*s*dy,z+.0226*s*dz);n.push(x,s*dy,s*dz);
    uv.push(j/sectors,k/(profile.length-1));
    if(k+1===profile.length)continue;
    const m=sectors*k+j,b=sectors*k+(j+1)%sectors;
    idx.push(m,m+sectors,b,b,m+sectors,b+sectors);
  }
 }
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));
 g.setAttribute('normal',new T.Float32BufferAttribute(n,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);
 for(let side of [-1,1])for(let i of poolStairs){
   const C=(u,v,h)=>l(i+u,side*(R+v),h);
   for(let x of [-.307,.307]){
     trim.put(g,rail,...C(x,0,0),1,1,1,a+(side<0?PI:0));
     trim.disk(rail,...C(x,.482,level+.013),.068,.028,a,0xffffff,16,false,.786);
     trim.disk('steel',...C(x,.482,level+.003),.073,.007,a,0xffffff,16,false);
     trim.rod(rail,C(x,-.345,-1.056),C(x,.007,-1.056),.022,0xffffff,12,1,false);
     trim.rod('darkMetal',C(x,-.041,-1.056),C(x,.005,-1.056),.043,0xddddea,12,1,false)
   }
   for(let j=0;j<4;j++){
    let h=-.105-j*.267;
    trim.box(rail,...C(0,-.33,h),.624,.037,.156,a,0xc7d2d7);
    trim.box('darkMetal',...C(0,-.33,h+.021),.556,.013,.114,a,0xa5aab5,false,false);
    for(let t=-2;t<=2;t++)trim.box('tint',...C(0,-.33+t*.022,h+.028),.546,.003,.004,a,0x6a6969,false,false)
   }
 }
}
