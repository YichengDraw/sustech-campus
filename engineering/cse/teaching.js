import {PI,TAU} from '../../science/kit.js';
import {Y,H,R,room,lectern,screen,colors as c} from './room.js';
import {teachingScreen} from './slides.js';

// The whiteboard turns about its horizontal axle. A 740 mm clear strip
// keeps the top or bottom rail from striking a player who walks up to it.
function whiteboard(k,g,actions,atlas){
 const K=k.root,T=k.T,mark=[2.274,Y+1.551,.786],w=1.169,h=.799;
 const pivot=new T.Group(),axis=new T.Group();
 g.add(axis);axis.position.fromArray(room.v(...mark));axis.rotation.y=room.a;axis.add(pivot);
 const [x,y,z]=mark;
 const black=0x25282b;
 for(const s of [-1,1]){
   const u=x+s*(w/2+.028);
   for(const side of [-1,1]){
      const j=z+.246*side;
      k.beam('trim',[u-.017,Y+.04,j],[u+.019,Y+.04,j],.038,0x3a3b3c,1,14);
      k.beam('cseMetal',[u,Y+.042,j],[u,Y+.109,j],.012,c.silver)
   }
   k.box('seatBase',u,Y+.102,z,.042,.044,.562,black);
   k.box('seatBase',u,Y+.853,z,.036,1.515,.039,black);
   k.beam('cseMetal',[x+s*w/2,y,z],[u+s*.037,y,z],.013,c.silver);
   k.beam('seatBase',[u+s*.021,y,z],[u+s*.049,y,z],.024,0x303039,1,12);
   k.collision(u,Y+.751,z,.042,1.493,.08);
   k.collision(u,Y+.067,z,.058,.129,.56)
 }
 k.box('seatBase',x,Y+.392,z,w+.045,.031,.044,black);
 k.box('seatBase',x,Y+.953,z+.036,w+.049,.022,.126,black);
 k.box('inside',x+.116,Y+.978,z+.051,.102,.026,.046,0x273946);
 for(const s of [-1,1]){
    k.beam('inside',[x-.102,Y+.976,z+.042+s*.02],[x-.231,Y+.976,z+.042+s*.02],.009,0xd6d6ce);
    k.beam('trim',[x-.231,Y+.976,z+.042+s*.02],[x-.257,Y+.976,z+.042+s*.02],.009,s>0?0x283745:0xa73a34)
 }
 k.collision(x,Y+.969,z+.041,w+.019,.052,.116);
 K.under(pivot,()=>{
   K.box('seatBase',0,0,0,w,h,.032,0x3e3a38);
   K.box('inside',0,0,.018,w-.035,h-.038,.005,0xefefec);
   const a=w*.5-.019,b=h*.5-.019;
   K.face('csePrint',[-a,b,-.018],[a,b,-.018],[a,-b,-.018],[-a,-b,-.018],0xffffff,atlas.board);
   for(const side of [-1,1])for(const d of [-1,1])
      K.beam('trim',[side*(a+.009),d*(b+.009),.016],[side*(a+.009),d*(b+.009),.019],.0034,0xa19d95,1,8)
 });
 const state=K.out.cseBoard={phase:0,end:0,stalled:false};
 const body={pivot,size:[w,h,.038],offset:[0,0,0],active:false,parkWhenClosed:true};
 (K.out.kinematics??=[]).push(body);
 const loc=new T.Vector3();
 let visitor;
 const clear=t=>{
    if(!visitor?.feet)return true;
    K.group.worldToLocal(loc.copy(visitor.feet));
    if(loc.y>y+.401||loc.y<Y-1.789)return true;
    const [u,v]=room.q(loc.x,loc.z);
    const depth=.021+.4*Math.abs(Math.sin(t*PI));
    return Math.hypot(Math.max(0,Math.abs(u-x)-w/2),Math.max(0,Math.abs(v-z)-depth))>.278
 };
 k.interact([x,y,z+.032],()=>state.end?'翻回空白面':'翻到最短路板书',p=>{
    visitor=p;
    if(!clear(.5))return '向后退半步，给白板留出转动空间';
    state.end=1-state.end;
    return state.end?'查看最短路板书':'合上板书面'
 },2.291);
 actions.push(dt=>{
    if(state.phase===state.end)return;
    const q=state.phase+Math.sign(state.end-state.phase)*Math.min(Math.abs(state.end-state.phase),dt*.834);
    const s=q*q*(3-2*q);
    state.stalled=!clear(s);
    if(state.stalled)return;
    state.phase=q;pivot.rotation.x=PI*s;body.active=true
 })
}
function projector(k){
 const x=screen.x,z=4.368,y=H-.247;
 k.box('trim',x,H-.012,z,.177,.026,.193,0xbec0be);
 k.beam('seatBase',[x,H-.024,z],[x,H-.2,z],.022,c.ink);
 k.box('seatBase',x,H-.184,z,.202,.021,.174,c.charcoal);
 k.box('inside',x,y,z,.381,.104,.262,0xe1e1d9);
 k.box('inside',x,y-.054,z,.349,.014,.237,0xd9d8d4);
 k.beam('trim',[x+.092,y,z-.131],[x+.092,y,z-.161],.038,c.ink,1,18);
 k.beam('inside',[x+.092,y,z-.161],[x+.092,y,z-.163],.029,0x243949,1,18);
 k.beam('beacon',[x+.092,y,z-.163],[x+.092,y,z-.164],.021,0xf3f9f9,1,16);
 for(let i=0;i<12;i++)k.box('inside',x-.153+i*.014,y,z-.132,.006,.069,.004,c.charcoal);
 for(let side of [-1,1])for(let i=0;i<5;i++)k.box('trim',x+side*.191,y+i*.012-.027,z,.003,.006,.127,c.charcoal);
 const cable=[[x,H-.04,z+.043],[x-.053,H-.113,z+.174],[x-.029,H-.19,z+.188],[x-.031,y,z+.131]];
 for(let i=1;i<cable.length;i++)k.beam('inside',cable[i-1],cable[i],.004,c.ink)
}
function stand(k,ctrl,atlas){
 const {x,z,h}=lectern,y=Y+h;
 const black=0x25272b;
 k.beam('seatBase',[x,Y+.012,z],[x,Y+.044,z],.167,black,.946,24);
 k.beam('trim',[x,Y+.045,z],[x,Y+.729,z],.022,0x384048,1,14);
 k.beam('cseMetal',[x,Y+.727,z],[x,y-.046,z],.015,c.silver,1,14);
 k.beam('seatBase',[x,Y+.702,z],[x,Y+.766,z],.029,black,1,12);
 k.box('seatBase',x-.041,Y+.729,z,.058,.022,.016,0x363539);
 k.box('seatBase',x,y-.044,z,.208,.056,.138,black);
 k.shape('seatBase','box',[x,y-.009,z],[.493,.027,.342],black,0,-.134);
 k.box('seatBase',x,y-.015,z-.167,.491,.033,.014,black);
 k.collision(x,Y+.51,z,.106,1.02,.107);
 k.collision(x,y-.032,z,.496,.082,.349);
 const v=(u,h,d)=>[x-u,y+h+.134*d,z+d];
 k.face('csePrint',v(.014,.008,-.136),v(.207,.008,-.136),v(.207,.008,.131),v(.014,.008,.131),0xffffff,atlas.note);
 k.shape('inside','box',v(-.086,.023,0),[.076,.033,.151],0x232830,0,-.134);
 for(let i=0;i<4;i++)k.shape('trim','box',v(-.086,.042,-.046+i*.031),[.055,.004,.024],i===0?0x2c998b:0x747c81,0,-.134);
 k.interact(v(-.086,.049,.021),'切换 443B 投影',ctrl.next,2.157);
 const remote=k.out.interact.at(-1);
 const use=(code)=>remote.action(code);
 const names=['切换起终点','模拟封桥','演算下一步','自动演示或暂停','回到起点','投影翻页'];
 const codes=['pair','bridge','step','play','reset','step'];
 const X=-1.661,A=Y+1.373;
 k.box('trim',X,A,.043,.592,.451,.082,0x8e9393);
 k.box('inside',X,A,.084,.564,.437,.016,c.ink);
 k.face('csePrint',[X-.268,A-.197,.095],[X+.268,A-.197,.095],[X+.268,A+.197,.095],[X-.268,A+.197,.095],0xffffff,atlas.buttons);
 for(let j=0;j<6;j++)k.interact([X+(j%2?.133:-.133),A+.127-.127*Math.floor(j/2),.103],names[j],()=>use(codes[j]),2.042);
 return remote
}
export function lesson(k,g,atlas,actions){
 const ctrl=teachingScreen(k,actions);
 projector(k);whiteboard(k,g,actions,atlas);stand(k,ctrl,atlas);
 return ctrl
}

