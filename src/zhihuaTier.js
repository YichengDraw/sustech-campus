// SJ106. The width at the carpet edge and sightlines to the rear clock,
// chalk rails and right-hand grille are from the four guide photographs.
// Row centres are a fit, not a furniture survey. One continuous parabola
// controls the nosings, desk skins, sockets, chairs and their Rapier shapes.
import {D,T,clamp} from './base.js';
import {Soup,paintTexture,CN} from './geom.js';
const bend=2.104;
// The centre block starts one row behind the two wings. The centre cross
// aisle and rear door landing have a little more depth than the flanking rows.
const centers=[4.436,5.457,6.777,8.321,9.388,10.497,11.583,12.604];
const anchor=j=>centers[j];
export function amphitheatre(room,w){
 if(room.code!=='106'||room.school!=='sj'||room.interior!=='maple')return;
 const half=w*.5,b= bend/(half*half);
 // First derivative is continuous at the joints. The near face of the
 // middle bank sweeps an additional 31 cm between its ends and the peak.
 const z=x=>.308-b*x*x-.335/(1+Math.exp((3.498-Math.abs(x))*2.473));
 const yaw=x=>Math.atan((z(x-.001)-z(x+.001))*500);
 const tread=(x,j)=>anchor(j)-.322+z(clamp(x,-half,half));
 // A wing of one row is not a constant distance from the next. Project
 // both ends of the back rail onto the next desk and keep 34 mm clear
 // of its foremost edge. All dimensions are in local metres.
 function seatOffset(x,j,turn){
   const t=yaw(x),ta=t+turn;
   const close=j===2||j===4;
   let r=(close?.345:.464)+.018*Math.sin(41*turn+j+x*2.92);
   if(j+1===centers.length)return r;
   for(let n=0;n<3;n++){
     for(const dx of [-.242,0,.242]){
       const X=x+r*Math.sin(t)+.269*Math.sin(ta)+dx*Math.cos(ta);
       const Z=anchor(j)+z(x)+r*Math.cos(t)+.269*Math.cos(ta)-dx*Math.sin(ta);
       const gap=(anchor(j+1)+z(X)-Z)*Math.cos(yaw(X));
       r-=Math.max(0,.294-gap)
     }
   }
   return r
 }
 return {half,z,yaw,tread,anchor,seatOffset,aisle:4*(w-1.68)/22+.42}
}
export function steppedCarpet(q,B,curve){
 const {l,w,a,half,d,design:{rows,rise}}=q;
 const top=new Soup(),vert=new Soup(),brass=new Soup(),light=new Soup(),strip=new Soup();
 const X=half-.102,L=curve.half;
 const xs=[-X,...Array.from({length:49},(_,i)=>L*(i/24-1)),X];
 for(let j=0;j<rows;j++){
  const y=.0259+rise*j,base=j?y-rise:.003;
  const front=x=>curve.tread(x,j);
  const back=x=>j===rows-1?d-.193:curve.tread(x,j+1);
  const F=(x,u=0,h=0)=>l(x,front(x)+u,y+h);
  for(let i=1;i<xs.length;i++){
   const u=xs[i-1],v=xs[i],m=(v-u);
   const color=j%2?0x5c5b69:0x5c5b66;
   top.quad(F(v),F(u),l(u,back(u),y),l(v,back(v),y),color,m/2.16,(back(u)-front(u))/2.16,-v/2.16,front(u)/2.16);
   vert.quad(F(u),F(v),F(v,0,base-y),F(u,0,base-y),0x383744,m,y-base);
   brass.quad(F(v,.006,.0036),F(u,.006,.0036),F(u,.044,.0036),F(v,.044,.0036),0xddbc7d);
   brass.quad(F(u,.006,.0036),F(v,.006,.0036),F(v,-.003,-.021),F(u,-.003,-.021),0xad8859);
   strip.quad(F(v,.051,.003),F(u,.051,.003),F(u,.067,.003),F(v,.067,.003),0x635f60);
   if(j&&(i===1||i===xs.length-1))light.quad(F(u,-.0038,-.032),F(v,-.0038,-.032),F(v,-.0038,-.045),F(u,-.0038,-.045),0xf9b262);
  }
 }
 for(const [skin,key,solid] of [[top,'eduCarpet',true],[vert,'tint',true],[brass,'satin'],[strip,'darkMetal'],[light,'luminaire']]){
  const part=skin.toMesh(key,false,true);
  B.group.add(part);
  if(solid)D.colliders.push({mesh:part,group:'讲堂台阶'})
 }
}
// SJ106 east rear corner. The upper units are seen through smoked glass,
// with a wide top vent and short horizontal silver pulls on the four shelves.
export function avRack106(q,B){
 const {l,w,d,a,design}=q,edge=w*.5-.466,v=d-.703,base=7*design.rise+.027;
 const pos=(u,y,z)=>l(edge+u,v+z,base+y);
 const box=(m,x,y,z,W,H,L,col)=>B.box(m,...pos(x,y,z),W,H,L,a,col,false,false);
 box('tint',.022,.806,0,.601,1.516,.726,0x2a2627);
 box('tint',0,1.563,0,.685,.046,.738,0x16171a);
 box('darkMetal',0,.077,0,.684,.074,.733,0x322d2c);
 for(const z of [-.347,.347]){
  box('tint',-.315,.824,z,.089,1.486,.037,0x1f2022);
  box('satin',-.362,.834,z,.007,1.446,.009,0x7c7772);
  for(const x of [-.243,.23])box('darkMetal',x,.027,z*.87,.062,.052,.064,0x242322)
 }
 for(let j=0;j<12;j++)box('tint',.217-j*.042,1.589,0,.017,.004,.57,0x0c0c0d);
 // Recessed doors and a powder-coated side panel.
 box('tint',.02,.823,-.366,.61,1.41,.012,0x272426);
 for(let i=0;i<13;i++){
  for(let t of [0,1])box('tint',.033,.164+t*1.138+i*.012,-.373,.498,.005,.001,0x15151a)
 }
 for(const [j,y]of [.187,.268,.423,.55,.648,.774,.962,1.068,1.234,1.376,1.504].entries()){
  const plate=j===3||j===7;
  box('tint',-.304,y,0,.047,j===6?.113:.065,.62,plate?0x868483:0x343338);
  box('tint',-.305,y-.042,0,.037,.009,.647,0x848486);
  for(let t of [-1,1]){
   box('satin',-.335,y,.27*t,.026,.008,.051,0x969597);
   box('satin',-.331,y,.29*t,.021,.028,.008,0x969597)
  }
  for(let i=0;i<8;i++)box('tint',-.328,y,.019*i-.21,.002,.031,.008,0x1c1a1c);
  if(plate){
   box('tint',-.33,y,0,.006,.027,.103,0x161721);
   box('luminaire',-.334,y,.044,.002,.006,.009,0x6fd9d7)
  }else if(j%2===0)box('luminaire',-.329,y,.21,.003,.005,.007,0x63cb67)
 }
 box('tint',-.371,.819,-.292,.027,.096,.022,0x91928c);
 const key='智华 · 机柜茶玻璃';
 const glass=D.mats[key]??=new T.MeshStandardMaterial({name:key,color:0x536073,transparent:true,opacity:.216,roughness:.18,metalness:.14,depthWrite:false});
 box(glass,-.354,.821,0,.005,1.435,.648,0xffffff);
 D.colliders.push({center:pos(-.024,.791,0),size:[.698,1.582,.732],yaw:a,group:'讲堂设备柜'})
}
export function hallWordmark(positive){
 const name='智华 106 · '+(positive?'校名':'校训');
 if(D.mats[name])return D.mats[name];
 const map=paintTexture(name,1536,284,(c,w,h)=>{
  c.fillStyle='#ff8315';c.textBaseline='middle';
  c.save();c.translate(positive?118:760,positive?128:101);c.scale(positive?1.08:.943,positive?1.08:.898);
  c.beginPath();c.moveTo(-57,12);c.bezierCurveTo(-122,-18,-61,-117,39,-106);
  c.quadraticCurveTo(5,-80,12,-46);c.quadraticCurveTo(31,-96,108,-75);
  c.quadraticCurveTo(70,-65,68,-21);c.quadraticCurveTo(63,13,26,15);c.closePath();c.fill();
  c.fillRect(-43,26,98,14);c.beginPath();c.arc(7,60,39,0,Math.PI);c.strokeStyle='#f89c26';c.lineWidth=16;c.stroke();
  c.restore();
  if(positive){
   c.fillStyle='#283450';c.font='500 168px Arial,sans-serif';c.fillText('SUSTech',218,159,755);
   c.font='500 45px Arial,sans-serif';['Southern University','of Science and','Technology'].forEach((s,i)=>c.fillText(s,1000,99+i*53,520));
  }else{
   c.textAlign='center';c.font='bold 149px '+CN;c.fillStyle='#ff941f';
   c.fillText('明德求是',373,130,548);c.fillText('日新自强',1163,130,548);
   c.font='bold 69px Arial,sans-serif';c.fillText('V I R T U E    |    T R U T H    |    A D V A N C E',768,239,1328)
  }
 });
 return D.mats[name]=new T.MeshStandardMaterial({map,alphaTest:.265,roughness:.456,name,emissiveMap:map,emissive:positive?0x847460:0xfbe7e3});
}
