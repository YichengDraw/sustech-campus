import {A,B,C,D,G} from './frame.js';
import {mid,cream,steel,white,ink} from './details.js';
const lead=0xa5afb1,concrete=0xb8b8b1,dark=0x39454c,light=0xdad9d0;
// Reference planes: 2019 Underhill panorama, camera calibration in second/tools/ortho.py.
// Locations of yard partitions, louver strips and equipment banks estimated from the ortho frames.
function bank(J,y,x,z,n,m,sx=1.874,sz=1.742,h=1.183,air=true){
 const X=x+n*sx,Z=z+m*sz;
 J.box('matt',mid(x,X),y+.207,mid(z,Z),X-x+.13,.399,Z-z+.183,concrete);
 J.box('steel',mid(x,X),y+.398,mid(z,Z),X-x-.068,.169,Z-z-.106,0x576061);
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   let u=x+(i+.5)*sx,v=z+(j+.5)*sz,Y=y+.476+h;
   J.box('steel',u,Y-.5*h,v,sx-.096,h,sz-.108,J.pick([0xbdbfb5,0xf2ebe0,0xb9b8b4,0xd9dcd6]));
   J.box('trim',u,Y,v,sx-.086,.071,sz-.088,lead);
   if(air){
     let r=Math.min(sx,sz)*.377;
     J.shape('trim','cyl1_12',[u,Y+.06,v],[r,.11,r],dark);
     J.shape('steel','cyl1_12',[u,Y+.139,v],[.136,.056,.136],lead);
     for(let m=-3;m<=3;m++){
       let X=m*r*.248;
       J.box('trim',u+X,Y+.129,v,.025,.017,2*Math.sqrt(r*r-X*X),0x77878a)
     }
   }else{
     for(let q of [-1,1])J.box('steel',u,Y-.53*h,v+q*sz*.476,sx-.362,h*.704,.042,0x556470)
   }
 }
}
function duct(J,y,points,w=.768,h=.631,c=0xc3c4bd){
 for(let j=1;j<points.length;j++){
   let f=J.axis(...points[j-1],...points[j]);
   f.box('steel',f.L*.5,y,0,f.L+w,h,w,c);
   for(let p=.313;p<f.L;p+=2.182){
     f.box('trim',p,y,0,.046,h+.047,w+.057,steel);
     if(y-h*.5>J.t.levels[5]+.34)f.box('trim',p,y-h*.5-.216,0,.117,.459,w*.81,dark)
   }
 }
}
function divider(J,x,z,u,v,y,H=.933,w=.181){
 let f=J.axis(x,z,u,v);
 f.box('matt',f.L*.5,y+H*.5,0,f.L,H,w,0xc0bfb7);
 f.box('trim',f.L*.5,y+H+.039,0,f.L+.108,.083,w+.092,0xd9d8d2)
}
function research(J,y){
 for(let [x,z,u,v] of [[.468,65.737,18.192,20.786],[18.192,20.786,18.192,.593],[61.48,.453,61.48,66.014],[14.704,44.677,57.463,44.677],[17.93,20.683,60.789,20.683],[17.994,4.03,60.236,4.03],[8.66,61.41,58.026,61.41],[3.64,65.19,21.117,20.849]])divider(J,x,z,u,v,y,1.22,.224);
 for(let z=1.617;z<63.78;z+=2.235)divider(J,61.575,z,64.863,z,y,1.171,.15);
 for(let [x,z,n,m] of [[22,5,3,3],[33,7,4,2],[48,9,3,2],[12.8,54,2,2],[23.6,46.117,3,2],[34.6,50.113,5,2],[49.11,46,2,4]])bank(J,y,x,z,n,m,1.744,1.78,1.539);
 for(let side of [-1,1]){
   let z=side<0?18.271:58.511;
   duct(J,y+.722,[[20.129,z],[56.86,z],[56.86,z-11.37]],1.212,.78);
   for(let i=0;i<8;i++){
     let x=22.79+i*4.294,r=z-4.692-J.rnd()*5.93;
     duct(J,y+.919,[[x,z],[x,r],[x+2.724,r],[x+3.437,r-2.077]],.744,.718);
   }
   for(let j=0;j<3;j++)duct(J,y+1.625,[[25.23,z-.624+j*.35],[55.22,z-.624+j*.35]],.233,.273,0xced2c6)
 }
 J.box('roof',38.446,y+.836,2.534,36.573,1.666,3.01,0xcccac2);
 J.box('roof',35.786,y+.811,63.494,42.134,1.62,3.722,0xcac7c2)
}
function southern(J,y,b){
 let t=J.t,depth=t.d;
 for(let [x,z,u,v] of [[1.246,22.07,80.818,22.07],[1.246,30.792,80.854,30.792],[1.226,21.997,1.226,31.097],[80.763,22.249,80.763,30.893]])divider(J,x,z,u,v,y,1.743,.288);
 for(let x of [8.684,17.358,25.108,32.441,39.465,55.191,61.11,69.571,77.666])divider(J,x,22.056,x,30.863,y,1.191,.24);
 if(!b){
  divider(J,44.899,4.352,57.86,4.352,y,1.33,.204);
  divider(J,44.899,depth-5.353,57.86,depth-5.353,y,1.344,.208);
  bank(J,y,5.382,3.126,10,t===C?3:2,1.362,1.785,1.939);
  bank(J,y,23.541,3.902,3,2,1.737,1.723,1.282,false);
  for(let [x,z,n] of [[17.11,31.686,6],[59.821,31.814,3]])bank(J,y,x,z,n,1,3.858,2.818,.982,false);
  bank(J,y,67.549,1.574,7,1,1.473,1.586,1.518);
  bank(J,y,2.194,13.585,6,2);bank(J,y,31.488,11.49,3,4,1.536,1.811,1.462,false);
  for(let i=0;i<6;i++){
    let z=14.47+.523*i;
    duct(J,y+.844,[[4.914+i*2.264,z+1.48],[4.914+i*2.264,z],[22.811+i*.724,z],[22.811+i*.724,13.941],[29.597,13.941]],.412,.639)
  }
  duct(J,y+1.143,[[2.247,2.112],[2.247,10.385],[21.728,10.385],[21.728,6.984],[41.482,6.984],[41.482,19.238],[31.311,19.238],[31.311,24.283]],.868,.656);
  duct(J,y+.588,[[4.734,1.228],[44.214,1.228],[44.214,6.186],[79.412,6.186],[79.412,2.91]],.401,.416);
  bank(J,y,61.813,13.891,3,3,1.541,1.622,1.141);
  bank(J,y,70.74,12.494,3,2,1.878,1.609,1.584,false)
 }else{
   J.box('roof',27.122,y+.586,34.73,51.163,1.166,4.977,0xc5c4b9);
   J.box('roof',70.648,y+.693,34.62,19.032,1.39,4.888,0xcfcec7);
   for(let j=0;j<6;j++){
     let x=2.833+j*5.697;
     bank(J,y,x,1.312,2,j===4?1:3,1.72,1.785,1.917);
     bank(J,y,x,14.986,2,2,1.657,1.747,.962,false);
     duct(J,y+.693,[[x,2.312],[x,11.821],[x+1.17,12.723],[x+1.17,19.24],[x+4.169,19.24]],1.098,.713)
   }
   bank(J,y,31.992,6.143,5,3,1.652,1.681,1.057);
   bank(J,y,71.589,1.23,4,3,1.848,1.788,1.419);
   bank(J,y,64.961,14.13,5,3,1.751,1.702,1.323,false);
   duct(J,y+.97,[[60.67,20.514],[60.67,9.457],[79.024,9.457],[79.024,19.791],[69.646,19.791],[69.646,15.27]],.778,.646)
 }
 for(let i=0;i<8;i++){
   let x=4.971+i*4.543;
   duct(J,y+.891,[[x+.733,17.623],[x,21.35],[x,28.739],[x+2.823,28.739]],.557,.637,J.pick([0x97a4a6,0xc8cdc9,0xbfb6a6]))
 }
 for(let x=63.69;x<77;x+=3.233)duct(J,y+1.141,[[x,14.026],[x,17.443],[x-2.067,17.443],[x-2.067,25.163]],.664,.711);
}
export function roofscape(J){
 let {t}=J,{w,d}=t;
 let g=J.zone(t.label+'屋面机组',w*.5,d*.5,237,()=>{if(t===A)research(J,t.levels[5]);else southern(J,t.levels[5],t===B)});
 J.rooftops.push({g,t})
}
