// These ten bytes per record keep the original campus coordinates, species,
// trunk height, crown aspect, luminance and growth angle. Positive Z is south.
export const banyanX = -182.62
export const banyanZ = 75.31
export const stride = 10
export const cellSize = 832
export const shape = [0,1,2,1,3,4,1,1,0,1,2,2,3,0,3]

export function plants(bytes, visit) {
 const d=new DataView(bytes)
 for(let i=0;i+stride<=d.byteLength;i+=stride){
  const x=d.getInt16(i,true)*.05, z=d.getInt16(i+2,true)*.05-300
  const code=d.getUint16(i+4,true), y=(code&4095)/32, species=code>>12
  const k=shape[species], a=d.getUint8(i+9)*(.02463994238)
  const sy=(d.getUint8(i+6)/129)**2*(k===4?10:1), sx=sy*d.getUint8(i+7)/96
  const intensity=d.getUint8(i+8)/128
  visit(x,y,z,k,sx,sy,a,intensity,species)
 }
}


// Split the range to distinguish the low hedge, palms and canopy trees.
export const habit=(kind,radians)=>(kind===4?3:kind===3?5:1)+radians*.1583
export const silhouette=`
 vec3 form(vec3 p,float key){
  if(key<.5)return p;
  vec3 twist=fract(vec3(.641,1.167,3.281)*key)*2.-1.;
  float h=key>2.&&key<4.?p.y:p.y*.1;
  float branches=smoothstep(.145,.744,h);
  float amount=key>4.?.32:1.;
  vec2 xz=p.xz;
  p.xz*=1.+vec2(.188,.159)*twist.xy*branches;
  p.xz+=vec2(-xz.y,xz.x)*(.237*twist.z*branches);
  p.xz+=p.y*twist.zy*amount*(.053+.057*branches);
  p.y+=amount*dot(xz,twist.yx)*(.233*branches);
  return p;
 }`
