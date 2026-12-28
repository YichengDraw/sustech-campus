import {T,D,PI,TAU,spawn,lightDot,addBox,addSeat,standard,col,rng} from '../../src/base.js';
import {Batch,Soup,sign,place} from '../../src/geom.js';
import {boom,reader,bollard,cone} from '../kit.js';
import {frame,plot,fence,gateStone,hedge,foliage} from './landscape.js';

const blue=0x174481,yellow=0xedb428,white=0xeff1eb;
function island(G){
 const {a,b,fine,floor,fix,strip}=G;
 const y=Math.max(...[-.73,.73].flatMap(x=>[-2,0,2].map(z=>floor(x,z)[1])))+.09,m=fix(0,0,y);
 const steel=0x868d8d,al=0xc3cac9;
 b.box('white',...m(0,0,-.202),1.49,.402,4.96,a,0x999b97,true);
 b.box('tint',...m(0,0,.447),1.21,.885,1.86,a,steel,true);
 b.box('tint',...m(0,0,.123),1.29,.242,1.91,a,0x465156);
 b.box('tint',...m(0,0,.938),1.31,.112,2,a,al);
 b.box('tint',...m(0,0,2.379),1.317,.349,1.964,a,steel);
 b.box('tint',...m(0,0,2.581),1.58,.085,2.227,a,0xe1e3db);
 b.box('tint',...m(0,0,2.64),1.625,.062,2.276,a,0x565e5d);
 addBox(...m(0,0,1.699),1.218,1.92,1.895,a);
 for(const s of [-1,1]){
   b.box('glass2',...m(0,s*.92,1.597),1.183,1.222,.024,a,0xffffff,false,false);
   b.box('glass2',...m(s*.59,0,1.588),.022,1.219,1.85,a,0xffffff,false,false);
   for(let v of [-.93,.013,.93]){
     b.box('tint',...m(s*.604,v,1.594),.057,1.303,.058,a,al);
     fine.box('tint',...m(s*.643,v,1.55),.017,1.11,.033,a,0x485050,false,false)
   }
   b.box('tint',...m(s*.6,.018,1.14),.059,.041,1.84,a,0x737d81);
   fine.box('tint',...m(s*.65,.155,1.37),.036,.187,.037,a,0x323835,false,false);
   for(let v of [.04,.263])fine.box('tint',...m(s*.616,v,1.37),.094,.024,.037,a,0x343b3e,false,false);
   b.box('lamp',...m(0,s*1.013,2.376),1.262,.19,.027,a,0xfff6dc,false,false);
   b.label(sign('南方科技大学  ·  3号门','',{pixels:512,ratio:8,color:'#172f39',weight:640}),...m(0,s*1.034,2.376),1.21,.182,a+(s>0?0:PI));
   for(let i=0;i<8;i++)fine.box('tint',...m(s*.617,-.466,.363+i*.049),.025,.02,.634,a,0x52595b,false,false);
   // LED status display on the campus side, with the flat aluminium service panel above it.
   b.box('tint',...m(0,s*.952,.616),.985,.47,.057,a,0x243336);
   b.label(sign(s===1?'入校登记':'减速慢行','',{ratio:4.1,pixels:384,illuminated:true,color:'#ff5d3e'}),...m(0,s*.986,.618),.878,.334,a+(s>0?0:PI));
   const v=s*1.69;
   boom(b,m(s*.522,v,0),a,s,3.076,{stripe:s===1?0xff9f13:0xdb4b38,base:0x546063,height:1.024,maxAngle:1.49});
   bollard(b,m(-s*.571,v,0),{r:.063,h:.81,color:0x2b3437,band:yellow});
   for(let j=-3;j<=3;j++)fine.box('tint',...m(j*.206,s*2.492,-.082),.195,.168,.024,a,j%2?0x343839:yellow,false,false);
   // One surveillance camera and slanted rain hood per approach.
   const mast=-s*.533;
   fine.disk('tint',...m(mast,s*1.237,1.256),.041,2.503,a,al,8);
   fine.box('tint',...m(mast,s*1.484,2.472),.073,.063,.497,a,al);
   fine.box('tint',...m(mast,v+s*.153,2.47),.148,.104,.359,[s*.221,a,0],white);
   fine.box('tint',...m(mast,v+s*.331,2.411),.129,.074,.032,[s*.221,a,0],0x151f20);
   fine.box('tint',...m(mast,v+s*.189,2.53),.178,.014,.391,[s*.221,a,0],0xd1d5d4);
   strip(s*2.168,s*3.61,2.724,.192,0xe6e7df,.04);
   for(let i=0;i<5;i++)strip(0,s*(2.64+i*.31),1.36-i*.274,.144,yellow,.043)
 }
 // Desk, swivel chair, registration terminal and binder seen through the glass.
 fine.box('white',...m(0,.589,.994),1.17,.077,.564,a,0xd0b78c);
 fine.box('tint',...m(.058,-.357,1.141),.516,.518,.097,[.179,a,0],0x243030);
 fine.box('tint',...m(.145,.606,1.119),.075,.259,.071,a,0x32393a);
 fine.box('tint',...m(.145,.606,1.322),.52,.303,.055,a,0x1d2629);
 fine.box('lamp',...m(.145,.573,1.326),.483,.264,.009,a,0x92d8ea,false,false);
 fine.box('white',...m(-.367,.57,1.064),.263,.063,.334,a-.114,0xfdf7eb,false,false);
 fine.disk('tint',...m(-.42,.301,1.115),.044,.152,a,0x897266,8,false);
 fine.box('lamp',...m(0,0,2.197),.157,.024,.96,a,0xfffbef,false,false);
 lightDot(...m(0,.69,2.111),6.8,4.1,0xffecc2);
}
function tent(G){
 const {a,b,fine,floor,fix}=G,x=-5.529,z=.245,top=2.329,w=1.573,d=1.61;
 const y=floor(x,z)[1],m=fix(x,z,y),cloth=new Soup(),r=rng(78);
 const corners=[[-w,-d],[w,-d],[w,d],[-w,d]];
 for(let j=0;j<4;j++){
   let [u,v]=corners[j],[U,V]=corners[(j+1)%4];
   let h=y+top-floor(x+u,z+v)[1];
   b.box('tint',...floor(x+u,z+v,h*.5),.054,h,.054,a,0xb7bdb7,true);
   fine.box('tint',...floor(x+u,z+v,.088),.106,.165,.102,a,0x343f44);
   fine.rod('tint',m(u,v,top-.174),m(0,0,top+.697),.013,0xc1c6c3,8);
   for(let i=0;i<4;i++){
     const f=(t,Y=top)=>m(.964*(u+(U-u)*t),.964*(v+(V-v)*t),Y);
     fine.rod('tint',f(i/4,top-.266),f((i+1)/4,top-.081),.011,0xbcc5c2,8);
     fine.rod('tint',f(i/4,top-.081),f((i+1)/4,top-.266),.011,0xbcc5c2,8)
   }
   for(let i=0;i<18;i++){
     const at=(k,t,dy=0)=>{
       const r=k/18,fold=Math.sin(PI*r)*(.015*Math.cos(k*2.676)+.017);
       return m((u+(U-u)*r)*(1-t),(v+(V-v)*r)*(1-t),top+.806*t-.052*Math.sin(PI*t)+fold*(1-t)+dy)
     };
     for(let k=0;k<4;k++)cloth.quad(at(i,k/5),at(i+1,k/5),at(i+1,(k+1)/5),at(i,(k+1)/5),col(blue).multiplyScalar(.94+.114*r()));
     cloth.tri(at(i,.8),at(i+1,.8),m(0,0,top+.806),blue);
     cloth.quad(at(i,0),at(i+1,0),at(i+1,0,-.254),at(i,0,-.254),0x123672);
     cloth.quad(at(i,0,-.254),at(i+1,0,-.254),at(i+1,0,-.271),at(i,0,-.271),0x102855)
   }
 }
 b.group.add(cloth.toMesh(standard('三号门蓝色篷布',0xffffff,.914,.01,{side:T.DoubleSide,vertexColors:true})));
 for(const s of [-1,1])b.label(sign('南方科技大学','',{pixels:512,ratio:8,color:'#e8edf8'}),...m(0,s*(d+.012),top-.115),1.32,.192,a+(s>0?0:PI));
 // Keep the approach clear between the right-hand post and the desk.
 const xx=-6.64,f=fix(xx,z);
 fine.contact(...floor(xx,z,.031),1.498,2.996,a);
 fine.contact(...floor(-6.588,-1.092,.026),.857,.835,a);
 fine.contact(...floor(-6.592,1.454,.026),.872,.916,a);
 fine.box('tint',...f(0,-.608,.921),.219,.201,.033,[.0,a,0],0x223839,false,false);
 fine.label(sign('访客登记','',{bg:'#175353',ratio:2.91,pixels:256}),...f(0,-.629,.92),.214,.099,a+PI);
 fine.disk('white',...f(-.196,.204,.88),.038,.129,a,0xe6ddd2,8,false,1.126);
 fine.disk('tint',...f(-.196,.204,.953),.044,.018,a,0x4c4740,8,false);
 for(let i of [-1,1])for(let k of [-1,1])fine.contact(...floor(x+i*w,z+k*d,.027),.397,.361,a);
 b.box('white',...f(0,0,.784),.618,.068,1.683,a,0xc9c9b9);
 addBox(...f(0,0,.41),.597,.816,1.67,a);
 for(let i of [-1,1])for(let k of [-1,1])fine.box('tint',...f(.244*i,.77*k,.36),.038,.784,.038,a,0x555d61);
 fine.box('white',...f(.064,.467,.847),.36,.054,.257,a+.08,0xf7f4ee,false,false);
 fine.box('white',...f(.112,.391,.879),.186,.011,.015,a-.38,0x193d69,false,false);
 reader(b,f(.083,-.127,.819),a+PI/2,{height:.45});
 const seat=fix(-6.588,-1.092);
 b.box('tint',...seat(0,0,.462),.424,.074,.439,a,0x31547c);
 for(let i of [-1,1])for(let k of [-1,1])fine.box('tint',...seat(.165*i,.17*k,.211),.032,.424,.032,a,0x4e5858);
 b.box('tint',...seat(-.2,0,.657),.047,.379,.417,a,0x31547c);
 addBox(...seat(0,0,.238),.414,.471,.43,a,{group:'seat'});
 addSeat(...seat(0,0,.497),PI/2-a,'坐在值班椅上');
 b.box('lamp',...m(0,0,top+.144),1.23,.032,.088,a,0xffffff,false,false);
 lightDot(...m(0,0,top-.084),6,4,0xffebbb);
 // The fan is a physical prop with its own switch and a coast-down delay.
 const fan=fix(-6.592,1.454);
 b.disk('tint',...fan(0,0,.044),.238,.07,a,0x373e43,8);
 b.disk('tint',...fan(0,0,.591),.043,1.145,a,0x9ea8ae,8);
 addBox(...fan(0,0,.66),.221,1.342,.342,a);
 const pivot=place(new T.Group(),a+PI/2,...fan(0,0,1.237));
 fine.group.add(pivot);
 const hub=new T.Group();pivot.add(hub);
 const blades=new Batch('落地扇叶',hub);
 for(let i=0;i<3;i++){
   const r=i*TAU/3;
   blades.oval('tint',.144*Math.cos(r),.144*Math.sin(r),0,.131,.071,.013,[.217,0,r],0x7abad2,8,false)
 }
 blades.flush();
 for(let i=0;i<24;i++){
   const u=.303*Math.cos(TAU*i/24),v=.303*Math.sin(TAU*i/24);
   fine.rod('tint',fan(.079,0,1.237),fan(.028,u,1.237+v),.0034,0x485459,8,1,false);
   fine.rod('tint',fan(.028,u,1.237+v),fan(.028,.303*Math.cos(TAU*(i+1)/24),1.237+.303*Math.sin(TAU*(i+1)/24)),.0096,0x344144,8,1,false)
 }
 fine.rod('tint',fan(-.133,0,1.237),fan(.092,0,1.237),.073,0x333e40,8);
 let enabled=false,speed=0;
 D.sensors.push({pos:fan(.153,0,1.191),label:()=>enabled?'关闭电扇':'打开电扇',reach:2.25,action:()=>{enabled=!enabled;return enabled?'电扇已打开':'电扇正在停转'}});
 D.updates.push(dt=>{if(!fine.group.visible||(!enabled&&speed<.001))return;speed+=((enabled?23:0)-speed)*(1-Math.exp(-dt*2.2));hub.rotation.z-=speed*dt})
}
function laneEdges(G){
 const {a,b,fine,strip,patch,floor,xy}=G;
 const p=frame(...xy(9.22,2.442),a-.341);
 gateStone(G,3,p);
 const pilaster=p.fix(-3.508,0);
 b.box('white',...pilaster(0,0,.914),.386,1.964,.436,p.a,0xeadfc9,true);
 b.box('tint',...pilaster(0,0,1.998),.318,.209,.146,p.a,0x365c72);
 b.label(sign('P','',{ratio:1,color:'#fffffa',pixels:128}),...pilaster(0,-.078,1.999),.179,.207,p.a+PI);
 // The street-name sign runs parallel to the inner road (June 2021, node 545).
 const n=frame(...xy(5.94,-22.97),a-PI/2),at=n.fix();
 for(let s of [-1,1]){
   b.disk('white',...at(s*.713,0,.776),.036,1.56,n.a,0xebece3,8);
   addBox(...at(s*.713,0,.802),.085,1.66,.087,n.a)
 }
 b.box('tint',...at(0,0,1.696),2.042,.461,.058,n.a,0x7f867d,true);
 for(let s of [-1,1]){
   b.box('white',...at(0,s*.032,1.696),2.011,.428,.012,n.a,0xf2f2e5);
   const face=n.a+(s>0?0:PI);
   b.label(sign('明 德 路','Mingde Road',{pixels:512,ratio:3.26,color:'#343f42'}),...at(0,s*.042,1.698),1.235,.395,face);
   for(let k of [-1,1])b.label(sign(k<0?'N':'S',k<0?'北':'南',{ratio:.75,color:'#343f42',pixels:96}),...at(.8*k,s*.042,1.697),.169,.245,face)
 }
 fence(b,p.xy(-3.525,0),p.xy(-2.17,0));
 fence(b,p.xy(2.17,0),p.xy(11.21,0));
 fence(b,xy(-19,-3.83),xy(-7.09,.125));
 hedge(G,p,5.201,.36,5.78,.746,.451);
 hedge(G,p,-.07,.63,4.51,.64,.352);
 hedge(G,frame(...xy(-13.022,-1.243),a-.321),0,.085,10.13,.91,.728,804);
 hedge(G,frame(...xy(-7.991,-10.8),a+PI/2),0,-.019,14,1.228,.65,390);
 for(const s of [-1,1]){
   // Inlaid terracotta bands and the tactile stripe visible beside the kerb.
   patch(G,s*4.581,-5.655,1.446,23.817,0xe2d9c8,.021);
   for(let j=0;j<17;j++)patch(G,s*4.581,5.88-j*1.439,1.448,.182,0xd99579,.032);
   strip(s*4.561,-5.55,.201,23.766,0xe8b950,.046);
   strip(s*3.501,-4.21,.102,24.26,yellow,.034);
   for(let i=0;i<9;i++){
     let u=s*(.924+i*.306),v=s*5.219,at=floor(u,v,.049);
     let tilt=Math.atan2(floor(u+.15,v)[1]-floor(u-.15,v)[1],.30);
     b.box('white',...at,.297,.064,.338,[0,a,tilt],i%2?0x31312e:0xe7b826,false,false);
     fine.disk('tint',...floor(u,v,.085),.018,.01,a,0xa3a196,8,false)
   }
 }
 patch(G,-6.272,.239,1.976,4.316,0xe0d7c6);
 // A portable yellow fence stored off the moving lane.
 let m=G.fix(5.986,-.651);
 for(let i of [-1,1]){
   fine.box('tint',...m(0,i*.959,.076),.556,.112,.146,a,0x262d30);
   fine.box('tint',...m(0,i*.959,.599),.056,.998,.056,a,yellow)
 }
 for(let i=0;i<9;i++)fine.box('tint',...m(0,(i-4)*.198,.57),.036,.804,.045,a,yellow);
 for(let h of [.172,.929]){
   b.box('tint',...m(0,0,h),.07,.07,1.987,a,yellow);
   for(let i=-3;i<=3;i++)fine.box('tint',...m(0,i*.274,h),.074,.071,.121,a,0x303333,false,false)
 }
 addBox(...m(0,0,.52),.124,1.08,2.04,a);
 cone(b,floor(5.232,-1.236),{h:.548});cone(b,floor(-5.24,2.991),{h:.683});
 for(const dir of [-1,1]){
   const strip=frame(...xy(6.316*dir,-8.564),a+PI/2);
   hedge(G,strip,0,0,11.791,1.229,.475,dir+252)
 }
 const text=sign('SLOW','',{color:'#efece3',pixels:512,ratio:3.02,weight:700});
 // Match both crossfall and longitudinal grade for the pavement lettering.
 const u=-2.13,v=-7.68,l=floor(u,v,.041);
 const dx=Math.atan2(floor(u+1,v)[1]-floor(u-1,v)[1],2);
 const dz=Math.atan2(floor(u,v+1)[1]-floor(u,v-1)[1],2);
 const rot=new T.Quaternion().setFromEuler(new T.Euler(-dz,a,dx,'YXZ'));
 rot.multiply(new T.Quaternion().setFromEuler(new T.Euler(-PI/2,PI,0,'YXZ')));
 fine.label(text,...l,2.211,2.402,rot);
 fine.label(sign('慢行','',{color:'#efece3',pixels:384,ratio:1.86,weight:720}),...floor(u,-10.253,.042),2.134,2.392,rot)
}
export function third(parent){
 const G=plot('三号门 · 明德路口',566.037,79.264,Math.atan2(7.381,6.966));
 laneEdges(G);island(G);tent(G);foliage(G);G.finish(parent);
 spawn('三号门',...G.floor(4.732,16.592,1.662),...G.floor(2.022,.016,1.56),'校门',{desc:'从学苑大道走向明德路，蓝棚下的落地扇可以开关。'})
}
