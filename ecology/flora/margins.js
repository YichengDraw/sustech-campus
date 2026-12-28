import {inside,rng,edges,D} from '../../src/base.js';

// The physical retaining edge stays at the survey line. Place a thin pebble toe,
// weathered soil and a grass lip only on the banks seen planted in the reference.
function planted(k,x,z){
  if(k==='642817497'){
    if(z> -424.4&&x< -1.9)return false; // open plaza in front of the dorms
    return true;
  }
  if(k==='536044864'){
    return z>161.2&&z<294.4&&Math.abs(z-193)>3.33&&Math.abs(z-254)>4.1;
  }
  if(k==='7659064'){
    if(x>45){
      if(Math.abs(x-99.6-.22*(z+346))<2.97 || Math.hypot(x-110,z+335)<7.4)return false;
      return x>53&&x<172;
    }
    // Do not cover the terrace, island ramp or Lixin and Yingxin bridges.
    return z< -204.9 && ((x< -68&&z< -354)||(z> -288&&x> -87&&x< -9.48));
  }
  return false;
}
export function softenBanks(T,group,H,sites){
  const r=rng(70146);
  const mat=new T.MeshStandardMaterial({name:'水岸 · 湿石、苔色与泥岸',map:D.tex.pebble,
    roughness:.89,vertexColors:true,side:T.DoubleSide});
  const meshes=[];
  for(const water of D.g.water){
    const {k,rings,y}=water;
    if(!['7659064','642817497','536044864'].includes(k))continue;
    const positions=[],tints=[],uv=[],idx=[];
    const edgeLine=rings[0],joints=new Map();
    const strip=k==='536044864'?.83:1;
    let length=0;
    for(let e of edges(edgeLine)){
      if(e.l<.36)continue;
      const sign=inside(e.x-e.dz*.16,e.z+e.dx*.16,edgeLine)?1:-1;
      const nx=-sign*e.dz,nz=sign*e.dx;
      const n=Math.ceil(e.l/.432);
      let previous=null;
      for(let i=0;i<=n;i++){
        const x=e.p[0]+e.dx*e.l*i/n,z=e.p[1]+e.dz*e.l*i/n;
        const xx=x-.116*nx,zz=z-.116*nz;
        if(!planted(k,x,z)||!D.surface?.(x+.15*nx,z+.15*nz,2)||D.surface(xx,zz,1)!=='bank'){
          previous=null;continue;
        }
        const h=H(xx,zz);
        if(h<y+.21||h>y+1.5){previous=null;continue}
        const u=length+e.l*i/n, c=.86+.19*Math.sin(u*2.63)+.13*Math.cos(u*.524);
        const face=i===0||i===n?.5:1;
        const projection=(.14+.064*r()+.044*Math.sin(u*.73))*strip*face;
        const corner=i===0?e.i:i===n?(e.i+1)%edgeLine.length:-1;
        const shared=joints.get(corner);
        const j0=shared??positions.length/3;
        if(corner>=0&&shared===undefined)joints.set(corner,j0);
        // Contact darkening, pale sediment at the waterline and a broken moss margin.
        const section=[
          [y-.117,projection*.97,.34,.46,.35],
          [y+.035+r()*.069,projection, .68,.77,.46],
          [y+(h-y)*(.33+r()*.09),projection*.76, 1.35,1.23,.95],
          [y+(h-y)*(.67+r()*.1),projection*.44, 1.06,1.06,.71],
          [h-.067+r()*.042,.033, .68,.94,.41],
          [h+.014+r()*.026,.008, .54,1.02,.26],
          [h+.001,-(.07+r()*.091), .82,1.29,.48]
        ];
        for(let j=0;j<section.length;j++){
          if(shared===undefined){
            const [top,offset,a,b,d]=section[j];
            const l=c*(.81+r()*.43);
            positions.push(x+nx*offset,top,z+nz*offset);
            tints.push(a*l,b*l,d*l);
            uv.push(.57*u+.029*r(),(top-y)*.74+.023*r()-offset*.52);
          }
          if(previous!==null&&j>0){
            const k=j0+j,m=previous+j;
            idx.push(m-1,m,k,k,k-1,m-1);
          }
        }
        previous=j0;
        if(i===n)continue;
        const lush=(Math.sin(u*.58)+Math.cos(u*.27-5))*.37+.68;
        const mul=k==='536044864'?.89:1;
        const sy=(.5+r()*.79)*mul*(.85+.36*lush);
        const cover=k==='7659064'&&x>80&&x<96&&z<-350;
        if(lush>.014||cover){
          const angle=Math.atan2(-nz,nx)+r()*.98-.49;
          (sites.bank??=[]).push([x,h+.008,z,.72+r()*.54,sy,1.15+r()*.84,
            Math.cos(angle),Math.sin(angle),.68+r()*.58]);
        }
        // A broken lower ribbon of short rushes, unlike the neat lip above.
        if((lush>.41&&r()<.72)||cover){
          const angle=r()*6.283, q=.21+.107*r();
          const px=x+nx*q,pz=z+nz*q;
          const size=(.51+lush*.55)*(.76+.57*r());
          (sites.sedge??=[]).push([px,y-.04,pz,size*.91,size*(cover?1.88:1.26),size,
            Math.cos(angle),Math.sin(angle),.79+r()*.45]);
        }
      }
      length+=e.l;
    }
    if(!idx.length)continue;
    const g=new T.BufferGeometry();
    g.setIndex(idx);
    g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    g.setAttribute('color',new T.Float32BufferAttribute(tints,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();g.computeBoundingSphere();
    const m=new T.Mesh(g,mat);m.receiveShadow=true;m.name='水际过渡 · '+(water.name||'景溪');
    group.add(m);meshes.push(m);
  }
  return {
    update(p,quality){
      const max=quality===0?89:162;
      for(const m of meshes){
        const s=m.geometry.boundingSphere;
        m.visible=p.distanceToSquared(s.center)<(s.radius+max)**2;
      }
    },
    dispose(){mat.dispose()}
  };
}
