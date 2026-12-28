import * as T from 'three';
import {PI} from '../../center/kit.js';
import {plant} from '../../center/furniture.js';
import {child,group,ivory,ash,steel,iron,ink,jade,deck,pave,pane,fins,banner,tree,lamp,acUnit,windowWall,route,spot} from './model.js';
import {bed,hedge,bench,bins,fireplug,ceilingGrid,merchandise,register,bikes} from './street.js';
const A=.053,B=.949,F=B+3.604,H=3.267,Tp=F+5*H;
const pea=0xb6c987,dark=0x666b6d,grey=0xb3b1af;
const sl=19.319,t=-35.816;
function house(q){
 const {k}=q;
 group(k,'LMarket',()=>{
  for(let [z,Z]of [[-11.45,.034],[t,-23.427]]){
   q.block(-sl,z,sl,Z,F-.21,Tp,grey,'stucco',true);
   q.ctr(0,Tp+.068,(z+Z)/2,sl*2+.166,.173,Z-z+.107,0xbdbdb4,'stone');
   for(let side of [-1,1]){
    const f=child(q,0,side>0?Z:z,side>0?0:PI);
    const screen=(z>-12&&side>0)||(z<-20&&side<0);
    for(let j=0;j<5;j++){
     const h=F+j*H;
     f.ctr(.021,h+1.901,.049,34.107,1.527,.121,k.blend(0x586362,.242),'sash');
     f.ctr(0,h+.393,.248,34.193,1.641,.528,screen?0x797e80:0xc9c8c2,'stucco',0,true);
     f.ctr(.02,h+2.847,.219,34.178,.639,.475,screen?0x777b7c:0xd5d5cc,'stucco',0,true);
     for(let i=0;i<10;i++){
      const u=(i-4.5)*3.412;
      f.ctr(u+.426,h+1.974,.122,.42,1.716,.231,0xc0beba,'stucco');
      f.ctr(u-1.518,h+1.972,.188,.252,1.688,.366,0xb9b8b4,'stucco');
      if(k.rand()>.51)f.ctr(u-1.029,h+1.903,.124,.446,1.476,.098,0x8a9593,'alum');
     }
     group(k,'LMarketTrim',()=>{
      if(screen){
       for(let j=0;j<15;j++){
        const y=h-.819+.136*j;
        f.ctr(0,y,.528,34.203,.041,.054,0xa2a3a3,'alum');
       }
      }
      for(let i=0;i<10;i++){
       const u=(i-4.5)*3.412;
       f.ctr(u-.559,h+1.906,.166,.048,1.54,.064,0x929c9c,'alum');
       f.ctr(u,h+1.999,.167,3.396,.044,.07,0x9caaa9,'alum');
       if(screen&&i%2===0){
        f.ctr(u+.852,h+2.097,.352,.178,1.07,.587,0xa5a8a7,'alum',.143);
        f.ctr(u+.852,h+2.097,.644,.189,1.07,.037,0xe0e1de,'alum',.143);
       }
      }
     });
    }
    f.ctr(0,Tp+.269,.021,38.576,.57,.18,grey,'stucco');
    const e=child(q,side*sl,(z+Z)*.5,side*PI/2);
    for(let j=0;j<5;j++)pane(e,-2.963,F+j*H+1.897,.04,1.372,1.571,{fr:steel});
    e.ctr(0,Tp+.269,0,Z-z,.571,.172,grey,'stucco');
   }
   q.ctr(14.563,Tp+.916,.5*(z+Z),4.443,1.922,4.937,0xc2c1b8,'stucco',0,true);
  }
  q.block(9.163,-23.626,sl,-11.279,-.094,Tp,0xbbbdbd,'stucco',true);
  for(let a of [0,PI]){
   const e=child(q,a===0?sl:9.163,-17.468,a===0?PI/2:-PI/2);
   for(let j=0;j<6;j++){
    const y=B+j*H+.318;
    for(let u of [-3.166,.273,3.412])pane(e,u,y+1.75,.047,1.277,1.346,{frames:2,fr:steel,vent:.407});
   }
  }
  q.block(-sl,t,sl,-23.452,-.103,F- .164,0xa16e54,'stucco',true);
  q.block(9.91,-11.452,sl,-1.737,-.08,F,0x97644d,'stucco',true);
  q.block(-sl,-11.461,10.181,-10.843,-.106,F,0xb8b9b9,'stucco',true);
  q.ctr(14.609,B-.163,-.721,9.431,.319,3.023,0xbdb29e,'stone',0,true,true);
  const end=child(q,sl,-5.766,PI/2);
  for(let i=0;i<3;i++)pane(end,-3.972+i*3.891,B+1.772,.082,2.951,1.511,{frames:4,fr:steel});
  for(const u of [11.668,15.873])pane(q,u,B+1.597,-1.682,3.379,1.753,{frames:4,fr:steel});
  banner(q,18.77,B+1.778,-1.671,'4');
  q.ctr(10.306,B+1.797,-.109,.355,3.532,.486,0x916e52,'stucco',0,true,true);
  q.ctr(16.474,B+1.797,-.109,.351,3.532,.471,0x916e52,'stucco',0,true,true);
 });
}
function mart(q){
 const {k}=q;
 group(k,'LMarket',()=>{
  deck(q,-sl,-10.891,10.226,.852,B,0xd9d6bf,'interior',3.283,1.072);
  q.block(-sl,-10.913,-sl+.221,-.614,B,F,pea,'stucco',true);
  q.block(10.128,-10.861,10.322,-.993,B,F,pea,'stucco',true);
  for(const [x,X]of [[-sl,-16.929],[-11.321,-9.929],[-5.827,10.206]]){
   q.ctr((x+X)*.5,B+1.617,-1.064,X-x,3.312,.224,pea,'stucco',0,true,true);
  }
  windowWall(q,-16.951,-11.249,-1.075,B,2.866,-14.119,'荔园超市南门',2.348,0xb7b8af);
  windowWall(q,-9.938,-5.819,-1.071,B,2.889,-7.709,'荔园超市北门',2.023,0x859c8c);
  q.ctr(-4.566,B+3.128,-1.058,29.361,.572,.251,pea,'stucco',0,true,true);
  for(let x of [-3.739,.041,3.698])pane(q,x,B+1.679,-.908,2.937,1.264,{frames:4,fr:steel});
  for(let x of [-18.392,-10.615,-5.622,.012,5.473]){
   q.ctr(x,B+1.824,-.599,.447,3.658,.817,pea,'stucco',0,true,true);
  }
  q.ctr(-7.831,F+.053,.582,16.754,1.153,.061,dark,'alum');
  q.sign(-14.568,.661,-3.832,.661,F+.126,1.179,'天天购荔园超市','#f3f6f1');
  q.sign(-3.401,.66,.196,.66,F-.191,.316,'南科大  荔园店','#5aced2');
  q.ctr(-15.321,F+.074,.687,.757,.757,.096,0x40a382,'solid',PI*.27);
  q.sign(-15.711,.836,-14.952,.836,F+.099,.644,'◎','#dbf8e1');
  q.ctr(7.903,B+3.013,-.876,4.131,.65,.196,0x436777,'read');
  q.sign(6.161,-.751,9.704,-.751,B+3.042,.378,'荔园生活区');
  q.ctr(7.944,B+1.579,-.874,3.854,2.618,.184,0x24506a,'read');
  pane(q,7.974,B+1.296,-.738,1.944,2.478,{frames:2,fr:0x4d6268,lit:false});
  q.k.primitive('smooth',q.p(7.9,.124),B+2.731,.736,.484,.742,0xc32d24,'read');
  q.k.cyl(q.p(7.9,.124),B+2.32,.066,.301,0xd59d3d,'read');
  q.block(-sl,.771,sl,1.078,-.036,B-.006,0xc8bfb1,'stone',false,true);
  q.stairs(0,2.874,0,1.018,38.642,A,B,{edge:false,count:6,stone:0xc6b6a1});
  for(let x of [-18.969,18.96])q.rail(x,2.803,x,1.007,A,1.037,{dy:B-A,dense:true});
  q.stairs(-sl-1.969,-5.59,-sl,-5.59,10.916,A,B,{edge:false,count:6,stone:0xc6b6a1});
  fireplug(q,-18.613,.071,B);
 });
 group(k,'LMart',()=>{
  ceilingGrid(q,-18.795,-10.779,9.663,-1.131,F-.238,9,3);
  register(q,-11.247,-2.917,B);
  register(q,-5.842,-2.914,B);
  for(let x of [-17.339,-14.17,-11.103,-8.281,-4.983,-2.081,1.016,4.023,6.924])
   merchandise(q,x,-6.671,B,4.844,PI/2);
  for(let x of [-14.72,-8.632,-2.54,3.548,8.051])merchandise(q,x,-10.513,B,x<7?5.418:2.82,0,true);
  plant(k,q.p(-18.404,-2.204),B,1.414);
  spot(q,'荔园超市',-15.728,-2.221,B,-9.553,-6.025,B+1.441,'生活');
  route(q,'荔园超市南门进北门出',[-14.116,4.099,A],[[-14.119,-2.921],[-14.132,-3.769],[-7.71,-3.763],[-7.706,3.837]],A);
  route(q,'荔园超市进货架过道',[-14.116,4.177,A],[[-14.108,-3.253],[-15.637,-3.779],[-15.646,-8.721]],B);
 });
}
export function market(L){
 const q=child(L,-7.206,25.287,PI/2),{k}=q;
 house(q);mart(q);
 group(k,'LMarketTrim',()=>{
  pave(q,-22.653,-13.067,-19.293,3.344,A,0xd4b6a3,'salmon');
  pave(q,-19.264,2.763,19.372,3.577,.041,0xcf9882);
  pave(q,-19.633,-23.363,9.132,-11.578,A,0xcfad8f);
  for(let i=0;i<3;i++){
   const x=-14.496+8.571*i;
   bed(q,x,-17.377,A,4.571,3.914,{trees:[[0,0,6.447+k.rand()*2.018,0,.734]],flowers:true});
   bench(q,x,-14.696,A,2.317,PI,'荔园4栋 · 内院');
  }
  for(let i=0;i<5;i++)tree(q,-16.262+i*7.01,-37.793,.037,6.784,1,.818);
  for(let i=0;i<3;i++)tree(q,-22.941,-15.47-i*6.796,.045,7.4,i%2,.836);
  lamp(q,9.678,3.233,.042,3.574);
  bins(q,-20.779,-12.716,A,PI);
  bikes(q,7.517,-21.482,0,626,4,A);
 });
}
