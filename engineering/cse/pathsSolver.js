import {edges,labels,points} from './paths.js';
export const examples=[[0,8],[6,2],[7,5],[8,1],[2,3],[1,6]];
export const crossings=[-1,1,3,5];
export const crossingNames=['三桥通行','博观桥暂停通行','博学桥暂停通行','博雅桥暂停通行'];
export const letter=i=>String.fromCharCode(i+65);
const n=points.length;
export function journey(example,closure){
 const [a,b]=examples[example];
 const distance=Array(n).fill(Infinity),via=Array(n).fill(-1),fixed=Array(n).fill(false);
 distance[a]=0;
 const snapshots=[];
 function save(q,changes=[]){
    const path=[];
    if(fixed[b]){
       let v=b;
       while(v!==-1){path.unshift(v);v=via[v]}
    }
    snapshots.push({q,changes,distance:distance.slice(),via:via.slice(),fixed:fixed.slice(),path})
 }
 save(-1);
 for(let i=0;i<n;i++){
    let u=-1;
    for(let j=0;j<n;j++)if(!fixed[j]&&(u<0||distance[j]<distance[u]))u=j;
    if(u<0||!Number.isFinite(distance[u]))break;
    fixed[u]=true;
    const changes=[];
    if(u!==b)for(let j=0;j<edges.length;j++){
       if(j===crossings[closure])continue;
       const [from,to,w]=edges[j],v=from===u?to:to===u?from:-1;
       if(v===-1||fixed[v])continue;
       const d=distance[u]+w;
       if(distance[v]>d){
          changes.push({edge:j,v,w,before:distance[v],d});
          distance[v]=d;via[v]=u
       }
    }
    save(u,changes);
    if(u===b)break
 }
 return {example,closure,a,b,snapshots,result:distance[b]}
}
export const describe=({a,b})=>labels[a]+' → '+labels[b];

