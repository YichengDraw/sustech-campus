import {PI,TAU,rand} from '../science/kit.js';
import {level} from './frame.js';
import {bottle,pad,machine} from './furnishings.js';

const Y=level(10)+.012,top=.762,frame=0x302e31;
const fabric=0x252629,wood=0xa96651,edge=0x805241;


// Keep the perforations stable under minification, so that the mesh back
// still transmits light at oblique angles without turning into a wire fence.
function screenCloth(k){
 const {T,mat}=k,s=document.createElement('canvas');
 s.width=256;s.height=256;
 const c=s.getContext('2d');
 c.fillStyle='#403c39';c.fillRect(0,0,256,256);
 for(let j=0;j<32;j++)for(let i=0;i<16;i++){
    const x=i*16+(j%2)*8,y=j*8;
    c.fillStyle='#635b56';c.fillRect(x,y+1,12,5.2);
    c.clearRect(x+2,y+1.23,8.819,4.97)
 }
 const t=new T.CanvasTexture(s);t.colorSpace=T.SRGBColorSpace;
 t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;
 const m=mat.forumNet=mat.fabric.clone();m.map=t;m.side=T.DoubleSide;m.alphaTest=.432;
 m.name='1019 · 黑色网面椅背';m.onBeforeCompile=mat.fabric.onBeforeCompile;m.roughness=.84;
 m.customProgramCacheKey=()=> 'net1019';
 const dispose=k.materials.dispose;k.materials.dispose=()=>{t.dispose();dispose()}
}

function visitorChair(k,x,z,a,rng){
 const c=Math.cos(a),s=Math.sin(a);
 const P=(u,h,d)=>[x+c*u-s*d,Y+h,z+s*u+c*d];
 const B=(id,u,h,d,w,t,l,colour,yaw=0,roll=0)=>k.shape(id,'box',P(u,h,d),[w,t,l],colour,-a+yaw,0,roll);
 const rod=(p,q,r,col)=>k.beam('seatBase',P(...p),P(...q),r,col);
 const cloth=0x423d3a;
 k.shape('fabric','cushion',P(0,.429,0),[.496,.095,.473],cloth,-a);
 k.shape('fabric','cushion',P(0,.391,0),[.456,.061,.401],frame,-a);
 rod([0,.125,0],[0,.378,0],.033,0x9ca3a2);
 rod([0,.101,0],[0,.27,0],.042,frame);
 B('seatBase',0,.342,.083,.216,.066,.248,frame);
 for(let d of [-1,1]){
   rod([.221*d,.399,-.13],[.239*d,.646,-.119],.013,frame);
   rod([.239*d,.645,-.119],[.238*d,.649,.139],.014,frame);
   rod([.238*d,.649,.139],[.205*d,.409,.149],.015,frame);
   B('seatBase',.237*d,.665,.003,.042,.033,.312,0x2a2b2b);
   B('seatBase',.164*d,.416,.196,.034,.081,.138,0x232326);
   rod([.164*d,.409,.239],[.213*d,.514,.219],.016,frame);
   rod([.213*d,.514,.219],[.237*d,.934,.262],.016,frame)
 }
 const support=(u,t)=>P(u*(.219+.017*t),.514+.423*t,.191+.059*t+.044*(1-u*u)-.032*Math.sin(t*PI));
 for(let j=0;j<3;j++)for(let i=0;i<5;i++){
    const l=(i-2.5)*.4,r=l+.4,b=j/3,h=b+1/3;
    const A=support(l,b),B=support(r,b),C=support(r,h),D=support(l,h);
    k.face('forumNet',A,B,C,D,0xffffff,[i,1.511*j,i+1,1.511*j,i+1,1.511*(j+1),i,1.511*(j+1)]);
    const edge=(A,B,r)=>k.beam('seatBase',A,B,r,frame);
    if(i===0)edge(A,D,.014);
    if(i===4)edge(B,C,.014);
    if(j===2)edge(D,C,.019);
    if(j===0)edge(A,B,.018)
 }
 const seed=rng()*1.201;
 for(let j=0;j<5;j++){
   const theta=TAU*j/5+seed,dx=Math.cos(theta),dz=-Math.sin(theta);
   B('seatBase',.137*dx,.119,.137*dz,.278,.036,.044,frame,theta,-.192);
   const q=P(.263*dx,.043,.263*dz);
   const yaw=theta-a+.422+.873*(rng()-.5),u=Math.cos(yaw)*.018,v=-Math.sin(yaw)*.018;
   k.beam('seatBase',[q[0]-u,q[1],q[2]-v],[q[0]+u,q[1],q[2]+v],.041,0x28272a,1,8)
 }
 k.floor('shadow',x-.451,z-.451,x+.451,z+.451,Y+.002,0x25211d,.902,.902,0,0);
 k.collision(x,Y+.231,z,.462,.462,.42,-a);
 k.collision(...P(0,.701,.235),.459,.447,.049,-a);
 k.seat(x,Y+.476,z,a,'1019 报告厅座位')
}

