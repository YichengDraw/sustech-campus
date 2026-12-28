// Deck sections and bearing positions are model dimensions. The external
// profile follows the two rows of reference panoramas kept in refs/.
import {T,D,addBox,standard,signal as U} from '../../src/base.js';
import {Soup} from '../../src/geom.js';
import {shadeDeck} from './shade.js';

function finish(baked=false){
 const name=baked?'桥梁 · 现浇梁底':'桥梁 · 灰色柱墩';
 if(D.mats[name])return D.mats[name];
 const m=standard(name,0xffffff,.85,.017,{vertexColors:baked,side:baked?T.DoubleSide:T.FrontSide});
 m.onBeforeCompile=s=>{
   s.uniforms.concreteSample={value:D.tex.concrete};
   s.uniforms.rainFilm=U.wet;
   s.vertexShader='varying vec3 bridgePoint;\n'+s.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      vec4 qPier=vec4(transformed,1.);
      #ifdef USE_INSTANCING
         qPier=instanceMatrix*qPier;
      #endif
      bridgePoint=(modelMatrix*qPier).xyz;
   `);
   s.fragmentShader='varying vec3 bridgePoint;uniform sampler2D concreteSample;uniform float rainFilm;\n'+s.fragmentShader
   .replace('#include <map_fragment>',`
      vec3 q=bridgePoint;
      vec3 n=abs(normalize(cross(dFdx(q),dFdy(q))));
      n*=n;
      float fine=dot(n,vec3(texture2D(concreteSample,q.zy*.71).r,
                          texture2D(concreteSample,q.xz*.71).r,
                          texture2D(concreteSample,q.xy*.71).r));
      float bleed=texture2D(concreteSample,vec2(q.x+q.z*.83,q.y*.087)).r;
      float grit=texture2D(concreteSample,q.xz*.381+q.y*.042).g;
      float splash=q.y-18.5+(grit-.109)*1.147+(fine-.147)*.68;
      float tide=1.-smoothstep(.066,.302,splash);
      float tonalPatch=clamp(.29+fine*3.28+bleed*1.063+grit*.645,.48,1.272);
      float salt=1.-smoothstep(.009,.048,abs(splash-.253));
      diffuseColor.rgb*=tonalPatch*mix(vec3(1.),vec3(.367,.405,.323),tide);
      diffuseColor.rgb*=(1.+.128*salt)*(1.-rainFilm*.16);
   `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor-=.149*tide+.148*rainFilm;');
 };
 m.customProgramCacheKey=()=>'river-aggregate-v2';
 return m
}
function support(m,u,v,w,r,ribs,depth){
 const {a,b,p,level}=m,mat=finish();
 let span=w*.32-.21;
 let cap=Math.min(...ribs.map(s=>p(u,s,-depth-.173)[1]));
 // Discrete elastomeric pads sit between the longitudinal beams and crosshead.
 b.box(mat,...level(u,v,cap-.183),1.211,.366,w*.932,a,0xb7b6aa);
 b.box(mat,...level(u,v,cap-.389),.995,.066,w*.876,a,0x9c9d8f);
 for(let s of ribs){
   let top=p(u,s,-depth+.017)[1];
   const at=h=>level(u,s,h);
   b.box(mat,...at(cap+.037),.836,.085,.601,a,0xa7a798);
   b.box('darkMetal',...at(cap+.092),.722,.03,.554,a);
   b.box('ink',...at((cap+.095+top)*.5),.595,top-cap-.093,.445,a,0xffffff,false,false);
   b.box('darkMetal',...at(top-.031),.727,.041,.548,a);
 }
 for(let side of [-1,1]){
   let t=v+side*span;
   let at=y=>level(u,t,y),bottom=16.38,top=cap-.268,h=top-bottom;
   let centre=at(bottom+h*.5);
   b.disk(mat,...centre,r,h,0,0xbdbcae,16);
   b.disk(mat,...at(top-.328),r*1.011,.429,0,0xb2b1a7,16,true,1.389);
   b.disk(mat,...at(top-.589),r*1.023,.039,0,0x8f9088,16,false);
   b.disk(mat,...at(18.227),r*1.349,.707,0,0x999682,16);
   b.disk(mat,...at(18.602),r*1.343,.047,0,0xb1aa92,16,false,.875);
   b.disk(mat,...at(19.263),r*1.006,.013,0,0x8d8e81,16,false);
   D.colliders.push({center:centre,cylinder:[h,r],group:'pier'});
 }
 addBox(...level(u,v,cap-.183),1.211,.366,w*.932,a,{group:'pier'});
}

// Extruded cross-sections follow the real camber and crossfall rather than a
// level box intersecting the lower traffic lane. Over the walk-through the
// girders taper back to a shallow slab, leaving the lower ceiling unobstructed.
export function underside(m,opening=null){
 const {b,p,L,r}=m;
 const foot=r.k==='533170956',bike=r.k==='1213988788',north=r.k==='533171045';
 const start=foot?-.285:.12,end=foot?L+8.634:L-.12;
 const center=foot||bike?0:.84,width=foot?5.81:bike?3.145:9.079;
 const left=center-width*.5,right=center+width*.5;
 const ribs=foot?[-1.66,1.66]:bike?[0]:[-1.979,.455,2.774,4.056];
 const stations=foot?[10.54,31.4]:bike?[50.187,69.056]:north?[31.062,54.265]:[20.763,43.679];
 const slab=foot?.719:bike?.507:.777,depth=foot?1.107:bike?.794:1.14,flange=bike?.369:.298;
 const skin=new Soup(),n=Math.ceil((end-start)/1.142);
 function factor(u,v){
   if(!opening)return 1;
   let reach=foot||bike||north?2.93:4.03;
   const k=Math.abs(u-opening(v))-reach;
   return Math.max(0,Math.min(1,k/2.809));
 }
 function section(u){
   const roof=(v,d)=>p(u,v,-.116-(d-.116)*factor(u,v));
   const a=(v,d,c)=>[roof(v,d),c];
   const row=[[p(u,left,-.039),0xc2bcae],a(left,slab*.588,0xb7b1a2),
    a(left+.107,slab*.711,0x9f998b),a(left+.46,slab*.711,0xb8b4a9),
    a(left+.632,slab,0x969487)];
   for(let v of ribs){
     row.push(a(v-flange-.065,slab,0x75746a),a(v-flange,depth-.039,0x908c80),
       a(v-flange+.04,depth,0x999488),a(v+flange-.04,depth,0x878574),
       a(v+flange,depth-.039,0x7f7c71),a(v+flange+.065,slab,0x99968b));
   }
   row.push(a(right-.632,slab,0xaba79a),a(right-.46,slab*.711,0x9d998c),
     a(right-.107,slab*.711,0xbbb7a7),a(right,slab*.588,0xc3bfb4),[p(u,right,-.039),0xffffff]);
   return row;
 }
 let prev=section(start);
 for(let k=1;k<=n;k++){
   const u=start+(end-start)*k/n,cur=section(u);
   for(let j=0;j<cur.length-1;j++){
     skin.quad(prev[j][0],cur[j][0],cur[j+1][0],prev[j+1][0],cur[j][1]);
   }
   prev=cur;
 }
 b.group.add(skin.toMesh(finish(true),true));
 for(let u of stations)support(m,u,center,width,foot?.436:bike?.329:.482,ribs,depth);
 if(foot)shadeDeck(m.xy(-.285,0),m.xy(end,0),6.304,3.067);
 if(north)shadeDeck(m.xy(18,-2.02),m.xy(85,-2.02),23.1,2.81);
 // A set-back conduit and small drain holes give the outside fascia scale.
 const trims=new Soup();
 for(let s of (foot||bike?[-1,1]:[1])){
   const v=s<0?left+.342:right-.342;
   const lo=foot?.04:bike?43.02:north?27.79:14.992;
   const hi=foot?40.09:bike?76.03:north?66.15:52.257;
   const count=Math.ceil((hi-lo)/3.071),w=(hi-lo)/count;
   const at=(u,d,h)=>p(u,v+s*d,-.116-(slab*.711-.116+h)*factor(u,v));
   for(let k=0;k<count;k++){
     let u=lo+w*k,t=u+w;
     if(factor(u,v)<.9||factor(t,v)<.9)continue;
     b.rod('tint',at(u,0,.072),at(t+.008,0,.072),.051,0x817f73,8,1,false);
     b.rod('tint',at(u,0,.072),at(u+.106,0,.072),.061,0x4e5350,8,1,false);
     b.beam('darkMetal',at(u,.104,-.001),at(u,.104,.147),.031,.037,0xffffff,false);
     b.beam('darkMetal',at(u,.12,.144),at(u,-.102,.144),.031,.035,0xffffff,false);
     for(let e of [0,.5]){
       let f=u+w*e,d=.343;
       const Q=(t,h)=>p(t,v+s*d,h);
       trims.quad(Q(f,-.114),Q(f+.017,-.114),Q(f+.017,-slab*.573),Q(f,-slab*.573),0x7d7f76);
     }
   }
 }
 if(trims.i.length)b.group.add(trims.toMesh(finish(true),false));
}
