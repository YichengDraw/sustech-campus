// The NW plant is legible as 6 fans beside 3 + 1 in the north survey.
// Lower equipment positions follow the repeated clusters in the aerials.
// Individual blades, pipes, brackets and louvers represent visible forms only.
import {PI,rand} from '../science/kit.js';

const shell=0xd8dcdd,cap=0xf0efeb,bottom=0x737d7c,pale=0xb4b9b9,green=0x8ba28b;
function screens(k){
 if(k.mat.coolingBank)return;
 const m=k.mat.coolingBank=k.mat.soffit.clone();
 m.name='屋面 · 散热格栅';m.metalness=.255;m.roughness=.542;
 m.userData.cast=false;
 m.onBeforeCompile=function(s){
   s.vertexShader='varying vec2 finMeters;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfinMeters=uv;');
   s.fragmentShader='varying vec2 finMeters;\n'+s.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     vec2 uv=finMeters*vec2(16.3,12.5);
     vec2 f=max(vec2(.0001),fwidth(uv));
     vec2 q=abs(fract(uv+.5)-.5);
     vec2 r=clamp((.103-q)/f+.5,0.,1.)-clamp((-.103-q)/f+.5,0.,1.);
     r=mix(r,vec2(.206),smoothstep(.62,1.31,f));
     diffuseColor.rgb*=.733+.366*r.x+1.155*r.y;
   `);
 };
 m.customProgramCacheKey=()=> 'thermal screen fins'
}

export function rooftopMachinery(k,N,Y,bays,cube){
 const {axis,face,under,far,shape,beam}=k;
 const random=rand(N?51:182);
 screens(k);
 function faceFin(f,x,y,d,w,h,t=0x4c5859){
   const p=z=>f.at(x+z,y,d);
   const sign=Math.sign(d)||1,dx=w*.5*sign;
   const a=p(-dx),b=p(dx);
   face('coolingBank',a,b,[b[0],y+h,b[2]],[a[0],y+h,a[2]],t,k.uv(w,h));
 }
 function carrier(f,x,y,d,w,h,g,t=cap,id='matt'){
   cube(id,f.at(x,y,d),w,h,g,t,f.a)
 }
 function plenum(f,x,y,d,w,h,g,shade=0xa8aeac){
   carrier(f,x,y+.037,d,w+.311,.078,g+.348,0x9aa09d);
   carrier(f,x,y+h*.5,d,w,h,g,shade);
   carrier(f,x,y+h,d,w+.173,.091,g+.249,cap);
   carrier(f,x,y+h-.135,d,w+.033,.089,g+.041,0x858a87,'trim');
   f.solid(x,y+h*.5,d,w,h,g)
 }
 function trunk(f,x,y,d,l,h,w,col=shell){
   carrier(f,x,y,d,l,h,w,col);
   const n=Math.max(1,Math.floor(l/1.738));
   for(let j=1;j<n;j++)carrier(f,x-l*.5+j*l/n,y,d,.052,h+.061,w+.054,0xb6bbb8,'trim')
 }
 function cooling(x,z,endX,endZ,count){
   const f=axis(x,z,endX,endZ),q=f.L/count,w=4.761;
   const ht=Y(x,z);
   const p=(s,h,d)=>f.at(s,ht+h,d);
   const layer=(s,h,d,l,b,m,t=cap,id='matt')=>carrier(f,s,ht+h,d,l,b,m,t,id);
   layer(f.L/2,.127,0,f.L+.797,.25,w+.783,0x949c9c);
   for(let d of [-1.957,1.957])layer(f.L/2,.528,d,f.L+.41,.54,.188,pale,'trim');
   layer(f.L*.5,1.984,0,f.L,2.553,w,0xbfc3bf);
   layer(f.L*.5,3.291,0,f.L+.2,.185,w+.225,shell);
   const centre=f.L*.5;
   f.solid(centre,ht+2.035,0,f.L,4.075,w);
   for(let side of [-1,1]){
     const d=side*w*.5;
     faceFin(f,centre,ht+.943,d+side*.014,f.L-.191,2.113,0x353f44);
     for(let h of [.906,1.971,3.096])layer(centre,h,d+.076*side,f.L,.087,.117,shell);
     const P=p(side<0?0:f.L,.942,-d),Q=p(side<0?0:f.L,.942,d);
     const t=axis(P[0],P[2],Q[0],Q[2]);
     faceFin(t,w*.5,ht+.936,-.018,w-.183,2.141,0x3d4444);
     carrier(t,w*.5,ht+1.976,-.072,w,.084,.129,shell);
     for(let g of [.089,w*.255,w*.5,w*.745,w-.089])carrier(t,g,ht+1.947,-.071,.092,2.48,.137);
     for(let j=0;j<=count*2;j++){
       const u=.046+j*(f.L-.092)/(count*2);
       layer(u,1.987,d+side*.069,.088,2.539,.129,shell);
       if(!(j%2))layer(u,.47,side*2.047,.282,.68,.269,pale)
     }
   }
   under(far,()=>{
     f.box('matt',centre,ht+1.861,0,f.L,3.308,w,0x9da5a6);
     f.box('matt',centre,ht+3.504,0,f.L+.09,.126,w+.092,shell)
   });
   for(let j=0;j<count;j++){
     const u=(j+.5)*q,a=2*PI*random();
     shape('matt','cyl0.92_24',p(u,3.778,0),[1.826,.817,1.826],0xe2e4df);
     shape('matt','cyl1_24',p(u,4.207,0),[1.731,.105,1.731],cap);
     shape('matt','cyl1_24',p(u,4.263,0),[1.515,.044,1.515],0x535957);
     under(far,()=>shape('matt','cyl1_8',p(u,3.712,0),[1.644,.443,1.644],0x838682));
     for(let b=0;b<7;b++){
       const pt=(r,t)=>p(u+r*Math.cos(t),4.313,r*Math.sin(t)),d=a+2*PI*b/7;
       face('trim',pt(.257,d),pt(.286,d+.757),pt(1.483,d+.459),pt(1.445,d+.156),0x9f9e98)
     }
     shape('matt','cyl1_12',p(u,4.338,0),[.267,.128,.267],0xbcbdbc);
     shape('trim','ring',p(u,4.386,0),[2.168,2.168,.772],0x9c9d9b,f.a,PI*.5);
     for(let b=0;b<4;b++){
       const dx=1.664*Math.cos(b*PI/4),dz=1.664*Math.sin(b*PI/4);
       beam('trim',p(u-dx,4.406,-dz),p(u+dx,4.406,dz),.025,0xc0bfba,1,6)
     }
   }
 }
 function service(x,z,X,Z,locations,hand=1,h=1.953){
   // Short branches to the low fresh-air housings along the central service way.
   const f=axis(x,z,X,Z);
   const y=Y((X+x)*.5,(Z+z)*.5);
   if(y==null)return;
   const p=(u,v,d=0)=>f.at(u,y+v,d);
   const item=(u,v,d,w,ht,depth,col=cap,id='matt')=>carrier(f,u,y+v,d,w,ht,depth,col,id);
   const length=f.L,branch=3.327*hand,collector=-3.131*hand;
   const n=Math.max(1,Math.floor(length/4.35));
   const pieces=Math.ceil(length/6.417);
   for(let j=0;j<pieces;j++){
     const u=(j+.5)*length/pieces;
     item(u,.126,0,length/pieces-.192,.249,1.879,0xaaaead);
     item(u,.383,0,length/pieces-.24,.284,1.714,0xe3e3de);
     for(let s of [-1,1])item(u,.527,s*.841,length/pieces-.233,.105,.091,pale,'trim')
   }
   for(let j=0;j<=n;j++){
    const t=.375+(length-.75)*j/n;
    item(t,.278,collector,.281,.561,1.642,0xbcc0ba);
    item(t,.647,collector,.134,.176,1.731,0x8b9192,'trim');
   }
   for(let d of [-.328,.328])beam('matt',p(0,.874,collector+d),p(length,.874,collector+d),.156,d<0?0xc6cec7:green);
   for(const u of locations){
    const T=2.23+.712*random(),H=h*(.832+.286*random()),dr=2.133;
    const A=p(u,0,branch);
    if(Math.abs(Y(A[0],A[2])-y)>.157)continue;
    plenum(f,u,y,branch,T,H,dr,0xcfcfca);
    const d=branch+.513*dr*hand;
    faceFin(f,u,y+.269,d,T-.249,H-.523,0x666e71);
    item(u,H*.523,d+.023*hand,.077,H-.33,.061,shell);
    const armH=.717+.171*random(),hY=H-.482;
    item(u,armH,branch*.582,.789,.663,2.86,0xd4d9d9);
    item(u,hY,branch*.741,.857,.588,1.278,0xe2e3df);
    item(u,.813,collector,1.637,.846,1.48,0xa0aaa5,'trim');
    item(u,.406,collector,1.813,.335,1.892,pale);
    item(u,1.313,collector,1.428,.311,1.32,shell);
    const high=2.602+.815*random();
    const d2=collector-.42*hand,ax=u+.39;
    beam('matt',p(ax,1.193,d2),p(ax,high,d2),.243,0xe6e5de,1,10);
    beam('matt',p(ax,high-.054,d2),p(ax,high+.164,d2),.294,pale,1,10);
    shape('trim','cyl1_12',p(ax,high+.181,d2),[.206,.033,.206],0x454b4b);
    const B=p(ax,.512,.415*hand),C=p(ax,1.33,d2);
    beam('matt',B,p(ax,1.716,.415*hand),.114,0xb9c4bb);
    beam('matt',p(ax,1.716,.415*hand),p(ax,1.716,d2),.114,green);
    beam('matt',C,p(ax,1.716,d2),.114,green);
    under(far,()=>{
      f.box('matt',u,y+H*.5,branch,T,H,dr,0xe2e1db);
      f.box('matt',u,y+.599,collector,1.28,1.198,1.39,0xb6bbb9)
    })
   }
 }
 function oneRoom(x,z,X,Z,d,height,width,color=0xc6c6c1){
    const f=axis(x,z,X,Z);
    const [u,,v]=f.at(.5*f.L,0,d),y=Y(u,v);
    if(!Number.isFinite(y))return;
    plenum(f,.5*f.L,y,d,f.L,height,width,color);
    const side=d>=0?1:-1;
    faceFin(f,.5*f.L,y+.397,d+side*(.5*width+.025),f.L-.591,height-.78,0x757d7b);
    under(far,()=>f.box('matt',f.L*.5,y+height*.5,d,f.L,height,width,0xc6c6bd));
    for(let a=.231;a<f.L;a+=1.845)carrier(f,a,y+height*.5,d+side*(.5*width+.036),.071,height-.53,.085,shell);
    // The inward end has a service panel flanked by short air intakes.
    const back=d-side*(.5*width+.033);
    const span=Math.max(.89,Math.min(f.L*.37,2.519)),d0=f.L-span-.261;
    faceFin(f,d0+span*.5,y+.315,back,span,height-.646,0x767c7c);
    for(let a of [d0,d0+span])carrier(f,a,y+height*.5,back,.067,height-.45,.079,shell,'trim');
    const n=Math.max(1,Math.floor((d0-.174)/1.313));
    for(let j=0;j<n;j++){
      const q=(d0-.273)/n;
      carrier(f,.166+(j+.5)*q,y+.498*height,back,q-.019,height-.456,.052,0xbcc2c0,'trim')
    }
    for(let i=0;i<2;i++)carrier(f,f.L*.5,y+(i===0?.236:height-.236),back,f.L-.119,.061,.135,shell,'trim');
 }
 function reach(bay,u,v,offset,places,side,height){
   service(...bay.along(u,-offset),...bay.along(v,-offset),places,side,height)
 }
 if(N){
    cooling(5.86,11.24,19.082,11.24,3);
    cooling(23.892,10.59,28.217,10.59,1);
    cooling(16.753,18.695,16.753,45.231,6);
    const manifold=axis(4.173,17.919,4.173,44.151);
    trunk(manifold,12.92,46.816,-.13,25.93,1.036,1.434);
    for(let t of [2.797,10.264,17.28,24.177]){
      const B=manifold.at(t,0),C=manifold.at(t,0,-10.212);
      const f=axis(B[0],B[2],C[0],C[2]);
      trunk(f,5.219,46.883,0,9.912,.953,1.183);
      carrier(f,.657,47.177,0,1.033,1.475,1.183,pale);
      carrier(f,8.863,46.298,0,1.707,.935,1.696,pale)
    }
    // Twin main runs use a common steel saddle supported by concrete plinths.
    for(let j=0;j<10;j++){
      const x=4.915+4.101*j;
      cube('matt',[x,45.984,5.665],.26,.351,1.39,0xbfbcb3);
      cube('trim',[x,46.193,5.665],.168,.083,1.44,0xaebab1);
      for(const z of [5.334,5.996]){
        beam('trim',[x-.048,46.416,z],[x+.048,46.416,z],.207,0x959e96,1,10);
        if(j%2===0)beam('trim',[x+.157,46.416,z],[x+.206,46.416,z],.199,0xc9cdca,1,10)
      }
    }
    for(let i=0;i<2;i++){
      const z=5.334+.662*i;
      beam('matt',[4.26,46.416,z],[43.726,46.416,z],.184,i?0xa1b49f:0xbac5bc);
      for(const x of [4.26,43.726]){
        beam('matt',[x,45.913,z],[x,46.497,z],.196,0x9aa79e,1,10);
        cube('matt',[x,45.914,z],.601,.211,.552,0xbfc3b9);
      }
      if(i===0)for(let x of [8.066,13.42,16.937,25.22]){
        beam('matt',[x,46.416,z],[x,46.416,9.207],.168,0x9ca897)
      }
    }
    oneRoom(29.864,12.161,39.147,12.161,.25,2.713,4.093);
    oneRoom(40.788,4.828,44.082,4.828,.213,1.667,2.733);
    oneRoom(3.519,72.841,10.817,72.841,.191,2.963,5.41);
    oneRoom(49.621,8.711,56.385,8.711,.165,2.837,3.755);
    oneRoom(6.468,99.691,14.043,99.691,.195,2.967,4.109);
    oneRoom(20.455,91.747,30.413,91.747,.224,2.482,3.432);
    oneRoom(94.884,90.068,102.668,90.068,.142,2.673,3.047);
    service(6.976,47.162,6.976,70.021,[3.182,9.678,17.636],-1,1.543);
    service(18.632,49.873,18.632,82.751,[2.263,12.525,23.926,30.12],1,1.677);
    service(58.502,10.762,81.945,10.762,[3.13,14.803,21.799],-1,1.531);
    service(87.428,10.313,122.17,10.313,[3.632,12.787,29.091],-1,1.823);
    service(39.968,96.147,76.308,96.147,[2.933,10.192,18.839,28.414,34.128],1,1.934);
    service(80.982,97.346,108.649,97.346,[4.27,10.841,21.92],1,1.882);
    service(19.461,101.221,34.164,101.221,[3.027,8.976],-1,1.482);
 }else{
    const {southWest:sw,southEast:se,northWing:ne}=bays;
    oneRoom(3.865,169.026,11.216,169.026,.24,3.136,6.319);
    oneRoom(14.74,144.832,24.252,144.832,.248,2.717,3.52);
    oneRoom(5.773,194.933,13.613,194.933,.143,2.373,4.74);
    oneRoom(...sw.along(27.566,-11.289),...sw.along(31.909,-11.289),.151,3.172,12.427);
    oneRoom(...se.along(52.827,-8.42),...se.along(58.983,-8.42),.128,2.359,3.157);
    service(8.321,141.373,8.321,163.366,[3.74,8.74,15.42],-1,1.724);
    service(16.644,155.522,16.644,173.674,[2.243,9.842,15.81],-1,1.173);
    reach(sw,5.117,25.149,10.883,[3.119,10.005,17.888],-1,1.674);
    reach(sw,36.158,56.233,10.321,[2.313,8.739,15.131],-1,1.773);
    reach(sw,61.16,101.969,10.633,[3.72,11.477,24.413,31.398,38.42],-1,1.838);
    reach(sw,106.312,126.126,10.516,[3.375,10.848,15.876],-1,1.731);
    reach(se,2.873,12.741,9.411,[5.73],1,1.38);
    reach(se,16.825,47.464,9.629,[3.525,12.216,21.684,27.287],1,1.672);
    reach(se,59.935,68.719,10.197,[3.769],1,1.841);
    reach(se,74.871,85.402,10.161,[4.673],1,1.724);
    reach(ne,12.04,46.855,9.867,[3.241,11.354,20.686,30.124],1,1.681);
    reach(ne,51.917,81.517,11.443,[3.741,11.14,18.611,24.84],1,1.997);
 }
}
