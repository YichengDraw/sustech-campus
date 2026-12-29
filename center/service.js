// Circumferential oak veneer, ivory inset and the suspended sign observed in
// the library's 2F photograph. The individual ornaments use original artwork.
import {PI,rad,at,p3,shift,yaw,mix} from './kit.js';
const iron=0x352f2b,satin=0x81513d,milk=0xf6f0e1,brass=0xbf7853;
export function counter(k,P,rot,r){
 const A=-19*rad,B=189*rad,sides=96;
 const pt=(s,d)=>{const a=mix(A,B,s/sides);return P((r+d)*Math.cos(a),(r+d)*Math.sin(a));};
 // The closed cross-section follows the handrail in constant angular steps.
 // Vary the UV at the join where the veneer changes to a horizontal board.
 const layers=[
   [-.295,5.041,.205,5.041,0x473f32],[.205,5.041,.205,5.089,0xaea69b,'alum'],
   [.205,5.089,.292,5.089,0x5a382d],[.292,5.089,.292,5.279,satin],
   [.292,5.279,.281,5.294,milk,'.'],[.281,5.294,.163,5.294,milk,'.'],
   [.163,5.294,.163,5.747,0xffefdb,'.'],[.163,5.747,.248,5.747,0xede6d6,'.'],
   [.248,5.747,.281,5.747,0xffddbb,'lamp'],[.281,5.747,.294,5.753,0xd8c89e,'.'],
   [.294,5.753,.294,6.119,satin],[.294,6.119,.331,6.119,0x6f4937],
   [.331,6.119,.331,6.154,0x75584b],[.331,6.154,.324,6.161,0x966d4a],
   [.324,6.161,-.347,6.161,0x9b7357],[-.347,6.161,-.347,6.119,0x816040],
   [-.347,6.119,-.295,6.119,0x5f402b],[-.295,6.119,-.295,5.041,0x8d7255]
 ];
 for(let i=0;i<sides;i++){
  for(const [d0,y0,d1,y1,col,mat]of layers){
   const u=.083*i,v=u+.083;
   const points=[p3(pt(i+1,d0),y0),p3(pt(i,d0),y0),p3(pt(i,d1),y1),p3(pt(i+1,d1),y1)];
   const y=(y0-d0*.688)*.849,Y=(y1-d1*.688)*.849;
   k.face(points,col,mat==='.'?'read':mat||'veneer',[[v,y],[u,y],[u,Y],[v,Y]]);
  }
  if(i%4===0)k.barrier(pt(i,0),pt(i+4,0),5,1.158,.62);
 }
 // End cheeks and a short return make the light source invisible from the sides.
 for(const n of [0,sides]){
  const a=pt(n,-.301),b=pt(n,.296);
  k.wall(a,b,5.086,1.039,.092,satin,'wood');
  k.wall(a,b,6.118,.041,.101,0x81523a,'wood');
 }
 for(let n=0;n<54;n++){
  const u=1.641+n*(sides-3.282)/53;
  const turn=yaw(pt(u+.21,.21),pt(u-.21,.21));
  const p=pt(u,.218),tint=[0x8c251e,0x912a1d,0x94241a,0x90272b,0x852421][n%5];
  k.primitive('face',p,5.669,.088,.088,1,tint,'read',turn);
  k.primitive('circle',p,5.669,.091,.091,.110,0x641f1a,'read',turn);
  k.primitive('circle',pt(u,.221),5.669,.064,.064,.029,0xaf753f,'read',turn);
  k.box(p,5.644,.006,.198,.009,tint,'textile',turn);
  k.box(p,5.567,.018,.043,.019,tint,'textile',turn);
  for(const d of [-.008,0,.008]){
   const a=pt(u,.216),b=shift(a,turn,d+.006*Math.sin(2.29*n),.006);
   k.rod(p3(a,5.583),p3(b,5.531-.011*(n%2)),.0027,tint,'textile');
  }
  k.box(p,5.587,.028,.014,.027,0xd9a952,'alum',turn);
  k.sign(pt(u+.294,.229),pt(u-.294,.229),5.669,.034,'福','#ce9958','',46);
 }
 // A dark box profile frames two lines, a folded amber page and the arrow.
 const sign=(x,d=0)=>P(.179+x*.876,r-.355+d);
 for(const t of [-.614,.615])k.box(sign(t),8.894,.017,.932,.018,iron,'alum',rot);
 // Powder-coated perimeter and hollow lower return at the arrow end.
 for(const u of [-1,1]){
  k.box(sign(u*.936),8.199,.023,.496,.062,iron,'alum',rot);
  k.box(sign(0),8.199+u*.234,1.632,.026,.066,iron,'alum',rot);
 }
 k.box(sign(.652),8.199,.023,.473,.064,iron,'alum',rot);
 k.box(sign(-.762),8.199,.261,.443,.038,0xb35932,'read',rot);
 k.box(sign(.015),8.199,1.092,.443,.031,0xc5a983,'wood',rot);
 for(const side of [-1,1]){
  const S=(x,d=.028)=>sign(x,side*d);
  const label=(x,w,y,h,text,col)=>{
   k.sign(S(x-side*w*.5),S(x+side*w*.5),y,h,text,col,'',53);
  };
  label(.014,.628,8.245,.122,'服 务 台','#362b20');
  label(.014,.684,8.139,.074,'Service Desk','#352819');
  for(let j=0;j<4;j++){
   const a=S(-.851),b=S(-.766),c=S(-.681),y=8.168+j*.0241;
   k.rod(p3(a,y),p3(b,y+.028),.006,0xf5ebdf,'read');
   k.rod(p3(c,y),p3(b,y+.028),.006,0xf5ebdf,'read');
  }
  label(-.766,.216,8.101,.039,'LIBRARY','#ffe9db');
 }
 k.box(sign(.788),8.198,.218,.022,.061,iron,'alum',rot);
 // A bent copper arrow, seen against the atrium.
 const arrow=(x,y,u,v,r,col)=>k.rod(p3(sign(x),y),p3(sign(u),v),r,col,'alum','round');
 arrow(.891,8.383,.701,8.231,.014,0xb55c3d);
 arrow(.82,8.231,.694,8.231,.011,0xb55c3d);
 arrow(.694,8.231,.694,8.346,.011,0xb55c3d);
 const glow=P(0,r+.046);
 k.light(glow,5.676,1.76,2.473,0xffe3ba);
}
