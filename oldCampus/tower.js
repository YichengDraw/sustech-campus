import {D,T,V,PI,TAU,col,signal as U} from '../src/base.js';
import {Batch,Soup} from '../src/geom.js';
import {crownCard,leaves} from '../src/vegetation.js';
import {wallH,rr,step,makeDoor,mat} from './site.js';

const A=2.054,B=1.973,R=.326,deck=.044;
const wood=0x805735,ink=0x463f33;
export function tower(S){
 const {group,b,n,i,low,old:F,box,solid,materials:m,spawn,rand:r,extra,interact}=S;
 const outside=new Soup(),inner=new Soup(),soffit=new Soup();
 // S and W can be read in the 2022 panorama. The return elevations are extrapolated from the old photograph.
 for(let side=0;side<4;side++){
  const f=F.move(0,0,0,-side*rr).move(0,side%2?A:B);
  const a=side%2?B:A;
  const cuts=[];
  if(side===0)cuts.push({x:0,w:1.034,lo:deck,hi:2.169,entry:true});
  else if(side!==2)cuts.push({x:0,w:.258,lo:1.063,hi:1.489});
  for(let j=1;j<=3;j++){
   if(side===2&&j===2)continue;
   const h=step*j+1.29;
   cuts.push({x:side===1?.021:0,w:j===2?.27:.256,lo:h-.218,hi:h+.218})
  }
  function piece(u,v,lo,hi){
   if(v-u<.001||hi-lo<.001)return;
   let p=f.at;
   let uv=(x,y)=>[(side+.002+.996*(x+a)/(2*a))/4,.001+.998*y/wallH];
   const m=uv(u,lo),e=uv(v,hi);
   outside.quad(p(u,0,lo),p(v,0,lo),p(v,0,hi),p(u,0,hi),0xffffff,e[0]-m[0],e[1]-m[1],...m);
   const l=Math.max(u,-a+R),q=Math.min(v,a-R),shade=(side===0||side===1)?.6:.55;
   if(q>l){
    inner.quad(p(q,-R,lo),p(l,-R,lo),p(l,-R,hi),p(q,-R,hi),col(0xb7a68b).multiplyScalar(shade), (q-l)/1.699,(hi-lo)/1.699,l/1.699,lo/1.699);
    if(hi>9.632)soffit.quad(p(q,-R,wallH),p(l,-R,wallH),p(l,0,wallH),p(q,0,wallH),0x938975,(q-l)/2,R/2);
   }
   solid(f,(u+v)/2,-R/2,(lo+hi)/2,v-u,R,hi-lo);
  }
  let last=0;
  for(let {x,w,lo,hi,entry} of cuts){
   const l=x-w/2,t=x+w/2;piece(-a,a,last,lo);piece(-a,l,lo,hi);piece(t,a,lo,hi);
   const p=f.at;
   let tint=entry?0x867863:0x988975;
   inner.quad(p(l,-R,lo),p(t,-R,lo),p(t,0,lo),p(l,0,lo),tint,w,R);
   inner.quad(p(l,0,hi),p(t,0,hi),p(t,-R,hi),p(l,-R,hi),0x5e564a,w,R);
   for(let sign of [-1,1]){
    let u=x+sign*w*.5;
    inner.quad(p(u,0,lo),p(u,-R,lo),p(u,-R,hi),p(u,0,hi),0x837864,R,hi-lo);
    if(entry){
     box(n,f,'bamboo',u+sign*.017,-.069,(lo+hi)*.5,.084,.14,hi-lo+.03,0x624332);
    }else{
     box(n,f,'reveals',u+sign*.012,.006,(lo+hi)*.5,.027,.021,hi-lo+.057,0xb6a484,false,false)
    }
   }
   if(!entry){
    box(n,f,'gray',x,.027,lo-.019,w+.099,.081,.04,0xaa9f91,false,true);
    box(n,f,'reveals',x,.009,hi+.014,w+.09,.04,.03,0xced0c4,false,true);
    // The deep unglazed opening stays open to the view from inside.
    box(n,f,'gray',x,-R-.041,lo-.047,w+.21,.136,.086,0x99826d,false,true);
    box(n,f,'bamboo',x,-R-.019,hi+.042,w+.25,.085,.079,0x664933,false,true);
   }else{
    box(n,f,'bamboo',x,-.067,hi+.026,w+.268,.127,.107,0x66503e);
    box(n,f,'gray',x,-.083,lo+.038,w+.14,.39,.08,0x988777,true);
    makeDoor(S,f,0,.044,lo+.078,w-.021,hi-lo-.078,-2.956,'碉楼木门',{side:-1});
   }
   last=hi;
  }
  piece(-a,a,last,wallH);
  for(let e of [-1,1]){
   let u=e*(a-.041);
   box(n,f,'gray',u,.009,5.255,.067,.019,10.491,0x968676,false,false)
  }
  // Narrow corbelled hood with recessed slit, coping and a dark underside.
  box(b,f,'gray',0,.157,9.918,.933,.329,1.212,0x796251);
  box(n,f,'reveals',0,.339,9.578,.891,.069,.518,0xcebea4);
  box(b,f,'gray',0,.157,10.527,1.037,.425,.096,0x584938);
  box(n,f,'rust',0,.378,9.52,.034,.015,.368,0x3a2f26,false,false);
  box(n,f,'gray',0,.176,9.294,1.014,.437,.053,0x786651);
  box(n,f,'ink',0,.122,9.263,.632,.211,.021,0xe0dad0,false,false);
  for(let s of [-1,1]){
   box(n,f,'gray',s*.433,.322,9.568,.044,.115,.57,0x675945);
   box(n,f,'gray',s*.373,.21,9.285,.086,.321,.056,0x473e35)
  }
  box(b,f,'gray',0,-.13,10.503,2*a+.024,.332,.085,0x806b57);
  // A mortar reveal below the capping course and a battered plinth.
  box(n,f,'gray',0,.012,9.747,2*a,.027,.041,0xbdac8c,false,false);
  box(b,f,'gray',0,.022,.115,2*a+.08,.086,.224,0x787669,false,true);
  box(n,f,'gray',0,.036,.241,2*a+.082,.062,.036,0x96866f,false,true);
  for(let j=0;j<14;j++){
   const k=2*a/14;
   if(Math.abs(-a+(j+.5)*k)<.42)continue;
   box(n,f,'rust',-a+(j+.5)*k,.016,10.44,k-.013,.044,.053,0x866754,false,true);
  }
 }
 group.add(outside.toMesh(m.lime));
 const gray=mat('内壁 · 石灰与土',0xf2e7d1,{vertexColors:true,map:D.tex.plaster,side:T.DoubleSide,normalMap:D.tex.plasterN,normalScale:new T.Vector2(.41,.41)});
 group.add(inner.toMesh(gray,true));
 group.add(soffit.toMesh(m.floor,false));
 box(low,F,'white',0,0,5.18,2*A,2*B,10.36,0xb8ac96,false,true);
 box(low,F,'tint',0,0,10.08,2*A+.03,2*B+.03,.78,0x6d5040,false,true);
 stairwell(S);rooftop(S);
 spawn('避世楼 · 木梯',F.at(0,1.168,deck+1.65),F.at(-.921,-.214,1.232),'楼梯和楼板依照窄窗高度推测。靠左上行，在半层平台转身。','室内');
 spawn('避世楼 · 屋背岭',F.at(.61,1.166,step*4+deck+1.65),F.at(-4.897,10.908,step*4-.987),'楼下是智华西庭，转身可见屋顶树和屋背岭。','风景');
}
function stairwell(S){
 const {old:F,box,solid,slope,i,n,b,rand:r,spawn}=S;
 const run=1.527,zz=.7635,xa=1.126,w=1.04,end=1.65,gap=end-zz;
 box(i,F,'soil',0,0,deck-.048,3.491,3.337,.096,0x90836b,true,false);
 // A pair of narrow return flights fits each observed vertical interval. Walk on smooth ramps.
 for(let j=0;j<4;j++){
  let bottom=deck+step*j,mid=bottom+step*.5,top=bottom+step;
  for(let s of [-1,1]){
   let u=xa*s,base=s<0?bottom:mid;
   let col1=[0x7d5b40,0x634026,0x906445,0x916e4b,0x856749];
   for(let k=0;k<7;k++){
     const v=s*(k+.5)*run/7-s*zz,h=base+step*.5*(k+1)/7;
     box(i,F,'bamboo',u,v,h-.027,w+.056,run/7+.035,.054,col1[Math.floor(r()*5)],false,true);
     box(i,F,'bamboo',u,v-s*.098,h-.098,w,.031,step*.5/7-.029,0x573e26,false,true);
     if(k%2===0)for(let a of [-1,1])box(i,F,'rust',u+a*.435,v,h+.001,.016,.016,.006,0x3f3027,false,false);
    }
    for(let t of [-1,1])i.beam(S.materials.bamboo,F.at(u+t*.446,-s*zz,base-.097),F.at(u+t*.446,s*zz,base+step*.5-.097),.133,.094,0x593c26,true);
    slope(F,u,-s*zz,s*zz,w+.092,base,base+step*.5);
    const ur=u-s*.499;
    for(let k=0;k<=4;k++){
     let v=s*zz*(k*.5-1),h=base+(step*.5)*k/4;
     box(i,F,'bamboo',ur,v,h+.443,.056,.056,.925,0x64422c,false,false);
     box(i,F,'rust',ur,v,h+.058,.065,.065,.085,0x614734,false,false)
    }
    for(let h of [.082,.497,.919])i.beam(S.materials.bamboo,F.at(ur,-s*zz,base+h),F.at(ur,s*zz,base+step*.5+h),h>.9?.075:.032,.055,0x6a4328,false);
    solid(F,ur,0,base+step/4,.052,run+.014,step*.5+1.7);
  }
  for(let sign of [-1,1]){
   let h=sign<0?mid:top,V=sign*(zz+gap*.5);
   const wide=3.506;
   solid(F,0,V,h-.061,wide,gap+.014,.122);
   for(let q=0;q<6;q++){
    box(i,F,'bamboo',0,V+gap*((q+.5)/6-.5),h-.033,wide,gap/6-.003,.066,col(wood).multiplyScalar(.712+r()*.489),false,true)
   }
   for(let u of [-1.47,-.93,0,.93,1.47])box(i,F,'bamboo',u,V,h-.127,.093,gap,.117,0x5e3b22,false,true);
   box(i,F,'bamboo',0,sign*(end-.153),h-.14,wide,.089,.139,0x553b29,false,false);
  }
  // Narrow central light well, with rails on the unsupported edges.
  for(let [z,h] of [[-zz,mid],[zz,top]]){
   let k=j===3&&z>0;
   let x=k?-.544:0,W=k?2.223:1.214;
   for(let y of [.065,.476,.918])box(i,F,'bamboo',x,z,h+y,W,.056,y>.9?.061:.039,0x6a472d,false,false);
   for(let ax of [x-W/2,x,x+W/2])box(i,F,'bamboo',ax,z,h+.463,.047,.054,.914,0x5d3c28,false,false);
   solid(F,x,z,h+.449,W,.055,.89);
  }
  if(j===3)continue;
  // A small iron pocket shutter can swing into the stairwell without blocking the tread.
  const wall=F.move(0,B-R-.067,0);
  const pivot=new T.Group();pivot.position.fromArray(wall.at(-.159,0,top+1.015));pivot.rotation.y=wall.a;S.inside.add(pivot);
  const s=new Batch('窄窗木扇',pivot);
  for(let k=0;k<3;k++)s.box(S.materials.bamboo,(k+.5)*.108,.226,0,.106,.504,.031,0,0x61432f,false,true);
  for(let y of [.056,.397])s.box(S.materials.rust,.151,y,-.019,.295,.035,.014,0,0x473326,false,false);
  s.box('bronze',.285,.227,-.052,.03,.044,.081,0xbb8647,false,false);s.flush();
  let open=j!==1,phase=+open;
  pivot.rotation.y=wall.a+phase*1.874;
  S.interact.push({pos:wall.at(.07,-.087,top+1.256),reach:1.52,label:()=>open?'合上木窗':'推开木窗',action:()=>{open=!open;return open?'木窗已推开，窗外是智华教学楼。':'木窗已合上。'}});
  S.updates.push(dt=>{let t=+open;if(Math.abs(t-phase)>.0001){phase+=(t-phase)*(1-Math.exp(-dt*6.3));pivot.rotation.y=wall.a+phase*1.874}})
 }
 // Leave both flights and the entire half-landing open for headroom on the return.
 const y=deck+step*4;
 box(b,F,'soil',0,-.032,y-.078,1.215,1.541,.156,0x9b9281,true,true);
 box(b,F,'bamboo',0,1.21,y-.098,3.45,.885,.116,0x695341,false,false);
 for(let [u,v,w,d] of [[.585,-.003,.052,1.55],[-.585,-.003,.052,1.55],[0,-.766,1.177,.047]]){
   solid(F,u,v,y+.452,w,d,.88);
   for(let h of [.121,.523,.916])box(b,F,'rust',u,v,y+h,w,d,.036,ink,false,true)
 }
 for(let [u,v] of [[.585,.75],[.585,-.75],[-.585,-.75],[-.585,.75]])box(b,F,'rust',u,v,y+.457,.042,.042,.916,ink,false,true);
 for(let j=0;j<4;j++){
   const lightY=j*step+1.846;
   S.addLight(F.at(-.36,.116,lightY),3.28,3.27,0xffe0ae,true);
 }
 spawn('避世楼 · 三层窄窗',F.at(.23,1.145,step*2+deck+1.65),F.at(.01,1.681,step*2+deck+1.293),'按 E 开合木窗。窗扇与木梯按旧屋形制补建。','室内');
}
function rooftop(S){
 const {old:F,b,n,materials,extraTrees,solid,rand:r,group,box}=S;
 const y=4*step+deck;
 // An asymmetrical crown is visible above the eastern corner in views 393–395.
 let [x,t,z]=F.at(-.013,-.074,y+.035);
 const root=V(x,t,z),forks=new Soup();
 const trunk=S.materials.bamboo;
 const roots=[[-.43,.75],[.82,.63],[.29,-.71],[-.63,-.34],[.74,-.31]];
 for(let [u,v] of roots){
  let base=F.at(-.013,-.074,y+.4);
  for(let k=0;k<4;k++){
   let f=(k+1)/4,tip=F.at(-.013+u*f*.626,-.074+v*f*.729,y+.30*(1-f)**2+.043+r()*.035);
   n.rod(trunk,base,tip,.086-.017*k,0x5e452c,7,.78);
   base=tip;
  }
 }
 b.oval('white',x,t,z,.489,.112,.541,.52,0x625440,10,false);
 S.colliders.push({center:[x,t+.745,z],cylinder:[1.49,.229]});
 const base=root.clone().add(V(.003,.86,-.113)),core=root.clone().add(V(1.196,2.75,-.68));
 b.rod(trunk,root.toArray(),base.toArray(),.142,0x684c34,9,.85);
 for(let k=0;k<22;k++){
   const phi=k*2.39996,l=(.81+.45*r())*(1.81-.68*k/22),dx=Math.cos(phi)*l,dz=Math.sin(phi)*l;
   let a=base.clone().add(V(.27*dx+.51,.21+k*.053,.36*dz-.027)),v=root.clone().add(V(dx+1.197,1.988+k*.081+r()*.327,dz-.68));
   b.rod(trunk,base.toArray(),a.toArray(),k%2?.059:.037,0x67472c,6,.68,true);
   b.rod(trunk,a.toArray(),v.toArray(),.033,0x775538,6,.26,true);
   for(let j=0;j<15;j++){
    let u=j*2.398+phi,p=v.clone().lerp(a,r()*.394),tip=p.clone().add(V(Math.cos(u)*(.4+r()*.45),-.216+r()*1.14,Math.sin(u)*(.476+.41*r())));
    let c=col(0x90a779).multiplyScalar(.45+.5*r()+k*.017);
    crownCard(forks,p,tip,.81+r()*.512,(r()-.5)*PI,c,core)
   }
 }
 const canopy=forks.toMesh(leaves('oak'),true,true);canopy.name='避世楼 · 屋顶小树';
 canopy.geometry.translate(-x,-t,-z);canopy.position.set(x,t,z);group.add(canopy);
 S.updates.push((dt,time)=>{canopy.rotation.z=.008*U.wind.value*(Math.sin(time*1.65)+.404*Math.sin(2.628*time+.37))});
}
