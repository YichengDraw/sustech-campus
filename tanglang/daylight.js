import * as T from 'three';
import {D,signal as sky} from '../src/base.js';

// A small polar table of other buildings as seen from each tower. It stores
// the apparent top edge, range and azimuth across that edge. Unlike a cubemap
// it can be evaluated at any floor height and costs no extra scene render.
export function horizon(k,rows){
 const w=1024,h=rows.length,texels=new Uint8Array(w*h*4),slope=new Float32Array(w);
 const extra=(D.g?.buildings||[]).filter(b=>b.h>16&&!rows.some(r=>r.id===b.k)&&b.c[1]+b.c[0]*.62>154&&b.c[1]>-200);
 const objects=[...rows,...extra.map(b=>({id:b.k,center:b.c,ring:b.rings[0],top:b.y+b.h}))];
 const scale=w/(Math.PI*2);
 for(let j=0;j<h;j++){
  const {center:[x,z],id}=rows[j];slope.fill(-1.);
  for(const b of objects){
   const [u,v]=b.center,dx=u-x,dz=v-z;
   if(id===b.id||dx*dx+dz*dz>548**2||b.top<k.ground+6.)continue;
   // Project all vertices onto a local unwrapped angular interval.
   const t=Math.atan2(dz,dx);let lo=0,hi=0,near=1e10,far=-1e10;
   const nx=Math.cos(t),nz=Math.sin(t);
   for(let v=0;v<b.ring.length;v++){
    const [X,Z]=b.ring[v],ds=(X-x)*nx+(Z-z)*nz;
    near=Math.min(ds,near);far=Math.max(ds,far);
    const az=Math.atan2((Z-z)*nx-(X-x)*nz,ds);
    lo=Math.min(lo,az);hi=Math.max(hi,az);
   }
   if(near<6||hi-lo<.005)continue;
   const a=Math.floor((t+lo)*scale),c=Math.ceil((t+hi)*scale),H=b.top-k.ground,score=H/(near+25);
   for(let q=a;q<c;q++){
    const i=q&(w-1);
    if(slope[i]>score)continue;
    slope[i]=score;
    const f=(q+.5-a)/(c-a),p=(w*j+i)*4;
    texels[p]=Math.min(255,Math.round(H));
    texels[p+1]=Math.min(255,Math.round((near+.13*(far-near))*.5));
    texels[p+2]=Math.round(f*255);
    texels[p+3]=Math.min(255,Math.round((hi-lo)*near*1.2));
   }
  }
 }
 const tex=new T.DataTexture(texels,w,h,T.RGBAFormat,T.UnsignedByteType);
 tex.wrapS=T.RepeatWrapping;tex.magFilter=tex.minFilter=T.NearestFilter;tex.needsUpdate=true;
 (k.bakedTextures??=[]).push(tex);
 return tex;
}

const varyings=`
 varying vec3 vTowerPoint;
 varying vec3 vTowerN;
 varying vec4 vTowerBay;
 varying vec3 vTowerRef;
 varying vec2 vTowerUV;
`;
const header=varyings+`
 uniform sampler2D urbanMap;
 #ifdef IP_SKY
  uniform sampler2D ipWeather;
  uniform vec3 ipHaze;
  uniform float ipOvercast,ipSunset;
 #endif
 uniform float urbanNight,urbanRain,urbanRows;
 uniform vec3 urbanSun;
 float cHash(in vec2 p){
  vec3 a=fract(p.xyx*vec3(.11267,.1031,.18797));a+=dot(a,a.yzx+17.833);
  return fract((a.x+a.y)*a.z);
 }
 float cRect(in float x,in float a,in float b,in float aa){
  return smoothstep(a-aa,a+aa,x)*(1.-smoothstep(b-aa,b+aa,x));
 }
 float cEdge(in float f,in float size,in float aa){
  return 1.-smoothstep(max(.0,size-aa),size+aa,min(f,1.-f));
 }
 vec4 hitCity(in vec2 d){
  return textureLod(urbanMap,vec2(atan(d.y,d.x)*.159154943,(vTowerRef.x+.5)/urbanRows),0.);
 }
`;

