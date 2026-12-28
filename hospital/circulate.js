import {yaw,PI,frame,shift,rect} from './plan.js';
function pos(f,u,y,v){let [x,z]=f.p(u,v);return [x,y,z]}
const rail=0x9f3e27, steel=0x797e7d,off=0xd2cbbb;
export function stairs(K){
 const {b}=K;
 for(let [idx,f] of b.stairs.entries()){
  let B=K.frameBox(f),top=b.floor[5],h=top+3.1;
  for(let i of [-1,1])B(i*2.363,h*.5,0,.174,h,8.136,0xc4c1b6,true,'util',true);
  B(0,h*.5,-4.034,4.63,h,.183,0xc6c2b6,true,'util',true);
  B(0,h,0,5.27,.258,8.695,0xbfbaaf,true,'util',true);
  B(0,h-.055,0,5.318,.083,8.734,0x77766e);
  for(let n=0;n<=5;n++){
   let y=b.floor[n],h=n===5?3.115:b.floor[n+1]-y;
   B(0,y+h-.53,3.974,4.81,.823,.2,n===5?0x9c9a8e:0x6f8080,true);
   K.sign(...pos(f,0,y+h-.56,4.083),f.a,3.5,.47,n===5?'屋顶施工层  /  RF':'楼梯 '+(idx?'B':'A')+'      '+(n+1)+' F','STAIRCASE    /    ACCESS');
   if(n===5)continue;
   let m=b.floor[n+1],mid=(y+m)/2;
   B(0,mid-.111,-2.808,4.577,.222,2.292,off,true);
   B(0,mid+2.238,-3.7,1.05,.1,.215,0xfffbd6,false,'light');
   K.sign(...pos(f,0,mid+1.45,-3.923),f.a,1.56,.64,'↑  '+(n===4?'RF':(n+2)+' F'),'楼层平台','#ad5836');
   for(let g of [-1,1]){
    const down=g===1,x=g*1.107,y1=down?y:mid,y2=down?mid:m;
    const z1=down?3.95:-1.68,z2=down?-1.68:3.95,N=14;
    for(let t=1;t<=N;t++){
     let yt=y1+(y2-y1)*t/N,zt=z1+(z2-z1)*(t-.5)/N;
     B(x,yt-.132,zt,2.142,.264,Math.abs(z2-z1)/N+.004,t%2?0xc4c1b8:0xbdbab2);
     B(x,yt+.006,z1+(z2-z1)*(t-.90)/N,2.09,.014,.042,t===1||t===N?0xe7bf51:0x807f78)
    }
    K.step(f,x,z1,z2,2.21,y1,y2);
    for(let dy of [.51,.998]){
     K.pipe(pos(f,g*.084,y1+dy,z1),pos(f,g*.084,y2+dy,z2),.062,dy<.9?steel:rail);
     if(dy>.9)K.pipe(pos(f,g*2.145,y1+dy,z1),pos(f,g*2.145,y2+dy,z2),.059,rail)
    }
    for(let j=0;j<=6;j++)B(g*.084,y1+(y2-y1)*j/6+.481,z1+(z2-z1)*j/6,.05,1.054,.06,steel);
   }
   B(0,mid+.51,1.147,.14,m-y+.96,5.63,0x78796f,false,'glass');
   K.solid(...pos(f,0,mid+.53,1.147),.15,m-y+1.06,5.63,f.a);
   if(n===0){
    B(-1.11,1,3.83,2.087,2,.111,0xbdb8a8,true);
    K.sign(...pos(f,-1.11,1.27,3.9),f.a,1.47,.56,'向上  →','UP','#9d4828');
    B(-1.1,.115,3.901,2.088,.226,.036,0x736d62);
   }
  }
  B(1.09,top+.54,3.888,2.16,1.081,.125,rail,true);
  K.light(...pos(f,0,top+2.62,.32),13,6);
 }
}
export function bridge(K,east){
 // Ends are normal to each facade, with the deck sloping gently to match the different grades.
 let {b}=K,a=b.landing,q=east.landing;
 const lift=east.ground-b.ground,start=a.p(0,.13),world=east.world(...q.p(0,.13)),end=b.local(...world);
 const p=a.p(0,-22),r=b.local(...east.world(...q.p(0,-17)));
 const at=t=>{
  let u=1-t;
  let h=start.map((v,i)=>v*u**3+3*p[i]*t*u*u+3*r[i]*t*t*u+end[i]*t**3);
  let [dx,dz]=start.map((v,i)=>3*(p[i]-v)*u*u+6*(r[i]-p[i])*t*u+3*(end[i]-r[i])*t*t);
  return {...frame(...h,Math.atan2(-dz,dx)),y:5+lift*t*t*(3-2*t)}
 };
 const P=(e,u,v)=>pos(e,0,e.y+v,u),N=32;
 for(let j=0;j<N;j++){
  let A=at(j/N),B=at((j+1)/N),h=Math.hypot(B.x-A.x,B.z-A.z),g=(A.y+B.y)/2;
  let x=(A.x+B.x)/2,z=(A.z+B.z)/2,a=Math.atan2(A.z-B.z,B.x-A.x);
  let deck=[A.p(0,-3.15),B.p(0,-3.15),B.p(0,3.15),A.p(0,3.15)];
  let p=[P(A,-3.15,0),P(A,3.15,0),P(B,3.15,0),P(B,-3.15,0)];
  K.quad('concrete',...p,j%3?0xddd7cc:0xd2cbc1,[0,0,0,1.842,h/3.45,1.842,h/3.45,0],true);
  K.quad('skin',P(A,-3.15,-.524),P(B,-3.15,-.524),P(B,3.15,-.524),P(A,3.15,-.524),0xb69f80);
  K.solid(x,g-.222,z,h+.27,.446,6.21,a);
  for(let i of [-1,1]){
   let u=3.09*i;
   K.quad('skin',P(A,u,-.536),P(B,u,-.536),P(B,u,.203),P(A,u,.203),0xc3ab8f);
   for(let [d,c,w] of [[.223,0xe1c5a0,.115],[.746,0x9d4527,.052],[1.243,0xf0a439,.077],[-.504,0xbda080,.13]])K.pipe(P(A,u,d),P(B,u,d),w,c);
   K.pipe(P(A,u,.104),P(A,u,1.247),.067,0x7e7970);
   K.quad('mesh',P(A,u,.215),P(B,u,.215),P(B,u,1.249),P(A,u,1.249),0x3b9077,[0,0,h/2.9,0,h/2.9,.415,0,.415]);
   let U=A.p(0,u),V=B.p(0,u);K.solid((U[0]+V[0])/2,g+.656,(U[1]+V[1])/2,Math.hypot(V[0]-U[0],V[1]-U[1])+.073,1.313,.148,a);
   if([4,11,22,28].includes(j)){
    let [X,Z]=A.p(0,u*.64);
    K.column(X,(A.y-3.95)*.5,Z,.395,A.y+3.17,0xc3b9aa,true);
    K.column(X,A.y-.764,Z,.578,.52,0x8f847a);
   }
   if(j%4===2){
    let [X,Y,Z]=P(A,u*.992,1.28);
    K.column(X,Y,Z,.085,.128,0xffddbc,false,'light');
    if(i===1)K.light(X,Y+.36,Z,18,5.7)
   }
  }
  K.pipe(P(A,-2.95,.004),P(A,2.95,.004),.018,0x615f58);
  if(j%3===0)K.pipe(P(A,0,.008),P(B,0,.008),.053,0xf8cb52)
 }
 const mid=at(.52),to=at(.98);
 K.spawn('东西楼连廊',mid.x,mid.y,mid.z,to.x,to.y+1.86,to.z);
 return at;
}
