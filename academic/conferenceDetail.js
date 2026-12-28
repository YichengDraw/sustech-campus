// Furnishings seen in the published B101 and meeting-room photographs.
// Keep the movable props, wall geometry and precomputed desk lightmaps intact.
import {CN} from '../science/materials.js';
import {G,oriented} from './frame.js';
import {group} from './fabric.js';
import {B101} from './b101.js';
import {use} from './oRooms.js';

function tent(k,x,y,z,role){
 const uv=k.materials.sticker('B101 / '+role,168,58,(c,w,h)=>{
    c.fillStyle='#731d26';c.fillRect(0,0,w,h);c.strokeStyle='#b67856';c.lineWidth=1;c.strokeRect(3,3,w-6,h-6);
    c.fillStyle='#fff2da';c.font='640 36px '+CN;c.textAlign='center';c.textBaseline='middle';
    c.fillText(role,w*.5,h*.54,w*.87)
 });
 for(const s of [1,-1]){
    const p=(u,v)=>[x+u*s,y+v*.093,z+s*(.044-v*.044)];
    k.face('sign',p(-.136,0),p(.136,0),p(.136,1),p(-.136,1),0xffffff,uv);
    k.face('inside',p(.136,0),p(-.136,0),p(-.136,1),p(.136,1),0x7d5352)
 }
 k.box('inside',x,y+.001,z,.272,.002,.087,0x712430);
 k.box('trim',x,y+.093,z,.273,.002,.004,0xbf8d53)
}
function cup(k,x,y,z,cap=false){
 const layer=(a,b,r,m,t)=>k.beam('inside',[x,y+a,z],[x,y+b,z],r,t,m,16);
 layer(.001,.099,.033,1.25,0xeeeae0);
 layer(.002,.005,.034,1,0xbfa691);
 layer(.029,.068,.036,1.09,cap?0xc1ac8b:0xe1e2d7);
 layer(.096,.101,.043,1,0xfefdf7);
 if(cap){
   layer(.1,.106,.044,1,0xfbf9f3);
   layer(.106,.116,.041,.93,0xf9f7ef);
   k.box('inside',x,y+.117,z-.029,.013,.001,.006,0x786e62)
 }else layer(.101,.102,.037,1,0x805436)
}
function water(k,x,y,z){
 for(const [l,r,h,t,c]of [[0,.029,.014,1.07,0xb9ccc6],[.014,.031,.118,1,0xe1eae3],[.118,.031,.147,.45,0xc6d5cf],
   [.146,.014,.162,1,0xf8f9ef],[.163,.016,.176,1,0xf5f4eb],[.041,.032,.102,1,0x137366]]){
    k.beam('inside',[x,y+l,z],[x,y+h,z],r,c,t,12)
 }
 for(const h of [.018,.035,.109])k.beam('inside',[x,y+h,z],[x,y+h+.003,z],.032,0xc7dadf,1,12);
}
function tablet(k,id,x,y,z,s){
 // Table terminals mirror the room's live projector. A folding stand raises
 // the screen by 62 degrees and the USB cable turns into the desk grommet.
 const norm=Math.hypot(.075,.144),nx=.144/norm,ny=.075/norm;
 const p=(u,v,t=0)=>[x+s*(-v*.075+t*nx),y+.012+v*.144+t*ny,z-s*u];
 const dark=0x222528;
 const face=(id,a,b,c,d,t,col=0xffffff)=>k.face(id,p(a,b,t),p(c,b,t),p(c,d,t),p(a,d,t),col);
 k.box('seatBase',x-s*.076,y+.006,z,.185,.011,.27,dark);
 face('inside',-.146,0,.146,1,0,dark);
 face(id,-.135,.048,.135,.982,.0014);
 face('seatBase',.146,0,-.146,1,-.011,0x2e3134);
 for(const a of [-.146,.146]){
    k.face('trim',p(a,0,0),p(a,1,0),p(a,1,-.011),p(a,0,-.011),0x25282b);
    k.beam('trim',p(a*.64,.72,-.012),[x-.167*s,y+.012,z-a*s*.64],.007,dark,1,6);
    k.beam('trim',p(a,0,-.003),p(a,1,-.003),.006,dark,1,6)
 }
 k.beam('trim',p(-.146,1,-.004),p(.146,1,-.004),.006,dark,1,6);
 const cable=[p(-.142,.24,-.005),[x-.014*s,y+.04,z+.173*s],[x-.026*s,y+.014,z+.177*s],[x-.073*s,y+.006,z+.176*s],[x-.084*s,y+.006,z+.145*s]];
 for(let i=1;i<cable.length;i++)k.beam('seatBase',cable[i-1],cable[i],.0028,dark,1,5)
}
function table(k,room,ctrl){
 const {id,f,y,width,n,z,Z,open}=room;
 const x=f.w/2,t=y+.777,start=z+(open?.931:.169),step=(Z-.12-start)/n;
 for(const s of [-1,1]){
    const a=x+s*width/2;
    for(let j=0;j<n;j++){
       const v=start+(j+.5)*step;
       if(id===3&&j>0&&j<n-1){
          tablet(k,ctrl.id,a-s*.604,t+.003,v-.002,s);
          if(j%2===1)water(k,a-s*.343,t+.003,v-.294);
          if(j%3!==0)cup(k,a-s*.474,t+.002,v+.211,j%3===1)
       }else if(id!==3&&j>0&&j<n-1){
          if(j%2===1)cup(k,a-s*.462,t+.002,v+.231,j%3===1);
          if(j%3===2)water(k,a-s*.558,t+.004,v-.294);
          if(id===2&&j%2===0){
             k.box('inside',a-s*.743,t+.003,v-.18,.077,.005,.133,0x3c322e);
             k.box('trim',a-s*.742,t+.006,v-.18,.067,.004,.119,0x6d5d51)
          }
       }
    }
 }
 if(id===2){
    // 201 has a long, uncluttered end panel with inset power and AV plates.
    for(const dx of [-1.42,-.468,.468,1.42]){
       k.box('trim',x+dx,t+.002,Z-.724,.124,.006,.083,0x776653);
       k.box('inside',x+dx,t+.006,Z-.724,.091,.005,.067,0x241f1f);
       k.box('seatBase',x+dx,t+.01,Z-.726,.082,.004,.01,0x151414)
    }
    k.box('trim',x+1.326,t+.004,Z-1.102,.604,.008,.177,0x554e40);
    k.box('seatBase',x+1.326,t+.009,Z-1.102,.579,.006,.152,0x231f1c);
    k.box('inside',x+1.326,t+.013,Z-1.119,.554,.005,.116,0x443e36);
    k.box('trim',1.943,y+2.881,.233,.217,.042,.19,0xebe6de);
    k.shape('inside','sphere',[1.943,y+2.934,.297],[.093,.093,.084],0xe1e0d8);
    k.beam('seatBase',[1.943,y+2.947,.34],[1.958,y+2.93,.388],.054,0x302d29,.924,12);
    k.beam('inside',[1.958,y+2.93,.388],[1.961,y+2.927,.398],.034,0x142431,1,12)
 }
}
export function conferenceDetail(K,controls){
 let k=oriented(K,B101);
 group(k,'B101 · 桌签与会议用品',[0,0,B101.w,4.01],G,G+2.917,9.6,()=>{
    tent(k,2.497,G+.754,3.126,'交流席');
    tent(k,4.233,G+.754,3.126,'交流席');
    tent(k,3.108,G+.754,1.82,'主持人');
    cup(k,3.998,G+.753,1.762,true)
 },1.116);
 for(const room of use){
    const {f,y,height}=room;
    k=oriented(K,f);
    group(k,f.label+' · 会议用品',[0,0,f.w,f.d],y,y+height,6.973,()=>table(k,room,controls[room.id]),1.612)
 }
}
