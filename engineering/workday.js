// Closed offices only. A projected aperture clips direct sun and its penumbra
// against the real pane proportions, jambs and a partially lowered blind.
// At dusk, ceiling battens turn on before the main sky becomes dark.
const scheduleCode=`
varying vec3 scDeskSun;
uniform vec4 scWork;
float officeOn(float noise){
   return smoothstep(1.-scWork.x-.012,1.-scWork.x+.012,noise);
}
float throughSash(vec3 pos,float sill,vec2 size,float blind,float seed,float pix){
   float cosine=scDeskSun.z;
   float path=max(pos.z,0.)/max(.034,cosine);
   vec2 opening=pos.xy+path*scDeskSun.xy;
   float radius=clamp(.00465*path+pix*.614+.008,.009,.22);
   float dx=.5*size.x-.099-abs(opening.x);
   float dy=min(opening.y-sill-.076,sill+size.y-.124-opening.y);
   float fin=size.y>=2.47?.46:.391;
   float cutoff=sill+size.y-fin*max(0.,scDeskSun.y)/max(.061,cosine);
   dy=min(dy,cutoff-opening.y);
   float beam=smoothstep(-radius,radius,min(dx,dy));
   float x=abs(opening.x),bar=x;
   if(size.x>3.49)bar=min(bar,abs(x-.311*size.x));
   beam*=.082+.918*smoothstep(.038-radius,.051+radius,bar);
   float shade=step(.722,seed)*smoothstep(blind-radius,blind+radius,opening.y);
   return beam*(1.-.88*shade)*smoothstep(.053,.419,cosine);
}
`;
const expose=`
   float widthScale=smoothstep(1.63,3.61,apertureSize.x);
   float slide=sill+(1.-.714*seed)*apertureSize.y;
   float white=min(1.,warmth*.719+.128*other);
   vec3 fixture=mix(vec3(1.,.763,.277),vec3(1.,1.001,.593),white);
   float distanceGain=.146+.669*exp(-.491*depth);
   float spread=.764+.359*officeHash(148.41*id-.257);
   float broad=.427+.648/(1.+dot(fromLamp,fromLamp)*.916);
   // A divided sky and floor term stops distant offices looking self-lit by day.
   vec3 daylight=base*distanceGain*ambient*vec3(.191,.214,.226)*scWork.w;
   if(scWork.z>.002&&scDeskSun.z>.025&&depth>.001){
     float direct=throughSash(mark,sill,apertureSize,slide,id,pix);
     float cosine=abs(mark.y)<.08?scDeskSun.y:
        abs(mark.y-h)<.11?.037:abs(a)<.024?abs(scDeskSun.x):scDeskSun.z;
     daylight+=base*direct*scWork.z*vec3(1.,.872,.672)*(.071+.671*max(cosine,.0));
   }
   float occupation=officeOn(other)*glass;
   float pool=clamp(ambient*(.861+.142*widthScale),.0,1.);
   float power=scWork.y*occupation*spread;
   float bounce=.083*smoothstep(.395,.0+1.,hit.y/h);
   vec3 lit=daylight+base*.0052+fixture*power*(base*(broad*pool+bounce)+spark*3.84);
   // Thin roller blind with an aluminium hem reflecting the nearest luminaire.
   vec2 blinds=p.xy+.143*ray.xy;
   float rolled=step(.722,id)*smoothstep(slide-pix,slide+pix,blinds.y);
   float weave=(.042*cos(blinds.y*261.)+.033*sin(blinds.x*161.))*focus;
   vec3 blind=mix(vec3(.117,.128,.13),vec3(.145,.136,.125),warmth);
   vec3 fabric=(blind*scWork.w+vec3(.006)+fixture*power*.282)*(1.+weave);
   lit=mix(lit,fabric,rolled*.848);
   lit*=1.-.561*(1.-smoothstep(.003,.034+pix,abs(blinds.y-slide)))*step(.722,id);
`;
const background=`
 float scOn=officeOn(officeHash(124.38*scId+.34));
 float scWarm=officeHash(21.24+scId*31.45);
 vec3 scBeam=mix(vec3(1.,.764,.294),vec3(1.,.994,.553),scWarm);
 float scShine=(.376+.123*scId)*scWork.y;
 float scRow=1.-.32*(1.-smoothstep(.0,.235,scEnd.y));
 vec3 scDistant=vec3(.031,.044,.051)*scWork.w+vec3(.0033,.006,.0071)+
    scBeam*scOn*scShine*scRow;
`;
const soft=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
export function workplace(k,{lights=1,fraction=1,close=19.47,last=23.59}={}){
 const {mat,T,climate}=k;
 const glass=mat.glass,old=glass.onBeforeCompile;
 const sun=climate?.sky?.material?.uniforms?.solarRay??{value:new T.Vector3(0,1,0)};
 const cycle=new T.Vector4(.7,.052,.5,.983);
 const work={get value(){
    if(!climate)return cycle;
    const clock=climate.hour,sy=sun.value.y;
    const cloud=(climate.cloud||0)+(1-(climate.cloud||0))*(climate.rain||0)*.98;
    const open=soft(6.8,8.72,clock)*(1.-soft(close,last,clock));
    const mellow=1.-soft(-.112,.132,sy);
    const occupancy=.091+.634*open+(.239*open+.047)*mellow;
    const lamp=.042+.049*cloud+mellow*(1.638-.378*soft(.113,.221,-sy));
    const day=soft(-.212,.072,sy);
    const sunPower=(1.-.984*cloud)*soft(-.01,.058,sy)*(.56+.33*Math.sqrt(Math.max(0,sy)));
    return cycle.set(Math.min(.979,occupancy*fraction),lamp*lights,sunPower,day);
 }};
 glass.onBeforeCompile=function(s,r){
   old.call(this,s,r);
   s.uniforms.scWork=work;s.uniforms.scSunWorld=sun;
   s.vertexShader='uniform vec3 scSunWorld; varying vec3 scDeskSun;\n'+s.vertexShader
    .replace('scPane=uv;',`scPane=uv;
      scDeskSun=vec3(dot(scSunWorld,roomTangent),scSunWorld.y,dot(scSunWorld,cross(roomTangent,vec3(0.,1.,0.))));`);
   s.fragmentShader=scheduleCode+s.fragmentShader
     .replace(/float caustic=[\s\S]*?(?=return lit\*unpack;)/,expose)
     .replace(/float scOn=smoothstep[\s\S]*?(?=scRooms=mix\(scDistant)/,background)
     .replace('smoothstep(88.,171.,scDistance)','smoothstep(109.,215.,scDistance)')
     .replace('mix(.32,.94,scFront)','mix(.51,1.,scFront)')
     .replace('mix(.069,.229,scId)','mix(.052,.125,scId)')
     .replace('vec3(.016,.038,.054)','vec3(.011,.018,.021)')
     .replace('vec2(.734,.068),vec2(1.165,.087)','vec2(.744,.103),vec2(1.224,.109)');
 };
 glass.customProgramCacheKey=()=> 'workplace-coe-1';
}
