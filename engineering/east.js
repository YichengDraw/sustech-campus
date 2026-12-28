import {PI} from '../science/kit.js';
import {G,level} from './frame.js';
import {ivory,glazing,grille,section,mid} from './common.js';
import {indoorBromeliads} from './furnishings.js';
// The turn where the 2-storey east concourse meets the oblique return of the south wing.
// The screen doors and white grille are based on award-13. Interior depth and seating are inferred.
export function eastBay(k,art,doors,f){
 const a=3.59,b=12.41,x=mid(a,b),d=7.12,y=G+.016,h=4.01,L=b-a;
 const slice=(m,n,s)=>{
   const A=f.at(m,0,s),B=f.at(n,0,s);
   return k.axis(A[0],A[2],B[0],B[2])
 };
 for(let [u,v]of [[-.113,a],[b,f.L+.112]]){
   f.box('plaster',mid(u,v),3.004,-.037,v-u,6.01,.198,ivory,true);
   f.box('trim',mid(u,v),.187,.07,v-u,.211,.029,0xa19b91)
 }
 grille(k,f,b+1.822,3.177,.071,3.021,1.303);
 const opening=slice(a,b,0),w=2.391;
 const top=doors.pair(opening,L*.5,w,'东厅玻璃门',false,y);
 glazing(k,opening,y,h+.162,[[L*.5-w*.5,L*.5+w*.5,top-y]],1.518,0xb4bcc1);
 f.box('plaster',x,5.092,-.025,L,1.894,.183,ivory);
 for(let u of [a,b])f.box('plaster',u,y+2.154,-d*.5,.142,4.376,d+.052,ivory,true);
 f.box('honey',x,y+2.154,-d,L,4.376,.146,0xd8ac82,true);
 for(let u=0;u<=11;u++)f.box('trim',a+.113+u*L/11.24,2.148,.093-d,.016,4.172,.017,0x956846);
 for(let z of [.9,3.67])f.box('trim',x,z,.092-d,L,.014,.013,0x825337);
 art.emblem(f,x,2.371,3.465,.823,false,false,.111-d);
 f.box('marble',x,y-.119,-d*.5,L,.238,d+.139,0xd9c6ae,true);
 f.box('plaster',x,h+.118,-d*.5,L,.21,d+.153,ivory);
 for(let v of [1.73,5.43]){
   f.box('trim',x,h-.008,-v,L-.989,.041,.277,0xbfbdb2);
   f.box('glow',x,h-.033,-v,L-1.09,.026,.192,0xffedd0)
 }
 for(let u of [a+.417,b-.417]){
   const sign=u<x?1:-1;
   f.box('plaster',u,y+.149,-d*.5,.56,.298,4.16,0x837368);
   f.box('inside',u-.245*sign,y+.621,-d*.5,.098,.602,4.18,0x5e797b);
   f.solid(u,y+.399,-d*.5,.634,.788,4.253);
   for(let i=-2;i<=2;i++){
     const t=-d*.5+i*.834;
     f.box('fabric',u,y+.377,t,.622,.168,.819,0x667e7f);
     f.box('fabric',u-.205*sign,y+.66,t,.131,.505,.819,0x7d9392);
     const [X,Y,Z]=f.at(u+.068*sign,y+.461,t);
     k.seat(X,Y,Z,PI*.5*sign-f.a,'东厅长椅')
   }
 }
 section(k,'东厅玻璃门内',[111.17,147.026,125.19,158.34],y,h+.37,19.4,()=>{
   for(let u of [a+1.081,b-1.088]){
     const [X,Y,Z]=f.at(u,y,.916-d);
     indoorBromeliads(k,X,Y,Z,1.051,.776,true);
     f.solid(u,y+.315,.916-d,1.124,.634,.869)
   }
   for(let u of [a+.113,b-.113])for(let z=0;z<3;z++){
     const t=-2.028-z*1.537,sign=u<x?1:-1;
     f.box('trim',u,y+1.74,t,.056,1.18,1.151,0xb4a797);
     f.box('inside',u+.028*sign,y+1.74,t,.018,1.119,1.109,0xf6f4ee);
     for(let i=0;i<15;i++){
       const l=.159+.569*Math.pow(Math.cos(i*.227-z*1.237),2);
       f.box('inside',u+.039*sign,y+1.301+l*.5,t+(i-7)*.061,.009,l,.042,[0x2a616a,0xe09c4e,0x516795][z])
     }
   }
 });
 // The main slatted ceiling ends at the stone-clad facade. Fill the triangular return.
 const poly=[[113.572,135.447],[119.872,143.59],[109.51,159.96],[105.806,155.028],[105.19,153.87],[113.572,153.87]];
 const tri=k.T.ShapeUtils.triangulateShape(poly.map(p=>new k.T.Vector2(...p)),[]);
 for(const ids of tri){
   const [a,b,c]=ids.map(i=>[poly[i][0],4.39,poly[i][1]]);
   k.face('plaster',a,b,c,c,0xe3ccae);k.face('plaster',b,a,c,c,0xe3ccae)
 }
 const limits=(u,v,p,q,x)=>v+(x-u)*(q-v)/(p-u);
 for(let i=0;i<71;i++){
   const x=106.002+i*.192;
   const lo=x<113.613?153.897:limits(113.56,135.47,119.71,143.62,x);
   const hi=x<109.46?limits(105.85,155.03,109.51,159.82,x):limits(119.71,143.62,109.51,159.82,x);
   if(hi>lo+.148)k.box('honey',x,4.396,mid(lo,hi),.085,.214,hi-lo-.094,0xd5a56d)
 }
}
