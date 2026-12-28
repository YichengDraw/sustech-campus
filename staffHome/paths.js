// Register only the known walkable centre of each built platform. The height
// mesh contains the banks underneath the stairs. All dimensions are site metres.
export function publicPaths(K){
 const grid=K.frame(599,-652,-Math.PI/4)
 const street=123.819,v0=9.145,top=46.414
 const low=K.H?K.H(...grid.XZ(street,v0))+.106:39.197
 return function pathHints({field,heights,step,x0,z0,nx}){
  const patch=(u,v,a,w,d,F)=>{
   const q=grid.sub(u,v,a),[x,z]=q.XZ(0,0),rad=Math.hypot(w,d)+step
   for(let j=Math.floor((z-z0-rad)/step);j<=(z-z0+rad)/step;j++)
   for(let i=Math.floor((x-x0-rad)/step);i<=(x-x0+rad)/step;i++){
    const [r,t]=q.inv([x0+i*step,z0+j*step])
    if(Math.abs(r)>w||Math.abs(t)>d)continue
    const y=F(r,t),h=j*nx+i
    if(!Number.isFinite(y))continue
    heights[h]=Math.round(y*100);field[h]=12
   }
  }
  // 3.47 m stair. Keep 0.84 m on either side for guardrails and the first lamp.
  patch(street,15.079,0,.899,6.064,(_,t)=>Math.min(top,low+Math.max(0,t+15.079-v0)*1.029))
  for(let [u,v,rise,sides]of terraces){
   const h=46.3+rise
   patch(u,v,0,1.34,13.379,(_,t)=>h-(rise-.08)*Math.min(1,Math.max(0,(-t-10.315)/2.375,(t-11.017)/2.332)))
   for(let [side,z]of sides){
    patch(u+4.918*side,z,0,5.849,.79,(r)=>h-(rise-.088)*Math.min(1,Math.max(0,(r*side+4.918-8.334)/2.31)))
   }
  }
 }
}
export const terraces=[
 [79.977,79.855,1.076,[[-1,78.721]]],
 [133.483,80.063,.984,[[-1,79.352],[1,80.089]]]
]
