import {at,positive,distance,PI,p3,rad,yaw,edgeLoop,shift,frame,faceFrame,expand,shade,datum,A,B,id,cw,loop,section,blocks,resolve,fillet,lineFace,roundRect,ink,shadow,steel,metal,silver,bronze,honey,gold,glass,ash,beige,stone,plots,contains,seedRand} from './buildings.js';
import {terrace} from '../tanglang/highrise.js';
const dark=0x343535,gray=0x626260,marble=0xc8c1b6,brass=0xb68d69;
function podium(city,key,deck){
 const k=city.k,line=plots[key],front=key==='A',near=city.near('汉园茗院 · '+key+'区檐口',front?[1060,2]:[1124,185],289);
 const shape=cw(terrace(line,1.83,4));
 const origin=front?[1068,6]:[1136,186];
 city.include('garden-'+key,deck,shape,origin);
 const top=front?deck-.91:deck-.49;
 city.wall(shape,-4.05,1.255,1,24,0x5a564f,{pitch:4.27,close:false});
 edgeLoop(shape,(a,z,i)=>{
   const m=distance(a,z);
   if(m<.028)return;
   const glazing=front?(a[0]<1088||a[1]<-29):a[0]<1110;
   city.edge(a,z,1.255,top,2,glazing?23:24,glazing?0x554f4d:0x6c685f,{pitch:3.76});
   if(m<3.72)return;
   const cols=Math.max(1,Math.round(m/5.43));
   const y=top*.52+.613;
   for(let j=0;j<cols;j++){
    city.pier(a,z,j/cols,.07,top-.077,.483,.467,dark);
    if(glazing){
     city.pier(a,z,(j+.501)/cols,1.3,top,.139,.18,steel,0,near);
     city.strip(...section(a,z,(j+.129)/cols,(j+.736)/cols),y-.426,y-.322,.182,0xffdbc1,.404,-1.72,near);
    }
   }
   if(front)for(let q=0;q<7;q++){
     const y=top+.116*q;
     city.strip(a,z,y-.041,y+.034,.394,0x74736d,.372,0,near);
   }
 });
 city.band(shape,top- .1,deck+.018,.358,0x4d4d49,.314);
 city.band(shape,deck-.182,deck-.077,.488,0x938879,.456);
 city.band(shape,(1.255+top)*.5-.41,(1.255+top)*.5+.52,.34,0x5b5b55,.28);
 city.band(shape,(1.255+top)*.5-.532,(1.255+top)*.5-.41,.47,0x343330,.405);
 k.zone='长源平台'+key;
 k.slab(shape,deck,.218,0xe2dcce,'slabs',[],{uv:.26,edge:0x706c68,cast:true});
 // Paving joints, coping, and safety glazing on the garden edge.
 city.band(shape,deck,deck+.395,.33,0x746e66,.13);
 city.band(shape,deck+.358,deck+.426,.402,beige,.152);
 city.band(shape,deck+1.098,deck+1.165,.074,0x4f504d,.035);
 edgeLoop(shape,(a,z)=>{
  const d=distance(a,z);
  if(d<.03)return;
  k.barrier(a,z,deck,1.162);
  lineFace(k,a,z,deck+.392,deck+1.12,0xa5bbbf,'glass');
  const n=Math.max(1,Math.round(d/1.85));
  for(let j=0;j<n;j++)city.pier(a,z,j/n,deck+.401,deck+1.127,.069,.082,0x53595a,.016,near);
 });
}
function marquees(city){
 const k=city.k,front=frame(k,[1086.23,-84.39],-3.01),n=city.near('汉园茗院 · 北面',front.origin,286);
 const box=(x,y,z,w,h,d,c,e=0,t=city.plates)=>city.box(front,x,y,z,w,h,d,c,e,t);
 const edge=(x0,x1,z,lo,hi,n,kind,c,bays)=>city.edge(front.p(x0,z),front.p(x1,z),lo,hi,n,kind,c,{repeat:bays,collision:false});
 city.include('n-corner',13.19,front.rect(-11.89,-10.1,12.52,1.58),front.origin);
 // The estate sign and the three rounded bronze frames shown in the 2026
 // photographs. The glazing is divided into nine columns and five lites.
 box(0,6.16,-3.095,23.54,12.201,8.06,0x494949);
 edge(-11.642,11.642,1.359,1.51,8.198,2,9,ash,8);
 for(let j=0;j<9;j++)box(-11.643+j*2.91,3.293,1.516,.167,3.734,.28,0x43403b);
 for(let x of [-11.867,11.867])box(x,5.289,1.241,.499,7.921,.755,ink);
 box(0,1.143,1.35,23.72,1.704,.554,dark);
 box(0,5.079,1.64,23.86,.998,.624,gray);
 for(let j=0;j<6;j++)box(0,4.644+j*.134,1.974,23.851,.061,.16,0x777773,0,n);
 const word='汉园茗院';
 for(let j=0;j<4;j++){
  let x=(j-1.5)*2.91;
  front.sign(x-.824,1.992,x+.824,1.992,6.537,1.462,word[j],'#171918');
  front.sign(x-.857,2.07,x+.857,2.07,6.607,1.462,word[j],'#eeeae2');
  box(x,7.43,2.03,1.749,.045,.15,0xffecca,-1.481,n);
 }
 box(0,7.661,1.133,23.71,.42,1.918,shadow);
 for(const m of [-1,0,1]){
  const x=m*7.897,h=m?4.247:5.252,v=h*.5+7.83,w=m?7.712:9.063;
  const z=m?2.123:2.314;
  box(x,v,-1.05,w-.139,h-.214,5.711,shadow);
  edge(x-w/2+.186,x+w/2-.186,z-.113,v-h/2+.177,v+h/2-.177,2,20,glass,m?5:6);
  for(let j=1;j<5;j++)box(x,v+h*(j/5-.5),z-.084,w-.57,.062,.068,0x5b5e5b,0,n);
  for(let j=1;j<10;j++)box(x+w*(j/10-.5),v,z-.084,.055,h-.589,.071,0x5b5d59,0,n);
  fillet(city.plates,front,x,v,z,w,h,1.266,.328,1.922,0xc58d5b);
  fillet(n,front,x,v,z+.016,w-.569,h-.569,.984,.047,.091,0xe8bc8b,-.271);
 }
 k.solidBox(front.p(0,.254),4.379,23.16,8.47,2.817,front.a);
 const y=k.H(...front.p(0,6))-datum;
 k.slab(front.rect(-12.6,.93,12.6,5.32),Math.max(.92,y+.067),1.53,0xcccbc7,'slabs',[],{uv:.26,edge:gray});
 for(let j=-3;j<=3;j++)k.light(front.p(j*3.288,2.407),4.267,18,7.86,0xffe3bf);
}
function foyer(city,side){
 const k=city.k,h=side==='A',center=h?[1124.979,-4.33]:[1095.41,149.212];
 const f=frame(k,center,(h?68.7:-108.39)*rad);
 const deck=h?A:B,y=k.H(...center)-datum+.123,t=deck+(h?3.632:3.056);
 const depth=5.67,cap=t+.319,W=h?10.73:9.68;
 const near=city.near('汉园茗院 · '+side+'区门厅',center,200);
 const box=(x,v,z,w,H,d,c,e=0,g=city.plates)=>city.box(f,x,v,z,w,H,d,c,e,g);
 city.include('portal-'+side,cap,f.rect(-W/2,-4,W/2,depth),center);
 // A tapering metal return and a suspended inner curtain wall. No access
 // through the residential compound from the public sidewalk is assumed.
 box(0,t+.051,.445,W+.184,.773,depth+2.54,brass);
 box(0,t-.351,.311,W-.838,.124,depth+2.272,0x6e5a43);
 const centerZ=depth-.941;
 for(let s of [-1,1]){
  const x=s*(W/2-.257);
  box(x,(t+y)/2,.375,.694,t-y+.133,depth+2.333,0xa88965);
  box(x-s*.49,(t+y)/2,1.114,.422,t-y,depth+.684,0x584935);
  for(let j=0;j<16;j++)box(x-s*.747,(t+y)/2,4.375-j*.371,.164,t-y,.122,0xb9aa99,0,near);
  box(x-s*1.4,(t+y)*.5-.651,1.881,1.644,t-y-1.171,.438,0x84694e);
  for(let j=0;j<6;j++)box(x-s*(.73+j*.277),(t+y)*.5-.66,2.103,.086,t-y-1.25,.074,0xaf8b65,0,near);
  box(x-s*1.42,y+2.769,2.209,1.585,5.35,.164,silver);
  box(x-s*1.42,y+1.63,2.315,.98,3.18,.098,0x303330);
  k.solidBox(f.p(x,.355),(t+y)/2,.741,t-y,depth+2.55,f.a);
 }
 const w=W-5.68;
 city.edge(f.p(-w*.5,2.339),f.p(w*.5,2.339),y,t,4,4,glass,{repeat:3,collision:true});
 for(let j=0;j<5;j++)box(w*(j/4-.5),.5*(t+y),2.405,.073,t-y,.135,steel,0,near);
 for(let j=1;j<=12;j++)box(0,y+(t-y)*j/13,2.431,w,.06,.129,steel,0,near);
 fillet(city.plates,f,0,y+.348*(t-y),2.546,w+.83,.7*(t-y),.464,.281,.529,honey);
 box(0,y+.22,2.855,w+.991,.489,1.56,0x2b2c2c);
 f.sign(-2.108,2.629,2.108,2.629,y+.758*(t-y),.694,'汉园茗院 '+side+'区','#e2dbc8');
 for(let i=0;i<3;i++)for(let j=0;j<6;j++)box((j-2.5)*1.345,t-.44,1.41+i*1.2,.109,.056,.112,0xffe3ac,-2.71,near);
 for(const o of [-2.91,2.91])k.light(f.p(o,3.25),t-.664,42,14.3,0xffd195);
 k.light(f.p(0,3.06),y+3.55,18,6.3,0xffebce);
 for(const sgn of [-1,1]){
  const a=f.p(sgn*2.65,2.419),b=f.p(sgn*4.74,2.419);
  k.barrier(a,b,y,3.14);
 }
}
function greens(city){
 const k=city.k,shapes=blocks.map(r=>resolve(city,r)),rand=seedRand(451960);
 const valid=(x,z,y)=>{
   for(let s of shapes)if(contains(expand(s.ring,2.655),[x,z]))return false;
   return contains(expand(y===A?plots.A:plots.B,-1.042),[x,z]);
 };
 const planted=[];
 const tree=(x,z,y,t,h)=>{
  if(!valid(x,z,y)||planted.some(a=>distance([x,z],a)<2.66))return false;
  const p=[x,z],tilt=rand()*PI;
  const L=1.68+rand()*1.73,D=1.009+rand()*.581;
  const shape=roundRect(0,0,L*2,D*2,.72,4).map(q=>shift(p,tilt,...q));
  k.slab(shape,y+.31,.347,0x759353,'lawn',[],{edge:0xc4bba8,cast:false});
  k.extraTrees.push([x,z,t,Math.min(7.71,Math.max(3.5,h)),.817,datum+y+.255,true]);
  k.shadow(p,y+.327,L*2.864,D*2.825,tilt);
  for(let j=-1;j<=1;j+=2){
   let [u,v]=shift(p,tilt,j*L*.695,.481-rand());
   k.extraTrees.push([u,v,5,.649+rand()*.534,1.45,datum+y+.255,false]);
  }
  planted.push(p);return true;
 };
 for(let [part,x,z,s,h]of plots.trees){
   let y=part===0?A:B;
   for(let j=0;j<19;j++)if(tree(x+Math.sin(j*1.95)*j*.824,z+Math.sin(1.572+j*1.95)*j*.824,y,s,h))break;
 }
 for(let [x,z,a,L,W,y]of [[1058,30,-36,14.5,7.3,A],[1098,-4,-51,22,4.78,A],[1148,195,0,21.9,5.086,B],[1104,178,18,10.27,3.36,B]]){
  const f=frame(k,[x,z],a*rad);
  let p=roundRect(0,0,L,W,W*.38,6).map(q=>f.p(...q));
  k.slab(p,y+.331,.356,0x537846,'lawn',[],{edge:beige});
  for(let j=1;j<=4;j++){
   const pt=f.p(L*(j/5-.5),0);
   if(valid(...pt,y))k.extraTrees.push([pt[0],pt[1],5,1.006+rand()*.518,1.75,datum+y+.316,false]);
  }
  if(valid(...f.p(-.73,W*.72),y)){
    for(const side of [-1,1]){
     const z=side*(W/2+.496);f.ctr(0,y+.415,z,4.604,.142,.716,0x936946,'wood',0,true,true);
     for(let q of [-1.838,1.838])f.ctr(q,y+.186,z,.318,.391,.582,gray);
     for(let s of [-1,1])k.seat(f.p(s*1.13,z),y,f.a+(side<0?0:PI),'在花园坐下',.492);
    }
  }
 }
}
export function gardens(city){
 const {k}=city;
 podium(city,'A',A);podium(city,'B',B);
 k.zone='长源广场';marquees(city);
 foyer(city,'A');foyer(city,'B');
 k.zone='长源树池';greens(city);
}