// Each pane opens into a procedural room in elevation coordinates. Window
// reveals, roller blinds and the reflected street are independent layers.
const cladding=`
 float mode=floor(vTowerBay.x+.5);
 float baysize=vTowerBay.y,story=vTowerBay.z;
 vec2 uv=vTowerUV,aa=clamp(fwidth(uv)*.56,vec2(.0007),vec2(.29));
 vec2 p=fract(uv+.000001);
 vec2 cell=floor(uv+.000001);
 vec3 basePaint=diffuseColor.rgb,wall=basePaint;
 vec3 V=normalize(cameraPosition-vTowerPoint),N=normalize(vTowerN);
 vec3 U=normalize(vec3(N.z,0.,-N.x));
 float fixedTowerSeed=floor(vTowerBay.w*8.+.5)*.125;
 float rnd=cHash(cell+fixedTowerSeed);
 float roomSeed=cHash(vec2(floor(cell.x*.51),cell.y)+fixedTowerSeed*7.);
 float lightSeed=cHash(cell.yx+fixedTowerSeed*2.37+3.);
 float horizon=0.,glaze=0.,metalAmount=.08,polish=.715;
 vec3 urbanMirror=vec3(0.),roomLight=vec3(0.);
 vec3 belt=vec3(.235,.237,.224);
 float vertical=0.;
 float width=.034,low=.17,high=.958,rib=.014;
 float glassTint=.93;
 float glassiness=.26;
 float occupied=.253;
 float panes=max(1.,floor(baysize/1.12+.5));
 bool urbanHome=false;
 bool iPark=mode>13.5&&mode<17.5;
 bool kkTower=mode==18.||mode==19.,kkBare=mode==20.;
 bool kkHome=mode==21.||mode==22.;
 float facadeAccent=0.;
 if(mode<.5){
  width=.55;
 }else if(mode<1.5){
  urbanHome=true;width=.089;low=.208;high=.93;glassTint=.86;
 }else if(mode<2.5){
  urbanHome=true;width=.047;low=.189;high=.937;glassTint=.735;
 }else if(mode<3.5){
  width=.012;low=.019;high=.958;glassiness=.51;glassTint=.738;occupied=.117;panes=2.;
 }else if(mode<4.5){
  width=.01;low=.012;high=.966;glassiness=.72;glassTint=1.144;occupied=.178;panes=2.;
 }else if(mode<5.5){
  width=.034;low=.204;high=.934;glassiness=.316;glassTint=.94;panes=2.;
 }else if(mode<6.5){
  width=.15;low=.247;high=.962;urbanHome=true;
 }else if(mode<7.5){
  width=.024;low=.019;high=.966;urbanHome=true;glassiness=.21;glassTint=.621;
 }else if(mode<8.5){
  width=.55;
  float louvers=cEdge(fract(p.y*18.),.097,aa.y*12.);
  wall*=mix(1.-.539*louvers,.73,smoothstep(.021,.061,aa.y));
  polish=.49;metalAmount=.28;
 }else if(mode<9.5){
  width=.014;low=.019;high=.923;glassiness=.32;glassTint=.748;occupied=.76;panes=2.;
 }else if(mode<10.5){
  width=.018;low=.06;high=.967;glassiness=.584;glassTint=1.179;occupied=.23;
 }else if(mode<11.5){
  width=.018;low=.026;high=.991;glassiness=.51;glassTint=1.08;occupied=.219;panes=1.;
 }else if(mode<12.5){
  width=.36;low=.329;high=.728;panes=1.;urbanHome=true;
 }else if(mode<13.5){
  width=.117;low=.17;high=.48;panes=2.;urbanHome=true;
 }else if(iPark){
  // Open plans have groups of contiguous lit bays with a shared colour.
  // A and C use projecting horizontal metal caps. The east towers have
  // continuous vertical fins and a darker curved return at each corner.
  width=.007;low=.002;high=.994;panes=max(1.,floor(baysize/1.45+.5));
  glassiness=mode==14.?.642:mode==15.?.783:mode==16.?.76:.84;
  glassTint=mode==14.?1.49:mode==15.?1.34:mode==16.?1.11:.837;
  occupied=mode==14.?.307:(mode==15.?.244:.273);
  vec2 suite=vec2(floor((cell.x+floor(roomSeed*1.17))*.418),cell.y);
  lightSeed=cHash(suite+fixedTowerSeed*3.227);
  roomSeed=mix(roomSeed,cHash(suite*3.62+fixedTowerSeed),.77);
  facadeAccent=mode==14.?cEdge(p.y,.031,aa.y):mode==15.?cEdge(p.y,.015,aa.y):cEdge(p.x,mode==16.?.048:.051,aa.x);
 }else if(kkTower){
  // Four paired reflective bays share a structural module. The narrow
  // returns by the plant risers are glazed with a darker ceramic backing.
  width=.003;low=.002;high=.997;panes=2.;
  glassiness=.709;glassTint=mode==18.?1.344:.68;
  occupied=mode==18.?.262:.072;
  vec2 tenancy=vec2(floor((cell.x+step(.669,roomSeed))*.46),cell.y);
  roomSeed=cHash(tenancy+fixedTowerSeed*2.411);
  lightSeed=cHash(tenancy.yx+fixedTowerSeed*4.12);
 }else if(kkBare){
  width=.008;low=.005;high=.994;panes=2.;
  glassiness=.707;glassTint=1.343;occupied=.171;
 }else if(kkHome){
  width=mode==21.?.029:.042;low=mode==21.?.058:.134;
  high=.936;panes=mode==21.?3.:2.;urbanHome=true;
  glassiness=.52;glassTint=.875;occupied=.337;
 }else if(mode==23.){
  width=.012;low=.017;high=.831;panes=max(1.,floor(baysize/1.44+.5));
  glassiness=.601;glassTint=.961;occupied=.946;
  float louver=cEdge(fract(uv.y*35.),.21,aa.y*35.)*cRect(p.y,.846,.989,aa.y);
  wall*=1.-louver*.615;
 }else if(mode==25.){
  // One sculpted sheet above the office slab. There is no occupied
  // storey behind this ceramic frit and no room box at the crown.
  width=.006;low=.001;high=.999;panes=1.;
  glassiness=.628;glassTint=1.146;occupied=0.;
 }else if(mode==24.){
  // Non-vision panels use narrow horizontal and vertical expansion joints.
  width=.55;metalAmount=.48;polish=.537;
  vec2 ss=fract(uv*vec2(2.,3.));
  float groove=max(cEdge(ss.x,.015,aa.x*2.),cEdge(ss.y,.011,aa.y*3.));
  wall*=.904+.139*rnd-.537*groove*(1.-smoothstep(.018,.228,max(aa.x,aa.y)));
 }else{width=.211;low=.237;high=.94;panes=2.;}
 vec2 edge=.5-abs(p-.5);
 float seams=max(cEdge(p.x,.0031,aa.x),cEdge(p.y,.0039,aa.y));
 wall*=1.-.24*seams*(1.-smoothstep(.018,.15,max(aa.x,aa.y)));
 float sunGap=1.;
 if(urbanSun.y>.01&&dot(N,urbanSun)>.0){
  vec4 occ=hitCity(urbanSun.xz);
  float m=occ.r*255.+22.2-vTowerPoint.y-urbanSun.y*occ.g*510./max(.15,length(urbanSun.xz));
  sunGap=1.-smoothstep(-3.,1.45,m)*step(.001,occ.r);
 }
 if(width<.5){
  vec2 room=(p-vec2(width,low))/vec2(1.-2.*width,high-low);
  float inPane=cRect(p.x,width,1.-width,aa.x)*cRect(p.y,low,high,aa.y);
  float bars=cEdge(fract(room.x*panes),.025,aa.x*panes);
  if(mode==3.||mode==10.)bars=max(bars,cRect(room.y,.264,.29,aa.y));
  if(mode==4.||mode==11.)bars=max(bars,cRect(room.y,.777,.794,aa.y));
  if(urbanHome&&mode!=7.&&mode!=12.)bars=max(bars,cRect(room.y,.71,.731,aa.y));
  if(iPark){
   bars=max(bars,max(cRect(room.y,.215,.236,aa.y),cRect(room.y,.715,.728,aa.y)));
   if(mode>15.5)bars=max(bars,cEdge(room.x,.047,aa.x));
  }
  float opaqueGlass=0.;
  if(iPark)opaqueGlass=cRect(room.y,.026,.214,aa.y);
  if(kkTower||kkBare){
   bars=max(bars,max(cRect(room.y,.24,.264,aa.y),cRect(room.y,.764,.786,aa.y)));
   opaqueGlass=cRect(room.y,.016,.232,aa.y);
  }
  if(kkHome&&mode==21.){
   bars=max(bars,cRect(room.y,.312,.339,aa.y));
   opaqueGlass=cRect(room.y,.013,.293,aa.y);
  }
  if(mode==3.||mode==4.||mode==11.)opaqueGlass=cRect(room.y,0.,mode==3.?.276:.157,aa.y);
  vec2 d=vec2(-dot(U,V),-V.y)*vec2(story/max(.57,baysize),1.);
  d+=mix(vec2(-.000019),vec2(.000019),step(vec2(.0),d));
  float depth=max(dot(N,V),.07);
  vec2 travel=(step(vec2(.0),d)-room)/d;
  float nearHit=min(min(travel.x,travel.y),.91/depth);
  vec2 plane=clamp(room+d*nearHit,0.,1.);
  float back=nearHit*depth;
  float ceiling=smoothstep(.977,.999,plane.y),side=1.-smoothstep(.872,.91,back);
  float furniture=cRect(plane.y,.054,.34+.135*roomSeed,aa.y)*step(.13,fract((plane.x+back)*1.45+roomSeed));
  float lightTrack=ceiling*cRect(back,.36,.48,max(.01,aa.y))*cRect(plane.x,.125,.82,aa.x);
  float shade=(.35+.47*plane.y+.145*ceiling)*(1.-.239*side)*(1.-furniture*.491);
  vec3 interior=mix(vec3(.57,.512,.433),vec3(.63,.685,.719),roomSeed)*shade;
  float curtain=urbanHome?smoothstep(.487,.591,rnd)*cRect(room.x,.0,.06+roomSeed*.71,aa.x):.0;
  float slat=urbanHome?cos(room.x*51.+rnd):cos(room.y*106.);
  float blind=cRect(room.y,.945-.714*roomSeed,1.,aa.y)*step(urbanHome?.727:.528,rnd);
  float screen=max(curtain,blind);
  interior=mix(interior,vec3(.665,.657,.596)*(.78+.154*slat*(1.-smoothstep(.01,.046,max(aa.x,aa.y)))),screen);
  float occupiedRoom=step(1.-occupied,mix(lightSeed,roomSeed,.23));
  vec3 key=mix(vec3(1.0,.632,.321),vec3(.595,.779,1.),smoothstep(.595,.935,rnd));
  if(iPark){
   key=mix(vec3(1.,.769,.494),vec3(.717,.864,1.),smoothstep(.067,.803,roomSeed));
   lightTrack+=ceiling*cRect(back,.68,.744,max(.01,aa.y))*cRect(plane.x,.07,.938,aa.x);
  }
  roomLight=(interior+lightTrack*(1.-screen)*2.275)*occupiedRoom*key*(.94+.44*rnd)*(.024+urbanNight*1.615);
  float dim=1.-opaqueGlass*.91;
  vec3 pane=mix(vec3(.016,.032,.049),vec3(.077,.137,.171),glassTint-.45);
  pane+=interior*dim*(.089+.176*roomSeed);
  if(iPark){
   // Frosted spandrel backing and irregularly open roller shades.
   float edgeShadow=(1.-smoothstep(.024,.135,plane.y))*(.48+.443*(1.-plane.x));
   float mullion=cRect(plane.x,.368,.393,aa.x)*cRect(plane.y,.08,.82,aa.y);
   float screenStand=cRect(plane.x,.416,.569,aa.x)*cRect(plane.y,.241,.449,aa.y);
   float shelving=cRect(plane.x,.599,.82,aa.x)*cRect(plane.y,.118,.636,aa.y);
   float content=clamp(.872*edgeShadow+.77*mullion+.752*screenStand+.46*shelving,.0,.93);
   float lo=1.-smoothstep(.086,.32,max(aa.x,aa.y));
   pane*=1.-content*lo*.22*(1.-screen);
   roomLight*=mix(.31,.665,roomSeed)*mix(.54,1.,plane.y)*(1.-lo*content*(1.-screen));
   roomLight+=vec3(.073,.126,.13)*screenStand*occupiedRoom*lo;
   pane=mix(pane,vec3(.095,.143,.158),opaqueGlass*.47);
  }
  if(kkTower||kkBare){
   float lightDrop=.76+.48*roomSeed;
   float awning=step(.96,rnd)*cRect(room.x,.065,.489,aa.x)*cRect(room.y,.271,.751,aa.y);
   pane=mix(pane,vec3(.061,.129,.211),.405)*lightDrop;
   pane*=1.-.754*awning;
   if(mode==19.)pane*=.49;
   roomLight*=mix(vec3(.625,.756,.864),vec3(.863,.711,.588),roomSeed);
   roomLight+=vec3(.257,.28,.314)*lightTrack*occupiedRoom*urbanNight*(1.-screen);
  }
  if(kkHome&&mode==21.){
   // Balcony shield, shadowed ceiling and the reflected metallic top edge.
   float lip=cRect(room.y,.317,.347,aa.y),railing=cRect(room.y,.017,.317,aa.y);
   float bar=cEdge(fract(room.x*8.),.082,aa.x*8.)*railing;
   pane=mix(pane,vec3(.137,.187,.217),railing*.83);
   pane*=.893-.427*smoothstep(.56,1.,room.y)-bar*.455;
   pane+=lip*vec3(.123,.143,.168);
   roomLight*=1.-.61*railing;
  }
  if(mode==9.)pane*=.835;
  if(mode==3.)pane*=.72;
  pane*=1.-opaqueGlass*.36;
  vec2 seam=1.-abs(room*2.-1.);
  float recess=1.-smoothstep(.008,.135,min(seam.x,seam.y));
  pane*=1.-.415*recess;
  float paneFrame=cRect(room.y,.015,.984,aa.y)*cRect(room.x,.018,.978,aa.x);
  float soften=smoothstep(.02,.21,max(aa.x,aa.y));
  float framing=mix(max(1.-paneFrame,bars),.169,soften);
  vec3 trim=mode==11.?vec3(.169,.189,.191):vec3(.031,.046,.056);
  wall=mix(wall,mix(pane,trim,framing),inPane);
  glaze=inPane*(1.-framing);
  roomLight*=glaze*dim*(mode==9.?.633:1.);
  polish=mix(polish,.158+.062*rnd,glaze);
  metalAmount=mix(metalAmount,glassiness,glaze);
  vec3 D=reflect(-V,N);
  D+=U*((rnd-.5)*.013+(p.x-.5)*.0077);
  D.y+=(roomSeed-.5)*.008+(p.y-.5)*.011;
  vec2 origin=vTowerPoint.xz-vTowerRef.yz;
  vec4 viewOfCity=hitCity(D.xz*127.+origin);
  float hDist=viewOfCity.g*510.-dot(origin,D.xz);
  hDist=max(12.5,hDist);
  vec2 correctDir=D.xz*hDist+origin;
  viewOfCity=hitCity(correctDir);
  float axial=viewOfCity.g*510.-dot(origin,normalize(D.xz+vec2(.00001)));
  float yHit=vTowerPoint.y+D.y*max(8.,axial)/max(.056,length(D.xz));
  horizon=step(.001,viewOfCity.r)*smoothstep(-.84,1.,viewOfCity.r*255.+22.2-yHit);
  float floors=max(.0,(yHit-22.2)/3.21);
  vec2 reflectedUV=vec2(viewOfCity.b*viewOfCity.a*63.75,floors);
  float band=cRect(fract(reflectedUV.y),.2,.896,.064)*cRect(fract(reflectedUV.x),.145,.92,.075);
  vec3 skyline=mix(vec3(.179,.188,.192),vec3(.061,.077,.094),band)*(.58+.39*smoothstep(15.,95.,yHit));
  vec3 below=vec3(.034,.053,.04);
  float fresnel=.34+.66*pow(1.-clamp(dot(N,V),0.,1.),3.36);
  float litWindow=step(.872,cHash(floor(reflectedUV)))*band*urbanNight;
  urbanMirror=mix(below,skyline,smoothstep(17.,39.,yHit))*(1.-.862*urbanNight)+litWindow*vec3(.207,.133,.071);
  urbanMirror*=glaze*fresnel*horizon*glassTint;
  // Most of the sky reflected by the smooth panes is far sharper than
  // the PMREM used by the metal frames. Add diffuse haze at high angles.
  vec3 upperSky=mix(vec3(.057,.079,.101),vec3(.119,.189,.241),smoothstep(.1,.72,D.y));
  urbanMirror+=upperSky*glaze*fresnel*(1.-horizon)*(1.-urbanNight*.972)*glassTint;
  if(iPark){
   // A limited number of projecting ventilation panes catch a different
   // reflection, and cast a narrow shadow along the bottom sash.
   float vent=step(.93,rnd)*cRect(room.x,.055,.949,aa.x)*cRect(room.y,.243,.659,aa.y);
   urbanMirror*=1.-.48*vent;
   wall*=1.-.329*vent;
   wall*=1.-.55*step(.93,rnd)*cRect(room.y,.21,.291,aa.y);
   float flag=facadeAccent*(mode<15.5?.86:.653);
   wall=mix(wall,(mode==17.?vec3(.079,.101,.123):vec3(.505,.542,.534)),flag);
   roomLight*=1.-flag;
   roomLight+=vec3(.141,.177,.187)*step(.915,lightSeed)*(.75+roomSeed*.25)*cRect(room.y,.794,.875,aa.y)*urbanNight*(1.-screen);
   metalAmount=mix(metalAmount,.65,flag);
   polish=mix(polish,.241,flag);
   // Lift the neutral sky tint on the grazing face of the glass.
   urbanMirror+=glaze*fresnel*mix(vec3(.148,.193,.257),vec3(.292,.4,.48),smoothstep(-.06,.504,D.y))*(1.-.89*horizon)*(1.-urbanNight)*.5;
   urbanMirror*=1.-flag*.66;
  }
  #ifdef IP_SKY
   // Same HDR sky and solar azimuth as the campus. Reflections remain
   // directional when the afternoon sun travels across these façades.
   vec3 v=normalize(D);
   float azimuth=(atan(v.z,v.x)-atan(urbanSun.z,urbanSun.x))*.15915494+.59961;
   float sy=asin(clamp(urbanSun.y,-1.,1.))*.318309886;
   float dy=asin(clamp(v.y,-1.,1.))*.318309886;
   float alignment=dot(v,urbanSun);
   float skyV=min(.998,.5+max(.0,dy)+(.2109375-sy)*smoothstep(.0,max(.03,sy),dy)*smoothstep(.1,.99,alignment));
   vec3 skyPattern=textureLod(ipWeather,vec2(azimuth,skyV),.0).rgb*vec3(2.15,2.45,2.72);
   float hazeCoverage=smoothstep(.14,.92,ipOvercast);
   vec3 sunward=mix(vec3(.955,.524,.281),vec3(.417,.326,.498),.5-.5*alignment);
   vec3 colour=mix(skyPattern,.812*ipHaze,hazeCoverage*.865);
   colour=mix(colour,sunward,ipSunset*.588*(1.-hazeCoverage));
   float peak=pow(max(.0,alignment),831.)*(1.-hazeCoverage)*sunGap;
   vec3 reflected=colour*.318+peak*vec3(.93,.839,.73);
   float distanceMask=smoothstep(-.061,.105,D.y);
   float bright=iPark?.699:urbanHome?.214:.413;
   urbanMirror+=clamp(reflected-.115,vec3(-.04),vec3(.751))*glaze*distanceMask*fresnel*bright*(1.-horizon)*(1.-urbanNight);
   if(iPark){
    float dip=(.037+.087*roomSeed)*(1.-smoothstep(.214,.713,D.y));
    float ground=1.-smoothstep(dip-.021,dip+.061,D.y);
    vec3 hue=mix(vec3(.144,.192,.156),vec3(.063,.096,.071),ground);
    urbanMirror=mix(urbanMirror,hue*glaze*fresnel*(1.-urbanNight),.566*ground*(1.-horizon));
   }
  #endif
  if(kkTower||kkBare){
   // The tall silver-blue glass reflects a different part of the sky in
   // each slightly bowed insulated unit. Break up long, perfectly flat
   // transitions at city scale while retaining the mullions in close-up.
   float edgeTilt=fract(room.x*2.)-.5;
   float ripples=(rnd-.5)*.45 + .049*edgeTilt*edgeTilt;
   float lightwell=clamp(.49+D.y*.66+ripples,.0,1.);
   vec3 skyTint=mix(vec3(.059,.134,.221),vec3(.188,.323,.489),lightwell);
   float awning=step(.96,rnd)*cRect(room.x,.065,.489,aa.x)*cRect(room.y,.271,.751,aa.y);
   urbanMirror=mix(urbanMirror,urbanMirror*vec3(.71,.956,1.244)+
    skyTint*glaze*(1.-urbanNight)*(.48+.32*fresnel)*(1.-.79*horizon),.733);
   urbanMirror*=1.-.746*awning;
   if(mode==19.)urbanMirror*=.354;
   if(mode==18.){
    // At bridge distances a half-metre extrusion may occupy one depth
    // interval. Preserve the exact extrusion footprint in the pane shader.
    float verticalPost=cEdge(fract(uv.x*.5),.068,aa.x*.5);
    float crossbar=cEdge(fract((uv.y+2.)/3.),.049,aa.y/3.);
    float backup=smoothstep(.015,.044,aa.x);
    float lattice=max(verticalPost,crossbar);
    float sharp=lattice*backup;
    wall=mix(wall*vec3(.815,.929,1.122),vec3(.008,.018,.034),sharp);
    roomLight*=.665*(1.-lattice);
    urbanMirror*=1.-.988*sharp;
    metalAmount=mix(metalAmount,.31,sharp);
    polish=mix(polish,.524,sharp);
    roomLight+=vec3(.019,.039,.062)*lattice*urbanNight*.34;
   }
   if(mode==20.)roomLight*=.74;
  }
  if(kkHome){
   urbanMirror*=vec3(.744,.859,1.02);
   roomLight*=.693;
   float balconyShadow=cEdge(p.y,.132,aa.y)*step(20.6,mode)*smoothstep(.021,.079,aa.x);
   wall*=1.-balconyShadow*.87;
   urbanMirror*=1.-balconyShadow*.74;
  }
  if(mode==23.)roomLight*=.47;
  if(mode==25.){
   float v=clamp(room.y,.0,1.);
   float dots=cEdge(fract(v*57.),.149,aa.y*57.);
   float strip=cRect(room.x,.042,.958,aa.x);
   vec3 frit=mix(vec3(.265,.281,.297),vec3(.089,.155,.24),smoothstep(.0,.93,v));
   wall=mix(wall,frit,glaze*(.62+.17*dots));
   float glow=(.24+.687*exp(-5.8*v)+.274*exp(-17.*(1.-v)));
   roomLight=glaze*vec3(.108,.135,.16)*strip*glow*urbanNight;
   urbanMirror*=.728+.177*v;
  }
  float blur=smoothstep(.102,.31,max(aa.x,aa.y));
  urbanMirror*=1.-.389*blur;
 }
 diffuseColor.rgb=wall;
`;

