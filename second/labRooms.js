import {P,cx as X,cz as Z,base as b,main as a,third as t,roof as r,labEast as E,ink,linen,straw,soffit,ledge,slate,al,green,brick,ochre} from './frame.js';
import {turn,desk,chair,shelving,spots,notes,board,projector,extinguisher} from './common.js';
import {seatAtTalk} from './seminar.js';
import {meetingKit,paperCup} from './meeting.js';
import {slides} from './display.js';
import {northEdge as N,southEdge as S} from './lab.js';
const half=P*.5,B=6.307,cor=0xd4cebd,C=4.474,white=0xe8e9e1;
// Interior walls facing the circulation spine follow the published public-area plan.
// The subdivisions beyond these walls are a walkable interpretation, with the M101 photograph as a room reference.
export function labRooms(k){
 const {box,axis,wall,rect,poly,partition,windows,print,zone2,lamp,lampRows,plant,shadow,beam,toy,interact,spawn}=k;
 for(let [yi,y,H]of [[0,b,a-.254],[1,a,t-.289],[2,t,r-.269]]){
  const cap=y+([2.62,4.421,3.687][yi]),West=yi===2?42.89:47.829;
  const bare=yi===1;
  for(let side of [-1,1]){
   const z=Z+side*B,north=side<0,long=north?15.701:14.006;
   let cols=yi===2?[10.85,18.68,29.732,38.343,42.97,47.836]:[10.85,18.68,29.732,38.343,47.836];
   if(yi===1&&north)cols[3]=36.602;
   const q=yi*2+(north?0:1);
   const slots=[[14.994,24.949,32.479,41.294],[15.557,21.133,34.649,43.714],[15.117,23.434,33.712,45.648],[15.716,24.471,31.796,43.717],[15.715,22.946,34.669,40.752,45.741],[15.828,23.542,32.237,40.285,45.973]][q];
   let gaps=[];
   for(let j=0;j<slots.length;j++){
    const g=slots[j],meeting=yi===0&&north&&!j,c=meeting?'M101 会议室':yi===2?['交流室','办公室','资料室','办公室','办公室'][j]:['设备展室','公共仪器室','仪器室','研讨室'][j];
    const label=meeting?c:c;
    let set={dir:-side,glass:j===3||yi===2,tall:y===b?2.254:2.424,color:j===1?0x797b77:0x92684f,sub:meeting?'MEETING ROOM':yi===2?'OFFICE':j===3?'SEMINAR':'CORE LABS'};
    if(yi===1&&north&&j===3){
     gaps.push([38.259-X,1.675,'',{clear:true,tall:2.32}]);
     gaps.push([43.018-X,1.208,'',{pane:true,y:3.974,h:.858,frame:0x464745}])
    }
    if(!(yi===1&&j===2))gaps.push([g-X,meeting?1.767:yi===2&&j>=3?1.182:1.582,label,set]);
    if(j===1&&y!==b&&(yi!==1||north))gaps.push([27.813-X,2.172,'',{pane:true,y:yi===1?3.972:1.844,h:.602}]);
    if(j===2&&y!==b&&(north||yi===2))gaps.push([(yi===1?35.766:36.301)-X,1.281,'',{pane:true,y:yi===1?3.971:1.844,h:.607}])
   }
   const w=partition(X,z,47.844,z,y,H,gaps,yi===1?0xd2cbba:0xcfcac0,'lime',.22);
   const mar=axis(X,z,47.844,z);
   if(y===a&&!north){
    // VR17 front face, using the stair-end pier as a control point.
    const x=33.004-X,X1=39.155-X;
    mar.box('panel',(x+X1)*.5,5.807,-.129,X1-x,5.035,.042,0xe4d7bc);
    for(let q of [4.02,5.126,6.354,7.608])mar.box('paint',(x+X1)*.5,q,-.159,X1-x,.176,.018,0xc9985e);
    for(let q of [4.591,5.734,6.987,8.155])mar.box('edge',(x+X1)*.5,q,-.152,X1-x,.009,.008,0x7d6e56);
    for(let i=0;i<=5;i++)mar.box('edge',x+(X1-x)*i/5,5.8,-.153,.008,4.99,.009,0xa09171)
   }
   for(let j=0;j<slots.length;j++){
    const x=j===0?4.123:cols[j],x1=cols[j+1],mid=(x+x1)/2;
    let end=north?N(x1):S(x1);
    // The VR 17 galleries have a blank outer wall here. Access these two
    // rooms from the shared vestibule on the west, inside the wing.
    if(yi===1&&j===2)partition(x,z,x,north?N(x):S(x),y,H,[[1.926,1.538,'仪器室',{dir:side,tall:2.358,color:0x887762,sub:'CORE LABS'}]],white,'lime',.164);
    else if(j)wall(x,z,x,north?N(x):S(x),y,H,white,.164);
    const q=side*(Math.abs(end-z)>14?13.911:Math.abs(end-z)-.15);
    const capPts=north?[[x+.088,N(x)+.101],[x1-.085,N(x1)+.101],[x1-.085,z-.136],[x+.084,z-.136]]:[[x+.087,z+.136],[x1-.083,z+.136],[x1-.083,S(x1)-.095],[x+.087,S(x)-.094]];
    if(yi===1&&north&&j===3){
     northMezzanine(k,x,x1,z,H);
     continue
    }
    poly('panel',capPts,cap-.084,cap+.015,0xe4e4de,false);
    const w=x1-x;
    zone2('检测中心 · '+(yi+1)+'层'+(north?'北':'南')+'翼 '+(j+1),mid,z+side*7.211,23,()=>{
     let limb=north?Math.min(z-N(x1)-.78,18.1):Math.min(S(x1)-z-.774,15.812);
     const sx=x+.664,X2=x1-.698;
     if(yi===0&&north&&j===0){
      conference(k)
     }else{
      lampRows(sx,z+side*.827,X2,z+side*limb,cap-.097,w<5?1:w<10?3:4,5,.326);
      if(yi===2||j===3)offices(k,x,x1,z,side,limb,y,j,yi);
      else instruments(k,x,x1,z,side,limb,y,j,yi)
     }
    },y-.56,cap+.677)
   }
   if(y===t)wall(47.843,z,47.843,north?N(47.843):S(47.843),y,H,white,.151);
   for(let j of [1,3]){
    if(yi===1&&north&&j===3)continue;
    const g=cols[j]-X;
    extinguisher(k,w,g+.984,y,-side)
   }
  }
 }
 // Third-floor east offices. The partition rows terminate at the inclined band of glass.
 for(let [i,z,q]of [[0,N(47.84),Z-B],[1,Z-B,Z+B],[2,Z+B,S(47.82)]]){
  let x=i===0?53.427:i===1?51.612:50.024;
  zone2('检测中心 · 东侧办公空间 '+i,x,(z+q)/2,28,()=>{
   const c=(z+q)*.5;
   const X=i===0?58.115:i===1?55.417:52.306;
   for(let j=0;j<3;j++){
    const zz=z+1.441+((q-z)-2.647)*j*.5;
    k.lampRows(48.633,zz-.026,X-.269,zz+.026,t+3.921,i===2?1:3,1,.336)
   }
   if(i===0){
    for(let x of [50.674,54.991])for(let j=0;j<4;j++){
     const z0=z+2.567+j*3.137;
     desk(k,x,z0,t,1.956,1.071,0,0xc6ab89,{frame:0x989e9f});
     k.monitor(x+.131,z0-.133,t+.762,0,.571,(j+i)%4);
     chair(k,x+.04,z0+.965,t,0,{roller:true,solid:true,color:0x485455,label:'窗边工位'});
     notes(k,x-.586,t+.762,z0+.088,.078)
    }
    plant(57.831,z+1.369,t,1.805);
    shelving(k,48.354,z+4.688,t,6.214,2.277,.511,half,{boxes:true})
   }else if(i===1){
    desk(k,52.159,Z,t,5.492,1.489,half,0xceb892,{frame:0x7f837b,block:true});
    for(let j=0;j<5;j++)for(let s of [-1,1])chair(k,52.148+s*1.326,Z-2.146+j*1.073,t,s>0?half:-half,{roller:true,soft:true,solid:true,color:0x485052,label:'会议座位'});
    board(k,52.295,z+.162,t+1.744,0,3.876,1.613,0xe1e1d6);
    toy(52.117,Z-.697,t+.768,.214,.032,.282,0xe1d7c5,'会议资料',.128,0x536a76);
    plant(55.481,z+1.211,t,2.095);plant(53.363,q-1.221,t,1.637);
    notes(k,52.497,t+.76,Z+1.132,.197)
   }else{
    for(let j=0;j<3;j++){
     const z0=z+4.889+j*3.104;
     desk(k,50.543,z0,t,2.306,.987,0,0xbfa387);
     k.monitor(50.682,z0-.115,t+.767,0,.585,j+1);
     chair(k,50.631,z0+.946,t,0,{roller:true,solid:true,label:'窗边工位'});
     notes(k,49.849,t+.757,z0+.166)
    }
    plant(51.805,q-1.074,t,1.94)
   }
  },t-1.09,r+.418)
 }
 spawn('检测中心 M101',[14.364,b+1.633,-51.249],[11.288,b+1.395,-59.476],'会议桌旁有可坐的转椅，靠近电脑可换页。','科研');
 spawn('检测中心三楼',[49.318,t+1.642,Z+4.411],[54.056,t+1.12,Z-1.026],'东侧玻璃带内的会议区。沿走廊向西可到电梯厅。','科研')
}
// VR17 back face establishes the clear opening and ascending run. The high
// sidelight is in line with the split level above. The subdivision beyond
// the landing is inferred from the available slab and clear headroom.
function northMezzanine(k,x,X,z,H){
 const {rect,wall,box,zone2,lampRows,beam,rail}=k;
 const y=a+3.49, start=z-.024, end=start-5.83, north=N(x)+.137;
 const grey=0x8f8d89, metal=0x6d6966, sw=1.682;
 k.flight(38.259,start,38.259,end,sw,a,y,20,{id:'stone',c:grey,tread:0x8e8c88});
 for(const sign of [-1,1]){
  const x0=38.259+.919*sign,dx=38.259+.83*sign;
  wall(x0,z-.093,x0,end,a,H,0xd7d2c9,.16);
  for(let i=0;i<20;i++){
   box('edge',dx,a+(i+1)*.1745+.043,start-(i+.5)*.2915,.016,.086,.295,0x6c6e6e);
  }
  // Low, wall-mounted stainless grab rails, clear of the walkable width.
  const path=t=>[38.259+sign*.757,a+.965+3.49*t,start-5.83*t];
  beam('rail',path(.013),path(1),.023,metal,1,9);
  for(let j=0;j<=5;j++){
   let p=path(.024+.19*j);
   beam('rail',[p[0],p[1]-.065,p[2]],[dx,p[1]-.065,p[2]],.011,metal,1,6);
   beam('rail',p,[p[0],p[1]-.075,p[2]],.011,metal,1,6)
  }
 }
 rect('stone',x+.052,north,X-.047,end+.002,y,0xcac6ba,true,.222);
 rect('stone',39.262,end,X-.047,z-.071,y,0xcac6ba,true,.222);
 rect('stone',x+.052,end,37.258,z-.071,y,0xcac6ba,true,.222);
 rect('paint',x+.052,north,X-.091,z-.069,H-.074,0xd3d3cf,false,.059);
 // The narrow west return is solid at the edge of the landing.
 wall(x+.071,end,37.344,end,a,H,0xd4d4ce,.101);
 wall(x+.071,north,X-.091,north,a,H,0xd3d4d1,.128);
 box('edge',38.906,a+2.192,z+.034,.181,.179,.093,0xe7e2d5);
 zone2('检测中心 · 北廊夹层',43.396,-53.74,28,()=>{
  lampRows(41.58,north+.18,47.147,z-.13,H-.153,2,4,.261);
  lampRows(41.683,north+.18,47.147,z-.15,y-.241,2,4,.245);
  for(const level of [a,y]){
   offices(k,40.723,X,z,-1,14.82,level,3,1);
   shelving(k,37.31,-57.077,level,4.37,1.72,.506,-half,{boxes:true,m:4,coat:0xaea699})
  }
 },a-.57,H+.176);
}
// OSRP's M101 photo shows a shallow, cool silver ceiling with each
// diffuser spanning roughly twelve cells. Project the two sides of each
// fin into screen space and integrate its coverage over one pixel. This
// keeps the strips visible at arm's length without a moving moire pattern.
function meetingCeiling(k,x0,rear,x1,front,y){
 const {box,face,rect}=k;
 const X=9.547,Z=-60.618,dx=3.8,dz=3.2,pitch=.10;
 const grid=k.mat.m101Grid=k.mat.edge.clone();
 grid.name='检测中心 M101 · 银灰格栅';
 grid.roughness=.54;grid.metalness=.14;
 grid.customProgramCacheKey=()=>'m101-silver-grid';
 grid.onBeforeCompile=s=>{
  const vary='varying vec2 cellM;varying vec3 rayM;\n';
  s.vertexShader=vary+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   cellM=(position.xz-vec2(${X},${Z}))/${pitch};
   rayM=(cameraPosition-(modelMatrix*vec4(position,1.)).xyz)*mat3(modelMatrix);
  `);
  s.fragmentShader=vary+`
   // Antiderivative of a unit-period train of flat extrusions.
   vec2 ceilingCover(vec2 p,vec2 width,vec2 pixel){
     vec2 a=p+.5*(width-pixel),b=a+pixel;
     return clamp(((floor(b)-floor(a))*width+min(fract(b),width)-min(fract(a),width))/pixel,0.,1.);
   }
  `+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 pixel=max(fwidth(cellM),vec2(.002));
   vec2 slant=clamp(.148*rayM.xz/max(.07,-rayM.y),vec2(-.93),vec2(.93));
   vec2 sides=ceilingCover(cellM-.5*slant,vec2(.055)+abs(slant),pixel);
   vec2 lip=ceilingCover(cellM,vec2(.055),pixel);
   float rail=max(sides.x,sides.y),rim=max(lip.x,lip.y);
   vec3 silver=mix(vec3(.536,.601,.704),vec3(.359,.428,.521),rail);
   silver=mix(silver,vec3(.915,.954,1.),rim);
   vec2 periodM=vec2(${dx/pitch},${dz/pitch});
   vec2 nearM=abs(cellM-periodM*clamp(floor(cellM/periodM+.5),vec2(0.),vec2(1.,4.)));
   vec2 penM=max(nearM-vec2(5.98,.94),vec2(0.));
   float bulbM=exp(-.039*dot(penM,penM));
   diffuseColor.rgb*=silver;
  `).replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   totalEmissiveRadiance+=silver*(vec3(.066,.071,.093)+.098*bulbM+.082*exp(-.0033*dot(penM,penM)));
  `);
 };
 rect('paint',x0,rear,x1,front,y+.063,0xd8dee7,false,.049);
 face('m101Grid',[x0,y,rear],[x1,y,rear],[x1,y,front],[x0,y,front]);
 for(let x of [x0+.094,x1-.097])box('edge',x,y-.003,(rear+front)/2,.039,.022,front-rear,0xb0bac6);
 for(let z of [rear+.093,front-.074])box('edge',(x0+x1)*.5,y-.003,z,x1-x0,.022,.036,0xb5bdc8);
 for(let i=0;i<2;i++)for(let j=0;j<5;j++){
   const x=X+i*dx,z=Z+j*dz;
   box('edge',x,y-.003,z,1.21,.014,.204,0xcfd7df);
   box('glow',x,y-.012,z,1.178,.007,.177,0xecf5ff);
   for(let a of [-1,1]){
     box('edge',x,y-.011,z+.094*a,1.195,.008,.013,0xadb6c4);
     box('edge',x+.596*a,y-.009,z,.013,.012,.176,0xe4e9ed)
   }
 }
}

function conference(k){
 const {axis,box,rect,beam,wall,shadow,seat,plant,lampRows,print,toy,zone2,screen,monitor}=k;
 const cx=11.642,z=-56.695,L=6.718;
 const top=b+2.53;
 // Infer the room width from the clear gap between the meeting chairs, back row
 // and two square clerestories. The two storage alcoves stay open at the lobby.
 const x0=7.247,x1=15.595,rear=-62.318,front=-46.11;
 wall(x0,-48.26,x0,rear,b,top,0xced2d5,.172);
 wall(x1,-49.232,x1,rear,b,top,0xd4d7d8,.183);
 box('lime',15.315,b+1.271,-55.815,.435,2.542,4.668,0xefeeee,0,true);
 const wp=[8.316,14.309];
 k.partition(x0,rear,x1,rear,b,top,wp.map(x=>[x-x0,.844,'',{pane:true,y:1.431,h:.806,frame:0x282f39}]),0xd8dcde);
 for(let x of wp){
  box('diffuser',x,b+1.829,rear-.129,.831,.809,.029,0xcbd3cc);
  box('edge',x,b+1.415,rear+.128,.958,.041,.232,0xd2d3ce);
  for(let j of [-1,1])box('edge',x+j*.424,b+1.834,rear+.066,.049,.91,.11,0x434847);
 }
 for(let q of [x0+.09,x1-.083])box('edge',q,b+.066,-55.746,.033,.134,12.717,0x6b7177);
 k.floor('carpet',x0-.016,front-16.23,x1+.052,front,b+.011,0xb1b2bd,2,2);
 for(let j=0;j<3;j++){
   const x=j===0?5.617:j===1?6.869:16.627,z=j===0?-60.102:j===1?-53.673:-56.927;
   shelving(k,x,z,b,j===0?2.976:3.433,1.612,.466,j===0?half:j===1?-half:half,{boxes:true,m:4,coat:0xc8cbd1})
 }
 for(let x of [5.37,17.449])lampRows(x-.6,rear+.471,x+.6,-46.711,top,1,4,.308);
 meetingCeiling(k,x0,rear,x1,front,top);
 desk(k,cx,z,b,L,2.488,half,0xf3dba9,{frame:0xabb2bd,block:true});
 for(let j=1;j<5;j++)box('edge',cx,b+.754,z-L*.5+j*L/5,2.463,.003,.006,0xbb976b);
 for(let j=0;j<7;j++)for(let s of [-1,1]){
  const px=cx+s*(1.79+.072*Math.sin(j*2.31)),pz=z-2.727+.901*j;
  chair(k,px,pz,b,(s===1?half:-half)+.058*Math.sin(3*j+s*4),{roller:true,perf:true,solid:true,color:0x2e3339,frame:0x20282a,label:'M101 会议椅'});seatAtTalk(k,true,j+1,s<0?1:2);
  if((j+s)%3===0)notes(k,cx+s*.866,b+.758,pz,half*s-.118);
  // Pale yellow paper cups on the conference table.
  if((j+2*s)%4!==0){
   const x=cx+s*(.891+.071*Math.sin(j*3.9+s)),zz=pz+.224+.056*Math.cos(j*1.71+s);
   paperCup(k,x,b+.752,zz,.312*j+.9*s)
  }
 }
 for(let j=0;j<7;j++)for(let side of [-1,1]){
   const x=side<0?7.81:j<3?14.982:j<6?14.632:14.981;
   chair(k,x,z-4.311+1.192*j,b,(side>0?half:-half)+.156*Math.sin(j*2.76+side),{roller:true,perf:true,solid:true,color:0x2a313a,frame:0x20242a,label:'旁听座位'});seatAtTalk(k,true,j+1,side<0?3:4)
 }
 plant(8.482,-61.595,b,1.384);plant(14.918,-61.475,b,1.453);plant(15.029,-59.731,b,1.398);
 box('paint',15.261,b+2.158,-61.438,.395,.339,1.13,0xd5dbe0);
 box('edge',15.05,b+2.064,-61.438,.029,.067,.963,0x727a7c);
 box('edge',15.012,b+2.025,-61.438,.128,.018,1.028,0xe6ebed);
 box('signal',15.045,b+2.226,-61.813,.022,.024,.051,0x81b683);
 beam('edge',[15.274,b+2.138,-61.933],[14.911,b+1.988,-62.161],.033,0xdddedd);
 beam('edge',[14.909,b+1.99,-62.161],[14.697,b+.793,-62.169],.036,0xc8cac9);
 plant(6.433,-48.201,b,1.611);plant(17.776,-48.215,b,1.466);
 const U=turn(k,11.583,-53.951,P);
 U.box('dark',0,b+.785,0,.417,.025,.297,0x464748);
 k.screen(U,0,b+.928,-.132,.388,.232,1);
 const f=turn(k,11.678,-47.013,P);
 f.box('inside',0,b+1.261,0,4.636,2.467,.173,0xe3e4e2);
 slides(k,'m101Slides','M101 投影','检测中心     /     M101',[11.678,b+1.38,-47.12],P,3.451,[11.583,b+.998,-53.95]);
 // Anchor the existing projector to the underside of the grille.
 projector(k,11.682,-51.739,b+2.153,top-b-2.153,0);
 toy(11.672,-55.03,b+.759,.238,.033,.318,0xe4d6b5,'参会手册',-.043,0x997553);
 const plug=turn(k,12.059,-55.48,half);
 plug.box('dark',0,b+.786,0,.254,.071,.102,0x494b4d);
 for(let s of [-1,1]){
   const p=t=>[12.061-.472*t+s*Math.sin(2.34*t)*(.255+.179*Math.cos(t*9)),b+.769+.013*Math.sin(8*t)**2,-55.484+1.537*t+.09*Math.sin(t*10+s)];
   for(let i=0;i<25;i++)beam('dark',p(i/25),p((i+1)/25),.0059,0x23282a,1,5)
 }
 meetingKit(k,b);
 for(let i=0;i<14;i++)for(let j=0;j<4;j++)U.box('edge',(i-6.5)*.024,b+.799,(j-1.5)*.022,.022,.003,.019,0x171b1e)
}
function offices(k,x,X,z,s,L,y,j,level){
 const w=X-x,xx=(x+X)*.5,front=s<0?0:P;
 const rows=w>8?3:2,bench=w>9?2.613:1.693;
 if(level===2&&j<2)shelving(k,x+.364,z+s*(L-.837),y,2.473,2.174,.486,half,{boxes:true});
 for(let i=0;i<rows;i++){
  let zz=z+s*(3.757+i*3.436);
  desk(k,xx,zz,y,bench,.91,0,0xbdaa88,{frame:0x7b7d7b});
  const x1=xx+Math.max(.0,(w-6)*.066);
  k.monitor(x1,zz+.093*s,y+.751,front,.597,(i+j)%4);
  chair(k,x1,zz-.894*s,y,front,{roller:true,color:0x3a4547,solid:true,label:'办公椅'});
  if(w>6){
   notes(k,xx-.663,y+.76,zz-.103*s,.098);
   chair(k,xx-.754,zz+.938*s,y,front+P,{simple:true,solid:true,color:0x5d7470})
  }
 }
 k.plant(X-.847,z+s*(L-.518),y,1.534);
 if(w>6)board(k,X-.177,z+s*6.296,y+1.731,-half,4.043,1.379,0xd4dad5)
}
function instruments(k,x,X,z,s,L,y,j,level){
 const {box,beam,shape,screen,monitor,notes:annotate,print,interact,mat,plant,shadow}=k;
 const mid=(X+x)/2;
 const q=turn(k,mid,z+s*4.777,s===1?P:0);
 for(let j0 of [-1,1]){
  let xx=mid+j0*2.153,zz=z+s*(j0>0?4.912:9.571);
  rectifier(k,xx,zz,y,j0*.19,(j+j0+3)%4);
  box('inside',xx,y+1.94,zz,2.235,.133,1.824,0xc7cdc9);
  box('metal',xx,y+2.195,zz,.264,.391,.26,0xb2b7b6);
  box('edge',xx,y+2.375,zz,1.026,.119,.311,0xc3c8c5);
  let dx=xx-1.639*j0;
  desk(k,dx,zz,y,1.465,.755,j0>0?-half:half,0xc3beb3,{frame:slate,mat:'inside'});
  monitor(dx+.072*j0,zz,y+.761,j0>0?-half:half,.609,(j+2)%4);
  chair(k,dx-.733*j0,zz,y,j0>0?-half:half,{roller:true,solid:true,color:0x4b6264,label:'值班位'})
 }
 if(X-x>9)shelving(k,x+.492,z+s*5.824,y,4.816,1.937,.521,half,{boxes:true,coat:0xbac5bf});
 // Interpretive display: cycle procedural micrographs, without instrument operation or workflows.
 if(level===1&&s<0&&j===1)displaySamples(k,mid,z+s*12.628,y,s);
 else{
  const a=turn(k,mid,z+s*12.623,s===1?P:0);
  a.box('panel',0,y+1.077,0,4.126,2.154,.727,0xc7cfcd,true);
  for(let i=-2;i<=2;i++){
   a.box('edge',i*.806,y+1.036,.375,.775,1.988,.029,0xd8dcd8);
   a.box('dark',i*.806+.285,y+.935,.407,.032,.285,.033,slate);
   a.box('opaque',i*.806,y+1.632,.402,.582,.309,.012,0x6b8588)
  }
 }
}
function rectifier(k,x,z,y,a,i){
 const f=turn(k,x,z,a);
 const tone=[0x838595,0x4e7b81,0x747066,0x69778d][i];
 f.box('edge',0,y+.134,0,1.934,.237,1.442,0x495255);
 f.box('panel',0,y+1.083,0,2.098,1.686,1.579,0xe0e4df,true);
 f.box('metal',0,y+1.161,.795,1.853,1.334,.029,tone);
 f.box('edge',-.079,y+1.183,.826,1.567,1.015,.036,0xcfd2d0);
 k.screen(f,-.111,y+1.247,.843,.678,.439,i);
 for(let r=0;r<9;r++)f.box('dark',-.548+r*.136,y+.796,.856,.084,.055,.023,slate);
 f.box('signal',.65,y+1.641,.861,.043,.048,.027,0x5be5b5);
 for(let s of [-1,1])f.box('edge',s*1.047,y+1.191,0,.023,.77,1.331,0xa3a9a7);
 k.shadow(x,z,y,3.481,2.873,a)
}
function displaySamples(k,x,z,y,side){
 const {T}=k;
 const f=turn(k,x,z,0);f.box('metal',0,y+1.901,0,4.462,2.418,.142,0x344148,true);
 f.box('metal',0,y+.316,0,.483,.661,.441,0x627277,true);
 const tex=k.materials.make('晶格演示',1024,544,()=>{},false);
 let n=0;
 function update(){
  const c=tex.image.getContext('2d'),w=1024,h=544;
  c.fillStyle='#091b23';c.fillRect(0,0,w,h);
  c.save();c.translate(516,296);c.rotate(-.157+n*.174);
  const cell=42+n*8;
  for(let i=-17;i<18;i++)for(let j=-10;j<11;j++){
   if((n===1&&(i-j)%3===0)||(n===2&&i===2&&j===-1))continue;
   let x0=(i+.5*(j%2))*cell,z0=j*cell*.854;
   const g=c.createRadialGradient(x0,z0,1,x0,z0,cell*.465);
   g.addColorStop(0,n===0?'#d9f4f0':'#ffdead');g.addColorStop(.216,'#6fcfc7');g.addColorStop(1,'#15282b00');
   c.fillStyle=g;c.fillRect(x0-cell*.52,z0-cell*.52,cell*1.05,cell*1.05)
  }
  c.restore();c.fillStyle='#112631';c.fillRect(0,0,w,71);c.fillRect(0,h-52,w,52);
  c.font='500 30px "PingFang SC","Noto Sans CJK SC",sans-serif';c.fillStyle='#f7f9ef';c.fillText('检测中心      /      晶格示意',31,46);
  c.font='500 25px "PingFang SC","Noto Sans CJK SC",sans-serif';c.fillText(['三角点阵','蜂窝状排列','单点空位'][n],31,h-17);c.fillText('0'+(n+1)+' / 03',875,h-17);tex.needsUpdate=true
 }
 update();
 k.mat.crystal=new T.MeshBasicMaterial({name:'检测中心 · 晶格示意图',map:tex,toneMapped:false});
 f.side('crystal',-2.179,2.179,y+.738,y+3.065,.079);
 k.interact(f.at(0,y+1.416,.179),'查看下一种晶格示意',()=>{n=(n+1)%3;update();return ['三角点阵','蜂窝状排列','单点空位'][n]},3.166);
 k.spawn('检测中心仪器展室',[x+1.24,y+1.625,z+3.458],[x,y+1.83,z],'展屏可轮换三种晶格示意图。','科研')
}

