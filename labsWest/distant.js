// Distant scene. All faces share one material. Window reveals use their measured pitches;
// HVAC yards use a shadowed plinth per bank in place of individual louvers.
import {A,B,C,D,G} from './frame.js';
const paint=0xe4e2d9,ash=0xbebeb7,silver=0x9aa6a8,shade=0x374955,mid=0x4d646d;
const grey=[0x4d626b,0x344450,0x45545b,0x3c4a4f,0x465d6a,0x425559];
function opening(f,l,r,y,h,tone){
 f.side('matt',l,r,y,y+h,.044,tone);
 if(h>=3.2)f.side('matt',l,r,y+h*.236,y+h*.271,.061,0x28333d)
}
function row(f,n,w,y,h,x=0,r=f.L){
 const pitch=(r-x)/n;
 for(let i=0;i<n;i++){
   let u=x+(i+.5)*pitch;
   opening(f,u-w*.5,u+w*.5,y,h,grey[(i+~~y)%grey.length])
 }
}
function roof(J,x,z,u,v){
 const y=J.t.levels[5],trim=J.t===A?1.215:J.t===B?1.515:1.745;
 J.floor('matt',x,z,u,v,y+.041,ash);
 for(let p of [x+.116,u-.116])J.block('matt',p-.122,z,p+.122,v,y,y+trim,paint);
 for(let q of [z+.116,v-.116])J.block('matt',x,q-.122,u,q+.122,y,y+trim,paint)
}
function plant(J,banks){
 const y=J.t.levels[5];
 for(let [x,z,w,d,h] of banks){
   J.block('matt',x-.21,z-.263,x+w+.42,z+d+.267,y+.051,y+.285,0x747975);
   J.block('matt',x,z,x+w,z+d,y+.272,y+h,0xb1b6b4);
   let n=Math.floor(w/1.72),m=Math.floor(d/1.72);
   for(let i=0;i<n;i++)for(let j=0;j<m;j++){
     let p=x+w*(i+.5)/n,q=z+d*(j+.5)/m;
     J.floor('matt',p-.54,q-.564,p+.54,q+.564,y+h+.031,0x5e696a)
   }
 }
}
function glassRoof(J,x,z,u,v,h){
 const c=(z+v)*.5,y=J.t.levels[5]+.23;
 for(let s of [-1,1]){
   let a=s<0?z:c,b=s<0?c:v,Y=s<0?y:y+h,H=s<0?y+h:y;
   J.face('matt',[x,H,b],[u,H,b],[u,Y,a],[x,Y,a],s>0?0x9baeb1:0x82999e);
   let n=Math.ceil((u-x)/2.414);
   for(let i=0;i<=n;i++){
     let t=x+(u-x)*i/n;
     J.face('matt',[t-.102,H+.038,b],[t+.102,H+.038,b],[t+.102,Y+.038,a],[t-.102,Y+.038,a],0xe3e9e6)
   }
   for(let j=0;j<5;j++){
     let Z=a+(b-a)*j/5,t=Y+(H-Y)*j/5;
     J.block('matt',x,Z-.062,u,Z+.062,t-.058,t+.12,0xcbd2d0)
   }
 }
 J.block('matt',x-.24,c-.172,u+.24,c+.172,y+h-.044,y+h+.185,0xe1e5df)
}
function first(J,w,d,y,h){
 y=G+6.60;
 const S=J.axis(0,d,w,d),E=J.axis(w,d,w,0),N=J.axis(w,0,17.781,0),W=J.axis(17.781,0,17.781,20.959),R=J.axis(17.781,20.959,0,d);
 for(let f of [E,S,N,W,R]){
   f.side('matt',0,f.L,G,h,0,paint);
   f.box('matt',f.L*.5,h+.597,-.12,f.L,1.212,.246,paint)
 }
 for(let i=1;i<5;i++){
   let l=A.levels[i]+.85;
   row(N,9,3.476,l,2.29);row(W,4,1.738,l,2.29);row(R,9,2.178,l,2.29);
   opening(S,13.198,57.76,l+.181,2.124,0x495a64);
   opening(S,58.968,62.218,l-.958,4.5,mid);
   for(let x=14.497;x<57.7;x+=1.477)S.side('matt',x-.049,x+.049,l+.177,l+2.299,.072,0x28343c)
 }
 S.side('matt',17.325,56.683,G,5.399,.038,0xa7562e);
 E.side('matt',0,d,G,y-.865,.043,0xab5e3a);
 E.side('matt',21.25,31.07,G,y-.866,.091,shade);
 for(let i=0;i<=12;i++)E.box('matt',.48+(d-.96)*i/12,2.898,.078,.951,5.819,.445,paint);
 E.side('matt',0,d,y+.254,h+1.062,.048,0xd4d0c2);
 for(let j=1;j<5;j++)for(let [a,b] of [[0,2.323],[11.355,15.391],[23.89,27.713],[39.064,44.166],[46.181,49.822],[57.264,66.4]]){
   let v=A.levels[j]+.54;E.side('matt',a,b,v,v+3.211,.068,0x405361)
 }
 for(let i=0;i<31;i++)E.box('matt',d*.5,y+.467+i*.673,.24,d,.214,.171,0x745659);
 E.box('matt',44.599,y+2.257,.57,40.267,1.58,.199,paint);
 J.floor('matt',17.781,0,w,d,h+.041,ash);
 J.face('matt',[0,h+.041,d],[17.781,h+.041,d],[17.781,h+.041,20.959],[17.781,h+.041,20.959],ash);
 glassRoof(J,16.783,23.795,57.48,42.676,2.07);
 J.block('matt',19.881,.842,56.11,4.04,h+.025,h+1.651,0xcac8bf);
 J.block('matt',14.219,61.644,56.96,65.334,h+.025,h+1.639,0xd0cfc5);
 for(let z of [18.271,58.511]){
   J.block('matt',20.269,z-.611,56.898,z+.617,h+.037,h+.966,silver);
   for(let i=0;i<8;i++){
     let x=22.79+i*4.294;
     J.block('matt',x,z-6-(i%3)*1.621,x+.781,z,h+.05,h+1.095,0xcacac4)
   }
 }
 plant(J,[[22,5,5.21,5.32,1.92],[33,7,7.028,3.509,1.91],[48,9,5.08,3.57,2.06],[12.8,54,3.468,3.515,2.141],[23.61,46.117,5.207,3.569,1.893],[34.61,50.113,8.704,3.58,2.09],[49.114,46,3.519,7.13,2.131]])
}
function second(J,w,d,y,h){
 J.block('matt',0,0,w,d,y-.592,h,paint); roof(J,0,0,w,d);
 let f=J.axis(w,d,w,0);
 for(let j=0;j<2;j++)for(let [a,b] of [[2.36,3.065],[7.739,9.075],[9.506,10.835],[11.267,12.603],[13.86,15.19],[15.647,16.995],[18.527,19.873],[20.298,21.632],[22.042,23.397],[24.824,26.174],[26.565,27.914],[31.741,37.773]])opening(f,a,b,y+.774+j*8.57,7.821,shade);
 let west=J.axis(0,0,0,d);
 for(let i=1;i<5;i++){
   let Y=B.levels[i];row(west,10,2.146,Y+.841,2.31,.424,d-.467);
   for(let a of [J.axis(w,0,0,0),J.axis(0,d,w,d)]){
     opening(a,.083,w-.083,Y+.773,2.863,mid);
     for(let X=.124;X<w;X+=4.416){
       a.side('matt',X-.122,X+.122,Y+.768,Y+3.641,.082,paint);
       a.side('matt',X+.133,Math.min(w,X+2.294),Y+.768,Y+3.641,.101,0x3f474c)
     }
   }
 }
 glassRoof(J,41.34,9.667,56.423,22.384,.726);
 let list=[[31.992,6.143,8.22,5.042,1.532],[71.589,1.23,7.392,5.364,1.897],[64.961,14.13,8.755,5.106,1.799]];
 for(let j=0;j<6;j++){
   let X=2.833+j*5.697;
   list.push([X,1.312,3.44,j===4?1.785:5.355,2.395],[X,14.986,3.314,3.494,1.443]);
   J.block('matt',X+1.021,3.05,X+2.178,19.263,h+.056,h+.963,silver)
 }
 plant(J,list);
 J.block('matt',1.541,32.244,52.706,37.11,h+.157,h+1.164,0xc5c4b9);
 J.block('matt',61.132,32.171,80.164,37.065,h+.062,h+1.381,0xcfcec7)
}
function twins(J,w,d,y,h){
 for(let [a,b,n] of [[0,44.85,20],[57.84,w,11]]){
   J.block('matt',a,0,b,d,y-.341,h,paint);
   roof(J,a,0,b,d);
   for(let f of [J.axis(a,d,b,d),J.axis(b,0,a,0)])
    for(let i=1;i<5;i++)row(f,n,1.296,C.levels[i]+.462,3.446,.692,b-a-.692)
 }
 J.block('matt',44.85,4.169,57.84,d-5.26,y-.352,h,mid);roof(J,44.85,4.169,57.84,d-5.26);
 const E=J.axis(w,d,w,0),W=J.axis(0,0,0,d);
 for(let i=1;i<5;i++){
   let Y=C.levels[i];
   if(i<3){for(let j=0;j<11;j++)opening(E,10.509+j*2.098,11.799+j*2.098,Y+.462,3.446,0x353e41)}else row(E,11,1.29,Y+.462,3.446,10.106,33.184);
   opening(E,5.68,9.256,Y-.314,4.24,shade);
   if(J.t===C)row(W,3,2.379,Y+.528,2.935,1.411,29.431)
 }
 plant(J,[[5.382,3.126,13.62,J.t===C?5.355:3.57,2.318],[23.541,3.902,5.211,3.446,1.734],[67.549,1.574,10.311,1.586,2.052],[2.194,13.585,11.244,3.484,1.628],[31.488,11.49,4.608,7.244,1.938],[61.813,13.891,4.623,4.866,1.61],[70.74,12.494,5.634,3.218,2.063]]);
 for(let [x,n] of [[17.11,6],[59.821,3]])for(let i=0;i<n;i++)J.block('matt',x+i*3.858,31.87,x+(i+1)*3.858-.142,34.567,h+.188,h+1.456,silver);
 for(let z of [1.372,6.884,11.131,16.954])J.block('matt',2.15,z-.394,42.356,z+.392,h+.081,h+.933,0xcdd1c8)
}
export function distant(J){
 let {t}=J,{w,d}=t,y=t.levels[1],h=t.levels[5];
 if(t===A)return first(J,w,d,y,h);
 const east=t===B?77.935:70.311,side=t===B?2.554:4.481;
 J.block('matt',1.17,side,east,d-side,G,y,0x4c5658);
 J.block('matt',0,0,w,d,G-.088,G,ash);
 for(let X of [72.92,80.9])for(let i=0;i<6;i++)J.box('matt',X,y*.5,1.147+i*(d-2.296)*.2,.89,y,.914,paint);
 for(let Z of [1.3,d-1.324])for(let i=0;i<9;i++)J.box('matt',2.185+8.087*i,y*.5,Z,.741,y,.818,paint);
 if(t===B)second(J,w,d,y,h);else twins(J,w,d,y,h);
 for(let z of [22.07,30.792])J.block('matt',1.244,z-.162,80.818,z+.162,h+.042,h+1.735,0xcdcdc8);
 for(let x of [1.24,8.684,17.358,25.108,32.441,39.465,55.191,61.11,69.571,77.666,80.766])J.block('matt',x-.122,22.056,x+.122,30.865,h+.084,h+1.191,0xc9d0d0)
}
