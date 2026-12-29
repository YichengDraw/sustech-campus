import {gardenDoor} from './terrace.js';
// Individual ochre pressure-equalised panels and glazed returns. Small
// recessed reveals give each window a sill and its own interior shadow.
import {at,p3,distance,yaw,edgeLoop} from './kit.js';
import {west,east} from './windowRows.js';
import {upper,roofY} from './plan.js';
const alloy=0xb5bcbd,ink=0x394248,seal=0x683326;
const palette=[0xb45534,0xc66843,0xb9623a,0xb25b34,0xc26639,0xc56a46];
const yidanFired=[0x723920,0x793e24,0x783a22,0x72391e,0x804026,0x7a4023];
function upright(k,a,b,y0,y1,label,col){
 const uv=k.atlas.label(label,col,'',52);
 k.face([p3(a,y0),p3(a,y1),p3(b,y1),p3(b,y0)],0xffffff,'sign',uv);
}
function libraryName(k,a,b){
 function text(dx,dy,depth,color){
  const point=t=>at(a,b,t+dx,depth);
  const letters='一丹图书馆';
  for(let j=0;j<5;j++)k.sign(point(.174),point(.837),26.26-j*1.29+dy,1.234,letters[j],color);
  upright(k,point(.224),point(.781),20.519+dy,15.62+dy,'Yidan Library',color);
 }
 text(-.019,-.048,.084,'#782f20');
 text(.012,.015,.117,'#fff8ef');
}
function rail(k,poly,roof){
 const n=poly.length,ring=poly.map((a,i)=>{
  const [x,z]=at(poly[(i+n-1)%n],a,1,-1),[u,v]=at(a,poly[(i+1)%n],0,-1);
  const sx=x-a[0],sz=z-a[1],tx=u-a[0],tz=v-a[1];
  const f=1.148/(1+sx*tx+sz*tz);
  return [a[0]+(sx+tx)*f,a[1]+(sz+tz)*f];
 });
 edgeLoop(ring,(a,b)=>{
  k.rod(p3(a,roof(...a)+.962),p3(b,roof(...b)+.962),.022,ink);
  const n=Math.round(distance(a,b)/.141);
  for(let i=0;i<n;i++){
   const p=at(a,b,i/n),d=i%8===0?.026:.014;
   k.box(p,roof(...p)+.483,d,.96,d,ink,'alum');
  }
 });
}
// The unused UV set stores a local horizontal coordinate and the true
// length of the bay. These disambiguate the two faces at a corner, even
// looking at the same pane from the reading room. See towerFinish.js.
function pane(k,a,b,lo,ha,hb,color,face=6,pitch=0){
 k.face([p3(a,lo),p3(b,lo),p3(b,hb),p3(a,ha)],color,'towerGlass',
  [[face,pitch],[face+1,pitch],[face+1,pitch],[face,pitch]]);
}
function steppedWindow(k,c,d,y0,y1,v,face=6,pitch=0){
 const tint=k.blend(0x69818b,.052);
 pane(k,c,d,y0,y1,y1,tint,face,pitch);
 for(let u of [c,d])k.box(u,(y0+y1)*.5,.031,y1-y0,.088,ink,'alum',yaw(c,d));
 k.wall(c,d,y0,.026,.107,ink,'alum');
 k.wall(c,d,y1-.029,.029,.079,ink,'alum');
 // Flashings sit proud of the pressed clay. Thin gaskets keep the seam
 // legible in raking illumination without painting it on the outer glass.
 k.wall(c,d,y0+.031,.019,.153,0x7f8582,'alum',false,false,.025);
 k.wall(c,d,y1-.055,.044,.111,0x212426,'rubber',false,false,.017);
 for(let j=y0+v;j<y1-.15;j+=v)k.wall(c,d,j-.014,.028,.076,ink,'alum');
 // Powder-coated rebates brighten the inside of the fourth-floor grid.
 if(y0>14.47 && y0<19.01 && y1>15.1 && Math.min(c[0],d[0])> -185.1 && Math.min(c[1],d[1])> -15.344){
  const low=Math.max(y0,15),high=Math.min(y1,19.115),turn=yaw(c,d);
  if(high>low+.087){
   const nib=Math.min(.067,.044/distance(c,d)),start=at(c,d,nib),finish=at(c,d,1-nib);
   for(const t of [nib,1-nib])k.box(at(c,d,t,-.056),(low+high)*.5,.024,high-low,.017,0xe0e3df,'read',turn);
   for(let j=low+v;j<high-.15;j+=v)k.wall(start,finish,j-.011,.022,.017,0xd6dbd8,'read',false,false,-.059);
   k.wall(start,finish,low+.004,.029,.017,0xdadfdf,'read',false,false,-.073);
   k.wall(start,finish,high-.032,.028,.017,0xe4e6e1,'read',false,false,-.068);
  }
 }
}
function endWall(k,a,b,roof,south){
 const n=south?7:16;
 const get=t=>at(a,b,t);
 k.barrier(a,b,10,Math.max(roof(...a),roof(...b))-10,.127);
 for(let i=0;i<n;i++){
  const t=i/n,u=(i+1)/n,A=get(t),B=get(u);
  const y=roof(...A),Y=roof(...B);
  pane(k,A,B,10,y-.004,Y-.004,k.blend(0x566c76,.116));
  k.box(A,(10+y)*.5,.061,y-10,.111,ink,'alum',yaw(a,b));
  // Clear panes are separated by alternating horizontal transoms and black gaskets.
  for(let j=1;j<35;j++){
   let height=10+j*.5;
   if(![3,6,8,10,12,14,17,20,22,24,27,30,32].includes(j)||height>Math.min(y,Y)-.24)continue;
   k.wall(A,B,height-.019,.038,.082,j===10?ink:0x313337,'alum');
  }
  if(i===n-1)k.box(B,(10+Y)*.5,.065,Y-10,.129,ink,'alum',yaw(a,b));
 }
 k.rod(p3(a,roof(...a)),p3(b,roof(...b)),.041,ink);
}
function louvre(k,c,d,y){
 k.wall(c,d,y,.502,.028,0x653626,'alum');
 for(let j=0;j<7;j++)k.wall(c,d,y+.026+j*.072,.023,.095,0xac5130,'clay',false,false,.041);
}
// Direction of a saw tooth from the roof plan. The short northern return
// of every west-facing bay is clear, opposite on the other side.
function folded(k,a,b,index,openings,isWest,roof,service=false){
 const fullVision=isWest&&index>=17&&index<=50&&!service;
 const low=fullVision?14:10;
 const mid=at(a,b,.5),y=roof(...mid),turn=yaw(a,b);
 // On the long east elevation the glazed return faces southeast.
 // Its projected width in the oblique panorama is about a quarter-bay.
 const c=at(a,b,!service&&!isWest?.246:.012,service?.462:.568),d=b,pitch=distance(a,b);
 const tone=(service?palette:yidanFired)[(index*11+(index>>2))%palette.length];
 if(fullVision){
  if(index===21)gardenDoor(k,a,b);else steppedWindow(k,a,b,10,14,1.);
  k.wall(a,b,13.93,.105,.131,alloy,'alum');
  if(index!==21)k.barrier(a,b,10,4,.102);
 }
 // Clear return and its closure connect the inside of the corner to the
 // exterior wall without putting a collider across the recess.
 steppedWindow(k,a,c,low,y-.034,1.,2,pitch);
 k.barrier(a,c,low,y-low,.075);
 k.barrier(c,d,low,y-low,.087);
 k.face([p3(a,y-.036),p3(b,y-.036),p3(c,y-.036)],0x9ba09f,'roof');
 k.face([p3(c,low),p3(b,low),p3(a,low)],0xb9babb,'alum');
 for(const [u,v]of [[c,d],[a,c]]){
  k.wall(u,v,y-.061,.072,.127,alloy,'alum');
  k.wall(u,v,low,.088,.118,0x968e82,'alum');
 }
 k.box(c,(y+low)*.5,.041,y-low,.094,0x4e3830,'alum',yaw(c,d));
 if(!service){
  // Recessed steel box behind the stop of each unit. The lip screens
  // the white powder coating on the room side from the external view.
  const az=yaw(c,d);
  k.box(at(c,d,.983,-.034),(y+low)*.5,.036,y-low,.097,0x312b28,'rubber',az);
  k.box(at(c,d,.991,-.013),(y+low)*.5,.027,y-low,.101,0x433429,'alum',az);
 }
 k.box(d,(y+low)*.5,.032,y-low,.061,0x473839,'alum',turn);
 const stop=y-.055,row=Math.ceil((stop-10)*2);
 for(let j=(low-10)*2;j<row;){
  const start=10+j*.5;
  const light=u=>u>=1&&u<row-1&&openings.includes((u-1).toString(36).toUpperCase());
  if(light(j)){
   let last=j;while(light(last+1))last++;
   steppedWindow(k,c,d,start,10+(last+1)*.5,.5,4,pitch);
   j=last+1;
  }else{
   const height=Math.min(start+.5,stop)-start;
   if(height>.017){
    if(!service&&isWest&&[9,15].includes(index)&&[6,7,15,16].includes(j))louvre(k,c,d,start);
    else{
     k.wall(c,d,start+.0045,height-.009,.123,k.blend(tone,.044),'clay',true);
     if(!service&&height>.032){
       k.wall(c,d,start+.006,.008,.121,0x804632,'clay',false,false,.003);
       k.wall(c,d,start+height-.01,.005,.121,0x9d6040,'clay',false,false,.002)
     }
     k.wall(c,d,start-.005,.01,.106,seal,'clay');
     if(!service){
      const u=at(c,d,.011,-.065),v=at(c,d,.985,-.065);
      k.panel(v,u,start+.004,start+.004,start+height-.003,start+height-.003,0xeae9e2,'solid');
     }
    }
   }
   j++;
  }
 }
 if(isWest&&!service&&index===57)libraryName(k,c,d);
}
export function foldedLibrary(k){
 const poly=upper.yidan;
 let westPanel=0;
 edgeLoop(poly,(a,b,i)=>{
  if(i===7||i===9){endWall(k,a,b,roofY,i===7);return;}
  const n=[18,4,3,5,4,19,5,0,44][i];
  for(let j=0;j<n;j++){
   const isWest=i<7,index=isWest?westPanel++:j;
   folded(k,at(a,b,j/n),at(a,b,(j+1)/n),index,(isWest?west:east)[index],isWest,roofY);
  }
 });
 rail(k,poly,roofY);
}
export function centreScreen(k,poly,roof){
 // The public service wing has its high point to the north, and the
 // bilingual UNIVERSITY CENTER fascia toward the southwest steps.
 let col=0;
 edgeLoop(poly,(a,b,i)=>{
  if(i===5||i===8){endWall(k,a,b,roof,i===8);return;}
  const n=Math.round(distance(a,b)/1.471);
  for(let j=0;j<n;j++){
   const key=i<5?44-Math.round(44*col/46):Math.round(44*(col-46)/46);
   const mask=east[Math.max(0,Math.min(east.length-1,key))]||'';
   folded(k,at(a,b,j/n),at(a,b,(j+1)/n),col++,mask,i<5,roof,true);
  }
 });
 const a=poly[5],b=poly[6];
 const faceA=at(a,b,.013,-.057),faceB=at(a,b,.992,-.057);
 k.panel(faceA,faceB,14.911,14.911,roof(...faceA)-.098,roof(...faceB)-.098,0x9cacb3,'alum');

 for(const [title,y,h]of [['SUSTech   南科大中心',16.794,.858],['UNIVERSITY CENTER',15.864,.956]]){
  const tx=(t,d)=>at(a,b,t,d);
  k.sign(tx(.121,.139),tx(.642,.139),y,h,title,'#071013');
  k.sign(tx(.119,.215),tx(.64,.215),y+.024,h,title,'#253034');
 }
 const u=poly[0],v=poly[1];
 for(const [title,x0,x1,y0,y1] of [['SUSTech   南科大中心',.029,.047,24.639,20.231],['UNIVERSITY CENTER',.012,.027,24.61,20.218]]){
  const pa=at(u,v,.0011,.462),pb=at(u,v,1/16);
  upright(k,at(pa,pb,x0*16,.141),at(pa,pb,x1*16,.141),y0,y1,title,'#101926');
 }
 rail(k,poly,roof);
}
