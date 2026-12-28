// Small metalwork, contractor's equipment and landscaping repeated on the two plots.
// The public reports describe the buildings, not the loose items in them.
import {PI,TAU,rand} from '../science/kit.js';
import {teal,ink,white,railGrey,hazard,amber} from './frame.js';
import {shadow} from './details.js';
const aluminum=0xc1c5bd,jet=0x3a4240,rust=0x876247;
function local(k,x,z,a=0){
 const c=Math.cos(a),s=Math.sin(a);
 return k.axis(x,z,x+c,z-s)
}
export function delivered(k,x,y,z,count=12,turn=0,stone=false){
 const f=local(k,x,z,turn);
 const ht=stone?.061:.037,w=stone?1.599:2.4,d=stone?.822:1.164;
 const end=.144+count*ht;
 for(let u of [-w*.41,0,w*.41]){
   f.box('woodBoard',u,y+.064,0,.109,.122,d+.03,rust);
   f.box('woodBoard',u,y+.021,0,.159,.042,d+.061,0x957558)
 }
 for(let i=0;i<6;i++)f.box('woodBoard',w*.433*(i/2.5-1),y+.131,0,w/8,.026,d+.038,0xac906d);
 for(let i=0;i<count;i++)f.box(stone?'tread':'woodBoard',k.rnd()*.018,y+.144+(i+.5)*ht,(k.rnd()-.5)*.052,
    w,ht-.002,d,k.tint(stone?0xcfcdc5:0xc39868,.893+k.rnd()*.167));
 for(let u of [-w*.271,w*.271]){
    f.box('trim',u,y+end+.003,0,.034,.007,d+.076,teal);
    for(let s of [-1,1])f.box('trim',u,y+end/2,s*(d/2+.034),.034,end,.011,teal)
 }
 f.solid(0,y+end*.5,0,w,end,d+.034);
 shadow(k,x,y,z,turn?d+.6:w+.63,turn?w+.63:d+.54);
 return y+end
}
export function paintPail(k,x,y,z,col=0x437c84){
 const {beam,box}=k;
 for(let [h,t,r,c] of [[.013,.026,.135,aluminum],[.171,.299,.129,white],[.142,.119,.13,col],
   [.236,.009,.131,ink],[.329,.024,.136,aluminum],[.344,.009,.117,0x827e74]]){
   beam('trim',[x,y+h-t*.5,z],[x,y+h+t*.5,z],r,c,1,16)
 }
 for(let s of [-1,1]){
   box('trim',x+s*.133,y+.265,z,.018,.049,.036,railGrey);
   beam('trim',[x+s*.135,y+.261,z],[x+s*.079,y+.291,z+.147],.004,jet);
 }
 beam('trim',[x-.08,y+.291,z+.147],[x+.08,y+.291,z+.147],.008,jet);
 box('inside',x,y+.168,z+.131,.072,.036,.006,0xf8e9db)
}
export function scaffold(k,x,y,z,a=0,h=2.27){
 const f=local(k,x,z,a),w=2.569,d=1.223;
 for(let s of [-1,1]){
   let dx=s*w/2;
   for(let j of [-1,1]){
     let dz=j*d/2;
     f.box('trim',dx,y+.194,dz,.071,.226,.066,jet);
     k.beam('trim',f.at(dx-.049,y+.092,dz),f.at(dx+.049,y+.092,dz),.092,0x454950,1,16);
     f.box('trim',dx,y+h*.5+.571,dz,.047,h+.781,.052,aluminum);
     for(let dy of [.327,h,h+.481,h+.982])f.box('trim',dx,y+dy,dz,.078,.066,.078,hazard);
   }
   for(let i=0;i<=11;i++){
     let dy=y+.316+(i/11)*(h+.666);
     f.box('trim',dx,dy,0,.036,.034,d,aluminum)
   }
   for(let dy of [.326,h,h+.481,h+.982])f.box('trim',0,y+dy,s*d/2,w,.051,.042,dy>h?hazard:aluminum);
   for(let j of [-1,1])k.beam('trim',f.at(-dx,y+.301,j*d/2),f.at(dx,y+h,j*d/2),.02,aluminum);
   f.box('trim',0,y+h+.072,s*d/2,w,.149,.041,amber);
   f.box('trim',0,y+h-.04,s*.246,w,.132,.047,jet)
 }
 for(let i=0;i<4;i++)f.box('tread',0,y+h+.006,(i-1.5)*d*.249,w+.044,.061,d*.249-.013,0x9da6a6);
 f.solid(0,y+(h+1)*.5,0,w+.031,h+1,d+.041);
 shadow(k,x,y,z,a?d+.703:w+.782,a?w+.782:d+.703);
 paintPail(k,...f.at(.799,y+h+.038,.244));
 paintPail(k,...f.at(.443,y+h+.038,.194),hazard)
}
export function liftCart(k,x,y,z,a=0){
 const f=local(k,x,z,a);
 f.box('trim',0,y+.192,0,1.266,.093,.628,0x4b6881);
 for(let i of [-1,1]){
   for(let j of [-1,1]){
     let u=i*.467,v=j*.271;
     k.beam('trim',f.at(u,y+.075,v-.032),f.at(u,y+.075,v+.032),.074,0x2b3532,1,12);
     f.box('trim',u,y+.112,v,.119,.083,.081,aluminum);
   }
   f.box('rail',-.582,y+.574,i*.233,.036,.826,.037,aluminum);
   k.beam('rail',f.at(-.582,y+.621,i*.233),f.at(-.277,y+.221,i*.233),.017,aluminum);
 }
 f.box('rail',-.582,y+.963,0,.041,.041,.495,jet);
 for(let i=0;i<3;i++){
   let u=.101+i*.012,r=y+.239+i*.176;
   f.box('woodBoard',u,r+.088,0,.854,.175,.531,0xc1976e);
   for(let s of [-1,1])f.box('trim',u+s*.238,r+.087,0,.024,.178,.534,0xe0d6bf);
   f.box('trim',u-.244,r+.102,.267,.158,.082,.003,0xe5dfd2)
 }
 f.solid(0,y+.494,0,1.291,.968,.645);
 shadow(k,x,y,z,1.881,1.231)
}
export function cone(k,x,y,z,a=0){
 const f=local(k,x,z,a);
 for(let [h,w,t,c] of [[.033,.372,.066,jet],[.071,.324,.023,hazard]])f.box('trim',0,y+h,0,w,t,w,c);
 for(let [p,q,r,s,c] of [[.071,.241,.14,.111,0xe45a34],[.241,.375,.112,.087,white],
   [.375,.484,.087,.068,0xe45a34],[.484,.591,.068,.049,white],[.591,.672,.049,.033,0xe45a34]]){
    k.beam('trim',[x,p+y,z],[x,q+y,z],r,c,s/r,14)
 }
 k.collision(x,y+.266,z,.245,.515,.245,a);
 shadow(k,x,y,z,.678,.681)
}
export function wetPaint(k,x,y,z,a=0){
 const f=local(k,x,z,a);
 for(let s of [-1,1]){
   const d=s*.169;
   const v=(u,h)=>f.at(u,y+h,d*(1-h/.931));
   for(let t of [-1,1])k.beam('trim',v(.227*t,.021),v(.227*t,.916),.021,amber);
   k.face('inside',v(-s*.226,.112),v(s*.226,.112),v(s*.226,.796),v(-s*.226,.796),amber);
   k.face('sign',v(-s*.21,.389),v(s*.21,.389),v(s*.21,.543),v(-s*.21,.543),white,k.art.label('注意脚下','CAUTION',3));
   f.box('trim',0,y+.069,d,.496,.103,.049,amber)
 }
 f.box('trim',0,y+.911,0,.502,.045,.04,jet);
 f.solid(0,y+.394,0,.511,.785,.302);
 shadow(k,x,y,z,.864,.563)
}
// Bench beams run on the local X axis. The seat faces local -Z.
export function bench(k,x,y,z,n=4,a=0,outdoor=false){
 const w=n*.613,frame=local(k,x,z,a),color=outdoor?0x876543:0x3b666b;
 const pad=outdoor?'woodBoard':'fabric';
 for(let dx of [-1,1]){
   let u=dx*(w/2-.205);
   frame.box('trim',u,y+.228,0,.094,.435,.097,jet);
   frame.box('trim',u,y+.026,0,.12,.051,.509,jet);
   frame.box('trim',u,y+.366,0,.115,.106,.467,jet);
   frame.box('trim',u,y+.544,.151,.044,.416,.049,jet)
 }
 frame.box('trim',0,y+.349,0,w-.213,.086,.101,jet);
 frame.box('trim',0,y+.683,.253,w-.217,.078,.078,jet);
 frame.solid(0,y+.227,0,w,.424,.459);
 frame.solid(0,y+.639,.212,w,.441,.087);
 if(outdoor)for(let i=0;i<5;i++)frame.box(pad,0,y+.441,(i-2)*.106,w,.057,.094,color);
 if(outdoor)for(let i=0;i<3;i++)frame.box(pad,0,y+.571+i*.112,.219,w,.104,.059,color);
 for(let j=0;j<n;j++){
   let u=(j+.5)*.613-w/2;
   if(!outdoor){
     k.shape(pad,'cushion',frame.at(u,y+.438,-.024),[.547,.087,.477],color,a);
     k.shape(pad,'cushion',frame.at(u,y+.682,.216),[.547,.407,.085],color,a,.127);
     k.beam('trim',frame.at(u-.252,y+.355,-.127),frame.at(u-.252,y+.611,-.127),.016,aluminum);
     k.beam('trim',frame.at(u-.252,y+.611,-.127),frame.at(u-.252,y+.611,.211),.016,aluminum)
   }
   const [xx,h,zz]=frame.at(u,y+(outdoor?.472:.48),-.071);
   k.seat(xx,h,zz,-a,outdoor?'室外长椅':'大厅排椅')
 }
 shadow(k,x,y,z,Math.abs(Math.cos(a))>.5?w+.577:1.042,Math.abs(Math.cos(a))>.5?1.042:w+.577)
}
export function trough(k,x,y,z,w,d,seed=56,knee=false){
 const rng=rand(seed),h=knee?.292:.534;
 k.box('chip',x,y+h*.5,z,w,h,d,0xc0b7a6,0,true);
 k.box('trim',x,y+h-.044,z,w+.022,.04,d+.022,0x9f998b);
 k.box('soil',x,y+h+.006,z,w-.151,.015,d-.151,0x514237);
 shadow(k,x,y,z,w+.66,d+.66);
 for(let i=0;i<w*d*8.51;i++){
   let u=x+(rng()-.5)*(w-.263),v=z+(rng()-.5)*(d-.242),s=.194+.327*rng();
   k.shape('leaf','shrub',[u,y+h+s*.351,v],[.416,s,.414],k.pick([0x47713f,0x557c41,0x84864a,0x315935]),rng()*TAU)
 }
}