// Local positive v is the visitor side of each table.
function desk(k,x,z,a,count,pitch,r,row,scope){
 const c=Math.cos(a),s=Math.sin(a),w=pitch*count;
 const f=k.axis(x-c*w*.5,z-s*w*.5,x+c*w*.5,z+s*w*.5);
 const X=w/2;
 f.box('auburn',X,Y+top-.018,0,w,.036,.512,wood);
 for(let side of [-1,1])f.box('panel',X,Y+top-.018,.257*side,w,.036,.006,edge);
 f.box('panel',X,Y+.516,-.211,w-.069,.32,.022,0x8e4f3c);
 f.box('seatBase',X,Y+.698,-.224,w-.041,.041,.039,frame);
 f.box('seatBase',X,Y+.693,.172,w-.043,.04,.04,frame);
 for(let n=0;n<=count;n++){
    if(n!==0&&n!==count&&n%2!==0)continue;
    const u=n===0?.031:n===count?w-.031:n*pitch;
    f.box('seatBase',u,Y+.376,-.014,.053,.663,.083,0x3e3d40);
    f.box('seatBase',u,Y+.046,-.013,.063,.045,.439,0x292b2c);
    f.box('seatBase',u,Y+.703,-.017,.063,.043,.461,0x353438);
    for(let d of [-1,1])f.box('seatBase',u,Y+.021,d*.176,.052,.031,.061,frame);
    for(let h of [.403,.594])f.box('rail',u,Y+h,-.245,.018,.018,.009,0x9d9994);
    f.box('seatBase',u,Y+.507,-.229,.052,.37,.019,frame)
 }
 f.solid(X,Y+top*.5,0,w,top,.514);
 const bank={};
 for(let i=0;i<count;i++){
   const u=pitch*(i+.5),out=.569+(r()-.5)*.058;
   const angle=a+(r()-.5)*.126;
   const [px,,pz]=f.at(u,0,out);
   visitorChair(k,px,pz,angle,r);
   const chair=k.out.seating.at(-1);
   chair.posture={floorY:k.elevation+Y,kneeY:k.elevation+Y+.694,deskY:k.elevation+Y+top,deskEdge:(out-.26)/Math.cos(angle-a)};
   Object.assign(chair,{rowBank:bank,rowIndex:i,station:[row,i],scope});
   const item=r(),isBook=row===5&&i===0;
   if(isBook)continue;
   const [sx,,sz]=f.at(u+.04,0,.033);
   if(item<.125)machine(k,sx,Y+top,sz,-a);
   else if(item<.247)pad(k,sx,Y+top,sz,r()>.51?0xac7751:0x3b5364,-a+.128*(r()-.5));
   else {
     chair.desktop={top:top-.476,reach:out-.013};
     if(item<.43){
       const [bx,,bz]=f.at(u-.222,0,-.132);
       bottle(k,bx,Y+top,bz,item<.292)
     }
   }
 }
}

export function forumFurniture(k,P){
 screenCloth(k);
 const r=rand(72146778);
 const first=k.out.seating.length;
 for(let i=0;i<6;i++)desk(k,4.917,22.074-i*1.475,PI,5,.702,r,i);
 for(let d of [-1,1]){
    desk(k,4.917+d*2.865,18.997,-d*PI/2,9,.767,r,d<0?6:7);
 }
 const firstDeskZ=22.074-5*1.475;
 const u=4.917+1.404;
 P.book(u,Y+top,firstDeskZ-.023,-PI+.097,'圆柱绕流','#395969','1019 讲座提纲');
 return k.out.seating.slice(first)
}
