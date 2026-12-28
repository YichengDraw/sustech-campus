import {T,D,PI,signal,standard,col,TAU,rng,addBox} from '../../src/base.js';
import {Soup,sign,block} from '../../src/geom.js';
import {local,bench} from '../../src/streets.js';
import {axis} from './access.js';

// Sheet fence and open-sided, blue-framed service roof directly behind the 2024 marker.
export function canopy(b,n,a,F){
 const [x,y,z]=F(-5.48,4.58),p=local(a,x,z,y);
 b.box('tint',...p(-1.31,.19,1.106),12.31,2.5,.091,a,0xe8e9e6,true);
 for(let i=0;i<=8;i++){
  const u=-7.435+i*1.53;
  b.box('aluminium',...p(u,.179,1.127),.059,2.512,.141,a,0xb8bdbd);
  for(let h of [.47,1.92])n.box('steel',...p(u,.254,h),.014,.014,.018,a)
 }
 b.box('aluminium',...p(-1.309,.185,2.372),12.42,.065,.172,a,0xa5afaf);
 b.box('tint',...p(-1.31,.123,.18),12.3,.43,.15,a,0xb5b8b0);
 const blue=0x1f5592;
 for(let u of [-3.48,.37,4.22]){
  for(let v of [-3.38,-.12]){
   const h=v< -1?2.65:2.91;
   b.box('tint',...p(u,v,h/2-.052),.104,h+.104,.101,a,blue,true);
   b.box('steel',...p(u,v,.063),.208,.164,.203,a,0xbbb9ad);
  }
  b.beam('tint',p(u,-.12,2.327),p(u+((u<1)?1:-1),-.12,2.871),.03,.053,blue);
  b.box('steel',...p(u,-1.802,2.814),.073,.094,3.944,[-.079,a,0],0xbcbcbc)
 }
 for(let v of [-3.47,-2.31,-1.18,-.06]){
  b.box('tint',...p(.364,v,2.934+.079*v),8.224,.105,.107,a,blue)
 }
 b.box('tint',...p(.371,-1.802,2.889),8.317,.032,3.937,[-.079,a,0],0x858c94);
 addBox(...p(.36,-1.81,2.9),8.42,.16,4.03,a);
 for(let j=0;j<53;j++)n.box('aluminium',...p(-3.67+j*.155,-1.802,2.927),.025,.048,3.946,[-.079,a,0],0xc5cdd7,false,false);
 b.box('aluminium',...p(.369,.163,3.036),8.461,.075,.082,a);
 b.box('tint',...p(.369,-3.782,2.737),8.398,.112,.103,a,0x8093a0);
 // A thin surface follows the existing grass slope instead of flattening the adjacent main entrance.
 const apron=new Soup();
 for(let j=0;j<9;j++)for(let k=0;k<4;k++){
  let u=-9.42+j,v=.76+k;
  apron.quad(F(u,v,.022),F(u,v+1,.022),F(u+1,v+1,.022),F(u+1,v,.022),0xbab9af)
 }
 b.group.add(apron.toMesh('tile',false));
 for(let u of [-6.991,-3.216])bench(b,...F(u,4.116,.026),a+PI,'在二号门棚下坐一会儿');
 // A push switch and a pair of rainproof battens. Default to dusk lighting.
 const strip=standard('二号门 · 棚灯',0xfffce8,.46,.05,{emissive:0xffecbe,emissiveIntensity:0});
 for(let x of [-1.56,2.33]){
  b.box('aluminium',...p(x,-2.31,2.648),1.35,.076,.142,a);
  b.box(strip,...p(x,-2.31,2.591),1.28,.054,.112,a)
 }
 const [X,Y,Z]=p(.37,-1.736,2.448),lamp={x:X,y:Y,z:Z,intensity:11.87,radius:7.31,c:0xffecbf,live:false};
 D.lights.push(lamp);
 const switchAt=p(.37,-3.465,1.223);
 n.box('white',...switchAt,.165,.207,.097,a,0xe0e3de);
 n.box('darkMetal',...p(.37,-3.518,1.223),.119,.159,.017,a);
 const rocker=block('white',...p(.37,-3.533,1.222),.081,.114,.025,a,false);
 n.group.add(rocker);rocker.rotation.order='YXZ';
 n.label(sign('棚 灯','',{ratio:2.5,color:'#eff2da',bg:'#264b62',pixels:128}),...p(.37,-3.44,1.426),.149,.062,a+PI);
 let manual=null;
 const lit=()=>manual??(signal.night.value>.136);
 function update(){
  strip.emissiveIntensity=lit()?3.47:0;
  rocker.rotation.x=lit()?-.22:.22;
  lamp.intensity=lit()?11.87:0;
  lamp.live=manual===true
 }
 D.updates.push(update);update();
 D.sensors.push({pos:p(.37,-3.57,1.22),reach:2.08,label:()=>lit()?'关闭雨棚灯':'打开雨棚灯',action:()=>{
  manual=!lit();update();return manual?'雨棚灯已打开':'雨棚灯已关闭'
 }})
}
export function verge(n,a,F){
 const r=rng(9513),stems=new Soup();
 function tuft(u,v,h,w){
  const [x,y,z]=F(u,v),phase=r()*TAU;
  const tint=col([0x4e7428,0x698034,0x57732f,0x5b6932,0x88964a][Math.floor(5*r())]).multiplyScalar(.66+r()*.64);
  for(let i=0;i<4;i++){
   let t=phase+2.4*i,dx=Math.cos(t),dz=Math.sin(t),k=w*(.51+.87*r()),height=h*(.62+.69*r()),b=.013*r()+.006;
   stems.tri([x-dz*b,y-.012,z+dx*b],[x+dz*b,y-.012,z-dx*b],[x+k*dx,y+height,z+k*dz],tint)
  }
 }
 for(let i=0;i<890;i++){
  const u=-4.17+4.5*r(),v=6.52+.85*r()**1.76+.041*(u+1.99)**2;
  tuft(u,v,.038+.095*r(),.038+r()*.089)
 }
 for(let i=0;i<980;i++){
  const u=(i%2?11.59:-14.32)+r()*(i%2?14.61:10.21);
  tuft(u,6.763+r()*.57,.088+.116*r(),.051+.045*r())
 }
 for(let i=0;i<580;i++){
  let side=i%2?-1:1,v=-3.67-r()*42.5;
  tuft(axis(v)+side*((side===1?5.77:5.414)+.31*r()),v,.061+.148*r(),.053+r()*.055)
 }
 const m=standard('二号门 · 草叶',0xffffff,.97,.01,{side:T.DoubleSide,vertexColors:true});
 n.group.add(stems.toMesh(m,false));
 // Anchor the posts, stone and roof supports to their surroundings in low light.
 for(let u=-3.82;u<-.08;u+=.477)n.contact(...F(u,6.392+.043*(u+1.99)**2,.039),1.82,1.28,a);
 for(let u of [-14,-11.49,-8.66,-5.68,-2.57,.15,11.6,14.49,17.34,20.29,23.19,25.92]){
  n.contact(...F(u,6.268,.055),5.07,1.95,a)
 }
 for(let [u,v] of [[11.91,2.14],[13.866,2.49],[12.865,1.38],[12.83,3.83]])n.contact(...F(u,v,.059),2.66,1.54,a);
 // Connect the entry path to the tree-lined road with low plant beds.
 const add=D.extraTrees??=[];
 for(let side of [-1,1]){
  for(let j=0;j<18;j++){
   const v=-8.62-1.98*j-r()*.288,u=axis(v)+side*((side===1?6.61:6.12)+r()*.247);
   const [x,,z]=F(u,v);add.push([x,z,5,.738+r()*.378,1.18])
  }
 }
}
