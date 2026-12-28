// Roof plan and pale gravel strips traced against the July 2019 library
// aerial. Metric offsets tie in with the two existing flights and court.
import {D,T,standard,signal} from '../src/base.js';

const paths=[
 [-11.78,63.54,-11.95,54.02],[-11.95,54.02,-23.563,54.02],
 [-23.563,54.02,-23.563,16.19],[-23.563,16.19,-23.079,-12.706],
 [-23.079,-12.706,-8.321,-12.706],[-21.32,30.247,-14.81,30.247],
 [-23.59,30.247,-20.53,30.247],[-17.701,30.247,-17.701,28.18],
 [-14.81,30.247,-2.587,30.247],[-2.587,30.247,-2.587,12.085],
 [-2.587,12.085,-21.179,12.085],[-21.179,12.085,-23.615,12.085],
 [-20.005,12.085,-20.005,-12.77],[-20.005,-4.2,-17.22,-4.2],
 [-2.587,12.085,19.601,12.085],[19.601,12.085,20.893,-11.876]
];

const coating=`
 varying vec2 roofP;
 uniform sampler2D roofGrass,roofPebble,roofSand;
 uniform float roofRain;
 float gravel(vec2 p,vec2 A,vec2 B){
  vec2 d=B-A;return length(p-A-d*clamp(dot(p-A,d)/dot(d,d),0.,1.));
 }
 vec3 plantedRoof(vec2 p,out float glossWet){
   float cone=max(.00001,length(fwidth(p)));
   float edge=1.e4;
   `+paths.map(([x,z,u,v])=>'edge=min(edge,gravel(p,vec2('+x+','+z+'),vec2('+u+','+v+')));').join('\n')+`
   float around=max(abs(p.x-.167)-18.66,abs(p.y+.037)-9.781);
   edge=min(edge,max(.0,around));
   float above=1.-smoothstep(-11.167,-10.869,p.y);
   edge*=1.-above;
   float mortar=1.-smoothstep(.028,.064+cone,abs(edge-.549));
   float slate=1.-smoothstep(.493-cone*.41,.523+cone*.41,edge);
   vec3 fleck=texture2D(roofPebble,p*.947).rgb;
   float mixWet=texture2D(roofSand,p*.206).g;
   float stain=texture2D(roofSand,p*.075+vec2(.187,.319)).g;
   glossWet=roofRain*clamp(.549+mixWet*.717,.32,1.);
   vec3 rock=mix(vec3(.268,.239,.234),vec3(.161,.137,.134),above);
   rock*=.59+fleck*.82+.22*mixWet+.16*stain;
   vec2 crack=abs(fract(p*vec2(.757,.943)+.5)-.5);
   float joint=1.-smoothstep(.001,.004+.47*cone,min(crack.x,crack.y));
   rock*=1.-joint*.6*(1.-smoothstep(.018,.134,cone));
   vec3 s=texture2D(roofGrass,mat2(.838,.546,-.546,.838)*p*.367).rgb;
   vec3 q=texture2D(roofGrass,p*.067+vec2(stain*.25)).rgb;
   vec3 turf=clamp(s*vec3(.91,1.06,.78)+q*vec3(.129,.198,.341),vec3(.032,.057,.015),vec3(.43,.469,.115));
   float yellow=smoothstep(.47,.66,stain+.176*(q.g-.22));
   turf*=mix(vec3(.786,.91,.86),vec3(1.259,1.12,.92),yellow);
   turf*=.689+mixWet*.453+stain*.111;
   float fringe=1.-smoothstep(.5,.92,edge);
   vec3 c=mix(turf*(1.-fringe*.426),rock,slate);
   c=mix(c,vec3(.469,.395,.318)*(.85+.34*mixWet),mortar*(1.-smoothstep(.07,.4,cone)));
   return c*(1.-.33*glossWet);
 }
`;
function pathMaterial(x,z,a){
 const mat=standard('yingxinTurf',0xffffff,.89,.01,{vertexColors:true,side:T.DoubleSide});
 mat.customProgramCacheKey=()=> 'fieldhouse-green-cover';
 mat.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{roofOrigin:{value:new T.Vector2(x,z)},roofX:{value:new T.Vector2(Math.cos(a),-Math.sin(a))},
    roofGrass:{value:D.tex.meadow},roofPebble:{value:D.tex.pebble},roofSand:{value:D.tex.concreteN},roofRain:signal.wet});
  s.vertexShader='varying vec2 roofP; uniform vec2 roofOrigin,roofX;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    vec2 roofLocal=(modelMatrix*vec4(position,1.)).xz-roofOrigin;
    roofP=vec2(dot(roofLocal,roofX),dot(roofLocal,vec2(-roofX.y,roofX.x)));
  `);
  s.fragmentShader=coating+s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    float washed;
    diffuseColor.rgb*=plantedRoof(roofP,washed);
  `).replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    roughnessFactor=.914-.419*washed;
  `);
 }
}
export function gardenRoof(ctx,upper,well,eave){
 const {P,a,roof,sand,k}=ctx,{floor,wall}=k;
 pathMaterial(...P(0,0),a);
 floor([upper,well],roof,'yingxinTurf',{depth:roof-eave,finish:0xffffff,ceiling:0xcbbaa5,rim:sand});
 for(let i=0;i<well.length;i++){
  let A=well[i],B=well[(i+1)%well.length];
  let finish=(A,B)=>{
   wall(A,B,roof+.002,roof+.196,'white',0xd1c2a8,.118,false);
   wall(A,B,roof+.196,roof+.211,'white',0xf5eacc,.146,false);
   wall(A,B,roof-.041,roof+.031,'tint',0x423331,.201,false)
  };
  if(i===3){finish(A,P(-16.209,28.78));finish(P(-19.276,28.78),B)}
  else finish(A,B)
 }
}
