import {room106,detailed106} from './zhihuaHall.js';
import {deskNumbers106,tray106} from './zhihuaDesk.js';
import {hallWordmark,avRack106} from './zhihuaTier.js';
import {D,T,V,PI,TAU,clamp,standard} from './base.js';
import {Batch,Soup,sign,paintTexture,CN} from './geom.js';
// Cross-checks: guide-cr rooms sj/106,108,206,501,508,509; sxy/101,103,107.
// All offsets in metres from the interior room floor, positive z away from board.
const oak=0xedd29b;
export function furnitureStyle(q){
 if(q.school==='sj'&&q.mode==='fan')return q.ref===206?'porcelain':'maple';
 if(q.school==='sxy'&&['tier','fan'].includes(q.mode))return 'walnut';
 if(q.school==='sxy'&&[107,110].includes(q.ref))return 'seminar';
 if(q.school==='sj'&&q.mode==='pc')return 'terminal';
 return null
}
let net;
function materials(){
 if(net)return;
 const make=(name,w,h,draw,repeat=1)=>{
   let map=paintTexture(name,w,h,draw);
   map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.setScalar(repeat);
   return map
 };
 const steel=make('点孔钢板',512,320,(c,w,h)=>{
  c.fillStyle='#faf9ff';c.fillRect(0,0,w,h);
  for(let j=0;j<10;j++)for(let i=0;i<16;i++){
   const x=(i+.25+.5*(j%2))*32,y=16+j*32;
   c.fillStyle='#fff';c.beginPath();c.arc(x,y+1,3,0,TAU);c.fill();
   c.fillStyle='#494a4f';c.beginPath();c.arc(x,y,2.87,0,TAU);c.fill()
  }
 });
 standard('punched',0xffffff,.48,.129,{map:steel});
 const cloth=make('教椅 · 弹性网',128,128,(c,w,h)=>{
  c.clearRect(0,0,w,h);
  for(let j=0;j<8;j++){
   c.fillStyle='#e7e7e7';c.fillRect(0,j*16+1,w,8);
   c.fillStyle='#b4b7bd';c.fillRect(0,j*16+8,w,2);
   c.fillStyle='#f9fafa';c.fillRect(0,j*16+1,w,2);
   c.fillStyle='#dedede';c.fillRect(j*16+2,0,5,h);
   c.fillStyle='#adafb3';c.fillRect(j*16+7,0,2,h)
  }
 },15);
 standard('lectureMesh',0xffffff,.784,.025,{map:cloth,side:T.DoubleSide,alphaTest:.46});
 const g=new Soup();
 function P(j,i){
  let f=j/5,t=i/3;
  return [(t-.5)*(.403+.022*f),.514+.389*f, .21+.052*f-.038*Math.sin(f*PI*1.117)-.018*(t*2-1)**2]
 }
 for(let j=0;j<5;j++)for(let i=0;i<3;i++)
  g.quad(P(j,i),P(j,i+1),P(j+1,i+1),P(j+1,i),0xffffff,1/3,1/5,i/3,j/5);
 net=g.toGeo();net.name='网布张面';
 const numbers=paintTexture('桌位号',1024,768,(c,w,h)=>{
  c.clearRect(0,0,w,h);c.fillStyle='#fff';c.font='600 34px Arial,sans-serif';
  c.textBaseline='middle';c.textAlign='center';
  for(let i=0;i<192;i++)c.fillText(i+1,(i%12+.5)*w/12,(Math.floor(i/12)+.507)*h/16)
 });
 standard('placeTag',0xffffff,.58,.03,{map:numbers,side:T.DoubleSide,alphaTest:.259,vertexColors:true});
 const floor=make('机房 · 防静电地板',256,256,(c,w,h)=>{
  c.fillStyle='#bbbcc0';c.fillRect(0,0,w,h);c.fillStyle='#f4f2f1';c.fillRect(1,1,w-2,h-2);
  c.fillStyle='#fcfcfd';c.fillRect(1,1,w-2,1);c.fillRect(1,1,1,h-2)
 },2.24/.602);
 standard('labRaised',0xfbfcfc,.44,.027,{map:floor,vertexColors:true,side:T.DoubleSide})
}
export function fitRoom(q){
 const key=q.interior=furnitureStyle(q);
 if(!key)return;
 materials();
 if(key==='terminal'){q.floorMat='labRaised';q.floorColor=0xfaf9fa}
 if(key==='walnut'){q.floorMat='veneer';q.floorColor=0xc1844f}
 if(key==='seminar'){q.floorMat='tint';q.floorColor=0x8d9292}
 if(key==='maple'||key==='porcelain')q.floorColor=0x73757b
}
export function netback(b,q,x,y,z,a,scale,style){
 b.put(net,'lectureMesh',x,y,z,scale,1,scale,a,style==='meshGrey'?0xb0abb4:0x2e343a,false)
}
function deskCurvePoint(q,curve,u,v,Y,x,z,y){
 const t=curve.yaw(u+x);
 return q.l(u+x+Math.sin(t)*z,v+curve.z(u+x)-curve.z(u)+Math.cos(t)*z,y+Y+.013)
}
function curvedTop(q,curve,u,v,Y,d,state){
 const sheet=q.tierSheet??=new Soup(),wood=q.tierLip??=new Soup();
 const h=q.design.span*.5-.000004,L=d*.5;
 const surface=0xada2a9,edge=0x937767;
 // z, elevation and material of the next strip. The 3 mm ABS pencil
 // edge is rolled over the viewer side, the maple band faces the board.
 const profile=[
  [L-.004,.7525,surface],[-L+.017,.7525,0x766964],
  [-L+.014,.7525,0xf4deb4,1],[-L+.009,.7561,0xefd6a0,1],
  [-L+.002,.7561,0xe5c384,1],[-L-.002,.7544,0xe1bb7a,1],
  [-L-.004,.7511,0xe3c898,1],[-L-.004,.222,0xd2ad7a,1],
  [-L-.003,.206,0xb69671,1],[-L+.001,.202,0xb4966d,1],
  [-L+.031,.202,0x9b784b,1],[-L+.031,.7115,0x5f5352],
  [L-.005,.7115,0x6e594c],[L-.002,.7133,0x88634c],
  [L-.001,.716,0x735449],[L-.001,.7391,0x775c51],[L,.7416,0xb48c72],
  [L,.7486,0xd0ab8e],[L-.0012,.7513,0xd3a986],
  [L-.004,.7525]
 ];
 const P=(x,[z,y])=>deskCurvePoint(q,curve,u,v,Y,x,z,y);
 let side=profile.map(p=>P(-h,p));
 for(let i=1;i<=5;i++){
  const x=h*(i*.4-1),next=profile.map(p=>P(x,p));
  for(let j=0;j<profile.length-1;j++){
   const [z,y,c,isWood]=profile[j],q=profile[j+1];
   const dst=isWood?wood:sheet;
   dst.quad(side[j],next[j],next[j+1],side[j+1],c||edge,h*.4,Math.hypot(z-q[0],y-q[1]),u+x-.4*h,.94-y)
  }
  side=next;
 }
 for(let s of [-1,1])if(s<0?state.first:state.last){
  const a=s*h;
  const cap=(z0,z1,y0,y1,c,g)=>{
   if(s<0){const z=z0;z0=z1;z1=z}
   g.quad(P(a,[z0,y0]),P(a,[z0,y1]),P(a,[z1,y1]),P(a,[z1,y0]),c,y1-y0,Math.abs(z1-z0))
  };
  cap(-L-.004,L,.113,.75,0xe0c392,wood);
  cap(-L-.003,-L+.014,.749,.755,0xe9c786,wood);
  const b=s*(h-.029),fa=-L-.004,fb=L-.001;
  const corners=[[fa,.113],[fb,.113],[fb,.717],[fa,.717]];
  const inside=corners.map(p=>P(b,p));if(s<0)inside.reverse();
  wood.quad(...inside,0xc8a575,d,.604);
  for(let j of [0,1,3]){
   const next=(j+1)%4,p=corners[j],q=corners[next],rim=[P(a,p),P(a,q),P(b,q),P(b,p)];
   if(s<0)rim.reverse();
   wood.quad(...rim,0xe4be86,.61,.029);
  }
 }
}

