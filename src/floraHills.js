// Hill stands were originally added outside the campus cadastral outline.
// The greenway crosses that outline. Keep these specimens eligible for the
// same near meshes as courtyard trees. The far atlas remains the common LOD.
import {H,D} from './base.js';
export function connectHills(trees,outer){
 const cells=new Map(),id=(x,z)=>Math.floor(x*.25)+4096*Math.floor(z*.25);
 for(const tree of trees)if(tree.t!==5){
   const k=id(tree.x,tree.z),bin=cells.get(k);
   if(bin)bin.push(tree);else cells.set(k,[tree])
 }
 const report=D.hillSurvey={total:outer.length,terrain:0,adjusted:0,overlap:0,paving:0,colliders:0};
 const all=trees.slice(),survey=[];
 for(let t of outer){
   const {x,z,s}=t;
   if(x> -1108&&x<1588&&z> -1748&&z<1060){
     report.terrain++;
     const key=id(x,z),layer=D.surface(x,z,1);
     if(layer!=='grass'&&layer!=='lawn'&&layer!=='forest'){report.paving++;continue}
     // Extra planted rows are provided by buildings, parks and bridges after
     // generation of backhill.bin. Leave room for those known roots.
     let overlap=false;
     for(let v=-4096;v<=4096&&!overlap;v+=4096)for(let u=-1;u<=1&&!overlap;u++){
       const bin=cells.get(key+u+v);if(!bin)continue;
       for(let k of bin){
          const dist=(k.x-x)**2+(k.z-z)**2;
          if(dist<Math.min(3.62,1.36*(s+k.s))**2){overlap=true;break}
       }
     }
     if(overlap){report.overlap++;continue}
     const y=H(x,z);
     if(Number.isFinite(y)){t.y=y-.093;report.adjusted++}
     if(x> -610&&x<948&&z> -1390&&z<575){
       D.colliders.push({center:[x,t.y+s*1.75,z],cylinder:[3.5*s,.181*s],group:'tree'});
       survey.push(t);report.colliders++
     }
   }
   // No forced billboard near the camera, even on elevated overlooks.
   t.remote=false;
   all.push(t)
 }
 trees.push(...survey);
 return all
}

