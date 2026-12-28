// External fittings visible at the eaves of buildings A, B and C.
// The same mounting plate takes a round radome and a shorter rectangular box.
export function junction(J,x,y,z,scale=1){
 const p=(dx,dy,dz)=>[x+scale*dx,y+scale*dy,z+scale*dz];
 const block=(id,px,py,pz,w,h,d,c)=>J.box(id,...p(px,py,pz),w*scale,h*scale,d*scale,c);
 const round=(py,r,h,c)=>J.shape('trim','cyl1_16',p(.188,py,0),[r*scale,h*scale,r*scale],c);
 block('steel',.026,-.123,.109,.049,.287,.511,0x737574);
 block('steel',.113,-.079,0,.16,.32,.073,0x94958f);
 round(.007,.118,.718,0xd6d6c9);
 for(const a of [-.28,.347])round(a,.121,.02,0xc2c3b9);
 round(-.366,.098,.03,0xbebeb4);round(-.384,.048,.021,0x545750);
 block('inside',.133,-.115,.296,.192,.337,.248,0xe6e5dd);
 block('trim',.226,-.105,.296,.024,.31,.246,0xf2f3ea);
 block('steel',.131,-.297,.296,.158,.04,.203,0x797970);
 function cable(P,col){
   for(let j=1;j<P.length;j++)J.beam('rail',p(...P[j-1]),p(...P[j]),.012*scale,col,1,6)
 }
 const loop=[[.186,-.383,.012]];
 for(let i=0;i<=10;i++){
   const a=Math.PI*i/10;
   loop.push([.178-.018*i/10,-.493-.114*Math.sin(a),.13-.118*Math.cos(a)])
 }
 loop.push([.158,-.296,.25]);
 cable(loop,0xc6c4b8);
 cable([[.156,-.306,.359],[.161,-.392,.37],[.159,-.557,.402],[.128,-.719,.387],[.082,-.796,.36],[-.026,-.857,.338],[-.235,-.876,.302]],0x9d9e95)
}
