import {D} from '../../src/base.js'

// The two university shuttle bays are staggered on 大学路. Penalise the
// painted bays more than the road so walking past either coach stays on
// the pavement. The crossing itself is modelled in west/index.js.
export function westHints({field,step,x0,z0,nx,nz}){
 const stops=(D.shuttle?.stations||[]).filter(s=>s.name==='七号门')
 const i0=Math.max(1,Math.ceil((-486.8-x0)/step)),i1=Math.min(nx-2,Math.floor((-479.91-x0)/step))
 const j0=Math.max(1,Math.ceil((273.29-z0)/step)),j1=Math.min(nz-2,Math.floor((295.63-z0)/step))
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){
  const k=j*nx+i
  if(!field[k])continue
  const x=x0+i*step,z=z0+j*step,d=z-294.397
  // The stripes are 2.471 m long. Leave room for the pedestrian radius
  // and keep the terrain's higher cost on uneven ground or steps.
  if(Math.abs(d)<.87){
   if(field[k]===12)field[k]=10
  }else if(d<0){
   const bay=stops.some(s=>{
    const X=x-s.x,Z=z-s.z
    return Math.abs(X*s.tx+Z*s.tz)<5.62&&Math.abs(X*s.tz-Z*s.tx)<1.705
   })
   field[k]=Math.max(field[k],bay?66:d< -1.2355?22:14)
  }
 }
}
