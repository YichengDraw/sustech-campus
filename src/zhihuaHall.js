// 智华 106 阶梯讲堂。固定构件按讲台、左右墙与背窗的四向全景交叉定位。
// Units are metres, +Z runs from the green boards towards the rear clock.
import {T,D,PI,TAU,standard} from './base.js';
import {Soup,paintTexture,sign} from './geom.js';
import {hallWordmark} from './zhihuaTier.js';

export const room106=q=>q.school==='sj'&&q.code==='106';
const bands=[1.074,2.876,4.717,6.832,9.339,11.61,13.37];
function rearWall(q,B,clock){
 const {l,w,d,h,a,half}=q,door=-.147,k=.337;
 const box=(mat,x,v,y,W,H,L,col)=>B.box(mat,...l(x,v,y),W,H,L,a,col,false,false);
 // The guide photograph resolves ten independently weighted roller shades on
 // each side. The fabric terminates at different heights near the central pier.
 const glass=d-.194,lintel=3.739;
 box('tint',0,d-.174,(h-.145+lintel)*.5,w-.27,h-.145-lintel,.214,0xdcd7d7);
 box('satin',0,d-.196,lintel+.026,w-.308,.052,.093,0xb3adb1);
 for(let side of [-1,1]){
  const pitch=(half-.154-side*door-k)/10;
  for(let j=0;j<10;j++){
   const x=door+side*(k+pitch*(j+.5));
   const end=1.938+(side>0&&j===0?.174:side<0?-.143:.011)+.024*Math.sin(3.301*j+4*side);
   const f=glass-.018*Math.sin(.358*j+.132*side);
   const width=pitch-.031,drop=lintel-end;
   box('tint',x+side*pitch*.5,d-.101,h*.5,.032,h-.34,.047,0x353739);
   box('tint',x,f+.012,lintel+.017,width+.028,.071,.085,0xd2d2d2);
   box('tint',x,f,lintel-.5*drop,width,drop,.0047,j%5===1?0xdaD8DF:0xdad9df);
   box('satin',x,f,end-.005,width+.007,.015,.017,0xaeaeb6);
   box('tint',x,f-.002,end+.01,width,.018,.004,0xbbb8c4);
   for(const sx of [-1,1]){
    box('tint',x+sx*.499*width,f-.0003,lintel-.5*drop,.005,drop,.006,0xc7c5cb);
    box('satin',x+sx*(width*.5+.003),f,end-.004,.006,.019,.019,0x8e8c90)
   }
  }
 }
 const top=h-.146;
 box('tint',door,d-.301,.504*top,2*k,top-.041,.136,0xeaa13d);
 box('tint',door,d-.330,top-.012,2*k+.009,.029,.212,0xca8536);
 box('tint',door,d-.375,2.622,2*k,.006,.003,0xd18736);
 box('tint',door,d-.375,2.631,2*k,.012,.003,0xffb85b);
 for(let s of [-1,1])box('tint',door+s*(k+.003),d-.323,top*.5,.007,top-.11,.08,0xb47430);
 const y=3.563;
 box('eduFrame',door,d-.406,y,.644,.174,.075,0xffffff);
 box('ink',door,d-.444,y,.624,.153,.004,0x666772);
 B.label(clock,...l(door,d-.448,y-.0007),.579,.152,a+PI);
 for(let sign of [-1,1])for(let t of [-1,1])
  B.disk('aluminium',...l(door+sign*.31,d-.446,y+t*.072),.0032,.003,[PI/2,a,0],0x646261,8,false)
}
function letters(B,q,x,s){
 const {l,a}=q;
 const mark=hallWordmark(s>0),sx=s>0?3.376:3.526,sy=s>0?.616:.846,zc=s>0?6.453:6.224,y=s>0?2.492:2.596;
 const key='智华 · 字侧 '+s;
 let blank=standard(key,s>0?0x735535:0xc15d14,.68,.025,{map:mark.map,alphaTest:.296});
 for(const [du,dv,dy] of [[.021,.019,-.018],[.028,.009,-.009],[.034,.004,-.004]]){
  B.label(blank,...l(x-s*du,zc+s*dv,y+dy),sx,sy,a-s*PI/2)
 }
 B.label(mark,...l(x-s*.039,zc,y),sx,sy,a-s*PI/2);
}
// Layout of the offset felt baffles. One column advances half a hexagon.
const pads=[
 [0,0,2],[0,-4,1],[1,-5,2],[2,-4,2],[1,1,0],[1,-1,0],[2,0,0],
 [2,2,2],[2,4,0],[3,5,0],[3,1,2],[4,2,2],[5,3,2],[5,5,2],[6,4,1],
 [1,-7,0],[2,-6,0],[2,-2,1],[3,-3,0],[3,-5,2],[4,-6,2],[4,-4,2],[4,-2,0],
 [4,0,0],[5,1,0],[5,-3,0],[6,-4,0],[6,-2,0],[6,0,0],[7,1,0],[7,-1,0],
 [7,7,0],[8,6,0],[5,-7,0]
];
function baffles(panel,l,s,x){
 const r=.243;
 for(const [col,row,m] of pads){
  const z=.618+col*r*1.5,y=2.17+row*r*.8660254;
  if(z>2.279+.353*y+.032||y<.327)continue;
  const shade=[0xffbd56,0xdfdbe2,0xfefbfa][m],side=[0xc27e28,0xa8a2a9,0xb5b3b3][m];
  const P=(n,dep,shrink=0)=>l(x-s*dep,z+(r-shrink)*Math.cos(s*n*PI/3),y+(r-shrink)*Math.sin(s*n*PI/3));
  const c=l(x-s*.034,z,y);
  for(let j=0;j<6;j++){
   panel.tri(c,P(j,.034,.004),P(j+1,.034,.004),shade);
   panel.quad(P(j,.011),P(j+1,.011),P(j+1,.031),P(j,.031),side);
   panel.quad(P(j,.031),P(j+1,.031),P(j+1,.034,.004),P(j,.034,.004),shade)
  }
 }
}
function walls(q,B){
 const {l,w,d,h,a,half}=q;
 const box=(m,x,z,y,X,Y,Z,c)=>B.box(m,...l(x,z,y),X,Y,Z,a,c,false,false);
 const base=h-.146;
 for(let s of [-1,1]){
  const x=s*(half-.109);
  const paint=(mat,z1,z2,c)=>{
    box(mat,x,(z1+z2)*.5,base*.5+.027,.021,base-.057,z2-z1,c)
  };
  paint('veneer',.109,4.07,0xe1b77a);
  paint('tint',4.07,d-1.148,0xe9a048);
  paint('veneer',d-1.148,d-.117,0xe3c18b);
  // The joints stop at the diagonal edges of the white baffle.
  const edge=x-s*.011;
  for(let j=1;j<11;j++){
   const v=.119+j*1.263;
   if(v>d-.389)break;
   box('tint',edge,v,.5*base+.052,.003,base-.11,.004,0x976334);
   box('tint',edge,v+.005,.5*base+.052,.003,base-.11,.006,0xf5c480)
  }
  for(const y of [1.409,2.616]){
   box('tint',edge,.5*d,y,.003,.009,d-.282,0xd4914a);
   box('tint',edge,.5*d,y+.008,.003,.009,d-.282,0xf7bf77)
  }
  if(s<0){
   // Flush storage panel at the rear. No route enters this bay.
   for(const v of [10.61,12.09])box('tint',edge,v,2.698,.003,1.945,.009,0xbd7528);
   box('tint',edge,11.35,3.669,.003,.009,1.484,0xbd7528);
   box('satin',x+.013,11.837,2.073,.007,.053,.018,0x966835)
  }
  const panel=new Soup(),P=(v,y,dep=.015)=>l(x-s*dep,v+.348*y,y);
  const lo=2.28,hi=8.84;
  const corners=[P(lo,.1),P(lo,base),P(hi,base),P(hi,.1)];
  if(s<0)corners.reverse();
  panel.quad(...corners,0xfffbfc);
  panel.quad(...corners.reverse(),0xfffbfc);
  for(let v of [lo,hi]){
   const u=v===lo?-.023:.023;
   const edge=[P(v,.107),P(v,base),P(v+u,base),P(v+u,.107)];
   if((s<0)!==(u<0))edge.reverse();
   panel.quad(...edge,0xffdfa9)
  }
  baffles(panel,l,s,x);
  B.group.add(panel.toMesh('tint',false,true));
  letters(B,q,x,s);
  // Recessed lamp trims along the wordmark, loudspeaker and a ceiling pickup.
  for(let v of [4.769,6.845,9.339]){
   box('satin',x-s*.042,v,base-.368,.046,.366,.326,0xf4eeee);
   box('luminaire',x-s*.064,v,base-.379,.008,.331,.296,0xfffbfc)
  }
  box('satin',x-s*.073,d-1.406,base-.185,.194,.332,.268,0xefeff5);
  box('satin',x-s*.171,d-1.406,base-.183,.004,.285,.209,0xd0cbd2);
  for(let j=-8;j<=8;j++)box('satin',x-s*.174,d-1.406,base-.185+j*.014,.004,.007,.2,0xf3eff1);
  B.disk('satin',...l(x-s*.39,d-1.193,base-.017),.092,.029,0,0xf4eff2,12,false);
  B.disk('eduFrame',...l(x-s*.39,d-1.193,base-.038),.061,.019,0,0xffffff,12,false)
 }
}
function ceiling(q,B){
 const {l,w,h,a,half}=q,top=h-.145;
 const box=(mat,x,z,drop,W,H,L,c)=>B.box(mat,...l(x,z,top-drop),W,H,L,a,c,false,false);
 const ring=(mat,x,z,drop,r,len,c)=>B.disk(mat,...l(x,z,top-drop),r,len,0,c,24,false);
 function grille(x,z,len=.938,width=.211,traces=8,side=false){
  box('tint',x,z,.003,len+.036,.006,width+.04,0xd7d2d3);
  box('satin',x,z,.007,len+.029,.004,width+.03,0xb9b3b9);
  box('tint',x,z,.01,len,.004,width,0x706d72);
  for(let i=0;i<traces;i++){
   const p=width*((i+.5)/traces-.5);
   box('satin',x,z+p,.015,len-.009,.009,.38*width/traces,0xc4bfc1)
  }
  if(side){
   for(let i=1;i<29;i++)box('satin',x+len*(i/29-.5),z,.013,.005,.009,width,0xb4b2b2)
  }else for(let j=1;j<Math.round(len/.718);j++)
   box('satin',x+len*(j/Math.round(len/.718)-.5),z,.016,.011,.011,width,0xd0cbca)
 }
 for(const [j,z]of bands.entries()){
  const drop=j===0?.078:.021,len=w-.274;
  box('satin',0,z,drop*.5,len+.041,drop,.234,0x8a8184);
  box('luminaire',0,z,drop+.012,len,.025,.203,0xffffff);
  for(let s of [-1,1])box('satin',0,z+s*.111,drop,len,.009,.009,0xddd9d7)
 }
 box('tint',0,1.748,.007,w-.243,.008,3.043,0xe6bc85);
 box('tint',0,q.d-.538,.328,w-.235,.657,.864,0xf0ebe7);
 for(const s of [-1,1]){
  box('satin',1.28*s,q.d-.84,.66,.861,.147,.008,0xd7cdca);
  for(let i=0;i<9;i++)box('tint',1.28*s,q.d-.84+(i-4)*.014,.666,.797,.008,.005,0x888080)
 }
 for(let s of [-1,1]){
  for(let x of [1.45,5.239])grille(s*x,2.122,1.157,.376);
  grille(s*.769,.618,1.128,.326);grille(s*1.399,12.739,1.071,.246);
  grille(s*3.862,12.752,.992,.251);
  for(const x of [1.433,2.63,4.086])grille(s*x,7.065,1.16,.195,7);
  grille(s*4.39,10.776,1.519,.231,8);
  grille(s*4.39,11.198,1.138,.401,12,true);
  grille(s*3.751,12.087,.883,.147,5);
  for(const [x,z] of [[5.947,3.768],[3.061,8.341],[6.828,12.462],[.008,6.527],[.148,12.638]]){
   if(x<.2&&s<0)continue;
   ring('satin',s*x,z,.009,.102,.016,0xe6e0de);
   ring('tint',s*x,z,.019,.083,.005,0x9d999e)
  }
  for(const z of [4.034,8.06,11.857]){
   for(let x of [4.014,7.341]){
    ring('satin',s*x,z,.013,.029,.019,0xd9d6da);
    ring('satin',s*x,z,.039,.009,.04,0x9b8d86);
    ring('satin',s*x,z,.064,.021,.009,0xb7a89f)
   }
  }
 }
 // Aligned across the long axis. Alternate lettering reads from either wing.
 for(const [z,offset,spin,c] of [[6.067,-5.428,0,'#b5744e'],[7.56,-.108,0,'#242328'],[9.546,4.25,PI,'#36616e']]){
  const logo=sign('SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY','',{ratio:25,pixels:2048,color:c,tracking:.046,font:'Arial,sans-serif',weight:400});
  B.label(logo,...l(offset,z,top-.002),z<6.1?6.887:z>9?8.837:14.43,z<6.1?.269:z>9?.389:.425,[PI/2,a+spin,0])
 }
}
export function detailed106(q,B,clock){
 walls(q,B);rearWall(q,B,clock);ceiling(q,B)
}
