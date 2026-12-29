// Fracture of the slab in its own metric coordinates. The two meshes share
// every sample at the lip of the chisel and at the edge of the glazed floor.
const r=(i,j)=>{
 let h=Math.imul(i,1500450271)^Math.imul(j,-1638813887)
 h=Math.imul(h^(h>>>16),-2048144789); h=Math.imul(h^(h>>>13),-1028477387)
 return (h^(h>>>16))/2147483648
}
function noise(u,v){
 let x=Math.floor(u),y=Math.floor(v),a=u-x,b=v-y
 a=a*a*(3-2*a);b=b*b*(3-2*b)
 return (1-b)*((1-a)*r(x,y)+a*r(x+1,y))+b*((1-a)*r(x,y+1)+a*r(x+1,y+1))
}
export function grain(x,y,z){
 const u=.76*x+.65*y+.093*z,v=.76*y-.65*x+.057*z
 return .017*noise(u*1.665+2,v*1.79+1)+.0074*noise(x*4.46+5,y*6.77-2.422)
       +.0039*noise(u*9.16,v*12.89)+.0021*noise(x*15.41,y*17.67)
}
// Recover depth from the surveyed lettering mesh, which was encoded
// together with a surface. All measurements are metres.
export function chisel(x,y,z){
 let v=.67+Math.sin(3*x+y*2.53)*.009
 const nick=.0089*Math.sin(x*29.12+y*34+3.152*v)*Math.sin(x*4.387-y*16+v*47.587)
    +.0123*Math.cos(x*15.86+y*7.1-11.871*v)*Math.cos(y*16.98-x*18.75+v*9.32)
 const dimple=.011*Math.sin(11*x+4*y)*Math.sin(13*y-8*v)+.026*Math.sin(5.65*x+3.66*y)*Math.sin(3.06*y+2*x)
 const depth=z-v-(dimple*.63+nick*.62)
 return .67+grain(x,y,.67)+depth
}
export const crystalFields=`
vec3 grainRand(vec2 coord){
 vec3 p=fract(vec3(coord.xyx)*vec3(.1031,.1030,.0973));
 p+=dot(p,p.yzx+33.33);
 return fract((p.xxy+p.yzz)*p.zyx);
}
vec2 inclusions(vec2 P, float aa){
 vec2 cell=floor(P);vec3 f=grainRand(cell);
 vec2 xy=fract(P)-.5-(f.yz-.5)*.48;
 float d=length(vec2(xy.x+(f.x-.5)*xy.y,xy.y*(.53+f.z)))*2.;
 d+=.14*sin(17.*xy.x+f.y*89.)*cos(13.7*xy.y+f.z);
 float alpha=1.-smoothstep(.28-aa,.52+aa,d);
 return vec2(alpha*(smoothstep(.097,.297,f.x)-.809),alpha*smoothstep(.829,.931,f.x));
}
`
