import {T,at,distance,PI,p3,rad,yaw,edgeLoop,shift,frame,faceFrame,expand,shade,datum,A,B,id,cw,loop,section,blocks,resolve,fillet,lineFace,roundRect,ink,shadow,steel,metal,silver,bronze,honey,gold,glass,ash,beige,stone,plots,contains,seedRand} from './buildings.js';
import paving from './paving.json';
const mid=(a,b)=>[(a[0]+b[0])*.5,(a[1]+b[1])*.5];
const len=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2;
function sidewalk(k){
 // Drape the paving over the same sampled heights as the existing road
 // cut. Subdivision follows the longest edge, here a little under a 4m cell.
 const cv=l=>l.map(a=>new T.Vector2(...a));
 const pos=p=>p3(p,k.H(...p)-datum+.049);
 const uv=([x,z])=>[(x*.792+z*.611)*.282,(z*.792-x*.611)*.282];
 const lay=(a,b,c)=>{
   const x=len(a,b),y=len(b,c),z=len(c,a),limit=3.99**2;
   if(x>limit&&x>=y&&x>=z){const d=mid(a,b);lay(a,d,c);lay(d,b,c);return;}
   if(y>limit&&y>=z){const d=mid(b,c);lay(b,d,a);lay(d,c,a);return;}
   if(z>limit){const d=mid(c,a);lay(c,d,b);lay(d,a,b);return;}
   let tri=[a,b,c].map(pos);
   k.face(tri,0xbcb6aa,'slabs',[a,b,c].map(uv),false);
 };
 for(const [r,...holes]of paving.pav){
   const points=[r,...holes].flat();
   for(const [i,j,m]of T.ShapeUtils.triangulateShape(cv(r),holes.map(cv)))lay(points[i],points[m],points[j]);
 }
}
function border(k,city){
 k.zone='长源行道树';let rand=seedRand(89641);
 for(let [name,x,z]of paving.rows){
  const y=k.H(x,z)-datum+.081,az=name==='west'?-.898:name==='school'?-.721:.34;
  let p=[x,z],f=frame(k,p,az);
  let area=roundRect(0,0,1.931,1.903,.316,3).map(q=>f.p(...q));
  k.slab(area,y,.184,0x635a44,'stone',[],{cast:false,edge:0x898277});
  city.band(area,y-.056,y+.047,.191,0x8c8b81,.159);
  let low=name==='school'||name==='outside';
  k.extraTrees.push([x,z,Math.floor(rand()*3),low?4.15+1.227*rand():6.15+2.32*rand(),low?.9:.823,datum+y-.073,true]);
  k.shadow(p,y+.052,3.05,2.774,az);
  for(let j of [-1,1]){
   let q=f.p(j*.65,(rand()-.5)*.418);
   k.extraTrees.push([q[0],q[1],5,.498+.314*rand(),1.142,datum+y-.052,false]);
  }
 }
}
function corners(city){
 const {k}=city;
 k.zone='长源广场街影';let rand=seedRand(865);
 const q=city.near('长源 · 路沿柱与台阶',[1075,-72],236);
 const f=frame(k,[1086.23,-84.39],-3.01);
 // Gently raking curb stones and stepped forecourt below the three shop windows.
 const y=k.H(...f.p(0,6))-datum;
 const landing=Math.max(.92,y+.067),approach=y+.06;
 const count=Math.max(1,Math.ceil((landing-approach)/.156));
 const rise=(landing-approach)/count;
 for(let j=1;j<count;j++){
   const z=5.32+(j-.5)*.415,h=landing-j*rise,length=25.2+j*.468;
   city.box(f,0,h-.344,z,length,.688,.432,j%2?0xb9b5ac:0xb3b0a8,0,q);
   city.box(f,0,h-.018,z+.206,length-.033,.025,.037,0xd2cdc2,0,q);
   k.solidBox(f.p(0,z),h-.344,length,.688,.432,f.a);
 }
 for(let x of [-13.821,-11.418,-8.964,-6.146,6.116,8.963,11.491,13.831]){
   const p=f.p(x,7.7),v=k.H(...p)-datum+.064;
   k.cyl(p,v+.395,.116,.789,0x53534e,'steel',true,true);
   k.cyl(p,v+.642,.119,.168,0x9b8157,'alum');
   k.cyl(p,v+.812,.131,.056,0x79776d,'alum');
 }
 for(let x of [14.45,-15.213,18.476,-20.98]){
   const p=f.p(x,5.435),v=k.H(...p)-datum+.062;
   const spot=frame(k,p,f.a);
   city.box(spot,0,v+.282,0,2.412,.554,.851,0x70604b,0,q);
   city.box(spot,0,v+.59,0,2.287,.075,.764,0x493e31,0,q);
   k.solidBox(p,v+.31,2.414,.625,.88,f.a);
   for(let a of [-.81,0,.81]){
    const t=spot.p(a,.04-rand()*.22);k.extraTrees.push([t[0],t[1],5,.816+rand()*.318,1.083,v+datum+.512,false]);
   }
 }
 for(let x of [13.345,-14.554]){
   let p=f.p(x,8.116),v=k.H(...p)-datum;
   k.cyl(p,v+3.147,.097,6.21,0x999990,'alum',true,true);
   k.cyl(p,v+.496,.167,.883,0x585f5c,'alum',true);
   for(let d of [-1,1]){
    const a=p3(p,v+5.98),b=f.pt(x+d*1.65,v+6.698,8.116);
    k.rod(a,b,.061,silver,'alum');
    city.box(f,x+d*1.65,v+6.76,8.116,.916,.165,.339,0x8d9292,0,q);
    city.box(f,x+d*1.65,v+6.658,8.116,.809,.069,.277,0xffedd4,-3.2,q);
   }
   let l=k.light(p,v+6.42,49,13.749,0xffdfb2);
   l.aim=[p[0],v+datum+1.18,p[1]];l.cone=.323;l.inner=.823;
 }
}
function courtyard(city,side){
 const {k}=city;
 const deck=side==='A'?A:B,ring=plots[side],data=blocks.map(r=>resolve(city,r));
 const houses=data.filter(s=>s.deck===deck).map(s=>expand(s.ring,2.093));
 const edge=expand(ring,-1.651);
 const test=p=>contains(edge,p)&&houses.every(r=>!contains(r,p));
 const rand=seedRand(side==='A'?36183:1456);
 k.zone='长源庭院'+side;
 const grass=city.near('长源 · '+side+'区园灯',side==='A'?[1050,2]:[1132,189],291);
 for(const s of data.filter(r=>r.deck===deck)){
   const r=expand(cw(s.ring),1.912);
   const z=expand(cw(s.ring),2.128);
   edgeLoop(z,(a,b,i)=>{
    k.face([p3(a,deck+.012),p3(b,deck+.012),p3(r[(i+1)%r.length],deck+.012),p3(r[i],deck+.012)],0x666962,'slabs',[[0,0],[distance(a,b)*.371,0],[distance(a,b)*.371,.078],[0,.078]],false);
   });
 }
 // Quarry stone planters and low linear benches create the lighter central
 // court visible between the dark base plinths in the site photograph.
 const list=side==='A'?
 [[1054.71,24.43,-38],[1071.51,-6.77,-37],[1090.22,-17.455,-38],[1104.53,-9.63,-38],[1063.52,12.475,-38],[1097.72,13.682,-21],[1033.84,27.543,-38],[1098.001,-64.879,-21],[1051.422,-40.32,-38]]:
 [[1142.3,179.36,-26],[1126,181.67,-26],[1169,211.56,-26],[1157,225.46,8],[1115.22,188.76,8],[1134.49,213.7,8]];
 for(const [x,z,degrees] of list){
  const f=frame(k,[x,z],degrees*rad);
  if(!test([x,z]))continue;
  const w=4.776+rand()*2.584,D=1.644+rand()*.863;
  const shape=roundRect(0,0,w,D,.178,3).map(a=>f.p(...a));
  if(shape.some(q=>!test(q)))continue;
  k.slab(shape,deck+.39,.414,0x62503a,'stone',[],{edge:0x847462});
  city.band(shape,deck+.257,deck+.494,.142,0xa1927c,.147);
  for(let q=1;q<=4;q++){
    const t=f.p(w*(q/5-.5),.201-rand()*.427);
    k.extraTrees.push([...t,5,.829+rand()*.37,1.462,datum+deck+.334,false]);
  }
  k.shadow([x,z],deck+.022,w+.731,D+.796,f.a);
  for(let side of [-1,1]){
   const p=f.p(side*(w*.5+.347),0);
   if(!test(p))continue;
   city.box(f,side*(w*.5+.347),deck+.367,0,.16,.766,.145,ink,0,grass);
   city.box(f,side*(w*.5+.347),deck+.74,0,.177,.155,.162,0xffdb9b,-1.97,grass);
   city.box(f,side*(w*.5+.347),deck+.84,0,.213,.06,.227,shadow,0,grass);
   if(side>0)k.light(p,deck+.905,3.487,3.885,0xffd3a4);
  }
 }
}
export function plazas(city){
 city.k.zone='长源街角石材';sidewalk(city.k);border(city.k,city);corners(city);courtyard(city,'A');courtyard(city,'B');
}
