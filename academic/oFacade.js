import {nameplate} from './details.js';
import {PI} from '../science/kit.js';
import {admin,oriented} from './frame.js';
import {W,D,Y0,Y1,Y2,Y3,front,entrance} from './officeData.js';
import {roofs} from './oRoof.js';
import {mid,group,white,pearl,dark,anod,concrete,cedar,clay,glassBay,shutters,plane,wall,deck,rects,railing,stoneStairs,cutwall,closedDoor,lampArray,textureSheet} from './fabric.js';
const terracotta=0xc69976,slate=0x575c5d,gray=0xb9bab6;
const levels=[Y0-.155,Y1,Y2,Y3];
const lintels=[[Y1+.453,Y1+1.702],[Y2-.286,Y2+1.419],[Y3-.392,Y3+1.026]];
function patterned(k,f,l,r,y,t,backed=true,depth=.296,solid=false){
 if(r-l<.032||t-y<.029)return;
 const step=(r-l)/Math.max(1,Math.round((r-l)/.382));
 const nx=(r-l)/(step*4),nz=Math.round((t-y)/.13)/8;
 const color=0xe1ddd3;
 const bar=0x818585;
 if(backed){
   f.box('soffit',mid(l,r),mid(y,t),-.028,r-l,t-y,.147,0x5f5d59,solid);
   f.box('trim',mid(l,r),y+.08,.063,r-l,.196,.18,0x374044)
 }
 f.side('screenBrick',l,r,y+.041,t-.046,depth,color,k.uv(nx,nz));
 // A narrow shadow reveal and a metal coping separate each perforated band from the vertical fins.
 for(let h of [y,t])f.box('eve',mid(l,r),h,depth-.038,r-l+.026,.109,.528,bar);
 const count=Math.max(1,Math.round((r-l)/3.128));
 for(let j=0;j<=count;j++)f.box('steel',l+(r-l)*j/count,mid(y,t),depth-.108,.032,t-y,.057,0x737978);
 if(!backed&&solid)f.solid(mid(l,r),mid(y,t),depth,r-l,t-y,.123)
}
function panel(k,f,l,r,y,t,kind,depth=.064){
 if(kind==='-'||r<=l+.018||t<=y+.05)return;
 const glazed=['window','view','shuttersView','gated','transparent'].includes(kind);
 const transparent=['view','shuttersView','transparent'].includes(kind);
 const slats=['wood','shade','shuttersView'].includes(kind);
 const glazedSlot=kind==='vent';
 if(!glazed&&!glazedSlot){
   if(kind==='shade')glassBay(k,f,l,r,y,t-y,{pitch:1.34,offset:depth-.114,glazing:'glass',transom:2.035,bar:0x484e4c});
   else f.box('plaster',mid(l,r),mid(y,t),depth-.151,r-l,t-y,.184,kind==='stone'?0xe7e4dc:0xa58469,true)
 }else if(glazedSlot){
   const wide=Math.min((r-l)*.61,1.427),x=mid(l,r);
   f.box('plaster',x,mid(y,t),depth-.148,r-l,t-y,.179,pearl,true);
   f.box('steel',x,t-.666,depth-.036,wide,1.105,.151,0x676964);
   f.side('glass',x-wide*.5+.065,x+wide*.5-.065,t-1.16,t-.164,depth+.044,0x819498,[0,0,1,0,1,1,0,1],[f.c,f.s,.73,1])
 }else glassBay(k,f,l,r,y,t-y,{pitch:1.328,offset:depth-.092,glazing:transparent?'window':'glass',
   transom:kind==='view'?1.316:2.031,weight:.059,bar:0x525651,tint:0x788f90});
 if(slats){
   const fCount=Math.max(1,Math.round((r-l)/.205)),space=(r-l)/fCount;
   for(let j=0;j<fCount;j++){
     const x=l+(j+.443)*space;
     f.box('wood',x,mid(y,t),depth+.101,.108,t-y,.169,k.tint(terracotta,.902+.201*k.rnd()))
   }
   for(let h of [y+.056,t-.064])f.box('steel',mid(l,r),h,depth+.047,r-l,.046,.067,0x625c55)
 }
 if(kind==='gated'){
   for(let h=y+.017;h<t;h+=.139)f.box('steel',mid(l,r),h,depth+.116,r-l,.054,.085,0x5a5955)
 }
}
function strip(k,f,ranges,y,t,offset=0){
 let l=0;
 for(let [r,kind] of ranges){
   r=Math.min(f.L,r);
   if(r>l+.029)panel(k,f,l,r,y,t,kind,.062+offset);
   l=r
 }
}
export function brickRail(k,f,y,open=false){
 patterned(k,f,0,f.L,y+.078,y+1.13,false,0,true);
 f.box('rail',f.L*.5,y+1.167,0,f.L,.067,.161,0x828a8b);
 if(open)f.box('pier',f.L*.5,y-.072,0,f.L,.259,.47,pearl)
}
function run(k,f,ids,top,options={}){
 for(let q=0;q<ids.length;q++){
   if(!ids[q])continue;
   const y=q===0?levels[q]:lintels[q-1][1]+.006;
   const h=q<ids.length-1?lintels[q][0]:top;
   strip(k,f,ids[q],y,h,options.offset||0);
   if(q<ids.length-1){
     const [b,t]=lintels[q];
     patterned(k,f,0,f.L,b,t,true,.291,true)
   }
 }
 const h0=top-1.536;
 for(let j=0;j<Math.ceil(f.L/8.11);j++){
   f.box('steel',Math.min(f.L-.098,j*8.125+.172),h0,.186,.067,2.943,.069,0x81644a)
 }
}
function slopingTop(k,f,level,height,wood=true,low=level-.919){
 for(let i=0,n=Math.ceil(f.L/.205);i<n;i++){
   const x=f.L*(i+.5)/n,top=height(x)-.433;
   if(top<=low+.019)continue;
   f.box(wood?'wood':'plaster',x,mid(low,top),.152,wood?.108:f.L/n+.003,top-low,.18,wood?k.tint(terracotta,.902+k.rnd()*.201):pearl)
 }
}
function walls(k){
 const sw=roofs[2],se=roofs[3],nw=roofs[0],ne=roofs[1];
 const a=entrance[0],b=entrance[1],F=k.axis(0,D,a,D),g=k.axis(b,D,W,D);
 const Q=17.89;
 run(k,F,[
   [[4.364,'wood'],[8.105,'shade'],[13.412,'wood'],[17.899,'wood'],[21.886,'-'],[a,'wood']],
   [[2.67,'shade'],[8.14,'view'],[10.019,'wood'],[17.831,'view'],[a,'shade']],
   [[7.916,'view'],[12.452,'shade'],[16.251,'view'],[17.95,'wood'],[a,'-']]
 ],Y3-.444);
 const SW=k.axis(0,D,Q,D);
 patterned(k,SW,0,Q,...lintels[2],true,.294,true);
 SW.box('plaster',Q*.5,mid(lintels[2][1],sw.low),-.09,Q,sw.low-lintels[2][1],.182,0x9f816a,true);
 slopingTop(k,SW,sw.low,x=>sw.height(x,D),true,lintels[2][1]);
 // Below the suspended western footbridge the void opens to a planted lightwell.
 const link=k.axis(Q,D,a,D);
 link.box('soffit',link.L*.5,Y2+.24,-.21,link.L,.662,.54,0x64625d);
 patterned(k,link,0,link.L,Y2+.394,Y2+1.476,false,.261,true);
 run(k,g,[
  [[2.734,'shade'],[4.193,'wood'],[7.341,'wood'],[15.681,'-'],[g.L,'stone']],
  [[1.78,'view'],[6.7,'wood'],[15.893,'window'],[g.L,'stone']],
  [[g.L,'wood']]
 ],se.low-.816);
 slopingTop(k,g,se.low,u=>se.height(b+u,D));
 const center=k.axis(a,D,b,D);
 strip(k,center,[[8.062,'shuttersView'],[15.731,'shuttersView'],[24.83,'shade'],[center.L,'wood']],Y2+1.849,se.low-.698);
 slopingTop(k,center,se.low,u=>se.height(a+u,D));
 patterned(k,center,0,center.L,Y2-.234,Y2+1.858,true,.313);
 const lobby=k.axis(a,D,b,D);
 for(let x of [a+.442,31.067,39.54,48.221,b-.476]){
   if(x>a+1&&x<b-1&&x>32&&x<47)continue;
   lobby.box('pier',x-a,mid(Y1,Y2+.531),-.151,.477,Y2+.531-Y1,.505,0xedeae1,true)
 }
 // Outer eastern side. Parking entry is recessed below the broad eave.
 const east=k.axis(W,D,W,29.091),dz=east.L;
 run(k,east,[
  [[6.749,'stone'],[11.114,'shade'],[dz,'wood']],
  [[4.261,'window'],[10.23,'wood'],[13.126,'vent'],[dz,'window']],
  [[4.212,'shade'],[11.047,'wood'],[dz,'shuttersView']]
 ],se.low-.753);
 slopingTop(k,east,se.low,u=>se.height(W,D-u));
 const eastNorth=k.axis(W,18.128,W,0),d2=eastNorth.L;
 run(k,eastNorth,[
  [[d2,'wood']],[[5.61,'shade'],[12.38,'window'],[d2,'wood']],
  [[4.738,'window'],[10.152,'shade'],[d2,'vent']],[[d2,'wood']]
 ],ne.low-.732);
 slopingTop(k,eastNorth,ne.low,u=>ne.height(W,18.13-u));
 const rear=k.axis(W,0,0,0);
 run(k,rear,[
   [[W,'wood']],
   [[6.53,'window'],[11.543,'wood'],[19.052,'view'],[22.304,'stone'],[39.973,'window'],[44.974,'wood'],[51.873,'view'],[57.588,'stone'],[W,'vent']],
   [[8.41,'shade'],[16.386,'wood'],[25.31,'window'],[26.22,'vent'],[39.734,'view'],[43.127,'shade'],[51.957,'view'],[W,'wood']]
 ],Y3-.342);
 for(let [x,u,q] of [[35.557,0,nw],[W,43.661,ne]]){
   const f=k.axis(x,0,u,0);
   patterned(k,f,0,f.L,...lintels[2],true,.23,true);
   strip(k,f,[[5.81,'wood'],[10.332,'shade'],[17.003,'wood'],[25.521,'view'],[f.L,'wood']],Y3+1.026,q.low-.768);
   slopingTop(k,f,q.low,w=>q.height(x-w,0))
 }
 brickRail(k,k.axis(43.715,0,35.566,0),Y3);
 const westFront=k.axis(0,29.012,0,D),westRear=k.axis(0,0,0,18.102),midWest=k.axis(0,18.102,0,29.012);
 run(k,westFront,[
   [[10.42,'wood'],[18.2,'shade']],
   [[4.411,'vent'],[12.336,'window'],[westFront.L,'wood']],
   [[12.287,'view'],[15.37,'wood'],[westFront.L,'view']],
   [[7.717,'shuttersView'],[westFront.L,'wood']]
 ],sw.low-.751);
 slopingTop(k,westFront,sw.low,u=>sw.height(0,29.012+u));
 run(k,westRear,[
   [[westRear.L,'wood']],
   [[5.866,'vent'],[8.517,'wood'],[14.422,'window'],[westRear.L,'wood']],
   [[4.871,'window'],[9.171,'wood'],[westRear.L,'vent']],
   [[4.802,'shade'],[westRear.L,'wood']]
 ],nw.low-.715);
 slopingTop(k,westRear,nw.low,u=>nw.height(0,u));
 run(k,midWest,[
   [[midWest.L,'wood']],[[6.9,'window'],[midWest.L,'wood']],[[3.61,'vent'],[midWest.L,'shade']]
 ],Y3-.452);
 brickRail(k,midWest,Y3-.325);
 // The projecting upper courses turn back on both sides and meet the two garden patios.
 for(let [a,b,c,d,q] of [[0,18.132,35.572,18.132,nw],[43.671,18.132,W,18.132,ne],[17.872,D,17.872,29.114,sw],[17.872,29.114,0,29.114,sw]]){
   const f=k.axis(a,b,c,d);
   if(q===ne){
     brickRail(k,f,Y3,true);
     for(let v of [.348,10.096,18.092,f.L-.315])f.box('plaster',v,midpointY(q.low),0,.415,q.low-Y3-.431,.456,white,true)
   }else{
     if(q===nw){
       for(const [l,r] of [[0,11.214],[13.931,f.L]])patterned(k,f,l,r,...lintels[2],true,.287,false);
       strip(k,f,[[4.545,'shade'],[11.214,'window'],[13.931,'-'],[f.L,'shuttersView']],Y3+1.026,q.low-.716);
       panel(k,f,11.214,13.931,Y3+3.671,q.low-.714,'wood')
     }else{
       patterned(k,f,0,f.L,...lintels[2],true,.287,false);
       strip(k,f,[[4.545,'shade'],[12.385,'wood'],[f.L,'shuttersView']],Y3+1.026,q.low-.716)
     }
     slopingTop(k,f,q.low,u=>q.height(a+(c-a)*u/f.L,b+(d-b)*u/f.L))
   }
 }
 const frontReturn=k.axis(26.07,29.112,26.07,D);
 strip(k,frontReturn,[[7.46,'-'],[18.331,'wood']],Y2+1.144,se.low-.674);
 slopingTop(k,frontReturn,se.low,u=>se.height(26.07,29.112+u));
 const R=k.axis(W,29.112,26.07,29.112);
 strip(k,R,[[9.96,'shuttersView'],[W-57.887,'view'],[W-52.401,'-'],[28.127,'shade'],[R.L,'shuttersView']],Y2+1.135,se.low-.47);
 // Bridge and court lobby remain open below these panels.
 for(let [l,r] of [[0,W-57.887],[W-52.401,R.L]])patterned(k,R,l,r,Y2-.293,Y2+1.16,false,.266,true)
}
const midpointY=h=>(Y3+h-.431)*.5;
function shell(k){
 for(let [x,z,u,v,h] of [[0,0,35.54,18.18,18.519],[43.61,0,W,18.18,15.012],[0,29,17.887,D,15.063],[26.148,29.147,W,D,12.101],
 [35.54,0,43.61,18.18,Y3],[0,18.11,17.88,29.081,Y3],[17.87,29.014,26.141,35.271,Y2+.196]]){
   k.block('pier',x,z,u,v,Y0-.694,h,0xb7855d);
   for(let h0 of [Y1+1.656,Y2+1.496,Y3+1.057]){
     if(h0>h+.02)continue;
     k.block('matt',x-.258,z-.217,u+.223,v+.212,h0-1.631,h0-.324,0xdad7ca);
     k.block('steel',x-.089,z-.078,u+.086,v+.079,h0-.239,h0+.491,0x657073)
   }
 }
 k.block('soffit',25.722,D,53.346,53.588,Y2-.137,Y2+.588,0x565759);
 for(let x of [25.905,53.295])k.box('soffit',x,mid(Y0,Y2),50.349,.388,Y2-Y0,6.618,0x616565);
 k.block('pier',29.625,D,49.507,54.322,Y0-.226,Y1-.471,0xd7d5d0)
}
export function officeFacade(K,art,far=false){
 const k=oriented(K,admin);
 if(far){shell(k);return}
 walls(k);nameplate(k,k.axis(0,D+.354,17.976,D+.354))
}
