// Metres, x east, z south. Survey frame centred on the north-east faculty tower.
export const PI=Math.PI, RAD=PI/180, TAU=2*PI;
export function frame(x,y,z,a=0){
 const c=Math.cos(a),s=Math.sin(a);
 return {x,y,z,a,c,s,
   at:(u,h,v)=>[x+c*u+s*v,y+h,z-s*u+c*v],
   p:(u,v)=>[x+c*u+s*v,z-s*u+c*v],
   rel:(X,Z)=>[(X-x)*c-(Z-z)*s,(X-x)*s+(Z-z)*c],
   sub:(u,h,v,r=0)=>frame(x+c*u+s*v,y+h,z-s*u+c*v,a+r)
 };
}
export const q=frame(279.43,0,-335.01,17*RAD);
export const I=frame(0,0,0);
export const bySide=(f,i,w,d)=>[()=>f.sub(0,0,d/2),()=>f.sub(w/2,0,0,PI*.5),()=>f.sub(0,0,-d/2,PI),()=>f.sub(-w/2,0,0,-PI*.5)][i]();
export const edge=(p1,p2,y=0)=>{
 const x=p2[0]-p1[0],z=p2[1]-p1[1];
 const f=frame((p1[0]+p2[0])/2,y,(p1[1]+p2[1])/2,-Math.atan2(z,x));f.len=Math.hypot(x,z);return f;
};
export function seeded(n){
 let s=n;return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)
}
const layout=[
// OSM keys, local facing of label, measured footprint from campus.geojson.
// Apertures and slot depths are estimated from the SUSTech Online panorama cubes.
 ['T1','727355603',221.34,-311.50,.30,27.32,24.40,34.56,2],
 ['T2','727355602',279.43,-335.01,17.62,25.29,25.35,34.56,0],
 ['T3','727355601',237.21,-261.60,-1.14,24.56,24.58,32.76,2],
 ['T4','727355600',288.47,-283.27,18.54,26.34,24.74,32.76,2],
 ['T5','727355599',244.98,-209.91,17.07,26.45,25.50,32.15,0],
 ['T6','727355598',305.76,-229.52,16.23,25.65,25.01,32.15,2],
 ['G1','727355597',264.16,-165.10,16.47,26.02,24.43,32.15,2],
 ['G2','727355596',324.03,-182.15,16.64,23.30,23.19,32.15,2],
 ['FC','727356943',261.10,-280.81,16.36,23.95,23.87,32.76,0]
];
export const towers=layout.map(([id,key,x,z,a,w,d,y,sign],i)=>{
 const guest=id[0]==='G',club=id==='FC',no=+id.slice(1),tag=club?'Faculty Club':(guest?'专家公寓':'教师公寓')+no+'栋';
 const floor=+(y+(club?.096:.082)).toFixed(3),base=frame(x,floor,z,a*RAD);
 const stories=club?0:guest?8:10,interval=guest?3.09:2.991;
 return {id,key,base,floor,stories,interval,no,guest,club,tag,sign,w,d,
  upper:club?4.68:4.576,roof:club?4.68:4.576+stories*interval,
  sides:[0,1,2,3].map(j=>bySide(base,j,w,d))}
});
export const sites=Object.fromEntries(towers.map(b=>[b.id,b]));
export const rect=(f,u,v,w,d)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>f.p(u+a*w/2,v+b*d/2));
