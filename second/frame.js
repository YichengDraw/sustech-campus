// X runs east along the north façade of Lecture Hall 2. Z runs south.
// Heights are relative to the adjacent paving, not geodetic heights.
export const X=-342.35, Z=249.36, A=-.079, C=Math.cos(A), S=Math.sin(A);
export const frame={x:X,z:Z,a:A,name:'第二教学楼与检测中心'};
export const toWorld=(x,z)=>[X+C*x+S*z,Z-S*x+C*z];
export const local=(x,z)=>[C*(x-X)-S*(z-Z),S*(x-X)+C*(z-Z)];
export const pad=.056, deck=1.856, upper=6.246, mezz=9.83, top=13.446;
export const hallEast=z=>48.339-(48.339-41.174)*z/42;
export const labEast=z=>61.88-(z+61.6)*.223;
export const base=.10,main=base+3,third=base+9.98,roof=base+15;
export const cz=-39.56,cx=10.84;
export const P=Math.PI;
export const linen=0xe6e3da,straw=0xedeae2,soffit=0xdad7ce,ledge=0xc7c5be,slate=0x41484e,bronze=0x67554d,ink=0x242b31,al=0xbac2c2,brick=0xb2502e,ochre=0xce8428,green=0x638952;
