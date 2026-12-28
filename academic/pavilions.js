import {PI} from '../science/kit.js';
import {G,F,human,west,east,center,oriented} from './frame.js';
import {mid,group,white,pearl,dark,anod,concrete,cedar,clay,glassBay,shutters,plane,wall,deck,rects,railing,stoneStairs,cutwall,closedDoor,lampArray,textureSheet} from './fabric.js';
import {portal} from './corridors.js';
import {rect,roof,rafter} from './roofs.js';

const dims={A:{b:0,e:38.4,street:-20.91,rear:-11.99,windows:[.12,6,14.1,22.2,30.3,38.3],pass:11.617},
 B:{b:8.1,e:40.5,street:-20.263,rear:-13.72,windows:[8.215,16.2,24.3,32.4,40.38],pass:28.37},
 C:{b:0,e:38.4,street:-20.91,rear:-11.99,windows:[.12,8.1,16.2,24.3,32.4,38.3],pass:26.756}};
function H(t,x,z){return F(t,1)+5.646-(z+22.251)*.1912}
const roofZ=-22.25,roofR=-10.958;
function hall(k,art,doors,far){
 const {t}=k,c=t===center,w=t===west;
 const {b,e,street,rear,windows:cuts,pass}=dims[t.key],y=F(t,1),u=X=>H(t,X,street);
 const pos=z=>H(t,0,z),height=(x,z)=>pos(z);
 const a=c?6.465:w?-.635:-.358,B=c?42.52:w?38.8:39.07;
 const north=c?-21.892:roofZ;
 roof(k,rect(a,north,B,roofR),height,{lod:far,trim:c?[1,3]:w?[1]:[3]});
 if(far){
   k.block('pier',b,street,e,rear,y-.328,y+3.494,white);
   k.block('seal',b,street-.131,e,street-.017,y+.17,y+2.836,0x384a51);
   k.block('wood',cuts[1],street-.276,cuts[2],street-.136,y+.177,y+2.861,cedar);
   return
 }
 const front=k.axis(e,street,b,street),back=k.axis(b,rear,e,rear),width=e-b;
 const glass=(f,l,r,open=true,pitch=1.49,offset=0,trans=2.591)=>{
   glassBay(k,f,l,r,y,3.335,{pitch,glazing:open?'window':'glass',offset,transom:trans,tint:0x69818c,bar:0x495359})
 };
 // Independent low teaching wings with a dark plinth, terracotta screens and projecting awnings.
 k.block('flag',b-.115,street-.061,e+.115,rear+.122,y-(w?2.5:c?.775:.48),y-.07,0xb2b5b2,true);
 deck(k,[b,street,e,rear],y,[],'marble',0xf1ede6);
 for(let x of [b,e]){
   k.box('plaster',x,y+1.728,mid(street,rear),.222,3.454,rear-street,white,0,true);
   for(let s of [-1,1]){
     const X=x+.111*s;
     k.face('pier',[X,y+3.4,street],[X,y+3.4,rear],[X,pos(rear)-.269,rear],[X,pos(street)-.257,street],white,k.uv((rear-street)/3.36,.784))
   }
   k.box('steel',x,y+2.34,street+.417,.127,4.643,.155,dark);
   k.box('plaster',x,y+2.274,street-.185,.255,4.549,.372,white)
 }
 k.box('plaster',mid(b,e),mid(y+3.25,pos(street)-.26),street,width,pos(street)-.26-y-3.25,.197,white);
 k.box('plaster',mid(b,e),mid(y+3.238,pos(rear)-.252),rear,width,pos(rear)-.252-y-3.238,.179,white);
 for(let j=0;j<cuts.length-1;j++){
   const l=cuts[j],r=cuts[j+1],screened=c?j===2:w?(j===0||j===2):(j===1||j===3);
   const f=k.axis(r,street,l,street);
   glass(f,0,r-l,c?j!==3:w?j<3:j>=2,1.357,.008,2.036);
   f.box('wood',(r-l)*.5,y+3.28,.243,r-l+.117,.163,.61,0x996443);
   f.box('trim',(r-l)*.5,y+.137,.155,r-l+.057,.144,.432,0x70513e);
   if(screened)shutters(k,f,.061,r-l-.061,y+.196,3.11,.261,.187,0xb3784b,.081,.192);
   if(!c&&j!==0&&!screened){
     shutters(k,f,r-l-1.346,r-l-.062,y+.214,3.045,.279,.175,0xb37749,.073,.208)
   }
   f.box('plaster',.02,mid(y,pos(street)-.27),.055,.142,pos(street)-.27-y,.246,pearl);
   f.box('wood',.122,y+1.684,.224,.08,3.208,.566,clay)
 }
 if(c){
   // The school name is on a white projecting spandrel, at the east end of the street elevation.
   const f=k.axis(e,street-.312,e-8.175,street-.312);
   f.box('plaster',4.03,y+4.151,.024,8.047,1.672,.213,0xf3efe3);
   for(let i of [.043,7.997])f.box('plaster',i,y+4.115,.106,.213,1.892,.344,white);
   art.text(f,4.082,y+4.098,.141,5.941,.73,'人文社会科学学院',0x343532,{n:912,m:108});
   const hall=k.axis(8.1,rear,24.3,rear);
   portal(k,hall,2.236,2.117,y,3.306,'人文社科 B101 报告厅',doors,false,-1);
   const lobby=k.axis(24.3,rear,32.4,rear);
   portal(k,lobby,4.096,2.951,y,3.306,'B 栋北门厅',doors,false,1);
   const iso=k.axis(24.3,rear,24.3,street);
   portal(k,iso,(rear-street)*.5,2.094,y,3.232,'B101 报告厅后门',doors,true,1);
   k.box('plaster',32.421,y+1.927,mid(street,rear),.16,3.856,rear-street,white,0,true);
   k.box('plaster',36.45,y+1.768,rear,8.1,3.535,.143,white,0,true);
   closedDoor(k,k.axis(32.4,rear,40.5,rear),1.381,y,1.145,0x825539);
   k.box('plaster',mid(b,e),y+3.458,mid(street,rear),width,.238,rear-street,white);
   lampArray(k,[24.7,street+.25,32.1,rear-.376],y+3.337,3,3,false);
   const panel=k.axis(32.274,street,32.274,rear);
   panel.box('panel',3.251,y+1.636,.061,5.542,3.267,.121,0xb38c63);
   art.text(panel,3.192,y+1.828,.133,4.272,.591,'人文社会科学学院',0x413228,{n:912,m:108});
   art.text(panel,3.184,y+1.352,.133,4.392,.227,'SCHOOL OF HUMANITIES AND SOCIAL SCIENCES',0x41352d,{n:860,m:49,depth:.024});
   art.plate(hall,3.691,y+1.531,.156,.735,.311,'B101','报告厅',true);
   art.plate(iso,1.698,y+1.531,.161,.735,.311,'B101','报告厅',true);
   art.plate(lobby,6.558,y+1.569,.148,.931,.277,'人文社科 B 栋','LOBBY',true);
   const frame=k.axis(32.326,rear+.106,32.326,-.097);
   for(let X of [24.3,32.4])for(let z of [rear+.239,-.467]){
     k.box('plaster',X,y+1.694,z,.389,3.371,.397,white,0,true)
   }
   roof(k,rect(24.04,rear+.067,32.616,-.062),y+3.611,{tile:'eve',color:0xd5d5d0,edge:0x949899,th:.288,soffit:0xf1eee5});
   for(let X of [25.263,31.45])k.box('strip',X,y+3.307,mid(rear,0),.068,.032,-rear-.587,0xffe9c4);
   for(let z=rear+.928;z<-.4;z+=2.481){
     for(let x of [25.756,30.984])k.box('glow',x,y+3.307,z,.139,.033,.139,0xffeac5)
   }
 }else{
   const shift=pass-b,roomL=w?0:16.251,roomR=w?22.154:38.4;
   const id=k.axis(roomL,rear,roomR,rear);
   portal(k,id,pass-roomL,2.372,y,3.229,t.label+(w?'庭院研讨室':'研讨室与陶说展厅'),doors);
   if(w)glass(back,roomR-b,width,false);
   else glass(back,0,roomL-b,false);
   const boundary=w?roomR:roomL;
   k.box('plaster',boundary,y+1.628,mid(street,rear),.19,3.247,rear-street,white,0,true);
   k.box('plaster',mid(b,e),y+3.443,mid(street,rear),width,.267,rear-street,white);
   lampArray(k,[roomL+.6,street+.5,roomR-.6,rear-.51],y+3.308,6,3,false);
   art.plate(id,pass-roomL+1.852,y+1.57,.116,.874,.282,w?'研讨室':'C110  陶说',w?'SEMINAR':'CERAMICS',true);
   for(let x of [pass-2.85,pass+2.85]){
     k.box('plaster',x,y+1.711,rear+.218,.315,3.417,.356,white,0,true);
     k.box('plaster',x,y+1.711,-.196,.315,3.417,.364,white,0,true)
   }
   roof(k,rect(pass-3.031,rear+.151,pass+3.031,-.626),y+3.74,{tile:'eve',color:0xc4c3bc,edge:0x939390,th:.304,soffit:0xe6e7df});
   for(let X of [pass-2.42,pass+2.42])k.box('strip',X,y+3.418,-6.3,.056,.037,9.736,0xfff4de);
   for(let q of [w?.094:38.21,w?38.16:.237]){
     const h=pos(street)-.376-y;
     k.box('pier',q,y+h*.5,street-.31,.214,h,.625,pearl)
   }
 }
}
const join={
 A:{L:[-19.048,-22.181],R:[-14.765,-6.832],x:6.465,dx:38.8},
 C:{L:[61.471,-22.181],R:[56.019,-6.832],x:42.52,dx:-.358}
};
function connector(K,t,far){
 const cfg=join[t.key];
 function quad(A,B,C,D,openTruss=false){
   const h0=A[1],h1=B[1],h2=C[1],h3=D[1];
   const lerp=(p,q,f)=>p.map((v,j)=>v+(q[j]-v)*f);
   function span(l,r,m,n,smooth=false){
     const a=lerp(lerp(A,B,l),lerp(D,C,l),m),b=lerp(lerp(A,B,r),lerp(D,C,r),m),
      c=lerp(lerp(A,B,r),lerp(D,C,r),n),d=lerp(lerp(A,B,l),lerp(D,C,l),n);
     const points=[a,b,c,d];
     const slope=(x,z)=>points.reduce((prev,p)=>((p[0]-x)**2+(p[2]-z)**2)<((prev[0]-x)**2+(prev[2]-z)**2)?p:prev)[1];
     roof(K,points.map(p=>[p[0],p[2]]),slope,{tile:'eve',color:0xc5c5c0,scale:5.4,th:.362,edge:dark,lod:far,seam:false})
   }
   if(far){span(0,1,0,1);return}
   span(0,1,0,.242);span(0,1,.666,1);span(0,.02,.242,.666);span(.975,1,.242,.666);
   const length=Math.hypot(A[0]-B[0],A[2]-B[2]);
   const N=Math.max(1,Math.round(length/3.377));
   for(let j=0;j<=N*12;j++){
     const r=.013+.974*j/(N*12),p=lerp(A,B,r),q=lerp(D,C,r);
     const start=lerp(p,q,.222),end=lerp(p,q,.69),full=j%12===0;
     const grad=(x,z)=>(x-start[0])*(end[0]-start[0])+(z-start[2])*(end[2]-start[2]);
     const den=grad(end[0],end[2]);
     const H=(x,z)=>start[1]-.145+(end[1]-start[1])*grad(x,z)/den;
     rafter(K,start[0],start[2],end[0],end[2],H,full?.259:.087,full?.492:.162,full?0xe4e4df:0x995531,full?'matt':'wood')
   }
 }
 const {L,R,x,dx}=cfg;
 const a=[L[0],H(t,dx,roofZ),L[1]],b=[x,H(center,x,-21.892),-21.892],
 c=[x,H(center,x,roofR),roofR],d=[R[0],H(t,dx,roofR),R[1]];
 quad(a,b,c,d);quad(t.v(dx,H(t,dx,roofZ),roofZ),a,d,t.v(dx,H(t,dx,roofR),roofR));
 if(far)return;
 const V=t===west?1:-1;
 const A=t.p(dx,-11.86),B=t.p(dx,-20.624),D=t.p(dx+V*2.72,-20.624);
 const wall0=K.axis(D[0],D[1],L[0],L[1]);
 const h=F(t,1),top=a[1]-.33;
 wall0.box('plaster',wall0.L*.5,mid(h,top),0,wall0.L,top-h,.263,white,true);
 const arm=t.p(dx+V*1.143,-9.512);
 wall(K,A,arm,h,3.491,.246,white);
 K.box("plaster",x,G+3.263,mid(-21.834,roofR),.233,.354,roofR+21.834,white);
 for(let j of [0,1]){
   const u=x+V*(j?1.165:-7.031),blend=(u-x)/(L[0]-x),head=b[1]+blend*(a[1]-b[1])-.297;
   const floor=j?G:h<G&&u>47?h:G;
   K.box('plaster',u,mid(floor,head),-20.247,.392,head-floor,.382,white,0,true)
 }
}
export function pavilions(K,art,doors,far=false){
 for(let t of human){
   const k=oriented(K,t);
   if(far)hall(k,art,doors,true);
   else hall(k,art,doors,false);
   if(t!==center)connector(K,t,far)
 }
}
