// Northern arcade, based on the flagstones and the kerb positions in
// April 2022 panorama 405. The original surface sits at +22.15 m.
import {rand} from './kit.js';
export function northArcade(k) {
 const {floor,box,shape,beam,collision}=k,rand2=rand(421157);
 const bed=0x534936,rag=0x777771,rail=0xb3aca0,bark=0x795d45;
 const p=(u,v,U,V,y,c,dx=4.2,dz=dx)=>floor('pave',u,v,U,V,y,c,dx,dz);
 const ash=0x989590,shade=0x938e84;
 const paint=(m,x,y,z,w,h,d,t)=>box(m,x,y,z,w,h,d,t);
 // The broad dark crosswalk stops at the first of the two lawns. Its
 // railing-free edges are bevelled in the topping with a 19 mm kerb.
 const deck=.057,begin=-16.044,end=-4.745,start=.008,finish=43.213;
 p(start,begin,finish,end,deck,ash,4.19,5.62);
 collision((start+finish)/2,.011,(begin+end)/2,finish-start,.092,end-begin);
 for(const [lo,hi]of [[start,15.209],[19.263,finish]]){
   paint('pave',(lo+hi)/2,.031,begin+.069,hi-lo,.091,.138,0xa8a499);
   p(lo,begin+.155,hi,begin+.324,.062,0x75726c);
 }
 for(const x of [1.278,6.387,10.021,13.027,21.327,23.406,26.778,30.338,34.911,39.403]){
   p(x-.152,begin+.146,x+.152,end,.061,0xa59f93);
   p(x-.166,begin+.146,x-.151,end,.063,rag);
   p(x+.152,begin+.146,x+.17,end,.063,rag)
 }
 for(const z of [-10.819,-7.414]){
  p(.029,z-.073,43.187,z+.073,.063,0x8a847b,3.24);
  p(.029,z-.091,43.187,z-.073,.064,0x706d62)
 }
 for(const x of [7.851,21.952,34.457]){
   paint('trim',x,.062,-9.045,.695,.006,.393,0x4f504e);
   for(let n=-5;n<6;n++)paint('steel',x+.06*n,.068,-9.045,.029,.008,.371,0x242d30);
 }
 // The copper-red lanes divide around an island with a staked tree.
 p(13.057,-8.824,21.425,-4.746,.068,0xc6bda9);
 floor('brick',13.485,-8.815,20.973,-4.752,.072,0x904b41,2.617,3.03);
 p(16.229,-8.815,18.215,-5.445,.074,0xafa071);
 p(13.485,-5.443,14.171,-.014,.077,0xc3bba8);
 p(20.296,-5.443,20.974,-.014,.077,0xc3bba8);
 floor('brick',13.487,-5.441,14.166,-.014,.079,0x854d43,2.62,3.03);
 floor('brick',20.3,-5.441,20.974,-.014,.079,0x854d43,2.62,3.03);
 // Peach-grey continuation of the narrow path across the grass.
 p(15.208,-16.031,19.26,-8.871,.064,0xa49f94,5.82,5.62);
 floor('brick',16.771,-16.034,17.745,-8.864,.068,0x927469,3.24,2.79);
 for(const x of [16.748,17.758])p(x-.015,-16.031,x+.015,-8.879,.07,rag);
 function shrubStrip(x,z,Z,w=1.691){
   const v=.5*(z+Z);
   paint('soil',x,.082,v,w,.036,Z-z,bed);
   for(const sign of [-1,1]){
     paint('pave',x+sign*(w*.5-.052),.121,v,.107,.077,Z-z,0xbab19a);
     paint('pave',x,.121,v+sign*((Z-z)*.5-.05),w-.213,.077,.101,0xc2b697)
   }
   for(let i=0;i<Math.ceil(8*(Z-z));i++){
    for(const s of [-1,1]){
     const u=x+s*(.496+.107*rand2()),q=z+.155+(Z-z-.31)*rand2(),a=.155+rand2()*.143;
     shape('green','shrub',[u,.149+.42*a,q],[.224+.177*rand2(),a,.238+.121*rand2()],rand2()>.59?0x6f7826:0x58601b,rand2()*5.89)
    }
   }
 }
 shrubStrip(17.204,-8.612,-5.411);
 shrubStrip(17.204,-1.59,3.727);
 shrubStrip(17.204,6.328,18.253);
 shrubStrip(17.204,20.059,28.714);
 for(const [x,z,r,Y,ring] of [[30.338,-7.204,.734,.069,true],[6.385,-7.755,.732,.069,true],[25.259,-16.893,.637,.016,false],[9.628,-16.483,.61,.025,false]]){
  if(!ring){
   beam('soil',[x,Y-.026,z],[x,Y+.004,z],r,0x574134,1,18);
   for(let n=0;n<12;n++){
    const a=n*2.4,q=r*(.879-.053*n);
    shape('green','shrub',[x+Math.sin(a)*q,Y+.023,z+Math.cos(a)*q],[.117,.055,.216],n%2?0x5f6221:0x595f2d,a);
   }
   continue
  }
  paint('soil',x,Y,z,r*2,.011,r*2,bed);
  for(let i of [-1,1]){
   paint('pave',x+r*i,Y+.014,z,.056,.03,r*2+.051,shade);
   paint('pave',x,Y+.014,z+r*i,r*2-.056,.031,.056,shade);
   paint('trim',x+i*.172,Y+.013,z,.028,.019,.346,0x65584a);
   paint('trim',x,Y+.013,z+i*.172,.347,.018,.028,0x65584a)
  }
  for(let i=-8;i<=8;i++){
   const X=i*.08;
   for(let s of [-1,1]){
    const h=Math.abs(X)<.17?.19:.003;
    paint('steel',x+X,Y+.008,z+s*(h+(r-h)*.5),.042,.016,r-h-.018,0x473f32)
   }
  }
 }
 // Recesses at the ground floor, horizontal stainless joints and granite shoes.
 for(const [x,w,z,d] of [[26.74,1.35,.97,1.2],[30.827,1.35,.97,1.2],[34.914,1.35,.97,1.2],
                            [10.06,1.15,.94,1.24],[6.605,1.15,.94,1.24],[3.15,1.15,.94,1.24]]){
  paint('pave',x,.213,z,w+.039,.297,d+.039,0x9a9183);
  for(let j=0;j<10;j++){
    const y=.367+j*.768;
    paint('seal',x,y,z-d*.5-.004,w,.009,.008,0x8f8272);
    for(let s of [-1,1])paint('seal',x+s*(w*.5+.003),y,z,.007,.009,d,0x8f8272)
  }
  paint('seal',x,4.12,z-d*.5-.007,.009,7.508,.008,0x998b78);
 }
 // Small parked vehicles visible either side of the arcade. Bodywork and
 // equipment are inferred from the silhouettes; neither is driveable.
 function cart(x,z,cargo) {
  const T=cargo?0x9f2921:0xd5d4c8,S=0x292d2e,K=0x181b1b;
  const B=(a,b,c,w,h,d,t=T,m='steel')=>paint(m,x+a,.067+b,z+c,w,h,d,t);
  const R=(a,b,c,A,D,E,r,t=S)=>beam('steel',[x+a,.067+b,z+c],[x+A,.067+D,z+E],r,t,1,12);
  const lens=(a,b,c,w,h,d,t,m='window')=>B(a,b,c,w,h,d,t,m);
  const wheel=(a,c)=>{
   const i=Math.sign(a);
   R(a-i*.061,.22,c,a+i*.074,.22,c,.219,K);
   R(a+i*.068,.22,c,a+i*.083,.22,c,.123,0x8e9190);
   R(a+i*.081,.22,c,a+i*.091,.22,c,.053,S);
   for(let n=0;n<5;n++){
    const t=n*1.257;
    const q=.071*Math.sin(t),h=.22+.071*Math.cos(t);
    R(a+i*.084,h,c+q,a+i*.093,h,c+q,.011,K)
   }
  };
  B(0,.281,0,1.097,.171,2.78,S);
  B(0,.414,.054,1.245,.151,2.61,T);
  for(const i of [-1,1]){
    for(const c of [-.909,.883])wheel(.606*i,c);
    B(.417*i,.531,-1.329,.242,.107,.026,0xd3c799,'trim');
    B(.528*i,.534,-1.346,.051,.092,.027,0xc3833d,'trim');
    B(.461*i,.428,1.356,.161,.072,.039,0x8a2921,'trim');
    R(.588*i,.59,-1.013,.588*i,1.867,-.671,.023);
    R(.588*i,.572,.689,.588*i,1.79,.683,.029);
    R(.588*i,.849,-.948,.728*i,.943,-.916,.017);
    B(.733*i,1.005,-.927,.096,.148,.04,S);
    B(.731*i,1.005,-.901,.084,.132,.018,0xa4b2b2,'rail');
  }
  B(0,.556,-1.023,1.19,.24,.577,T);
  B(0,.458,-1.362,1.248,.074,.142,K);
  B(0,.51,-1.415,.341,.119,.043,0x616354,'trim');
  B(0,.784,-.787,1.133,.159,.251,S);
  R(.261,.557,-.809,.261,.967,-.571,.028,K);
  shape('steel','ring',[x+.264,1.028,z-.56],[.327,.327,.327],S,0,.887);
  for(const c of cargo?[.113]:[.113,.907]){
    B(0,.586,c,1.083,.142,.462,0x363636,'fabric');
    B(0,.827,c+.188,1.099,.433,.113,0x303332,'fabric');
    B(0,.526,c+.023,.819,.116,.391,S)
  }
  B(0,1.829,.081,1.321,.082,cargo?1.806:2.164,T);
  B(0,1.777,.089,1.283,.033,cargo?1.776:2.131,0x767470);
  if(cargo){
    B(0,.769,.947,1.194,.548,.887,T);
    for(let j=0;j<3;j++){
     B(0,.741+j*.329,-1.181,1.23,.292,.046,0xe0dace,'pier');
     for(let i=0;i<2;i++)B(0,.681+j*.329+i*.108,-1.211,.742+.232*i,.027,.016,0x99302a)
    }
    for(let i of [-1,1])B(.517*i,1.923,-.488,.195,.086,.234,0xb53022,'trim');
  }else{
   lens(0,1.29,-.818,1.132,.793,.024,0x93adad);
   B(0,1.227,-.827,1.147,.016,.058,S)
  }
  collision(x,.939,z,1.405,1.837,2.802)
 }
 cart(24.317,7.118,false);
 cart(11.872,7.68,true);
}

