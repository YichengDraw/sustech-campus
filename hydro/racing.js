// 23 July 2019 complete pool, Sparktour. The nine pairs of T marks are
// 2.499 m apart in the orthorectified picture. Count lanes from the wing.
export const lanes=9, pitch=2.5, centre=i=>(i-4)*pitch;
export const floats=lanes-1, rope=i=>centre(i)+.5*pitch;
export const nearestRope=v=>Math.min(floats-1,Math.max(0,Math.floor(v/pitch)+4));

// Same ceramic, calibration and markings whether seen from air or through
// a submerged eye. Local +x runs NE, +y points from pool wing to trees.
export const laneCoords=`
const vec2 waterCentre=vec2(7.345,-233.31425);
const vec2 halfBasin=vec2(25.371411,12.052423);
const mat2 poolAxes=mat2(.505096,.863063,-.863063,.505096);
vec2 poolSpace(vec2 p){return poolAxes*(p-waterCentre);}
vec2 poolWorld(vec2 p){return waterCentre+transpose(poolAxes)*p;}
// Eight three-head masts on the southeast side. Average the light array
// over the width of the heads; the individual lenses appear in the mirror.
vec3 poolFlood(vec2 p,float down,float darkness){
 if(darkness<.015)return vec3(0.);
 float h=8.56+down;
 float v=15.356-p.y;
 float photometric=0.;
 for(int i=0;i<8;i++){
   vec3 light=vec3(-20.043+float(i)*5.664-p.x,h,v);
   float range=inversesqrt(dot(light,light)+.76);
   float cosine=clamp((.603*h+.797*v)*range,0.,1.);
   photometric+=h*range*range*range*cosine*cosine*cosine;
 }
 return vec3(22.,20.562,18.803)*photometric*smoothstep(.016,.87,darkness);
}
`;
export const glaze=laneCoords+`
float tileHash(vec2 p){
 vec3 a=fract(vec3(p.xyx)*vec3(.109,.1387,.0973));
 a+=dot(a,a.yzx+19.19);
 return fract((a.x+a.y)*a.z);
}
float laneStroke(float d,float radius,float footprint){
 // Integrate a box over the physical width, rather than growing stripes
 // when the refracted image is minified or the view is almost horizontal.
 float w=max(.001,footprint);
 return clamp((radius-abs(d))/w+.5,0.,min(1.,2.*radius/w));
}
float laneDistance(float across){return abs(mod(across+1.25,2.50)-1.25);}
float raceWidth(float across,float w){
 return 1.-smoothstep(10.69-.5*w,10.69+.5*w,abs(across));
}
vec3 poolGlaze(vec2 p,float depth,float floorZone,bool endFace,vec2 px){
 float x=abs(p.x),y=abs(p.y);
 float d=laneDistance(p.y);
 vec2 tile=mix(vec2(endFace?p.y:p.x,depth),p,floorZone);
 vec2 g=tile*8.;
 vec2 line=abs(fract(g+.5)-.5)*.125;
 float small=1.-smoothstep(.012,.125,max(px.x,px.y));
 float grout=laneStroke(line.x,.00148,px.x);
 grout=max(grout,laneStroke(line.y,.00148,px.y));
 float v=tileHash(floor(g));
 float dy=max(.001,px.y),dx=max(.001,px.x);
 float stripe=laneStroke(d,.104,dy);
 float terminal=laneStroke(x-23.33,.109,dx)*laneStroke(d,.51,dy);
 float marks=max(stripe*(1.-smoothstep(23.35-dx*.5,23.35+dx*.5,x)),terminal);
 if(floorZone<.5){
  float arm=laneStroke(depth-.351,.097,dy)*laneStroke(d,.414,dx);
  marks=endFace?max(laneStroke(d,.104,dx),arm):0.;
 }
 marks*=raceWidth(p.y,dy);
 // Blue glazed stoneware with a light mortar joint, washed scale near
 // waterline and a narrow shadow below the coping.
 vec3 ceramic=mix(vec3(.066,.406,.701),vec3(.108,.498,.786),small*(v-.5)+.5);
 if(floorZone<.5){
   ceramic=mix(vec3(.218,.504,.728),vec3(.426,.718,.783),v*small);
   ceramic*=mix(.78,1.,smoothstep(.0,.044,abs(depth-.058)));
   ceramic*=mix(.40,.914,smoothstep(.005,.23,depth));
 }
 vec3 finish=mix(ceramic,vec3(.0061,.012,.033)*(.91+.17*v),marks);
 finish=mix(finish,mix(vec3(.227,.345,.424),vec3(.028,.057,.114),marks),small*grout*.82);
 float cove=mix(max(.0,1.55-depth),min(abs(halfBasin.x-x),abs(halfBasin.y-y)),floorZone);
 return finish*(.574+.426*smoothstep(.003,.335,cove));
}
// Solar transmission at the entrance pupil of a refracted ray. The rope
// umbra runs on the bottom, shifts at noon and blurs with source distance.
float ropeIrradiance(vec2 entry,float depth,float footprint){
 float across=abs(entry.y);
 float d=abs(mod(entry.y,2.50)-1.25);
 float penumbra=.007+depth*.028+footprint*.76;
 float shade=laneStroke(d,.06,penumbra)*step(across,9.545);
 vec2 rim=halfBasin-abs(entry);
 float nearWall=min(rim.x,rim.y);
 return (1.-.693*shade)*smoothstep(-.041-penumbra,.036+penumbra,nearWall);
}
`;


// Optical capillary slopes below the interaction mesh. The longest train
// has a sub-millimetre amplitude. Its phase also drives the caustic solve.
export const capillary=`
vec2 poolFacets(vec2 p,float t,float footprint,float speed){
 vec2 drift=p+.027*vec2(cos(p.y*1.91-.707*t),sin(p.x*1.18+.739*t));
 vec4 phase=drift.x*vec4(13.2,1.49,21.3,-13.7)+drift.y*vec4(3.14,-19.24,17.34,31.72);
 vec4 low=cos(phase+t*vec4(-11.548,13.778,16.432,-18.489));
 low*=1.-smoothstep(vec4(.065,.042,.031,.020),vec4(.226,.15,.106,.086),vec4(footprint));
 vec2 a=vec2(dot(low,vec4(.01367,.0011,.01233,-.0051)),dot(low,vec4(.00325,-.0142,.01004,.01181)));
 if(footprint<.046){
  // Strands cross at different angles around the light poles and gutters.
  vec2 b=drift+.015*vec2(low.z+low.y,low.x-low.w);
  vec4 high=cos(b.x*vec4(42.3,-45.6,30.2,50.12)+b.y*vec4(12.2,20.5,42.7,-37.24)
                  +t*vec4(20.893,-22.36,22.887,25.015));
  a+=vec2(dot(high,vec4(.0082,-.0072,.0036,.0054)),dot(high,vec4(.00237,.00324,.0051,-.00401)))*(1.-smoothstep(.012,.046,footprint));
 }
 return a*(.292+.863*smoothstep(.01,1.2,speed));
}
`;
