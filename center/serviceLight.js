// The shallow sheen in the 2F ceiling repeats the outside windows.
// Distances are metres. Project a cone onto the three actual window runs
// instead of reflecting a copy of the source photograph or the whole sky.
const declarations=`
 float ydSatinWindow(vec3 p,vec3 ray,vec2 a,vec2 b,float bays){
  vec2 d=b-a;
  float width=length(d);
  d/=width;
  vec2 n=vec2(-d.y,d.x);
  float rate=dot(n,ray.xz);
  if(abs(rate)<.022)return 0.;
  float t=dot(a-p.xz,n)/rate;
  if(t<.014||t>31.)return 0.;
  vec3 q=p+t*ray;
  float x=dot(q.xz-a,d);
  float radius=.019+.056*t;
  vec2 edge=min(vec2(x,q.y-5.134),vec2(width-x,9.385-q.y));
  vec2 softness=smoothstep(-radius,radius,edge);
  float pitch=width/bays;
  float frame=abs(fract(x/pitch-.5)-.5)*pitch;
  float transom=abs(q.y-7.748);
  float clear=1.-min(1.,.048/radius)*exp(-frame*frame/(radius*radius));
  clear*=1.-min(1.,.044/radius)*exp(-transom*transom/(radius*radius));
  float field=fract(.2*(x/pitch-.128));
  float louvre=smoothstep(.32,.501,field)*(1.-smoothstep(.501,.693,field));
  return softness.x*softness.y*clear*(1.-.392*louvre);
 }
`;
const finish=`
 if(cN.y<-.996&&abs(ydY-9.279)<.004&&ydPlan.x< -191.&&ydPlan.y> -40.){
  float weight=smoothstep(-40.,-32.,ydPlan.y)*(1.-smoothstep(-198.,-191.,ydPlan.x));
  vec3 v=normalize(vCWorld-cameraPosition);
  vec3 ray=reflect(v,cN);
  vec2 seam=ydPlan/vec2(1.26,.635);
  vec2 f=fract(seam)-.5;
  float phase=fract(dot(floor(seam),vec2(.731,.363)));
  // A few milliradians of curvature at the hems of individual trays.
  ray.xz+=(.013*f+.008*(phase-.5));
  ray.y+=dot(f,vec2(.013,-.018))+.008*(phase-.5);
  vec2 a=vec2(-217.84,-20.84),b=vec2(-208.09,-34.67),c=vec2(-201.49,-46.38),d=vec2(-209.72,-13.45);
  float ceilingPane=ydSatinWindow(ydPos,ray,a,b,11.);
  ceilingPane+=ydSatinWindow(ydPos,ray,b,c,9.);
  ceilingPane+=ydSatinWindow(ydPos,ray,d,a,7.);
  float sheen=.051+.749*pow(1.-abs(v.y),4.);
  vec3 paint=mix(vec3(.484,.458,.425),vec3(.805,.769,.748),cNight);
  vec3 diffuse=outgoingLight*paint*(.954+.091*phase);
  float sky=ydDay*min(ceilingPane,1.);
  vec3 tint=vec3(.747,.943,1.101)*sky*(.051+.397*sheen);
  outgoingLight=mix(outgoingLight,diffuse+tint,weight);
 }
`;
export function ceilingFinish(s){
 s.fragmentShader=declarations+s.fragmentShader.replace('#include <opaque_fragment>',finish+'\n#include <opaque_fragment>');
}