export function tierDesk(b,detail,q,u,v,Y,t,w,d,state){
 const k=q.interior,ang=q.a+t,cs=Math.cos(t),sn=Math.sin(t);
 const P=state.curve?((x,z,y)=>deskCurvePoint(q,state.curve,u,v,Y,x*cs,z,y)):((x,z,y)=>q.l(u+cs*x+sn*z,v+cs*z-sn*x,y+Y+.013));
 const box=(mat,x,z,y,width,h,depth,c)=>b.box(mat,...P(x,z,y),width,h,depth,ang,c,false,false);
 const white=k==='porcelain',wood=k==='walnut',facing=white?0xf5f5fd:wood?0xb28b61:oak;
 const table=white?0xf6f5f6:wood?0xeacd8d:0x9f9499;
 const lip=-d*.5+.007;
 if(state.curve){
  curvedTop(q,state.curve,u,v,Y,d,state);
  return tray106(b,detail,P,ang,state,w,d)
 }
 box(wood?'satin':'enamel',0,0,.733,w,.039,d,table);
 box(white?'punched':'veneer',0,lip+.011,.459,w-.002,.517,.031,facing);
 if(!white)box('veneer',0,lip,.732,w,.055,.021,facing);
 if(white){
  // The welded basket hangs below each work surface.
  for(let j=-1;j<2;j++)detail.rod('satin',P(-w*.391,.038+j*.074,.499),P(w*.391,.038+j*.074,.499),.0042,0xc3c7ca,4,1,false);
  for(let side of [-1,1]){
   let a=w*.365*side;
   detail.rod('satin',P(a,.134,.507),P(a,.134,.701),.0072,0xcccccb,5,1,false);
   detail.rod('satin',P(a,.134,.499),P(a,-.119,.499),.0056,0xdedfe0,4,1,false)
  }
 }
 if(!wood)box('tint',0,.031,.611,w-.017,.02,d-.091,white?0xd0d4de:0x896944);
 for(const s of [-1,1]){
  const x=s*(w*.5-.041),end=s<0?state.first:state.last;
  if(end&&!white){
   box('veneer',x+s*.026,.006,.429,.032,.618,d-.012,facing);
   box('tint',x,-.004,.114,.044,.205,.052,0x4a4a48)
  }else if(s===1||state.first){
   const metal=white?0xcaccd1:0x414346;
   box('satin',x,.011,.042,.057,.056,d-.041,metal);
   box('satin',x,-.069,.381,.059,.65,.082,metal);
   box('satin',x,-.007,.682,.049,.052,d-.039,metal)
  }
 }
 if(!white&&state.socket){
  let sx=state.last?-.16:w*.5-.132;
  detail.disk('satin',...P(sx,-.116,.753),.056,.006,0,0xaeb1b1,18,false);
  detail.disk('ink',...P(sx,-.116,.757),.046,.004,0,0xeeeeee,16,false);
  if(!wood&&state.raised){
   detail.disk('eduFrame',...P(sx,-.116,.804),.041,.094,0,0xffffff,16,false);
   detail.disk('aluminium',...P(sx,-.116,.854),.044,.008,0,0xe3e4e5,16,false);
   detail.box('enamel',...P(sx,-.075,.805),.026,.031,.005,ang,0x999da0,false,false);
   for(let i of [-1,1])detail.box('ink',...P(sx+i*.006,-.072,.805),.003,.014,.003,ang,0xffffff,false,false)
  }
 }
}
export function numberPlace(detail,q,x,z,y,t,w,d,index,curve=null){
 const k=q.interior,pc=k==='terminal',wood=k==='walnut';
 if(k!=='maple'&&k!=='porcelain'&&!wood&&!pc)return;
 let g=q.placeNumbers??=new Soup(),i=index%192;
 let cs=Math.cos(t),sn=Math.sin(t);
 const P=(xx,zz,yy)=>q.l(x+cs*xx+sn*zz,z+cs*zz-sn*xx,y+yy);
 const uv=[1/12,1/16,i%12/12,1-(1+Math.floor(i/12))/16];
 if(pc){
  let u=-w*.5+.018,b=.185;
  detail.box('eduFrame',...P(u,-.017,.937),.016,.344,d-.038,q.a+t,0xb5b6bb,false,false);
  const mark=(z,y)=>P(u+.0087,z,y);
  g.quad(mark(b+.062,1.038),mark(b-.062,1.038),mark(b-.062,1.106),mark(b+.062,1.106),0xff914d,...uv)
 }else{
  const u=curve?-0.348*w:-.202*w,b=-d*.5+(curve?.041:.063);
  if(wood)detail.box('white',...P(u,b,.7667),.105,.0018,.052,q.a+t,0xfffcf1,false,false);
  const mark=curve?((a,c)=>deskCurvePoint(q,curve,x,z,y,(a+u)*cs,c+b,.7531)):((x,z)=>P(x+u,z+b,.7681));
  if(curve)g.quad(mark(-.061,.035),mark(.061,.035),mark(.061,-.035),mark(-.061,-.035),0xffffff,...uv);
  else g.quad(mark(-.058,.031),mark(.058,.031),mark(.058,-.031),mark(-.058,-.031),wood?0x3d3430:k==='porcelain'?0x929fa9:0xffffff,...uv)
 }
}
export function finishNumbers(q,b){
 if(q.tierSheet){
  const panel=q.tierSheet.toMesh('enamel',false,true),lip=q.tierLip.toMesh('veneer',false,true);
  panel.name='智华 106 · 圆边弧面写字板';lip.name='智华 106 · 连续枫木压边';
  b.group.add(panel,lip);delete q.tierSheet;delete q.tierLip;
 }
 if(q.interior==='maple')sideDoors(q,b);
 if(q.design?.sweep)avRack106(q,b);
 if(!q.placeNumbers)return;
 b.group.add(q.placeNumbers.toMesh(q.design?.sweep?deskNumbers106():'placeTag',false,true));delete q.placeNumbers
}


