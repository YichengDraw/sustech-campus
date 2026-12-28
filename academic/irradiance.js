import {admin,west,east,center} from './frame.js';
// Each wing has a local regular grid. The 3D texture packs the slices end to end,
// keeping a shorter reach along the floor normal and a uniform footprint in plan.
export const NX=192,NY=64;
const dimensions=[
 [center,128,-9.36,-2.653,-25.72,.32,.344,.35,-.32,''],
 [west,128,-9.36,-2.653,-25.72,.32,.344,.35,-.32,'sciP.x < -3.145'],
 [east,128,-9.36,-2.653,-25.72,.32,.344,.35,-2.221,'sciP.x > 45.73'],
 [admin,152,-5.52,.094,-5.96,.425,.353,.414,.703,'sciP.z < -36.32']
];
let n=0;
export const grids=dimensions.map(([f,nz,bx,by,bz,dx,dy,dz,base,test])=>{
  let start=n;n+=nz;
  return {x:f.x,z:f.z,c:Math.cos(f.a),s:Math.sin(f.a),nz,start,bx,by,bz,dx,dy,dz,base,test}
});
export const NZ=n;
const num=k=>k.toFixed(8);
const shift=grids.slice().reverse().map(({x,z,c,s,nz,start,bx,by,bz,dx,dy,dz,test})=>
 (test?'if ('+test+')':'')+'{\n'+
  'vec2 rel=qAc.xz-vec2('+num(x)+','+num(z)+');\n'+
  'vec3 site=vec3(dot(rel,vec2('+num(c)+','+num(-s)+')),qAc.y,dot(rel,vec2('+num(s)+','+num(c)+')));\n'+
  'scUVW=(site-vec3('+[bx,by,bz].map(num)+'))/vec3('+[dx*NX,dy*NY,dz*nz].map(num)+');\n'+
  'sliceAc=('+num(start)+'+clamp(scUVW.z,.004,.996)*'+num(nz)+')/'+num(NZ)+';\n'+
 '}').join(' else ');
export const fieldCoords=`
 vec3 qAc=sciP+scN*.217+vec3(0.,.053*(1.-abs(scN.y)),0.);
 vec3 scUVW;float sliceAc;
 ${shift}
 vec3 ipLight=texture(scGI,vec3(clamp(scUVW.xy,vec2(.003),vec2(.997)),sliceAc)).rgb;
`;
