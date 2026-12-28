// VR 21 b/r. Raised patches break up the trowelled finish, with a
// denser fine grit in the recesses. Both maps share the same contour.
export function oxide(m,r,field,noise,small,grid,broad){
 const scale=1.344;
 const H=new Float32Array(512*512);
 const height=(x,y)=>H[(x&511)+((y&511)<<9)];
 for(let y=0;y<512;y++)for(let x=0;x<512;x++){
   const u=x+512+5*noise(grid,x+7,y+105),v=y+512+5*noise(grid,x+238,y+17);
   const shape=noise(small,u,v)+.48*noise(grid,u,v)+.33*noise(broad,x,y)+.245*(r()+r()-1);
   const t=Math.min(1,Math.max(0,4.5*(shape-.081)));
   H[(y<<9)+x]=t*t*(3-2*t)+.114*(r()-.5)
 }
 m.map=field(512,(x,y)=>{
   const q=height(x,y),dx=height(x+1,y)-height(x-1,y);
   const dy=height(x,y+1)-height(x,y-1),rim=q-height(x,y-2);
   const cover=noise(broad,x,y),contrast=1.095+.565*cover;
   const micro=(r()+r()-1)*26+7*cover;
   return 203+contrast*(micro+11*(q-.221)+21*dx+41*dy+31*rim)
 },true);
 m.bumpMap=field(512,(x,y)=>67+177*height(x,y));
 m.bumpMap.repeat.setScalar(scale);m.map.repeat.setScalar(scale);
 m.bumpScale=.0032;
 m.color.setRGB(1.742,1.915,2.088)
}

// Gallery point fixings in VR 21 and the Research Building 2 renovation.
// A slim strap under the glass holds a rubber washer with a through bolt.
export function panelPins(J,f,left,right,n,lo,hi,d,stations=null){
 const K=J.root,first=J.t.key==='A',lift=Math.min(.141,(hi-lo)*.19);
 if(!J.glassHardware){
   J.glassHardware=J.zone(J.t.label+' · 中庭玻璃扣件',first?40:49,first?33:16,34,()=>{})
 }
 K.under(J.glassHardware,()=>{
   for(let i=0;i<=n;i++){
     const x=stations?stations[i]:left+(right-left)*i/n;
     if(!first)f.box('trim',x,lo-.044,d,.083,.027,.084,0x757e80);
     for(const s of [-1,1]){
       if(i===0&&s===-1||i===n&&s===1)continue;
       f.box('trim',x+.022*s,(hi+lo)*.5,d,.004,hi-lo-.012,.014,0x58807e);
       for(const y of [lo+lift,hi-lift]){
         const u=x+.059*s;
         f.box('trim',x+.035*s,y,d-.013,.059,.019,.009,0x687376);
         K.beam('rail',f.at(u,y,d-.017),f.at(u,y,d+.009),.019,0x2a3437);
         K.beam('trim',f.at(u,y,d-.023),f.at(u,y,d+.017),.0156,0xc1c7c5)
       }
     }
   }
 })
}
