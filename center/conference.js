// Conference furniture shown in the university's public photographs of the
// meeting on 20 Dec 2020. Use one cloth shell and sash per chair so that an
// entire seating block can draw in a few instanced batches.
import * as T from 'three';
import {PI,TAU,shift,p3,seedRand} from './kit.js';
function shell(loops,n=16){
 const a=[],t=[],uv=[];
 const pow=x=>Math.sign(x)*Math.pow(Math.abs(x),.56);
 for(let j=0;j<loops.length;j++){
  const [w,d,h,z,rise=0,fold=0]=loops[j];
  for(let i=0;i<n;i++){
   const u=i/n*TAU,x=pow(Math.cos(u)),v=pow(Math.sin(u));
   const ds=fold*Math.cos(i*PI);
   a.push((w+ds)*x,h-rise*x*x*w*w/.049284,z+(d+ds)*v);uv.push(i/n,h);
   if(j){
    const p=(j-1)*n+i,q=(j-1)*n+(i+1)%n;
    t.push(p,p+n,q, q,p+n,q+n);
   }
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(a,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(t);g.computeVertexNormals();
 return g;
}
function sash(){
 const a=[],uv=[],t=[];
 for(const sign of [-1,1]){
  const I=a.length/3;
  for(let i=0;i<6;i++){
   const step=i/5,x=.231*step;
   const z=.299-.020*Math.pow(step,2)+.016*Math.sin(.93*step*PI);
   const h=.687+.028*step;
   const w=.013+.049*step;
   a.push(sign*x,h-w,z,sign*x,h+w,z+.002);uv.push(step,0,step,1);
   if(i){const k=I+i*2;t.push(k-2,k,k+1,k+1,k-1,k-2);}
  }
  const side=a.length/3;
  a.push(.231*sign,.653,.279,.231*sign,.777,.281,.226*sign,.662,.192,.226*sign,.776,.192,.177*sign,.668,.176,.177*sign,.777,.177);
  uv.push(0,0,0,1,1,0,1,1,2,0,2,1);
  for(let q=side;q<side+4;q+=2)t.push(q,q+2,q+3,q+3,q+1,q);
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(t);g.computeVertexNormals();return g;
}
function tailor(k){
 k.geos.conferenceSkirt=shell([
  [.252,.266,.016,-.006,0,.009],[.242,.252,.114,-.005,0,.004],[.229,.231,.365,-.011,0,.003],
  [.236,.247,.401,-.01],[.232,.244,.443,-.011],[.21,.226,.454,-.011],[.008,.009,.455,-.006]
 ]);
 k.geos.conferenceBack=shell([[.221,.052,.372,.186],[.222,.047,.477,.193],[.22,.043,.628,.222],[.223,.045,.907,.256,.068],[.211,.038,.926,.257,.072],[.186,.026,.936,.257,.064],[.109,.018,.941,.258,.063],[.008,.002,.949,.258,.058],[.00001,.00001,.949,.258,0]]);
 k.geos.conferenceBow=sash();
 k.geos.sashClip=new T.TorusGeometry(.028,.004,4,14);
 const fabric=k.mm.sash=k.mm.textile.clone();fabric.side=T.DoubleSide;fabric.roughness=.45;fabric.metalness=.074;
}
function dress(k,f,u,v,turn,R,index){
 const p=f.p(u,v),a=f.a+turn;
 const front=shift(p,a,0,.308),v0=5.009;
 k.primitive('conferenceSkirt',p,v0,1,1,1,0xe4e4e3,'textile',a);
 k.primitive('conferenceBack',p,v0,1,1,1,index%3?0xf0f0f1:0xe4e3dc,'textile',a);
 k.primitive('conferenceBow',p,v0,1,1,1,index%7===4?0x193887:0x182e79,'sash',a);
 k.primitive('sashClip',front,v0+.689,1,1,1,0xdbdbe2,'steel',a);
 k.box(shift(p,a,0,.179),5.73,.358,.113,.011,0x13285b,'textile',a);
 k.solidBox(p,5.261,.452,.504,.412,a);
 k.solidBox(shift(p,a,0,.211),5.667,.439,.429,.064,a);
 k.seat(p,v0,-a,'在 201 多功能厅就座',.453);
 k.shadow(p,5.009,.737,.811,a);
}
function table(k,f,u,z,width,i){
 const deep=0x163276;
 const {ctr,p}=f;
 ctr(u,5.396,z,width,.77,.491,0x253774,'textile',0,false,true);
 ctr(u,5.767,z,width+.029,.064,.541,deep,'sash');
 for(let j=0;j<12;j++){
  ctr(u+(j-5.5)*width/12,5.37,z-.248,width*.031,.709,.031,j%3?0x19337d:0x193170,'textile',.312);
 }
 for(let j=-1;j<=1;j++){
  const x=u+width*.331*j;
  ctr(x,5.808,z-.003,.31,.013,.216,0xfffdf1,'read');
  for(let m=-1;m<=1;m++)ctr(x-.05,5.815,z-.013+m*.019,.144,.003,.004,0x948c86,'read');
  ctr(x+.077,5.822,z+.019,.011,.012,.129,i%2?0x1d3644:0x424647,'read',.417);
  const P=p(x-.221,z-.11);
  k.cyl(P,5.881,.033,.164,0xd7e0e0,'studyGlass',false,false,'round');
  k.cyl(P,5.922,.0338,.032,0xe7d0ad,'read');
  k.cyl(P,5.973,.016,.021,0xde4950,'read');
  ctr(x,5.858,z-.181,.196,.112,.009,0xead3c7,'read');
  ctr(x,5.862,z-.187,.117,.027,.004,0xb6785a,'read');
 }
}
export function conference(k,f){
 tailor(k);
 const R=seedRand(20201220),x0=10.549;
 for(let j=0;j<18;j++)for(let s of [-1,1])for(let i=0;i<10;i++){
  const u=x0+s*(.948+i*.567)+(R()-.5)*.03,v=23.328+1.083*j+(R()-.5)*.063;
  dress(k,f,u,v,(R()-.5)*.072,R,i+j);
 }
 for(let s of [-1,1])for(let i=0;i<3;i++)table(k,f,x0+s*(1.632+i*1.837),22.647,1.813,i);
}
