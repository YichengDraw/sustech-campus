import {core} from './frame.js';
import {westHouse} from './housing.js';
// Each grid has its own pitch. Interior probes include the floor and ceiling and
// a small apron around the outer wall. Residential upper floors need only shell shading.
export const NX=192,NY=96;
const dimensions=[
 [core,184,-64.55,-.904,-15.317,.726,.49,.553,-.166,''],
 [core,204,-107.8,-.904,-113.616,.61,.597,.589,-.166,'sciP.z < -4.202 && sciP.x < -1.197'],
 [core,182,-9.034,-.904,-87.531,.533,.531,.541,-.166,'(sciP.z < -4.202 && sciP.x >= -1.197) || sciP.x > 69.364'],
 [westHouse,194,-41.711,6.837,-92.523,.731,.343,.675,8.54,'sciP.z < -127.004']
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
 vec3 qAc=sciP+scN*.281+vec3(0.,.084*(1.-abs(scN.y)),0.);
 vec3 scUVW;float sliceAc;
 ${shift}
 vec3 ipLight=texture(scGI,vec3(clamp(scUVW.xy,vec2(.003),vec2(.997)),sliceAc)).rgb;
`;
