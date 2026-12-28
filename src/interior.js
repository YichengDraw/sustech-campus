import {D,T,PI,TAU,V,rng,col,point,addSeat,addBox,lightDot,standard,landmarkGroup,clamp} from './base.js';
import {Batch,Soup,sign,paintTexture,CN} from './geom.js';
import {local} from './streets.js';
import {line} from './architecture.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const cushion=new RoundedBoxGeometry(1,1,1,2,.16);
export function furnishings(k){
 const {b,inside:g,trim:t,r,ground,box,wall,panel,pos}=k;
 function seat(P,h,a=0,style='wood',label='坐下',c=0x66807a){
  let l=local(a,...P,h+ground);
  if(style==='sofa'){
   t.put(cushion,'chairFabric',...l(0,0,.368),.927,.221,.747,0,c,false);
   t.put(cushion,'chairFabric',...l(0,.337,.609),.956,.681,.21,[.114,a,0],c,false);
   for(let side of [-1,1]){
    t.put(cushion,'chairFabric',...l(side*.449,.001,.462),.111,.358,.666,[.046,a,.061*side],c,false);
    for(let side2 of [-1,1])t.rod('steel',l(side*.413,side2*.28,.04),l(side*.363,side2*.225,.315),.018,0xf4eee3,6,1,false)
   }
   addBox(...l(0,.322,.311),.907,.652,.178,a);addBox(...l(0,0,.254),.846,.456,.65,a)
  }else{
   let student=style==='wood',studio=style==='office',hinged=style==='lecture';
   if(studio){
    t.disk('darkMetal',...l(0,0,.257),.031,.367,a,0xffffff,8,false);
    for(let j=0;j<5;j++){
     let u=.234*Math.cos(j*TAU/5),v=.234*Math.sin(j*TAU/5);t.rod('darkMetal',l(0,0,.148),l(u,v,.093),.02,0xffffff,5,1,false);t.oval('dark',...l(u,v,.06),.032,.039,.032,a,0xffffff,5,false)
    }
   }else{
    for(let u of [-.187,.187]){
     t.rod('tint',l(u,-.19,0),l(u,-.14,.448),.015,0x535d57,6,1,false);
     t.rod('tint',l(u,.23,0),l(u,.237,.856),.016,0x4c5754,6,1,false)
    }
   }
   let mat=student?'warmWood':'tint';
   g.put(cushion,mat,...l(0,0,.439),.462,.069,.442,a,c,false);
   g.put(cushion,mat,...l(0,.215,.685),.477,studio?.479:.362,.066,[.105,a,0],c,false);
   if(studio)t.box('darkMetal',...l(0,.252,.521),.083,.21,.049,a,0xffffff,false,false);
   addBox(...l(0,0,.32),.446,.595,.439,a)
  }
  let p=l(0,-.034,.475);addSeat(...p,-a,label)
 }
 function desk(P,h,a,w,d,opts={}){
  const {height=.755,wood=true,chair=false,solid=true}=opts;
  const l=local(a,...P,h+ground);
  let m=wood?'warmWood':'tint';
  g.box(m,...l(0,0,height-.028),w,.056,d,a,opts.c||0xece7da,false,false);
  for(let u of [-1,1]){
   if(opts.slab)t.box(m,...l(u*(w*.5-.105),0,height*.5),.066,height-.041,d*.934,a,opts.c||0xdbcfb9,false,false);
   else for(let v of [-1,1])t.box('tint',...l(u*(w*.5-.083),v*(d*.5-.072),height*.5),.044,height-.044,.041,a,opts.legs||0x4a514b,false,false)
  }
  if(solid)addBox(...l(0,0,height*.5),w,height,d,a);
  if(chair)seat(point(...P,a,0,d*.5+.267),h,a,opts.style||'office',opts.label||'在桌边坐下',opts.fabric||0x576563);
  t.contact(P[0],ground+h+.01,P[1],w*1.42,d*1.64,a)
 }
 function monitor(P,h,a=0,opts={}){
  let l=local(a,...P,h+ground);
  t.box('ink',...l(0,0,.252),.041,.42,.039,a,0xffffff,false,false);
  t.box('steel',...l(0,0,.012),.255,.025,.157,a,0xffffff,false,false);
  t.box('ink',...l(0,0,.348),.595,.367,.038,a,0xffffff,false,false);
  t.box(opts.on?'lightUp':'smoked',...l(0,.021,.351),.557,.327,.009,a,opts.on?0x416f72:0x62818b,false,false);
  t.box('ink',...l(0,.312,.016),.403,.031,.153,a,0xffffff,false,false);
  t.oval('ink',...l(.276,.323,.022),.031,.022,.057,a,0xffffff,6,false);
  if(opts.on)t.label(sign('南方科技大学','SUSTECH',{ratio:4.33,pixels:384}),...l(0,.029,.368),.35,.086,a)
 }
 function foliage(P,h,scale=1){
  let l=local(0,...P,h+ground);
  g.disk('white',...l(0,0,.241*scale),.237*scale,.476*scale,0,0xe3e0cf,13,false,1.13);
  t.disk('darkMetal',...l(0,0,.477*scale),.247*scale,.016,0,0x76614d,10,false);
  let leaves=k.layer('whiteWall','trim');
  for(let j=0;j<19;j++){
    let a=j*2.398+r()*.17,phi=1.09*(1-j/20),s=scale*(.44+r()*.418),rad=.128+r()*.33;
    let center=l(.062*Math.cos(a),.062*Math.sin(a),.445*scale);
    let side=(u,v,d)=>l((.06+v*rad)*scale*Math.cos(a)-Math.sin(a)*u*scale,(.06+v*rad)*scale*Math.sin(a)+u*scale*Math.cos(a),(.444+d)*scale+s*v*.63+s*(1-phi)*.49*v);
    let A=side(0,.44,.043),B=side(0,.88,.037),C=side(0,1.12,-.047),cc=col(0x427630).multiplyScalar(.51+.81*r());
    for(let q of [-1,1])leaves.quad(center,A,B,side(q*.055,.54,-.008),cc).tri(B,C,side(q*.046,.75,-.014),cc)
  }
 }
 function bookcase(P,h,a,w,high=1.89,rows=5){
  let l=local(a,...P,h+ground);
  for(let i of [-1,1])g.box('warmWood',...l(i*w*.5,0,high*.5),.048,high,.336,a,0xf3e1d2,false,false);
  g.box('warmWood',...l(0,-.166,high*.5),w,high,.025,a,0xa28a77,false,false);addBox(...l(0,0,high*.5),w,high,.341,a);
  let colors=[0x40525c,0x916038,0x614647,0xd4d1be,0xc9c9c4,0xa44731,0x62696c,0x15524e];
  for(let j=0;j<=rows;j++){
   let z=.067+(high-.086)*j/rows;
   g.box('warmWood',...l(0,0,z),w,.038,.338,a,0xeee4d3,false,false);
   if(j===rows)break;
   let start=-w*.5+.04;
   while(start<w*.5-.121){
    let ww=.034+r()*.035,ht=.204+.094*r();
    t.box('white',...l(start+ww*.5,r()*.047,z+.019+ht*.5),ww-.003,ht,.221,a,colors[Math.floor(r()*colors.length)],false,false);
    start+=ww;
    if(r()<.063)start+=.134
   }
  }
 }
 function reception(P,h,a,w,caption='服务台',en='RECEPTION'){
  let l=local(a,...P,h+ground);
  g.box('warmWood',...l(0,0,.504),w,.977,.805,a,0xf3dfd0,true);
  g.box('white',...l(0,.032,1.024),w+.09,.079,.906,a,0xdacebe,false);
  g.box('darkMetal',...l(0,0,.071),w+.03,.139,.828,a,0x968676,false,false);
  for(let j=0;j<w-.03;j+=.057)t.box('timber',...l(j-w/2,.413,.578),.026,.818,.021,a,0xffffff,false,false);
  t.box('lamp',...l(0,.436,.162),w-.091,.029,.024,a,0xffffff,false,false);
  g.label(sign(caption,en,{ratio:5.4,pixels:768,illuminated:true}),...l(0,.447,.589),Math.min(2.63,w*.713),.407,a);
  for(let u of [-1,1]){
   let q=point(...P,a,w*.25*u,.1);monitor(q,h+1.066,a+PI);
   seat(point(...P,a,w*.25*u,-.895),h,a+PI,'office','服务台座椅',0x6d7777)
  }
 }
 function board(P,h,a,w,items,opts={}){
   let height=opts.h||2.13;
   const key='本地导视'+items.join('|');
   let mat=D.mats[key];
   if(!mat){
    const tex=paintTexture(key,1024,Math.round(1024*height/w),(ctx,W,H)=>{
     ctx.fillStyle=opts.bg||'#1b4041';ctx.fillRect(0,0,W,H);
     ctx.fillStyle=opts.accent||'#e98443';ctx.fillRect(0,0,W,H*.027);
     ctx.fillStyle='#f6f6ee';ctx.textBaseline='middle';ctx.font='550 '+Math.min(H*.108,W*.103)+'px '+CN;
     ctx.fillText(items[0],W*.086,H*.159,W*.85);
     for(let [i,s] of items.slice(1).entries()){
       let v=H*(.28+.68*i/(items.length-1)),sz=H*.558/(items.length-1);
       ctx.fillStyle='#f8ffff52';ctx.fillRect(W*.088,v,W*.824,2);
       let [h,...q]=s.split('|');
       ctx.fillStyle='#ffe6aa';ctx.font='550 '+Math.min(sz*.62,W*.068)+'px '+CN;ctx.fillText(h,W*.087,v+sz*.57,W*.166);
       ctx.fillStyle='#f6f7f0';ctx.font='450 '+Math.min(sz*.55,W*.055)+'px '+CN;ctx.fillText(q.join('  '),W*.285,v+sz*.57,W*.625)
     }
    });
    mat=standard(key,0xffffff,.37,.14,{map:tex,emissive:0xf2f7ff,emissiveIntensity:.127,emissiveMap:tex})
   }
   let l=local(a,...P,h+ground);
   g.box('steel',...l(0,0,height*.5),w+.058,height+.058,.064,a,0xffffff,true,false);
   t.label(mat,...l(0,.04,height*.5),w,height,a);
   if(opts.interact!==false)D.sensors.push({pos:l(0,.27,height*.51),label:opts.action||'查看楼层指引',action:()=>items.slice(1).map(a=>a.replaceAll('|',' ')).join('　')})
 }
 function ceiling(P,y,a,w,d,c=0xfffffa){
  const l=local(a,...P,y+ground);
  g.box('steel',...l(0,0,-.036),w+.082,.072,d+.065,a,0xffffff,false,false);
  g.box('luminaire',...l(0,0,-.081),w,.023,d,a,c,false,false)
 }
 return {seat,desk,monitor,foliage,bookcase,reception,board,ceiling}
}

