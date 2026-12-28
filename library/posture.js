// Resolve chair-to-desk distances from the furniture drawings, not their
// coarse walking colliders. All heights passed in are local to the building.
export function seatGeometry(ground){
 const seats=[],desks=[],upperSeats=[];
 function mark(place,x,z,yaw,floor,manual){
  const p=place.posture={floorY:ground+floor};
  if(manual){
    p.kneeY=ground+manual.kneeY;p.deskY=ground+manual.deskY;p.deskEdge=manual.deskEdge;
  }else if(manual!==false){
    seats.push({place,x,z,fx:-Math.sin(yaw),fz:-Math.cos(yaw),floor});
  }
  return place;
 }
 function rectangle(x,z,yaw,width,depth,bottom,top){
   desks.push({x,z,c:Math.cos(yaw),s:Math.sin(yaw),width:width/2,depth:depth/2,bottom,top});
 }
 function round(x,z,r,bottom,top){
   desks.push({x,z,r,bottom,top});
 }
 function finish(){
  for(const {place,x,z,fx,fz,floor} of seats){
   let near=.745,pick;
   for(const d of desks){
     const dx=x-d.x,dz=z-d.z;
     if(d.top-floor<.33||d.top-floor>1.014)continue;
     let edge;
     if(d.r){
       const hit=-(dx*fx+dz*fz);
       const disc=d.r*d.r-(dx*fz-dz*fx)**2;
       if(disc<0||hit<0)continue;
       edge=hit-Math.sqrt(disc);
     }else{
       const X=d.c*dx-d.s*dz,Z=d.s*dx+d.c*dz;
       const ax=d.c*fx-d.s*fz,az=d.s*fx+d.c*fz;
       if(Math.abs(ax)<1e-8&&Math.abs(X)>d.width||Math.abs(az)<1e-8&&Math.abs(Z)>d.depth)continue;
       const A=Math.abs(ax)<1e-8?-1e3:(-X-Math.sign(ax)*d.width)/ax;
       const B=Math.abs(az)<1e-8?-1e3:(-Z-Math.sign(az)*d.depth)/az;
       const C=Math.abs(ax)<1e-8?1e3:(-X+Math.sign(ax)*d.width)/ax;
       const E=Math.abs(az)<1e-8?1e3:(-Z+Math.sign(az)*d.depth)/az;
       edge=Math.max(A,B);
       if(edge>Math.min(C,E)||Math.min(C,E)<.025)continue;
     }
     if(edge<-.119||edge>=near)continue;
     near=edge;pick=d;
   }
   if(pick)Object.assign(place.posture,{deskEdge:near,kneeY:ground+pick.bottom,deskY:ground+pick.top});
  }
  seats.length=desks.length=0;
  for(const [base,second,h] of upperSeats){
    const p=second.posture={...base.posture};
    for(const k of ['floorY','deskY','kneeY'])if(Number.isFinite(p[k]))p[k]+=h;
  }
  upperSeats.length=0;
 }
 return {mark,rectangle,round,finish,repeat:(base,second,h)=>upperSeats.push([base,second,h])};
}
