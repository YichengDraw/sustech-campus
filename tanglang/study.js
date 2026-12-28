import models from './office-model.json';
// B1 public reading room and community forum. 2018 opening reports describe
// the two floors. The forum setup follows the publicly photographed 2020 event.
import {at,p3,distance,mix,seedRand} from '../center/kit.js';
import {frame} from '../gym/frame.js';
import {armchair,plant,cushion,cascade,luminaire,dark,steel,warm} from './officeObjects.js';
import {panel,covers} from './readingArt.js';
const bone=0xefe8db,navy=0x173e91,ink=0x26282b,oak=0xd2a777,edge=0xe0ba86;
const pi=Math.PI;

function bookcase(f,x,y,z,n=4,high=6,version=1){
 const k=f.k,w=.82*n,h=.346*high+.156;
 f.ctr(x,y+h*.5,z-.162,w,h,.312,oak,'iWood',0,true,true);
 f.ctr(x,y+.076,z+.015,w,.145,.096,0xa87645,'iWood');
 for(let i=0;i<=n;i++)f.ctr(x-w*.5+i*.82,y+h*.5,z-.093,.043,h,.461,edge,'iWood');
 for(let i=0;i<=high;i++)f.ctr(x,y+.136+i*.346,z-.068,w+.067,.042,.431,edge,'iWood');
 for(let i=0;i<high;i++)for(let j=0;j<n;j++){
  const l=x-w*.5+j*.82+.022,r=l+.773;
  const yy=y+.157+i*.346,s=l+.003,t=r-.005;
  const col=((j+version*3)%5)*.197,u=(i+version)%6,v=.00048+u/6;
  const front=z+.067;
  k.face([[s,yy],[t,yy],[t,yy+.304],[s,yy+.304]].map(([a,b])=>f.pt(a,b,front)),0xffffff,'iLibrary',[[col,v],[col+.187,v],[col+.187,v+.16617],[col,v+.16617]]);
  if((j*3+i*5+version)%11===0){
   f.ctr(l+.462,yy+.141,front+.032,.182,.281,.039,(j+i)%2?0xe0d2a5:0x444d60,'iIvory');
   f.ctr(l+.462,yy+.203,front+.054,.109,.018,.01,0xeae4bc,'iIvory');
  }
 }
 k.shadow(f.p(x,z-.124),y,w+.601,.917,f.a);
}

function audience(f,x,y,z,i){
 const {k}=f,q=f.p(x,z);
 const cover=i%4===2?0xf3f0e4:0xeeeada;
 // White fitted cloth over the four corners, with a blue band around the back.
 cushion(f,x,y+.216,z,.513,.434,.472,cover,-pi*.5);
 cushion(f,x+.214,y+.654,z,.115,.546,.469,cover);
 cushion(f,x+.223,y+.638,z,.121,.147,.481,navy);
 for(const s of [-1,1]){
  f.ctr(x+.312,y+.625,z+.047*s,.059,.107,.093,navy,'iMatte',.112*s);
  f.ctr(x+.288,y+.502,z+.055*s,.019,.188,.088,0x234d9a,'iMatte',.096*s);
 }
 k.solidBox(q,y+.211,.466,.423,.426,f.a);
 k.solidBox(f.p(x+.224,z),y+.661,.076,.46,.427,f.a);
 k.seat(f.p(x-.066,z),y,-pi/2-f.a,'坐下听讲',.427);
 k.shadow(q,y,.846,.747,f.a);
}

