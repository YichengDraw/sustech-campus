import {PI,TAU} from '../science/kit.js';
import {CN} from '../science/materials.js';
import {mid,group,white,pearl,dark,anod,concrete,cedar,clay,plane,grille} from './fabric.js';
import {seat,sound,machine,pad,bottle} from '../engineering/furnishings.js';

const charcoal=0x232729;
export function dials(k,climate){
 const {mat,T}=k;
 const canvas=document.createElement('canvas');
 canvas.width=canvas.height=384;
 const c=canvas.getContext('2d');
 const map=new T.CanvasTexture(canvas);
 map.anisotropy=8;map.colorSpace=T.SRGBColorSpace;
 mat.clock=new T.MeshBasicMaterial({map,name:'会议室挂钟',alphaTest:.43,toneMapped:false});
 let value=-1;
 function advance(){
   const next=Math.floor((climate?.hour??12)*60);
   if(next===value)return;
   value=next;
   c.clearRect(0,0,384,384);c.save();c.translate(192,192);
   c.fillStyle='#efede3';c.beginPath();c.arc(0,0,185,0,TAU);c.fill();
   c.fillStyle='#3a3733';c.textAlign='center';c.textBaseline='middle';c.font='600 32px Arial, sans-serif';
   for(let j=1;j<=60;j++){
     c.save();c.rotate(TAU*j/60);
     if(j%5===0)c.fillRect(-2,-180,4,12);
     else c.fillRect(-1,-180,2,6);
     c.restore();
     if(j%5===0)c.fillText(String(j/5),Math.sin(TAU*j/60)*140,-Math.cos(TAU*j/60)*140)
   }
   c.font='500 12px Arial,sans-serif';c.fillText('QUARTZ',0,71);
   function pointer(angle,w,len,col){
     c.save();c.rotate(angle);c.fillStyle=col;
     c.beginPath();c.moveTo(-w*.63,20);c.lineTo(-w,-17);c.lineTo(-w*.62,-len+21);c.lineTo(0,-len);c.lineTo(w*.62,-len+21);c.lineTo(w,-17);c.lineTo(w*.63,20);c.fill();c.restore()
   }
   pointer(TAU*value/720,6.47,106,'#393530');pointer(TAU*value/60,4.26,151,'#322e2b');
   c.fillStyle='#7c2c20';c.beginPath();c.arc(0,0,6,0,TAU);c.fill();c.restore();map.needsUpdate=true
 }
 advance();k.advanceClock=advance;
 const retire=k.materials.dispose;k.materials.dispose=()=>{retire();map.dispose()};
}
export function clock(k,f,x,y,diam=.626,d=.178){
 const m=k.root||k,r=diam*.5;
 m.beam('panel',f.at(x,y,d-.104),f.at(x,y,d),r,0x78412d,1,32);
 m.beam('rail',f.at(x,y,d-.02),f.at(x,y,d+.007),r*.929,0xb7a079,1,32);
 f.side('clock',x-r*.921,x+r*.921,y-r*.921,y+r*.921,d+.011,0xffffff)
}
export function officeChair(k,x,y,z,a,label='会议座位'){
 seat(k,x,y,z,a,'board',label);
 const c=Math.cos(a),s=Math.sin(a);
 const pt=(dx,u,d)=>[x+c*dx-s*d,y+u,z+s*dx+c*d];
 for(let i=0;i<7;i++){
   const h=.582+i*.077,d=.169-(h-.781)*.134;
   k.shape('seatBase','box',pt(0,h,d),[.459,.007,.016],0x171817,-a,.134);
   k.shape('seatBase','box',pt(0,h,d+.086),[.454,.006,.005],0x171817,-a,.134)
 }
 for(let i of [-1,1])k.shape('rail','box',pt(i*.279,.66,-.024),[.039,.015,.361],0xb3b1ac,-a)
}
export function screenRoom(k,R,y,H,which,ctrl){
 const w=R.w,h=R.d,x=w*.5,full=which===2,small=which===3;
 const top=y+H;
 k.floor('carpet',.071,.145,w-.059,h-.115,y+.013,which===1?0x948f84:0xb7b2a7,2.981);
 k.box('hall',x,top+.093,h*.5,w-.047,.19,h-.132,0xe9e4da);
 if(!small){
   const tone=full?0x65513e:0xad8a69;
   const width=full?2.154:2.105,count=Math.floor((h-.417)/.244);
   for(let x0 of [width*.5,w-width*.5]){
     k.box('panel',x0,top-.223,h*.5,width,.413,h-.131,tone);
     for(let z=.775;z<h-.475;z+=2.446){
       for(let d of [-.128,.128]){
         k.shape('seatBase','cyl1',[x0+d,top-.441,z],[.085,.035,.085],0x373839);
         k.shape('glow','cyl1',[x0+d,top-.457,z],[.051,.018,.051],0xffe1b1)
       }
     }
   }
   for(let x0 of [width+.031,w-width-.031]){
     k.box('glow',x0,top-.211,h*.5,.061,.117,h-.167,0xffd29a);
     k.box('strip',x0,top-.3,h*.5,.037,.028,h-.163,0xffd29a)
   }
   const pitch=(h-.312)/count;
   k.box('inside',x,top-.021,h*.5,w-width*2-.011,.047,h-.258,0x46382f);
   for(let j=0;j<count;j++){
     const z=.144+pitch*(j+.5);
     k.box('honey',x,top-.157,z,w-width*2-.091,.225,pitch*.552,k.tint(tone,.927+k.rnd()*.182));
     if(j%9===2){
       k.box('trim',x,top-.29,z,w*.534,.072,.271,0x7e7769);
       k.box('glow',x,top-.329,z,w*.518,.034,.181,0xfff5e6)
     }
     if(j%5===1){
       for(let u of [width+.626,w-width-.626]){
         k.shape('trim','cyl1',[u,top-.291,z],[.107,.059,.107],0x9f9992);
         k.shape('glow','cyl1',[u,top-.327,z],[.079,.018,.079],0xffe5c0)
       }
     }
   }
 }else{
   const q=1.106;
   for(let j=0;j<2;j++){
     const b=.578+j*(h-.653)*.5,e=b+h*.416;
     k.box('hall',x,top-.111,mid(b,e),w-q*2,.188,e-b,0xf1efe8);
     k.box('hall',x,top-.167,mid(b,e),w-q*2-.242,.17,e-b-.246,0xf9f6ee);
     for(let u of [q-.106,w-q+.106])k.box('glow',u,top-.273,mid(b,e),.122,.089,e-b+.143,0xffe8c2);
     for(let z of [b-.076,e+.076])k.box('glow',x,top-.274,z,w-q*2+.149,.091,.115,0xffedc9);
     for(let u of [q+.412,w-q-.411])for(let z of [b+.611,mid(b,e),e-.611]){
       k.shape('glow','cyl1',[u,top-.254,z],[.052,.031,.052],0xfff9e6)
     }
   }
   for(let u of [.491,w-.491])k.box('hall',u,top-.182,h*.5,.987,.633,h-.172,0xefede4);
   for(let z of [.214,h*.495,h-.27])k.box('hall',x,top-.23,z,w-1.831,.498,.487,0xe8e6df)
 }
 if(!full){
   const z=h*.452;
   k.beam('rail',[x,top-.842,z],[x,top-.063,z],.044,0x8c8780,1,12);
   k.box('seatBase',x,top-.895,z,.556,.219,.579,0x56585a);
   k.box('inside',x,top-.988,z,.546,.084,.613,0x46474a);
   k.beam('trim',[x-.124,top-.9,z-.296],[x-.124,top-.9,z-.368],.072,0x373d3e,.989,16);
   k.beam('glow',[x-.124,top-.9,z-.359],[x-.124,top-.9,z-.379],.052,0xb4dce5,.98,16);
   for(let i=0;i<10;i++)k.box('inside',x-.241+i*.052,top-.896,z+.298,.026,.124,.027,0x333331)
 }
}
export function phones(k,x,y,z,s,sp=1){
 const p=(dx,h,dz)=>[x+dx*s,y+h,z+dz];
 const ink=0x27292d;
 k.shape('seatBase','box',p(0,.033,0),[.231,.061,.166],ink,0,0,-.115*s);
 k.shape('inside','box',p(.006,.066,0),[.141,.008,.084],0x3d494c,0,0,-.115*s);
 k.shape('beacon','box',p(.032,.067,.054),[.017,.007,.015],0x86c575);
 k.beam('seatBase',p(-.066,.044,-.047),p(-.068,.213,-.047),.008,ink,1,6);
 k.beam('seatBase',p(-.068,.213,-.047),p(.115,.331,-.048),.007,ink,1,6);
 k.beam('seatBase',p(.107,.326,-.048),p(.174,.36,-.048),.016,0x222529,.94,8)
}
export function tissue(k,x,y,z){
 k.shape('inside','box',[x,y+.043,z],[.113,.086,.204],0x358fbd);
 k.shape('inside','box',[x,y+.086,z],[.092,.008,.192],0x7cc5d4);
 k.shape('inside','box',[x,y+.094,z],[.042,.006,.103],0x286d89);
 k.face('plaster',[x-.007,y+.095,z-.05],[x+.016,y+.095,z+.046],[x+.046,y+.151,z+.058],[x+.017,y+.159,z-.036],0xf9f8f3);
 k.face('plaster',[x+.016,y+.095,z+.045],[x-.008,y+.095,z-.046],[x+.009,y+.154,z-.071],[x-.031,y+.15,z+.052],0xf3f1ec)
}
export function placard(k,x,y,z,s){
 k.shape('inside','box',[x,y+.053,z],[.009,.126,.256],0xdec0b7,0,0,.512*s);
 k.shape('inside','box',[x+.057*s,y+.053,z],[.009,.126,.257],0xf9e6de,0,0,-.512*s);
 k.shape('inside','box',[x+.009*s,y+.047,z],[.005,.011,.144],0xa65b50,0,0,.512*s)
}
export function wallDrapes(k,f,x1,x2,y,H,n=1,col=0xb9a691,offset=.118){
 const k0=k.root||k;
 for(let q=0;q<n;q++){
   const l=x1+(x2-x1)*q/n,r=l+(x2-x1)/n;
   const count=Math.max(8,Math.ceil((r-l)/.049));
   const tone=k.tint(col,.897+k.rnd()*.128);
   for(let j=0;j<count;j++){
     const u=l+(r-l)*j/count,U=l+(r-l)*(j+1)/count,d=offset+.037*Math.cos(j*PI*.46),D=offset+.037*Math.cos((j+1)*PI*.46);
     const a=f.at(u,y+.043,d),b=f.at(U,y+.043,D),c=f.at(U,y+H,D),e=f.at(u,y+H,d);
     k0.face('fabric',a,b,c,e,tone)
   }
 }
}
