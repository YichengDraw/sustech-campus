// Yidan service desk, library photo 3. The open case, annuals, navy
// banquette and the small rotating rack stand on the return by the atrium.
import * as T from 'three';
import {album} from './alumniShelf.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {PI,shift,p3,seedRand} from './kit.js';
import {tileW,tileH,CW,CH} from './catalogue.js';
export function serviceCase(k,p,a){
 const w=4.541,d=.452,h=2.359,step=(h-.153)/6;
 const q=(u,v=0)=>shift(p,a,u,v);
 // The case is open on both sides. Four banks of pastel folders behind
 // the small displays leave a clear sightline to the lights beyond.
 const divider=0x927253;
 for(let j=0;j<=6;j++){
  const x=(w-.042)*(j/6-.5),y=5.104+step*j-.009;
  k.box(q(x),5+h*.5,j%6?.029:.044,h,d,divider,'wood',a);
  k.box(q(x,.229),5+h*.5,j%6?.022:.047,h,.011,0xae8761,'wood',a);
  k.box(p,y,w,.024,d,divider,'wood',a);
  k.box(q(0,.228),y,w,.017,.009,0xb59066,'wood',a);
 }
 k.box(p,5.046,w,.092,d-.054,0x63534c,'read',a);
 k.box(p,5+h-.026,w+.02,.052,d+.037,divider,'wood',a);
 const colors=[0x699b97,0x536d7b,0x977f93,0x4e605b];
 for(const [i,j,color] of [[1,4,0],[2,4,2],[4,4,0],[1,3,1],[4,3,2],[2,2,3]]){
  let x=(w-.042)*((i+.5)/6-.5);
  let y=5.104+(j+.5)*step;
  k.box(q(x,.005),y,.716,step-.028,.026,colors[color],'read',a);
  for(let n=-5;n<=5;n++){
   let t=x+.063*n;
   k.box(q(t,.021),y,.0045,step-.032,.012,0x4d5051,'read',a);
   k.box(q(t+.029,.023),y-.088,.033,.013,.007,0xc4bca9,'read',a);
  }
 }
 k.shadow(p,5,w+.523,d+.203,a);
 k.solidBox(p,5+h*.5,w,h,d,a);
}
function paperSpines(k,p,angle){
 const rand=seedRand(15217),S=(u,v)=>shift(p,angle,u,v);
 const ink=[0x313235,0x3d494b,0x375461,0x3c2d2d,0x89674e,0x382424];
 function magazine(t,R,y,w=.166,h=.245){
  const front=(u,v=0)=>shift(t,R,u,v);
  const id=Math.floor(rand()*64),u=id%8*tileW,v=(id>>3)*tileH;
  const pp=(x,r)=>p3(front(x,.012),y+r);
  const a=pp(-w/2,0),b=pp(w/2,0),c=pp(w/2,h),d=pp(-w/2,h);
  k.box(t,y+h/2,w,h,.022,0xddd7bd,'desk',R);
  if(k.mm.boundCopy){
   const uv=[[38,251],[159,251],[159,4],[38,4]].map(([i,j])=>[(u+i)/CW,1-(v+j)/CH]);
   k.face([a,b,c,d],0xf3ede4,'boundCopy',uv);
  }else{
   k.face([a,b,c,d],0x762e21,'read');
   k.sign(front(-w*.401,.013),front(w*.401,.013),y+h*.826,.049,'南科人','#f5e5ca','',36);
   k.sign(front(-w*.366,.013),front(w*.366,.013),y+h*.669,.022,'SUSTech','#efc38b','',43);
   for(let j=0;j<9;j++){
    const s=front(-w*.4,.013),u=front((j-4)*.017,.013);
    k.rod(p3(s,y+.029),p3(u,y+.07+.06*Math.sin(j*.371)),.0014,0xd2a957,'alum');
   }
  }
 }
 for(const x of [-.224,0,.224])k.box(S(x,.019),5.483,.024,.847,.448,0x8c5c3a,'wood',angle);
 for(const v of [-.17,.22])k.box(S(0,v),5.517,.434,.859,.028,0x72472b,'wood',angle);
 for(let i=0;i<4;i++){
  const y=5.058+i*.287;
  k.box(p,y,.64,.022,.53,0x8a5934,'wood',angle);
  k.box(S(0,.268),y-.009,.644,.024,.013,0xb1774b,'wood',angle);
  k.box(S(0,.317),y+.081,.589,.006,.006,0xb1b2a8,'alum',angle);
  for(const side of [-1,1])k.box(S(side*.294,.293),y+.042,.006,.081,.068,0x72492f,'wood',angle);
  if(i<3){
   for(let j=0;j<6;j++)k.box(S(-.195+.031*j,.264),y+.123,.028,.207+rand()*.021,.053,ink[j],'read',angle);
   magazine(S(.117,.256),angle,y+.011,.157,.231);
   for(let j=0;j<7;j++){
    const z=.166-j*.048;
    for(const side of [-1,1])k.box(S(side*.126,z),y+.112,.198,.198+rand()*.032,.046,ink[(i+j+(side>0))%6],'read',angle);
   }
  }
 }
 album(k,S(-.229,.054),angle-.118,5.938);
 magazine(S(.126,.037),angle+.082,5.939,.193,.244);
 k.cyl(p,5.031,.26,.062,0x342f2b,'rubber');
 k.shadow(p,5,.959,.734,angle);
 k.solidBox(p,5.548,.651,1.083,.547,angle);
 // The periodical itself owns the interaction at the top tier.
}
export function periodicals(k){
 const p=[-200.479,-23.963],a=.324,S=(u,v)=>shift(p,a,u,v);
 const blue=0x304477;
 function pad(type,w,h,d,r){
  if(!k.geos[type])k.geos[type]=new RoundedBoxGeometry(w,h,d,2,r).scale(1/w,1/h,1/d);
 }
 pad('periodicalBack',.812,.764,.229,.046);
 pad('periodicalPad',.812,.168,.655,.042);
 const pillow=(tag,u,v,y,w,h,d,c,q=a)=>k.primitive(tag,S(u,v),5+y,w,h,d,c,'textile',q);
 k.box(p,5.129,2.354,.223,.643,0x172130,'rubber',a);
 pillow('periodicalPad',0,-.01,.233,2.42,.217,.789,0x26396a);
 for(let i=-1;i<=1;i++){
  const x=.804*i,tilt=new T.Quaternion().setFromEuler(new T.Euler(-.104,a,0,'YXZ'));
  pillow('periodicalBack',x,-.282,.747,.802,.769,.22,blue,tilt);
  pillow('periodicalPad',x,.091,.404,.801,.157,.606,i?0x365187:0x3b558c);
  const thread=0x233864;
  k.rod(p3(S(x-.353,.395),5.423),p3(S(x+.353,.395),5.423),.0031,thread,'textile');
  k.seat(S(x,.109),5,PI-a,'坐在阅览区沙发',.476);
  // Two armchairs previously selected their colours here.
  if(i!==0)k.rand();
 }
 k.shadow(p,5,2.949,1.303,a);
 k.solidBox(S(0,.016),5.248,2.416,.496,.786,a);
 k.solidBox(S(0,-.281),5.771,2.416,.724,.202,a);
 for(const [x,z,color]of [[-201.382,-22.661,0x3e5070],[-199.318,-22.914,0x9eac35]]){
  const q=[x,z];k.cyl(q,5.063,.274,.116,0x30353e,'rubber');
  k.cyl(q,5.211,.299,.343,color,'textile',false,false,'disc');
  k.cyl(q,5.387,.297,.027,color,'textile',false,false,'disc');
  k.shadow(q,5,.854,.862);
  k.solidBox(q,5.194,.534,.388,.534);
 }
 paperSpines(k,[-200.38,-22.416],.34);
}
