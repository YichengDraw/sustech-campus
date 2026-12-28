import {PI,TAU,rand} from '../../science/kit.js';
import {R,W,D,H,X,Z,Y,room,doors,win,colors as c} from './room.js';

function walls(k){
 const {box,block,collision}=k;
 k.floor('cseCarpet',-R-.006,-.005,R+.046,D+.009,Y,0x78746e,1.023,1.023,.041,.021);
 collision(0,Y-.008,D/2,W+.057,.016,D+.019);
 block('plaster',-R-.163,-.025,-R,D+.008,Y,H+.561,c.wall,true);
 block('plaster',-R,-.042,R+.162,0,Y,H+.031,c.wall);
 // Transverse wall with two clear openings. West end faces the actual window jamb.
 let front=0;
 const wall=(a,b)=>{
   block('plaster',R,a,R+.156,b,Y,H+.562,c.wall,true);
   box('trim',R-.007,Y+.049,(a+b)/2,.014,.098,b-a,c.iron);
   box('trim',R+.163,Y+.053,(a+b)/2,.014,.106,b-a,0xafa698)
 };
 for(const d of doors){
   const l=d.z-d.w*.5,u=d.z+d.w*.5;
   wall(front,l);front=u;
   block('plaster',R,l,R+.156,u,Y+d.h,H+.56,c.wall,true)
 }
 wall(front,D+.009);
 box('trim',-R+.007,Y+.049,D/2,.014,.098,D,c.iron);
 box('trim',0,Y+.049,.007,W,.098,.014,c.iron);
 // Outboard wall closures and the short carpet-to-terrazzo link from the lift.
 block('plaster',R+.15,-.036,R+.21,.196,Y,H+.523,0xeae5da,true);
 block('plaster',R+.162,D-.012,6.74,D+.047,Y,H+.536,c.wall,true);
 block('plaster',6.681,-.013,6.824,D,Y,H+.536,c.wall,true);
 box('trim',6.674,Y+.053,D*.5,.015,.106,D,0xa89d91);
 box('trim',4.914,Y+.053,D-.019,3.528,.105,.014,0xaaa191);
 // Existing two non-transparent bays flank the clear room. Line their inside returns.
 block('plaster',-5.713,D-.028,-R,D+.028,Y,H+.55,c.wall,true);
 block('plaster',-R,D-.012,win.x-win.width/2,D+.045,Y,H,c.wall,true);
 block('plaster',win.x+win.width/2,D-.012,R+.158,D+.045,Y,H,c.wall,true);
 box('trim',win.x,Y+1.027,D-.093,win.width+.197,.039,.201,0xeae8df);
 // Column and right return visible on the CSE interview photographs.
 const pier=.657;
 block('plaster',-R,-.002,-R+pier,1.457,Y,H,0xebe8e1,true);
 box('trim',-R+pier*.5,Y+.049,1.464,pier,.098,.014,c.iron);
 box('trim',-R+pier+.007,Y+.049,.73,.014,.098,1.46,c.iron);
 block('plaster',R-.309,0,R,.531,Y,H,0xefeeeb,true);
 box('trim',R-.149,Y+.051,.537,.302,.102,.012,c.iron);
 // Wall-mounted utility cabinet, hinge tabs and latch.
 const u=-R+pier;
 box('inside',u+.121,Y+1.363,.719,.241,1.036,.653,0xc9c9c2,0,true);
 box('inside',u+.249,Y+1.363,.719,.017,1.012,.631,0xe1e1d9);
 box('trim',u+.263,Y+1.356,.933,.013,.121,.025,0x585858);
 for(const h of [1.017,1.719])box('trim',u+.268,Y+h,.406,.013,.069,.029,c.iron);
 for(const x of [-.817,-.312,.193]){
   box('inside',x,Y+.27,.016,.384,.086,.023,0xd9d8d0);
   for(const dx of [-.119,0,.119]){
      box('inside',x+dx,Y+.27,.031,.101,.073,.011,0xf9f7ee);
      for(const q of [-.011,.011])box('inside',x+dx+q,Y+.282,.038,.004,.009,.004,c.ink)
   }
 }
}