// Luminous dimensions are shared with the realtime direct illumination model.
export function stripPattern(school,mode,ref,w,d){
 if(school==='sj'&&mode==='fan'){
  const n=Math.max(5,Math.round(d/1.87)),ice=ref===206;
  return [1,n,w-.31,ice?.205:ref===106?.202:.129,ice?.616:.924]
 }
 if(school==='sxy'&&ref===103)return [1,Math.max(4,Math.round(d/3.18)),w-.52,.106,1.08];
 if(school==='sxy'&&ref===101)return [Math.max(4,Math.round(w/2.62)),1,.133,d-.62,.8];
 if(school==='sxy'&&[107,110].includes(ref))return [Math.max(4,Math.round(w/2.066)),1,.093,d-.68,.875]
 return null
}
export function hallCeiling(q,B){
 const {school,ref,mode,l,w,d,h,a,half,interior:k}=q;
 const shape=stripPattern(school,mode,ref,w,d);
 if(!shape)return false;
 if(room106(q)){detailed106(q,B,wallTime106());return true}
 const [m,n,W,L]=shape;
 let box=(material,x,z,y,dx,dy,dz,c)=>B.box(material,...l(x,z,y),dx,dy,dz,a,c,false,false);
 for(let i=0;i<m;i++)for(let j=0;j<n;j++){
  let x=w*((i+.5)/m-.5),z=d*(j+.5)/n;
  if(k==='walnut'&&ref===103){vault(q,B,z,W,L);continue}
  const u=k==='maple'&&j===0?.105:0;
  box('satin',x,z,h-.153-u*.5,W+.049,.033+u,L+.05,k==='walnut'?0xbbae94:0x979695);
  box('luminaire',x,z,h-.176-u,W,.021,L,0xfdfdfd);
  if(k==='porcelain'){
   const b=Math.ceil(W/1.443);
   for(let i=1;i<b;i++)box('alloy',W*(i/b-.5),z,h-.187,.014,.006,L+.01,0xe5e3e4)
  }
  if(k==='walnut'){
   for(let t of [-1,1]){
    let s=x+t*(W*.5+.093);
    box('enamel',s,z,h-.199,.168,.132,L+.25,0xf7f3e7);
    box('veneer',s+t*.081,z,h-.24,.023,.059,L+.248,0xbca890)
   }
  }
 }
 function circle(mat,x,z,y,r,c){B.disk(mat,...l(x,z,h-y),r,.017,0,c,18,false)}
 function vent(x,z,len,width=.132){
  box('satin',x,z,h-.151,len+.041,.018,width+.042,0xd8d6d5);
  box('tint',x,z,h-.161,len,.01,width,0x535455);
  let walls=Math.ceil(width/.027);
  for(let c=0;c<walls;c++)box('satin',x,z+width*((c+.5)/walls-.5),h-.168,len-.009,.009,.012,0xd2d3d5);
  let count=Math.round(len/.54);
  for(let j=1;j<count;j++)box('satin',x+len*(j/count-.5),z,h-.166,.012,.012,width,0xcdcccc)
 }
 if(m===1){
  for(let j=1;j<n;j++){
   const z=d*j/n;
   const xs=j%2?[w*-.243,w*.214]:[-w*.13,w*.096];
   for(let s of [-1,1]){
    if(j%2===0||j===n-1){
     vent(s*w*.298,z,Math.min(1.36,w*.139));
     vent(s*w*.382,z-.266,Math.min(.724,w*.08),.261)
    }
    const x=xs[+(s>0)];
    circle('satin',x,z-.111,.156,.099,0xe7e7e3);
    circle('tint',x,z-.111,.169,.077,0xb9b6bc);
    circle('tint',x-.214,z+.142,.164,.036,0xf8f6ee);
    circle('darkMetal',x-.214,z+.142,.177,.016,0x8d857a)
   }
   if(j%2){
    circle('satin',.061,z-.27,.168,.069,0xf9f8ef);
    circle('satin',.061,z-.27,.183,.05,0xf8f7f8);
    circle('ink',.061,z-.27,.19,.021,0xbab8b3)
   }
  }
 }else{
  for(let i=1;i<m;i++){
   let x=w*(i/m-.5);
   for(let j=0;j<4;j++){
    const z=d*(j+.499)/4;
    circle('satin',x,z,.163,.082,0xf2f4f5);
    circle('luminaire',x,z,.169,.052,0xfff3df)
   }
   if(i%2)for(let z of [.336,.681])vent(x,z*d,1.32,.271);
   if(k==='seminar')box('satin',x+.297,d*.5,h-.154,.093,.016,d-.947,0x808688)
  }
 }
 if(k==='maple')hallWall(q,B);
 if(k==='porcelain')lectureWhite(q,B);
 if(k==='walnut'){
  for(let s of [-1,1]){
   const x=s*(half-.092);
   box('veneer',x,d*.5,h*.5,.032,h-.25,d-.251,0xc38758);
   for(let i=1;i<Math.floor(d/.93);i++)box('tint',x-s*.016,d*i/Math.floor(d/.93),h*.5,.004,h-.25,.009,0x855738)
  }
  for(let x of [-.309,.309])box('tint',x*w,d-.26,h*.538,.83,h*.796,.076,0x62666a)
 }
 return true
}
function hallWall(q,B){
 const {w,h,l,d,half,a,interior:k}=q;
 const show=k==='maple',yellow=show?0xf5ac4e:0xec962c;
 const box=(m,x,z,y,X,Y,Z,c)=>B.box(m,...l(x,z,y),X,Y,Z,a,c,false,false);
 for(let s of [-1,1]){
  const x=s*(half-.104),base=h-.159;
  box('tint',x,.5*d,base*.5+.023,.021,base-.067,d-.223,yellow);
  const panel=new Soup(),P=(v,y)=>l(x-s*.014,v*d,y);
  const low=P(.174,.114),high=P(.361,base),highR=P(show?.738:.728,base),lowR=P(show?.582:.866,.114);
  panel.quad(low,high,highR,lowR,0xfffaf6);
  panel.quad(lowR,highR,high,low,0xfffaf6);
  if(show){
   for(let row=0;row<9;row++)for(let col=0;col<5;col++){
    if((row*7+col*11)%8<3||row===0&&col>2)continue;
    let r=show?.231:.184,v=.068+col*r*1.5/d+(show?(8-row)*.01615:row*.0061),t=base-.47-row*.337-(col%2)*.159;
    if(v>.297||t<.214)continue;
    const ink=[0xf9e6be,0xffcd69,0xefeeee,0xd8d4c7][(11*row+col)%4];
    let point=angle=>l(x-s*.023,v*d+r*Math.cos(angle),t+r*Math.sin(angle)),c=l(x-s*.023,v*d,t);
    for(let m=0;m<6;m++)panel.tri(c,point(s*m*PI/3),point(s*(m+1)*PI/3),ink)
   }
  }
  B.group.add(panel.toMesh('tint',false,true));
  const bent=q.code==='106'&&show;
  let brand=bent?hallWordmark(s>0):sign(s>0?'SUSTech    南方科技大学':'明德求是     日新自强',s>0?'SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY':'V I R T U E    |    T R U T H    |    A D V A N C E',{pixels:1024,ratio:s>0?6.6:5.39,color:s>0?'#27374c':'#df6f22',weight:720});
  B.label(brand,...l(x-s*.025,bent?.454*d:.523*d,bent?h*.557:h*.59),Math.min(bent?3.61:3.13,.335*d),s>0?bent?.66:.574:.629,a-s*PI/2);
  box('satin',x-s*.03,.081*d,base-.221,.148,.32,.175,0x534f4e)
 }
 if(show){
  const logo=sign('SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY','',{ratio:28,pixels:2048,color:'#59606d',weight:375});
  if(q.code==='106'){
   for(const [z,offset,spin]of [[7.489,-.13,0],[9.324,.13,PI]]){
    B.label(logo,...l(offset,z,h-.167),14.633,.379,[PI/2,a+spin,0]);
   }
  }else for(let j of [2,4])B.label(logo,...l(0,d*j/stripPattern(q.school,q.mode,q.ref,w,d)[1],h-.15),Math.min(w*.696,7.6),.241,[PI/2,a+PI,0]);
  const cap=q.code==='106';
  box('tint',0,d-.296,h*.557,.753,h*.80,.145,yellow);
  if(cap)box('veneer',0,d-.337,h-.336,2.462,.296,.193,0xdaa968);
  box('eduFrame',0,d-(cap?.435:.379),h-(cap?.655:.448),.684,.236,.043,0xffffff);
  B.label(cap?wallTime106():wallTime(),...l(0,d-(cap?.462:.407),h-(cap?.656:.45)),.642,.205,a+PI)
 }
}


