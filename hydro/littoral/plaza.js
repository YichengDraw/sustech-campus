// 2022-04, north-facing panoramas 594/595 on Lixin Road. Ground axes are
// constrained independently by the two surveyed edges, road and lake.
import {T,D,H,lerp,smooth,addBox,standard,signal as U} from '../../src/base.js';
import {Batch,Soup} from '../../src/geom.js';
import {anniversary,gradeWarning} from './torch.js';

const origin=[-22.401,-408.473],axisLength=Math.hypot(26.461,33.181);
const c=26.461/axisLength,s=33.181/axisLength;
const uv=([x,z])=>[(x-origin[0])*c+(z-origin[1])*s,(x-origin[0])*s-(z-origin[1])*c];
const xz=(u,v)=>[origin[0]+c*u+s*v,origin[1]+s*u-c*v];
const low=-14.91,high=9.466,kerb=7.358,asphalt=9.547;
const h=(x,z,u,v)=>{
 const road=H(x,z)+.031;
 const taper=smooth(0,1.16,Math.min(u-low,high-u));
 // The raised sidewalk is a flat strip. Do not let the grass verge's
 // steeper crossfall pull a walker sideways over the tactile guide.
 const lip=H(...xz(u,asphalt))+.039;
 const path=Math.max(road,lip-(asphalt-v)*.0062);
 const seat=lerp(road,path,taper*(1.-smooth(asphalt-.035,asphalt+.44,v)));
 return lerp(seat,Math.max(seat,35.568),smooth(asphalt-.405,11.33,v)*taper)
};
const on=(u,v,dy=0)=>{
 const [x,z]=xz(u,v);
 return [x,h(x,z,u,v)+dy,z]
};

function granite(){
 const tile=standard('xinPromenade',0xffffff,.71,.037,{vertexColors:true,side:T.DoubleSide});
 tile.onBeforeCompile=m=>{
  Object.assign(m.uniforms,{paveWet:U.wet,paveGrit:{value:D.tex.concrete},pebbled:{value:D.tex.pebble}});
  m.vertexShader='varying vec3 plankPoint;\n'+m.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n plankPoint=position;');
  m.fragmentShader=`
  varying vec3 plankPoint;
  uniform float paveWet;
  uniform sampler2D paveGrit,pebbled;
  float flagEtch(vec2 uv,float scale){
   float a=dot(uv,vec2(42.753,83.64));
   return fract(328.2*sin(a+sin(a*.235))*scale);
  }
  `+m.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 rel=plankPoint.xz+vec2(22.401,408.473);
   const vec2 run=normalize(vec2(26.461,33.181));
   vec2 q=vec2(dot(rel,run),dot(rel,vec2(run.y,-run.x)));
   float v=q.y,au=q.x;
   bool foot=v<9.547;
   bool border=v<7.487||v>9.471;
   bool cane=abs(v-8.415)<.153;
   float aisle=1.-smoothstep(.118,.126,abs(mod(au+.087,4.802)-2.401));
   vec2 p=foot? vec2((au+.06)/.294,(v-7.365)/.15) : vec2(au/.602,(v-9.547)/.602);
   if(foot&&(!border&&!cane))p.x+=.5*mod(floor(p.y),2.);
   vec2 df=fwidth(p);
   vec2 edgeF=abs(fract(p+.5)-.5);
   vec2 groove=1.-smoothstep(vec2(.0017),vec2(.007)+df*.557,edgeF);
   float joint=max(groove.x,groove.y)*(1.-smoothstep(.016,.369,max(df.x,df.y)));
   float mm=abs(fract((v-8.415)*18.+.5)-.5);
   float bead=(1.-smoothstep(.175,.248,mm))*(1.-smoothstep(.381,.443,abs(fract(p.x)-.5)));
   float fleck=flagEtch(floor(p),.563);
   vec3 stone=texture2D(paveGrit,q*.781).rgb;
   float grout=texture2D(pebbled,q*.679).g;
   float swale=texture2D(paveGrit,plankPoint.xz*.194).g;
   float wet=paveWet*(.68+.3*smoothstep(.11,.376,swale));
   vec3 chip=foot?vec3(.179,.066,.048):mix(vec3(.471,.477,.478),vec3(.123,.127,.135),max(aisle,v<10.721?1.:0.));
   if(foot&&border)chip=vec3(.422,.394,.336);
   if(foot&&cane)chip=vec3(.612,.384,.098)*(.889+bead*.149);
   chip*=.924+.156*fleck;
   chip*=clamp(vec3(.671)+.931*stone+.708*grout,.779,1.26);
   chip*=1.-joint*.456;
   diffuseColor.rgb*=chip*(1.-.403*wet);
  `).replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   roughnessFactor=clamp((foot?.857:.675)+.181*(grout-.21)-wet*.613+joint*.194,.119,.978);
  `);
 };
 tile.customProgramCacheKey=()=>'xin-lake-granite';
 return tile
}

