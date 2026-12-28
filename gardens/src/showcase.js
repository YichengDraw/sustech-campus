import {clothLip} from './canopy.js';
// Details measured against the Joy Highland exterior and interior on
// General Affairs 2022, p.17. The photo is not used as a texture.
import * as T from 'three';
import {PI,TAU,seedRand} from '../../center/kit.js';
import {shrubs} from './foliage.js';
import {prunedTree} from './forks.js';
import {child,GX,group,ivory,steel,iron,ink,pave,awning,tree} from './model.js';

export function lawnFront(f,B,pier){
 const {k}=f;
 // A dark, one-sided solar film on the outside keeps views from the tables open.
 k.mm.canopyFilm??=new T.MeshStandardMaterial({transparent:true,opacity:.872,roughness:.218,metalness:.224,envMapIntensity:.096,depthWrite:false,side:T.FrontSide});
 for(let j=0;j<pier.length-1;j++){
  const a=pier[j]+.047,b=pier[j+1]-.047,w=b-a,x=(a+b)*.5,d=1.662+(j%3)*.143,h=B+3.84,dy=.537+(j%3)*.056;
  awning(f,x,h,9.138,w,d,0xce5334,dy);
  clothLip(f,a,b,9.139+d,h-dy-.261,d,GX+.039);
  f.ctr(x,h-dy-.023,9.138+d,w-.006,.091,.053,0xf5ede2,'alum');
  f.ctr(x,h-dy-.164,9.139+d,w-.012,.194,.042,0xc95633,'shadeCanvas');
  for(let k0=1;k0<4;k0++)f.ctr(x+w*(k0*.25-.5),h-dy-.167,9.164+d,.013,.188,.009,0xa94b30,'read');
  f.ctr(x,h+.026,9.138,w+.055,.098,.182,0x766955,'alum');
  for(let s of [-1,1])f.ctr(x+s*(w/2-.081),h-.026,9.349,.153,.175,.378,0x6b7370,'steel');
  const tint=(x,X,l,r)=>{
   k.face([f.pt(x,l,9.077),f.pt(X,l,9.077),f.pt(X,r,9.077),f.pt(x,r,9.077)],0x21291c,'canopyFilm');
  };
  if(j===1){
   tint(a+.42,x-1.013,B+.103,B+3.282);tint(x+1.013,b-.42,B+.103,B+3.282);
   tint(x-1.013,x+1.013,B+2.474,B+3.282);
   for(let s of [-1,1]){
    f.ctr(x+s*1.056,B+1.338,9.143,.126,2.671,.147,ink,'alum');
    f.ctr(x+s*1.787,B+1.809,9.124,1.385,.079,.123,ink,'alum');
   }
  }else if(j!==0){
   tint(a+.42,b-.42,B+.714,B+3.292);
   f.ctr(x,B+.67,9.167,w-.791,.082,.238,0xb8b4aa,'stone');
  }
 }
 for(let door of k.doors.filter(d=>d.label==='欣园餐厅草坪门'||d.label==='欣园餐厅东门')){
  for(const m of door.pivot.children)if(m.material?.transparent){
   const east=door.label==='欣园餐厅东门';
   m.material.color.setHex(east?0x99b6bc:0x354440);
   m.material.opacity=east?.373:.768;m.material.envMapIntensity=east?.681:.339;
  }else if(m.material)m.material.color.setHex(0x252b2a);
 }
}
export function patioDetails(f,B){
 const {k}=f,brass=0xa79c56;
 // Grey slab apron and pink edge beside the lawn, with flush drainage access.
 pave(f,-18.291,12.39,18.851,13.562,GX+.053,0xe6a18e,'salmon',2.16);
 for(let u of [-16.791,-9.259,-2.518,9.757,17.159]){
  const p=f.p(u,11.698); if(!k.rawBake)(k.dripGrates||=[]).push(p);
  k.cyl(p,GX+.047,.308,.012,brass,'alum',false,false,'disc');
  k.cyl(p,GX+.054,.275,.01,0x6a6964,'steel',false,false,'disc');
  for(let j=-6;j<=6;j++){
   const x=j*.036;
   f.ctr(u+x,GX+.064,11.698,.019,.004,2*Math.sqrt(.062-x*x),0x474d4b,'alum');
  }
 }
 for(const x of [-9.107,-2.697,9.434,15.676]){
  f.beam(x,GX+.041,9.558,x,B+3.324,9.558,.028,0x474c4a);
  f.beam(x,B+3.197,9.558,x,B+3.197,10.116,.022,0x474c4a);
  f.beam(x,B+3.203,10.113,x,B+2.999,10.113,.019,0x474c4a);
  k.geos.xBell??=new T.LatheGeometry([[.039,.137],[.057,.119],[.068,.062],[.079,.026],[.153,-.015],[.157,-.028],[.139,-.042]].map(p=>new T.Vector2(...p)),14);
  k.primitive('xBell',f.p(x,10.113),B+2.884,1,1,1,0xc3c7ba,'alum');
  k.primitive('smooth',f.p(x,10.113),B+2.83,.108,.121,.108,0xfff5ce,'lamp');
  k.cyl(f.p(x,9.558),GX+.049,.104,.018,0x565651,'alum');
 }
 // Low foliage next to the first pair of glazed bays.
 const oldRand=k.rand;k.rand=seedRand(625); 
 f.ctr(.128,GX+.095,10.257,4.417,.157,1.137,0x5e503c,'solid',0,false,true);
 shrubs(f,.128,10.283,GX+.162,4.371,1.104,.46,0x7f9841,2);
 k.rand=oldRand;
 // Plastic stacking crates by the entrance.
 for(let j=0;j<4;j++){
  const y=GX+.219+.331*j;
  f.ctr(-15.422,y,9.59,.619,.319,.451,0x224584,'solid',0,true,true);
  for(let v of [-1,1]){
   f.ctr(-15.422,y+v*.142,9.59,.642,.031,.477,0x2a67b9,'solid');
   f.ctr(-15.422+v*.296,y,9.828,.034,.319,.028,0x2468ba,'solid');
  }
  for(let i=-5;i<=5;i++)f.ctr(-15.422+i*.047,y,9.824,.018,.25,.024,0x2468ba,'solid');
 }
 // The framed notice rests on the right-hand jamb.
 const q=child(f,-9.677,9.269,-.062);
 q.ctr(0,B+.648,.017,.579,1.316,.042,0x494b4a,'read');
 q.ctr(0,B+.699,.042,.529,1.172,.055,0xe4e6e3,'read');
 q.ctr(0,B+1.197,.078,.491,.113,.01,0x266459,'read');
 q.sign(-.216,.087,.216,.087,B+1.196,.061,'就餐须知');
 for(let j=0;j<12;j++)q.ctr(0,B+1.051-j*.069,.074,.371+.033*(j%3),.015,.009,0x645d55,'read');
 for(let i=0;i<2;i++)q.ctr(.237*(i?1:-1),B+.027,.12,.066,.059,.356,iron,'alum');
 // A long metal grille in front of the three-step rise.
 for(let u of [-11.638]){
  f.ctr(u,B+.012,9.29,2.703,.018,.225,0x495052,'steel');
  for(let j=-29;j<=29;j++)f.ctr(u+.044*j,B+.024,9.29,.017,.004,.212,0x8a9091,'alum');
 }
 prunedTree(f,-15.908,13.802,GX+.059,1.711,1.248,1.164,5529);
 prunedTree(f,-6.048,13.802,GX+.059,1.876,.923,1.731,7652);
 for(const [x,h,s] of [[-15.908],[-6.048],[7.937,4.762,.746],[15.431,4.491,.746]]){
  if(h)tree(f,x,13.802,GX+.058,h,0,s);
  const p=f.p(x,13.803);
  k.shadow(p,GX+.058,1.136,.892,f.a);
  k.cyl(p,GX+.038,.309,.061,0x918571,'solid',false,false,'disc');
  k.cyl(p,GX+.069,.258,.021,0x484330,'solid',false,false,'disc');
 }
}
export function displayCubbies(q,w,y,i,name){
 const k=q.k,rng=seedRand(4167+i),n=8,step=(w-.841)/n,walnut=0x483728;
 q.ctr(0,y+2.081,.006,w-.597,.374,.652,0x7b673e,'wood');
 q.sign(-w*.39,.345,w*.39,.345,y+2.082,.263,name.split('').join('   '),'#dccc97');
 q.ctr(0,y+2.712,-.215,w-.298,.862,.103,0x221a13,'read');
 for(let j=0;j<9;j++)q.ctr((j-4)*step,y+2.724,.006,.047,.938,.452,walnut,'wood');
 for(let j=0;j<3;j++)q.ctr(0,y+2.286+.428*j,.006,n*step+.029,.041,.462,walnut,'wood');
 for(let j=0;j<8;j++){
  const x=(j-3.5)*step;if(k.rand()<.121)continue;
  for(let row of [0,1]){
   const Y=y+2.316+row*.428;
   const h=.146+.139*rng(),r=.073+.022*rng();
   switch(Math.floor(rng()*6)){
    case 0:{
     // Small jars and tins on the two levels of the open display.
     for(const a of [-1,1]){
      const u=x+.078*a,H=.156+.048*((i+j+row+a+2)%3);
      k.cyl(q.p(u,.128),Y+H*.5,.052,H,[0xb9a131,0x35646a,0xa75e32,0x9d9c7a][(i+j+row+a+1)%4],'read',false,false,'tube');
      k.cyl(q.p(u,.128),Y+H+.009,.055,.02,0xd8d1b4,'alum',false,false,'tube');
      q.ctr(u,Y+H*.53,.178,.069,H*.437,.009,0xede4c9,'read');
     }
     break;
    }
    case 1:case 2:{
     k.cyl(q.p(x,.068),Y+.064,.077,.128,0xb4ab8e,'read',false,false,'tube');
     for(let n=0;n<5;n++){
      const a=2.399*n,v=.046;
      k.primitive('globe',q.p(x+Math.cos(a)*v,.071+Math.sin(a)*v),Y+.147+.06*rng(),.125,.079,.089,0x37733e,'read',a);
     }break;
    }
    case 3:
     for(let n=0;n<4;n++)q.ctr(x-.089+n*.054,Y+h/2,.061,.047,h,.204,[0x8b4e28,0xebe1ba,0x426560,0x633524][n],'read');break;
    default:
     k.cyl(q.p(x,.064),Y+h/2,r,h,[0x795436,0x463226,0x7a7463][j%3],'read',false,false,'tube');
     k.cyl(q.p(x,.064),Y+h+.012,r+.008,.026,0xc7b489,'alum',false,false,'tube');
     q.ctr(x,Y+h*.5,.151,.098,.081,.021,0xdecead,'read');
   }
  }
 }
 if(i===2){
  // A single illuminated two-pane menu in the bay next to the dumplings.
  // No legible dishes or prices can be recovered from the source photo.
  const h=y+1.414,u=-.584;
  q.ctr(u,h,.233,1.328,.838,.096,0x34443f,'read');
  for(const side of [-1,1]){
   const x=u+.316*side;
   q.ctr(x,h,.289,.609,.744,.021,side<0?0x86c8ce:0xe9dcb3,'read');
   q.ctr(x,h+.264,.302,.574,.142,.014,side<0?0x299790:0x957442,'read');
   for(let j=0;j<5;j++)q.ctr(x-.037,h+.118-j*.096,.303,.384+.033*((j+1)%3),.016,.012,0x546460,'read');
  }
 }
 for(let s of [-1,1]){
  q.ctr(s*(w*.5-.215),y+1.598,.233,.419,3.185,.511,0xece8cd,'read');
  q.ctr(s*(w*.5-.211),y+1.411,.501,.268,.269,.016,0xef9d97,'read');
  q.ctr(s*(w*.5-.209),y+1.411,.513,.212,.036,.008,0xf8e7da,'read');
 }
 q.ctr(0,y+3.256,.127,w-.051,.213,.786,0xe9e4c8,'read');
 for(let j=-1;j<=1;j++)k.cyl(q.p(j*1.422,.447),y+3.139,.065,.018,0xffedd5,'lamp',false,false,'tube');
}
export function joyCeiling(f,x,z,w,d,y){
 const {k}=f,rng=seedRand(712);
 for(let i=0;i<7;i++){
  const v=z+.342+(i+.5)*d/7;
  f.ctr(x+w*.5,y-.184,v,w,.046,.056,0x727780,'read');
 }
 for(let i=0;i<31;i++)for(let j=0;j<7;j++){
  const a=x+(i+.312)*w/31,v=z+.342+(j+.5)*d/7;
  if(rng()<.382)continue;
  f.ctr(a,y-.232,v,.008,.083,.008,0xbcbfbc,'read');
  f.ctr(a,y-.277,v,.032,.025,.032,0xfff7e7,'lamp');
 }
}
