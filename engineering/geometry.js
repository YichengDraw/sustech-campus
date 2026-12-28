import {PI} from '../science/kit.js';
import {plantDeck} from './atop.js';

// Local dimensions taken from the fitted WGS84 envelope. Arc centres replace the straight
// corner chords used on the geodata. Local x is 8.42 degrees north of east.
export const Nouter=[[0,7.65],[0,106],[111.2,106],[111.2,85.2],[23.7,85.2],[23.7,19.8],[124.2,19.8],[124.2,0],[7.65,0]];
export const Souter=[[0,136.55],[0,191.56],[4.667,204.741],[88.54,307.46],[100.4,293.16],[23.52,192.89],[23.52,157.44],[105.85,155.03],[155.25,221.38],[170.9,209.54],[113.56,135.47]];
export const Nroof=(x,z)=>52.04-.1034*x-.0562*z;
export const Sroof=(x,z)=>45.78-.076*x-.053*(z-136);
export const glassShade=[0x627a84,0x728389,0x63797d,0x556a73,0x5a7277,0x728587,0x728288];
export const ceramic=0xab8a68, cream=0xcac1b4, frameColor=0xc5cacc;
export function Ncurve(t){return [7.65*(1-Math.sin(t*PI/2)),7.65*(1-Math.cos(t*PI/2))]}
export function Scurve(t){return [20.96*(1-Math.cos(t*.6803)),191.56+20.96*Math.sin(t*.6803)]}
const curved=(fn,n)=>Array.from({length:n-1},(_,i)=>fn((i+1)/n));
export const north=[...Nouter,...curved(Ncurve,16)];
export const south=[...Souter.slice(0,2),...curved(Scurve,18),...Souter.slice(2)];
function sheet(k,id,poly,y,color,d=5.4){
 if(poly.length<3)return;
 const vs=poly.map(([x,z])=>[x,y,z]);
 for(let i=1;i<vs.length-1;i++){
   let A=vs[0],B=vs[i],C=vs[i+1];
   const signed=(B[0]-A[0])*(C[2]-A[2])-(B[2]-A[2])*(C[0]-A[0]);
   if(Math.abs(signed)<1.e-5)continue;
   if(signed>0)[B,C]=[C,B];
   const u=[A,B,C,C].flatMap(p=>[p[0]/d,-p[2]/d]);
   k.face(id,A,B,C,C,color,u)
 }
}
export function polygon(k,id,loop,y,color,d=5.4){
 const tris=k.T.ShapeUtils.triangulateShape(loop.map(v=>new k.T.Vector2(...v)),[]);
 for(let tri of tris)sheet(k,id,tri.map(i=>loop[i]),y,color,d)
}
export function roofs(k,n,roof,loop){
  plantDeck(k,n===10,roof,loop,n===10?Nouter:Souter)
}
