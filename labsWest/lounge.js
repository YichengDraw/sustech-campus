// P-01. The two public bays either side of the atrium: nine round four-seat tables
// on the oblique wing and the long, chamfered conference table to the east.
import {one} from './frame.js';
import {den,textureSheet,entry,pad,strip,mid,steel,ink,white,cream} from './details.js';
import {bowl,chair,mic,dressing} from './furniture.js';
const y=one[1],Y=one[2];
export const tea=[[12.318,51.981],[10.471,54.865],[13.016,54.865],[9.536,57.881],[13.016,57.881],[8.541,60.614],[13.016,60.614],[7.785,64.22],[13.016,64.22]];
function round(J,x,z,i){
 const tile=i>6,h=y+(tile?.025:0),oak=tile?0xb68a5d:i%2?0xc9a877:0xdfc395;
 J.floor('shadow',x-.794,z-.794,x+.794,z+.794,h+.013,0x605041,1.588,1.588,0,0);
 J.shape('seatBase','cyl1_24',[x,h+.023,z],[.312,.047,.312],0x3a4040);
 J.shape('rail','cyl1_12',[x,h+.361,z],[.047,.702,.047],steel);
 J.shape('honey','cyl1_32',[x,h+.731,z],[.434,.056,.434],oak);
 J.shape('trim','cyl1_32',[x,h+.698,z],[.429,.018,.429],0x866c51);
 J.collision(x,h+.411,z,.701,.721,.701);
 for(let j=0;j<4;j++){
   let angle=Math.PI*.5*j+.059*Math.sin(i*8.17+j*3.69),a=Math.sin(angle),b=Math.cos(angle),X=x+.727*a,Z=z+.727*b;
   let col=tile?0x98a3a6:(i+j)%3===0?0x84533e:0x435967;
   J.shape('fabric','cushion',[X,h+.411,Z],[.415,.081,.417],col,angle);
   J.shape('fabric','cushion',[X+a*.184,h+.618,Z+b*.184],[.414,.388,.065],col,angle,.093);
   for(let s of [-1,1])for(let q of [-1,1])J.box('seatBase',X+.157*b*s+.154*a*q,h+.192,Z-.157*a*s+.154*b*q,.026,.382,.026,0x424a4c,angle);
   J.seat(X,h+.452,Z,-angle,tile?'阳台茶座':'西廊休息区座位');
   J.collision(X,h+.27,Z,.33,.54,.33,angle)
 }
 if(i%2===0){
   
   J.box('inside',x-.061,h+.769,z-.018,.201,.021,.28,0x335858,.148);
   J.box('matt',x-.058,h+.78,z-.022,.188,.005,.267,0xdad3c5,.148);
   J.box('inside',x+.066,h+.766,z-.028,.009,.01,.132,0x41483f,.197)
 }
 if(i===1||i===4||i===8){
   J.shape('trim','cyl1.083_16',[x+.144,h+.823,z+.137],[.044,.124,.044],0xeae4de);
   J.shape('inside','cyl1_16',[x+.144,h+.889,z+.137],[.031,.005,.031],0x694330)
 }
}
function south(J){
 // Open balcony. Its sill is part of the south facade; the doors sit one bay behind it.
 let depth=62.371,west=5.727,east=15.086;
 let glass=J.axis(west,depth,east,depth);
 entry(J,glass,y,3.251,[[1.721,1.466,'西廊阳台西门'],[6.928,1.532,'西廊阳台东门']],{bar:ink,pitch:1.335,transom:2.888});
 pad(J,glass,0,glass.L,y+3.251,Y-y-3.251,0,white,'plaster',.184);
 textureSheet(J,'二层西南阳台',[[5.725,depth],[15.11,depth],[15.11,66.018],[4.447,66.018]],null,y+.021,0x908f87,'porchStone',3.184,false);
 let rim=J.axis(4.504,66.144,15.117,66.144);
 rim.box('rail',rim.L*.5,y+1.132,0,rim.L,.068,.092,ink);
 for(let i=0;i<=9;i++)rim.box('trim',rim.L*i/9,y+1.057,0,.056,.162,.061,ink);
 for(let i=0;i<3;i++){
   let x=5.002+i*4.899;
   J.box('pier',x,y+2.13,66.087,.326,4.22,.399,cream,0,true);
   strip(J,x+.632,Y-.417,64.938,.934,.137)
 }
 // Suspended ceiling follows the angled western wall.
 textureSheet(J,'二楼西廊休息区顶棚',[[10.538,50.095],[15.079,50.095],[15.079,62.367],[5.662,62.367]],y+3.137,y+3.211,0xf2efe5,'hall',3.5,false);
 for(let i=0;i<tea.length;i++){
   let [x,z]=tea[i];
   round(J,x,z,i);if(i<7)strip(J,x,y+3.091,z,.746,.202)
 }
 for(let z of [49.824,53.509,56.354,59.336]){
    let x=4.281+(65.919-z)*.3927;
    J.box('trim',mid(x,15.087),y+3.102,z,15.087-x,.046,.04,0x9da0a2)
 }
 bowl(J,14.432,y,50.31,1.568);bowl(J,6.84,y,61.618,1.404);
 J.spawn('一科 · 二层西廊休息区',[11.535,y+1.663,53.245],[10.517,y+.964,60.688],'南侧玻璃门后是小阳台。','室内')
}
function east(J){
 let axis=J.axis(60.463,36.053,60.463,44.867);
 entry(J,axis,y,3.306,[[1.918,1.818,'二层会议室']],{bar:ink,transom:2.668,pitch:1.428});
 pad(J,axis,0,axis.L,y+3.307,Y-y-3.307,0,white,'plaster',.137);
 for(let z of [36.05,44.826]){
   let f=J.axis(60.463,z,64.61,z);
   pad(J,f,0,f.L,y,Y-y,-.011,0xe0d7c8,'plaster',.167)
 }
 J.block('hall',60.47,36.051,64.6,44.865,y+3.2,y+3.311,0xf7f3e8);
 let x=62.564,z=40.944;
 const polygon=(w,l)=>[[-w*.427,-l],[-w,-l*.485],[-w,l*.502],[-w*.453,l],[w*.427,l],[w,l*.482],[w,-l*.512],[w*.472,-l]].map(([u,v])=>[u+x,v+z]);
 textureSheet(J,'会议桌台面',polygon(.746,2.604),y+.727,y+.794,0xcca87e,'honey',2.614,false);
 J.box('inside',x,y+.369,z,.73,.677,3.31,0x40474b);
 J.collision(x,y+.396,z,1.249,.811,4.789);
 for(let s of [1,-1]){
   let f=J.axis(x,z+s*2.111,x,z-s*2.111);
   for(let i=0;i<5;i++){
     let at=(i+.5)*f.L/5;
     chair(J,f,at,y,-1.213,'二层圆角会议桌',0x465158,'chair');
     if((s+i)%2)dressing(J,f,at,y+.795,-.385,s,i+3)
   }
 }
 for(let s of [-1,1])chair(J,J.axis(x-s*.841,z,x+s*.841,z),.841,y,-3.009,'二层会议室端座',0x434a48);
 for(let i of [-1,1])mic(J,axis,4.881+i*1.099,y+.808,-2.09);
 for(let z1 of [37.833,40.657,43.016])for(let x1 of [61.709,63.452])strip(J,x1,y+3.159,z1,.218,1.12);
 let f=J.axis(60.642,36.159,64.481,36.159);
 f.box('trim',1.938,y+1.699,0,2.482,1.421,.041,ink);
 f.side('inside',.751,3.125,y+1.037,y+2.362,.023,0x223337);
 J.floor('shadow',61.379,37.642,63.741,44.377,y+.019,0x675850,2.362,6.735,0,0)
}
export function secondFloor(J){
 den(J,'一科 · 图纸二层西南休息区',[4,48.117,16,66.4],y-1.337,Y+.705,21,()=>south(J));
 den(J,'一科 · 二层东侧会议室',[59.781,35.714,65.412,44.865],y-1.477,Y+.726,21,()=>east(J))
}
