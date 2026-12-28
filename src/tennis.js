import {T,D,H,V,PI,TAU,point,relative,addBox,addSeat,lightDot,spawn,standard,landmarkGroup,rng,signal as U} from './base.js';
import {Batch,Soup,sign,paintTexture} from './geom.js';
import {rally} from './rally.js';
import {local,bench,bin} from './streets.js';
import {frame,ink,gameBall,fence,wireMat} from './sportsKit.js';

const hard=0x286989,perimeter=0x488f83,pipes=0x305f54;
export function courtLight(b,x,y,z,a,height=7.74,dual=true){
 const l=local(a,x,z,y);
 b.disk('tint',x,y+height*.5,z,.092,height,a,0x425953,10,true,.713);
 b.disk('tint',x,y+.231,z,.104,.472,a,0x345049,10);
 b.box('tint',...l(0,height*.009,height-.027),1.03,.052,.073,a,0x28514b);
 b.box('tint',...l(0,0,.039),.342,.094,.327,a,0x415550);
 for(let i of (dual?[-1,1]:[1])){
  const u=i*.282,s=dual?1:.52;
  b.box('tint',...l(u*s,.068,height+.159),.413,.314,.107,[.57,a,0],0x303d42);
  b.box('lamp',...l(u*s,.119,height+.125),.38,.284,.013,[.57,a,0],0xeeeff1,false,false)
 }
 D.colliders.push({center:[x,y+height*.5,z],cylinder:[height,.092],group:'lamp'});
 lightDot(...l(0,1.61,height-.37),186,26.9,0xfff8ec)
}
export function netCourt(parent,spec,spotName=null,opts={}){
 const group=new T.Group(),f=frame(spec,group,415),{a,l,P,x,z,b,fill,spot,line,box,addSolid}=f;
 const outer=opts.w||8.263,L=opts.l||17.422;
 fill(-L,-outer,L,outer,opts.perimeter||perimeter,.007);
 fill(-11.945,-5.485,11.945,5.485,opts.shade||hard,.013);
 box(-11.885,-5.485,11.885,5.485,.05);line(-6.4,0,6.4,0,.05);
 for(let s of [-1,1]){
   line(-11.885,s*4.115,11.885,s*4.115);
   line(s*6.4,-4.115,s*6.4,4.115);line(s*11.885,0,s*11.762,0,.053);
   line(s*11.878,-5.491,s*11.878,5.491,.098)
 }
 // Cable tension at the side posts and centre strap determine the height of the net.
 const net=new Soup(),height=v=>.925+.157*(v/6.399)**2,pt=(i,t)=>l(0,i,t);
 for(let i=-12;i<12;i++){
   let v=i*6.397/12,next=v+6.397/12;
   net.quad(pt(v,.038),pt(next,.038),pt(next,height(next)-.035),pt(v,height(v)-.035),0xffffff,(next-v)/.054,height(next)/.054);
   b.beam('white',pt(v,height(v)-.018),pt(next,height(next)-.018),.019,.069,0xf0eee3,false)
 }
 group.add(net.toMesh(wireMat('sportsMesh',0x223431,.048,false),false));
 for(let i=-3;i<=3;i++){
   let u=1.827*i;
   addBox(...l(0,u,height(u)*.5),.023,height(u)-.013,1.832,a,{friction:.98,restitution:.14,group:'tennisNet'})
 }
 for(let s of [-1,1]){
   let v=s*6.402;
   b.disk('tint',...l(0,v,.566),.054,1.112,a,pipes);
   b.disk('tint',...l(0,v,.063),.107,.115,a,0x2b4543);
   b.disk('aluminium',...l(0,v,1.136),.057,.025,a,0x8e8f8f);
   b.rod('tint',l(0,v,.816),l(.093,v,.816),.048,0xc2c3c0);
   b.rod('tint',l(.094,v,.816),l(.094,v,.616),.019,0x8b8b87);
   D.colliders.push({center:l(0,v,.56),cylinder:[1.12,.065]});
   b.contact(...l(0,v,.023),.72,.64,a)
 }
 addSolid(0,0,.466,.032,.056,.92,0xf0eee5,'white',false,false);
 if(!opts.bare){
  const v=-6.954;
  for(let s of [-1,1]){
    for(let t of [-1,1]){
     b.rod('tint',l(s*.46,v+t*.419,.015),l(s*.282,v+t*.222,1.66),.031,pipes);
     b.rod('tint',l(s*.278,v+t*.226,1.543),l(s*.289,v+t*.224,1.99),.022,pipes);
    }
    b.rod('tint',l(s*.288,v+.224,1.99),l(s*.288,v-.224,1.99),.021,pipes);
  }
  for(let u=.2;u<1.637;u+=.217)b.rod('aluminium',l(-.408+.09*u,v+.413-u*.109,u),l(.408-.09*u,v+.413-u*.109,u),.023);
  addSolid(0,v,1.646,.629,.557,.047,0xf2f1eb,'white');
  addSolid(0,v-.26,1.821,.62,.058,.34,0x0e6b58);
  addBox(...l(0,v,.993),.837,1.975,.73,a);
  // The chair has a proper landing, so the interaction also works above the roof deck.
  addSeat(...l(0,v,1.687),PI-a,'坐上裁判椅');
  let [bx,bz]=P(-3.13,spec.name==='湖畔网球场'?-6.319:-7.363);
  bench(b,bx,spec.y+.018,bz,a,'场边坐下')
 }
 if(spotName)spot(spotName,-12.596,.176,.038,1.63,0,1.64,'向网带对面发球。两端底线和中场都可步行到达。');
 parent.add(f.finish());
 D.tennis??=[];D.tennis.push(spec);
 // A ball machine and a set of spare balls are placed beside selected courts.
 if(spotName){practiceStation(parent,spec,f,opts)}
 return f
}
export function outdoorCourts(root,pitches){
 const lakeside=pitches.get('533171003'),{x,y,z,yaw:a}=lakeside,P=(u,v)=>point(x,z,a,u,v);
 const ground=new T.Group(),b=new Batch('湖畔球场 · 围网与射灯',ground);
 let perimeter=[P(-17.506,9.088),P(17.506,9.088),P(17.506,-65.297),P(-17.506,-65.297),P(-17.506,9.088)];
 fence(ground,b,perimeter,4.084,{base:y,gate:(j,i,n)=>j===0&&(i===2||i===n-3)||j===1&&[2,12].includes(i)||j===2&&i===4||j===3&&[3,13].includes(i)});
 fence(ground,b,[P(17.52,-28.019),P(-17.506,-28.019)],3.932,{base:y,gate:(j,i,n)=>i===1||i===n-2});
 const f=frame(lakeside,ground,443);
 f.fill(-17.51,-28.02,17.51,9.09,0xb74c4a,.004);
 f.fill(-17.51,-65.3,17.51,-28.02,0x368d7a,.004);
 for(let v of [8.94,-9.295,-27.82,-46.228,-65.193]){
   for(let u of [-13,0,13]){
    let [X,Z]=P(u,v);
    courtLight(b,X,y,Z,v<-64?a:a+PI,7.71)
   }
 }
 for(let s of [-1,1]){
   for(let v of [0,-18.69,-37.91,-56.223])if(s<0||v< -35){
    let [X,Z]=P(16.796*s,v+4.87);
    bin(b,X,y+.017,Z,a-s*PI*.5)
   }
 }
 b.flush();root.add(f.finish());
 let g=new T.Group(),n=new Batch('欣园运动场 · 球场围网与照明',g);
 for(let id of ['638398881','1425706247']){
  let base=id==='638398881'?45.1:44.1;
  let coords=D.g.sportAreas[id];coords=[...coords,coords[0]];
  fence(g,n,coords,4.13,{base,gate:(j,i,count)=>count>4&&i===Math.floor(count*.5)&&j%3!==2});
  for(let j=1;j<coords.length;j++){
   let [x0,z0]=coords[j-1],[x1,z1]=coords[j],alpha=Math.atan2(z0-z1,x1-x0);
   const dx=x1-x0,dz=z1-z0,t=Math.ceil(Math.hypot(dx,dz)/22);
   if(t===1&&Math.hypot(dx,dz)<8)continue;
   for(let z=0;z<t;z++){
    const s=(z+.35)/t;
    courtLight(n,x0+dx*s,base+.006,z0+dz*s,alpha-PI,8.313)
   }
  }
 }
 n.flush();root.add(landmarkGroup(g,410,-922,531))
}
function practiceStation(parent,spec,f,opts){
 const {l,P,a,b}=f;
 const station=new T.Group(),kit=new Batch('网球训练',station);
 const w=12.915,v=-5.827,bottom=.062;
 kit.box('white',...l(w,v,.423),.454,.709,.517,a,0x215e67,true);
 kit.box('white',...l(w,v,.798),.446,.052,.499,a,0xf1ddd2);
 kit.box('darkMetal',...l(w-.232,v,.47),.045,.208,.303,a);
 kit.box('white',...l(w,v,1.048),.602,.393,.472,a,0xc2d9c9);
 for(let t of [-1,1]){
  kit.rod('ink',l(w,v+t*.193,.113),l(w,v+t*.299,.113),.115,0xe8e7e0,13);
  for(let j=0;j<4;j++)kit.oval('white',...l(w-.186+j*.122,v+.124*t,1.259),.062,.051,.066,a,0xd2ec56)
 }
 kit.flush();landmarkGroup(station,spec.x,spec.z,111);parent.add(station);
 let ball=gameBall(parent,{key:'tennis',radius:.0333,mass:.058,drag:.189,bounce:.719,color:0xcde83b},l(-12.22,-2.517,.094),{label:'拿起网球',sport:'tennis',hint:'按 E 向对场发球，按住鼠标左键可蓄力抛球。',home:spec});
 spec.ball=ball;rally(parent,spec,f);
}
