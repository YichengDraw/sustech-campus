import {T,D,col,signal as U,TAU,rng,smooth,clamp} from '../src/base.js';
import {Soup} from '../src/geom.js';
import {y0,mat} from './site.js';

// Stone paths between the steps, doors and banyan are level. Only the verge
// and wooded bank behind the house rise. The shape off camera is inferred.
const paths=[
 [[-13.86,2.18,1.96],[-11.369,3.93,1.023],[-9.16,5.505,1.147],[-6.62,6.046,1.558],[-2.181,6.12,1.357],[2.876,5.428,1.396],[6.49,4.281,1.234],[11.328,3.208,1.073],[13.201,2.354,1.14],[13.078,-.771,1.207],[5.77,-1.973,1.017],[3.47,-3.727,1.035],[-5.37,-2.621,1.053],[-8.552,-1.672,1.116],[-11.549,.081,.836],[-13.86,2.18,1.579]],
 [[-6.3,6.27,1.36],[-6.2,4.52,1.64],[-1.687,4.7,1.283],[3.8,3.82,1.068],[3.951,2.409,.637]],
 [[3.647,2.503,.392],[12.188,1.362,.417]]
];
function rect(u,v,x0,x1,z0,z1){
 return Math.hypot(Math.max(0,x0-u,u-x1),Math.max(0,z0-v,v-z1))
}
function ell(u,v,x,z,a,b){
 const d=(u-x)/a,e=(v-z)/b;
 return Math.exp(-d*d-e*e)
}
function bank(u,v){
 let d=1e2;
 for(let line of paths)for(let j=1;j<line.length;j++){
  const [x,z,w]=line[j-1],[q,s,t]=line[j],a=q-x,b=s-z;
  const k=clamp(((u-x)*a+(v-z)*b)/(a*a+b*b),0,1);
  d=Math.min(d,Math.hypot(u-x-a*k,v-z-b*k)-w-(t-w)*k)
 }
 const apron=Math.min(rect(u,v,-7.282,-1.699,-.875,4.683),rect(u,v,-1.7,3.99,1.974,3.859),rect(u,v,-2.054,2.054,-1.975,1.973));
 const roots=Math.hypot(u+8.78,v-2.68);
 d=Math.min(d,apron-.483,roots-1.032);
 const n=.115*Math.sin(u*2.427+v*.677)+.131*Math.cos(.783*u-1.971*v)+.079*Math.sin(u*1.339-v*4.131);
 const edge=d+n;
 const rise=.061+.82*ell(u,v,-10.02,-6.31,4.58,4.57)+1.461*ell(u,v,7.2,-10.63,7.381,5.88)+.737*ell(u,v,16.346,.431,4.231,4.25)+.279*ell(u,v,4.269,11.39,4.865,2.9);
 const y=smooth(-.37,.437,edge)*(.041+n*.032)+rise*smooth(.014,2.827,d)+.052*smooth(.4,2,d)*Math.sin(.727*u+1.83*v);
 const ao=clamp(.977-.367*Math.exp(-Math.max(0,apron)*3.55)-.274*Math.exp(-Math.abs(roots-.521)*1.151)-.219*ell(u,v,4.43,-.732,3.913,3.79)-.159*ell(u,v,7.275,2.26,4.21,.561)-.22*ell(u,v,-10.17,-3.373,2.27,1.85),.391,1);
 return [edge,y,ao]
}
const A=-35.133,B=-5.587,V=51.42,N=75.35;
function surface(u,v,q,t){
 const [d,h,ao]=bank(u,v),w=Math.min(q-A,B-q,t-V,N-t);
 return [d,h*smooth(.114,2.23,w),ao*(.76+.24*smooth(.051,.855,w)),w]
}
export const courtProfile=surface;
function world(S,u,v){
 const [x,z]=S.old.xy(u,v),dx=x-S.west.x,dz=z-S.west.z,c=Math.cos(S.west.a),s=Math.sin(S.west.a);
 return [x,z,c*dx-s*dz,-s*dx-c*dz]
}
export function verge(S,u,v){
 const [x,z,q,t]=world(S,u,v);
 return surface(u,v,q,t)[1]
}
function paving(){
 const m=mat('旧屋 · 石径与草岸',0xffffff,{vertexColors:true,map:D.tex.concrete,normalMap:D.tex.concreteN,normalScale:new T.Vector2(.361,.361),side:T.DoubleSide});
 m.onBeforeCompile=s=>{
  s.uniforms.walkWet=U.wet;s.uniforms.turfAtlas={value:D.tex.meadow};s.uniforms.stoneAtlas={value:D.tex.stone};s.uniforms.walkDark=U.night;
  s.vertexShader='varying vec2 yardXZ;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n yardXZ=position.xz;');
  s.fragmentShader='varying vec2 yardXZ; uniform sampler2D turfAtlas; uniform sampler2D stoneAtlas; uniform float walkWet; uniform float walkDark;\n'+s.fragmentShader;
  s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','').replace('#include <map_fragment>',`
   vec2 local=mat2(.9998899,-.0148395,.0148395,.9998899)*(yardXZ-vec2(-27.64,62.74));
   float stone=texture2D(stoneAtlas,local*.784).g;
   vec3 grit=texture2D(map,local*2.426).rgb;
   float coarse=texture2D(map,local*.279).r;
   float patchTone=texture2D(turfAtlas,local*.127).g;
   vec3 turf=texture2D(turfAtlas,local*.841).rgb;
   float edgeY=vColor.r+(grit.g-.116)*1.124+(coarse-.143)*.839;
   float rooted=smoothstep(-.039,.187,edgeY);
   vec2 course=local/vec2(.618,.349);
   vec2 da=max(fwidth(course),vec2(.00001));
   course+=vec2(mod(floor(course.y),2.)*.487+.025*(coarse-.145),.021*(coarse-.142));
   vec2 idx=floor(course);
   float jitter=fract(sin(dot(idx,vec2(1.51211,41.412)))*741.48);
   vec2 gap=abs(fract(course+.5)-.5);
   vec2 seam=1.-smoothstep(vec2(.0001),vec2(.009,.013)+da*.509,gap);
   float crack=max(seam.x,seam.y)*(1.-smoothstep(.116,.693,max(da.x,da.y)));
   float moss=1.-smoothstep(.042,.713,-edgeY+coarse-.1);
   vec3 rock=mix(vec3(.284,.271,.23),vec3(.405,.39,.364),jitter)*(.285+grit.g*1.938+coarse*1.652+stone*5.863);
   rock*=1.-.483*crack;
   rock=mix(rock,vec3(.118,.14,.043)*(.43+patchTone*2.22),moss*.68);
   vec3 groundcover=turf*vec3(.383,.827,.482)*(.451+patchTone*2.124);
   groundcover=mix(vec3(.136,.094,.042)*(.51+grit.g*3.71),groundcover,smoothstep(-.015,.412,edgeY));
   float rain=walkWet*clamp(.436+coarse*2.7+stone*3.54,.521,1.);
   diffuseColor.rgb=mix(rock,groundcover,rooted)*vColor.g*(1.-rain*.257);
   `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=mix(.841,.146,rain*(1.-rooted*.747));')
   .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    vec2 doorDistance=local-vec2(-5.847,4.947);
    vec2 entryDistance=local-vec2(2.341,4.131);
    float wash=.113/(.81+dot(doorDistance,doorDistance))+.086/(.743+dot(entryDistance,entryDistance));
    totalEmissiveRadiance+=walkDark*diffuseColor.rgb*vec3(1.,.593,.274)*wash;
   `);
 };
 m.customProgramCacheKey=()=> 'old-yard-soil-1';return m
}
export function terrace(S){
 const {old:F,west:W,group,extra,box,b,n,materials,colliders}=S;
 // A single indexed mesh supplies the walking grade and the rendered surface.
 const mesh=new Soup(),nw=92,nd=74,c=Math.cos(F.a),s=Math.sin(F.a);
 for(let j=0;j<=nd;j++)for(let i=0;i<=nw;i++){
  const q=A+(B-A)*i/nw,t=V+(N-V)*j/nd,[x,z]=W.xy(q,-t);
  const dx=x-F.x,dz=z-F.z,u=c*dx-s*dz,v=s*dx+c*dz;
  const [edge,offset,ao]=surface(u,v,q,t),k=j*(nw+1)+i;
  mesh.p.push(x,F.y+offset,z);mesh.uv.push(u*.863,v*.863);mesh.c.push(edge,ao,0);
  if(i<nw&&j<nd)mesh.i.push(k,k+1,k+nw+1,k+1,k+nw+2,k+nw+1);
 }
 const g=mesh.toGeo();g.deleteAttribute('normal');g.computeVertexNormals();
 const yard=new T.Mesh(g,paving());yard.receiveShadow=true;yard.name='旧屋 · 石板与林坡';group.add(yard);colliders.push({mesh:yard});
 // A creeping verge, leaf litter and tufts break the meeting line of grass and rock.
 const r=rng(94026),fine=new Soup();
 for(let j=0;j<3958;j++){
  const q=A+(B-A)*r(),t=V+(N-V)*r(),[x,z]=W.xy(q,-t);
  const dx=x-F.x,dz=z-F.z,u=c*dx-s*dz,v=s*dx+c*dz;
  const [edge,h,ao,w]=surface(u,v,q,t);if(w<.18)continue;
  const at=(a,d,y)=>[x+a,F.y+h+y,z+d];
  if(edge>.115&&r()<.34+.18*Math.cos(2*u-3*v)){
   const scale=.05+r()*.126,phi=TAU*r(),tilt=r()-.5;
   for(let k=0;k<6;k++){
    let a=phi+2.39996*k,dc=Math.cos(a),ds=Math.sin(a),len=scale*(.581+.841*r()),spread=.017+.037*r();
    const tint=col(k%3===0?0x739136:k%3===1?0x426029:0x667c32).multiplyScalar((.569+r()*.759)*ao);
    fine.tri(at(dc*spread-ds*.011,ds*spread+dc*.011,-.031),at(dc*spread+ds*.011,ds*spread-dc*.011,-.031),at(dc*len*.689+tilt*.07,ds*len*.714,len),tint)
   }
  }else if(edge<.482&&edge>-1.978&&r()<.635&&!(u>-7.45&&u<4.043&&v<4.68&&v>-2.143)){
   if(Math.hypot(u+8.78,v-2.68)<1.27)continue;
   let a=r()*TAU,dc=Math.cos(a),ds=Math.sin(a),len=.035+.064*r(),span=.011+.016*r();
   const left=at(-dc*len*.49,-ds*len*.49,.009),right=at(dc*len*.64,ds*len*.64,.007),top=at(.002,0,.015);
   let tone=col([0xba883f,0xaf642e,0x836431,0x868245,0xce9b52][Math.floor(r()*5)]).multiplyScalar(ao*(.814+r()*.32));
   for(let k of [-1,1]){
    let tip=at(k*ds*span,-k*dc*span,.006);
    fine.tri(left,top,tip,tone);fine.tri(top,right,tip,tone.clone().multiplyScalar(.814))
   }
  }
 }
 extra.add(fine.toMesh(mat('旧村 · 散叶和狗牙根',0xffffff,{vertexColors:true,side:T.DoubleSide}),false,true));
 // The raised back of the terrace reads as a wooded slope in the southern view.
 for(let [x,z,type,ht,width] of [[11.92,-6.95,1,8.87,.833],[14.05,-3.889,0,6.18,.983],[7.171,-11.181,2,9.071,1.303],[-3.1,-12.76,1,10.31,1.174],[-12.51,-2.841,2,3.611,.815],[.521,-15.17,0,7.02,1.281]]){
  let [a,y,d]=F.at(x,z,verge(S,x,z)-.064);S.extraTrees.push([a,d,type,ht,width,y,true])
 }
 for(let [u,v,len,w,size] of [[5.45,-5.957,7.17,2.93,1.246],[-10.25,-3.876,2.446,1.519,.841],[-3.684,-6.217,4.752,1.702,.883],[14.989,-.926,1.03,2.496,.896],[6.069,9.915,4.49,2.671,.488],[1.01,9.42,3.511,1.731,.394],[-7.216,-8.39,2.179,2.089,.951]]){
  for(let j=0;j<Math.floor(6+3.4*len*w);j++){
   const a=TAU*r(),d=Math.sqrt(r()),x=u+Math.cos(a)*d*len,z=v+Math.sin(a)*d*w;
   const [xx,zz,q,t]=world(S,x,z),[edge,h,ao,border]=surface(x,z,q,t);
   if(edge<.567||border<.476||Math.hypot(x+8.78,z-2.68)<1.65)continue;
   const s=size*(.492+r()*.727)*(1-.3*d);
   S.extraTrees.push([xx,zz,5,s,.883+r()*.777,F.y+h-.067,false])
  }
 }
}