// Seven segments on the digital clock above the blinds. The seconds
// advance from the same campus clock that drives the sun and timetable.
function paintHallSeconds(c,seconds){
 const pair=n=>String(n%60).padStart(2,'0')
 const digits=pair(Math.floor(seconds/3600))+pair(Math.floor(seconds/60))+pair(seconds)
 const masks=[0x3f,0x06,0x5b,0x4f,0x66,0x6d,0x7d,0x07,0x7f,0x6f]
 c.clearRect(0,0,256,76)
 c.fillStyle='#f6faff'
 c.save();c.translate(8,10);c.transform(1,0,-.082,1,0,0)
 const paths=[[4,1,21,1],[25,5,25,23],[25,31,25,49],[21,53,4,53],[0,49,0,31],[0,23,0,5],[4,27,21,27]]
 c.strokeStyle='#f6faff';c.lineWidth=6.45;c.lineCap='round'
 for(let i=0;i<6;i++){
  const x=38*i+12*Math.floor(i/2),mask=masks[+digits[i]]
  c.beginPath()
  paths.forEach(([a,b,d,e],j)=>{if(mask&(1<<j)){c.moveTo(x+a,b);c.lineTo(x+d,e)}})
  c.stroke()
  if(i===1||i===3)for(const y of [16,39]){c.beginPath();c.arc(x+37.5,y,3.75,0,Math.PI*2);c.fill()}
 }
 c.restore()
}
function wallTime106(){
 if(D.mats.hallTime106)return D.mats.hallTime106
 let stamp=-1,face
 const ink=paintTexture('智华 106 · 电子钟',256,76,c=>{face=c})
 function tick(){
  const s=Math.floor((D.schoolClock?.hour??9)*3600+.0001)%86400
  if(stamp===s)return
  stamp=s;paintHallSeconds(face,s);ink.needsUpdate=true
 }
 D.updates.push(tick);tick()
 return standard('hallTime106',0x93969d,.58,0,{map:ink,emissiveMap:ink,emissive:0xf5faff,emissiveIntensity:.96,alphaTest:.30})
}

