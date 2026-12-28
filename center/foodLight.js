// At low eye levels the white ceiling bars are the most prominent feature
// in the tables' lacquer. Cast the reflected sight line onto the actual
// ceiling plane, clipping at the stair and at the east–west grid joint.
const finish=`
 vec3 eatRay=reflect(normalize(vCWorld-cameraPosition),cN);
 if(eatRay.y>.026&&cN.y>.41){
  float tEat=(3.393+YGROUND-vCWorld.y)/eatRay.y;
  vec2 atCeil=vCWorld.xz+eatRay.xz*tEat;
  vec2 P0=vec2(-170.46,38.53),ceAxis=normalize(vec2(-42.76,23.19));
  vec2 e=vec2(dot(atCeil-P0,ceAxis),dot(atCeil-P0,vec2(-ceAxis.y,ceAxis.x)));
  bool side=atCeil.x>-223.04&&(atCeil.y>41.951||atCeil.x>-200.208);
  vec2 q=side?e:atCeil-vec2(-258.,23.5);
  float du=abs(fract(q.x/2.46+.5)-.5)*2.46;
  float west=abs(fract((q.y-1.6)/2.58+.5)-.5)*2.58;
  float east=min(abs(q.y-1.15),min(abs(q.y-3.65),abs(fract((q.y-7.2)/2.5+.5)-.5)*2.5));
  float dv=side?east:west;
  float edge=side?min(q.x-.68,min(q.y-.13,12.81-q.y)):min(q.x-.633,min(q.y-3.3,37.-q.y));
  float soft=min(1.24,.063+tEat*BLUR)+min(.58,fwidth(dv)*.4);
  float stripe=(1.-smoothstep(.00,.18+soft,dv))*(1.-smoothstep(.28,.625+soft,du));
  float fade=smoothstep(-.1,.32,edge)*(1.-smoothstep(10.,26.,tEat));
  float fresnel=.107+.36*pow(1.-clamp(dot(cN,normalize(cameraPosition-vCWorld)),0.,1.),4.);
  float lacquer=stripe*fade*(.21+.86*fresnel)/(.53+soft*2.);
  outgoingLight+=vec3(.918,.945,.987)*lacquer*COAT*(1.+.072*cNight);
 }
 #include <opaque_fragment>
`;
export function mealLight(k){
 if(k.rawBake||!k.bakedTextures)return;
 for(const [name,intensity,width]of [['merbau',.683,.048],['woodBend',.338,.071],['mealTile',.199,.088]]){
  let m=k.mm[name];if(!m)continue;
  const base=m.onBeforeCompile,tag=m.customProgramCacheKey();
  m.customProgramCacheKey=()=>tag+'-meal-'+name;
  m.onBeforeCompile=(s,r)=>{
   base.call(m,s,r);
   s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',finish.replace('YGROUND',k.ground.toFixed(4)).replace('COAT',intensity.toFixed(4)).replace('BLUR',width.toFixed(4)));
  };
 }
}
