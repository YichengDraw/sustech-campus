// Each cell is expressed in the local axes of a pavilion. The parallax
// correction clips a reflected ray at the walls and ceiling of that room.
export function probeCells(site){
 const east=site.east,west=site.west.bays,fp=site.fountain;
 function cell(h,u,v,y,l,b,r,t,H){
    const {c,s}=h.f;
    return [h.p(u,v,y),[l-u,-y,b-v],[r-u,H-y,t-v],[c,s]]
 }
 const {A,f}=site.gallery,moon=site.routes[4];
 const gallery=(x,z,y=1.563)=>[A(x,z,y),[-2.512-x,.024-y,1.72-z],[.249-x,3.037-y,7.904-z],[f.c,f.s]];
 const canopy=(d,u,h)=>{
    const {dx,dz}=moon.basis(d);
    return [moon.at(d,u,h),[-13.52,-h,-6.81-u],[13.52,3.416-h,6.81-u],[dx,dz]]
 };
 return [
    cell(east,9.084,12.444,1.383,5.27,8.34,16.08,14.91,5.889),
    cell(east,4.358,2.121,1.574,2.043,1.943,6.518,7.239,2.495),
    cell(east,8.653,10.041,3.844,2.05,1.727,15.754,14.883,6.537),
    cell(east,10.659,6.137,1.338,6.529,-1.234,14.875,6.468,6.011),
    cell(fp,0,.124,1.472,-8.5,-7.2,9.34,10.487,9.314),
    cell(west[2],9.645,-2.719,1.421,3.25,-7.12,20.38,.061,4.487),
    cell(west[0].exit,16.317,-1.928,1.613,13.864,-2.949,20.237,-.211,4.061),
    cell(east,14.162,10.355,1.913,7.698,3.761,16.649,14.886,6.325),
    gallery(-1.021,4.192),gallery(-1.177,7.317),gallery(-1.091,2.008),
    canopy(156.491,-.31,1.496),canopy(173.93,-1.556,1.573),canopy(191.509,-.78,1.56),
    canopy(243.713,1.849,1.681),canopy(264.096,.74,1.413)
 ]
}
