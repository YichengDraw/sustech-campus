import {notebook} from './notes.js';
import {verge} from './terrace.js';
import {yardTree} from './yardtree.js';
import {D,T,V,PI,TAU,col,signal as U} from '../src/base.js';
import {Batch,Soup,sign} from '../src/geom.js';
import {y0,rr,makeDoor,mat} from './site.js';

export function village(S){
 const {old:F,group,extra,box,b,i,n,low,solid,rand:r,materials:m,spawn,interact}=S;
 const stucco=new Soup(),roof=new Soup(),wood=m.bamboo,iron=m.rust;
 // The two doorways on the left of the 2022 image share the taller tiled roof.
 const left=-7.282,right=-1.699,back=-.88,front=4.686,half=2.83,fl=.046;
 const lean=3.859,edge=3.99;
 function pier(f,l,q,z,y,Y,ref=0xd9b995,d=.248){
  if(q-l<.006||Y-y<.001)return;
  const W=q-l,h=Y-y;
  solid(f,(l+q)*.5,z-d*.5,(y+Y)*.5,W,d,h);
  const p=f.at;
  const shade=col(ref);
  // Keep the plaster texture in wall coordinates so the courses match at the opening.
  for(let [a,c,u,t,luma] of [[l,q,z,z,1],[q,l,z-d,z-d,.576],[l,l,z-d,z,.708],[q,q,z,z-d,.728]]){
    const span=Math.hypot(a-c,u-t);
    stucco.quad(p(a,u,y),p(c,t,y),p(c,t,Y),p(a,u,Y),shade.clone().multiplyScalar(luma),span/3.05,h/3.05,(a+u*.254)/3.05,y/3.05)
  }
  for(let [H0,tint] of [[y,.626],[Y,1.02]])stucco.quad(p(l,z,H0),p(q,z,H0),p(q,z-d,H0),p(l,z-d,H0),shade.clone().multiplyScalar(tint),W/3.5,d/3.5);
  if(y<.09){
   box(n,f,'gray',(l+q)*.5,z+.019,.121,W,.041,.242,0x78705e,false,true);
   box(n,f,'gray',(l+q)*.5,z+.021,.272,W,.036,.057,0x9c8e75,false,false)
  }
 }
 function door(f,x,z,width,ht,side,label,hard=true){
  const x0=x-width*.5,x1=x+width*.5;
  for(let u of [x0,x1]){
   box(b,f,'gray',u,z-.119,ht*.5,.103,.309,ht,0xb5a487,true);
   box(n,f,'bamboo',u,z-.024,ht*.5,.057,.122,ht,0x573c2e,false,true)
  }
  box(b,f,'gray',x,z-.079,ht+.052,width+.405,.426,.152,0xa59379);
  box(n,f,'bamboo',x,z-.007,ht+.008,width+.162,.212,.063,0x563929);
  box(b,f,'gray',x,z-.117,.04,width+.131,.482,.082,0x998f81,true,true);
  if(hard){
    makeDoor(S,f,x,z-.106,.094,width-.109,ht-.105,1.51,label,{side,color:0x543821});
  }
 }
 // Ground profile. Narrow masonry returns close the original building, leaving all three bays accessible.
 box(b,F,'soil',(left+right)*.5,(front+back)*.5,-.01,right-left,front-back,.121,0xb6a58d,true);
 box(b,F,'soil',(right+edge)*.5,(lean+1.973)*.5,-.01,edge-right,lean-1.973+.06,.123,0xa5977a,true);
 const hf=2.943,hs=2.615;
 const windows=[[-5.873,1.025],[-2.877,.934]];
 let z=left;
 for(let [ix,[x,w]] of windows.entries()){
   pier(F,z,x-w/2,front,0,hf,0xd2bd9f);
   pier(F,x-w/2,x+w/2,front,2.186,hf,0xd6bb95);
   z=x+w/2;door(F,x,front,w,2.186,ix?-1:1,ix?'旧屋侧厅门':'旧屋正门',ix===0)
 }
 pier(F,z,right,front,0,hf);
 pier(F.move(0,back,0,PI),-right,-left,0,0,hf,0xb5a48b);
 pier(F.move(left,0,0,-rr),back,front,0,0,hf,0xc7b495);
 pier(F.move(right,0,0,rr),-front,-lean,0,0,hf);
 // The tower is reached through a short projecting bay under a low, flat lintel.
 const xdoor=2.342,width=1.01;
 pier(F,right,xdoor-width/2,lean,0,hs,0xdcc7a5);
 pier(F,xdoor-width/2,xdoor+width/2,lean,2.087,hs,0xd2bd9f);
 pier(F,xdoor+width/2,edge,lean,0,hs,0xd8c3a5);
 door(F,xdoor,lean,width,2.087,-1,'碉楼前室门',false);
 pier(F.move(edge,0,0,rr),-lean,-1.976,0,0,hs,0xb8a589);
 pier(F,2.006,edge,2.143,0,hs,0xc8bca6);
 pier(F,right-.22,right,2.16,0,hf,0xd2b790,.246);
 // Enclosed west and east jambs leave a view into the narrow connecting room.
 const split=F.move(-4.49,0,0,rr);
 pier(split,-4.59,-2.98,0,0,2.844,0xafa182,.157);
 pier(split,-1.79,.816,0,0,2.844,0xb5a58d,.157);
 pier(split,-2.98,-1.79,0,2.118,2.844,0xb5a58d,.157);
 box(i,F,'bamboo',-4.476,2.392,2.135,.213,1.56,.137,0x62432f);
 // Deep old wall with slots, dark stone feet and roofline following the hill.
 const f=F.move(edge-.013,2.225,0,.141);
 for(let j=0;j<5;j++){
   let l=j*1.663,t=l+1.659,h=2.126-j*.041;
   pier(f,l,t,0,0,h,j%2?0xbaac95:0xcabda6,.284);
   box(b,f,'gray',(l+t)/2,-.139,h+.045,t-l+.022,.442,.082,0x89816f);
   box(n,f,'tile',(l+t)/2,-.139,h+.097,t-l+.027,.475,.04,0x4c4538)
 }
 // The two roofs use individual curved rows with lapped grey ridges over an unbroken dark clay underlay.
 const ridg=(front+back)*.5,span=(front-back)*.5+.227,hi=3.816;
 const RF=(x,v,h)=>F.at(x,v,h);
 for(let j of [-1,1]){
  let outer=ridg+span*j;
  roof.quad(RF(left-.155,ridg,hi),RF(right+.101,ridg,hi),RF(right+.101,outer,hf-.074),RF(left-.155,outer,hf-.074),0x514a41,2.16,1.07);
  for(let k=0;k<34;k++){
   let x=left-.107+.1722*k,c=r()>.43?0x524b40:0x65594a;
   b.rod(m.tile,RF(x,ridg,hi+.016),RF(x,outer,hf-.066),.061,c,7,1.12,true);
   if(k%2===0)n.rod(m.tile,RF(x,outer+.011*j,hf-.075),RF(x,outer+.046*j,hf-.081),.06,0x34362e,7,.95,false);
  }
  for(let q=0;q<18;q++){
    let t=q/18,u=ridg+span*t*j,v=hi+(hf-hi-.074)*t;
    n.rod(m.tile,RF(left-.155,u,v+.005),RF(right+.104,u,v+.005),.012,0x37372f,5,1,false)
  }
  for(let side of [left+.057,right-.128]){
   b.beam(m.reveals,RF(side,ridg,hi-.024),RF(side,outer,hf-.084),.091,.128,0x56503f,true);
   const wall=new Soup();
   wall.tri(RF(side,ridg,hi-.016),RF(side,ridg,hf-.121),RF(side,outer,hf-.121),0xb5a98a);
   roof.p.push(...wall.p);roof.i.push(...wall.i.map(k=>k+roof.p.length/3-3));roof.uv.push(...wall.uv);roof.c.push(...wall.c);roof.n.push(...wall.n);
  }
  for(let k=0;k<11;k++){
   let x=left+.22+.493*k;
   i.beam(wood,RF(x,ridg,hi-.152),RF(x,outer,hf-.213),.078,.072,0x573b2a,true)
  }
  i.beam(wood,RF(left,outer-.312*j,hf-.179),RF(right,outer-.312*j,hf-.179),.14,.174,0x51321f);
 }
 const roofMat=mat('旧屋黑瓦底',0xffffff,{map:D.tex.plaster,side:T.DoubleSide,vertexColors:true,normalMap:D.tex.plasterN});
 group.add(roof.toMesh(roofMat));
 b.rod(m.tile,RF(left-.18,ridg,hi+.082),RF(right+.135,ridg,hi+.082),.117,0x393a33,10,1,true);
 box(b,F,'gray',(edge+right)*.5,2.996,hs+.038,edge-right+.29,2.379,.166,0x908773,true,true);
 box(b,F,'tile',(edge+right)*.5,2.996,hs+.153,edge-right+.348,2.401,.058,0x564e42,false,true);
 for(let k=0;k<26;k++)n.rod(m.tile,RF(right+.051+k*.219,1.98,hs+.195),RF(right+.051+k*.219,4.18,hs+.162),.047,0x555044,6,1,true);
 for(let s of [-1,1]){
   let x=s<0?left+.086:right-.114;
   box(b,F,'gray',x,front-.22,2.954,.225,.432,.181,0xbfad8c);
 }
 const walls=mat('旧屋 · 砂浆',0xffffff,{map:D.tex.plaster,normalMap:D.tex.plasterN,normalScale:new T.Vector2(.73,.73),vertexColors:true,side:T.DoubleSide});
 walls.color.setRGB(2.484,3.617,5.879);
 walls.onBeforeCompile=s=>{
  s.uniforms.coarse={value:D.tex.concrete};s.uniforms.wetWall=U.wet;s.uniforms.porchNight=U.night;
  s.vertexShader='varying vec3 wallLocal;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwallLocal=position-vec3(-27.64,23.51,62.74);');
  s.fragmentShader='uniform sampler2D coarse;uniform float wetWall;uniform float porchNight;varying vec3 wallLocal;\n'+s.fragmentShader;
  s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    vec2 runUV=vec2(wallLocal.x+wallLocal.z,wallLocal.y);
    float rainTrace=texture2D(coarse,runUV*vec2(.846,.164)).g;
    float chips=texture2D(coarse,runUV*vec2(2.423,1.913)).g;
    float streaks=texture2D(coarse,runUV*vec2(4.151,.062)).r;
    float streakLine=abs(streaks-.146);
    float footStain=1.-smoothstep(.09,.66,wallLocal.y-(rainTrace+chips)*.853);
    float underEaves=smoothstep(2.303,3.106,wallLocal.y+rainTrace);
    vec3 wear=mix(vec3(1.),vec3(.438,.463,.38),footStain);
    wear*=1.-underEaves*(.31+1.543*streakLine);
    wear*=1.-.346*smoothstep(.15,.27,rainTrace+.45*streakLine);
    diffuseColor.rgb*=wear*clamp(.762+chips*1.981,.747,1.12)*(1.-.248*wetWall);
  `).replace('#include <emissivemap_fragment>',`
    #include <emissivemap_fragment>
    vec3 aPorch=wallLocal-vec3(-5.864,2.492,4.907);
    vec3 bPorch=wallLocal-vec3(2.309,2.313,4.188);
    float halo=.125/(.43+dot(aPorch,aPorch))+.097/(.454+dot(bPorch,bPorch));
    totalEmissiveRadiance+=diffuseColor.rgb*porchNight*(vec3(.013,.015,.021)+vec3(1.,.564,.265)*halo);
  `)
 };
 walls.customProgramCacheKey=()=> 'porch-chalk-1';
 group.add(stucco.toMesh(walls));
 // Soft bounced daylight inside. At dusk an amber pool picks out each doorway.
 S.addLight(F.at(-3.087,2.953,1.988),3.811,3.587,0xffe0c2,true);
 S.addLight(F.at(.484,2.914,1.863),2.677,2.718,0xffd8ab,true);
 S.addLight(F.at(-5.124,5.394,2.354),9.121,5.321,0xffd896);
 S.addLight(F.at(.137,4.514,2.354),7.124,5.521,0xffdba6);
 S.addLight(F.at(-1.377,3.981,4.811),24.82,8.145,0xffe6bc);
 S.addLight(F.at(-3.197,2.124,5.873),17.321,7.522,0xffdfa8);
 
 let proxy=new T.Mesh(roof.toGeo(),roofMat);S.colliders.push({mesh:proxy});
 box(low,F,'white',-4.5,1.903,1.526,5.91,6.04,3.052,0xc6b598,false,true);
 box(low,F,'white',-4.5,1.903,3.173,6.026,6.161,.33,0x534d42,false,true);
 // Stone thresholds and contacts, with the footpath continuing round the adjacent banyan.
 for(let j=0;j<18;j++){
  const u=-9.339+j*.836;
  for(let k=0;k<2;k++){
   let d=5.044+k*.489;
   box(n,F,'gray',u,d,.017,.832,.482,.037,col(0xbcb29c).multiplyScalar(.778+r()*.35),false,false)
  }
 }
 for(let [x,v,w,d] of [[-4.46,4.687,7.216,1.38],[1.109,3.866,6.441,1.53],[-7.27,1.826,1.384,6.611],[.104,-1.921,6.221,1.781],[2.098,0,1.264,5.548]]){
  n.contact(...F.at(x,v,.011),w,d,F.a)
 }
 yardTree(S);
 for(let [tx,tz,t,h,k] of [[-9.38,-5.713,1,11.684,1.073],[3.271,-6.97,2,6.708,1.36],[6.572,-3.961,0,7.409,.89],[-2.941,-5.323,3,5.137,.71]]){
   const [x,y,z]=F.at(tx,tz,verge(S,tx,tz)-.047);S.extraTrees.push([x,z,t,h,k,y,true])
 }
 // Accumulated shade at the foot of the old wall and around the narrow tree wells.
 for(let q=0;q<36;q++){
  let [x,y,z]=q<16?F.at(-7.636-r()*.88,3.15-r()*3.68,-.06):f.at(.291+r()*7.982,.24+r()*.28,-.054);
  S.extraTrees.push([x,z,5,.312+r()*.387,1.1+r(),y,false]);
 }
 oldRoom(S);
 spawn('避世楼 · 旧屋',F.at(-5.729,7.403,1.676),F.at(-5.83,4.68,1.327),'推开木门可进旧屋。墙面和门洞取自实景，屋内陈设按用途推测。');
 spawn('避世楼 · 碉楼门前',F.at(1.129,3.189,1.721),F.at(.006,1.947,1.366),'开门后，向左走上木梯。','室内');
}
function oldRoom(S){
 const {b,n,i,box,solid,old:F,materials:m,rand:r,interact,spawn,updates}=S;
 const wallColor=0x68472e;
 for(let x of [-6.943,-4.524,-2.032])for(let z of [-.535,4.323]){
   box(i,F,'gray',x,z,.209,.324,.318,.329,0x898470,true,false);
   i.disk(m.bamboo,...F.at(x,z,1.576),.107,2.517,0,0x6e4528,10,true);
   S.colliders.push({center:F.at(x,z,1.57),cylinder:[2.521,.108]});
 }
 for(let x of [-6.947,-4.499,-2.029]){
   i.beam(m.bamboo,F.at(x,-.576,2.665),F.at(x,4.417,2.665),.161,.119,0x62412d);
   box(i,F,'bamboo',x,1.845,3.184,.12,.123,1.006,wallColor)
 }
 for(let z of [-.408,.633,1.854,2.932,4.184]){
  let h=3.539-Math.abs(z-1.854)*.294;
  i.beam(m.bamboo,F.at(-7.19,z,h),F.at(-1.728,z,h),.151,.128,0x543522)
 }
 // A freestanding, reversible interpretation desk. Its note distinguishes observation from conjecture.
 const L=F.move(-5.926,.274,0);
 for(let t of [-1,1])for(let d of [-1,1]){
   box(i,L,'bamboo',t*.661,d*.251,.435,.077,.077,.766,0x6f4a30,true,true);
   box(i,L,'rust',t*.661,d*.251,.092,.082,.082,.098,0x614327,false,false)
 }
 box(i,L,'bamboo',0,0,.836,1.588,.725,.065,0x845835,true,true);
 for(let k=0;k<4;k++)box(i,L,'bamboo',0,(k-1.5)*.1775,.873,1.577,.175,.019,col(0x925f3a).multiplyScalar(.81+.2*r()));
 const lampPos=L.at(-.583,-.096,1.078);
 i.disk(m.rust,...L.at(-.583,-.096,.927),.105,.085,0,0x695640,14,true);
 const lampMat=mat('访客提灯 · 磨砂罩',0xf6e2bd,{emissive:0xffc98a,emissiveIntensity:.014});
 i.oval(lampMat,...lampPos,.074,.12,.074,0,0xffffff,12,false);
 for(let side of [-1,1])i.rod(m.rust,L.at(-.583+.09*side,-.096,.939),L.at(-.583+.09*side,-.096,1.224),.009,0x614a36,6,1,false);
 i.disk(m.rust,...L.at(-.583,-.096,1.201),.107,.057,0,0x554533,16,true,.75);
 i.disk(m.rust,...L.at(-.583,-.096,1.242),.052,.05,0,0x624737,10,true,.73);
 const light=S.addLight(lampPos,0,4.716,0xffc081,true);let on=true;
 interact.push({pos:lampPos,reach:1.83,label:()=>on?'熄灭提灯':'点亮提灯',action:()=>{on=!on;return on?'旧屋的提灯亮了。':'提灯已熄灭。'}});
 let energy=1;
 updates.push((dt,t)=>{energy+=((on?1:0)-energy)*(1-Math.exp(-dt*28.1));light.intensity=energy*(3.181+.147*Math.sin(9.3*t)+.088*Math.cos(18.1*t));lampMat.emissiveIntensity=energy*3.87+.022});
 notebook(S,L);
 box(i,F,'bamboo',-3.914,.421,.29,.629,.442,.079,0x8d6241,true,true);
 for(let x of [-4.15,-3.684])box(i,F,'bamboo',x,.421,.175,.079,.415,.249,0x64482f,false,true);
 n.contact(...L.at(0,0,.048),2.13,1.14,F.a);
 S.seating.push({x:F.at(-3.914,.421)[0],y:F.y+.336,z:F.at(-3.914,.421)[2],a:PI-F.a,label:'坐在旧屋木凳上'});
 spawn('福光村旧址 · 旧屋手记',L.at(.126,.773,1.699),L.at(.126,.025,.924),'按 E 翻阅旧屋手记。转向左边的提灯，可切换灯光。','室内');
}
