import {PI,yaw,frame,rect,shift,inside} from './plan.js';
import {stock} from './works.js';
const white=0xe7e3d8,beige=0xcebfa5,green=0x427a77,dark=0x374345,silver=0x9da4a2,red=0xac4032,yellow=0xf2b637,board=0xd5d1c6;
function P(f,u,y,t){let [x,z]=f.p(u,t);return [x,y,z]}
function F(f,u,v,a=0){return frame(...f.p(u,v),f.a+a)}
function exposed(K,f,y,h,w,show=false){
 // Exposed rectangular duct, red sprinkler line, power tray and LED battens.
 let B=K.frameBox(f),q=Math.floor(w/3.5),t=y+h;
 B(0,t-.84,0,w,.743,1.125,0xa4a9a6);
 B(0,t-.808,1.48,w,.106,.588,0x6f7776);
 for(let i of [-1,1])B(0,t-.735,1.48+i*.26,w,.14,.061,0x4e5557);
 K.pipe(P(f,-w*.5,t-1.133,-1.04),P(f,w*.5,t-1.133,-1.04),.075,red,'util',true);
 K.pipe(P(f,-w*.5,t-.76,-.785),P(f,w*.5,t-.76,-.785),.056,0x456a74,'util',true);
 for(let i=0;i<q;i++){
  let x=w*((i+.5)/q-.5);
  B(x,t-.846,0,.056,.807,1.21,0x737c79);
  if(i%2)continue;
  for(let g of [-1,1]){
   B(x,t-.864,g*.64,.024,1.15,.025,dark);
   B(x+g*.72,t-1.399,0,.018,.344,.018,dark)
  }
  B(x,t-1.443,0,1.92,.088,.252,dark);
  B(x,t-1.49,0,1.86,.034,.202,white,false,'light');
  B(x,t-1.181,-1.04,.146,.198,.149,red);
  K.column(...P(f,x,t-1.319,-1.04),.096,.063,0xc19649);
  K.spill(...P(f,x,y,0),12.92,7.47,f.a);
  if(show)K.light(...P(f,x,t-1.786,0),21,7.2,0xffedd9,true);
 }
}
function bench(K,f,y,label){
 let B=K.frameBox(f);
 for(let i of [-1,1]){
  B(.794*i,y+.231,0,.154,.462,.429,0x5f6560);
  B(.794*i,y+.04,0,.311,.079,.578,dark)
 }
 for(let j=-1;j<=1;j++)B(0,y+.464,j*.166,2.007,.051,.152,0xb3865d);
 K.ao(f.x,y,f.z,3.172,1.442,f.a);
 K.solid(f.x,y+.244,f.z,2,.49,.539,f.a);
 K.seat(f.x,y+.49,f.z,f.a,label)
}
function diagram(K,f,y){
 const {T,b}=K;
 let c=document.createElement('canvas');c.width=1024;c.height=565;
 let g=c.getContext('2d');g.fillStyle='#e7ecdf';g.fillRect(0,0,c.width,c.height);
 const txt=(x,y,t,size,color='#1e4856')=>{g.fillStyle=color;g.font='600 '+size+'px "Noto Sans CJK SC","Microsoft YaHei",sans-serif';g.fillText(t,x,y)};
 g.fillStyle='#1d5360';g.fillRect(0,0,c.width,96);txt(33,62,'南方科技大学附属医院  /  '+b.name+'四层方案示意',42,'#eff3e9');
 const map=([x,z])=>[512+x*3.44,306+z*3.44];
 const poly=(r,c,pen)=>{g.beginPath();r.forEach((p,i)=>g[i?'lineTo':'moveTo'](...map(p)));g.closePath();g.fillStyle=c;g.fill();g.strokeStyle=pen;g.lineWidth=2.7;g.stroke()};
 poly(b.bottom,'#ccd6c9','#8aa899');poly(b.upper,'#7aa099','#225159');poly(b.court,'#e6edcd','#384540');
 for(let [j,a] of b.stairs.entries()){
  poly(rect(a.x,a.z,a.a,7.3,11.1),'#e2a345','#4a5e55');
  let [x,z]=map([a.x,a.z]);txt(x-8,z+7,j?'B':'A',20)
 }
 for(let [x,z] of [map([b.lift.x,b.lift.z])]){g.fillStyle='#226089';g.fillRect(x-17,z-12,34,24);txt(x-8,z+7,'E',18,'#fff')}
 txt(32,537,'A / B  楼梯          E  施工梯            方案参考  Gerber Architekten  ·  华森设计',23);
 let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 let m=new T.Mesh(new T.PlaneGeometry(2.84,1.568),new T.MeshStandardMaterial({map:tex,roughness:.83,emissiveMap:tex,emissive:0x353535}));
 K.group.add(m);m.position.set(...P(f,0,y+1.677,.065));m.rotation.y=f.a;
 let B=K.frameBox(f);
 B(0,y+1.677,0,2.95,1.682,.109,dark,true);
 for(let i of [-1,1]){
  B(i*1.278,y+.501,0,.087,1.017,.097,silver,true);
  B(i*1.278,y+.057,0,.316,.113,.711,dark)
 }
 K.sense(...P(f,0,y+1.638,.109),'查看四层方案',()=>b.west?'西楼绕长中庭布置四条横廊，外侧是斜向病房翼。A、B 两处楼梯可达屋面。':'东楼中部沿河岸转折，病房在两端。二层沿连廊可到西楼。')
}
function desk(K,f,y){
 let B=K.frameBox(f);
 B(0,y+.94,0,4.232,.11,1.16,0xbda27f,true);
 B(0,y+.44,0,4,.88,1.02,K.b.west?0xb4b6ad:0x6f7f8b,true);
 for(let i=-3;i<4;i++)B(i*.54,y+.434,.525,.515,.812,.061,i%2?0x5f8581:0x517679);
 K.ao(f.x,y,f.z,6.116,2.297,f.a);
 K.sign(...P(f,0,.461,.567),f.a,2.428,.419,'施工登记    /    SITE OFFICE','','#35685f');
 for(let i of [-1,1]){
  B(i*1.66,y+1.026,-.211,.346,.058,.212,0x676761);
  B(i*1.66,y+1.154,-.221,.063,.245,.054,dark);
  B(i*1.66,y+1.403,-.237,.706,.434,.056,dark);
  B(i*1.66,y+1.418,-.27,.664,.374,.024,0x3d5861);
  B(i*1.66,y+1.298,-.162,.368,.058,.116,0x575853)
 }
 for(let i=0;i<4;i++)B(.39+i*.031,y+1.01+i*.009,.124,.476,.01,.337,i===0?0x586e6c:white);
 B(.72,y+1.043,.132,.031,.019,.214,red);
 let [x,h,z]=K.world(...P(f,-.516,y+1.139,.19)),T=K.T,m=new T.Group();
 m.name='附属医院 · 材料样盒';m.position.set(x,h,z);m.rotation.y=f.a+yaw;
 m.add(K.furniture(0,0,0,.41,.251,.327,0xc4935c),K.furniture(0,.019,0,.083,.254,.335,0xffddb2),K.furniture(.121,.037,.166,.107,.077,.008,0xf4f0dc));
 K.toys.push({mesh:m,name:'材料样盒',label:'拿起材料样盒',size:[.41,.251,.327],pos:[x,h,z],mass:.87,yaw:yaw+f.a,bounce:.037,drag:.19});
 K.loose.add(m)
}
function station(K,f){
 let B=K.frameBox(f);
 exposed(K,F(f,0,14,-PI/2),0,5,26,true);
 for(let i of [-1,1]){
  B(i*1.87,.012,12.72,.084,.012,24.4,0xdda731);
  for(let j=0;j<7;j++)B(i*1.69,.015,1.87+j*3.32,.063,.014,1.641,white);
 }
 // Face the site entrance.
 desk(K,F(f,-5.77,7.14,PI),0);diagram(K,F(f,5.99,7.14,PI),0);
 bench(K,F(f,5.783,12.34,PI),0,'坐在工地休息凳');bench(K,F(f,-5.62,12.34,PI),0,'在登记台旁休息');
 for(let i of [-1,1]){

  B(i*2.32,3.616,8.53,.029,1.747,.029,dark);
  stock(K,F(f,2.39*i,3.58),0,2);
  if(K.b.west)stock(K,F(f,i*11.31,14.77),0,0)
 }
 B(0,2.904,8.53,5.063,.69,.136,green);
 K.sign(...P(f,0,2.904,8.455),f.a+PI,4.99,.645,'地面层   1F     |     二层连廊  ↑','GROUND FLOOR     /     CONNECTION VIA 2F');
 K.sign(...P(f,0,2.904,8.606),f.a,4.99,.645,'施工出口    ↑','EXIT');
 K.light(...P(f,-5.98,3.023,6.87),68,10.7,0xfff2d9,true);
 K.light(...P(f,5.89,3.023,6.87),47,9.7,0xfff2d9,true);
 let p=f.p(.36,3.46),target=f.p(-1.2,11);
 K.spawn(K.b.name+'施工登记处',p[0],0,p[1],target[0],1.81,target[1])
}
function rooms(K,f,y,h,n,width,d,mode=0){
 // A band of cellular rooms opening to the corridor. A separate trim module models one sample bay.
 let B=K.frameBox(f),full=n*width;
 for(let i=0;i<=n;i++)B(i*width-full/2,y+h*.5,-d/2,.143,h,d,board,true);
 for(let i=0;i<n;i++){
  let x=(i+.5)*width-full/2,u=x-width/2,opening=1.53,offset=width*.264;
  B(u+width*.499,y+h-.93,0,width-.104,1.86,.147,white,true);
  let g=h-1.86,span=width-offset-opening*.5;
  const openBay=mode===1&&!K.b.west&&(i===0||i===1||i===3);
  if(openBay){
   B(u+span*.5,y+g/2,-.083,span,g,.024,0x777568,true);
   for(let x=.07;x<span-.032;x+=.548)B(u+x,y+g/2,.016,.048,g,.092,0x929da2);
  }else B(u+span*.5,y+g/2,0,span,g,.149,mode?0xd3d3c6:0xe6e0d2,true);
  B(u+span+opening+(width-span-opening)/2,y+g/2,0,width-span-opening,g,.149,board,true);
  B(u+span/2,y+.116,0,span,.231,.17,0x777d7b);
  if(!openBay)B(u+span/2,y+1.06,0,span,.14,.178,mode?0x79948a:0x9c8671);
  let center=u+span+opening/2;
  for(let j of [-1,1])B(center+j*.749,y+g/2,0,.07,g,.205,0x516567);
  B(center,y+2.465,0,1.56,.071,.203,0x556667);
  if(mode===1){
   B(center,y+(g+2.48)*.5,0,opening,g-2.48,.084,0x819697);
   if(i===Math.floor(n/2))K.door(F(f,center,0),y,opening-.11,2.424,K.b.name+'样板间门',K.b.west?0x497f7b:0x697479,-1);
   B(center-1.032,y+1.371,.095,.116,.191,.077,white);
   if(i%2===0)K.sign(...P(f,center-1.267,y+1.76,.103),f.a,.827,.294,'4F   /   '+(i+1).toString().padStart(2,'0'),'','#28554f');
   B(x,y+2.9,-3.12,1.88,.042,.228,white,false,'light');
   B(u+span*.5,y+1.353,-.106,span,.135,.085,0xc0b09a);
   if(i!==Math.floor(n/2))B(u+.31,y+1.43,-d*.5,.25,1.307,.986,0xc4ae92);
   if(i===Math.floor(n/2)){
    let bed=F(f,u+1.352,-d*.626),G=K.frameBox(bed);
    G(0,.45+y,0,1.3,.76,2.68,K.b.west?0xbbad95:0x8a958f,true);
    G(0,.85+y,0,1.42,.091,2.745,white);
    G(0,1.23+y,.71,.56,.68,.727,beige,true);
    G(0,1.575+y,.71,.117,.032,.75,0xe8dfcb);
    bench(K,F(f,u+1.41,d<6?-.83:-1.39,PI),y,'坐在样板间木凳上');
    K.sign(...P(f,u+1.7,y+1.793,.099),f.a,1.24,.398,'样 板 间','','#834926');
    K.light(...P(f,x,y+2.78,-3.12),31,8,0xffead1,true)
   }
  }
  if((i+mode)%3===1)stock(K,F(f,x,-d*.62),y,0);
  if(mode!==1&&i%2===1)for(let v of [-1,1])B(x+v*1.3,y+h*.5,-.29,.085,h,.102,silver);
  K.ao(...P(f,x,y,-.11),width*1.5,1.092,f.a);
 }
}
function workcart(K,f,y){
 let B=K.frameBox(f);
 for(let i of [-1,1])for(let j of [-1,1]){
  B(i*.88,y+1.245,j*.506,.055,2.24,.053,yellow);
  K.column(...P(f,i*.88,y+.123,j*.506),.081,.242,dark)
 }
 for(let i of [-1,1]){
  K.pipe(P(f,-.88,y+.225,.51*i),P(f,.88,y+1.425,i*.51),.051,yellow);
  K.pipe(P(f,.88,y+.225,.51*i),P(f,-.88,y+1.425,i*.51),.051,yellow);
  B(0,y+2.341,.517*i,1.82,.048,.057,yellow)
 }
 for(let j=0;j<6;j++)B(.88,y+.276+.252*j,0,.058,.057,1.06,yellow);
 B(0,y+1.489,0,1.984,.128,1.15,0x826d52);
 K.solid(f.x,y+1.15,f.z,1.991,2.30,1.15,f.a);K.ao(f.x,y,f.z,3.63,2.08,f.a)
}
function wayfinding(K,f,label,y,h){
 let B=K.frameBox(f);
 for(let i of [-1,1])B(1.503*i,y+(h+2.95)*.5,0,.033,h-2.95,.033,silver);
 B(0,y+2.859,0,3.8,.572,.123,green);
 for(let i of [-1,1])K.sign(...P(f,0,y+2.859,i*.074),f.a+(i<0?PI:0),3.76,.528,label)
}
export function fitout(K){
 let {b}=K,w=b.west;
 station(K,b.entrances[0]);
 let r=b.landing;
 if(w){
  workcart(K,frame(14,5,-.2),0);stock(K,frame(16,5),0);
  for(let j=0;j<4;j++){stock(K,frame(-21+j*3,-5,.08),0);stock(K,frame(-18+j*3,5,.05),0,2)}
  bench(K,frame(19.45,-7.11,.04),0,'在中庭旁休息');
  K.spawn('西楼施工中庭',-1.6,0,-3.21,7.1,8.82,9.98)
 }
 wayfinding(K,F(r,0,5.5),'二层连廊    /    LINK',5,4.5);
 for(let j=0;j<5;j++){
  let y=b.floor[j],h=b.floor[j+1]-y;
  let f=b.lift,B=K.frameBox(f);
  B(-2.09,y+1.315,.03,.878,2.621,3.141,0xabb3ac,true);
  B(-2.089,y+1.473,1.592,.771,2.145,.055,0x195867);
  K.sign(...P(f,-2.089,y+1.742,1.634),f.a,.75,.692,j+1+'F');
  B(-2.089,y+2.521,1.669,.747,.038,.157,white,false,'light');
  K.light(...P(f,0,y+3.16,2.75),29,6.1,0xffecd2);
  for(let s of [-1,1]){
   if(w){
    let main=frame(0,s*17,0);
    exposed(K,main,y,h,56,j===3);
    let face=frame(0,s*20.51,s<0?0:PI);
    if(j>1){
     rooms(K,face,y,h-.34,8,6.88,9.11,j===3?1:0);
     if(j===3)wayfinding(K,F(main,15.09,0,PI/2),'4F   /   西楼    样板段',y,h-.97);
     for(let u of [-1,1]){
      let ang=u*s>0?-PI/4:PI/4;
      let flank=frame(u*102,s*24,ang);
      exposed(K,flank,y,h,23.26);
      for(let side of [-1,1]){
       let row=F(flank,0,side*3.12,side<0?0:PI);
       rooms(K,row,y,h-.34,3,6.435,9.031,2)
      }
      let aux=frame(u*66,s*15.65,s<0?0:PI);
      rooms(K,aux,y,h-.35,4,6.17,6.261,2)
     }
    }else{
     rooms(K,frame(-60,s*24,s<0?0:PI),y,h-.311,5,6.88,14.1);
     rooms(K,frame(58,s*24,s<0?0:PI),y,h-.311,5,6.88,14.1);
     if(j===1)rooms(K,frame(0,s*28,s<0?0:PI),y,h-.319,7,7.26,17.16);
     for(let i of [-1,1]){
      let main=frame(i*68,s*9,0);exposed(K,main,y,h,44.3);
      stock(K,F(main,-10.34,-3.21),y,1);
      workcart(K,F(main,10.18,2.83),y);
     }
    }
    if(j>0)stock(K,frame(21,s*13.53,.03),y);
    if(j===3&&s<0)K.spawn('西楼四层样板段',-10.09,y,-17.39,11.37,y+1.68,-19.27);
   }else{
    let main=frame(0,0,-.39);
    let lane=F(main,0,s*6.118);
    exposed(K,lane,y,h,25,j===3);
    let face=F(main,0,s*8.4,s<0?0:PI);
    if(j>1)rooms(K,face,y,h-.31,4,5.645,s>0?4.51:5.14,j===3?1:0);
    else if(j===1)rooms(K,F(main,0,s*13.31,s<0?0:PI),y,h-.335,6,6.69,12.533);
    if(j===3&&s<0){
     let p=lane.p(-8.07,0),t=lane.p(8.54,-1.43);
     K.spawn('东楼四层走廊',p[0],y,p[1],t[0],y+1.705,t[1]);
    }
    if(j===1)stock(K,F(main,6,s*10),y,2);
    let end=frame(36*s,24*s,-PI/4);
    if(j>1)rooms(K,F(end,-1.4,s*5,s<0?0:PI),y,h-.34,3,5.493,6.805,2);
    if(j<2)workcart(K,F(end,-2,-3),y);
    if(j===0||j===1)stock(K,frame(21*s,-3*s,.051),y)
   }
  }
 }
}
function fireCabinet(K,f,y){
 let B=K.frameBox(f);
 B(0,y+.408,0,.825,.814,.374,0xa73224,true);
 for(let i of [-1,1]){
  B(i*.194,y+.344,.188,.274,.426,.019,0x672121);
  B(i*.194,y+.326,.204,.173,.309,.015,0xcb4435);
  B(i*.194,y+.499,.213,.124,.061,.012,silver);
  B(i*.084,y+.608,.202,.069,.039,.015,0xbeb6a0)
 }
 K.sign(...P(f,0,y+.713,.192),f.a,.698,.148,'灭火器    119','','#b72822');
 K.ao(f.x,y,f.z,1.883,1.092,f.a)
}
function poster(K,f,y){
 let B=K.frameBox(f);
 B(0,y+1.434,0,3.99,1.562,.121,0xfffcea,true);
 B(0,y+1.419,-.062,4.084,1.653,.161,0x27494c);
 for(let i of [-1,1]){
  B(1.657*i,y+.396,0,.084,.823,.095,dark,true);
  B(1.657*i,y+.052,0,.438,.111,.715,dark);
 }
 K.sign(...P(f,0,y+2.08,.072),f.a,3.985,.269,'附属医院  /  安全文明施工公示栏','','#255668');
 for(let i=0;i<4;i++){
  let u=-1.475+i*.982;
  K.sign(...P(f,u,y+1.773,.069),f.a,.855,.183,['安全生产','作业须知','消防管理','绿色施工'][i],'',i===2?'#993127':'#537889');
  for(let j=0;j<12;j++){
   let w=.43+K.random()*.325;
   B(u-.383+w/2,y+1.598-j*.071,.069,w,.026,.012,j%4?0x9b9b91:0x697d7d)
  }
 }
 K.ao(f.x,y,f.z,5.3,1.19,f.a)
}
export function details(K){
 let {b}=K,f=b.entrances[0],B=K.frameBox(f);
 fireCabinet(K,F(f,2.831,2.243,PI),0);fireCabinet(K,F(f,-8.702,7.112,PI),0);
 poster(K,F(f,8.494,13,PI),0);
 for(let s of [-1,1]){
  B(s*3.761,.035,16.612,.119,.076,5.34,0x6c7373);
  for(let v of [14,16.63,19.31]){
   B(s*3.761,.584,v,.069,1.147,.069,0x8b948e);
   B(s*3.761,1.134,v,.111,.124,.112,silver)
  }
  B(s*3.761,1.085,16.655,.061,.054,5.38,red);
  B(s*3.761,.624,16.655,.054,.045,5.38,red);
  K.solid(...P(f,s*3.761,.571,16.655),.121,1.146,5.381,f.a);
  let A=K.frameBox(F(f,s*7.88,18.126));
  for(let j=0;j<3;j++){
   A(0,.197+j*.342,0,4.187,.324,1.795,j===2?0x305e76:0x7a735f,true);
   A(0,.248+j*.342,.911,4.208,.074,.067,0xc4ad80)
  }
  for(let j=0;j<6;j++)A(j*.734-1.81,.58,0,.069,1.117,1.843,0x50625f);
  for(let h of [0,1])stock(K,F(f,(10.728+h*1.86)*s,17.347,-PI*.5),0)
 }
 if(b.west){
  for(let side of [-1,1])for(let k of [-1,1]){
   let p=frame(k*72,side*18,side===1?PI:0);
   poster(K,p,0);fireCabinet(K,F(p,-2.62,.01),0);
  }
 }else{
  fireCabinet(K,frame(12,8.7,-.39),0);
 }
 for(let n of [2,3,4]){
  let y=b.floor[n],f=b.west?frame(0,-17):frame(0,0,-.39);
  const G=K.frameBox(f);
  if(b.west){
   for(let i of [-1,1]){
    G(0,y+.005,i*2.11,56.432,.008,.04,0xccae70);
    for(let j=0;j<16;j++)G(-25.932+3.449*j,y+.007,i*2.196,.577,.011,.043,0x60797b);
   }
   workcart(K,F(f,24.547,-1.775),y);
   fireCabinet(K,F(f,-26.677,-3.216),y);
  }else{
   G(0,y+.007,-7.723,23.36,.01,.051,0xc2a070);
   fireCabinet(K,F(f,-8.183,-8.961),y)
  }
 }
}
