// All dimensions here are local to the Science Building. Public first-floor
// wayfinding shows paired lifts south of M1001. The 3F plan is reconstructed
// from the public room numbers, stair positions, views and the adjacent façade.
import {axes} from '../../academic/frame.js';
import {Ground,Deck} from '../campus.js';
const PI=Math.PI;
export const Y=8.271,H=11.839,W=90.317,E=112.723;
export const hall=axes('ess3153','地球与空间科学系 E3153 报告厅',100.925,84.372,0,0,9.498,15.787);
export const board=axes('ess3152','地球与空间科学系 E3152 会议室',112.692,74.254,90,0,7.282,12.278);
export const small=axes('ess3147','地球与空间科学系 E3147 会议室',112.692,64.617,90,0,6.14,12.261);
export const opening=[97.279,71.557,99.971,80.554];
export const shaftX=97.273,shaftD=2.731,shaftW=2.532,shaftZ=[121.057,123.718];
export const shafts=shaftZ.map(z=>[shaftX-.003,z-shaftW*.5-.004,shaftX+shaftD+.007,z+shaftW*.5+.004]);
export const grey=0xe4e0d7,ink=0x263638,metal=0xa4a5a5;
export function tiledBlock(k,name,area,holes,lo,hi,color,solid=false,top){
 let pieces=[area];
 for(let [a,b,c,d]of holes){
    const next=[];
    for(let [x,z,X,Z] of pieces){
       const x0=Math.max(x,a),z0=Math.max(z,b),x1=Math.min(X,c),z1=Math.min(Z,d);
       if(x0>=x1||z0>=z1){next.push([x,z,X,Z]);continue}
       if(z0>z)next.push([x,z,X,z0]);
       if(z1<Z)next.push([x,z1,X,Z]);
       if(x0>x)next.push([x,z0,x0,z1]);
       if(x1<X)next.push([x1,z0,X,z1]);
    }
    pieces=next;
 }
 for(let p of pieces){
    k.block(name,...p,lo,hi,color,solid);
    if(top)k.floor(top,...p,hi+.001,0xfffff8,2.438,2.438)
 }
}
export function eastCore(k,base,top){
 const cut=[opening,...shafts];
 tiledBlock(k,'soffit',[89,31,113.6,143],cut,base-.32,base-.025,0x494742);
 tiledBlock(k,'matt',[90.42,32.42,112.18,141.58],[[90.29,60.624,112.6,132.605]],base-.025,16.03,0x263841,true);
 k.block('matt',90.42,32.42,112.18,141.58,16.03,top-.116,0x263841,true);
 k.block('roof',89.26,31.26,113.34,142.74,top-.134,top+.112,0xb6b4ab,true);
 // Upper service areas remain closed behind the actual room envelope.
 for(let [x,z,u,v] of [[90.337,60.625,112.721,132.573]])
   k.block('matt',x,z,u,v,15.78,16.039,0x34434c,true);
 for(let [x,z,u,v] of [[90.33,60.65,112.737,83.962],[90.342,83.96,96.002,100.392],[105.856,83.96,112.719,100.392],[90.33,100.391,112.748,132.54]])
   k.block('matt',x,z,u,v,12.121,15.796,0x28383e,true);
 tiledBlock(k,'plaster',[89.999,60.533,112.815,132.673],cut,base-.031,Y-.009,0xe1e1db,true);
 // Preserve a firm soffit everywhere outside the visitor areas.
 k.block('inside',89,31,113.6,60.614,base-.029,Y-.012,0x323839,true);
 k.block('inside',89,132.599,113.6,143,base-.029,Y-.012,0x323839,true)
}
export function lowerLanding(k,ceiling,f1,roof){
 tiledBlock(k,'matt',[97.568,111.762,112.717,132.835],shafts,-.021,ceiling,0x333936,true);
 tiledBlock(k,'matt',[90.483,101.414,112.686,141.926],shafts,f1-.002,roof,0x333e3e,true);
 tiledBlock(k,'plaster',[90.426,101.413,97.604,141.931],shafts,ceiling, f1,0xf4eee3,true);
 tiledBlock(k,'plaster',[97.58,111.75,112.713,141.931],shafts,ceiling,f1,0xf4eee3,true);
 for(let [a,b] of [[111.76,119.716],[125.061,132.821]]){
   const f=k.axis(97.568,a,97.568,b);
   f.box('plaster',f.L/2,1.977,.019,f.L,3.812,.076,0xf4eee3);
   f.box('trim',f.L/2,.17,.068,f.L,.152,.048,0x786c59)
 }
 for(let [a,b] of [[117.02,shafts[0][1]],[shafts[0][3],shafts[1][1]],[shafts[1][3],128.011]]){
   k.block('panel',97.306,a,97.615,b,Ground,ceiling,0xcea477,true)
 }
 for(let i=0;i<2;i++){
   const [x,,z]=k.world(shaftX+shaftD/2,0,shaftZ[i]);
   (k.out.lifts??=[]).push({x,z,yaw:k.worldYaw(-PI/2),width:shaftW,depth:shaftD,
    label:'理学院东翼 '+(i+1)+' 号直达梯',floorNames:['1F','3F'],levels:[Ground,Y].map(y=>k.elevation+y),interior:0xbd946e})
 }
 for(let h of [Ground,Y]){
   k.block('panel',97.287,119.013,97.62,125.746,h+3.032,h+3.635,0xdea36b);
   k.box('trim',97.28,h+3.04,122.38,.062,.072,6.739,0x837c72)
 }
}
export function upperFlight(k,tools){
 const [x0,z0,x1,z1]=opening,mid=(x0+x1)/2,w=x1-x0-.031;
 // Continue from the upper landing of the north gallery without narrowing it.
 k.block('plaster',x0,69.54,x0+.116,z1,Deck,7.924,grey,true);
 k.block('plaster',x0,69.526,x1,z0,Deck,7.925,grey,true);
 k.block('plaster',x1-.117,69.55,x1,84.163,Deck,7.926,grey,true);
 k.block('marble',x0,z1,x1,84.211,Deck-.029,Deck+.001,0xefede7,true);
 k.block('inside',x0,z1,x1,84.211,7.82,7.925,0xefede7,true);
 for(let x of [98.082,99.343])tools.downlight(x,7.817,82.537,.069);
 const landing=1.374,run=(z1-z0-landing)*.5,step=(Y-Deck)/24,pitch=run/12;
 for(let half of [0,1]){
    const top=Deck+step*12*half,start=z1-(run+landing)*half;
    for(let i=0;i<12;i++){
       const z=start-pitch*(i+.5),h=top+(i+1)*step;
       k.box('plaster',mid,(h+Deck-.041)/2,z,w-.121,h-Deck+.041,pitch+.003,0xe8e6dd);
       k.box('marble',mid,h-.019,z+.014,w-.135,.041,pitch+.031,0xeeeae1);
       for(let s of [.024,.044])k.box('trim',mid,h+.004,z+pitch/2-s,w-.17,.005,.011,0x857f74);
       if(i%3===1)k.box('glow',mid,h-.063,z+pitch/2+.003,w-.352,.016,.021,0xecdfc7);
       if(h-Deck>.383)k.collision(mid,(h+Deck-.25)*.5,z,w-.121,h-Deck-.25,pitch)
    }
    k.ramp(mid,start+.028,mid,start-run-.028,w-.113,top+.039,top+12*step+.046);
    for(let s of [-1,1]){
       const x=mid+s*(w/2-.179);
       const hand=(y,a,b,z)=>k.beam('rail',[x,y,a],[x,b,z],.029,metal,1,12);
       hand(top+.968,start,top+.968+12*step,start-run);
       hand(top+.126,start,top+.126+12*step,start-run);
       if(!half){
         const y=top+12*step;
         hand(y+.968,start-run,y+.968,start-run-landing);
         hand(y+.126,start-run,y+.126,start-run-landing)
       }
       for(let i=0;i<=4;i++)k.box('rail',x,top+.472+3*i*step,start-run*i/4,.039,.99,.041,metal,0,true)
    }
 }
 k.block('marble',x0+.086,z0+run,x1-.087,z1-run,Deck-.051,(Y+Deck)*.5+.003,0xf5eee4,true);
 for(let s of [x0+.021,x1-.031]){
   const a=k.axis(s,z0,s,z1);
   a.solid(a.L*.5,Y+.506,0,a.L,1.081,.09);
   for(let i=0;i<8;i++){
      const x=a.L*i/8,b=a.L*(i+1)/8;
      a.box('rail',x,Y+.54,0,.047,1.113,.044,metal);
      a.side('window',x+.023,b-.023,Y+.104,Y+1.066,.019,0x9ea9a6)
   }
   a.box('rail',a.L/2,Y+1.087,0,a.L+.067,.044,.092,metal);
   a.box('rail',a.L/2,Y+.088,0,a.L+.067,.084,.109,metal)
 }
 k.box('rail',mid,Y+1.087,z1,w+.068,.048,.093,metal);
 k.box('trim',mid,Y+.091,z1,w+.064,.14,.088,metal);
 k.box('window',mid,Y+.585,z1,w,1.043,.026,0xa5afaf,0,true)
}
