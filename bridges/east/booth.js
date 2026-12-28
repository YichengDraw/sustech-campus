// 三号桥北端。2022-04 全景 294 CF3 和 295 CF0 显示同一座岗亭的
// 绿百叶、玻璃转角、双推拉窗、侧门、三道檐和银顶。尺寸、室内陈设、
// 绿白横牌的小字均按视觉比例估计。亭身沿创新路人行道的外沿略微转向。
import {D,T,H,PI,TAU,point,relative,standard,addBox,lightDot,smooth} from '../../src/base.js';
import {Batch,paintTexture,CN} from '../../src/geom.js';

const paint=0x195f54,ridge=0x287969,dark=0x103c37,edge=0x277064;
const W=.747,G=.68,C=.174;
const opening=.962,lintel=1.791,ceiling=2.146;
const turn=16.74*PI/180;

function board(){
 const k='三号桥 · 岗亭绿白横牌';
 if(!D.mats[k]){
  const map=paintTexture(k,512,146,(q,w,h)=>{
   q.fillStyle='#148e7e';q.fillRect(0,0,w,h);
   q.fillStyle='#e6e9e1';q.fillRect(0,73,w,73);
   q.textAlign='center';q.textBaseline='middle';
   q.fillStyle='#e6f3ed';q.font='600 30px '+CN;q.fillText('南方科技大学',.51*w,38);
   q.fillStyle='#35574e';q.font='500 31px '+CN;q.fillText('值 班 岗 亭',w*.5,109);
   q.fillStyle='#c3df89';q.fillRect(132,21,4,30);q.fillRect(141,13,4,43)
  });
  standard(k,0xffffff,.44,.103,{map})
 }
 return D.mats[k]
}
function brushed(){
 const name='三号桥 · 哑银箱顶';
 if(D.mats[name])return D.mats[name];
 const tex=paintTexture(name,256,256,(g,w,h)=>{
   let seed=1645;
   for(let j=0;j<w;j++){
    seed=(seed*1664525+1013904223)>>>0;
    let r=149+(seed>>>27);
    g.fillStyle='rgb('+r+','+(r+1)+','+(r-3)+')';g.fillRect(j,0,1,h)
   }
   const grad=g.createLinearGradient(0,0,0,h);
   grad.addColorStop(0,'#ffffff1c');grad.addColorStop(.28,'#80898215');grad.addColorStop(.8,'#ffffff08');grad.addColorStop(1,'#3b463e24');
   g.fillStyle=grad;g.fillRect(0,0,w,h);
 });
 return standard(name,0xffffff,.477,.495,{map:tex,envMapIntensity:.727})
}

