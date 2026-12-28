// Exterior blue solar-control glazing at the east end of Lakeside No. 1.
// Probe coordinates are [x, above ground, z]. Each cell has a daylight
// exposure and a night exposure, plus depth in alpha and an open-sky mask.
import * as T from 'three';
import {zhirenRain} from './zhirenRain.js';
import {cutMasks,foldedFinish} from './zhirenScreen.js';
import {reflectionField} from '../science/glazing.js';
const probes=[
 [-119.54066,2.37,-214.00091],[-116.62177,2.39,-218.23967],
 [-119.52363,6.09,-213.27272],[-116.03068,6.17,-218.16972],
 [-119.45141,12.367,-213.24978],[-116.03645,12.423,-218.39003],
 [-124.11905,2.34,-215.7376],[-131.86151,2.273,-212.8864],
 [-121.28616,2.401,-235.11998],[-117.63807,2.36,-230.29191],
 [-121.33379,6.855,-235.7482],[-117.05497,8.428,-230.79736],
 [-119.95431,1.874,-217.35186],[-120.13585,6.193,-217.99676],
 [-121.02774,1.736,-231.37739],[-132.00692,1.784,-216.31647]
];
const facade=`
uniform float zhrGround,zhrNight;
const mat2 zhrAxes=mat2(.99637266,.08509697,-.08509697,.99637266);
vec3 zhrPos(vec3 p) {
 vec2 u=zhrAxes*(p.xz-vec2(-175.88,-230.10));
 return vec3(u.x,p.y-zhrGround,u.y);
}
`;
// Warp twelve exterior views towards the normal of each window. A pair
// of linear pieces meet a quadratic transition with matching derivatives.
// This keeps 67% of a tile for the central 112 degrees, including nearby
// foliage, while retaining rear directions for moving leaves. Indoor probe
// tiles (row 3) keep their spherical encoding, shared with the raindrops.
const sectorProjection=`
vec2 zhrSector(vec3 ray,vec2 tile){
 float id=tile.x+4.*tile.y;
 float heading=atan(ray.z,ray.x);
 float tilt=asin(clamp(ray.y,-1.,1.));
 if(id>11.5)return .5+vec2(heading*.1591549431,tilt*.318309886);
 bool side=id==1.||id==3.||id==5.||id==9.||id==11.;
 float mid=side?0.:(id==6.?.76:(id==8.||id==10.?-1.:1.)*1.570796327);
 vec2 n=vec2(fract((heading+.0852-mid)*.1591549431+.5)*2.-1.,tilt*.636619772);
 vec2 a=abs(n),curve=max(vec2(0.),a-.31);
 vec2 s=mix(a*2.17-curve*curve/.21,1.-(1.-a)*.17,step(vec2(.52),a));
 return .5+.5*sign(n)*s;
}
`;
const glassCode=facade+`
uniform sampler2D scProbeImages;
uniform vec3 zhrCentres[16];
uniform ivec2 zhrCuts[15];
uniform float zhrReady;
varying vec3 vZhrPoint,vZhrNormal;
varying vec2 vZhrUV;

float zhrReveal(vec3 pos,vec3 dir,bool side,bool north){
 // A reflected ray approaching the edge of a pane hits the soffit or
 // the back of a real shutter before it can reach the upper sky.
 vec2 r=zhrAxes*dir.xz;
 float normal=side?r.x:r.y*(north?-1.:1.);
 float projected=side?57.8:(north?0.:20.7);
 float start=side?pos.x:(north?-pos.z:pos.z);
 float distanceToScreen=clamp((projected+.505-start)/max(.06,normal),.0,3.);
 float v=mod(pos.y-4.55,3.15)+dir.y*distanceToScreen;
 float edge=smoothstep(2.751,3.11,v)+1.-smoothstep(-.103,.181,v);
 float width=side?8.3:6.1;
 float u=side?((north?8.3:20.7)-pos.z-r.y*distanceToScreen):(pos.x-51.7+r.x*distanceToScreen);
 float index=u/width*(side?12.:9.);
 int pane=int(max(0.,floor(index)));
 int level=int(clamp(floor((pos.y-4.55)/3.15),0.,4.));
 ivec2 cuts=zhrCuts[(side?5:north?10:0)+level];
 int bit=1<<min(12,pane);
 if(index<0.||index>=(side?12.:9.)||(cuts.x&bit)==0)return .871*edge;
 bool tall=(cuts.y&bit)!=0;
 float vent=smoothstep(tall?.862:.977,tall?1.035:1.086,v)*(1.-smoothstep(tall?2.38:1.426,tall?2.541:1.534,v));
 float gap=1.-smoothstep(.405,.496,abs(fract(index)-.5));
 return max(.861*edge,(.844-.299*vent)*gap);
}
vec3 zhrInterior(vec3 pos,vec3 dir,bool upper,bool north,int id,float blur){
 int room=upper?13:(north?14:(id==7?15:12));
 vec3 mid=vec3(54.735,2.187,north?4.149:16.549);
 vec3 halfSize=vec3(2.892,2.117,3.991);
 if(upper){
  mid=vec3(54.75,6.028,16.55);halfSize=vec3(3.05,1.478,4.15);
  pos.y=4.55+mod(pos.y-4.55,3.15);
 }
 if(room==15){mid=vec3(41.476,2.197,16.585);halfSize=vec3(6.213,2.12,3.911);}
 dir.xz=zhrAxes*dir.xz;
 if(upper&&north){pos.z=20.7-pos.z;dir.z=-dir.z;}
 vec3 local=clamp(pos-mid,-halfSize+.026,halfSize-.026);
 vec3 t=(halfSize-sign(dir)*local)/max(abs(dir),vec3(.00001));
 vec3 sight=mid+local+dir*min(t.x,min(t.y,t.z))-zhrPos(zhrCentres[room]);
 sight.xz=transpose(zhrAxes)*sight.xz;
 sight=normalize(sight);
 return shResolve(vec3(0.),sight,sight,zhrNight,vec2(float(room-12),3.),vec2(.25,.125),.653+blur);
}
vec4 zhrGlazing(){
 vec3 pos=zhrPos(vZhrPoint);
 vec3 ray=normalize(vZhrPoint-cameraPosition);
 vec3 nrm=normalize(vZhrNormal);
 vec2 face=zhrAxes*nrm.xz;
 #ifdef ZHR_LEAF
   // The moving plane keeps its side and its entrance probe as the pair
   // approaches 90 degrees. Its normal follows the door's actual rotation.
   bool side=false;
 #else
   bool side=abs(face.x)>.75;
 #endif
 bool north=pos.z<9.5;
 bool upper=pos.y>4.436;
 vec3 expected=side?vec3(zhrAxes[0][0],0.,-zhrAxes[0][1]):vec3(zhrAxes[0][1],0.,zhrAxes[0][0])*(north?-1.:1.);
 #ifndef ZHR_LEAF
   nrm*=dot(nrm,expected)<0.?-1.:1.;
 #endif
 float outside=smoothstep(-.07,.038,-dot(ray,nrm));
 float cosine=abs(dot(nrm,ray));
 float rim=pow(1.-min(1.,cosine),4.);
 float bar=side?-pos.z:pos.x;
 int id=(upper?(pos.y<9.235?2:4):0)+(side?1:0);
 if(north)id=8+(upper?2:0)+(side?1:0);
 if(pos.x<51.56)id=pos.x<48.25?7:6;

 // Small changes to the pane normal on either side of a mullion break up
 // the reflected trees. The variation stays in the glass in a moving shot.
 vec2 dim=upper?vec2(.679,3.15):vec2(.723,4.55);
 vec2 uv=vec2((bar-51.842)/dim.x,(pos.y-(upper?4.55:0.))/dim.y);
 float pane=floor(uv.x+.26);
 float slab=floor(uv.y);
 vec2 bow=vec2(sin(pane*71.3+slab*3.1+cos(uv.y*3.1)),cos(pane*11.4+slab*7.7+uv.x*.14));
 vec3 horizontal=vec3(nrm.z,0.,-nrm.x);
 nrm=normalize(nrm+horizontal*(bow.x*.00331+sin(uv.x*3.14159)*.00126)+vec3(0.,.001305*bow.y,0.));
 vec3 dir=reflect(ray,nrm);
 vec3 shift=vZhrPoint-zhrCentres[id];
 vec3 look=normalize(shift+dir*(side?14.6:22.5));
 vec2 tile=vec2(float(id%4),float(id/4));
 float blur=clamp(log2(.149+length(cameraPosition-vZhrPoint)*.041),.025,2.33);
 vec3 env=shResolve((side?.61:.15)*shift,dir,look,zhrNight,tile,vec2(.25,.125),blur);
 float grey=dot(env,vec3(.265,.654,.081));
 float occ=upper?zhrReveal(pos,dir,side,north):0.;
 float silver=(upper?.355:.48)*(1.-occ*.55);
 env=mix(vec3(grey),env,silver);
 // The second-floor reading rooms are screened by a 52 cm-deep reveal.
 // The shopfront reaches past the frame into the light from the square.
 float y=upper?mod(pos.y-4.55,3.15):pos.y;
 float top=upper?2.934:4.31;
 float reveal=1.-smoothstep(-.06,upper?.71:.43,top-y);
 float lip=1.-smoothstep(-.071,.26,y);
 float falloff=(1.-.57*reveal)*(1.-.34*lip);
 float tint=upper?.107:(side?.361:.289);
 float trans=upper?.987:.956;
 if(id==6){tint=.084;trans=.858;}
 if(id==7){tint=.394;trans=.739;}
 float ng=smoothstep(.058,.937,zhrNight);
 vec3 hue=mix(vec3(.622,.792,.886),vec3(.948,.986,.996),rim*.632);
 vec3 wet=vec3(.0045,.0078,.0114)*(.885-.672*ng);
 // Keep cloud highlights readable in the dark low-e coating. The narrow
 // silver sheen right at grazing incidence and interior lighting survive.
 float polish=(upper?.092:.085)*(1.-ng)*(1.-rim);
 vec3 coated=env/(vec3(1.)+max(vec3(0.),env-.64)*polish);
 vec3 light=coated*hue*(tint+(1.-tint)*rim*.79)+wet;
 float opacity=mix(trans,.381,ng);
 opacity=mix(opacity,.992,rim*.83);
 light*=falloff;
 if(upper)light=mix(light,vec3(.0087,.0068,.0057)*(1.-ng*.611),occ);
 vec3 inner=vec3(.031,.049,.062)*(1.-ng*.66);
 if(outside<.997&&id!=6){
   vec3 incoming=zhrInterior(pos,dir,upper,north,id,blur);
   inner+=min(incoming,vec3(3.5))*mix(.277,.631,ng)*(.76+rim*.411);
 }
 float innerA=mix(.153,.345,ng)+rim*.24;
 vec4 c=mix(vec4(inner,innerA),vec4(light,opacity),outside);
 return mix(vec4(.053,.104,.148,.55),c,zhrReady);
}
`;
export function exteriorPanes(k){
 k.mm.slotOak=new T.MeshStandardMaterial({name:'致仁书院 · 穿孔遮阳板',roughness:.669,metalness:.112});
 k.mm.folded=new T.MeshStandardMaterial({name:'致仁书院 · 折边覆层',roughness:.633,metalness:.134,map:foldedFinish()});
 k.mm.studyGlass=new T.MeshBasicMaterial({
   name:'致仁书院 · 外墙反射玻璃',color:0x9fbac4,transparent:true,opacity:.47,
   side:T.DoubleSide,forceSinglePass:true,depthWrite:false
 });
 k.mm.swingGlass=k.mm.studyGlass.clone();
 k.mm.swingGlass.name='致仁书院 · 入口玻璃';
 k.mm.swingGlass.defines={...k.mm.swingGlass.defines,ZHR_LEAF:1};
}
function localShade(k,m,name,effect){
 const prev=m.onBeforeCompile,key=m.customProgramCacheKey();
 m.onBeforeCompile=function(s,r){
  prev.call(this,s,r);
  if(!s.fragmentShader.includes('varying vec3 vLakePos;'))return;
  s.uniforms.zhrGround={value:k.ground};s.uniforms.zhrNight=k.night;
  s.fragmentShader=facade+s.fragmentShader.replace('#include <opaque_fragment>',effect+'\n#include <opaque_fragment>');
 };
 m.customProgramCacheKey=()=>key+'-zhiren-'+name;
}
// Small cornices, posts, sills and vending recesses are finer than
// the room irradiance grid. Smooth the light falloff near their edges.
const porchAO=`
 float zhAdj=1.;
 vec3 zh=zhrPos(vLakePos);
 if(zh.x>44.8&&zh.x<70.7&&zh.z>3.7&&zh.z<25.6&&zh.y<7.7){
  float zhDeck=smoothstep(57.36,58.14,zh.x)*(1.-smoothstep(64.56,66.,zh.x));
  float zhBridge=zhDeck*(1.-smoothstep(1.53,4.33,abs(zh.z-10.35)));
  float zhHall=(1.-smoothstep(1.26,2.19,abs(zh.x-50.286)))*(1.-smoothstep(20.04,21.39,zh.z))*smoothstep(17.05,18.28,zh.z);
  float zhReturn=smoothstep(49.72,51.665,zh.x)*(1.-smoothstep(57.6,58.16,zh.x));
  float zhEnd=zhReturn*smoothstep(18.591,19.957,zh.z)*(1.-smoothstep(20.943,21.318,zh.z));
  float zhSide=smoothstep(56.41,57.6,zh.x)*(1.-smoothstep(58.09,58.455,zh.x))*smoothstep(9.6,12.61,zh.z)*(1.-smoothstep(20.613,21.165,zh.z));
  float zhArch=1.-smoothstep(4.124,4.599,zh.y);
  float zhSoffit=smoothstep(2.874,3.874,zh.y)*(1.-smoothstep(4.277,4.591,zh.y));
  float zhDay=1.-.245*smoothstep(.11,.92,zhrNight);
  // The beam's face gets light from the square. Its underside and the
  // recessed lobby sit under two overhangs and receive less of the sky.
  float zhLip=smoothstep(3.967,4.121,zh.y)*(1.-smoothstep(4.792,4.959,zh.y))
    *zhDeck*smoothstep(1.642,1.943,abs(zh.z-10.35))*(1.-smoothstep(2.362,2.79,abs(zh.z-10.35)));
  zhAdj*=1.+.453*zhLip*zhDay;
  zhAdj*=1.-zhDay*(.274*zhBridge*zhArch+.348*zhHall*zhArch);
  zhAdj*=1.-zhSoffit*max(max(zhBridge*.632*(1.-zhLip*.78),zhHall*.511),max(zhEnd,zhSide)*.41)*zhDay;
  float zhSill=smoothstep(46.121,47.162,zh.x)*(1.-smoothstep(51.323,51.785,zh.x))
    *smoothstep(20.176,20.603,zh.z)*(1.-smoothstep(21.229,21.854,zh.z));
  zhAdj*=1.-zhDay*zhSill*(.276*exp(-zh.y*2.025)+.173*zhSoffit);
  if(zh.y<.156){
   float zhStep=max(max(0.,abs(zh.x-54.751)-2.869),max(0.,zh.z-20.532));
   float zhEdge=exp(-2.613*zhStep)*smoothstep(11.57,12.72,zh.z);
   float zhPost=length(vec2(abs(zh.z-10.35)-1.86,zh.x-58.62));
   float zhCol=1.-smoothstep(.16,.718,zhPost);
   zhAdj*=1.-.47*zhEdge-.33*zhCol;
  }
  if(zh.y>4.29&&zh.z<20.8&&zh.x>51.65&&zh.x<58.59){
   float zhWindow=1.-smoothstep(.3,2.766,min(20.8-zh.z,58.505-zh.x));
   zhAdj*=1.-.12*zhWindow*(1.-smoothstep(6.2,7.675,zh.y));
  }
  outgoingLight*=max(.153,zhAdj);
 }
`;
export function zhirenLight(k){
 const asset=k.assets['zhiren-reflections.webp'];
 if(!asset||typeof document==='undefined')return {};
 const m=k.mm.studyGlass,state={ready:false};
 const ready={value:0};
 const field=new T.TextureLoader().load(asset,t=>{state.ready=true;ready.value=1;});
 field.name='湖畔1 · 昼夜外景';field.colorSpace=T.NoColorSpace;
 (k.bakedTextures??=[]).push(field);
 const params={
   zhrCentres:{value:probes.map(([x,y,z])=>new T.Vector3(x,k.ground+y,z))},
   zhrCuts:{value:cutMasks},
   zhrGround:{value:k.ground},zhrNight:k.night,zhrReady:ready,scProbeImages:{value:field}
 };
 const code=sectorProjection+reflectionField({T,climate:k.climate,group:k.group,out:state},params,glassCode)
  .replace(/vec2 (uv|coord)=\.5\+vec2\(atan\(d\.z,d\.x\).*?;/g,'vec2 $1=zhrSector(d,tile);');
 state.sector=code.includes('=zhrSector(d,tile)');
 m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,params);
   s.vertexShader='varying vec3 vZhrPoint,vZhrNormal;\nvarying vec2 vZhrUV;\n'+s.vertexShader.replace('#include <project_vertex>',`
     #include <project_vertex>
     vec4 pane=vec4(transformed,1.);
     vec3 paneN=normal;
     #ifdef USE_INSTANCING
      pane=instanceMatrix*pane;
      paneN=mat3(instanceMatrix)*paneN;
     #endif
     vZhrPoint=(modelMatrix*pane).xyz;
     vZhrNormal=normalize(mat3(modelMatrix)*paneN);
     vZhrUV=uv;
   `);
   s.fragmentShader=code+s.fragmentShader.replace('#include <opaque_fragment>',`
     vec4 zhrLite=zhrGlazing();
     outgoingLight=zhrLite.rgb;
     diffuseColor.a=zhrLite.a;
     #include <opaque_fragment>
   `);
 };
 m.customProgramCacheKey=()=>'zhiren-exterior-log-'+Number(state.reflectionField.live);
 k.mm.swingGlass.onBeforeCompile=m.onBeforeCompile;
 k.mm.swingGlass.customProgramCacheKey=()=>m.customProgramCacheKey()+'-swing';
 // The milky diffusers sit up inside recessed luminaires. Preserve the
 // interior pools of light and building switches while shading the lens.
 localShade(k,k.mm.lamp,'linear-diffuser',`
   vec3 unitPos=zhrPos(vLakePos);
   if(unitPos.x>58.4&&unitPos.x<62.21&&unitPos.y>3.17&&unitPos.y<3.68){
    vec2 lane=unitPos.xz;
    float r=min(min(distance(lane,vec2(58.88,-2.94)),distance(lane,vec2(59.54,-18.13))),
      min(distance(lane,vec2(60.19,-29.96)),distance(lane,vec2(61.67,28.87))));
    if(r<.44)outgoingLight*=mix(.15,1.,smoothstep(.036,.871,zhrNight));
   }
   if(unitPos.x>35.1&&unitPos.x<57.96&&unitPos.z<20.95&&unitPos.z>-.45&&
        ((unitPos.x>51.54&&(unitPos.z>12.21||unitPos.z<8.53))||unitPos.y<4.45)){
     float c=abs(dot(normalize(cameraPosition-vLakePos),vec3(0.,1.,0.)));
     float dark=smoothstep(.13,.91,zhrNight);
     vec3 eyePos=zhrPos(cameraPosition);
     float inRoom=smoothstep(35.17,35.61,eyePos.x)*(1.-smoothstep(57.42,57.92,eyePos.x))*smoothstep(-.043,.46,eyePos.z)*(1.-smoothstep(20.162,20.788,eyePos.z));
     float strength=mix(mix(.091,.356,dark)*(.54+.46*smoothstep(.063,.68,c)),.477,inRoom);
     outgoingLight*=strength;
   }
 `);
 for(const name of ['solid','stucco','alum','paving','paveEdge','tactile','grate','porcelain','tile','decking','brushed']){
  if(k.mm[name])localShade(k,k.mm[name],'porch',porchAO);
 }
 k.windowRain=zhirenRain(k,field,probes,state);
 return state;
}
