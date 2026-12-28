import {T,D,PI,H,standard,addBox,landmarkGroup} from './base.js';
import {Batch,Soup,sign,CN,paintTexture} from './geom.js';
import {boom} from '../gateways/kit.js';


// Near the campus side of the name walls. Frame, covered pedestrian
// passage and road paint based on 2021 #574/575 and 2022 #238/239.
function shelter(b,l,a,side){
 const w=1.483,xc=side*6.813,zc=-.684;
 const skin=new Soup(),p=(u,v,h)=>l(xc+u,zc+v,h);
 const h=2.405;
 for(let x of [-w,w])for(let z of [-w,w]){
  const u=x*.964,v=z*.964;
  b.box('aluminium',...p(u,v,h*.51),.044,h*1.024,.044,a,0x8d9496);
  b.box('ink',...p(u,v,1.19),.057,.072,.057,a);
  b.box('darkMetal',...p(u,v,.044),.178,.088,.16,a);
  addBox(...p(u,v,1.2),.066,2.4,.066,a);
  b.rod('aluminium',p(u,v,h-.27),p(0,0,h+.063),.023,0xb7bcc1,5)
 }
 b.box('steel',...p(0,0,h+.541),.037,1.12,.037,a);
 for(let k=0;k<4;k++){
  const X=[w,w,-w,-w],Z=[-w,w,w,-w],i=(k+1)%4;
  const P=(u,z,y)=>p(X[k]*(1-u)+X[i]*u+z*X[k]/w,Z[k]*(1-u)+Z[i]*u+z*Z[i]/w,y);
  for(let n=0;n<4;n++){
   b.rod('steel',P(n/4,-.048,h),P((n+1)/4,-.048,h-.218),.011,0x8c9198,6);
   b.rod('steel',P(n/4,-.046,h-.218),P((n+1)/4,-.046,h),.012,0xa6a7a2,6)
  }
  const conic=(u,v)=>{
   const c=Math.abs(u*2-1),bump=.069*c*c+.015*Math.cos(23.3*u+5*v)+.002*Math.sin(149*u);
   return p((X[k]*(1-u)+X[i]*u)*(1-v),(Z[k]*(1-u)+Z[i]*u)*(1-v),h+.093+.953*Math.pow(v,1.76)+bump*(1-v))
  }
  let color=side<0?0x2f5388:0x314c81;
  for(let m=0;m<24;m++){
   let u=m/24,v=(m+1)/24,skirt=t=>{let q=conic(t,0);q[1]-=.246+.022*Math.sin(19*t);return q};
   skin.quad(conic(u,0),conic(v,0),skirt(v),skirt(u),color);
   for(let j=0;j<8;j++)skin.quad(conic(u,j/8),conic(v,j/8),conic(v,(j+1)/8),conic(u,(j+1)/8),color);
   if(m<8)b.rod('white',conic(0,m/8),conic(0,(m+1)/8),.008,0x4f6f9f,5,1,false)
  }
 }
 let m=standard('一号门 · 折篷',0xffffff,.696,.078,{side:T.DoubleSide,vertexColors:true});
 const o=skin.toMesh(m,true);o.receiveShadow=true;b.group.add(o);
 (D.rainCovers??=[]).push({size:[3.153,.143,3.153],center:p(0,0,h+.205),yaw:a});
 for(let i of [-1,1]){
  let aa=a+(i>0?0:PI);
  b.label(sign('南 方 科 技 大 学','',{ratio:9.37,pixels:512,color:'#e6eaf3'}),...p(0,w*i*1.001,h-.024),1.197,.134,aa)
 }
 // Folding table, the peripheral rail and the two metal pedestrian lanes.
 const x=side*.945;
 b.box('tint',...p(x,.641,.78),.658,.048,1.23,a,0xe7e8e4,true);
 b.box('white',...p(x,.662,.817),.284,.033,.37,a+.019,0x444548);
 b.box('chalk',...p(x,.665,.841),.242,.02,.33,a-.07);
 b.disk('steel',...p(x,.221,.876),.041,.198,a,0x717980,10,true);
 for(let i of [-1,1])for(let j of [-1,1]){
  b.rod('darkMetal',p(x+i*.214,.638+j*.433,.764),p(x+i*.214,.638-j*.512,.019),.017,0xffffff,6)
 }
 addBox(...p(x,.64,.368),.66,.73,1.17,a);
 for(let k of [-1,1]){
  let u=side*(k>0?.403:-1.176);
  b.box('aluminium',...p(u,.041,.48),.245,.959,1.317,a,0x978d82,true);
  b.box('darkMetal',...p(u,.037,.984),.25,.078,1.33,a);
  b.box('steel',...p(u,.025,.166),.249,.242,1.324,a);
  b.box('tint',...p(u,-.424,1.028),.16,.019,.181,a,0x049e84);
  b.box('glass2',...p(u,.052,1.174),.018,.34,.806,a,0x75b8bd);
  b.contact(...p(u,0,0),.662,1.748,a)
 }
 const face=side<0?'入口':'出口';
 const mat=sign(face,side<0?'IN':'OUT',{ratio:1.016,bg:'#e6b343',color:'#fff7da',pixels:256});
 b.box('darkMetal',...p(side*.904,-1.47,.733),.047,1.436,.044,a);
 b.box('tint',...p(side*.904,-1.47,1.233),.578,.498,.042,a,0xb49f53);
 b.label(mat,...p(side*.904,-1.495,1.233),.569,.489,a+PI);
 b.label(mat,...p(side*.904,-1.446,1.233),.569,.489,a);
 for(let j of [-1,1])b.rod('steel',p(-.122*side,j*1.297,2.367),p(-.122*side,j*.376,2.107),.014,0x878c92,6)
}
function paint(b,l,a,i){
 const sig=paintTexture('湖畔 · 识别区',640,1024,(g,w,h)=>{
  g.textAlign='center';g.fillStyle=g.strokeStyle='#d7d4c3';g.lineWidth=19;
  g.strokeRect(24,771,w-48,226);g.font='700 144px '+CN;g.textBaseline='middle';
  g.fillText('识 别 区',w/2,889,w-101);
  g.beginPath();g.moveTo(263,697);g.lineTo(263,530);g.lineTo(113,364);g.lineTo(114,203);
  g.lineTo(263,372);g.lineTo(263,249);g.lineTo(158,249);g.lineTo(318,24);
  g.lineTo(481,249);g.lineTo(376,249);g.lineTo(376,696);g.fill()
 });
 const label=standard('热熔白线',0xffffff,.721,.043,{map:sig,alphaTest:.56,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
 const x=3.079*i,z=i*4.224;
 // The signal faces each driver. Sample terrain heights across the stencil.
 const geo=new T.PlaneGeometry(2.134,3.58,3,17),p=geo.attributes.position;
 for(let j=0;j<p.count;j++){
  let dx=i*p.getX(j),dz=-i*p.getY(j),q=l(x+dx,z+dz,0);
  p.setXYZ(j,q[0],H(q[0],q[2])+.033,q[2])
 }
 geo.computeVertexNormals();b.mesh(geo,label,false,true);
 if(i===1){
  const cross=new Soup(),ground=(u,v)=>{
   let q=l(u,v,0);q[1]=H(q[0],q[2])+.031;return q
  };
  for(let u=-5.915;u<=5.92;u+=.738)for(let j=0;j<6;j++){
   const v=6.961+j*.4195,w=v+.4195;
   cross.quad(ground(u,v),ground(u,w),ground(u+.33,w),ground(u+.33,v),0xc9c6bc)
  }
  b.group.add(cross.toMesh(standard('一号门人行道标线',0xffffff,.81,.025,{vertexColors:true}),false))
 }
 for(let k of [1.084,5.289]){
  for(let j=0;j<12;j++){
   let s=i*(1.249+.445*j),[x,y,z]=l(i*k,s,0);
   b.box('white',x,H(x,z)+.018,z,.097,.008,.468,a,0xe0a930,false,false)
  }
 }
}
export function firstPass(parent,l,a){
 const box=new Batch('一号门 · 门厅装置');
 const base=standard('值班室石基',0xf0efe6,.697,.049,{map:D.tex.tiles});
 const bronze=standard('值班室 · 不锈钢收口',0xe7dacb,.331,.615);
 // Curved steel belt round the traffic island booth.
 for(let end of [-1,1]){
  for(let j=-7;j<=7;j++){
   let angle=j*PI/15,rot=a+(end===1?0:PI)+angle;
   for(let [h,r,t,m,c] of [[.44,.744,.62,base,0xfffdf8],[.862,.752,.248,'white',0x126457],[2.643,.744,.242,'white',0x155954],[2.979,.955,.49,bronze,0xadada4],[3.246,.974,.055,'steel',0xffffff]]){
     box.box(m,...l(end*Math.sin(angle)*r,-.27+end*(.755+Math.cos(angle)*r),h),r*.218,t,.037,rot,c,false,false)
   }
  }
  for(let s of [-1,1]){
    box.box(bronze,...l(s*.686,-.26+end*.895,1.87),.071,2.04,.091,a);
    box.box(bronze,...l(end*.715,-.26+s*.412,2.021),.034,.04,.942,a)
  }
  box.box(bronze,...l(end*.949,-.276,2.954),.056,.548,1.63,a,0xb9b4ae);
  box.box('aluminium',...l(end*.734,-.273,1.334),.053,.143,1.64,a,0x807d67);
  box.box('ink',...l(end*.925,-.15,1.788),.235,.462,.063,a);
  box.label(sign('缓行','SLOW',{bg:'#172323',color:'#ff593f',illuminated:true,ratio:1.511,pixels:128}),...l(end*.925,-.15+end*.045,1.777),.226,.165,a+(end>0?0:PI))
 }
 const logo=sign('南方科技大学','SUSTech',{color:'#f8f7ee',bg:'#166457',ratio:4.84,pixels:512});
 for(let i of [-1,1]){
  box.label(logo,...l(0,-.27+i*1.534,.834),.976,.298,a+(i>0?0:PI));
  box.label(sign('一号门','GATE 1',{color:'#203130',ratio:2.66,weight:700,pixels:256}),...l(0,-.27+1.75*i,2.992),.956,.368,a+(i>0?0:PI));
  shelter(box,l,a,i);
  paint(box,l,a,i);
  // Lane cabinets are aligned with the gate in the published west approach.
  for(let s of [-1,1]){
   const x=2.78*i+s*2.04;
   box.disk('tint',...l(x,-i*1.925,.661),.046,1.317,0,0x383c3c,10);
   box.box('ink',...l(x,-i*1.925,.508),.182,.974,.174,a);
   box.box('tint',...l(x,-i*1.925,1.242),.224,.191,.375,[-.22*i,a,0],0xffb224);
   box.rod('darkMetal',l(x,-i*2.101,1.201),l(x,-i*2.169,1.188),.066,0xffffff,12)
  }
 }
 const [x,,z]=l(0,0,0);
 // Stainless wrap and four glazed quarter rounds on the small centre pavilion.
 const glass=standard('一号门弧窗',0x3f5357,.118,.588,{envMapIntensity:1.39});
 for(let d of [-1,1]){
  for(let i=-7;i<=7;i++){
   let u=i*PI/15;
   box.box(glass,...l(d*Math.sin(u)*.71,-.27+d*(.755+Math.cos(u)*.71),1.744),.1519,1.554,.029,a+(d<0?PI:0)+u,0xffffff,false,false);
   if(i%4===0)box.box(bronze,...l(d*Math.sin(u)*.727,-.27+d*(.755+Math.cos(u)*.727),1.761),.019,1.585,.033,a+(d<0?PI:0)+u);
  }
  box.box(glass,...l(d*.708,-.27,1.756),.029,1.566,1.57,a);
  for(let j of [-1,1])box.box(bronze,...l(d*.73,-.26+j*.722,1.708),.044,1.677,.036,a)
 }
 
 const f=box.flush();parent.add(f);landmarkGroup(f,x,z,147);
}
export function entranceArm(b,l,a,i){
 return boom(b,l(i*5.202,1.162,0),a,-i,4.038,{height:1.085,maxAngle:1.391,base:0x3c3c3c,color:0xeeb345,stripe:0xf1bb49,skirt:true})
}

