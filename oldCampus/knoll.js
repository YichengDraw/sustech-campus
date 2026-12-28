import {T,D,V,col,TAU,rng,clamp,lerp,smooth,signal as U} from '../src/base.js';
import {Soup} from '../src/geom.js';
import {leaves,crownCard} from '../src/vegetation.js';
import {mat,frame} from './site.js';

// The worn path and the grass bank sit behind the white stone, on the
// side of the cycleway visible in 2022 views 91 and 92 and the June 2025 photo.
const spine=[[-79.79,21.49,.19],[-81.65,24.837,.276],[-82.176,26.921,.283],[-81.723,29.353,.301],[-80.06,30.24,.32],[-78.62,31.57,.306],[-76.951,34.87,.359],[-76.271,37.77,.288],[-74.736,39.06,.303],[-72.842,39.682,.236],[-70.508,39.75,.209],[-67.27,38.43,.171],[-62.407,37.32,.134],[-58.43,35.53,.101],[-51.529,37.49,.097]];
function lineDistance(u,v){
 let d=26;
 for(let j=1;j<spine.length;j++){
  let [a,b,r]=spine[j-1],[x,z,t]=spine[j],dx=x-a,dz=z-b;
  let k=clamp(((u-a)*dx+(v-b)*dz)/(dx*dx+dz*dz),0,1);
  d=Math.min(d,Math.hypot(u-a-k*dx,v-b-k*dz)-lerp(r,t,k))
 }
 return d
}
function bump(u,v,c,d,w,l){
 const dx=(u-c)/w,dz=(v-d)/l,t=Math.max(0,1-dx*dx-dz*dz);
 return t*t*(1.03+.42*(1-t))
}
function height(u,v){
 const d1=bump(u,v,-72.69,39.409,15.376,12.03);
 const d2=bump(u,v,-79.51,43.85,7.86,7.287);
 const d3=bump(u,v,-64.83,39.924,8.257,8.482);
 // Keep the base of the stone and the adjoining paths exactly at the shared ground.
 const lawn=smooth(20.57,21.21,v)*smooth(51.358,48.562,v)*smooth(-88.489,-85.114,u)*smooth(-51.54,-55,u);
 const foot=smooth(2.344,5.518,Math.hypot(u+78.64,v-27.63));
 const grit=Math.sin(.816*u-.47*v)*Math.sin(.992*v+.122*u)*.044+.027*Math.sin(.641*u-.783*v);
 return lawn*(.0249+foot*((d1*2.122+d2*.832+d3*.433)*(1.+grit*.27)+.081+grit))-.019*(1.-lawn)
}
export const hillProfile=(u,v)=>[lineDistance(u,v),Math.max(0,height(u,v))];
function at(S,u,v,h=0){
 const [x,z]=S.west.xy(u,-v);return [x,S.H(x,z)+height(u,v)+h,z]
}
function lawnMat(){
 const m=mat('屋背岭 · 混生草与红土',0xffffff,{vertexColors:true,map:D.tex.meadow,normalMap:D.tex.meadowN,normalScale:new T.Vector2(.43,.43),side:T.DoubleSide});
 m.onBeforeCompile=s=>{
  s.uniforms.earth={value:D.tex.concrete};s.uniforms.greenWet=U.wet;
  s.fragmentShader='uniform sampler2D earth; uniform float greenWet;\n'+s.fragmentShader;
  s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','').replace('#include <map_fragment>',`
   vec2 uGrass=vMapUv;
   vec3 clump=texture2D(map,mat2(.854,.519,-.519,.854)*uGrass*.2821).rgb;
   vec3 straw=texture2D(map,uGrass).rgb;
   vec3 tufts=texture2D(map,uGrass*3.814).rgb;
   float earthTone=texture2D(earth,uGrass*3.572).g;
   float footMark=vColor.r+(clump.g-.219)*.714+(straw.g-.22)*.939+(tufts.g-.222)*.76;
   float trampled=1.-smoothstep(-.168,.16,footMark);
   vec3 soil=mix(vec3(.137,.062,.024),vec3(.427,.264,.132),smoothstep(.024,.228,earthTone))*(.67+tufts.g*1.217);
   vec3 lawn=mix(straw,clump,.241)*(.721+tufts.g*1.261)*mix(vec3(.282,.582,.281),vec3(.561,.855,.487),vColor.b);
   float fading=clamp(.177+.998*(clump.r-.251)+.424*trampled,0.,.872);
   lawn=mix(lawn,lawn*vec3(1.456,.926,.723),fading);
   diffuseColor.rgb=mix(lawn,soil,trampled*.846)*vColor.g*(1.-.281*greenWet);
  `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=mix(.922,.69-.164*trampled,greenWet);');
 };
 m.customProgramCacheKey=()=> 'wubeiling-south-sward';return m
}
function hill(S){
 const s=new Soup(),nx=97,nz=84,base=-88.49;
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
  const u=lerp(base,-51.54,i/nx),v=lerp(20.481,51.358,j/nz),[x,y,z]=at(S,u,v);
  const d=lineDistance(u,v),k=j*(nx+1)+i;
  const ao=1.-bump(u,v,-73.71,37.46,1.793,1.896)*.31-bump(u,v,-82.617,32.247,2.94,2.552)*.312-bump(u,v,-67.4,42.2,2.574,2.422)*.27;
  const grassShade=.489+.227*Math.cos(x*.241+z*.644)*Math.sin(z*.317+.753*x)+.085*Math.cos(v*1.74+u*.632);
  s.p.push(x,y,z);s.uv.push(x*.328,z*.328);s.c.push(d,ao,grassShade);
  if(i<nx&&j<nz)s.i.push(k,k+1,k+nx+1,k+1,k+nx+2,k+nx+1)
 }
 const g=s.toGeo();g.deleteAttribute('normal');g.computeVertexNormals();
 const mesh=new T.Mesh(g,lawnMat());mesh.name='屋背岭南麓 · 坡地与足径';mesh.receiveShadow=true;S.group.add(mesh);S.colliders.push({mesh})
}
function growth(S){
 const r=rng(23062025),grass=new Soup(),flowers=new Soup(),spray=new Soup();
 const {b,n}=S;
 for(let [a,d,h,w,kind,brace] of [[-73.71,37.46,5.157,.723,0,true],[-67.4,42.2,7.28,.714,2,true],[-76.485,45.669,6.641,.966,0,false],[-83.38,43.88,5.419,1.176,1,false],[-61.65,32.62,5.611,.738,2,true],[-59.711,48.72,7.611,.964,1,false],[-70.874,46.19,5.021,.838,0,true]]){
  let [x,y,z]=at(S,a,d);
  S.extraTrees.push([x,z,kind,h,w,y-.061,true]);
  if(brace){
   let latch=[x,y+1.348,z];
   for(let j=0;j<3;j++){
    let t=.27+j*TAU/3,base=at(S,a+.912*Math.cos(t),d+.912*Math.sin(t),-.042);
    n.rod('white',base,latch,.027,0x857c68,7,.84,true)
   }
   for(let h of [.041,.114])n.disk('tint',x,y+1.243+h,z,.129,.048,0,0x504938,9,false)
  }
 }
 for(let i=0;i<2194;i++){
  const u=-86.26+31.333*r(),v=22.32+25.864*r(),d=lineDistance(u,v);
  if(d<.082||height(u,v)<.021||Math.hypot(u+78.64,v-27.63)<2.45)continue;
  if(d>1.787&&r()<.606)continue;
  let [x,y,z]=at(S,u,v),w=.034+.056*r(),h=(.056+.114*r())*(d>.85?1.14:.652);
  for(let k=0;k<4;k++){
   let a=TAU*r(),ux=Math.cos(a),uz=Math.sin(a),cx=x+ux*w,cz=z+uz*w;
   let c=col(k===0?0x72943c:k===1?0x8d923e:0x537638).multiplyScalar(.526+.68*r());
   const tip=[cx+.613*ux*h,y+h*(.62+.581*r()),cz+.61*uz*h];
   grass.tri([cx+.011*uz,y-.038,cz-.011*ux],[cx-.011*uz,y-.038,cz+.011*ux],tip,c)
  }
 }
 // The pink flowering belt and the row of red bushes appear in both panoramas.
 function bush(u,v,rx,rz,h,c,bloom=0,spread=.34){
  const [x,y,z]=at(S,u,v),origin=V(x,y+h*.327,z);
  const num=Math.floor(41+rx*rz*86);
  for(let i=0;i<num;i++){
   let a=i*2.39996,t=r()**.57,dx=rx*t*Math.cos(a),dz=rz*t*Math.sin(a);
   let [xx,yy,zz]=at(S,u+dx,v+dz),dy=h*(.476+.63*Math.sqrt(1-t*t))*(.83+.256*r());
   let p=V(xx,yy-.023,zz),q=V(xx+.23*dx,yy+dy,zz-.12*dz);
   const green=col(c).multiplyScalar(2.94+r()*1.775);green.r*=1.347;green.b*=1.993;
   crownCard(spray,p,q,spread+r()*.212,r()*5.72,green,origin);
   if(!bloom||r()>.624)continue;
   const tone=col(bloom).multiplyScalar(.681+r()*.512);
   for(let j=0;j<3;j++){
    const x=q.x+(r()-.5)*.162,y=q.y+(r()-.5)*.089,z=q.z+(r()-.5)*.155;
    let radius=.011+r()*.017;
    for(let k=0;k<4;k++){
     let a=k*TAU/4,dx=radius*Math.cos(a),dz=radius*Math.sin(a);
     flowers.tri([x,y,z],[x+dx+.71*dz,y+.019,z+dz-.71*dx],[x+dx-.71*dz,y+.016,z+dz+.71*dx],tone)
    }
   }
  }
 }
 for(let j=0;j<7;j++)bush(-83.285-j*.518,31.844+j*.967,.957,.884,1.699+.691*r(),0x476137,0xffd7dc,.578);
 for(let j=0;j<12;j++)bush(-84.519+.33*Math.sin(j),39.578+.679*j,.717,.551,.425+r()*.237,0x6b682e,0xe01c36);
 for(let j=0;j<9;j++)bush(-75.635+1.03*j,43.858+r()*.773,.971,.617,.639+r()*.278,0x446931,0,.539);
 for(let j=0;j<7;j++)bush(-82.649-j*.389,29.422+.76*j,.619,.532,.41+.197*r(),0x658533,j%3?0xf1517a:0);
 bush(-84.821,24.47,.896,.728,.354,0x99ab36,0,.421);
 S.extra.add(grass.toMesh(mat('屋背岭 · 细草',0xffffff,{side:T.DoubleSide,vertexColors:true}),false,true));
 S.extra.add(flowers.toMesh(mat('山脚 · 粉白和红花',0xffffff,{side:T.DoubleSide,vertexColors:true}),false,true));
 S.group.add(spray.toMesh(leaves('oak'),true,true))
}
function turnout(S){
 // 2022 south-facing camera on Chuangzhi South Road, looking at the teaching wing.
 const apron=new Soup(),F=S.west;
 const surf=(u,v)=>{const [x,z]=F.xy(u,-v);return [x,S.H(x,z)+.024,z]};
 for(let j=0;j<24;j++){
  const a=lerp(-81.461,-51.54,j/24),b=lerp(-81.461,-51.54,(j+1)/24);
  const spread=u=>2.914-1.759*smooth(-71.17,-51.54,u);
  for(let s=0;s<4;s++){
   const at=(u,f)=>surf(u,17.78+spread(u)*(f-2)*.5);
   apron.quad(at(a,s),at(b,s),at(b,s+1),at(a,s+1),0xffffff,(b-a)*.48,.574,j*.597,.574*s)
  }
 }
 const paving=S.plazaMaterial;
 const p=apron.toMesh(paving,false,true);p.name='创知南路 · 接智华西庭';S.group.add(p);
 // Pale utility box with folded sides and louvres. Its position follows the 2022 approach.
 const foot=(x,z,t=-.67)=>frame(x,z,t,S.H(x,z));
 const a=foot(-94.24,57.286,-1.191),{b,n,box}=S;
 box(b,a,'white',0,0,.383,.591,.36,.756,0x808f87,true,true);
 box(n,a,'white',0,0,.803,.617,.392,.071,0x6b7d72);
 box(n,a,'white',0,.191,.391,.544,.023,.661,0x94a6a0,false,false);
 for(let x of [-1,1])for(let j=0;j<8;j++)box(n,a,'tint',x*.129,.211,.124+j*.025,.186,.018,.008,0x47534d,false,false);
 box(n,a,'tint',.204,.217,.415,.022,.017,.083,0x30362f,false,false);
 box(n,a,'gray',0,0,.048,.682,.494,.117,0xaba89f,false,false);
 const m=foot(-100.17,56.028,-1.107);
 b.disk('white',...m.at(0,0,2.488),.067,4.974,0,0xf2f1ea,12,true,.78);
 S.solid(m,0,0,2.488,.153,.152,4.978);
 box(n,m,'white',0,-.14,2.34,.172,.161,.371,0xe5e5de);
 for(let h of [.89,1.04,1.19])n.disk('tint',...m.at(0,0,h),.076,.061,0,0x947039,12,false);
 n.rod('white',m.at(-.048,0,4.07),m.at(-.744,0,4.07),.048,0xe4e4df);
 n.rod('white',m.at(-.732,0,4.07),m.at(-.732,0,3.935),.034,0xdddeda);
 n.disk('white',...m.at(-.732,0,3.914),.107,.14,0,0xb9b9b0,14,true,.749);
 n.oval('tint',...m.at(-.732,0,3.84),.099,.105,.099,0,0x343536,12,false)
}
export function knoll(S){
 hill(S);growth(S);turnout(S);
 const start=at(S,-69.182,36.682,1.657);
 S.spawn('屋背岭 · 南麓草坡',start,S.old.at(-1.517,1.395,5.936),'沿白色文保碑旁的土路上坡，正面是智华教学楼，左手的树后是碉楼。','风景')
}
