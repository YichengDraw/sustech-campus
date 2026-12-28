import {T,at,positive,distance,PI,p3,rad,yaw,edgeLoop,shift,frame,faceFrame,expand,shade,datum,A,B,id,cw,loop,section,blocks,resolve,fillet,lineFace,roundRect,ink,shadow,steel,metal,silver,bronze,honey,gold,glass,ash,beige,stone,plots,contains,seedRand} from './buildings.js';
import {terrace} from '../tanglang/highrise.js';
import {athleticRoof} from './yard.js';
const warm=0xe58d31,tangerine=0xe48221,cream=0xf1f0e7,gray=0x8a9091,white=0xe8e6dd,lime=0x8fa94e;
const narrow=0x728088;
function datumPlan(city){
 const k=city.k;
 const d=city.map.get(id(34));
 const origin=[1028.50,134.331],f=frame(k,origin,-.029296),s=7.05;
 const p=(x,v)=>f.p((x-470)/s,(v-224)/s),map=ps=>ps.map(([x,v])=>p(x,v));
 const uv=pos=>f.uv(pos).map((v,k)=>v*s+(k?224:470));
 const near=city.near('长源小学 · 铝框与白色挑檐',origin,267);
 const trim=city.near('长源小学 · 细部',origin,175);
 return {city,k,f,origin,p,map,uv,d,base:d.ground-datum,near,trim};
}
// Thick projected fascia with a stone cap, shadow gap, narrow louver band
// and separate coloured soffit, modelled after the CMAD wall section.
function eaves(s,ring,y,w,t,over=white,under=warm){
 const {city,near}=s;
 const e=expand(ring,w);
 city.band(e,y-t,y,.393,over,.029);
 city.band(e,y-.038,y+.035,.461,0xf4f1e5,.084);
 city.band(e,y-t+.069,y-.154,.045,0xa4a49b,.034,0,near);
 for(let i=1;i<6;i++)city.band(e,y-t+.05+i*(t-.16)/6,y-t+.066+i*(t-.16)/6,.066,over,.052,0,near);
 city.cap(e,y-t+.003,under,false,false);
 city.cap(e,y,over,true,false);
 return e;
}
function wing(s,ring,y0,y1,v,mode=0){
 const {city,near,trim,k}=s;
 const tall=mode===1,sub=mode===2;
 const base=expand(ring,sub?-.743:-.119);
 const sill=mode===0?.86:tall?.626:.47,head=tall?.227:.304;
 edgeLoop(base,(a,b,i)=>{
   const len=distance(a,b);if(len<.015)return;
   const f=faceFrame(k,a,b),n=Math.max(1,Math.round(len/(tall?3.12:3.37)));
   const blind=len<1.485;
   const edge=tall&&i<5?lime:mode===2?0x776c62:tall?0xacc2ac:0xe8e6da;
   if(blind){
    city.edge(a,b,y0,y1,1,24,edge,{repeat:1});
    return;
   }
   city.edge(a,b,y0,y0+sill,1,24,edge,{repeat:n,collision:false});
   city.edge(a,b,y0+sill,y1-head,1,sub?9:11,tall?0x68807a:0x85929d,{repeat:2*n,collision:false});
   city.edge(a,b,y1-head,y1,1,24,edge,{repeat:n,collision:false});
   k.barrier(a,b,y0,y1-y0,.15);
   if(len>2.87){
    const panelCount=Math.max(1,Math.round(len/(sub?4.93:9.81)));
    for(let j=0;j<=panelCount;j++){
     const u=j/panelCount;
     city.pier(a,b,u,y0,y1,sub?.575:.268,sub?.64:.292,sub?0x625e54:tall?lime:0xaeafa7,.019);
    }
    for(let j=1;j<2*n;j++)city.pier(a,b,j/(2*n),y0+sill,y1-head,.056,.093,shadow,.02,near);
    const cross=y1-.928;
    city.strip(a,b,cross,cross+.073,.142,narrow,.089);
    if(!tall&&!sub&&v===3){
     const m=Math.max(1,Math.round(len/10.3));
     for(let j=0;j<m;j++){
      const x=(j+.89)/m;
      city.pier(a,b,x,y0,y1,1.493,.45,0x5d6461,.029);
      for(let u=-5;u<=5;u++)city.pier(a,b,x+u*.12/len,y0,y1,.049,.11,metal,.487,trim);
     }
    }
   }
 });
 if(!tall)city.cap(base,y1-.23,cream,true,false);
}
function clerestory(s,east,top){
 const {city,k,near,trim,base,p,map}=s;
 const soffit=base+17.2;
 for(let i=1;i<=6;i++){
   let y=soffit+.458+i*.895;
   const border=expand(east,.735+i*.011);
   city.band(border,y-.175,y+.059,1.213,cream,.155);
   city.band(border,y-.247,y-.171,1.21,0xb6b5a6,.131,0,near);
 }
 const cap=expand(east,.544);
 k.slab(cap,top,.311,0xd1cebf,'roof',[],{edge:white,under:cream});
 const R=expand(cap,-.112);
 city.band(R,top,top+.233,.267,cream);
 for(let z of [.755,1.19])city.band(R,top+z,top+z+.049,.083,silver);
 edgeLoop(R,(a,z)=>{
  const m=Math.max(1,Math.round(distance(a,z)/1.38));
  for(let i=0;i<m;i++)city.pier(a,z,i/m,top+.194,top+1.248,.055,.089,0xd9dcd8,.032,near);
  if(distance(a,z)>3.5)for(let j=0;j<m*8;j++)city.pier(a,z,(j+.5)/(m*8),top+.2,top+1.156,.021,.036,0xc4c3b6,0,trim);
  k.barrier(a,z,top,1.21);
 });
 // Five beds with white paver paths between them and a service hatch on the
 // high part of the plant room. The upper roof remains an irregular L.
 for(const [i,v] of [
  [[637,181],[684,190],[604,252]],
  [[696,192],[748,205],[698,329],[660,313],[626,276]],
  [[610,258],[637,309],[582,300]],
  [[580,310],[633,323],[571,391],[528,358]],
  [[650,326],[689,346],[620,422],[581,393]]].entries()){
  const g=cw(terrace(map(v),1.54,5));
  k.slab(g,top+.228,.237,i%2?0x9b874c:0x86733e,'lawn',[],{edge:cream});
  city.band(g,top+.143,top+.303,.116,0xc4c4b7);
  const c=g.reduce((a,p)=>a.map((x,i)=>x+p[i]/g.length),[0,0]);
  city.box(s.f,...[s.f.uv(c)[0],top+.417,s.f.uv(c)[1]],.619,.315,1.073,0xdfddd0);
 }
 const pent=cw(terrace(map([[670,73],[782,89],[745,188],[641,168]]),1.728,4));
 city.wall(pent,top+.002,top+3.44,1,24,0xd9d8cb,{cap:0xb6b7ad,pitch:2.817});
 city.band(pent,top+3.372,top+3.702,.223,0xebe9e2,.076);
 edgeLoop(expand(pent,.031),(a,z,i)=>{
   if(distance(a,z)>6.1){
    city.edge(a,z,top+.486,top+2.94,1,8,0x999c95,{repeat:5,collision:false});
    city.strip(a,z,top+3.05,top+3.133,.457,cream);
   }
 });
}
function portal(s){
 const {city,k,base,p,near,trim,map}=s;
 // The wedge jambs taper inward at the street and frame an amber soffit.
 const f=faceFrame(k,p(322,166),p(607,446));
 const u=-9.38;const b=base+.094,t=base+8.29;
 const box=(x,y,z,w,h,d,c,e=0,g=city.plates)=>city.box(f,x+u,y,z,w,h,d,c,e,g);
 const pt=(x,y,z)=>f.pt(x+u,y,z);
 const walls=(a,b,c,d,color)=>city.plates.face([a,b,c,d],color);
 const deck=f.rect(u-4.91,2.55,u+4.91,10.293);
 k.slab(deck,b,.338,0xbeb9ac,'slabs',[],{edge:0xaaaba5,uv:.274});
 for(let side of [-1,1]){
  const x=side*4.94;
  walls(pt(x,b,5.91),pt(x,t,8.7),pt(x,t,-.24),pt(x,b,-.24),tangerine);
  walls(pt(x,b,5.91),pt(x+side*.413,b,5.91),pt(x+side*.413,t,8.7),pt(x,t,8.7),0xf29432);
  walls(pt(x+side*.41,b,5.91),pt(x+side*.41,b,-.46),pt(x+side*.41,t,-.46),pt(x+side*.41,t,8.7),warm);
  for(let j=0;j<=12;j++){
    let y=b+.262+j*.591;
    box(x,y,3.01,.089,.03,5.727+(y-b)*.34,0xc77929,0,trim);
  }
  k.solidBox(f.p(x+u,2.83),.5*(t+b),.38,t-b,6.53,f.a);
 }
 box(0,t+.183,4.216,10.677,.521,9.281,cream);
 box(0,t-.033,4.227,10.023,.126,8.806,0xf09936);
 for(let j=0;j<19;j++)box(0,t-.116,.053+j*.442,9.854,.045,.022,0xc07a32,0,near);
 for(let j of [-3.7,0,3.7]){
   box(j,t-.128,5.52,.19,.111,.188,0xffe5b3,-3.827,near);
   k.light(f.p(u+j,5.536),t-.41,40,10.38,0xffdda0);
 }
 let y0=b+.011;
 box(0,y0+1.017,3.91,3.011,2.023,2.013,0x6d6e5b);
 for(let q=0;q<8;q++){
   const y=y0+q*.209;
   const z=5.12-q*.404;
   box(0,y+.101,z,9.543,.213,.416,0xb9b2a3);
   box(0,y+.123,z-.102,3.712,.353,.547,0x678443);
   for(let j of [-1.934,1.934])box(j,y+.115,z,.212,.287,.436,0xd5c7b6);
 }
 k.solidBox(f.p(u,3.568),y0+.941,3.889,1.901,3.48,f.a);
 k.slab(f.rect(u-4.88,-.58,u+4.88,2.032),y0+1.672,.257,0xb5b3a9,'slabs');
 for(let j of [-3.392,3.392]){
   const a=f.p(u+j,5.356),d=f.p(u+j,1.97);
   k.hit.collision([p3(shift(a,f.a,-1.438,0),y0),p3(shift(a,f.a,1.438,0),y0),p3(shift(d,f.a,1.438,0),y0+1.672),p3(shift(d,f.a,-1.438,0),y0+1.672)],[0,1,2,0,2,3]);
 }
 // Public-facing wall and independent railings on either side of the door.
 const end=25.41,start=-37.08;
 for(const [a,z]of [[start,-5.19],[5.19,end]]){
   box((a+z)/2,b+1.032,6.329,z-a,2.176,.317,0x978773);
   box((a+z)/2,b+2.139,6.319,z-a,.096,.382,0xc7b69d);
   k.solidBox(f.p((a+z)/2+u,6.33),b+1.071,z-a,2.209,.366,f.a);
   for(let x=a+1.031;x<z-.703;x+=5.48){
    box(x,b+1.012,6.163,.197,2.264,.744,0x665849,0,near);
    if(x<-19.07||x>2.26){
      box(x,b+1.109,6.52,1.419,1.748,.094,ink,0,near);
      for(let j=-5;j<=5;j++)box(x+j*.119,b+1.109,6.577,.034,1.748,.075,steel,0,trim);
    }
   }
 }
 // Original sign at the left of the view, adjacent to the portal.
 f.sign(u-12.82,6.578,u-6.86,6.578,b+1.46,.858,'长 源 小 学','#12416f');
 f.sign(u-13.05,6.587,u-6.681,6.587,b+.906,.308,'CHANGYUAN PRIMARY SCHOOL','#1d4669');
 f.sign(u-17.74,6.59,u-13.183,6.59,b+1.42,.469,'南方科技大学教育集团','#183f66');
}
function lightTerrace(s,ring){
 const {city,k,near,origin,p,base}=s;
 // Small street-facing downlights set into the canopy are paired with
 // shaded risers. Only the five larger sources feed the campus light grid.
 const a=p(313,178),b=p(596,445);
 for(let i=1;i<=16;i++){
   const q=at(a,b,i/17,.94);
   k.cyl(q,base+16.427,.079,.038,0xf5e4cc,'line',false);
   if(i%4===1)k.light(q,base+16.21,31,10.6,0xffddb2);
 }
}
export function school(city){
 const {k}=city;if(!city.map.has(id(34)))return;
 const s=datumPlan(city),{p,base,map,origin,d}=s;
 const plate=cw(terrace(map([[151,78],[185,42],[389,35],[797,90],[683,366],[605,445],[317,167],[185,104]]),3.095,6));
 const east=cw(terrace(map([[486,363],[577,279],[661,71],[795,89],[683,365],[608,451]]),3.42,7));
 const edge=cw(terrace(map([[155,73],[233,14],[794,88],[683,365],[607,449],[234,123]]),4.142,7));
 const floors=[0,5.1,8.9,12.7,17.2,20.5,23.8];
 city.include(id(34),base+26.97,plate,origin);
 k.zone='长源小学外墙';
 const entry=expand(plate,-1.33);
 city.wall(entry,base-2.44,base+.02,1,24,0x857968,{pitch:3.911,close:false});
 wing(s,entry,base,base+5.1,0,2);
 for(let i=1;i<=3;i++)wing(s,plate,base+floors[i],base+floors[i+1],i,0);
 for(let i=4;i<=5;i++)wing(s,east,base+floors[i],base+floors[i+1],i,1);
 eaves(s,plate,base+5.1,1.058,.636,0xe7e6da,tangerine);
 eaves(s,plate,base+8.9,.986,.697,white,warm);
 eaves(s,plate,base+12.7,1.051,.721,white,warm);
 const ledge=eaves(s,edge,base+17.138,.048,.673,white,warm);
 city.band(ledge,base+17.166,base+17.528,.325,cream);
 k.zone='长源小学屋面';athleticRoof(s);clerestory(s,east,base+23.8);
 k.zone='长源小学街面';portal(s);lightTerrace(s,edge);
}
export {neighbours} from './neighbours.js';
