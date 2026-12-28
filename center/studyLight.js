// Two side-by-side discussion rooms facing the glazed return. The narrow
// plaster reveals bounce cool daylight; the painted end walls return their
// ochre or blue colour. Coordinates use the adjoining wall and centre jamb.
const spill = `
 {
  vec3 g=vCWorld-vec3(-167.663,bayLevel+10.,-11.556);
  if(abs(g.x)<4.54&&g.z> -3.867&&g.z<1.86&&g.y>-.036&&g.y<3.469){
   float right=step(.0,g.x);
   float width=mix(4.02,4.384,right);
   float x=abs(g.x);
   float inside=(1.-smoothstep(width-.09,width+.055,x))*(1.-smoothstep(.0,1.856,g.z));
   float day=1.-cNight;
   float skylight=day*(.674+right*.444)*(.771+.229*smoothstep(0.,1.91,g.y));
   float fromSide=(.62+.495*smoothstep(.35,2.87,x))*(.766+.231*max(-cN.x*sign(g.x),.0));
   float depth=.87+.131*smoothstep(-3.7,-.296,g.z);
   vec3 wall=mix(vec3(1.41,1.026,.417),vec3(.546,1.062,1.502),right);
   float reach=1.-smoothstep(.226,2.46,g.z+3.785);
   float finish=mix(.481,1.066,smoothstep(.072,.681,g.y));
   vec3 P=vec3((x<width*.5)?.736:width-.736,3.083,-1.968);
   vec3 A=vec3(x,g.y,g.z);
   vec3 strip=P-A;
   strip.z-=clamp(strip.z,-.744,.744);
   float d=max(.035,dot(strip,strip));
   float incidence=max(0.,dot(strip,vec3(sign(g.x)*cN.x,cN.yz))*inversesqrt(d));
   float fitting=smoothstep(.004,.085,strip.y)*incidence*max(0.,strip.y)*inversesqrt(d)/(.755+d*.259);
   vec3 fill=mix(vec3(.926,.993,1.061),wall,.184+.473*reach)*(.178+.648*skylight*fromSide)*depth*finish;
   fill+=vec3(.949,.967,.992)*(.081+.543*fitting);
   fill+=wall*(.189+.921*skylight)*reach*max(.08,cN.z)*finish;
   float entry=(1.-smoothstep(.32,.78,abs(g.z)))*(.186+.585*skylight)*(.587+.438*max(0.,cN.z));
   fill+=vec3(.886,.926,1.)*entry;
   float skirt=1.-smoothstep(3.073,3.426,g.y);
   float floorLift=.716+.286*smoothstep(.01,.21,g.y);
   outgoingLight+=diffuseColor.rgb*fill*inside*skirt*floorLift*ydIntensity73*vis;
  }
 }
`;
const glass=`
 {
  vec3 g=vCWorld-vec3(-167.663,bayLevel+10.,-11.556);
  if(abs(g.x)<5.3&&g.z> -4.422&&g.z<.387&&g.y>.021&&g.y<3.187){
   float day=1.-cNight;
   float side=smoothstep(3.962,4.469,g.x);
   float high=smoothstep(-.018,2.648,g.y);
   vec3 R=reflect(normalize(vCWorld-cameraPosition),cN);
   // The east return faces the outdoor trees. The room borrows its
   // daylight through two layers of glazing.
   outgoingLight+=vec3(.705,.901,1.)*(.254+.229*high+1.168*side)*day*ydIntensity73;
   diffuseColor.a=mix(diffuseColor.a,.476,.706*side*day);
   // Daylight glances across the laminated front panels.
   float front=(1.-smoothstep(.028,.136,abs(g.z)))*day;
   vec3 stain=mix(vec3(.622,.459,.257),vec3(.307,.534,.811),smoothstep(-2.,2.,g.x));
   outgoingLight+=front*(.194+.078*high)*stain;
   diffuseColor.a=mix(diffuseColor.a,.296,.485*front);
   if(R.y>.092&&cN.z>.53){
    float t=(4.358-g.y)/R.y;
    vec2 q=g.xz+R.xz*t;
    float dist=abs(q.y-clamp(round((q.y-1.703)/2.676),0.,2.)*2.676-1.703);
    float lip=clamp(.012*t+.007,.008,.089);
    float rail=1.-smoothstep(.036-lip,.036+lip,dist);
    float cell=smoothstep(.078,.139,abs(fract((q.x+.195)/2.52)-.5));
    float visible=1.-smoothstep(6.3,8.6,q.y);
    outgoingLight+=vec3(1.69,1.811,1.954)*rail*cell*visible*ydIntensity73;
   }
  }
 }
`;
const walnut=`
 {
  vec3 g=vCWorld-vec3(-167.663,bayLevel+10.,-11.556);
  if(abs(g.x)<2.976&&g.z> -1.147&&g.z<1.714&&g.y>-.036&&g.y<2.415){
   vec2 uv=vec2(g.x+.854*g.z,g.y-.158*g.z);
   float cut=sign(g.x);
   float along=g.y+.179*cut;
   vec4 bark=texture2D(ydWalnut,vec2(.62*uv.x,.233*along))-.5;
   vec2 knots=vec2(.36+.432*cut,1.419+.653*cut);
   vec2 offset=(uv-knots)*vec2(8.5,2.963);
   float r=dot(offset,offset);
   float cutline=sin(5.27*along+cut)*.0062;
   float v=uv.x+.018*bark.g+.024*bark.b+cutline+.053*offset.x*exp(-r);
   vec4 skin=texture2D(ydWalnut,vec2(v*2.864,along*.454))-.5;
   vec4 core=texture2D(ydWalnut,vec2(v*6.061,along*.896))-.5;
   float tick=clamp(.861*skin.b+.638*bark.g+.318*core.a+.176*core.b+.207*core.r,-.52,.53);
   float angle=.41+.589*abs(inverseTransformDirection(normal,viewMatrix).z);
   float stain=(1.014+tick*.982+.167*skin.a-.092*exp(-4.*r))*angle;
   vec3 colour=vec3(.221,.101,.058)*(1.+cut*.035)*stain;
   diffuseColor.rgb=mix(diffuseColor.rgb,colour,.856);
   roughnessFactor=clamp(.524+skin.b*.138+.042*core.g,.288,.72);
  }
 }
`;
export function groupStudyLight(mm,finish,gain=.564){
 if(!finish)return;
 const settings={value:gain};
 for(const type of ['studyGlass','glass','alum','read','desk','textile','carpet','seat','walnut','steel','wood']){
  const m=mm[type];if(!m?.isMeshStandardMaterial)continue;
  const pane=type==='studyGlass'||type==='glass',door=type==='walnut';
  const old=m.onBeforeCompile,key=m.customProgramCacheKey();
  m.onBeforeCompile=function(s,r){
   old.call(this,s,r);
   if(!s.fragmentShader.includes('uniform float bayLevel;'))return;
   s.uniforms.ydIntensity73=settings;
   let hdr='uniform float ydIntensity73;\n';
   if(door){
    hdr+='uniform sampler2D ydWalnut;\n';
    s.uniforms.ydWalnut={value:finish};
    s.fragmentShader=s.fragmentShader.replace('#include <lights_physical_fragment>',walnut+'\n#include <lights_physical_fragment>');
   }
   s.fragmentShader=hdr+s.fragmentShader.replace('#include <opaque_fragment>',(pane?glass:spill)+'\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey=()=>key+'-paired-rooms'+(pane?'glass':door?'door':'surface');
  m.needsUpdate=true;
 }
 return settings;
}