function wallTime(){
 if(D.mats.hallTime)return D.mats.hallTime;
 let stamp=-100,canvas;
 const ink=paintTexture('智华教室 · 钟',256,76,(c)=>{canvas=c});
 function tick(){
  const m=Math.floor((D.schoolClock?.hour??9)*60+.00001);
  if(stamp===m)return;
  stamp=m;canvas.clearRect(0,0,256,76);
  canvas.font='600 63px monospace';canvas.fillStyle='#fff6e9';canvas.textAlign='center';canvas.textBaseline='middle';
  canvas.fillText(String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0'),128,42);
  ink.needsUpdate=true
 }
 D.updates.push(tick);tick();
 return standard('hallTime',0x909189,.6,0,{map:ink,emissiveMap:ink,emissive:0xf8f6e4,emissiveIntensity:.674,alphaTest:.3})
}
function sideDoors(q,B){
 const {l,d,h,half,a,design}=q;
 const j=Math.min(design.rows-1,Math.floor((.813*d-2.391)/design.pitch));
 const z=design.sweep?d*.823:2.391+(j+.5)*design.pitch,y=j*design.rise+.038;
 const box=(m,x,z,h,X,Y,Z,c)=>B.box(m,...l(x,z,h+y),X,Y,Z,a,c,false,false);
 for(const s of [-1,1]){
   if(s<0&&q.interior==='maple')continue;
   if(design.sweep){
     const x=s*(half-.109);
     box('eduFrame',x-s*.027,z,1.34,.041,2.68,2.113,0xffffff);
     for(const side of [-1,1]){
      box('enamel',x-s*.061,z+side*.499,1.291,.034,2.611,.983,0xffd313);
      box('darkMetal',x-s*.084,z+side*.264,1.422,.024,1.057,.178,0xe8f1e9);
      box('satin',x-s*.095,z+side*.264,1.422,.017,.993,.118,0xebf1eb);
      box('satin',x-s*.144,z+side*.104,1.015,.063,.319,.026,0xe3e8ec)
     }
     continue
   }
   const x=s*(half-.104);
   box('eduFrame',x-s*.027,z,1.08,.041,2.161,1.575,0xffffff);
   for(let part of [-1,1]){
    box('enamel',x-s*.061,z+part*.372,1.055,.034,2.10,.735,0xffd313);
    box('darkMetal',x-s*.084,z+part*.185,1.379,.024,.857,.119,0xf1f1e5);
    box('satin',x-s*.095,z+part*.185,1.379,.017,.814,.084,0xdadcd8);
    box('satin',x-s*.145,z+part*.066,1.004,.057,.312,.024,0xd4d3d1)
   }
 }
}


function vault(q,B,z,width,length){
 const {l,a,h}=q;
 const N=16;
 const bow=(u)=>z+.477-2.845*u*u;
 for(let j=0;j<N;j++){
  let t=j/N-.5,v=(j+1)/N-.5,r=.5*(t+v),x=width*r,dz=bow(v)-bow(t);
  let turn=-Math.atan2(dz,width/N),y=h-.19;
  let L=Math.hypot(dz,width/N);
  const tray=(m,u,t,w,H,d,c)=>B.box(m,...l(x+Math.sin(turn)*u,bow(r)+Math.cos(turn)*u,y+t),L+w,H,d,a+turn,c,false,false);
  tray('enamel',0,-.039,.059,.172,.381,0xf6eee0);
  tray('luminaire',-.217,-.063,.012,.04,length,0xffebc4);
  tray('satin',-.246,-.093,.036,.044,.061,0xe1c9aa);
  if(j%3===1){
   B.disk('satin',...l(x,bow(r)+.06,y-.131),.067,.009,0,0x96908c,12,false);
   B.disk('luminaire',...l(x,bow(r)+.06,y-.136),.051,.009,0,0xffefd9,12,false)
  }
 }
}
function lectureWhite(q,B){
 const {w,h,l,d,half,a}=q;
 const box=(m,x,z,y,X,Y,Z,c)=>B.box(m,...l(x,z,y),X,Y,Z,a,c,false,false);
 for(let s of [-1,1]){
  const x=s*(half-.107);
  box('tint',x,.5*d,h*.5,.024,h-.279,d-.23,0xeee9e8);
  const panel=new Soup(),P=(v,y)=>l(x-s*.015,v*d,y);
  let r=[P(.076,.124),P(.972,h*.826),P(.972,.124)];
  if(s===1)r.reverse();
  panel.tri(...r,0xf9a732);
  B.group.add(panel.toMesh('tint',false,true));
  B.label(sign(s>0?'明德求是  日新自强':'南方科技大学',s>0?'VIRTUE    TRUTH    ADVANCE':'SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY',{color:'#aa5429',ratio:6.41,pixels:896}),...l(x-s*.023,d*.352,h*.635),2.934,.504,a-s*PI/2);
  box('tint',s*(half-.542),.5*d,h-.23,.879,.184,d-.16,0xfff6ed);
  box('luminaire',s*(half-1.009),.5*d,h-.228,.097,.037,d-.281,0xffecd2);
  for(let j=0;j<8;j++)B.disk('luminaire',...l(s*(half-.56),d*(j+.5)/8,h-.326),.061,.014,0,0xfff5e7,14,false)
  let H=h-.772;
  B.box('eduFrame',...l(x-s*.125,d*.647,H),.097,.596,1.054,[0,a+s*.352,-s*.14],0xffffff,false,false);
  B.box('smokedTV',...l(x-s*.177,d*.647+.018,H-.008),.036,.552,1.004,[0,a+s*.352,-s*.14],0xffffff,false,false);
  box('satin',s*w*.354,.237,h*.5,.366,h-.14,.348,0xcbc7cb)
 }
 box('tint',0,d-.308,h*.537,.591,h*.821,.119,0xeae5ed);
 box('eduFrame',0,d-.375,h-.395,.556,.212,.029,0xffffff);
 B.label(wallTime(),...l(0,d-.391,h-.395),.477,.167,a+PI);
}