function door(K,k,n,j,actions){
 const d=doors[j],z=d.z,x=R+.079;
 const f=k.axis(x,z+1.4,x,z-1.4);
 const label='443B 会议室'+(j?'后门':'前门'),silver=0xafb3af;
 const paint=j?0xe7e6e2:0xbebd9d;
 const half=d.w/2-.063,closedHeight=d.h-.069;
 for(const side of [-1,1]){
   f.box('inside',1.4+side*(d.w*.5-.028),Y+d.h*.5,0,.056,d.h,.183,paint);
   f.box('trim',1.4+side*(d.w*.5-.054),Y+d.h*.5,0,.006,d.h,.102,0x84887a)
 }
 f.box('inside',1.4,Y+d.h-.029,0,d.w,.059,.18,paint);
 f.box('trim',1.4,Y-.005,0,d.w,.021,.182,0xc4c3be);
 n.place(f,1.4,Y+d.h+.215,1.216,.264,'443B  会议室','COMPUTER SCIENCE AND ENGINEERING',0,.098);
 const pivots=[];
 for(const dir of (j?[1]:[-1,1])){
    const T=K.T;
    const width=j?2*half:half-.0034,center=-dir*width*.5;
    const pivot=new T.Group();pivot.position.fromArray(room.v(x,Y+.011,z-dir*half));
    pivot.rotation.y=f.a;pivot.name=label+(j?'':dir<0?'左扇':'右扇');K.group.add(pivot);
    K.under(pivot,()=>{
       const H=closedHeight;
       if(j)K.box('inside',center,H/2,0,width,H,.053,paint);
       else{
          const u=.151,v=.963,lo=1.011,hi=lo+v;
          for(const [a,b]of [[0,lo],[hi,H]])K.box('inside',center,(a+b)/2,0,width,b-a,.052,paint);
          const edge=(width-u)*.5;
          for(let side of [-1,1]){
             K.box('inside',center+side*(edge+u)*.5,(lo+hi)/2,0,edge,v,.052,paint);
             K.box('trim',center+side*(u+.013)*.5,(lo+hi)/2,0,.019,v+.027,.059,silver)
          }
          for(let y of [lo,hi])K.box('trim',center,y,0,u+.037,.019,.059,silver);
          K.box('window',center,(lo+hi)/2,0,u,v,.009,0x8c9b92)
       }
       for(const s of [-1,1]){
          const t=-dir*(width-.093);
          K.box('trim',t,1.003,s*.032,.059,.229,.012,0x787e79);
          K.beam('cseMetal',[t,1.037,.032*s],[t,1.037,.097*s],.016,c.silver,1,14);
          K.beam('cseMetal',[t,1.037,.097*s],[t+.151*dir,1.037,.097*s],.014,c.silver,1,14);
          K.beam('inside',[t,.953,.037*s],[t,.953,.04*s],.015,0x68665f)
       }
       for(const h of [.173,1.112,2.098])K.beam('cseMetal',[0,h,.026],[0,h+.111,.026],.007,c.silver,1,12);
       K.box('trim',-.201*dir,H-.061,-.057,.208,.064,.056,0x9ea39e);
       K.box('trim',-.221*dir,H-.061,-.087,.132,.05,.008,0xc3c5bc)
    });
    K.out.doors.push({pivot,angle:dir*1.573,size:[width,closedHeight,.091],offset:[center,closedHeight/2,0],label});
    // Two articulating closer arms. The fixed shoe stays on the lintel.
    const frame=new T.Group();frame.position.copy(pivot.position);frame.rotation.y=f.a;K.group.add(frame);
    const top=closedHeight+.029;
    const parts=[new T.Group(),new T.Group()];
    K.under(frame,()=>{
       K.box('trim',-dir*.407,top,-.099,.064,.031,.037,c.iron);
       K.beam('trim',[-dir*.418,top,-.089],[-dir*.418,top-.041,-.101],.006,c.iron,1,10)
    });
    for(const t of parts){
       frame.add(t);
       K.under(t,()=>{
          K.box('trim',.5,0,0,1,.012,.015,silver);
          K.box('trim',0,0,0,.087,.022,.022,c.iron)
       })
    }
    let old=Infinity;
    const update=()=>{
       const a=pivot.rotation.y-f.a;
       if(old===a)return;old=a;
       const ax=-dir*.187*Math.cos(a)-.078*Math.sin(a),az=dir*.187*Math.sin(a)-.078*Math.cos(a);
       const bx=-dir*.418,bz=-.101,dx=bx-ax,dz=bz-az;
       const l=Math.hypot(dx,dz),q=Math.sqrt(Math.max(0,.283**2-.25*l*l))/l;
       const cx=(ax+bx)*.5-dir*dz*q,cz=(az+bz)*.5+dir*dx*q;
       for(const [i,x,z,y,u,v]of [[0,ax,az,top-.062,cx,cz],[1,bx,bz,top-.049,cx,cz]]){
          const t=parts[i];t.position.set(x,y,z);t.rotation.y=-Math.atan2(v-z,u-x);t.scale.x=Math.hypot(u-x,v-z)
       }
    };
    update();actions.push(update);
    pivots.push(pivot)
 }
}