function sail(f,x,y,z,s=1){
 const {k}=f;
 const V=(u,b,v)=>f.pt(x+u*s,y+b*s,z+v*s);
 f.ctr(x,y+.072*s,z,.681*s,.151*s,1.29*s,0x55352d,'iWood');
 f.ctr(x,y+1.399*s,z,.038*s,2.707*s,.038*s,0xc79d69,'iMetal');
 const hull=[[.041,.136,-.678],[.084,.134,.641],[.297,.343,1.051],[.254,.339,-1.096]];
 k.face(hull.map(p=>V(...p)),0xa8342a,'iIvory');
 k.face([V(.27,.385,-1.069),V(.269,.4,.954),V(-.246,.4,.951),V(-.246,.39,-1.072)],0x935033,'iWood');
 for(const side of [-1,1]){
  const w=side>0?.811:.604;
  for(let j=0;j<6;j++)for(let i=0;i<4;i++){
   const point=(a,b)=>{
    const u=mix(.438,2.679,b),v=(.017+w*(1.-b)*a)*side;
    return V(.237*Math.sin(Math.PI*a)*(1.-.731*b),u,v);
   };
   k.face([[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([a,b])=>point(a/4,b/6)),side===1?0xb23a34:0xd34835,'iIvory');
  }
  f.beam(x,y+.431*s,z+side*w*s,x,y+2.674*s,z,.009*s,0xd9a069,'iMetal');
 }
}

function stage(f,o,top){
 const {k}=f,y=o.y,b=y+.317;
 f.block(-19.24,-9.231,-15.539,-.813,y,b,0x737887,'iMatte');
 f.ctr(-15.497,y+.161,-5.021,.083,.301,8.377,0x1c2640,'iMatte');
 f.deck(-15.54,-6.801,-15.214,-3.51,y+.155,0x747987,'iMatte',.158);
 const ramp=(x,z)=>mix(b,y,Math.min(1,Math.max(0,(f.uv([x,z])[0]+15.54)/3.075)));
 f.deck(-15.54,-2.136,-12.464,-.844,ramp,0x80848e,'iMatte',.108);
 f.ctr(-19.236,y+2.491,-5.102,.883,4.969,9.357,0xe6ded4,'iIvory',0,false,true);
 f.ctr(-18.696,y+2.573,-4.911,.221,4.238,6.994,0x171824,'iMetal',0,false,true);
 panel(o,-18.567,y+2.537,-4.928,6.686,3.662);
 for(const s of [-1,1]){
  // Warm light strip behind the folded stone reveals.
  for(let i=0;i<3;i++){
   const t=-4.911+s*(3.718+.182*i);
   f.ctr(-18.767+.09*i,y+2.502,t,.229,4.974,.207,bone,'iMarble',-.42*s);
   f.ctr(-18.641+.093*i,y+2.498,t-.098*s,.032,4.81,.038,0xffe0a6,'iStrip');
  }
  for(let i=0;i<2;i++)f.ctr(-15.918,b+.339,-5.06+s*(3.477+.077*i),.527,.678,.078,ink,'iMetal');
 }
 for(let j=0;j<5;j++)armchair(f,-16.982,b,-2.144-j*1.167,-pi*.5,.933,0xf1eee8,'坐在台上',true);
 sail(f,-17.809,b,-8.353,.711);
 // Lectern and attached pair of flexible microphones.
 f.ctr(-16.223,b+.513,-7.501,.494,1.042,.622,0xa75d45,'iWood',0,false,true);
 f.ctr(-16.223,b+1.068,-7.501,.601,.071,.739,0xbb7956,'iWood');
 for(let s of [-1,1]){
  const z=-7.501+s*.159;
  f.beam(-16.053,b+1.107,z,-16.184,b+1.335,z,.011,ink,'iMetal');
  f.beam(-16.184,b+1.335,z,-16.326,b+1.383,z,.014,ink,'iMetal');
  f.beam(-16.326,b+1.383,z,-16.405,b+1.404,z,.025,ink,'iMatte');
 }
 f.sign(-15.973,-7.235,-15.973,-7.787,b+.699,.137,'智 园','#fff0e2','',38);
 for(let j=0;j<7;j++){
  const z=-1.432-j*1.196;
  f.ctr(-15.624,top-.719,z,.138,.466,.14,0x141820,'iMetal');
  f.beam(-15.621,top-.919,z,-15.787,top-1.116,z,.141,0x262727,'iMetal');
  f.beam(-15.787,top-1.116,z,-15.813,top-1.149,z,.106,0xf6eddb,'iStrip');
  o.lights.push([-15.94,top-y-1.275,z,.73]);
  o.lights.push([-17.269,top-y-1.19,z,.674]);
 }
 for(let i=0;i<8;i++){
  const x=-10.978+i*1.031;
  for(let j=0;j<8;j++){
   const z=-2.091-j*.667-(j<4?0:.643);
   audience(f,x,y,z,i+j*7);
  }
 }
 for(let p of [-3.059,-6.438]){
  f.ctr(-11.573,y+.381,p,.594,.757,2.479,0x153c88,'iMatte',0,true,true);
  f.ctr(-11.562,y+.764,p,.676,.044,2.568,0x214fa9,'iMatte');
  for(let j=0;j<34;j++)f.ctr(-11.851,y+.394,p+(j-16.5)*.073,.095,.679,.038,j%3===1?0x20418a:0x244b9d,'iMatte');
  for(let j=0;j<4;j++){
   const z=p-.923+.621*j;
   f.ctr(-11.583,y+.844,z,.124,.106,.221,0xeae0d6,'iIvory');
   f.ctr(-11.421,y+.795,z,.143,.018,.212,0x475075,'iIvory');
   k.cyl(f.p(-11.693,z+.238),y+.899,.036,.212,0xbbd3d3,'iMetal');
   k.cyl(f.p(-11.693,z+.238),y+.92,.037,.064,0x357aba,'iIvory');
   k.cyl(f.p(-11.693,z+.238),y+1.018,.023,.041,0xe7e9dd,'iIvory');
  }
 }
}

function coffee(f,o,top){
 const {k}=f,y=o.y;
 f.block(6.703,-15.776,13.47,-14.814,y,y+1.014,0x845b42,'iWood');
 f.ctr(10.084,y+1.036,-15.284,6.904,.087,1.146,0x524c42,'iIvory');
 for(let j=0;j<48;j++)f.ctr(6.787+j*.137,y+.526,-14.785,.07,.897,.054,0xb98055,'iWood');
 f.ctr(10.087,y+.985,-14.748,6.681,.031,.029,0xffe7c5,'iStrip');
 f.ctr(10.261,y+1.281,-17.219,7.24,2.522,.621,0x9e7150,'iWood');
 for(let m=0;m<4;m++){
  const x=7.372+m*1.863;
  f.ctr(x,y+1.91,-16.921,1.578,1.618,.154,0x493e36,'iWood');
  for(let j=0;j<4;j++){
   f.ctr(x,y+1.088+j*.417,-16.816,1.587,.046,.437,0xc49c78,'iWood');
   f.ctr(x,y+1.049+j*.417,-16.825,1.574,.011,.151,0xffe5c1,'iStrip');
   if(j<3)for(let i=0;i<6;i++){
    const u=x+.221*i-.556;
    k.cyl(f.p(u,-16.743),y+1.239+j*.417,.068,.232,(j+i)%2?0xb48b60:0xebe3ce,'iIvory',false,false,'tube');
    k.cyl(f.p(u,-16.743),y+1.361+j*.417,.069,.029,dark,'iMetal',false,false,'tube');
    f.ctr(u,y+1.262+j*.417,-16.674,.097,.06,.015,0x544433,'iIvory');
   }
  }
 }
 f.sign(8.931,-16.738,11.447,-16.738,y+3.061,.246,'图书室 · 咖吧','#fff0cc','',51);
 f.ctr(12.096,y+1.246,-15.431,.895,.313,.604,steel,'iMetal');
 f.ctr(12.096,y+1.584,-15.323,.949,.414,.587,0x414847,'iMetal');
 f.ctr(12.096,y+1.773,-15.314,.967,.036,.609,0xb1ad9f,'iMetal');
 for(let j=-1;j<=1;j++){
  const x=12.096+.263*j;
  k.cyl(f.p(x,-15.082),y+1.39,.083,.207,steel,'iMetal',false,false,'tube');
  f.beam(x,y+1.344,-15.028,x+.135,y+1.344,-14.887,.016,ink,'iMetal');
 }
 for(let i=0;i<5;i++){
  const x=7.816+i*.991;
  k.cyl(f.p(x,-13.764),y+.731,.227,.084,0x91613c,'iWood');
  k.cyl(f.p(x,-13.764),y+.346,.054,.692,dark,'iMetal',false,true);
  k.cyl(f.p(x,-13.764),y+.059,.237,.119,dark,'iMetal');
  k.solidBox(f.p(x,-13.764),y+.371,.376,.742,.355,f.a);
  k.seat(f.p(x,-13.764),y,-f.a,'坐在咖啡吧台',.761);
  const u=x+.019;
  f.beam(u,top-.714,-14.685,u,y+2.227,-14.685,.011,ink,'iMetal');
  k.cyl(f.p(u,-14.685),y+2.165,.127,.18,0xd3a166,'iMetal');
  k.cyl(f.p(u,-14.685),y+2.075,.106,.022,0xffdfb4,'iStrip');
  o.lights.push([u,1.983,-14.685,.409]);
 }
 f.ctr(8.338,y+1.209,-15.27,.397,.249,.183,0x363a37,'iMetal');
 f.ctr(8.338,y+1.441,-15.308,.597,.41,.077,0x212b28,'iMetal');
 f.ctr(8.338,y+1.442,-15.266,.551,.366,.017,0x6c9584,'iIvory');
 for(let u of [7.813,8.991,9.131,9.278]){
  k.cyl(f.p(u,-15.114),y+1.168,.044,.174,warm,'iIvory');
  k.cyl(f.p(u,-15.114),y+1.266,.048,.028,0x554638,'iMatte');
 }
 plant(f,5.126,y,-16.972,1.787,742);
 plant(f,14.242,y,-16.213,1.547,44);
 k.action(f.p(9.918,-14.585),y+1.115,'阅读 · 咖吧书单',()=> '今日书单 · 城市设计、建筑采光、岭南植物。阅读席旁边的木架按主题分区。');
}

function smallStudy(f,o,top){
 const {k}=f,y=o.y;
 covers(k);
 f.ctr(-5.868,y+1.782,-9.86,24.485,3.591,.388,edge,'iWood');
 for(let j=0;j<6;j++){
  const x=-15.382+j*3.667;
  bookcase(f,x,y,-9.258,4,j===1||j===3?6:7,j);
  const z=-9.637;
  f.ctr(x,y+2.891,z,3.486,.031,.059,0xffdeae,'iStrip',0);
  o.lights.push([x,2.788,-9.019,.413]);
  const title=['城市','人文','艺术','科技','创意','生活'][j];
  f.sign(x-.448,-9.109,x+.448,-9.109,y+2.638,.179,title+' · '+(j+1),'#514331','#e4ccaa',46);
  k.action(f.p(x,-9.174),y+1.386,'翻看 · '+title+'书架',()=>[
   '城市 · 学苑大道连接着校园、园区和塘朗站。','人文 · 环绕大沙河的书院与社区。','艺术 · 光线、材质与艺术展陈。','科技 · 从微纳材料到海洋观测。','创意 · 设计草图与建筑剖面。','生活 · 山地绿道和岭南时令花木。'
  ][j],1.946);
 }
 const consult=frame(k,f.p(-1.864,-7.516),f.a+pi*.5);
 consult.ctr(0,y+.441,0,1.213,.881,.671,0x8f6f4e,'iWood',0,false,true);
 consult.ctr(0,y+.896,0,1.269,.064,.724,0xc4ad8c,'iWood');
 consult.ctr(0,y+1.123,-.061,.549,.407,.043,dark,'iMetal',.114);
 consult.ctr(0,y+1.131,-.031,.502,.359,.029,0x627966,'iIvory',.114);
 consult.ctr(0,y+.944,.319,.491,.026,.127,0x434641,'iMetal');
 for(const n of [0,1]){
  const x=1.342+10.298*n,z=-4.212;
  f.ctr(x,y+.765,z,2.633,.066,1.076,0xc69567,'iWood',0,true,true);
  for(const u of [-1,1])for(const v of [-1,1])f.ctr(x+1.12*u,y+.358,z+.42*v,.084,.717,.102,0x956a44,'iWood');
  k.solidBox(f.p(x,z),y+.327,2.372,.65,.973,f.a);
  for(let u of [-1,1])for(let v of [-1,1]){
   const U=x+u*.645,V=z+v*1.105;
   armchair(f,U,y,V,v>0?0:pi,.879,0xbb8d62,'坐下阅读');
   f.ctr(U,y+.838,z+v*.276,.298,.08,.206,u*v>0?0x43626e:0xa04528,'iIvory',.063*u);
   f.ctr(U,y+.842,z+v*.276,.285,.061,.213,0xe4d8b9,'iIvory',.063*u);
  }
  f.ctr(x,y+1.154,z,.059,.707,.059,steel,'iMetal');
  f.ctr(x,y+1.476,z,1.843,.088,.197,warm,'iMetal');
  f.ctr(x,y+1.422,z,1.808,.028,.155,0xffecd1,'iStrip');
  for(let u of [-.56,.56])o.lights.push([x+u,1.353,z,.262]);
  plant(f,x-.833,y,-1.296,1.558,239+n*39);
 }
 for(let j=0;j<2;j++){
  const x=7.491+j*4.298,z=-8.081;
  f.ctr(x,y+.558,z,2.384,1.094,1.116,0xeee8d7,'iIvory',0,false,true);
  f.ctr(x,y+1.117,z,2.433,.065,1.168,oak,'iWood');
  f.ctr(x,y+1.142,z,2.251,.036,1.038,0x728d6c,'iMatte');
  const finish={g:0xc3d2d6,b:0xf2eee5,w:0x569baf,r:0xd0c6ae};
  const map=r=>r.map(([dx,dz])=>f.p(x+dx*.000219,z+dz*.000219));
  for(const [type,h,outline,...holes]of models[j]){
   const rise=h*.000219;
   k.slab(map(outline),y+1.165+rise,rise+.007,finish[type],'iIvory',holes.map(map),{cast:false,collision:false,side:'iIvory',edge:finish[type],under:finish[type]});
   if(type==='g'){
    const width=Math.max(...outline.map(p=>p[0]))-Math.min(...outline.map(p=>p[0]));
    if(width<81)continue;
    for(let q=1;q<rise/.024;q++)for(let i=0;i<outline.length;i++){
     const [a,b]=map([outline[i],outline[(i+1)%outline.length]]);
     k.wall(a,b,y+1.165+q*.024,.0025,.0016,0x7e9aad,'iMetal');
    }
   }
  }
  f.ctr(x,y+1.402,z,2.399,.497,1.071,0xc3d9d9,'iPane');
  f.sign(x-.854,z+.564,x+.854,z+.564,y+.718,.173,j?'智园 · 创新园区':'大学 · 校园模型','#4d483d','',42);
  k.action(f.p(x,z+.634),y+1.124,'查看 · 园区模型',()=>j?'南山智园以中央绿带连接科研办公、孵化与产业园区。':'风雨连廊、中央庭院和公共平台串联起山坡上的各栋校园建筑。',2.445);
  k.shadow(f.p(x,z),y,2.994,1.663,f.a);
 }
}

export function makeReadingRoom(city,t){
 const o=t.public,{f,y}=o,{k}=f,top=t.level(1)-.225;
 const outline=[[-20.371,-1.212],[-14.456,-.169],[-10.811,-.086],[14.771,-.086],[14.771,-17.658],[4.194,-17.658],[4.194,-9.97],[-20.371,-9.97]];
 k.slab(f.q(outline),y,.197,0xd2caba,'iFloor',[],{side:'iMatte',under:ink,edge:0x8f857c});
 k.slab(f.q(outline),top,.293,ink,'iMatte',[],{side:'iMatte',soffit:'iMatte',under:ink,edge:0x484846});
 for(let i=0;i<outline.length;i++){
  const u=outline[i],v=outline[(i+1)%outline.length];
  if(i===2){f.wall(10.81,-.134,v[0],v[1],y,top,.156,bone,'iIvory');continue;}
  f.wall(...u,...v,y,top,.126,i===0||i===1?0xbdd1c7:bone,'iIvory');
 }
 // The room was photographed with dark open ceiling services, suspended track
 // lights and warm white pendant globes in the part facing the glazing.
 for(let j=0;j<14;j++){
  const x=-18.968+j*2.497;
  const z=x>4.355?-17.483:-9.911;
  f.ctr(x,top-.493,z*.5,.081,.383,-z-.114,ink,'iMetal');
  if(j%2===0){
   const r=.116;
   f.beam(x+.753,top-.506,z,x+.753,top-.506,-.112,r,0x4c5152,'iMetal');
  }
  if(j>2)for(let v=1;v<(x>4.355?6:4);v++){
   luminaire(o,x,top-.743,-v*2.293,.574,.074,.61);
  }
 }
 for(let j=0;j<8;j++){
  const z=-1.122-j*2.12;
  const min=z<-10?4.282:-19.249;
  f.ctr((min+14.5)*.5,top-.644,z,14.5-min,.14,.074,ink,'iMetal');
 }
 for(let x of [-10.129,-6.024,-1.216,2.494,9.132]){
  const z=-1.114,b=y+(x>0?2.92:3.13);
  f.beam(x,top-.424,z,x,b,z,.014,ink,'iMetal');
  k.primitive('smooth',f.p(x,z),b,.24,.249,.24,0xffebc9,'iStrip');
  o.lights.push([x,b-y-.115,z,.306]);
 }
 stage(f,o,top);
 smallStudy(f,o,top);
 coffee(f,o,top);
 f.spawn('南山智园 B1 · 论坛书吧',4.885,-4.188,y,-12.658,-4.963,y+1.761);
 f.spawn('南山智园 B1 · 讲台',-14.511,-5.206,y,-18.049,-4.838,y+2.194);
 const outside=f.p(6.021,4.091),street=k.H(...outside)-k.ground;
 function trip(name,pts,h=y,H=y){
  const [a,...q]=f.q(pts);k.visits.push(['智园 B1 · '+name,[...a,h],q,H]);
 }
 trip('书吧入门',[[6.021,4.091],[6.021,-3.987],[3.37,-6.466],[-3.027,-6.458]],street);
 trip('书吧出门',[[-3.027,-6.458],[3.37,-6.466],[6.021,-3.987],[6.021,4.091]],y,street);
 trip('中央过道',[[-2.921,-4.742],[-13.622,-4.742],[-15.988,-4.742]],y,y+.317);
 trip('上台坡道',[[-1.694,-1.268],[-11.919,-1.351],[-16.119,-1.515],[-16.043,-5.265]],y,y+.317);
 trip('书墙',[[3.62,-8.601],[-3.312,-8.621],[-3.727,-8.387],[-13.027,-8.367]]);
 trip('咖吧',[[6.037,-3.587],[5.26,-6.084],[5.279,-12.622],[10.186,-12.665]]);
 trip('模型展台',[[5.948,-2.828],[7.436,-6.455],[13.862,-6.435],[13.853,-9.411],[7.446,-9.585]]);
}
