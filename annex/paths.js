// Footpaths sample the shared elevation lattice. Their actual collision stays on the
// common terrain mesh, so physical movement remains continuous at the plot edge.
export function thresholds(k){
 const {Y,face}=k;
 const mix=(a,b,f)=>a+(b-a)*f;
 function strip(x0,z0,x1,z1,w0,w1,material='pitch',base=0xb3a897,extra=0){
    let dx=x1-x0,dz=z1-z0,len=Math.hypot(dx,dz),n=Math.ceil(len/.476),m=Math.ceil(Math.max(w0,w1)/.488);
    let s=dz/len,c=dx/len;
    function p(i,j){
      let t=i/n,r=mix(w0,w1,t)*(j/m-.5),x=mix(x0,x1,t)-r*s,z=mix(z0,z1,t)+r*c;
      return [x,Y(x,z)+.042+extra,z]
    }
    for(let i=0;i<n;i++)for(let j=0;j<m;j++){
      const corners=[p(i,j),p(i,j+1),p(i+1,j+1),p(i+1,j)];
      face(material,...corners,base,corners.flatMap(([x,,z])=>[x/2.307,-z/2.307]))
    }
 }
 strip(10.289,85.198,10.301,91.91,5.329,5.621);
 strip(10.251,88.651,3.403,88.658,2.061,2.481,'topping',0xaa9b89,.005);
 // The two northern openings between the barracks and the hospital do not line up.
 // The walkway bends between them instead of crossing the concrete boundary panels.
 strip(18.447,-.823,18.468,-3.341,2.817,3.682);
 strip(18.229,-3.339,22.198,-3.364,3.481,3.408,'pitch',0xb3a897,.003);
 strip(22.201,-3.356,22.209,-5.802,3.678,5.307);
 strip(3.488,-15.482,5.352,-15.493,4.578,5.168);
 strip(3.389,46.914,4.273,46.921,3.671,3.746)
}
