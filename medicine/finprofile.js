// Painted aluminium bands on the south-west wing. The completion photograph
// shows a roll-formed face, two raised lips, and a recessed soffit grille.
import {fillet} from './geometry.js';
export function finTexture(k,standard,tex){
 const w=384,h=640;
 const drift=(x,y)=>(Math.sin(x*17.713+y*8.245)+Math.sin(x*8.735+y*24.147))*.571;
 const coat=tex('西南楼 · 轧制横纹铝板',w,h,(g,w,h)=>{
   const p=g.createImageData(w,h);
   for(let y=0;y<h;y++){
     const t=(y%64)/64;
     const bar=239+12*Math.exp(-((t-.18)**2)/.005)-14*t**4-107*Math.exp(-((t-.965)**2)/.004);
     for(let x=0;x<w;x++){
       let i=4*(y*w+x),v=bar+2.04*drift(x,y)-(x<2?82:(x<5?8:0));
       p.data.set([v,v+1.88,v+3.32,255],i)
     }
   }
   g.putImageData(p,0,0)
 });
 const normals=tex('西南楼 · 铝板折边法线',w,h,(g,w,h)=>{
   const p=g.createImageData(w,h);
   for(let y=0;y<h;y++){
     const t=(y%64)/64;
     const n=.28*Math.cos(t*6.283185-.486)+.48*Math.exp(-((t-.122)**2)/.005)-.626*Math.exp(-((t-.891)**2)/.008);
     for(let x=0;x<w;x++){
       const a=(x<2?.483:x<4?-.318:0)+drift(x,y)*.018;
       const r=Math.sqrt(1+a*a+n*n);
       p.data.set([128+126*a/r,128+126*n/r,128+126/r,255],(y*w+x)*4)
     }
   }
   g.putImageData(p,0,0)
 });
 normals.colorSpace=k.T.NoColorSpace;
 standard('ribbedWing','西南楼 · 轧制氟碳铝板',.384,.168,true,{map:coat,normalMap:normals,normalScale:new k.T.Vector2(.69,.73),envMapIntensity:.611})
}
export function fins(k,f,x,x0,x1,u,h,slots){
 const p=(a,b,id='shell')=>fillet(k,f,[a,b],id,false,slots);
 // The dark cavity above the horizontal blades is visible from the promenade.
 const gap=.184,flange=.211,room=x-x0-flange;
 p([x0,u+gap,0x27313a],[x-flange,u+gap,0x3b484f],'backing');
 p([x-flange,u+gap,0x667178],[x-flange,u+.011,0x545d65],'backing');
 const n=Math.max(5,Math.min(11,Math.round(room/.183)));
 for(let q=0;q<n;q++){
   const a=x0+room*(q+.23)/n,b=a+room*.51/n;
   fillet(k,f,[[a,u+.118,0x4a5359],[a,u+.003,0x737e82],[b,u+.003,0xd0d4d3],[b,u+.129,0x7d858b]],'backing',false,slots)
 }
 fillet(k,f,[[x-flange,u+.011,0xc8cdcd],[x-.052,u+.006,0xe7e7df],[x,u+.058,0xeef0ec],[x,u+.135,0xf4f5f1]],'shell',false,slots);
 p([x,u+.135,0xfffefe],[x,h-.108,0xffffff],'ribbedWing');
 fillet(k,f,[[x,h-.108,0xf3f5f4],[x,h-.024,0xfcfcfa],[x-.027,h+.016,0xffffff],[x1,h+.016,0xbac1c3]],'shell',false,slots);
 for(let q=1;q<=2;q++){
   const y=u+(h-u)*q/3;
   fillet(k,f,[[x+.001,y-.046,0x92999f],[x+.028,y-.006,0xdde0df],[x+.027,y+.033,0xffffff],[x+.001,y+.064,0xf6f6f4]],'shell',false,slots)
 }
}
export function rolledJoint(k,f,x,y,slots){
 fillet(k,f,[[x+.003,y-.046,0xa8aeae],[x+.064,y-.022,0xced3d1],[x+.067,y+.023,0xf6f8f6],[x+.005,y+.043,0xffffff]],'shell',false,slots)
}
