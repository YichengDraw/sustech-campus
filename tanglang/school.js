// The public-facing school block contains no classrooms or student data.
// The yard and annex are above the sloping terrain, as in the public aerial
// view. Field positions and the street side follow the OSM polygons.
import {frame} from '../gym/frame.js';
import {edgeLoop,distance,PI,at,yaw} from '../center/kit.js';
import {guide} from './line.js';
import p from './south.json';
const white=0xe7e5d9,stone=0xd1cdbf,base=0xa29e92,dark=0x485b60,sill=0x8b9895,coral=0x914e38;
const chalk=0xf2edd7,y=12.461;
function schoolBlock(city,f,j,h,bottom,n,c){
 const {k}=city,ring=f.q(p[j]),origin=ring.reduce(([x,z],a)=>[x+a[0]/ring.length,z+a[1]/ring.length],[0,0]);
 city.include('614006'+j,h,ring,origin);
 const near=city.near('二实 · 外立面 '+j,origin,414);
 const side=city.wall(ring,bottom,h,n,5,white,{pitch:2.481,cap:c,select:(a,b)=>{
  const l=distance(a,b);return l>7.59?{mode:4,pitch:1.848,col:0x899999}:{mode:0};
 }});
 const H=(h-bottom)/n;
 city.band(ring,h-.161,h+.673,1.014,white,.941);
 edgeLoop(side,(a,b)=>{
  const L=distance(a,b);
  if(L<2.48)return;
  for(let i=0;i<n;i++){
   const u=H*i+bottom;
   city.strip(a,b,u-.242,u+1.054,.774,white,.671);
   city.strip(a,b,u+1.049,u+1.137,.76,sill,.733,0,near);
   if(i>0)city.strip(a,b,u-.556,u-.293,.352,stone,.293,0,near);
  }
  const count=Math.max(1,Math.round(L/7.455));
  for(let i=0;i<count;i++)city.pier(a,b,i/count,bottom,h,.517,.486,stringer(i),0,near);
  if(L>17){
   const v=frame(k,at(a,b,.511),yaw(a,b));
   city.box(v,0,h+1.516,-2.854,7.216,2.891,4.489,stone);
   city.box(v,0,h+2.995,-2.854,7.672,.266,4.994,white);
   city.box(v,0,h+1.517,-.575,5.191,1.451,.103,dark,0,near);
  }
 });
}
const stringer=i=>i%3?0xe1decd:0xd1cbc2;
function pitches(city,f){
 const {k}=city;
 const publicEdge=f.q([[-298.143,118.942],[-264.114,133.781],[-180.794,143.473],[-178.517,227.086],[-297.58,227.139]]);
 city.include('schoolFields',y,publicEdge,f.p(-237,184));
 city.wall(publicEdge,-.312,y-.248,2,8,0xb3aca2,{close:false,pitch:4.82});
 k.slab(publicEdge,y,.263,0xb89170,'slabs',[],{uv:.181,edge:white});
 const fence=(a,b,h)=>{
  const n=Math.ceil(distance(a,b)/3.019);
  k.panel(a,b,h+.078,h+.078,h+2.726,h+2.726,0x6c918e,'smoke');
  for(let i=0;i<n;i++)k.box(at(a,b,i/n),h+1.374,.065,2.748,.089,0x547777,'shaft',yaw(a,b));
  k.wall(a,b,h+2.648,.065,.078,dark,'shaft');
  k.barrier(a,b,h,2.697,.074);
 };
 edgeLoop(publicEdge,(a,b)=>fence(a,b,y));
 const paint=(g,u,z,x,Z,w=.099,c=chalk)=>g.beam(u,y+.118,z,x,y+.118,Z,w*.54,c,'shaft','block');
 for(let j of [557,558,559,560,561]){
  const shape=f.q(p[j]),a=shape[0],b=shape[1],d=shape[3];
  const A=distance(a,b)>distance(a,d);
  const u=A?b:d,v=A?d:b,w=distance(a,u),depth=distance(a,v);
  const g=frame(k,at(a,shape[2],.5),yaw(a,u));
  const ah=w*.5-.418,bh=depth*.5-.417;
  g.ctr(0,y+.048,0,w,.093,depth,j===557?0x42845e:j>559?0x438d81:0x4a8994,'solid');
  if(j===557)for(let q=-5;q<=5;q+=2)g.ctr(q*w/11,y+.096,0,w/11,.009,depth,0x539662,'solid');
  paint(g,0,-bh,0,bh);
  const arc=(x,z,r,start,stop)=>{
   for(let q=0;q<24;q++){
    const a=start+q*(stop-start)/24,b=start+(q+1)*(stop-start)/24;
    paint(g,x+Math.cos(a)*r,z+Math.sin(a)*r,x+Math.cos(b)*r,z+Math.sin(b)*r,.076);
   }
  };
  arc(0,0,j===557?3.63:1.586,0,2*PI);
  for(let s of [-1,1]){
   paint(g,-ah,s*bh,ah,s*bh);paint(g,s*ah,-bh,s*ah,bh);
   if(j===557){
    paint(g,s*(ah-6.162),-6.8,s*(ah-6.162),6.8);
    for(let u of [-1,1])paint(g,s*(ah-6.162),u*6.8,s*ah,u*6.8);
    for(let u of [-1,1])g.posts(s*ah,2.81*u,y+.112,y+2.211,.051,white,false);
    g.beam(s*ah,y+2.21,-2.81,s*ah,y+2.21,2.81,.064,white);
   }else if(j<560){
    g.ctr(s*(ah-2.663),y+.098,0,5.212,.011,4.673,0xba6650,'solid');
    arc(s*(ah-1.524),0,5.995,s<0?-.5*PI:.5*PI,s<0?.5*PI:1.5*PI);
    g.posts(s*(ah+.069),0,y+.1,y+3.349,.076,base,false);
    g.ctr(s*(ah-1.164),y+3.517,0,.084,1.022,1.781,white,'solid');
    g.beam(s*ah,y+3.315,0,s*(ah-1.163),y+3.325,0,.075,sill);
   }
  }
 }
}
function grounds(city,f){
 const {k}=city;
 city.zone('二实 · 街面',f.p(-227,98),316);
 const entry=-244.262;
 for(let [x,X] of [[-297.457,entry-4.839],[entry+4.839,-174.186]]){
  f.ctr((x+X)/2,.482,80.175,X-x,.969,.458,0xb5b8b4,'stone',0,true,true);
  const n=Math.ceil((X-x)/3.72);
  for(let j=0;j<=n;j++)f.ctr(x+j*(X-x)/n,1.285,80.175,.173,2.63,.218,sill,'shaft');
  f.ctr((x+X)*.5,2.482,80.175,X-x,.081,.127,dark,'shaft');
  const count=Math.ceil((X-x)/.25);
  for(let j=1;j<count;j++)f.ctr(x+j*(X-x)/count,1.717,80.175,.044,1.607,.046,dark,'shaft');
  k.barrier(f.p(x,80.175),f.p(X,80.175),.626,1.974,.123);
 }
 f.wall(entry-4.83,80.198,entry+4.83,80.198,.055,2.269,.182,dark,'shaft');
 f.ctr(entry,3.083,80.327,13.548,.579,3.846,white,'solid',0,true,true);
 for(let s of [-1,1])f.posts(entry+s*5.617,80.262,0,2.849,.221,0xd3cebe,true);
 const x=-216.007,z=79.032;
 f.ctr(x,1.059,z,28.672,2.277,.847,0x9d5d4d,'stone',0,true,true);
 f.ctr(x,2.256,z,28.892,.147,1.101,white,'shaft',0,true);
 f.sign(x+12.942,z-.443,x-12.942,z-.443,1.316,1.192,'南方科技大学教育集团（南山）第二实验学校','#fff5ce','#9d5d4d');
 f.sign(x+11.61,z-.446,x-11.61,z-.446,.544,.354,'SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY','#fff7da','#9d5d4d',28);
 f.deck(-298.281,71.518,-183.169,79.327,.092,0xc4bcae,'slabs',.093,[],{uv:.207});
 for(let i=0;i<14;i++){
  const u=-291.419+i*7.922;
  if(Math.abs(u-entry)<6||Math.abs(u-x)<16)continue;
  const p=f.p(u,77.917);k.extraTrees.push([p[0],p[1],i%4,5.693+i%3*.264,.887,k.ground+.086,false]);
 }
 f.spawn('南科大第二实验学校 · 留仙大道',-226.791,72.583,.097,-234.198,89.313,4.819);
 guide(k,f,'二实 沿留仙大道',[[-289.992,74.638,.106],[-231.09,74.648],[-184.431,74.659,.106]]);
}
export function rampBridge(city,f){
 const {k}=city;
 city.zone('二实 · 校舍',f.p(-227,121),352);
 schoolBlock(city,f,554,23.816,-.493,6,0xbfc0b8);
 schoolBlock(city,f,628,24.216,12.426,3,base);
 schoolBlock(city,f,631,22.987,12.437,3,base);
 schoolBlock(city,f,634,20.091,12.456,2,base);
 pitches(city,f);grounds(city,f);
}
