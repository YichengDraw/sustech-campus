import {terrace} from './terrace.js';
import {T,D,V,PI,TAU,col,signal as U,point} from '../src/base.js';
import {Batch,Soup,sign} from '../src/geom.js';
import {y0,frame,rr,mat} from './site.js';

// The mottled dark-grey/cream courses are clearest on the western apron in pano 394.
function plazaMaterial(){
 const material=mat('智华西侧 · 拼接花岗石',0xffffff,{vertexColors:true,map:D.tex.concrete,normalMap:D.tex.concreteN,normalScale:new T.Vector2(.24,.24),side:T.DoubleSide});
 material.onBeforeCompile=s=>{
  s.uniforms.oldWet=U.wet;
  s.vertexShader='varying vec2 xzCourt;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n xzCourt=position.xz;');
  s.fragmentShader='varying vec2 xzCourt;uniform float oldWet;\n'+s.fragmentShader;
  s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
    vec2 st=mat2(.7838217,.620986,.620986,-.7838217)*(xzCourt-vec2(-48.861,124.45));
    st=vec2(-st.x,st.y);
    bool path=st.x>19.61||st.y>46.05||st.y<-.48;
    bool edge=(st.x>17.12&&st.x<17.77&&st.y<33.1)||(st.x>1.71&&st.x<2.36&&st.y<33.1);
    vec2 coord=(st+vec2(.277,.231))/(path?vec2(.60,.60):vec2(.45,.90));
    vec2 ix=floor(coord);
    float hashVal=fract(sin(dot(mod(ix,271.),vec2(53.8445,72.3119)))*1629.774);
    vec2 dif=max(fwidth(coord),vec2(.0001)),edgeDist=abs(fract(coord+.5)-.5);
    vec2 joint=1.-smoothstep(vec2(.0),vec2(.004,.003)+.61*dif,edgeDist);
    float grout=max(joint.x,joint.y)*(1.-smoothstep(.13,.69,max(dif.x,dif.y)));
    bool stripe=mod(ix.y+2.*ix.x,4.)<1. && (st.x>2.36 && st.x<17.12 || st.y>33.1) && !path;
    vec3 shade=edge?vec3(.108,.106,.098):stripe?vec3(.185,.176,.155):path?vec3(.513,.506,.478):vec3(.609,.573,.492);
    vec3 fine=texture2D(map,xzCourt*.27).rgb;
    vec3 sand=texture2D(map,xzCourt*2.991).rgb;
    float wet=oldWet*clamp(.54+fine.g*3.1,.5,1.);
    diffuseColor.rgb*=shade*(.46+1.98*fine.g+2.34*sand.g)*(.942+.136*hashVal)*(1.-.47*grout)*(1.-.26*wet);
  `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.825,.174,wet);');
 };
 material.customProgramCacheKey=()=> 'zhihua-west-apron-2';
 return material;
}
export function court(S){
 const {b,n,box,solid,low,ground,extraTrees,west:F,group,P,H,spawn,rand:r,materials}=S;
 const p=(u,v)=>F.xy(u,-v);
 const pad=new Soup();
 const plot=(ring,tint=0xffffff)=>pad.slab([ring.map(([u,v])=>p(u,v))],ground+.017,tint,1.76);
 // Keep the north-west facade at u=0 and the campus axis at v=0 open.
 plot([[-19.62,-3.42],[-.11,-3.42],[-.11,74.1],[-5.58,74.1],[-5.58,51.42],[-34.9,51.42],[-34.9,43.67],[-51.54,43.67],[-51.54,33.1],[-19.62,33.1]]);
 plot([[-39.23,-2.46],[-37.1,-2.46],[-37.1,33.1],[-39.23,33.1]]);
 plot([[-37.1,-2.46],[-19.62,-2.46],[-19.62,.08],[-37.1,.08]]);
 plot([[-51.54,16.63],[-39.23,16.63],[-39.23,18.94],[-51.54,18.94]]);
 plot([[-37.10,16.63],[-19.62,16.63],[-19.62,18.94],[-37.10,18.94]]);
 S.plazaMaterial=plazaMaterial();
 const m=pad.toMesh(S.plazaMaterial,false,true);m.name='智华教学楼西庭 · 石材铺地';group.add(m);
 for(let d of [-19.56,-37.18,-39.16]){
  box(b,F,'white',d,-16.526,.014,.104,33.067,.032,0xbeb9ad,false,false)
 }
 for(let v of [33.1,43.68])box(b,F,'white',-35.62,-v,.014,31.86,.101,.042,0xaea99d,false,false);
 // Continuous drainage channel at the edge of the low teaching wing.
 for(let q of [-.856,-.732]){
  box(n,F,'tint',q,-37.85,.026,.039,70.48,.013,0x474941,false,false);
 }
 for(let k=0;k<76;k++)box(n,F,'white',-.795,-(3.038+.923*k),.029,.133,.023,.018,0x8e857e,false,false);
 const tree=(u,v,size,kind,k=.678,grate=true)=>{
  let [x,z]=p(u,v),y=H(x,z);
  extraTrees.push([x,z,kind,size,k,y-.07,true]);
  if(grate){
   box(b,F,'white',u,-v,.024,1.574,1.574,.021,0x9e9783,false,false);
   box(n,F,'white',u,-v,.039,1.476,1.476,.014,0x493f2d,false,false);
   for(let s of [-1,1]){
    for(let j=0;j<16;j++){
     const dx=(j-7.5)*.09,d=Math.abs(dx)<.23?.467:.725;
     box(n,F,'tint',u+dx,-v+s*(.724-d*.5),.052,.071,d-.005,.018,0x56554a,false,false)
    }
    box(n,F,'tint',u+s*.226,-v,.056,.033,.543,.015,0x665d50,false,false);
    box(n,F,'tint',u,-v+s*.26,.056,.482,.032,.017,0x665d50,false,false)
   }
  }
  b.contact(x,y+.036,z,2.28,2.4,F.a);
  if(size<6.7)for(let k=0;k<3;k++){
   let t=TAU*k/3+.28;
   n.rod('white',P(u+.57*Math.cos(t),v+.57*Math.sin(t),.052),P(u+.082*Math.cos(t),v+.082*Math.sin(t),1.257),.019,0xa28152,6,1,false)
  }
 };
 // The row crosses the main approach. Leave a sight line from the road to the tower.
 for(let [u,v,h,t] of [[-4.16,35.5,5.486,0],[-10.89,35.5,6.195,0],[-17.78,35.5,5.873,2],[-25.71,35.5,5.428,0],[-33.772,35.5,5.616,2],[-42.31,35.5,5.226,0],[-49.41,35.5,5.63,2]])tree(u,v,h,t,.477,true);
 for(let [u,v,h] of [[-23.74,6.14,6.24],[-31.6,12.36,7.61],[-46.2,6.5,7.64],[-47.8,26.13,8.24],[-31.8,25.61,5.628],[-49.2,12.2,5.8],[-23.1,30.2,4.51]])tree(u,v,h,0,.69,false);
 for(let [u,v] of [[-2.483,15.316],[-2.483,54.724],[-47.47,40.115]]){
   box(b,F,'white',u,-v,2.386,.134,.134,4.772,0xf0efeb,true,true);
   box(b,F,'white',u-.354,-v,4.63,.894,.104,.087,0xe0ded4,false,true);
   box(b,F,'white',u-.531,-v,4.526,.445,.161,.089,0xf6eee0,false,false);
   box(n,F,'light',u-.57,-v,4.475,.359,.132,.022,0xffffff,false,false);
   box(n,F,'white',u,-v,.183,.228,.226,.364,0xd3cfbf);
   S.addLight(P(u-.545,v,4.472),17.71,12.212,0xffe2b2);
 }
 const raised=F.move(-20.27,-63.83,0);
 // Tilted stone platform and the exposed retaining wall correspond to a one-riser parapet and steel rail in 393-5.
 const A=-35.133,B=-5.587,V=51.42,N=75.35;
 box(b,F,'gray',(A+B)*.5,-(V+N)/2,y0/2-.052,B-A,N-V,y0-.104,0xb0aca1,false,true);
 solid(F,(A+B)*.5,-(V+N)/2,y0/2-.052,B-A,N-V,y0-.104,{ignoreRoute:true});
 box(low,F,'white',(A+B)*.5,-(V+N)/2,y0/2,B-A,N-V,y0,0xaca693,false,true);
 terrace(S);
 for(let j=0;j<37;j++){
  let a=A+(j+.5)*(B-A)/37;
  box(b,F,'gray',a,-V,y0*.448,(B-A)/37-.009,.112,y0*.899,col(0xc6c6bd).multiplyScalar(1.165+r()*.146),false,false)
 }
 for(let [l,t,z] of [[A,-32.43,V],[-29.22,B,V],[A,B,N]])railing(S,F,l,t,-z,y0);
 const edge=F.move(A,-(N+V)/2,0,rr);
 railing(S,edge,(V-N)/2,(N-V)/2,0,y0);
 const end=F.move(B,-(N+V)/2,0,-rr);
 railing(S,end,(V-N)/2,(N-V)/2,0,y0);
 const stairs={u:-30.825,v:V,width:3.208,run:2.56,top:y0};
 stairsUp(S,F,stairs);
 // Along the south wall, a narrow fringe of evergreen shrubs separates the foot of the rail from the lower paving.
 for(let k=0;k<34;k++){
  let u=B-.391-k*.684,v=V-.469+.054*(r()-.5);
  let [x,z]=p(u,v);extraTrees.push([x,z,5,.539+r()*.109,1.677,ground-.031,false]);
 }
 box(b,F,'white',-17.481,-(V-.361),.107,23.351,.736,.213,0x777968,true,false);
 for(let [u,v] of [[-20.5,48.4],[-25.29,48.4],[-8.63,48.4]]){
  const At=(dx,dv,h)=>P(u+dx,v+dv,h);
  for(let k=0;k<6;k++)box(n,F,'bamboo',u,-v+(k-2.5)*.073,.423,1.718,.065,.042,0x997047,false,true);
  for(let d of [-.624,.624])box(n,F,'tint',u+d,-v,.212,.075,.386,.41,0x3c3d37,false,true);
  solid(F,u,-v,.217,1.72,.425,.445);n.contact(...At(0,0,.007),2.26,.862,F.a);
  for(let d of [-.44,.44]){
   let [x,y,z]=At(d,0,.445);S.seating.push({x,y,z,a:-F.a,label:'坐下看碉楼'})
  }
 }
 // Low solar footlights on the path edges. Their small pool of light grazes the stone instead of flooding the trees.
 for(let [u,v] of [[-27.24,51.2],[-8.36,51.2],[-31.974,48.457],[-29.58,48.45],[-16.05,51.21]]){
  box(n,F,'ink',u,-v,.387,.288,.157,.464,0xb9b2a2,false,false);
  box(n,F,'light',u,-v+.088,.452,.201,.028,.062,0xffffff,false,false);
  S.addLight(P(u,v-.262,.527),2.46,3.6,0xffcc84)
 }
 const aim=F.at(-21.69,-61.55,5.72);
 spawn('避世楼',P(-14.79,39.51,1.671),aim,'沿前方栏杆往左，在台阶上到旧屋。窄窗上方可以看到屋顶树。');
 spawn('智华教学楼 · 西庭',P(-9.41,1.54,1.67),P(-15.78,49.44,3.37),'向北走过深浅相间的石板路，尽头是福光村碉楼。','风景');
 spawn('福光村旧址 · 台阶',P(-30.831,45.766,1.67),P(-30.831,56.2,2.236),'从西侧台阶登上高台，沿低屋檐下走到木门前。');
}
function railing(S,F,u,v,z,h){
 const {box,b,n,solid}=S;
 const w=v-u,c=(u+v)*.5,N=Math.ceil(w/1.94);
 box(b,F,'gray',c,z,h-.078,w+.015,.295,.155,0xd6cfbe);
 for(let j=0;j<=N;j++){
  const x=u+(v-u)*j/N;
  box(b,F,'tint',x,z,h+.495,.037,.05,.995,0x81837c,false,false);
  box(n,F,'steel',x,z,h+.055,.099,.124,.105,0x999389,false,false)
 }
 for(let y of [.29,.63,.989]){
  let W=y>.9?.024:.012;
  b.rod('steel',F.at(u,z,h+y),F.at(v,z,h+y),W,0xb6b3aa,8,1,false)
 }
 solid(F,c,z,h+.487,w,.078,.987)
}
function stairsUp(S,F,{u,v,width,run,top}){
 const {box,b,n,solid,slope}=S;
 slope(F,u,-v+run,-v,width,.014,top);
 for(let j=0;j<8;j++){
  const z=-v+run-(j+.5)*run/8,h=(j+1)*top/8;
  box(b,F,'gray',u,z,h-.117,width,run/8+.002,.234,0xb2aca0);
  box(b,F,'gray',u,z,h-.022,width+.012,run/8+.027,.045,0xd8d0b8);
  for(let k=0;k<2;k++)box(n,F,'tint',u,z+run/16-.03-k*.021,h+.002,width-.052,.007,.004,0x595a4e,false,false)
 }
 for(let side of [-1,1]){
  const x=u+side*(width/2-.054);
  for(let k=0;k<=4;k++){
   box(n,F,'steel',x,-v+run*k/4,top*(1-k/4)+.471,.039,.044,.94,0xc3bdae,false,true);
   if(k<4)solid(F,x,-v+run*(k+.5)/4,top*(1-(k+.5)/4)+.43,.066,run/4+.012,1.11)
  }
  for(let h of [.337,.914])n.rod('steel',F.at(x,-v,h+top),F.at(x,-v+run,h+.034),h>.5?.025:.016,0xd7d4ca,8,1,false)
 }
}
