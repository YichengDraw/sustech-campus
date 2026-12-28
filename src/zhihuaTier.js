// SJ106. The width at the carpet edge and sightlines to the rear clock,
// chalk rails and right-hand grille are from the four guide photographs.
// Row centres are a fit, not a furniture survey. One continuous parabola
// controls the nosings, desk skins, sockets, chairs and their Rapier shapes.
import {D,T,clamp} from './base.js';
import {Soup,paintTexture,CN} from './geom.js';
const bend=2.104;
// The centre block starts one row behind the two wings. The centre cross
// aisle and rear door landing have a little more depth than the flanking rows.
const centers=[4.447,5.493,6.631,8.232,9.257,10.306,11.359,12.473];
const anchor=j=>centers[j];
export function amphitheatre(room,w){
 if(room.code!=='106'||room.school!=='sj'||room.interior!=='maple')return;
 const half=w*.5,b= bend/(half*half);
 // First derivative is continuous at the joints. The near face of the
 // middle bank sweeps an additional 31 cm between its ends and the peak.
 const z=x=>-b*x*x+.296/(1+.34*x*x)-.234*Math.exp(-.514*(Math.abs(x)-3.36)**2);
 const yaw=x=>Math.atan((z(x-.001)-z(x+.001))*500);
 const tread=(x,j)=>anchor(j)-.322+z(clamp(x,-half,half));
 // A wing of one row is not a constant distance from the next. Project
 // both ends of the back rail onto the next desk and keep 34 mm clear
 // of its foremost edge. All dimensions are in local metres.
 function seatOffset(x,j,turn){
   const t=yaw(x),ta=t+turn;
   let r=.492+.013*Math.sin(41*turn+j);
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
const raisedMesh=new WeakMap();
const lowArms=new WeakMap();
export function highBack(g,low=false){
 const cache=low?lowArms:raisedMesh;let tall=cache.get(g);
 if(!tall){
  tall=g.clone();
  const pos=tall.attributes.position;
  for(let i=0;i<pos.count;i++){
   const y=pos.getY(i);
   // The 106 chairs have lower armrests. The front of the arm clears the
   // under-table shelf even on the narrow ends of the rear terraces.
   if(y>.586&&y<.656&&pos.getZ(i)<.124)pos.setY(i,y-.061);
   else if(!low&&y>.644)pos.setY(i,y+.434*(y-.644))
  }
  tall.computeBoundingSphere();tall.name=g.name+' · 高背';
  cache.set(g,tall)
 }
 return tall
}
export function waterStation(q,B){
 const {l,w,h,d,a,design}=q,edge=w*.5-.441,v=d-.805,base=7*design.rise+.027;
 const box=(m,x,y,z,W,H,L,col)=>B.box(m,...l(edge+x,v+z,base+y),W,H,L,a,col,false,false);
 box('tint',0,.904,0,.606,1.804,.817,0x3c3738);
 box('satin',-.327,1.345,0,.056,.867,.739,0x242327);
 box('enamel',-.366,.43,0,.134,.783,.767,0x302f32);
 box('satin',-.393,.892,0,.177,.066,.791,0xb8b1ac);
 box('satin',-.343,1.44,0,.096,.163,.762,0xa8aca9);
 for(const m of [-1,1]){
  box('satin',-.368,1.206,m*.36,.107,.531,.029,0x989695);
  box('enamel',-.381,1.427,m*.121,.024,.086,.095,m>0?0x805656:0x55768a);
  box('alloy',-.417,1.303,m*.121,.105,.042,.035,0xb2b4b7);
  box('alloy',-.452,1.257,m*.121,.033,.087,.035,0xb2b4b7)
 }
 for(let i=0;i<6;i++)box('darkMetal',-.413,.273+i*.03,.102,.043,.011,.286,0xb2b4b7);
 const pos=l(edge-.069,v,base+.89);
 D.colliders.push({center:pos,size:[.709,1.78,.826],yaw:a,group:'饮水机'})
}
export function hallWordmark(positive){
 const name='智华 106 · '+(positive?'校名':'校训');
 if(D.mats[name])return D.mats[name];
 const map=paintTexture(name,1536,284,(c,w,h)=>{
  c.fillStyle='#f3821f';c.textBaseline='middle';
  c.save();c.translate(positive?118:760,positive?128:101);c.scale(positive?1.08:.943,positive?1.08:.898);
  c.beginPath();c.moveTo(-57,12);c.bezierCurveTo(-122,-18,-61,-117,39,-106);
  c.quadraticCurveTo(5,-80,12,-46);c.quadraticCurveTo(31,-96,108,-75);
  c.quadraticCurveTo(70,-65,68,-21);c.quadraticCurveTo(63,13,26,15);c.closePath();c.fill();
  c.fillRect(-43,26,98,14);c.beginPath();c.arc(7,60,39,0,Math.PI);c.strokeStyle='#f89c26';c.lineWidth=16;c.stroke();
  c.restore();
  if(positive){
   c.fillStyle='#24324e';c.font='bold 159px Arial,sans-serif';c.fillText('SUSTech',236,159,744);
   c.font='500 45px Arial,sans-serif';['Southern University','of Science and','Technology'].forEach((s,i)=>c.fillText(s,1000,99+i*53,520));
  }else{
   c.textAlign='center';c.font='bold 149px '+CN;c.fillStyle='#ff941f';
   c.fillText('明德求是',373,130,548);c.fillText('日新自强',1163,130,548);
   c.font='bold 69px Arial,sans-serif';c.fillText('V I R T U E    |    T R U T H    |    A D V A N C E',768,239,1328)
  }
 });
 return D.mats[name]=new T.MeshStandardMaterial({map,alphaTest:.265,roughness:.456,name,emissiveMap:map,emissive:positive?0x766351:0xdfbd97});
}
