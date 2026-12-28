// East-facing reading gallery below the long stair. The number of shelves,
// leg returns, pad colours, central rail and vent positions follow the
// library photograph. Local bay lengths are inferred from book and seat sizes.
import * as T from 'three';
import {PI,seedRand,shift,p3} from './kit.js';
import {tileW,tileH,CW,CH} from './catalogue.js';
import {datum as B} from './plan.js';

function folios(k,p,angle) {
 const pos=[],uv=[],rgb=[],indices=[],r=seedRand(194923);
 function face(j,points,a,b,c,d,lit){
  const i=pos.length/3,u=(j%8)*tileW,v=(j>>3)*tileH;
  for(let q=0;q<4;q++){
   pos.push(...points[q]);
   const tone=lit*(q<2?.813:1);
   rgb.push(tone,tone,tone);uv.push((u+(q===0||q===3?a:c))/CW,1-(v+(q<2?d:b))/CH);
  }
  indices.push(i,i+1,i+2,i,i+2,i+3)
 }
 function volume(id,x,y,z,w,h,d,shift){
  const t=.0035,v=z-d;
  const P=(u,i,f)=>[x+u+(i?shift:0),y+i,f];
  const col=.774+.262*r();
  face(id,[P(t,0,z),P(w-t,0,z),P(w-t,h,z),P(t,h,z)],4,4,30,251,col);
  face(id,[P(0,0,z-t),P(t,0,z),P(t,h,z),P(0,h,z-t)],2,4,6,251,.79*col);
  face(id,[P(w-t,0,z),P(w,0,z-t),P(w,h,z-t),P(w-t,h,z)],28,4,33,251,.72*col);
  face(id,[P(0,0,v),P(0,0,z-t),P(0,h,z-t),P(0,h,v)],151,6,40,251,.719*col);
  face(id,[P(w,0,z-t),P(w,0,v),P(w,h,v),P(w,h,z-t)],40,6,158,251,.84*col);
  face(id,[P(0,h,z-t),P(w,h,z-t),P(w,h,v),P(0,h,v)],167,8,188,239,.96*col);
  face(id,[P(t,h,z),P(w-t,h,z),P(w,h,z-t),P(0,h,z-t)],3,2,31,7,.86*col);
 }
 return {
  books(u,y,w,j,row){
   if(!k.mm.jackets)return;
   const gap=j===8&&row===2||j===4&&row===1||j===10&&row===3;
   if(gap||r()<.046)return;
   const n=Math.floor(8+r()*12),limit=u+w*.5-.037;
   let x=u-w*.5+.057+r()*.144;
   const palette=(7*j+row*13+4)%64;
   for(let i=0;i<n;i++){
    const width=.018+.022*r(),height=.212+.085*r();
    const turn=i===n-1&&r()>.314?.032+.061*r():0;
    if(x+width+turn+.004>limit)break;
    const id=(palette+Math.floor(i*(.501+r()*2.641)))%64;
    volume(id,x,y+.011,.315-.045*r(),width,height,.177+.068*r(),turn);
    x+=width+.002+.0016*r();
    if(i===7&&r()>.75)x+=.037;
   }
  },
  finish(id){
   if(!indices.length)return;
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
   g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);
   g.computeVertexNormals();g.computeBoundingSphere();k.geos[id]=g;
   k.primitive(id,p,B,1,1,1,0xffffff,'jackets',angle);
  }
 };
}
// The first-floor photo locates the junction of two wall runs by a break
// in the illuminated shelf lines. Treads are cut on the bias at the bottom
// of this junction. Coordinates below are measured from the inside corner.
export function pictureWall(k){
 const ox=-184.966,oz=-34.326;
 const P=(x,z)=>[ox+x,oz+z],W=p=>P(...p),height=.166,top=9*height;
 const mix=(a,b,t=.5)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
 const block=(x,z,y,w,d,h,c,m='veneer',col=false)=>k.box(P(x,z),B+y,w,h,d,c,m,0,false,col);
 const rail=(p,y,q,t,r,c=0xe6e6e4,m='tubMetal',type='round')=>k.rod(p3(W(p),B+y),p3(W(q),B+t),r,c,m,type);
 const face=(a,b,h,t,d,c,m='veneer',s=0)=>k.wall(W(a),W(b),B+h,t,d,c,m,false,false,s);
 const wood=[0x8f6241,0x8e6041,0x946847,0x8a5d3f,0x8d6143],honey=0xac8159;
 function slab(poly,t,thickness,collision=true,c=0x996d48,m='veneer',edge=0x8b5d42){
  const ring=poly.map(W);k.slab(ring,B+t,thickness,c,m,[],{cast:false,collision,edge,under:0x554433,side:m,uv:.619});
 }
 const railPt=i=>[3.455-.081*i,5.41-.329*i];
 const ends=i=>{
  const p=railPt(i);
  return [[p[0]-.936,p[1]+.947],[p[0]+1.119,p[1]-1.123]];
 };
 const L=i=>ends(i)[0],R=i=>ends(i)[1],t0=[0,1,3,5,7,9];
 const xEnd=6.625,zEnd=9.577;
 const postsL=[[2.994,zEnd],[2.211,zEnd],[1.291,zEnd],[.974,6.467],[.452,4.477]];
 const postsR=[[xEnd,3.928],[xEnd,3.132],[xEnd,2.31],[xEnd,1.5],[xEnd,.756]];
 const seats=[];
 function plank(a,b,h,i){
  face(a,b,h-.029,.029,.034,honey);
  if(i){
   face(a,b,h-.045,.008,.019,0x563420,'wood');
   face(a,b,h-.308,.231,.019,wood[i]);
  }
  for(let j=1;j<4;j++){
   const n=mix(a,b,j/4),d=mix(a,b,j/4+.0014);
   face(n,d,h-(i?.31:.156),i?.254:.127,.023,0x563a29,'wood');
  }
 }
 function pad(a,b,next,side,h,t,c){
  const edge=mix(a,b,t);
  const q=mix(edge,next,.278),r=Math.atan2(a[1]-b[1],b[0]-a[0]);
  k.primitive('smooth',W(q),B+h+.041,.871,.091,.417,c,'textile',r);
  k.box(W(q),B+h+.027,.769,.045,.31,0x454b4b,'textile',r);
  seats.push([W(q),B+h-.356,r,side]);
 }
 for(let j=0;j<4;j++){
  const h=t0[j+1]*height,a=postsL[j],b=L(t0[j]),f=postsL[j+1],g=L(t0[j+1]);
  const left=[a,b,g,f];
  if(j===2)left.push([.356,6.467],[.356,zEnd]);
  if(j===3)left.push([.356,4.477],[.356,6.46]);
  slab(left,h,h,true,wood[j]);
  plank(a,b,h,j);
  if(j===1||j===2)pad(a,b,mix(f,g,.772),1,h,.772,j===1?0x20456c:0x6c747b);
  const A=R(t0[j]),D=R(t0[j+1]),F=postsR[j],G=postsR[j+1];
  slab([A,F,G,D],h,h,true,wood[j]);plank(A,F,h,j);
  if(j===1||j===3)pad(A,F,mix(D,G,.314),1,h,.314,j===1?0x717578:0x354762);
 }
 slab([postsL[4],L(7),L(9),R(9),R(7),postsR[4],[xEnd,.349],[.346,.349],[.346,4.477]],top,top,true,0x916240);
 plank(postsL[4],L(7),top,4);plank(R(7),postsR[4],top,4);
 pad(postsL[4],L(7),mix([.36,3.599],L(8),.428),1,top,.428,0x797e82);
 pad(R(7),postsR[4],mix(R(9),[xEnd,.36],.534),1,top,.534,0x273f63);
 // One tread appears pale in every two, with an inset on alternating ends.
 for(let i=0;i<9;i++){
  const h=(i+1)*height,l=L(i),r=R(i),m=L(i+1),n=R(i+1);
  slab([l,r,n,m],h,h,false,wood[i%5]);
  plank(l,r,h,0);
  if((i&1)===1){
   const a=i===1?.037:.088,b=i===1?.948:i===3?.964:.926;
   const u=mix(l,r,a),v=mix(l,r,b),w=mix(m,n,a),z=mix(m,n,b);
   const tint=0xece6da;
   slab([u,v,z,w],h+.006,.009,false,tint,'desk',0xd6cebb);
   face(u,v,h-height+.006,height-.001,.033,0xe9e6db,'desk');
   face(u,v,h-.013,.017,.041,0xeae5d6,'alum');
   for(const d of [.104,.161])face(mix(u,w,d),mix(v,z,d),h+.006,.0017,.007,0xcfc6b0,'alum');
   for(let j=0;j<5;j++)face(mix(u,v,.154+j*.153),mix(u,v,.155+j*.153),h-height+.006,height-.021,.034,0xaea998,'alum');
  }
 }
 const flat=[p3(W(L(0)),B+.027),p3(W(R(0)),B+.027),p3(W(R(9)),B+top+.004),p3(W(L(9)),B+top+.004)];
 k.hit.collision(flat,[0,1,2,0,2,3]);
 // The central balustrade follows the oblique run. The polished rail is
 // a separate tube from the brackets, so its silhouette reads at 4K.
 const rh=i=>1.021+i*height;
 const rBase=1.21,rEnd=8.738;
 // Tangent returns on the two end posts. Leaving the long central span
 // straight keeps its specular highlight continuous along the stair.
 const elbow=(i,t)=>{
  const corn=new T.Vector3(...p3(railPt(i),rh(i)));
  const end=new T.Vector3(...p3(railPt(t),rh(t)));
  const leg=corn.clone().add(new T.Vector3(0,-corn.distanceTo(end),0));
  return new T.TubeGeometry(new T.QuadraticBezierCurve3(leg,corn,end),10,.0225,16);
 };
 const low=rBase+.205,high=rEnd-.312;
 k.geos.galleryElbowA=elbow(rBase,low);k.geos.galleryElbowB=elbow(rEnd,high);
 for(const id of ['galleryElbowA','galleryElbowB'])k.primitive(id,P(0,0),B,1,1,1,0xe6e6e4,'tubMetal');
 rail(railPt(low),rh(low),railPt(high),rh(high),.0225);
 for(const i of [rBase,5.355,rEnd]){
  const q=railPt(i),l=(Math.floor(i)+1)*height;
  const span=i===rBase?.205:i===rEnd?.312:0;
  rail(q,l,q,rh(i)-span*Math.hypot(.081,.329,height)+.004,span?.0225:.0207);
  rail(q,l,q,l+.021,.062);
  rail(q,l+.021,q,l+.041,.037);rail(q,l+.041,q,l+.047,.024,0x414348,'rubber');
  for(const sign of [-1,1]){
   const u=[q[0]+sign*.048,q[1]-.003];
   rail(u,l+.021,u,l+.024,.0041,0x535250,'alum','tube');
  }
 }
 // L-shaped luminous wall, with the library's sparse clusters of spines,
 // vitrines and wayfinding stripes. The individual titles are illustrative.
 k.mm.wallbox=k.mm.lamp.clone();k.mm.wallbox.emissive.setHex(0xeff6ff);k.mm.wallbox.emissiveIntensity=2.51;
 const names=['新书','文学','旅行','设计','绘画','摄影','社会','教育','历史','自然','天文','数学','工程','艺术','环境'];
 function bays(side,count,end){
  const angle=side?0:PI/2,w=(end-.356)/count;
  const shelf=folios(k,P(0,0),angle);
  const local=(s,d)=>side?[s,d]:[d,s];
  const draw=(s,d,y,a,b,h,c,m='alum',hit=false)=>k.box(W(local(s,d)),B+y,a,h,b,c,m,angle,false,hit);
  const top=3.463,gap=.387;
  const wall=(end+.356)*.5;
  draw(wall,.005,2.298,end-.346,.245,4.632,0x865b42,'veneer',true);
  draw(wall,.137,3.983,end-.363,.342,1.071,0x77604b,'veneer');
  for(let j=0;j<count;j++){
   const p=.356+j*w,b=p+w,s=(p+b)*.5,offset=side?0:(j>=6?2:j>=4?1:0);
   const low=height*(9-2*offset),h=top-low;
   draw(s,.176,low*.5,w-.003,.359,low-.002,0x956749,'veneer',true);
   draw(s,.136,(low+top)*.5,w-.013,.044,h-.019,0xf2f6fd,'wallbox');
   draw(s,.331,top-.142,w-.031,.047,.179,0xe6c98f,'desk');
   draw(p+.056,.357,top-.142,.041,.088,.014,0xc0995d,'alum');
   const pa=side?p:b,pb=side?b:p;
   const id=side?9+j:8-j;
   k.sign(W(local(pa+(pb-pa)*.043,.362)),W(local(pb-(pb-pa)*.043,.362)),B+top-.142,.085,names[id]+'    /    '+String(id+11),'#e4e6df','#56808a',42);
   draw(p,.247,(low+top)*.5,.024,.315,h+.007,0xe5e3d8);
   draw(p,.406,(low+top)*.5,.029,.023,h,0xcac5b7);
   for(let row=-offset;row<4;row++){
    const y=1.494+.017+gap*row;
    const f=Math.max(y,low+.018);
    draw(s,.265,f,w-.012,.311,.021,0xe4dfd3);
    draw(s,.418,f+.001,w-.018,.012,.027,0xb8afa5);
    if(row===3&&((!side&&(j===2||j===3))||side&&j===2)){
     trinkets(side,j,s,f,local);
    }else shelf.books(side?s:-s,f,w,id,row+offset);
   }
   draw(s,.254,top-.234,w-.012,.302,.021,0xf4ede5);
  }
  draw(end,.255,2.289,.036,.323,2.329,0xb9afa5);
  draw(wall,.249,top+.013,end-.308,.464,.041,0x9f7959,'veneer');
  const mark=side?.665:6.733,slot=side?4.054:3.982;
  draw(mark,.363,slot,.739,.044,.251,0xf8f7ef,'read');
  draw(mark,.388,slot,.679,.021,.203,0x696868);
  for(let j=0;j<6;j++)draw(mark,.409,slot-.085+.034*j,.678,.026,.019,0xf2eee8,'read');
  shelf.finish(side?'litGalleryB':'litGalleryA');
 }
 function trinkets(side,j,s,y,local){
  if(side){
   for(const [off,r,c] of [[-.289,.152,0x748e94],[.012,.09,0x95774b],[.246,.127,0x324760]]){
    k.primitive('smooth',W(local(s+off,.286)),B+y+r+.016,2*r,2*r,2*r,c,'desk');
   }
  }else{
   const color=j===2?0x394263:0x85684a;
   const pt=(a,d)=>local(s+a,.286+d);
   k.primitive('smooth',W(pt(0,0)),B+y+.159,.103,.116,.271,color,'desk');
   for(const a of [-.081,.082])for(const d of [-.025,.029])rail(pt(a,d),y+.154,pt(a*1.21,d),y+.017,.014,color,'desk');
   rail(pt(-.083,0),y+.182,pt(-.154,0),y+.263,.039,color,'desk');
   rail(pt(-.134,0),y+.243,pt(-.216,0),y+.237,.027,color,'desk');
   rail(pt(.111,0),y+.185,pt(.193,0),y+.116,.012,color,'desk');
  }
 }
 bays(false,9,zEnd);bays(true,6,xEnd);
 block(.149,.151,2.318,.415,.422,4.631,0x76543b,'veneer',true);
 // Timber reveal at the soffit. Thin incandescent-coloured accents at
 // the edges, with a larger diffuse ceiling panel over the high landing.
 const canopy=[[-.077,-.061],[xEnd,-.061],[xEnd,4.738],[4.726,5.511],[2.763,zEnd],[-.077,zEnd]];
 k.slab(canopy.map(W),B+4.333,.108,0x886041,'veneer',[],{cast:false,collision:false,edge:0x865b42,under:0x865f46,side:'veneer',soffit:'veneer'});
 // The right edge of the ceiling drops towards the adjacent flight.
 const beamA=[4.444,3.284],beamB=[xEnd,3.317],hMin=3.081;
 const hi=x=>B+4.231-(4.231-hMin)*((x-ox)-beamA[0])/(xEnd-beamA[0]);
 const right=[beamA,beamB,[xEnd,.28],[beamA[0],.28]];
 k.slab(right.map(W),hi,.072,0x835e43,'veneer',[],{cast:false,collision:false,edge:0x74503b,under:0x845e44,side:'veneer',soffit:'veneer'});
 k.panel(W(beamA),W(beamB),B+4.218,B+hMin-.058,B+4.282,B+4.282,0x75523c,'veneer');
 k.panel(W(beamB),W([xEnd,.28]),B+hMin-.049,B+hMin-.049,B+4.277,B+4.277,0x785742,'veneer');
 block(2.663,3.127,4.174,2.751,1.184,.071,0x87765e,'alum');
 block(2.663,3.127,4.123,2.637,1.094,.043,0xfff8ed,'lamp');
 for(const d of [-1.359,1.359])block(2.663+d,3.127,4.134,.036,1.268,.074,0xa9a393,'alum');
 for(const d of [-.574,.574])block(2.663,3.127+d,4.151,2.651,.024,.061,0xb3a598,'alum');
 for(let t=0;t<8;t++){
   const q=1.514+.328*t;
   block(q,3.127,4.089,.013,1.082,.021,0xb3afa5,'alum')
 }
 // Timber return above the two air slots.
 block(.515,6.914,4.208,.963,5.349,.044,0x71543d,'veneer');
 for(const [q,y,rot] of seats)k.seat(q,y,rot,'在灯光书墙前落座',.433);
 k.spawn('一丹一层 · 灯光书墙',P(7.551,8.026),B,P(2.114,3.321),B+1.763);
}

