// Moulded pool edge. The broad white apron and blue strip are visible
// in the overhead photograph. The bullnose and joints are representative
// ceramic detailing at the physical height of the existing deck.
import {T,standard,signal as U} from '../src/base.js';
import {causticState,readFocus} from '../src/caustic.js';
const glazing=readFocus+`
uniform float age,wash,cloudFraction,poolEvening;
uniform vec3 sunVector;
varying vec3 bullnosePosition;
float porcelain(vec2 v){
 vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);
 return mix(mix(tileHash(i),tileHash(i+vec2(1.,0.)),f.x),mix(tileHash(i+vec2(0.,1.)),tileHash(i+vec2(1.)),f.x),f.y);
}
vec3 poolCoping(vec2 p,float h,bool endWall,out float rain,out float cement,out vec2 perturb){
 vec2 rim=abs(p)-halfBasin;
 float d=endWall?rim.x:rim.y,t=endWall?p.y:p.x;
 float distanceFromToe=h+max(.0,d+.005);
 vec2 grain=vec2(t,distanceFromToe);
 vec2 span=max(fwidth(grain),vec2(.000075));
 vec2 u=vec2(t*4.+.5,8.*distanceFromToe-.097);
 vec2 joint=vec2(.25,.125)*(fract(u+.5)-.5);
 float veryClose=1.-smoothstep(.0025,.023,max(span.x,span.y));
 float arched=smoothstep(.245,.281,h);
 float vertical=laneStroke(joint.x,.00169,span.x);
 float horizontal=laneStroke(joint.y,.0014,span.y)*(1.-arched);
 cement=max(vertical,horizontal);
 float glaze=tileHash(floor(vec2(u.x,min(u.y,1.998))))-.5;
 float pores=porcelain(grain*123.5)-.5;
 float clip=porcelain(grain*21.84);
 // Mineral deposits around the fluctuating waterline, and narrow
 // channels in the top grip, integrated over the actual pixel width.
 float limit=.042+.011*porcelain(grain*5.32)+.019*clip+.011*pores;
 float capillary=1.-smoothstep(.008,.057,h-.003*sin(11.*t-3.*age));
 float mark=exp(-abs(h-limit)*156.)*(.43+.42*clip);
 float splash=porcelain(grain*vec2(41.9,4.7));
 rain=clamp(.091+.703*exp(-max(0.,h)*6.)+.17*splash+.172*capillary+.642*wash,.0,1.);
 float front=smoothstep(.012,.021,d)*(1.-smoothstep(.074,.085,d));
 float ribs=front*cos(d*706.822)*(1.-smoothstep(.0033,.0071,fwidth(d)));
 float border=1.-smoothstep(.007,.010,abs(distanceFromToe-.246));
 float seam=1.-smoothstep(.0034,.0052,abs(distanceFromToe-.276));
 float jointer=exp(-abs(h-.174)*283.);
 vec3 sky=mix(vec3(.222,.507,.595),vec3(.564,.684,.637),smoothstep(.129,.174,h));
 vec3 body=mix(sky,vec3(.711,.733,.661),arched);
 body=mix(body,vec3(.057,.212,.344),border*.824);
 body*=1.-.273*seam-.269*jointer;
 body*=1.+glaze*.142+.053*pores*veryClose+.025*(clip-.5)+.062*ribs-.199*rain;
 body=mix(body,vec3(.392,.422,.382),mark*.674);
 body=mix(body,vec3(.221,.257,.264),cement*.781);
 vec2 cut=sign(joint)*exp(-abs(abs(joint)-.00161)*1285.)*vec2(1.,1.-arched);
 vec2 wobble=vec2(pores,clip-.5)*(.013+.012*wash);
 perturb=veryClose*(wobble+.142*cut+vec2(.002*glaze,.124*ribs));
 float soaked=1.-smoothstep(-.016,.027,h);
 return body*(1.-soaked*.49)*(1.-.062*exp(-abs(h-.257)*61.));
}
vec3 waterLight(vec2 p,float h,bool endWall){
 vec3 lamps=poolFlood(p,-h,poolEvening);
 float sky=(1.-poolEvening)*(1.-cloudFraction*.933);
 float power=onWall(p,endWall,h,sunVector);
 vec3 colour=mix(vec3(1.099,.674,.376),vec3(.969,.991,1.),smoothstep(.07,.47,sunVector.y));
 float glint=1.624*sky*power*smoothstep(.049,.123,sunVector.y);
 return .761*lamps+colour*glint;
}
`;
function ceramic(){
 const m=standard('glazedPoolEdge',0xffffff,.342,.021,{side:T.DoubleSide});
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,causticState,{age:U.time,wash:U.wet,cloudFraction:U.cloud,sunVector:U.sun,poolEvening:U.night});
  s.vertexShader='varying vec3 bullnosePosition;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n bullnosePosition=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader=glazing+s.fragmentShader.replace('#include <color_fragment>',`
   vec2 edgePlane=poolSpace(bullnosePosition.xz);
   vec2 margin=abs(edgePlane)-halfBasin;
   bool nearEnd=margin.x>margin.y;
   float up=bullnosePosition.y-34.64;
   float soaked,cement;
   vec2 normalOffset;
   vec3 clay=poolCoping(edgePlane,up,nearEnd,soaked,cement,normalOffset);
   diffuseColor.rgb*=clay;
  `).replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    roughnessFactor=mix(.296-.166*soaked,.668,cement);
  `).replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    vec2 tangentDir=nearEnd?vec2(.863063,.505096):vec2(.505096,-.863063);
    vec3 sideU=mat3(viewMatrix)*vec3(tangentDir.x,0.,tangentDir.y);
    vec3 sideV=cross(normal,sideU);
    normal=normalize(normal+sideU*normalOffset.x+sideV*normalOffset.y);
  `).replace('#include <opaque_fragment>',`
    outgoingLight+=diffuseColor.rgb*waterLight(edgePlane,up,nearEnd);
    #include <opaque_fragment>
  `);
 };
 m.customProgramCacheKey=()=> 'ceramic-returns';
 return m
}
export function glazedEdge(k,f,top){
 const geometry=new T.BufferGeometry(),pos=[],normals=[],tri=[];
 const section=[[-.005,-.058],[-.005,.153],[-.004,.160],[-.002,.167],[.000,.173],[-.002,.177],[-.006,.18],[-.01,.184],[-.012,.189],[-.012,.21],[-.014,.224],[-.019,.24],[-.022,.252],[-.022,.276]];
 for(let i=1;i<=9;i++){
  const angle=i*Math.PI/18;
  section.push([.004-.026*Math.cos(angle),.276+.026*Math.sin(angle)])
 }
 section.push([.034,.302],[.091,.296],[.126,.288],[.146,.276],[.156,.264],[.159,.253],[.159,.221]);
 const c=Math.cos(f.a),s=Math.sin(f.a);
 for(let endWall of [false,true])for(let sign of [-1,1]){
  let start=pos.length/3;
  for(let j=0;j<section.length;j++){
   const [offset,z]=section[j];
   const [a,b]=section[Math.max(0,j-1)],[u,v]=section[Math.min(section.length-1,j+1)];
   const inv=1/Math.hypot(v-b,u-a),ny=(u-a)*inv,N=-sign*(v-b)*inv;
   for(let corner of [-1,1]){
    const X=(f.L*.5+offset)*(endWall?sign:corner);
    const Z=(f.W*.5+offset)*(endWall?corner:sign);
    pos.push(...f.l(X,Z,z+top-.243));
    normals.push(endWall?N*c:N*s,ny,endWall?-N*s:N*c)
   }
   if(j){
    const e=start+2*j-2;
    if(endWall?sign<0:sign>0)tri.push(e,e+2,e+1,e+1,e+2,e+3);
    else tri.push(e,e+1,e+2,e+1,e+3,e+2)
   }
  }
 }
 geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 geometry.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
 geometry.setIndex(tri);geometry.computeBoundingSphere();
 const edge=new T.Mesh(geometry,ceramic());
 edge.name='游泳池 · 防滑圆角池沿';edge.castShadow=true;edge.receiveShadow=true;
 k.inside.group.add(edge)
}

