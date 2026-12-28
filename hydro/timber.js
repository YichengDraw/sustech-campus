// Outer walk beyond the pool fence. The bend and its two straight
// approaches follow the 2019 aerial, with distance continuous in metres.
import {T,standard,signal as U} from '../src/base.js';
import {line} from '../src/architecture.js';

const wood=`
 varying vec2 pwDeck;
 uniform float pwRain;
 float plankHash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
 }
 float plankWave(vec2 p){
  vec2 q=fract(p);q=q*q*(3.-2.*q);
  vec2 a=floor(p);
  return mix(mix(plankHash(a),plankHash(a+vec2(1.,0.)),q.x),
    mix(plankHash(a+vec2(0.,1.)),plankHash(a+1.),q.x),q.y);
 }
 vec3 weatheredPine(vec2 p,out float wet,out float seam){
  float d=length(fwidth(p));
  vec2 st=vec2(p.x/.133,p.y/2.679);
  float narrow=1.-smoothstep(.054,.206,d);
  float nails=1.-smoothstep(.005,.031,d);
  float offset=plankHash(vec2(floor(st.x),.887))-.5;
  st.y+=.718*offset;
  vec2 key=floor(st);
  vec2 ip=fract(st);
  vec2 rim=min(ip,1.-ip)*vec2(.133,2.679);
  float bevel=min(rim.x,rim.y),seed=plankHash(key);
  float grain=plankWave(p*vec2(27.,1.231));
  float dirt=plankWave(p*vec2(.483,.296));
  float warp=plankWave(p*vec2(9.91,3.87));
  float core=ip.x-.47;
  float knots=length(vec2(core-.15*(grain-.5),abs(ip.y-seed)*12.));
  float fine=plankWave(vec2(p.x*424.+3.1*grain+14.*knots*exp(-2.12*knots),p.y*6.765));
  float age=.298+.437*dirt+.219*warp+.118*grain;
  float wash=1.-smoothstep(.03,.271,p.y);
  seam=(1.-smoothstep(.0017,.0033+.431*d,bevel))*narrow;
  wet=pwRain*clamp(.554+.413*age+.17*wash-.366*seam,.0,1.);
  vec3 hue=mix(vec3(.126,.075,.056),vec3(.097,.083,.077),age);
  hue*=1.+(.671*(seed-.5)+.116*(grain-.5)-.236*exp(-10.8*knots))*narrow+
    (.511*(fine-.5)+.146*(plankHash(floor(p*450.))-.5))*nails;
  hue*=.821+.38*age-.644*seam+.20*narrow*exp(-178.*bevel);
  float peg=length(vec2(rim.x-.026,rim.y-.0495));
  hue=mix(hue,vec3(.049,.044,.041),nails*(1.-smoothstep(.004,.008+d,peg)));
  hue+=.27*nails*(1.-smoothstep(.001,.0035+d,peg));
  return hue*(1.-.217*wet)*(1.-.388*wash);
 }
`;
function finish(){
 const m=standard('poolEdgeWalk',0xffffff,.741,.036,{side:T.DoubleSide,vertexColors:true});
 m.customProgramCacheKey=()=> 'outboard-timber-circle-v1';
 m.onBeforeCompile=s=>{
  s.uniforms.pwRain=U.wet;
  s.vertexShader='varying vec2 pwDeck;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n pwDeck=uv;');
  s.fragmentShader=wood+s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    float pwFilm,pwJoint;diffuseColor.rgb*=weatheredPine(pwDeck,pwFilm,pwJoint);
  `).replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    roughnessFactor=mix(.813,.281,pwFilm)*(1.+.11*pwJoint);
  `);
 }
}
export function timber(k,P,ring,w){
 finish();
 const parts=k.layer('poolEdgeWalk');
 const outer=ring.map(([u,v],i)=>{
   if(i===0)return [u-4.781,v];
   if(i===2)return [u+2.898,v-.849];
   if(i===3)return [u+2.916,v];
   if(i<=16){
    const q=Math.atan2(v-6.059,u-26.815),R=9.497+2.923+q*.118;
    return [26.815+R*Math.cos(q),6.059+R*Math.sin(q)]
   }
   if(i===17)return [u,v+3.572];
   const q=Math.atan2(v-9.662,u+19.23),R=11.03+3.572+(q-Math.PI*.5)*.7697;
   return [-19.23+R*Math.cos(q),9.662+R*Math.sin(q)]
 });
 let offset=0;
 const height=w-.019,top=p=>k.pos(p,height),wrap=i=>i%ring.length;
 for(let i=2;i<ring.length;i++){
   const j=wrap(i+1);
   const a=P(...ring[i]),b=P(...ring[j]),c=P(...outer[j]),d=P(...outer[i]);
   const L=(line(a,b).L+line(d,c).L)*.5,W=(line(a,d).L+line(b,c).L)*.5;
   // Local axis runs from the first inner corner to the next.
   // Reversing corner order for Y-up gives the smooth top face.
   const q=[top(a),top(b),top(c),top(d)];
   parts.quad(...q,0xffffff,L,W,offset,0);
   k.proxy.quad(...q);
   offset+=L;
   k.wall(d,c,height-.101,height+.053,'white',0xd6cab7,.104,true);
   k.wall(d,c,height+.053,height+.068,'white',0xeee3cc,.135,false);
   if(i===2||!j)k.wall(i===2?a:b,i===2?d:c,height-.101,height-.001,'tint',0x67584a,.039,false);
 }
}

