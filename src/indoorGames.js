import {T,D,PI,TAU,point,relative,V,col,standard,addBox,lightDot,landmarkGroup} from './base.js';
import {Batch,Soup,sign} from './geom.js';
import {frame,wireMat,fence,ink} from './sportsKit.js';
import {courtLight,netCourt} from './tennis.js';
import {outdoorBasket} from './hoops.js';
import {bench} from './streets.js';

function courtSide(f,u,v,style='pickle'){
 const {l,b,fill,box,line,a}=f;
 const pickle=style==='pickle',w=3.05,len=6.71,y=pickle?.92:1.524;
 const h=.036;
 fill(u-len,v-w,u+len,v+w,0x3473ae,.016);
 box(u-len,v-w,u+len,v+w,.058,0xf4f0d9,h);
 const d=pickle?2.134:1.979;
 for(let s of [-1,1]){
  line(u+d*s,v-w,u+d*s,v+w,.057,pickle?0xe8d292:ink,h);
  line(u+len*s,v,u+d*s,v,.054,0xefeac6,h);
  if(!pickle)line(u+(len-.762)*s,v-w,u+(len-.762)*s,v+w,.054,ink,h)
 }
 if(!pickle)for(let s of [-1,1])line(u-len,v+2.59*s,u+len,v+2.59*s,.05,ink,h);
 for(let s of [-1,1]){
   let z=v+(w+.229)*s;
   b.disk('darkMetal',...l(u,z,y*.52),.028,y*1.047,a,0xffffff,8);
   b.box('tint',...l(u,z,.093),.733,.053,.098,a,0x293334);
   for(let dx of [-.28,.28]){
    b.rod('ink',l(u+dx,z-.04,.063),l(u+dx,z+.04,.063),.052,0xffffff,8);
    b.beam('darkMetal',l(u+dx,z,.151),l(u+.012,z,y*.316),.031,.031,0xffffff)
   }
 }
 const s=new Soup(),r=w+.246,bottom=pickle?.073:.813,high=e=>y+.045*(e/r)**2;
 for(let j=0;j<10;j++){
   let v0=-r+2*r*j/10,v1=v0+2*r/10;
   const A=l(u,v+v0,high(v0)),B=l(u,v+v1,high(v1));
   s.quad(l(u,v+v0,bottom),l(u,v+v1,bottom),B,A,0xffffff,(v1-v0)/.041,(y-bottom)/.041);
   b.beam('white',A,B,.042,.052,pickle?0x202728:0xfff7e7,false)
 }
 b.group.add(s.toMesh(wireMat('practiceNet',0x161d1d,.086,false),false));
 addBox(...l(u,v,(y+bottom)*.5),.033,y-bottom,2*r,a,{restitution:.179,net:true})
}
export function gymGames(ctx){
 const {P,p,ground,k,a,plinth,roof}=ctx;
 const {b,wall,box,shaft,floor,inside,trim,spot,all}=k;
 const loc=(u,v,h,yaw,name,length,width)=>{let [x,z]=P(u,v);return {x,z,y:ground+h,yaw,name,length,width,style:'indoor',enabled:true}};
 const tennis=loc(.167,-.037,roof,a,'风雨操场 · 天台网球场',23.77,10.97);
 netCourt(all,tennis,tennis.name,{l:18.139,w:9.046,bare:false,shade:0x2e67a6,perimeter:0x79a676});
 let outside=new T.Group();all.add(outside);
 const coords=[[-18.468,-9.642],[18.86,-9.642],[18.86,9.539],[-18.468,9.539],[-18.468,-9.642]].map(v=>P(...v));
 fence(outside,b,coords,4.294,{base:ground+roof,post:0x588a43,wire:.141,gate:(j,i,n)=>j===3&&i===n-2});
 for(let u of [-14,-.1,14])for(let v of [-9.734,9.699])courtLight(b,...p(u,v,roof),a+(v<0?0:PI),6.374);
 const basketball=loc(.319,.548,plinth,a,'风雨操场 · 篮球馆',28,15);
 outdoorBasket(all,basketball,basketball.name,'lake');
 const red=0xbd6c5b,edge=0x963e3b;
 // Adjacent hall, four short courts. It is a single room with uninterrupted
 // clerestories along the street front, painted concrete and a pendant grid.
 const practice=loc(-23.937,47.635,plinth,a-PI/2,'风雨操场 · 匹克球馆',29.58,22.35);
 let heavy=new T.Group(),f=frame(practice,heavy,205);
 f.fill(-14.82,-11.66,14.81,11.227,0xd6603b,.008);
 for(let i of [-1,1])for(let j of [-1,1])courtSide(f,i*7.328,j*4.368);
 all.add(f.finish());
 const ledge=0xe1a78e;
 function bleachers(u,v,c,n){
  for(let j=0;j<n;j++){
    const q=v+.573*j;
    box('tint',P(u,q),.475,.544,.44,.495,c,a,true,inside);
    box('tint',P(u-.222,q),.051,.543,.491,.948,c,a,true,inside);
    box('darkMetal',P(u,q),.289,.041,.092,.442,0xb3bcbc,a,true,trim);
    D.seats.push({x:P(u,q)[0],z:P(u,q)[1],a:PI/2-a,y:ground+.513,label:'场边休息'})
  }
 }
 bleachers(-34.346,37.347,0xe43829,7);bleachers(-34.346,52.681,0xce462e,8);
 for(let j=0;j<7;j++){
  let u=-31.92+j*2.647;
  box('tint',P(u,61.47),1.941,.511,.431,.496,0xc2b2a3,a,true,inside);
  for(let s of [-1,1])box('tint',P(u+.68*s,61.47),.063,.445,.069,.431,0x413e37,a,false,trim)
 }
 spot('匹克球馆',P(-32.707,34.902),plinth+.029,P(-19.647,59.181),2.163,{kind:'运动',desc:'四片场地。红墙、吊灯和蓝色面层参考医学院比赛照片，场地排布按建筑轮廓估算。'});
 spot('球馆边线',P(-18.159,8.718),plinth+.026,P(6.48,-4.586),2.935,{kind:'运动'});
 // A short court fits under the pool-side gallery at the end of the building.
 const practice2=loc(9.882,-101.846,plinth,a,'风雨操场 · 羽毛球区',22.217,14);
 let annex=new T.Group(),fb=frame(practice2,annex,203);
 fb.fill(-9.166,-7.467,10.598,7.378,0x428574);
 for(let s of [-1,1])courtSide(fb,0,s*3.685,'badminton');
 all.add(fb.finish());
 spot('羽毛球区',P(1.627,-101.403),plinth+.035,P(14.476,-104.207),1.802,{kind:'运动'});
 // Street-side spectator entrance and structure around the two courts.
 function roofLights(x1,x2,z1,z2,n,m,height){
   for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    let x=x1+(x2-x1)*(i+.5)/n,z=z1+(z2-z1)*(j+.5)/m;
    let w=height-.662;
    b.disk('darkMetal',...p(x,z,w+.394),.016,.688,a,0xffffff,6,false);
    inside.disk('tint',...p(x,z,w+.065),.279,.19,a,0x615f59,12,false,.383);
    inside.disk('luminaire',...p(x,z,w-.039),.253,.028,a,0xfdf8eb,12,false);
    if((i+j)%2===0)lightDot(...p(x,z,w-.13),16,11,0xffeedf)
   }
 }
 function coffer(x,X,z,Z,n,m,height,c){
   for(let i=0;i<=n;i++){
     let u=x+(X-x)*i/n;
     wall(P(u,z),P(u,Z),height-.467,height,'white',c,.196,false);
     if(i>0&&i<n)for(let v of [z,Z])box('white',P(u,v),.403,.559,plinth,height,c,a,true)
   }
   for(let i=0;i<=m;i++){
    let v=z+(Z-z)*i/m;wall(P(x,v),P(X,v),height-.382,height,'white',c,.171,false);
   }
   roofLights(x,X,z,Z,n*2,m*2,height)
 }
 coffer(-18.38,18.851,-9.91,10.67,4,3,roof-.283,0xe2d9cb);
 coffer(-35.631,-12.42,32.75,62.436,3,4,roof-.283,0xd59c8e);
 coffer(.397,21.963,-109.355,-94.338,3,2,8.84,0xcdc6b4)
}
