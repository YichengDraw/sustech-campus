import {D} from '../src/base.js';
import {P,pad,deck as d,upper as u,mezz as m,top as h,hallEast as E,labEast as Q,cz as Z,cx as X,ink,slate,straw,linen,ledge,al,ochre} from './frame.js';
import {turn,desk,chair,spots,notes} from './common.js';
import {lerp} from './fabric.js';
import {stairEdge,portalZ} from './labShell.js';
const half=P*.5,gran=0xb6b1a7,steel=0x868d8b,oxide=0xe4762b,bricks=0xbdaca2;
export function secondGround(k){
 const {T,world,axis,box,beam,face,rect,poly,shape,plant,wall,rail,tree,grade,print,interact,zone2,spawn,shadow}=k;
 // Keep the baked stone UVs and material names. A distinct pavement batch
 // prevents exposed tactile paving from sharing the moisture of wall trim.
 k.mat.walkStone=k.mat.stone.clone();
 k.mat.warningEdge=k.mat.edge.clone();
 const light=(x,z,y,power,r,color=0xffd6a1)=>{
   const [xx,yy,zz]=world(x,y,z);k.out.lights.push({x:xx,y:yy,z:zz,intensity:power,radius:r,c:color})
 };
 k.out.bikeBays=[];k.out.lights=[];
 const park=(x,z,a,t,dy=0)=>{
   let [X,y,Z]=k.world(x,Math.max(dy,grade(x,z))+.006,z);k.out.bikeBays.push({x:X,y,z:Z,a:k.worldYaw(a),t})
 };
 const slab=(pts,y=.036,id='court',tint=bricks)=>poly(id,pts,y-.103,y,tint,true);
 const border=(x,z,X,Z,top=.049,w=.151,c=gran,id='walkStone',th=.065)=>{
   const f=axis(x,z,X,Z);
   f.box(id,f.L*.5,top-th*.5,0,f.L+.019,th,w,c);
   return f
 };
 function brickWalk(pts,rim=true,top=.043){
   slab(pts,top);
   if(rim)for(let i=0;i<pts.length;i++)border(...pts[i],...pts[(i+1)%pts.length],top+.007,.125)
 }
 // Landing at the main door. The street brickwork has a pale outline and a grey granite crossing.
 brickWalk([[35.725,42.017],[41.179,42.017],[E(29.906)+.011,29.906],[55.323,29.936],[54.623,41.568],[55.91,45.522],[47.016,45.773],[35.778,45.185]],false);
 border(35.799,45.21,47.016,45.77);border(47.005,45.77,55.826,45.525);
 border(43.275,29.92,54.867,29.92);
 for(let j=0;j<12;j++){
   const f=axis(51.81,31.321,50.866,43.772);
   f.box('walkStone',(j+.5)*f.L/12,.027,0,f.L/12-.014,.046,1.55,j%2===0?0xcbc5ae:0xb2b2a8)
 }
 const street=border(53.787,19.24,51.427,45.121,.067,.419,0xd9b769,'walkStone');
 const hatch=(f,rows=3)=>{
   for(let i=0;i<rows;i++)f.box('warningEdge',f.L*.5,.071,(i-(rows-1)*.5)*.084,f.L,.013,.041,0xe7bf6f)
 };
 hatch(street);
 for(let p of [[.131,1.423,-4.313,1.435],[.122,9.498,-4.115,9.496],[37.773,-1.943,37.773,0]])border(...p,.052,.294);
 brickWalk([[-3.144,6.287],[.286,6.284],[.283,12.487],[-3.029,12.492]]);
 brickWalk([[-3.193,12.475],[.224,12.475],[.218,41.947],[-2.919,41.978]],false,.032);
 brickWalk([[-3.017,41.895],[35.782,41.891],[35.782,44.403],[-2.865,44.035]],true,.028);
 brickWalk([[-3.131,1.373],[.197,1.368],[.226,6.32],[-3.157,6.32]],true,.031);
 brickWalk([[-3.203,-1.818],[48.751,-1.337],[48.614,.041],[.13,.006],[.171,1.419],[-3.177,1.431]],false,.024);
 border(.421,42.047,35.473,42.079,.059,.338,0xb1a89b);
 // The stair faces northeast. Its paved landing wraps around the tree beds
 // to join the eastern footpath and tactile crossing at the campus lane.
 const f=stairEdge(k),at=(u,r)=>{let [x,y,z]=f.at(u,0,r);return [x,z]};
 // The apron rises towards the campus lane. Sample the terrain along both
 // edges of the turn, and share the same triangles with walking and props.
 const pairs=[
    [at(5.68,8.574),at(5.68,14.28)],[at(-5.68,8.574),at(-5.68,14.28)],
    [[67.932,-54.102],[71.207,-58.987]],[[68.208,-53.453],[70.153,-55.05]],
    [[67.062,-47.873],[69.116,-47.906]],[[66.411,-42.894],[69.082,-42.894]],
    [[65.437,-33.53],[69.386,-33.53]],[[65.068,-28.807],[69.492,-28.835]]
 ];
 const plaza=(x,z,h=0)=>[x,Math.max(.037,grade(x,z)+.027)+h,z];
 const interp=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
 const span=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
 const mesh=[],indices=[],[wu,wv]=k.mat.court.userData.units;
 function top(a,b,c,d,id,color,solid=false){
   if((b[2]-a[2])*(d[0]-a[0])<(b[0]-a[0])*(d[2]-a[2]))[b,d]=[d,b];
   const v=[a,b,c,d];
   face(id,...v,color,v.flatMap(([x,y,z])=>[x/wu,-z/wv]));
   if(solid){let j=mesh.length/3;mesh.push(...a,...b,...c,...d);indices.push(j,j+1,j+2,j,j+2,j+3)}
 }
 // Thin, segmented stone inlays follow the camber. Extend the main tactile
 // route into the approach, keeping the through lane clear for pedestrians.
 function line(p,q,w,tint,h=.007,edge=false){
   const f=axis(...p,...q),n=Math.ceil(f.L/.54);
   let prev;
   for(let i=0;i<=n;i++){
     const row=[-1,1].map(e=>{const [x,,z]=f.at(i*f.L/n,0,w*e*.5);return plaza(x,z,h)});
     if(prev){
       top(...prev,row[1],row[0],'warningEdge',tint);
       if(edge)for(let b of [0,1]){
        const [a,c]=b?[prev[b],row[b]]:[row[b],prev[b]];
        face('stone',a,c,[c[0],c[1]-.079,c[2]],[a[0],a[1]-.079,a[2]],gran)
       }
     }
     prev=row
   }
 }
 const cols=12;
 for(let i=1;i<pairs.length;i++){
   const [p,q]=pairs[i-1],[P,Q]=pairs[i],rows=Math.ceil(Math.max(span(p,P),span(q,Q))/.555);
   let prev;
   for(let j=0;j<=rows;j++){
     const l=interp(p,P,j/rows),r=interp(q,Q,j/rows),row=[];
     for(let b=0;b<=cols;b++){
       row.push(plaza(...interp(l,r,b/cols)));
       if(b&&j)top(prev[b-1],prev[b],row[b],row[b-1],'court',bricks,true)
     }
     prev=row
   }
   if(i>1)line(p,P,.12,gran,.007,true);
   line(q,Q,.121,gran,.007,true)
 }
 for(let i of [0,pairs.length-1])line(...pairs[i],.123,gran,.007,true);
 const geom=new T.BufferGeometry();
 geom.setAttribute('position',new T.Float32BufferAttribute(mesh,3));geom.setIndex(indices);
 const walkable=new T.Mesh(geom);walkable.visible=false;k.group.add(walkable);
 k.out.colliders.push({mesh:walkable});
 for(let u of [-5.39,5.39])line(at(u,8.689),at(u,14.216),.081,0xd9c6ab);
 const warning=0xe1b764;
 for(let u of [-4.88,.404])line(at(u,9.074),at(u+4.48,9.074),.28,warning,.01);
 const join=at(-2.655,10.913);
 line(at(-2.655,9.181),join,.237,warning,.011);
 line(join,[70.891,-55.293],.236,warning,.01);
 zone2('检测中心 · 止步砖',63.085,-57.832,22,()=>{
  for(let u of [-4.88,.404])for(let i=0;i<59;i++)for(let j=-1;j<=1;j++){
    const [x,z]=at(u+.08+i*.0745,9.074+.077*j);
    f.box('warningEdge',u+.08+i*.0745,plaza(x,z)[1]+.011,9.074+.077*j,.034,.009,.034,0xf2cd81)
  }
 });
 // Slab joint aligned with the public west door, clear of the dual elevator threshold.
 brickWalk([[-5.185,-33.266],[4.121,-33.254],[4.117,-45.928],[-1.416,-45.832],[-2.955,-36.136]],true,.059);
 border(4.019,-33.206,4.019,-45.935,.077,.338,0xaeaca4);
 // Eight orange-marked rows near the classroom, with two separate clusters of working bikes.
 zone2('二教 · 单车架和路面五金',16.647,22,64,()=>{
   for(let z of [17.273,23.972,30.672]){
    box('metal',-.478,.086,z+2.575,.895,.088,6.297,oxide);
    for(let i=0;i<8;i++){
     let q=z+.759*i,yy=.442;
     for(let j of [-1,1]){
      box('edge',-.487,yy,q+.147*j,.491,.693,.087,0xf0872d);
      box('edge',-.641,.491,q+.147*j,.181,.257,.089,0xd96421)
     }
     box('metal',-.314,.473,q,.238,.633,.236,0xd56322);
     box('edge',-.448,.81,q,.557,.091,.371,0xf09937);
     box('dark',-.754,.757,q,.023,.139,.167,0x413932);
     let g=axis(-.772,q-.211,-.772,q+.211);
     print(g,.21,.757,.005,.12,.108,String(1+8*Math.round((z-17.273)/6.7)+i),'','key')
    }
    k.collision(-.475,.423,z+2.575,.753,.837,6.227)
   }
   // Fine aggregate below the south windows. Individual chips only exist at street range.
   for(let i=0;i<317;i++){
    const x=k.rnd()*34.99+.479,z=42.071+(k.rnd()-.5)*.298;
    shape('edge','box',[x,.065,z],[.047+.091*k.rnd(),.027+.034*k.rnd(),.043+.053*k.rnd()],k.pick([0xd8d2c2,0xf4ead7,0xa18f79,0xccc4ac]),k.rnd()*P)
   }
   // Drain and warning diagonals across the entrance.
   border(35.92,42.125,41.212,42.125,.06,.163,0x272829,'metal');
   for(let j=0;j<32;j++)box('warningEdge',36.041+j*.162,.063,42.132,.077,.008,.198,0xe9be47,-.608);
   for(let [x,z,X,Z]of [[35.915,42.415,41.297,42.415],[-2.714,6.462,-2.714,12.307],[46.051,45.512,55.637,45.367]]){
    const cap=border(x,z,X,Z,.051,.196,0x45494b,'metal');
    for(let j=.069;j<cap.L;j+=.077)cap.box('rail',j,.054,0,.016,.013,.173,0x989d99)
   }
   // Service covers and tactile markers.
   for(let [x,z]of [[1.46,45.971],[24.24,45.912],[43.861,33.983],[49.628,9.174],[-1.436,14.613]]){
    const y=Math.max(grade(x,z)+.019,z<42&&z>28?.056:.045);
    beam('metal',[x,y-.051,z],[x,y,z],.327,0x494c48,1,22);
    beam('edge',[x,y,z],[x,y+.007,z],.291,0x2f3735,1,22);
    for(let j=-5;j<=5;j++)box('rail',x,y+.009,z+j*.049,.452*Math.sqrt(1-(j/6)**2),.008,.012,0x5d615c)
   }
 },-.51,12.636);
 for(let [i,x]of [[1,1],[4,2],[5,3],[9,5],[12,2],[15,6],[19,0],[23,3]]){
  park(-1.579,17.273+6.7*Math.floor(i/8)+.759*(i%8),half+(k.rnd()-.5)*.091,x,.043)
 }
 // A low campus shelter and five bikes sit beside the inward edge of the entrance plaza.
 const shadeX=49.169,shadeZ=28.711;
 for(let j of [-1,1]){
  box('metal',shadeX+3.138*j,1.143,shadeZ,.102,2.289,.142,0x99a2a0,0,true);
  box('edge',shadeX+3.138*j,.105,shadeZ,.425,.199,.457,ledge);
  beam('metal',[shadeX+3.138*j,1.682,shadeZ],[shadeX+3.138*j,2.361,shadeZ+1.194],.052,al);
  beam('metal',[shadeX+3.138*j,1.698,shadeZ],[shadeX+3.138*j,2.082,shadeZ-.738],.058,al)
 }
 const cover=[shadeX,2.318,shadeZ+.531],size=[6.867,.069,2.639],tilt=-.142;
 shape('metal','box',cover,size,0xd2dad9,0,tilt);
 // Register just the upper face of the slanting bike canopy. Its original
 // mesh is instanced and has no collision box between the bicycles.
 const lid=new T.PlaneGeometry(size[0],size[2]);
 lid.rotateX(-Math.PI/2);lid.translate(0,size[1]/2,0);lid.rotateX(tilt);lid.translate(...cover);
 const screen=new T.Mesh(lid,k.mat.metal);
 screen.name='二教车棚 · 雨挡';screen.visible=false;k.group.add(screen);
 (D.rainCovers??=[]).push({mesh:screen});
 for(let j=0;j<11;j++){
  let x=shadeX+(j-5)*.625;
  shape('edge','box',[x,2.377,shadeZ+.532],[.026,.051,2.635],al,0,-.142)
 }
 box('strip',shadeX,2.284,shadeZ+.647,4.735,.037,.082,straw);
 rect('court',45.885,27.303,52.623,29.907,.043,bricks,true,.096);
 for(let i of [0,1,3,5,6])park(46.645+.839*i,29.027,P+(k.rnd()-.5)*.136,i%6,.043);
 for(let j=0;j<7;j++){
  const x=46.419+j*.858;
  beam('rail',[x,.051,28.015],[x,.411,28.127],.025,0x7d8787);
  beam('rail',[x,.411,28.127],[x+.154,.411,28.127],.025,0x7d8787);
  beam('rail',[x+.154,.411,28.127],[x+.154,.052,28.015],.025,0x7d8787)
 }
 for(let [x,z]of [[35.017,42.913],[3.152,-33.982],[60.259,-21.704],[.672,6.308]]){
   let y0=Math.max(grade(x,z),.053),c=0xa63121;
   beam('metal',[x,y0,z],[x,y0+.847,z],.105,c,1,12);
   for(let height of [.105,.564,.787])beam('edge',[x,y0+height-.052,z],[x,y0+height,z],.148,c,1,12);
   beam('metal',[x-.213,y0+.615,z],[x+.212,y0+.615,z],.064,c,1,12);
   beam('metal',[x,y0+.624,z],[x,y0+.624,z+.19],.074,0xb8422e,1.107,10);
   beam('edge',[x,y0+.815,z],[x,y0+.91,z],.115,c,.479,10);
   k.collision(x,y0+.445,z,.254,.876,.257)
 }
 // Entrance plantings, kept clear of road markings. Large trees are delegated to the main vegetation renderer.
 for(let [x,z,ty,h,w]of [
  [50.011,23.315,1,8.078,.945],[54.051,13.036,0,10.418,.949],[49.791,5.628,3,7.476,.821],
  [47.814,19.117,1,7.686,.748],[59.772,.141,0,8.386,.81],
  [7.014,46.335,0,7.635,.893],[15.231,45.828,0,8.332,.762],[27.373,45.912,2,8.715,.867],[33.497,45.869,1,8.319,.777],
  [4.526,-9.887,3,6.762,.741],[12.156,-9.595,2,7.186,.741],[23.335,-8.974,0,9.131,.916],
  [30.514,-9.292,0,7.923,.893],[41.083,-9.576,2,8.721,.894],[49.751,-10.417,2,7.296,.782],
  [59.371,-13.017,3,8.842,.926],[60.012,-19.286,0,8.182,.882],[62.842,-25.42,1,7.472,.737],
  [65.579,-45.866,1,8.038,.827],[64.594,-39.627,0,10.762,.931],
  [-2.145,-25.052,0,6.972,.741],[-1.57,-30.898,1,6.792,.702]
 ])tree(x,z,ty,h,w);
 for(let [x,z,h,w]of [[47.59,26.331,1.971,1.438],[48.534,22.431,1.933,1.323],[48.155,18.113,1.785,1.462],[50.525,9.326,1.393,1.379],[51.828,5.077,1.267,1.271],[46.516,21.403,1.552,1.32],[65.638,-49.299,1.827,1.374],[61.807,-27.533,1.422,1.044]]){
  tree(x,z,5,h,w,grade(x,z)-.071,false)
 }
 for(let [x,z,q,o]of [[6.94,44.93,16.261,45.117],[18.351,45.213,29.151,44.932],[44.789,27.121,46.899,7.231],[48.898,3.343,53.101,.557],[57.138,-21.831,64.372,-29.121],[62.357,-36.921,64.33,-46.366],[1.113,-31.881,.59,-23.418],[9.451,-13.915,32.463,-14.424]]){
   const g=axis(x,z,q,o),N=Math.ceil(g.L/.818);
   for(let i=0;i<N;i++){
    let [x,,z]=g.at((i+.42)*g.L/N,0,(k.rnd()-.5)*.581);
    tree(x,z,5,.789+k.rnd()*.41,1.471,grade(x,z)-.083,false)
   }
 }
 for(let [x,z]of [[44.511,24.474],[46.503,16.173],[49.814,9.241],[60.656,-21.354],[64.122,-45.032],[35.887,-12.117]]){
  for(let i=0;i<7;i++)shape('leaf','shrub',[x+k.rnd()*1.731,.361,z+k.rnd()*1.351],[.851,.684,.711],k.pick([0x758445,0x56703c,0x426d3a]),k.rnd()*P)
 }
 // Lamps and bollards follow the exterior paths. No duplicated street furniture in the bus lane.
 for(let [x,z,hh,angle]of [[30.231,46.019,5.396,.12],[54.373,26.649,5.176,-1.391],[54.461,43.638,5.691,1.128],[50.615,-8.545,5.151,-.898],[63.718,-23.568,5.816,-.55],[67.554,-49.042,5.317,.432],[-1.002,-31.173,4.054,.171],[.445,14.139,4.113,-half]]){
  const y=grade(x,z),f=turn(k,x,z,angle);
  let c=0x414747;
  beam('metal',[x,y-.051,z],[x,y+hh,z],.071,c,.73,9);
  beam('metal',[x,y,z],[x,y+.287,z],.186,c,.584,10);
  beam('metal',[x,y+hh-.417,z],f.at(.616,y+hh),.04,c,1,8);
  f.box('metal',.442,y+hh,.013,.878,.113,.454,c);
  f.box('streetLamp',.496,y+hh-.079,.009,.616,.053,.364,0xf8eddb);
  let [l,,o]=f.at(.461,0,0);
  light(l,o,y+hh-.238,37.264,12.499);
  k.out.colliders.push({center:k.world(x,y+1.63,z),cylinder:[3.29,.083]})
 }
 for(let [x,z]of [[44.162,28.754],[40.247,45.97],[49.885,-8.775],[61.178,-24.281],[52.857,25.314],[67.199,-31.417],[49.887,46.435],[-1.374,-45.086]]){
  let y=grade(x,z);
  beam('metal',[x,y,z],[x,y+.764,z],.061,0x414a48,1,9);
  beam('streetLamp',[x,y+.764,z],[x,y+.904,z],.073,0xeeeecc,1,9);
  beam('metal',[x,y+.901,z],[x,y+.958,z],.08,0x444847,1,9);
  light(x,z,y+.828,3.34,3.351)
 }
 for(let [x,z,y,power,r]of [[37.652,37.225,5.58,24.12,8.113],[3.684,9.548,5.546,20.6,7.22],[54.177,portalZ,9.16,33.412,10.711],[7.612,Z,7.756,31.815,9.432]])light(x,z,y,power,r);
 for(let [x,z]of [[46.119,45.131],[50.521,45.174]]){
  box('court',x,.368,z,2.296,.701,.861,0x98624b,0,true);
  box('edge',x,.751,z,2.359,.098,.939,0xb58a62);
  box('lawn',x,.819,z,2.157,.055,.824,0x5b4631);
  zone2('二教 · 矮花墙',x,z,39,()=>{
   for(let j=0;j<74;j++){
    let a=x+(k.rnd()-.5)*2.113,w=z+(k.rnd()-.5)*.767,h=.891+k.rnd()*.162;
    for(let q=0;q<6;q++){
     let A=q*2.41+(j%5),dx=Math.sin(A)*.136,dz=Math.cos(A)*.136,c=k.pick([0x4e7133,0x7a8e36,0x557e3f,0x3a6a2e]);
     face('leaf',[a,.858,w],[a+dx*.64-dz*.28,h-.023,w+dz*.64+dx*.28],[a+dx,h-.064,w+dz],[a+dx*.64+dz*.28,h-.023,w+dz*.64-dx*.28],c)
    }
    const fill=k.pick([0xdb695e,0xcd5144,0xeb7a66,0xffc070,0xe08e82]);
    for(let u=0;u<5;u++){
     let A=u*P*.4+1,dx=Math.sin(A)*.031,dz=Math.cos(A)*.031;
     face('leaf',[a,h,w],[a+dx-dz*.61,h+.013,w+dz+dx*.61],[a+dx*1.29,h+.016,w+dz*1.29],[a+dx+dz*.61,h+.013,w+dz-dx*.61],fill)
    }
   }
  })
 }
 // Timber seats along the path between the two buildings.
 for(let [x,z]of [[11.191,-6.861],[32.797,-6.861],[39.677,-6.781]])bench(k,x,z,0);
 signs(k);
 spawn('二教单车位',[-3.686,1.733,22.202],[-1.136,1.099,20.831],'面向橙色停车桩取车，可沿西侧步道骑行。','交通')
}
function bench(k,x,z,a){
 // The Float32 terrace stores 22.15 m as 22.1499996185. Keep the baked face keys exact.
 const f=turn(k,x,z,a),dy=k.grade(x,z),y=Math.abs(dy)<1e-6?0:dy;
 for(let i=0;i<5;i++)f.box('honey',0,y+.439,-.223+.111*i,1.968,.062,.101,0x9b623c);
 for(let j=0;j<3;j++)f.box('honey',0,y+.616+j*.136,-.244,1.922,.113,.061,0x9c6847);
 f.solid(0,y+.236,-.032,1.956,.472,.466);
 for(let j of [-1,1]){
  f.box('metal',.746*j,y+.235,0,.076,.475,.383,0x455050);
  f.box('metal',.746*j,y+.647,-.237,.056,.594,.065,0x455050);
  let v=f.at(.421*j,y+.476,.033);k.seat(...v,P-a,'长椅休息')
 }
 k.shadow(x,z,y,2.514,1.214,a)
}
function signs(k){
 const {T,box,print,mat}=k;
 let f=turn(k,52.849,32.003,half-.153);
 // A campus wayfinding pylon. The panel is viewed from the east path.
 f.box('metal',0,1.048,0,.861,2.089,.228,0x426d69,true);
 f.box('edge',0,1.057,.132,.798,1.954,.036,0x254e4a);
 f.box('edge',0,2.132,0,.967,.106,.332,0x89a69e);
 print(f,0,1.735,.154,.727,.385,'第二教学楼','LECTURE HALL 2','name');
 print(f,0,1.247,.155,.692,.267,'← 正门','MAIN ENTRY','name');
 print(f,0,.756,.155,.651,.229,'检测中心 ↑','','name');
 const g=turn(k,64.758,-29.671,1.393);
 for(let j of [-1,1])g.box('metal',1.361*j,.603,0,.087,1.19,.106,ink);
 g.box('dark',0,1.34,0,3.298,1.648,.197,0x252e30,true);
 g.box('edge',0,2.226,0,3.451,.173,.409,0x333e40);
 const tex=k.materials.make('校内导览',896,420,()=>{},false);
 let fl=0;
 function draw(){
  const c=tex.image.getContext('2d'),font='"PingFang SC","Noto Sans CJK SC",sans-serif';
  c.fillStyle='#eeeade';c.fillRect(0,0,896,420);
  c.fillStyle='#1e5554';c.fillRect(0,0,896,76);
  c.font='bold 36px '+font;c.fillStyle='#fcfafa';c.fillText('检测中心   /   SUSTech CORE LABS',29,50);
  c.fillStyle='#185451';c.font='bold 64px '+font;c.fillText((fl+1)+' F',39,180);
  c.font='bold 28px '+font;
  c.fillText(['西厅和会议室','主入口和中庭','办公区'][fl],37,244);
  c.font='500 21px '+font;c.fillStyle='#56716a';
  c.fillText('南方科技大学',36,366);
  c.fillStyle='#a7c4b8';c.fillRect(304,112,548,253);
  c.fillStyle='#e2e2ce';c.fillRect(379,194,404,97);
  c.fillStyle='#388073';c.fillRect(511,211,158,64);
  c.fillStyle='#bd7854';c.fillRect(401,220,37,42);
  c.fillStyle='#35706c';c.fillRect(451,210,54,66);
  for(let j=0;j<11;j++)c.fillRect(683+4*j,213,2,58);
  c.fillStyle='#e95b41';let [px,py]=[[375,157],[783,242],[803,161]][fl];
  c.beginPath();c.arc(px,py,14,0,Math.PI*2);c.fill();
  c.fillStyle='#214b49';c.font='bold 23px '+font;c.fillText(['M101','入口','办公区'][fl],px+18,py+7);tex.needsUpdate=true
 }
 draw();mat.guide=new T.MeshBasicMaterial({name:'检测中心导览牌',map:tex,toneMapped:false});
 g.side('guide',-1.573,1.573,.594,2.085,.108);
 k.interact(g.at(0,1.364,.111),'切换检测中心楼层图',()=>{fl=(fl+1)%3;draw();return ['一楼西侧为电梯门厅','二楼东侧连接室外大台阶','三楼东侧为办公空间'][fl]},3.11)
}