export function promenade({scene,D}){
 const ring=D.g.water.find(k=>k.k==='642817497')?.rings[0];if(!ring)return;
 const a=uv(ring[13]),b=uv(ring[14]),k=uv(ring[15]);
 const edge=u=>{
  const [i,j]=u<b[0]?[a,b]:[b,k];
  return lerp(i[1],j[1],(u-i[0])/(j[0]-i[0]))
 };
 const rail=new Batch('心湖 · 临水步道',new T.Group(),46),deck=new Soup();
 const points=[];
 for(const [lo,hi]of [[low,b[0]],[b[0],high]]){
  const n=Math.ceil((hi-lo)/.308);
  for(let j=0;j<n;j++)points.push(lerp(lo,hi,j/n));
 }
 points.push(high);
 // The visible and walkable surfaces share these vertices, up to and
 // including the radial cuts where the waterfront changes direction.
 let previous;
 for(const u of points){
  const row=[];
  for(let j=0;j<10;j++)row.push(on(u,lerp(kerb,asphalt,j/10)));
  for(let j=0;j<=18;j++)row.push(on(u,lerp(asphalt,edge(u)-.018,j/18)));
  if(previous){
   for(let j=1;j<row.length;j++)
    deck.quad(previous[j-1],row[j-1],row[j],previous[j]);
   const drop=([x,y,z])=>[x,H(x,z)-.054,z];
   deck.quad(previous[0],drop(previous[0]),drop(row[0]),row[0],0x8f8b80);
  }
  previous=row
 }
 const floor=deck.toMesh(granite(),false);
 floor.name='心湖 · 沿立心路的亲水步道';
 scene.add(floor);D.colliders.push({mesh:floor,group:'xinPromenade'});
 const silver=standard('balustradeSatin',0xc2c5bb,.344,.46),wood=standard('lakeHandrail',0xaa7143,.341,.18);
 // Square posts, recessed soles, slim satin-steel pickets and an oiled
 // handrail. The bottom edge follows the top of the existing revetment.
 const bearings=[];
 for(const [l,r]of [[low,b[0]],[b[0],high]]){
  const stone=u=>on(u,edge(u)-.132);
  const [x,y,z]=stone(l),[X,Y,Z]=stone(r);
  const length=Math.hypot(X-x,Z-z),turn=-Math.atan2(Z-z,X-x),cos=Math.cos(turn),sin=Math.sin(turn);
  bearings.push(turn);
  const spans=Math.round(length/1.984),step=length/spans;
  const pos=(d,h=0,n=0)=>[x+d*cos+n*sin,lerp(y,Y,d/length)+h,z-d*sin+n*cos];
  for(let i=0;i<=spans;i++){
   if(i||l===low){
    rail.box(silver,...pos(i*step,.519),.05,1.038,.05,turn,0xeeeeef);
    rail.box(silver,...pos(i*step,.029),.105,.056,.102,turn,0xa6a7a9);
   }
   if(i===spans)break;
   const mid=(i+.5)*step;
   const n=Math.round(step/.119);
   for(let j=1;j<n;j++){
    rail.box(silver,...pos((i+j/n)*step,.528),.018,.845,.02,turn,0xd7d6d3)
   }
   rail.box(silver,...pos(mid,.099),step,.03,.034,turn,0xabb5b3);
   rail.box(silver,...pos(mid,.966),step,.026,.034,turn,0xd5dbdb);
   rail.box(wood,...pos(mid,1.009),step+.006,.059,.072,turn);
   rail.box('concrete',...pos(mid,-.035,-.016),step-.008,.124,.319,turn,0xbabdc0);
   addBox(...pos(mid,.524),step,1.045,.087,turn,{group:'xinRail'})
  }
 }
 const [gx,gz]=xz(-10.99,4.95);
 gradeWarning(rail,[gx,H(gx,gz),gz],-Math.atan2(s,c));
 rail.flush();scene.add(rail.group);
 const u=-8.67,d=edge(u)-.638,center=on(u,d);
 const sign=anniversary(scene,center,bearings[1]);
 return {floor,center,sign,rail,edge,uv,on}
}

