// OSM footprints in the campus X,Z plane. The first grid is a similarity fit to 2017-198 / P-01.
import { axes, oriented } from '../academic/frame.js';
export { oriented };
export const A=axes('A','第一科研楼',-353.5375,33.569,35.063698,0,65.503,66.4);
export const B=axes('B','第二科研楼',-431.986,111.581,22.66,0,82.15,37.8);
export const C=axes('C','生物楼',-463.237,185.672,4.116,0,82.29,37.62);
export const D=axes('D','台州楼',-468.295,248.722,3.39,0,82.3,38.2);
export const buildings=[A,B,C,D],G=.062;
// P-02: the 6.600 stair landing is below the 8.000 gallery. Upper bands are fitted to VR21.
export const landing=G+6.6;
export const one=[0,8,12.5,17,21.5,26].map(h=>h+G);
export const tiers=[0,5.18,9.46,13.74,18.02,22.30].map(h=>h+G);
Object.assign(A,{code:'533170981',en:'RESEARCH BUILDING 1',levels:one,stairs:[60.78,13.7,64.18,20.55],lift:[62.54,28.231,-Math.PI/2],bank:[0,2.745,5.49]});
Object.assign(B,{code:'533170980',en:'RESEARCH BUILDING 2',levels:tiers,stairs:[59.34,6.18,63.34,13.67],lift:[60.46,22.58,Math.PI]});
Object.assign(C,{code:'533170979',en:'BIOLOGY BUILDING',levels:tiers,stairs:[60.57,6.73,64.32,14.13],lift:[62.14,22.45,Math.PI]});
Object.assign(D,{code:'533170978',en:'TAIZHOU HALL',levels:tiers,stairs:[60.57,6.73,64.32,14.13],lift:[62.14,22.45,Math.PI]});
export function shaft(t,offset=0){
 const [x,z]=t.lift;
 return [x-1.318,z+offset-1.318,x+1.318,z+offset+1.318]
}
export function toward(x,z,u,v){return Math.atan2(u-x,z-v)}
