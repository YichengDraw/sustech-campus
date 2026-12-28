// A pair of coated panes in a recessed shopfront. The oblique render already
// used by desk lacquer is shared across all door leaves on the selected facade.
import {T,signal as U} from './base.js';
import {polishedWall,planar} from './lacquer.js';
const coat=`
 {
  vec3 pcWorld=cameraPosition-vViewPosition*mat3(viewMatrix);
  vec3 pcNormal=inverseTransformDirection(normal,viewMatrix);
  vec3 pcDir=normalize(cameraPosition-pcWorld);
  for(int j=0;j<PANEL_COUNT;j++){
   vec4 axis=pcAxis[j],extent=pcSize[j],finish=pcCoat[j];
   vec2 side=vec2(axis.w,-axis.z),q=pcWorld.xz-axis.xy;
   vec2 crossing=vec2(dot(q,side),pcWorld.y-extent.x);
   if(abs(crossing.x)>extent.z+.012 || crossing.y<0. || crossing.y>extent.y)continue;
   float depth=dot(q,axis.zw);
   if(abs(depth)>finish.w || abs(dot(pcNormal.xz,axis.zw))<.948)continue;
   float k=dot(axis.zw,cameraPosition.xz-axis.xy);
   if(k<=.031)continue;
   float mu=clamp(abs(dot(pcNormal,pcDir)),.001,1.);
   float vlens=clamp(dot(axis.zw,pcDir.xz),.04,1.);
   vec4 h=pcClip*vec4(pcWorld,1.);
   vec2 xy=h.xy/max(h.w,.001)*.5+.5;
   float usable=step(.951,dot(axis.zw,pcLive.xz))*step(abs(dot(pcLive,vec4(pcWorld,1.))),finish.w+.03);
   vec2 fade=smoothstep(vec2(.0),vec2(.044),min(xy,1.-xy));
   usable*=fade.x*fade.y*step(.0,h.w)*(1.-smoothstep(.752,1.,k/extent.w));
   float live=smoothstep(.03,.187,k)*(1.-smoothstep(.83,1.34,k/extent.w));
   vec3 mirror=reflectedLight.indirectSpecular*.63;
   float dEdge=1.-smoothstep(.009,.154,crossing.y);
   float dust=clamp(.294+.253*sin(crossing.x*15.782+crossing.y*1.56)+.24*cos(crossing.x*51.21+crossing.y*2.84),.0,1.);
   if(usable>.0001){
     // Insulated units flex slightly between their frame and transom. Trace
     // the faint inner reflection with the refracted angle at the rear pane.
     vec2 cyc=crossing*vec2(4.242,2.162);
     vec2 bow=.00039*vec2(sin(cyc.x+.18*sin(cyc.y)),cos(cyc.y+.15*cos(cyc.x)));
     vec2 sep=vec2(dot(pcDir.xz,side),-pcDir.y)*(.034/(max(1.3,k)*sqrt(1.249+mu*mu)));
     vec2 uv=xy+bow;
     float blur=clamp(log2(pcPixels*(.00066+.00049*dust+.00086*dEdge)),.0,1.356);
     vec3 primary=textureLod(pcMap,uv,blur).rgb;
     vec3 echo=textureLod(pcMap,uv+sep,blur+.515).rgb;
     mirror=mix(mirror,mix(primary,echo,.112*mu),usable);
   }
   float graz=pow(1.-mu,5.);
   float factor=mix(finish.z,.901,graz);
   float trans=mix(finish.x,finish.y,pcNight)*exp(-.083*(1./vlens-1.))*(1.-.953*graz);
   float a=1.-trans;
   vec3 front=mirror*factor*vec3(.836,.998,.959)+vec3(.0026,.0041,.0052)*(1.-pcNight)*(.74+.26*dust);
   front+=min(reflectedLight.directSpecular,vec3(1.41))*.127;
   front+=vec3(.017,.016,.013)*dust*dEdge;
   // At the far edge of the plane use the precomputed room reflections.
   front=mix(outgoingLight*a,front,.92*(.542+.458*usable));
#ifdef IRON_PANE
   // Approximate the residual blue-green tint by a path through two panes.
   vec3 e=exp(-vec3(.291,.078,.107)/max(vlens,.26));
   vec3 veil=mirror*vec3(.668,.853,.724)*factor;
   vec3 silver=min(reflectedLight.directSpecular,vec3(1.77))*.098;
   vec3 scattering=vec3(.018,.034,.026)*(.93+.191*dust)*(1.-pcNight);
   vec3 dry=clamp(outgoingLight,vec3(.0),vec3(.8))*e*.122;
   front=mix(dry,veil,.52+.48*usable)+silver+scattering;
   front+=vec3(.011,.013,.011)*dEdge*(1.-pcNight);
#endif
   outgoingLight=mix(outgoingLight,front/max(.035,a),live);
   diffuseColor.a=mix(diffuseColor.a,a,live);
   break;
  }
 }
`;
export function glazing(materials,panels,{iron=false}={}){
 const axes=[],sizes=[],coats=[],remove=[];
 for(let [a,b,y,Y,r,day=.204,night=.591,power=.147,gap=.128] of panels){
  const dx=b[0]-a[0],dz=b[1]-a[1],w=Math.hypot(dx,dz);
  axes.push(new T.Vector4((a[0]+b[0])*.5,(a[1]+b[1])*.5,-dz/w,dx/w));
  sizes.push(new T.Vector4(y,Y-y,w*.5,r));
  coats.push(new T.Vector4(day,night,power,gap));
  remove.push(polishedWall(a,b,y,Y,r));
 }
 const n=panels.length;
 for(const m of new Set(materials)){
  if(!m?.isMeshStandardMaterial||!m.transparent)continue;
  const previous=m.onBeforeCompile,ck=m.customProgramCacheKey();
  m.customProgramCacheKey=()=>ck+'-laminated-'+n+'-'+Number(iron);
  m.onBeforeCompile=function(s,r){
    previous.call(this,s,r);
    if(s.uniforms.pcMap)return;
    Object.assign(s.uniforms,{pcLive:planar.wall,pcClip:planar.view,pcPixels:planar.diam,pcMap:planar.tex,pcNight:U.night,
      pcAxis:{value:axes},pcSize:{value:sizes},pcCoat:{value:coats}});
    s.fragmentShader=`uniform vec4 pcLive,pcAxis[${n}],pcSize[${n}],pcCoat[${n}];
uniform mat4 pcClip;
uniform float pcPixels,pcNight;
uniform highp sampler2D pcMap;
`+s.fragmentShader.replace('#include <opaque_fragment>',coat.replace('PANEL_COUNT',''+n).replace('#ifdef IRON_PANE',iron?'#if 1':'#if 0')+'\n#include <opaque_fragment>');
  };
  m.needsUpdate=true;
 }
 return ()=>remove.forEach(f=>f());
}
