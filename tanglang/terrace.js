import {frame} from '../gym/frame.js';
import {PI,distance,at,yaw,edgeLoop,seedRand,contains} from '../center/kit.js';
import south from './south.json';
const soil=0x464e3a,base=0xcac4b4,curb=0x9a9a94,steel=0x939a98,white=0xe1dcd1;
const wY=20.928,eY=20.842;

function fittings(g){
 g.box(0,.136,0,3.189,.272,1.748,0x767570);
 g.box(0,.648,0,2.882,1.109,1.459,0xb7bbba);
 g.box(0,1.176,0,2.956,.149,1.557,0xc8cbc8);
 for(let i of [-1,1]){
  const x=i*.667;
  g.bar([x,1.239,0],[x,1.317,0],.532,0x495051,11,.01,true);
  g.bar([x,1.313,0],[x,1.354,0],.134,0xa0a6a8,8,0,true);
  for(let j=-2;j<=2;j++)g.box(x+j*.157,1.322,0,.033,.021,.812,0x879190);
  g.box(0,.751,i*.753,2.689,.541,.032,0x65706f);
  for(let j=0;j<4;j++)g.box(0,.549+j*.137,i*.787,2.642,.037,.033,steel);
 }
}
function residentialDetails(city,f){
 const {k}=city;
 const near=city.near('朗麓屋顶机房与管道',f.p(-399,122),453);
 for(let j of [691,695,693,689,684]){
  const shape=south[j],ring=f.q(shape),y=wY+44.853;
  const rd=seedRand(j*17);
  for(let i=0;i<shape.length;i++){
   const a=shape[i],b=shape[(i+1)%shape.length],L=distance(a,b);
   if(L<13.18)continue;
   const offset=contains(shape,at(a,b,.5,1))?1:-1;
   const g=frame(k,f.p(...at(a,b,.5,0)),yaw(f.p(...a),f.p(...b)));
   for(let q=0,n=Math.max(1,Math.floor(L/11.4));q<n;q++){
    const u=L*((q+.566)/n-.5),v=(2.548+1.807*rd())*offset;
    if(!contains(ring,g.p(u,v)))continue;
    city.instance('冷却机组',fittings,g,u,y+.113,v,1.14,.987,1.073,222);
   }
   city.box(g,0,y+.083,1.59*offset,L-.368,.132,.152,steel,0,near);
   for(let q=0,n=Math.round(L/6.21);q<n;q++){
    const u=L*((q+.29)/n-.5),v=-.706*offset;
    for(let h=1;h<=11;h++){
     if(rd()<.443)continue;
     const level=wY+9.144+(h-.84)*3.248;
     city.box(g,u,level,v,.979,.594,.553,0xadb6b2,0,near);
     city.box(g,u,level,v-.302*offset,.741,.422,.064,0x647071,0,near);
    }
   }
  }
 }
}

export function terraceGrounds(city,f){
 const {k}=city;
 city.zone('南缘绿化',f.p(-119,132),674);
 const rand=seedRand(81677);
 const tree=(u,v,b,h,type=Math.floor(rand()*4),width=.933)=>{
  const [x,z]=f.p(u,v);k.extraTrees.push([x,z,type,h,width,b+k.ground,false]);
 };
 const bed=(u,v,w,d,b,rot=.0)=>{
  f.ctr(u,b+.147,v,w,.306,d,0xb4af9f,'stone',rot);
  f.ctr(u,b+.327,v,w-.138,.119,d-.136,soil,'solid',rot);
  k.solidBox(f.p(u,v),b+.162,w,.312,d,f.a+rot);
  const n=Math.ceil(w/2.537);
  for(let j=0;j<n;j++){
   const x=w*((j+.5)/n-.5),U=u+Math.cos(rot)*x,V=v-Math.sin(rot)*x;
   tree(U,V,b+.267,.74+.43*rand(),5,1.673);
   if(j%4===1)tree(U,V,b+.281,4.734+2.266*rand());
  }
 };
 for(let x of [-610,-569,-473,-441,-391,-367,-334])bed(x,82.935,14.3,1.852,wY);
 for(let x of [-327.14,-405.994,-500.776,-517.333]){
  for(let j=0;j<4;j++)bed(x,108.416+j*23.954,13.931,2.144,wY,PI*.5);
 }
 // Two courtyards between the orange-and-white slab blocks.
 for(let x of [-367.413,-445.519]){
  for(let j=0;j<10;j++){
   const z=x<-390?140.772:132.265;
   tree(x+(rand()-.5)*31.65,z+(rand()-.5)*11.01,wY,4.56+2.264*rand());
  }
 }
 for(let i=0;i<23;i++){
  const u=-107.37+i*15.427,v=(u<0?193.909:u<140?188.44-.103*u:201.87-.278*u);
  if(i===5||i===6||i===13)continue;
  if(contains(south.east,[u,v]))bed(u,v,10.27,1.883,eY,u<0?0:u<140?.103:.278);
 }
 for(let i=0;i<18;i++){
  const u=-105.518+19.453*i,v=u<0?282.-.216*u:272.34-.345*u;
  if(contains(south.east,[u,v]))tree(u,v,eY,5.41+rand()*2.42);
 }
 // Front of the east block. The elevated shopping centre and green street
 // strip are visible through the windows of passing trains.
 for(let i=0;i<8;i++)bed(118.326+18.963*i,81.807+.218*i,11.265,1.789,.017,-.014);
 for(let [x,X] of [[-154.218,-62.126],[-47.821,32.788],[43.618,69.829]]){
  const n=Math.round((X-x)/18.2);
  for(let i=0;i<n;i++){
   const u=x+(X-x)*(i+.5)/n;
   const w=(X-x)/n-2.08;
   let cut=[[u-w*.5,u+w*.5]];
   for(let gate of [-68.064,2.938]){
    cut=cut.flatMap(([a,b])=>[[a,Math.min(b,gate-2.45)],[Math.max(a,gate+2.45),b]]).filter(([a,b])=>b-a>.82);
   }
   for(let [a,b]of cut)bed((a+b)*.5,79.31+.00684*(a+b)*.5,b-a,2.073,.023,-.00684);
  }
 }
 for(let j=0;j<16;j++){
  const u=-288.463+6.333*j,z=85.617;
  if(Math.abs(u+244.262)<7.7)continue;
  tree(u,z,.031,4.624+rand()*2.997);
  tree(u-1.246,z,.024,1.269+rand()*.683,5,1.484);
 }
 // Retained planting along the school playground and the station link.
 for(let j=0;j<18;j++)tree(-292+j*6.193,224.421,12.461,4.262+rand()*1.783);
 residentialDetails(city,f);
}