export function streetGlass(k,rows){
 const map=horizon(k,rows);
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.5,metalness:.21,envMapIntensity:1.61});
 if(k.cloudReflection?.sunTex)m.defines={IP_SKY:1};
 m.onBeforeCompile=s=>{
  if(k.cloudReflection?.sunTex){
   Object.assign(s.uniforms,{ipWeather:{value:k.cloudReflection.sunTex},ipHaze:sky.haze,ipOvercast:sky.cloud,ipSunset:sky.sky});
  }
  Object.assign(s.uniforms,{urbanMap:{value:map},urbanRows:{value:rows.length},urbanNight:k.night,urbanRain:sky.wet,urbanSun:sky.sun});
  s.vertexShader=varyings+'attribute vec4 openings; attribute vec3 projectInfo;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vTowerPoint=(modelMatrix*vec4(position,1.)).xyz;
   vTowerN=normalize(mat3(modelMatrix)*normal);
   vTowerUV=uv;vTowerBay=openings;vTowerRef=projectInfo;
  `);
  s.fragmentShader=header+s.fragmentShader
  .replace('#include <color_fragment>','#include <color_fragment>\n'+cladding)
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=max(.093,polish-urbanRain*.091);')
  .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=metalAmount;')
  .replace('#include <aomap_fragment>',`
   #include <aomap_fragment>
   reflectedLight.directDiffuse*=.235+.765*sunGap;
   reflectedLight.directSpecular*=.16+.84*sunGap;
   reflectedLight.indirectSpecular*=1.-horizon*.718;
   totalEmissiveRadiance+=roomLight+urbanMirror;
  `);
 };
 m.customProgramCacheKey=()=> 'sz-overlook-04';
 return m;
}
