import {xiuyuan} from './xiuyuan.js';
import {weir} from './weir.js';
import {avenue} from './avenue.js';
import {span} from './span.js';
export function riverPaints(r){
 return r.k==='654856151'||r.k==='533170955'||r.k==='533170957'||r.k==='1506997105'||r.k==='1506997106'||r.k==='533171045'||r.k==='533171046'||r.k==='1213988788';
}
export function river(b,s,r){
 if(r.k==='533170956')xiuyuan(span(b,r));
 else if(r.k==='1506997104')weir(span(b,r));
 else if(r.bridge&&riverPaints(r))avenue(span(b,r),s);
 else return false;
 return true;
}
