// Signature is based on the receiving geometry only. A change to a door elsewhere
// in the scene must not shift the coordinates of a lecture hall ceiling.
export function chartKey(o) {
 const g=o.geometry,p=g?.attributes?.position,m=o.material;
 if(!o.isMesh||!p||!m?.isMeshStandardMaterial||m.transparent||m.userData.reactive||m.alphaTest>0||m.metalness>=.7||/luminaire|lightUp|lamp$|tintedGlass|luminos|beacon|lampSurface|officeLight|lightSheet|ceilingLight|LED|防护玻璃|筒灯/i.test(m.name))return;
 if(o.isInstancedMesh&&(g.type!=='BoxGeometry'||p.count!==24))return;
 if(!o.isInstancedMesh&&p.count>64000)return;
 let a=15841,b=2741;
 const push=v=>{a=Math.imul(a^v,16381);b=Math.imul(b+v,65599)^(a>>>18)};
 const coord=x=>push(Math.round(x*356));
 for(let x of o.matrixWorld.elements)coord(x);
 push(p.count);push(g.index?.count??0);
 if(o.isInstancedMesh){
    push(o.count);const t=o.instanceMatrix.array;
    for(let i=0;i<o.count*16;i++)coord(t[i])
 }else{
    for(let j=0;j<p.count;j++){coord(p.getX(j));coord(p.getY(j));coord(p.getZ(j))}
 }
 return (a>>>0)+(b&1048575)*4294967296
}

