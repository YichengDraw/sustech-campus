import {D} from '../src/base.js';
import {uv} from './principal/axis.js';
import {contains} from './principal/walkway.js';
import {westHints} from './west/hints.js';
import {southeastHints} from './southeast/hints.js';

// The campus field is made from the base terrain. Pavers and lowered barriers
// in this package sit on top of it and need to be reflected in the same grid.
function principalHints({field,heights,step,x0,z0,nx,nz}){
 const i0=Math.max(1,Math.ceil((100-x0)/step)),i1=Math.min(nx-2,Math.floor((201-x0)/step));
 const j0=Math.max(1,Math.ceil((295-z0)/step)),j1=Math.min(nz-2,Math.floor((386-z0)/step));
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){
  const k=j*nx+i;
  if(!field[k]||Math.abs(heights[k]-2215)>20)continue;
  const [u,v]=uv(x0+i*step,z0+j*step);
  if(!contains(u,v))continue;
  // Keep paths through the free gap between the temporary flower boxes.
  const lane=Math.abs(u)<5.7&&Math.abs(u)>.34&&v>=-.46&&v<=1.235;
  field[k]=lane?32:10
 }
}
export function pathHints(grid){
 principalHints(grid);
 southeastHints(grid);
 westHints(grid);
 for(let gate of D.gateDevices||[])if(gate.routeBlock)grid.block(...gate.routeBlock)
}
