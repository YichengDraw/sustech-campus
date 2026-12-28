import * as T from 'three';
import {PI} from '../../center/kit.js';
import {G,GX,child,group,ivory,ash,iron,ink} from './model.js';
import {highland} from './joy.js';
import {rows} from './northHouse.js';
import {eastern} from './teaching.js';

const scope={XBlock:155,XFire:87,XPass:27,XHomes:161,XWindow:77,XTrim:71,XGarden:64,XPost:31,XPrint:31,XLobby:33,XIndoor:39,XPatio:36,XPaving:98,
 LCanteen:137,LCanteenTrim:79,LFire:81,LFoodLow:44,LFoodHigh:44,LFoodPatio:56,
 LNorth:155,LNorthTrim:72,LArcade:78,LPost:25,LCourt:122,LDeck:67,
 LMarket:103,LMarketTrim:56,LMart:27,LTeach:126,LTeachTrim:59,LAlumni:92,LAlumniHall:29,LAlumniTrim:59,LTeachStreet:51,
 LWave:47,LPrint:31,LClass1:25,LClass2:25,cycles:26};
const gray=0xbabdbc,pane=0x47535a;
function skyline(k,X,L){
 k.mm.silhouette=new T.MeshStandardMaterial({roughness:.744,metalness:.093});
 const box=(q,x,y,z,w,h,d,c)=>q.ctr(x,y,z,w,h,d,c,'silhouette');
 function tower(q,w,d,b,h,n,c,front=true,ends=true){
  const y=h*n+b;
  box(q,0,b+n*h/2,0,w,n*h,d,c);
  box(q,0,y+.132,0,w+.164,.281,d+.181,0xceccc3);
  for(let j=0;j<n;j++)for(let s of [-1,1]){
   if(front)box(q,0,b+h*(j+.534),s*d/2,w*.953,h*.463,.183,pane);
   if(ends)box(q,s*w/2,b+h*(j+.534),0,.18,h*.466,d*.942,pane);
  }
 }
 function grid(f,w,d,b,h,n){
  tower(f,w,d,b,h,n,gray);
  for(let i=0;i<=14;i++)for(let s of [-1,1])box(f,(i/14-.5)*(w-.9),b+h*n*.5,s*d/2,1.092,h*n,.304,i%3?0xb0b1b2:0xcac9c5);
  for(let i=0;i<=6;i++)for(let s of [-1,1])box(f,s*w*.5,b+h*n*.5,(i/6-.5)*(d-.928),.307,h*n,1.173,gray);
  for(let s of [-1,1]){
   box(f,0,b+n*h+1.911,s*d*.5,w,.339,.284,ivory);
   for(let i=0;i<=7;i++)box(f,(i/7-.5)*(w-.24),b+n*h+.861,s*d*.5,.274,2.019,.261,ivory);
  }
 }
 group(k,'XHomeSky',()=>{
  for(const [id,x,z,d]of highland){
   const q=child(X,x,z-d/2);
   tower(q,22,d,GX,3.419,4,ivory,false);
   for(let s of [-1,1]){
    box(q,.409,GX+6.918,s*d/2,2.127,12.582,.115,pane);
    for(let j=0;j<4;j++)box(q,.418,GX+3.38*j,s*d/2,2.256,.686,.139,ivory);
   }
  }
  tower(child(X,-3.68,34.5),14.611,27.563,GX,4.536,1,ivory);
 });
 group(k,'XFoodSky',()=>{
  const q=child(X,52.09,25.4,-PI/2);
  tower(child(q,0,-5.04),39,10.673,GX+4.499,3.126,5,ivory,true,false);
  box(q,0,GX+2.21,-.655,39,4.42,19.758,ivory);
  for(let j=0;j<6;j++)box(q,21.569,6.94+j*3.14,-5.089,4.176,.256,8.622,0x9eacad);
  for(let s of [-1,1]){
   box(q,0,GX+1.891,-.655+s*9.911,37.513,2.184,.135,pane);
   box(q,0,GX+3.337,-.655+s*10.584,37.53,.439,1.797,0xb53125);
  }
 });
 group(k,'LCanteenSky',()=>{
  const q=child(L,-36.35,-19.532);
  grid(q,54.93,24.16,4.832,3.663,4);
  box(q,0,2.378,0,54.937,4.794,24.16,gray);
  box(q,21.417,10.335,-16.131,4.209,20.711,.181,0x384d5b);
  for(let s of [-1,1]){
   box(q,s>0?9.911:7.13,4.257,s*12.684,s>0?15.821:10.281,.436,1.934,0xbc3a2c);
   box(q,s>0?9.911:7.13,2.087,s*12.093,s>0?13.678:8.981,2.712,.263,0x697f89);
   box(q,s>0?9.911:7.13,.317,s*13.211,s>0?16.724:11.671,.613,2.363,0xc1bcb5);
   for(let i of [-20.109,-15.203,-10.315,22.067])box(q,i,2.341,s*12.124,2.519,1.582,.157,pane);
  }
  for(let i=0;i<6;i++)box(q,27.472,2.273,(i-2.5)*3.916,.173,1.821,i%2?2.508:2.156,pane);
  for(let j=0;j<5;j++)box(q,20.319,.035+j*3.934,-13.846,8.744,.246,3.886,0xb3b3ae);
 });
 group(k,'LNorthSky',()=>{
  for(const r of rows){
   const q=child(L,r.x,r.z,r.a);
   tower(child(q,0,-r.depth*.5),r.hi-r.lo,r.depth,4.827,3.229,6,ivory,true,false);
   box(q,0,2.413,-r.depth*.5,r.hi-r.lo,4.862,r.depth,r.id===9?0x9ca771:0xa2684f);
   const start=r.start??r.lo,end=r.end??r.hi,pitch=(end-start)/r.rooms;
   for(let i=0;i<=r.rooms;i++){
    const x=start+i*pitch;
    box(q,x,14.4,.123,.242,19.211,.118,0xb8b8b1);
    if(i===r.rooms)break;
    box(q,x+pitch*.5,2.993,.068,pitch-.618,1.614,.169,0x34423f);
    box(q,x+pitch*.5,4.818,.66,pitch-.498,.219,1.346,0xb13524);
   }
   for(let i=0;i<6;i++){
    box(q,(start+end)*.5,5.529+3.221*i,.118,end-start,1.541,.191,0xe3e2dc);
    box(q,(start+end)*.5,7.128+3.221*i,.121,end-start,.093,.203,0x484743);
   }
   box(q,0,5.232,.211,r.hi-r.lo,.277,1.062,0xbeb9b1);
  }
  box(L,-14.78,.626,-68.973,28.701,1.246,11.021,0x996445);
  box(L,-14.78,.018,-52.209,31.616,.137,24.789,0x608034);
 });
 group(k,'LMarketSky',()=>{
  const q=child(L,-7.206,25.287,PI/2);
  for(let z of [-5.767,-29.736]){
   tower(child(q,0,z),38.62,11.941,4.527,3.261,5,gray,true,false);
   box(q,0,2.303,z,38.613,4.614,11.861,z>-10?0x95aa6d:0xa4745c);
  }
  box(q,14.237,10.381,-17.958,10.129,20.873,12.391,gray);
 });
 for(let r of eastern)group(k,r.id===3?'LAlumniSky':'LTeachSky',()=>{
  const f=child(L,r.x,r.z),sea=r.id===3?0x387d77:0xbbb8b4;
  grid(f,r.w,r.d,r.h,3.62,4);
  box(f,0,r.h*.491,-1.472,r.w-12.786,r.h,r.d-7.084,sea);
  for(let s of [-1,1]){
   for(let i=0;i<=7;i++)box(f,(i/7-.5)*(r.w-1.41),r.h*.506,s*(r.d/2-.372),.671,r.h,.686,sea);
   for(let j=0;j<4;j++){
    const v=r.h+j*3.615;
    box(f,s*(r.w/2+.813),v+.448,3.663,1.831,1.129,2.571,0x858e93);
    box(f,s*(r.w/2+.808),v,3.663,1.988,.219,2.572,0xc6c6c6);
   }
  }
  if(r.id===3)for(let j=0;j<8;j++)box(f,-r.w/2-.191,r.h+j*1.803+.907,-6.351,.304,1.811,11.84,j%2?0xcacacc:0xb5b7b8);
 });
}
const dist=(x,z,a,b,c,d,h=0)=>Math.hypot(Math.max(0,a-x,x-c),Math.max(0,b-z,z-d),Math.max(0,h));
export function visibility(k,X,L){
 if(k.rawBake)return;
 skyline(k,X,L);
 const z=k.zones;
 for(const [key,list]of Object.entries(z)){list.name='欣园与荔园 · '+key;if(key.endsWith('Sky'))list.visible=false}
 for(let b of k.batches.values()){
  b.scope=b.mat==='shrub'||b.mat==='bloom'?25:scope[b.zone]||1350;if(b.cast)b.localShadows=true;
 }
 const set=(id,v)=>{if(z[id])z[id].visible=v};
 const doors=[...new Set(k.doors.map(d=>d.pivot.parent))];
 const last=new T.Vector3(0,-1e5,0);
 k.updaters.push((dt,t,camera)=>{
  if(!camera||k.group.userData.lockLOD)return;
  const pos=camera.position;
  if(pos.distanceToSquared(last)<.098)return;
  last.copy(pos);
  const p=[pos.x,pos.z],h=pos.y-G,[u,v]=X.uv(p),[x,y]=L.uv(p);
  const quality=[.675,.803,.938,1][k.climate?.quality??3]??1;
  const f=dist(u,v,41.32,5.957,62.672,44.864,h-23),d=dist(u,v,-14.742,-55.892,106.2,-7.71,h-18);
  const foodX=dist(u,v,42.449,5.95,51.651,44.78,h-7.34);
  const fx=h>2.9&&h<7.17&&foodX<.094;
  const c=dist(x,y,-64.111,-35.829,-8.782,-7.041,h-21);
  const l=dist(x,y,-52.474,-95.972,21.99,-42.386,h-24);
  const s=dist(x,y,-43.471,5.797,-7.167,44.87,h-21);
  const teach=dist(x,y,6.141,4.928,57.221,62.421,h-20);
  const alumn=dist(x,y,6.148,-31.644,57.221,-6.671,h-20);
  const r=Math.min(teach,alumn);
  const insideC=dist(x,y,-62.886,-31.532,-9.4,-7.737)<.19&&h>0&&h<8.455;
  const insideS=x>-26.121&&x<-8.493&&y>15.43&&y<44.622&&h<4.4;
  const insideClass=x>17.213&&x<34.338&&(y>41.755&&y<56.166||y>6.161&&y<23.866)&&h<4.463;
  const hiddenX=fx&&u>43.378&&u<51;
  const insideLobby=x>15.146&&x<49.341&&y< -14.58&&y> -26.148&&h<4.28;
  const insideDining=insideC&&x< -10.01&&x> -62.111&&y> -31.035&&y< -8.218;
  const scale=quality*(insideDining||insideS||insideClass||insideLobby?.211:1);
  const limit=quality*(hiddenX?.197:1);
  // From the lower road, building 6 hides the court behind both of
  // its storeys. The receiving facade stays visible through the outer doors.
  const southOfHall=h<7.6&&x>-51.24&&x< -20.461&&y>= -7.56&&y<5.14;
  const northOfHall=h<7.2&&x>-48.546&&x< -13.224&&y< -31.582;
  const vh=f<132*quality,vd=d<125*limit,vn=l<84*scale&&!southOfHall;
  const vc=c<65*scale,vs=s<71*scale&&!northOfHall,vr=teach<65*scale,va=alumn<63*scale;
  set('XHomeSky',!vd);set('XFoodSky',!vh);
  set('XHomes',vd);set('XWindow',d<61*limit);
  set('XPass',dist(u,v,51.125,6.127,62.721,18.478,h-6.884)<23*quality);
  set('XFire',vh&&f<87*quality);
  set('XBlock',vh);set('XTrim',f<82*quality);
  const detailedX=foodX<15*quality&&h<11.591;
  set('XIndoor',detailedX);set('XMealFar',!detailedX&&vh&&foodX<83*quality);
  set('XPatio',f<44*quality);set('XLobby',dist(u,v,83,-18.367,106,-7.613,h-5.971)<31*quality);
  set('XPost',dist(u,v,83.415,-33.675,93.17,-18.655,h-6.571)<23*quality);
  set('XPrint',dist(u,v,57.241,-14.969,67.321,-7.925,h-6.196)<18*quality);
  set('LPrint',dist(x,y,6.28,52.671,18.29,62.081,h-8.35)<24*quality);
  set('XGarden',Math.min(d,f)<48*quality);
  set('XPaving',Math.min(d,f)<112*quality);
  set('LCanteenSky',!vc);set('LTeachSky',!vr);set('LAlumniSky',!va);set('LMarketSky',!vs);set('LNorthSky',!vn);
  set('LCanteen',vc);set('LCanteenTrim',vc&&c<61*scale);
  set('LFire',vc&&c<83*scale);
  const showLow=vc&&c<16*quality&&h<(insideC?4.936:8.67),showHigh=vc&&c<10*quality&&h>(insideC?4.319:2.585)&&h<12;
  set('LFoodLow',showLow);set('LFoodHigh',showHigh);
  const sightline=vc&&!insideC&&c<62*scale;
  set('LMealLowFar',!showLow&&sightline);set('LMealHighFar',!showHigh&&sightline);
  set('LFoodPatio',c<45*scale);
  set('LNorth',vn);set('LArcade',vn);
  set('LCourt',vn);set('LDeck',vn&&l<38*scale);
  set('LNorthTrim',vn&&l<53*scale);
  set('LPost',dist(x,y,-24.778,-92.717,-7.16,-82.167,h-4.94)<26*quality);
  set('LMarket',vs);set('LMarketTrim',vs&&s<49*scale);set('LMart',dist(x,y,-17.818,15.073,-7.14,44.828,h-5.129)<12*quality);
  set('LTeach',vr);set('LAlumni',va);set('LTeachStreet',(vr||va)&&r<49*scale);
  set('LTeachTrim',vr&&teach<48*scale);set('LAlumniTrim',va&&alumn<48*scale);
  set('LAlumniHall',va&&alumn<19*quality);
  set('LClass1',dist(x,y,16.71,41.114,35.417,56.333,h-4.764)<12.336*quality);
  set('LClass2',dist(x,y,16.708,5.123,35.177,23.932,h-4.726)<11.851*quality);
  set('LWave',dist(x,y,6.37,4.95,14.724,16.441,h-4.741)<26*quality);
  set('cycles',k.bikeBays.some(o=>Math.hypot(o.x-pos.x,o.z-pos.z,h-1.726)<28*quality));
  for(const d of doors)d.visible=Math.hypot(pos.x-d.position.x,pos.z-d.position.z,h-d.position.y)<35*quality;
  for(const t of k.toys)t.mesh.visible=t.enabled!==false&&pos.distanceToSquared(t.mesh.position)<26*26;
 });
}