function duct(k,x,z,h=H){
 k.box('inside',x,h-.008,z,.421,.016,.421,0x606365);
 for(let m=0;m<5;m++){
    const w=.2-.036*m;
    for(const side of [-1,1]){
       k.shape('trim','box',[x+side*w,h-.021+m*.002,z],[.019,.013,w*2],0xc6c8c3,0,0,-side*.51);
       k.shape('trim','box',[x,h-.021+m*.002,z+side*w],[w*2+.02,.013,.019],0xdde0db,0,side*.51)
    }
 }
 k.box('inside',x,h-.017,z,.086,.008,.086,0xe7e8e5)
}
function ceiling(k){
 const pale=[0xf6f6f3,0xf5f4f2,0xf7f6f5,0xf3f4f1];
 const dark=0xa4a5a4;
 k.box('hall',0,H+.107,D*.5,W,.161,D,0xb2afa9);
 k.collision(0,H+.069,D*.5,W,.138,D);
 const cols=10,rows=17,w=W/cols,h=D/rows;
 for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
    const x=-R+w*(i+.5),z=h*(j+.5);
    k.box('hall',x,H+.014,z,w-.003,.028,h-.003,pale[(j*13+i*7+i*j)%4])
 }
 for(const s of [-1,1]){
    for(const j of [1,6,10,15]){
       const x=s*w*2,z=(j+.5)*h;
       k.box('trim',x,H-.013,z,2*w-.011,.027,h-.012,0xf7f8f5);
       k.box('inside',x,H-.024,z,2*w-.043,.012,h-.038,0xd5d9d7);
       k.box('glow',x,H-.032,z,2*w-.055,.006,h-.051,0xf8fcff)
    }
    for(const j of [3,8,13])duct(k,s*w*2.5,h*(j+.5));
    for(const j of [1,6,11,15]){
       const x=s*w*(j===6?.78:3.81),z=(j+.394)*h;
       k.beam('trim',[x,H,z],[x,H-.039,z],.024,0xe1ded6,1,12);
       k.beam('trim',[x,H-.039,z],[x,H-.066,z],.006,0xbab6b0,1,8);
       k.beam('trim',[x,H-.066,z],[x,H-.074,z],.017,0xbab6b0,1,12)
    }
 }
 for(const z of [2.357,7.736]){
    k.beam('inside',[0,H-.004,z],[0,H-.039,z],.083,0xece9df,.82,18);
    k.beam('inside',[0,H-.039,z],[0,H-.042,z],.064,0x898c87,1,18);
    k.beam('trim',[0,H-.042,z],[0,H-.055,z],.063,0xf7f6ef,.86,18)
 }
 k.box('hall',4.932,H+.146,D*.5,3.531,.126,D,0xf2f1eb);
 for(let z of [1.89,5.27,8.69]){
    k.beam('trim',[4.934,H+.09,z],[4.934,H+.053,z],.116,0xc9c9c3,1,20);
    k.beam('glow',[4.934,H+.054,z],[4.934,H+.051,z],.087,0xffefd9,1,20)
 }
}
export function shell(K,k,notice,actions){
 walls(k);ceiling(k);
 for(let j=0;j<2;j++)door(K,k,notice,j,actions);
 const corridor=K.axis(10.666,190.364,10.666,186.037);
 notice.place(corridor,2.19,Y+3.521,2.361,.344,'443B  会议室','COMPUTER SCIENCE AND ENGINEERING   /   4F',0,.019);
 const hanging=K.axis(14.498,179.714,11.025,179.714);
 notice.place(hanging,1.74,Y+2.973,2.116,.339,'443B  会议室   →','MEETING ROOM    /    4F',0,.026);
 for(const d of [-.807,.807])hanging.box('trim',1.74+d,Y+3.346,.017,.014,.432,.014,c.iron)
}