export function booth(f){
 const {rail,near,detail,steel,alloy}=f,s=f.L+.25,v=7.64;
 const a=f.a-turn,[X,Z]=f.xy(s,v),Y=H(X,Z)+.128;
 const pt=(u,h,d,b=a)=>{const [x,z]=point(X,Z,b,u,d);return [x,Y+h,z]};
 const local=p=>relative(X,Z,a,p.feet.x,p.feet.z);
 const glass=standard('三号桥 · 茶灰窗玻璃',0x445c58,.14,.115,{transparent:true,opacity:.463,depthWrite:false,envMapIntensity:1.18});
 const room=new T.Group();near.group.add(room);
 room.name='三号桥 · 岗亭门窗';room.position.set(X,Y,Z);room.rotation.y=a;
 const mount=(name,position,angle=0)=>{
   const o=new T.Group();room.add(o);o.position.set(...position);o.rotation.y=angle;
   return new Batch(name,o)
 };
 function box(batch,m,u,h,d,w,thick,depth,tint,angle=a,shadow=true){
   batch.box(m,...pt(u,h,d),w,thick,depth,angle,tint,false,shadow)
 }
 // Eight flat folds, closed at the top and bottom. The narrower plinth
 // reaches the lower edge of the 7.5% bank. A level floor rests above it.
 function oct(m,y0,y1,w,d,c,color,delta=0,bat=rail){
   const A=f.face(m,bat);
   const loop=(b,h)=>[[-w+c,-d],[w-c,-d],[w,-d+c],[w,d-c],[w-c,d],[-w+c,d],[-w,d-c],[-w,-d+c]].map(([u,z])=>pt(u+Math.sign(u)*b,h,z+Math.sign(z)*b));
   const P=loop(0,y0),Q=loop(delta,y1),origin=pt(0,y0,0),top=pt(0,y1,0);
   for(let i=0;i<8;i++){
    let j=(i+1)%8;
    A.quad(P[i],Q[i],Q[j],P[j],color);
    A.tri(top,Q[j],Q[i],color);A.tri(origin,P[i],P[j],color)
   }
 }
 oct('white',-.255,-.067,W-.017,G-.021,C,0x797970);
 oct(alloy,-.066,-.013,W+.026,G+.029,C,0x1b4f49);
 oct('white',-.012,.001,W,G,C,0x676d60);
 addBox(...pt(0,-.129,0),2*W-.038,.259,2*G-.037,a,{group:'booth'});
 rail.contact(X,Y-.112,Z,W*2.85,G*2.76,a);
 // A real lip, drip line and two shadow joints separate the three cornices.
 oct(alloy,ceiling,2.213,W+.022,G+.021,C,dark,.044);
 oct(alloy,2.211,2.279,W+.103,G+.102,C+.018,paint);
 oct(alloy,2.278,2.313,W+.065,G+.064,C,dark);
 oct(alloy,2.312,2.379,W+.101,G+.098,C+.018,ridge);
 oct(alloy,2.378,2.417,W+.067,G+.068,C,dark);
 oct(alloy,2.416,2.474,W+.11,G+.106,C+.024,edge);
 oct(steel,2.471,2.494,W+.104,G+.1,C+.025,0xc2c7bd);
 oct(brushed(),2.488,3.087,W+.044,G+.051,.068,0xffffff,-.024);
 oct(steel,3.083,3.112,W+.027,G+.033,.071,0xbdc2c0,-.019);
 addBox(...pt(0,2.616,0),W*2,.948,G*2,a);
 for(let i of [-1,1]){
  for(let j of [-1,1]){
    // Canted, single-piece smoke-glass corner lights with slim gaskets.
    let b=a+i*j*PI*.25,u=i*(W-C*.5),d=j*(G-C*.5);
    box(rail,glass,u,1.079,d,C*Math.SQRT2,2.086,.024,0xbad0cb,b,false);
    for(let h of [.039,.963,2.112])box(near,steel,u,h,d,.252,.041,.044,0xa1a9a5,b,false);
    addBox(...pt(u,1.07,d),.238,2.14,.044,b)
  }
 }
 // The larger two windows and the smaller bridge-end window use the same
 // rebated frame. One sash slides on the inside track, behind the fixed pane.
 for(let side=0;side<4;side++){
   const ang=a+side*PI/2,sideWall=side%2,w=(sideWall?G:W)-C,d=sideWall?W:G;
   const A=(x,h,z=0)=>pt(x,h,-d+z,ang);
   const panel=(b,m,x,h,z,dx,dy,dz,c=0xffffff,shadow=true)=>b.box(m,...A(x,h,z),dx,dy,dz,ang,c,false,shadow);
   for(let t of [-1,1]){
     panel(rail,alloy,t*(w-.021),ceiling*.5,0,.064,ceiling,.081,paint);
     panel(near,alloy,t*(w-.002),ceiling*.5,-.041,.012,ceiling-.016,.012,ridge,false);
     addBox(...A(t*(w-.023),1.075),.064,2.155,.082,ang)
   }
   if(side===3)continue;
   let span=2*w-.104;
   panel(rail,alloy,0,opening*.5,0,span,opening,.056,dark);
   panel(rail,alloy,0,(ceiling+lintel)*.5,0,span,ceiling-lintel,.065,paint);
   panel(near,'white',0,.487,.033,span,.882,.016,0xa6b7a7,false);
   for(let i=0;i<11;i++){
     let h=.067+i*.0806;
     near.box(alloy,...A(0,h,-.03),span-.009,.077,.028,[.204,ang,0],i%3===0?edge:paint,false,true);
     panel(detail,alloy,0,h+.032,-.046,span-.012,.009,.011,ridge,false)
   }
   for(let h of [.029,.938,.973,1.788,2.108])panel(rail,alloy,0,h,0,span,.038,.097,edge);
   for(let z of [-.024,.012])for(let h of [1.002,1.767])panel(detail,steel,0,h,z,span-.04,.008,.012,0xbac2bf,false);
   const label=board();
   rail.label(label,...A(0,1.956,-.038),span-.067,.255,ang+PI);
   panel(near,alloy,0,1.824,-.047,span-.049,.015,.026,0x99b3a9,false);
   addBox(...A(0,.485),span,.964,.071,ang);
   addBox(...A(0,1.963),span,.332,.068,ang);
   const mid=(1.002+1.768)*.5,height=.761,width=span*.5;
   const pane=(batch,u,z)=>{
     const R=(m,x,y,w,h,th,c=0xffffff)=>batch.box(m,u+x,y,z,w,h,th,0,c,false,false);
     R(glass,0,mid,width-.045,height-.045,.011);
     for(let k of [-1,1]){
       R(alloy,k*(width*.5-.013),mid,.028,height,.026,edge);
       R(alloy,0,mid+k*(height*.5-.014),width,.028,.026,edge)
     }
   };
   let fixed=mount('值班岗亭 · 外轨',[0,0,0],side*PI*.5);
   pane(fixed,-width*.5,-d-.011);
   if(side!==0)pane(fixed,width*.5,-d+.021);
   fixed.flush();
   if(side!==0)continue;
   const sash=mount('值班岗亭 · 推拉窗',[0,0,0]);
   pane(sash,width*.5,-d+.022);
   sash.box(steel,width-.056,1.331,-d+.023,.022,.149,.064,0,0xc2c7c2,false,false);
   sash.flush();
   let open=true,fraction=1;
   for(let i of [-1,1])panel(detail,'brass',i*(width-.046),1.011,-.008,.019,.034,.013);
   const advance=dt=>{
     const to=Number(open);
     if(fraction===to)return;
     fraction+=Math.sign(to-fraction)*Math.min(Math.abs(to-fraction),dt*2.6);
     sash.group.position.x=-smooth(0,1,fraction)*(width-.033)
   };
   sash.group.position.x=-(width-.033);
   D.updates.push(advance);
   D.sensors.push({
     pos:A(.248,1.348,-.024),reach:1.93,
     label:()=>open?'关上岗亭推拉窗':'打开岗亭推拉窗',
     when:p=>{
       const [u,v]=local(p);
       return Math.abs(u)<1.192&&v<.32&&p.pitch>-.647
     },
     action:()=>{open=!open;return open?'推拉窗已打开':'推拉窗已关上'}
   });
 }
 // Side entrance. At rest the open leaf folds back toward the bridge, so
 // the adjoining pedestrian path stays free of the door and the handle.
 const width=.88,height=2.077,hinge=mount('值班岗亭 · 侧门',[W,.019,-width*.5],-PI*.5);
 const E=(m,x,h,z,w,t,d,c=0xffffff)=>hinge.box(m,x,h,z,w,t,d,0,c,false,m!==glass);
 for(let y of [.524,1.531])E(glass,width*.5,y,0,width-.084,.968,.022);
 for(let x of [.024,width-.024])E(alloy,x,height*.5,0,.049,height,.063,paint);
 for(let h of [.038,1.022,2.04])E(alloy,width*.5,h,0,width-.075,.059,.059,edge);
 for(let z of [-.081,.081]){
  hinge.disk(steel,width-.092,1.036,z,.017,.347,0,0xc1c7c1,8);
  for(let h of [.936,1.148])E(steel,width-.092,h,z*.5,.027,.022,.083,0xb5bdb8)
 }
 hinge.flush();
 const door={pivot:hinge.group,angle:2.552,size:[width,height,.071],offset:[width*.5,height*.5,0],label:'岗亭侧门'};
 D.doors.push(door);
 box(near,steel,W,.013,0,.083,.025,.898,0x828986);
 box(near,alloy,W,2.12,0,.079,.052,.932,paint);
 // A shallow concrete tread meets the pavement at its uphill edge.
 const tread=(u,h,v)=>{let [x,,z]=pt(u,h,v);return [x,H(x,z)+h,z]};
 const stone=f.face('white',near);
 for(let t of [-1,1]){
  const m=t*.241,Q=(u,h,v)=>tread(u,h,m+v);
  stone.quad(Q(.765,.043,-.237),Q(.765,.043,.237),Q(1.197,.043,.237),Q(1.197,.043,-.237),t<0?0xa9a797:0xb2b0a5);
  stone.quad(Q(1.197,.043,-.237),Q(1.197,.043,.237),Q(1.197,-.008,.237),Q(1.197,-.008,-.237),0x7e8277);
  for(let i of [-1,1])near.beam('white',Q(.765,.014,i*.234),Q(1.195,.014,i*.234),.053,.009,0x919285,false)
 }
 for(let h of [.37,1.693])detail.disk(steel,...pt(W+.031,h,-.447),.017,.111,0,0xbbc0b9,7);
 // Desk, slot for documents, writing pad and a pencil. Keep the approach to
 // the chair at full capsule width. The seat looks over the bridge entrance.
 box(near,'timber',0,.841,-.49,1.107,.058,.297,0xdcc9a8);
 box(detail,steel,0,.822,-.339,1.105,.035,.012,0xb2b8b1);
 addBox(...pt(0,.84,-.511),1.109,.071,.267,a);
 for(let i of [-1,1])box(near,alloy,i*.452,.422,-.54,.036,.807,.086,0x697575);
 box(detail,'white',.116,.879,-.48,.289,.015,.212,0x425561,a-.045,false);
 box(detail,'white',.116,.889,-.48,.266,.006,.197,0xe4dfd3,a-.045,false);
 for(let i=0;i<5;i++)box(detail,'white',.09,.894,-.526+i*.02,.169,.002,.003,0x939788,a-.045,false);
 detail.rod('tint',pt(.144,.897,-.411),pt(.289,.897,-.44),.0042,0x2b3847,5,1,false);
 detail.disk('white',...pt(-.292,.932,-.473),.043,.131,0,0xebe5d0,10);
 detail.disk('tint',...pt(-.292,.998,-.473),.036,.002,0,0x554434,10,false);
 let rim;
 for(let j=0;j<=6;j++){
   const t=j*PI/6,next=pt(-.256+.047*Math.sin(t),.931+.047*Math.cos(t),-.476);
   if(rim)detail.rod('white',rim,next,.006,0xe4dec9,6,1,false);
   rim=next
 }
 detail.contact(...pt(-.292,.852,-.473),.149,.144);
 const su=-.321,sv=.177;
 const padding=f.face('tint',near);
 function cushion(back){
   const n=20,lift=back?.227:.207;
   const rounded=x=>Math.sign(x)*Math.pow(Math.abs(x),.396);
   function pad(i,scale,h){
    const t=i*TAU/n,x=rounded(Math.cos(t))*scale,v=rounded(Math.sin(t))*scale;
    return back?pt(su+x*.216,.731+v*lift,sv+.193+.022*v-h-.028*x*x):pt(su+x*.216,.448+h-.006*(1-x*x),sv+v*lift)
   }
   const layers=[[.78,.042,0x424f57],[.955,.031,0x38474f],[1,.012,0x5c6364],[1,.003,0x293940],[.981,-.026,0x17262c],[.832,-.037,0x192629]];
   for(let i=0;i<n;i++){
    const j=(i+1)%n;
    padding.tri(pad(0,0,.048),pad(j,.78,.042),pad(i,.78,.042),0x394951);
    padding.tri(pad(0,0,-.037),pad(i,.832,-.037),pad(j,.832,-.037),0x273134);
    for(let t=1;t<layers.length;t++){
     const [b,h,c]=layers[t-1],[B,H]=layers[t];
     padding.quad(pad(i,b,h),pad(j,b,h),pad(j,B,H),pad(i,B,H),c)
    }
   }
 }
 cushion(false);cushion(true);
 // The hanging cloth turns over the backrest. Each pair of pleats
 // shares one continuous edge, including across the reflective stripe.
 const hem=[[.566,.082],[.68,.103],[.725,.109],[.887,.127],[.943,.141],[.963,.166],[.969,.204],[.964,.242],[.939,.263],[.8,.271],[.681,.286]];
 const fold=(i,j)=>{
   const [h,d]=hem[j],x=i/12,t=h-.569;
   const sag=.011*Math.cos(PI*x*1.7)+.007*Math.sin(PI*x*3);
   const ripple=.009*Math.sin(18*x+2*t)+.006*Math.cos(27*x-t);
   return pt(su-.082+x*.245+.022*(t-.37),h+sag*(1.027-2.36*t),sv+d+ripple-.021*x*x)
 };
 for(let i=0;i<12;i++)for(let j=0;j+1<hem.length;j++){
   const P=fold(i,j),Q=fold(i,j+1),R=fold(i+1,j+1),S=fold(i+1,j);
   const color=j===1?0xd1c4a5:0xb13b31;
   padding.quad(P,Q,R,S,color);
   padding.quad(S,R,Q,P,color)
 }
 for(let side of [-1,1]){
   const x=su+.176*side;
   near.beam(steel,pt(x,.41,sv-.153),pt(x,.414,sv+.18),.021,.018,0x888e90,false);
   near.rod(steel,pt(x,.366,sv+.155),pt(x,.723,sv+.193),.014,0x8f9391,7,1,false)
 }
 near.contact(...pt(su,-.014,sv),.689,.631,a);
 for(let i of [-1,1])for(let j of [-1,1])near.disk(steel,...pt(su+i*.173,.216,sv+j*.156),.014,.423,0,0x929b9a,7);
 const [x,y,z]=pt(su,.503,sv);
 D.seats.push({x,y,z,a:-a,label:'坐到岗亭里',when:p=>{
   const [u,v]=local(p);
   return Math.abs(u)<.583&&Math.abs(v)<.474
 }});
 box(near,'white',0,2.126,0,.782,.034,.18,0xd8d7c9,a,false);
 box(near,'lamp',0,2.099,0,.707,.025,.133,0xfff4d8,a,false);
 lightDot(...pt(0,2.024,0),3.46,2.76,0xffe3b6);
 f.spot('三号桥 · 值班岗亭',s+.085*Math.cos(turn)+2.384*Math.sin(turn),v+.085*Math.sin(turn)-2.384*Math.cos(turn),s,v,1.2,'靠近正面可推开窗。从靠路一侧进入，朝椅子按 E 可以坐下。')
}
