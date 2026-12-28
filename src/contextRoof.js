// Roofs outside the university boundary, especially the ones below the
// engineering drone. The bands on B2/B3 follow the photographed parapets,
// louvres and rooflights. The distant cores are estimates from the footprint.
import {edges,inside,point,obb,rng,ringarea} from './base.js'

const west=new Set(['536044907','536044908','536044909','536044910','536044911','536044912','980004154','980004155','980004156','13168927'])
export function roofPaint(d){
 if(west.has(d.k))return 0xe3e5e4
 const i=(Math.abs(d.c[0]*2+d.c[1]*13)|0)%6
 return [0xb9bfc0,0xd0cfc9,0xc3c7c6,0x9ba5a7,0xbbb8ae,0xced2d3][i]
}
export function contextRoof(b,d,top){
 if(d.h<5||d.base>2.2||d.k.includes('link'))return
 const ring=d.rings[0],area=Math.abs(ringarea(ring)),near=west.has(d.k)
 if(area<(near?130:243))return
 const rect=obb(ring),rnd=rng((d.c[0]*1220+d.c[1]*135837)|0)
 const roof=(x,z)=>inside(x,z,ring)&&!d.rings.slice(1).some(r=>inside(x,z,r))
 // Local coordinates follow the long face with +V across the roof.
 function frame(x,z,a){
  const at=(u,v)=>point(x,z,a,u,v)
  function put(m,u,v,h,w,l,y,paint,shade=true,angle=a){
   const P=at(u,v)
   b.box(m,P[0],top+h+y*.5,P[1],w,y,l,angle,paint,false,shade)
  }
  function fits(u,v,w,l){
   for(const i of [-1,0,1])for(const j of [-1,0,1])if(!roof(...at(u+i*w*.5,v+j*l*.5)))return false
   return true
  }
  function core(u,v,w,l,h){
   put('white',u,v,.015,w+.55,l+.55,.15,0x808987,false)
   put('white',u,v,.15,w,l,h-.15,near?0xe5e7e4:0xc0c4c1)
   put('white',u,v,h,w+.4,l+.4,.24,near?0xf4f6f2:0xd3d5d2)
   if(!near)return
   put('tint',u,v,h+.232,w-.41,l-.41,.072,0xaeb7b5,false)
   put('tint',u-w*.23,v+l*.5,h*.17,w*.25,.058,h*.53,0x566469,false)
   for(let i=0;i<3;i++)put('tint',u+w*.21,v+l*.5,h*(.6+.081*i),w*.26,.08,.105,0x616e77,false)
  }
  function condenser(u,v,rows){
   const w=rows*2.85
   put('tint',u,v,.005,w+.56,1.89,.17,0x646e70,false)
   put('white',u,v,.17,w,1.47,.96,0xbdc7c5)
   if(near){
    put('tint',u,v,.5,w+.008,1.525,.48,0x69767a,false)
    for(let i=0;i<rows*2;i++){
     const [x,z]=at(u+.72+i*1.425-w*.5,v)
     b.disk('tint',x,top+1.176,z,.527,.127,0,0x354448,10,false)
     b.disk('tint',x,top+1.26,z,.201,.107,0,0x98a5a6,7,false)
    }
   }
  }
  function grille(u,v,w,l,transparent){
   // Recessed dark edges and cross battens remain visible at grazing incidence.
   put('white',u,v,.028,w+.41,l+.416,.432,0xf1f1ed)
   put('tint',u,v,.46,w,l,.123,transparent?0x748a92:0x545f67)
   const n=Math.max(4,Math.round(w/(transparent?2.42:.83)))
   for(let i=0;i<=n;i++)put('white',u+w*(i/n-.5),v,.58,transparent?.171:.248,l+.12,.24,0xe2e5e5,false)
   for(const side of [-1,0,1])put('white',u,v+side*l*.5,.67,w+.23,.152,.296,0xf3f5ed,false)
  }
  return {core,grille,condenser,put,at,fits}
 }
 for(const e of edges(ring)){
  if(e.l<1.23)continue
  const g=frame(e.x,e.z,e.a),h=near?.9:.37+.17*(d.h>18)
  g.put('white',0,0,-.08,e.l+.125,near?.317:.24,h+.08,near?0xf2f4f3:0xc7cbcb,near)
  if(!near)continue
  const s=roof(...g.at(0,.8))?1:-1
  g.put('white',0,s*.55,.015,e.l-.69,.805,.059,0x89928e,false)
  g.put('white',0,0,h,e.l+.176,.445,.134,0xfbfbf5)
  if(e.l<5.2)continue
  // The horizon-facing floorplates have broad horizontal eyebrows in the aerial.
  for(let j=1;j<=d.n;j++)g.put('white',0,-s*.115,-j*d.h/d.n+.09,e.l+.22,.53,j===1?.556:.415,0xf2f4f3)
  if(e.l>18){
   for(const k of [-1,1])g.put('tint',k*(e.l*.5-.557),-s*.109,-d.h+.04,.229,.299,d.h-.06,0xdadeda,false)
  }
 }
 if(d.k==='536044908'){
  const a=-Math.atan2(41.011,44.729)
  const g=frame(-522,-219.2,a)
  for(const i of [-1,0,1])g.grille(i*13,-13.218,11.642,7.31,false)
  for(const i of [-1,1]){
   g.grille(i*10,-4.14,18.72,5.556,true)
   g.put('white',i*10,4.55,0,18.64,8.68,.182,0xe8e9e7,false)
   g.grille(i*10,12.1,18.615,3.32,true)
  }
  g.core(23,-3.55,3.77,8.77,2.56)
  g.condenser(17.3,3.38,2)
  const h=frame(-570,-232,.165)
  h.grille(0,-6,29.456,5.42,false);h.grille(-4.353,4,26.74,7.784,true)
  h.core(-17,-.5,5.012,4.861,2.88)
  return
 }
 if(d.k==='536044909'){
  const p=frame(-561.31,-270.6,1.727)
  p.grille(0,-4.921,31.750,6.783,true)
  p.grille(9,3,15.803,5.86,false)
  p.core(-14,4.1,8.52,6.174,2.25);p.condenser(-3.652,4.2,3)
  return
 }
 if(d.k==='536044910'){
  const p=frame(-429.283,-165.073,-.706)
  for(const u of [-32,-11,10,31])p.grille(u,4.139,18.633,4.748,u>0)
  p.core(-26.894,10.828,11.444,4.21,2.687)
  for(let i=0;i<7;i++)p.condenser(-15.1+i*6.641,10.14,2)
  const q=frame(-452.66,-130.824,-.706)
  for(const i of [-1,0,1])q.grille(i*18-12.219,-4.553,15.924,3.89,true)
  q.core(10.9,1.73,6.437,4.47,2.474)
  return
 }
 if(d.k==='536044911'){
  frame(-445.74,-150.19,-.706).grille(0,0,46.4,10.5,true)
  return
 }
 const g=frame(rect.x,rect.z,rect.a),large=rect.w>27&&rect.d>13
 const count=near?Math.max(2,Math.round(rect.w/15)):Math.min(6,Math.ceil(area/1260))
 const used=[]
 for(let i=0;i<count*11&&used.length<count;i++){
  const first=!used.length
  const w=first&&large?8.1:4.52,l=first&&large?5.28:3.61
  let u=(rect.w-w-1.7)*(rnd()-.5),v=(rect.d-l-1.7)*(rnd()-.5)
  if(!g.fits(u,v,w+.84,l+.84)||used.some(([x,z])=>Math.abs(x-u)<8.42&&Math.abs(z-v)<5.67))continue
  if(first||rnd()<.38)g.core(u,v,w,l,first?2.15+rnd()*1.21:1.684)
  else g.condenser(u,v,1)
  used.push([u,v])
 }
 if(near&&large){
  for(const sg of [-1,1]){
   const z=sg*(rect.d*.5-4.19)
   for(let x=-rect.w*.5+8;x<rect.w*.5-7;x+=14.823){
    if(g.fits(x,z,14.23,6)&&!used.some(([u,v])=>Math.abs(x-u)<10.813&&Math.abs(z-v)<5.685))g.grille(x,z,12.677,4.546,sg>0)
   }
  }
 }
}
