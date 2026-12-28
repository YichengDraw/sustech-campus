import {D,H,T,V,PI,clamp,dst,lerp,inside} from './base.js';
import {openLeaves} from './interiorPaths.js';
// Cached outdoor field, derived from the actual triangulated terrain. One sample per
// 64 cm. An extra lateral clearance is measured from every wall, trunk and railing.
const step=.64,x0=-585,z0=-1400.6,nx=2912,nz=3952;
const terrainCost={pave:10,bricks:10,terrace:10,path:10,cycle:11,asphalt:12,parking:14,lawn:18,grass:23,bank:38,forest:38,turf:19,court:16,basecourt:15,tennis:16,track:15,void:0};
export function footpaths(){
 const field=new Uint8Array(nx*nz),heights=new Int16Array(nx*nz);
 const point=i=>[x0+i%nx*step,z0+((i/nx)|0)*step];
 const gx=x=>(x-x0)/step,gz=z=>(z-z0)/step;
 const ax=x=>Math.max(1,Math.ceil(gx(x))),bx=x=>Math.min(nx-2,Math.floor(gx(x)));
 const az=z=>Math.max(1,Math.ceil(gz(z))),bz=z=>Math.min(nz-2,Math.floor(gz(z)));
 const {verts:P,indices:I}=D.land;
 let k=0;
 for(let [name,count] of Object.entries(D.g.terrain.groups)){
   if(!count||name==='void')continue;
   let w=terrainCost[name]||25;
   for(let end=k+count*3;k<end;k+=3){
    let a=I[k]*3,b=I[k+1]*3,c=I[k+2]*3;
    let X=P[a],Z=P[a+2],Y=P[a+1],dx=P[b]-X,dz=P[b+2]-Z,dy=P[b+1]-Y,ex=P[c]-X,ez=P[c+2]-Z,ey=P[c+1]-Y;
    let det=dx*ez-dz*ex;
    if(Math.abs(det)<.00001)continue;
    let u=dx/det,v=dz/det,s=ex/det,t=ez/det;
    let grade=Math.hypot((t*dy-v*ey),(u*ey-s*dy));
    if(grade>.91)continue;
    let ww=Math.round(w*(1+(Math.max(0,grade-.05)*1.57)**2));
    let i0=ax(X+Math.min(0,dx,ex)),i1=bx(X+Math.max(0,dx,ex)),j0=az(Z+Math.min(0,dz,ez)),j1=bz(Z+Math.max(0,dz,ez));
    for(let j=j0;j<=j1;j++){
      let q=z0+j*step-Z,off=j*nx;
      for(let i=i0;i<=i1;i++){
       let p=x0+i*step-X,h=p*t-q*s,l=q*u-p*v;
       if(h<-.00001||l<-.00001||l+h>1.00001)continue;
       field[off+i]=ww;heights[off+i]=Math.round(100*(Y+h*dy+l*ey));
      }
    }
   }
 }
 function block(x,z,y0,y1,w,d,a=0,rr=0,pad=.59){
  let r=Math.cos(a),s=Math.sin(a),wx=Math.abs(r*w)+Math.abs(s*d)+pad+.06,wz=Math.abs(s*w)+Math.abs(r*d)+pad+.06;
  let i0=ax(x-wx),i1=bx(x+wx),j0=az(z-wz),j1=bz(z+wz);
  for(let j=j0;j<=j1;j++){
    let q=z0+j*step-z,off=j*nx;
    for(let i=i0;i<=i1;i++){
     let o=i+off,h=heights[o]*.01,dh=y1-h;
     if(!field[o]||dh<.276||y0-h>1.82)continue;
     let p=x0+i*step-x;
     if(rr>0){
      if(p*p+q*q<(rr+pad)**2)field[o]=0
     }else{
      let L=Math.max(0,Math.abs(p*r-q*s)-w),W=Math.max(0,Math.abs(q*r+p*s)-d);
      if(L*L+W*W<pad*pad)field[o]=0
     }
    }
  }
 }
 // Accurate collision footprints are preferable to a building's outer ring:
 // passages through the ground storey and bridges must stay usable.
 function meshWalls(mesh){
  mesh.updateWorldMatrix(true,false);
  const g=mesh.geometry,p=g.attributes.position.clone().applyMatrix4(mesh.matrixWorld),ix=g.index?.array,n=ix?ix.length:p.count;
  for(let j=0;j<n;j+=3){
   let a=ix?ix[j]:j,b=ix?ix[j+1]:j+1,c=ix?ix[j+2]:j+2;
   let A=p.getY(a),B=p.getY(b),C=p.getY(c),low=Math.min(A,B,C),high=Math.max(A,B,C);
   if(high-low<.225)continue;
   let x=p.getX(a),z=p.getZ(a),u=p.getX(b),v=p.getZ(b),w=p.getX(c),t=p.getZ(c);
   let i=(u-x)**2+(v-z)**2,h=(w-x)**2+(t-z)**2,k=(u-w)**2+(v-t)**2;
   let max=Math.max(i,h,k);
   let area=Math.abs((u-x)*(t-z)-(w-x)*(v-z));
   // Ignore sloped floors but keep vertical polygons and the faces of furniture.
   if(area>Math.sqrt(max)*.48*(high-low))continue;
   if(max===k){x=w;z=t}else if(max===h){u=w;v=t}
   block((x+u)*.5,(z+v)*.5,low,high,Math.sqrt(max)*.5,.012,Math.atan2(z-v,u-x),0,.554)
  }
 }
 for(let o of D.colliders){
   if(o.mesh){meshWalls(o.mesh);continue}
   if(!o.center||o.ignoreRoute)continue;
   let [x,y,z]=o.center;
   if(o.size){
    let [w,h,d]=o.size;
    if(h<.15&&Math.min(w,d)>1.8)continue;
    block(x,z,y-h*.5,y+h*.5,w/2,d/2,o.yaw||0,0,o.clearance??(h<.48?.48:.566))
   }else if(o.cylinder){
    let [h,r]=o.cylinder;block(x,z,y-h*.5,y+h*.5,r,r,0,r)
   }
 }
 // Stem and unmapped courtyard infill. Avoid exposing closed shell interiors.
 for(let building of D.g.buildings){
   if(D.landmarkIDs.has(building.k)||building.base>1.8)continue;
   let p=building.rings[0],x=p.map(p=>p[0]),z=p.map(p=>p[1]),i0=ax(Math.min(...x)),i1=bx(Math.max(...x)),j0=az(Math.min(...z)),j1=bz(Math.max(...z));
   for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){
    if(field[j*nx+i]&&inside(x0+i*step,z0+j*step,p))field[j*nx+i]=0
   }
 }
 D.modules?.gateways?.pathHints?.({field,heights,step,x0,z0,nx,nz,block});
 for(let a of D.landmarks)a.result?.pathHints?.({field,heights,step,x0,z0,nx,nz,block});
 // An open door leaf occupies part of the approach area on either side.
 // Penalize nodes near each leaf, and keep the finest planning grid for entries.
 openLeaves(({x,z,c,s,w,d,y0,y1},l,b,r,t)=>{
  for(let j=az(b-.55);j<=bz(t+.55);j++)for(let i=ax(l-.55);i<=bx(r+.55);i++){
   const idx=i+j*nx,h=heights[idx]*.01;
   if(!field[idx]||h+1.8<y0||h+.16>y1)continue;
   const a=x0+i*step-x,u=z0+j*step-z;
   const dd=Math.max(0,Math.abs(c*a-s*u)-w)**2+Math.max(0,Math.abs(s*a+c*u)-d)**2;
   if(dd<.29)field[idx]=Math.min(194,field[idx]+(dd<.154?108:19))
  }
 });
 // Additional safety cost close to the curb, never a hard closure.
 for(let o=nx;o<field.length-nx;o++)if(field[o]&&(!field[o+1]||!field[o-1]||!field[o+nx]||!field[o-nx])){
   field[o]+=8
 }
 function find(p,r=38,via=null){
   let x=Math.round(gx(p[0])),z=Math.round(gz(p[1])),best=Infinity,id=-1;
   for(let i=0;i<=r;i++){
     for(let j=-i;j<=i;j++)for(let a=-i;a<=i;a+=j===-i||j===i?1:Math.max(1,2*i)){
      let u=x+a,v=z+j;if(u<1||u>=nx-1||v<1||v>=nz-1)continue;
      let o=u+v*nx;if(!field[o]||via&&!via(o))continue;
      let s=a*a+j*j+(field[o]-10)*.082;if(s<best){best=s;id=o}
     }
     if(i*i>best)break
   }
   return id
 }
 function line(a,b,budget=Infinity){
  const i=a%nx,j=(a/nx)|0,u=b%nx-i,v=((b/nx)|0)-j,n=Math.ceil(Math.hypot(u,v)*2.77),sum=Math.hypot(u,v)/n;
  let prev=a,cost=0;
  for(let k=1;k<=n;k++){
    let x=i+Math.round(u*k/n),z=j+Math.round(v*k/n),idx=x+z*nx,w=field[idx];
    if(!w||w>=108&&a!==idx&&b!==idx&&budget===Infinity||Math.abs(heights[idx]-heights[prev])>65)return false;
    if(Math.abs(idx-prev)>1&&Math.abs(idx-prev)!==nx&&(!field[prev%nx+z*nx]||!field[((prev/nx)|0)*nx+x]))return false;
    prev=idx;cost+=w*sum;if(cost>budget)return false
  }
  return true
 }
 // When an entry lies inside a walled courtyard, snap to the connected side of
 // the building before handing over to a floor plan. Build a single bitset lazily.
 let reach;
 function connected(a){
  if(reach?.[a])return reach;
  reach=new Uint8Array(field.length);let queue=new Int32Array(32768),i=0,len=0;
  function add(k){if(len>=queue.length){let q=new Int32Array(2*len);q.set(queue);queue=q}queue[len++]=k;reach[k]=1}
  add(a);
  const offsets=[-1,nx,1,-nx];
  for(;i<len;i++){
   let u=queue[i];
   for(let j=0;j<4;j++){
    let k=u+offsets[j];if(field[k]&&!reach[k]&&Math.abs(heights[k]-heights[u])<=55)add(k)
   }
  }
  return reach
 }
 function solve(start,end,quick=false){
  let a=find(start),b=find(end);
  if(a===-1||b===-1)return null;
  const x=a%nx,z=(a/nx)|0,x1=b%nx,z1=(b/nx)|0;
  if(a===b)return {points:[start,end],roads:[],total:dst(start,end)};
  let path=search(a,b,x,z,x1,z1,Math.ceil(.27*Math.hypot(x-x1,z-z1))+65);
  if(!path&&quick)return null;
  if(!path)path=search(a,b,x,z,x1,z1,Math.round(Math.hypot(x-x1,z-z1)*.49)+361);
  if(!path){
   let comp=connected(a);b=find(end,128,k=>comp[k]);if(b===-1)return null;
   path=search(a,b,x,z,b%nx,Math.floor(b/nx),Math.round(Math.hypot(x-x1,z-z1)*.51)+374);
   if(!path)return null
  }
  let cost=[0];for(let i=1;i<path.length;i++){
   let v=path[i],t=path[i-1],l=Math.abs(t-v);
   cost.push(cost[i-1]+(field[v]+field[t])*.5*(l===1||l===nx?1:Math.SQRT2))
  }
  const out=[];
  for(let i=0;i<path.length;){
   let p=point(path[i]);
   if(i===0&&dst(start,p)>.58)out.push(start);
   out.push(p);
   if(i===path.length-1)break;
   let j=Math.min(path.length-1,i+36);
   while(j>i+1&&!line(path[i],path[j],(cost[j]-cost[i])*1.022+2))j--;
   i=j
  }
  if(dst(out.at(-1),end)<.51)out[out.length-1]=end;
  let total=0;for(let i=1;i<out.length;i++)total+=dst(out[i-1],out[i]);
  return {points:out,roads:[],total,approach:dst(out.at(-1),end)}
 }
 function search(a,b,x,z,x1,z1,margin){
   const X=Math.max(1,Math.min(x,x1)-margin),Z=Math.max(1,Math.min(z,z1)-margin),highX=Math.min(nx-2,Math.max(x,x1)+margin),highZ=Math.min(nz-2,Math.max(z,z1)+margin);
   const W=highX-X+1,H=highZ-Z+1,s=new Float32Array(W*H),prev=new Int8Array(W*H);
   let Q=[0],F=[0],path=[],dirs=[1,nx,-1,-nx,nx+1,nx-1,-nx-1,1-nx],indices=[1,W,-1,-W,W+1,W-1,-W-1,1-W];
   function push(id,f){
     let i=Q.length,k=i>>1;
     while(k>0&&F[k]>f){Q[i]=Q[k];F[i]=F[k];i=k;k>>=1}
     Q[i]=id;F[i]=f
   }
   function pop(){
     const o=Q[1],last=Q.pop(),f=F.pop(),n=Q.length;
     if(n===1)return o;
     let i=1;
     while(i*2<n){
      let t=i*2;if(t+1<n&&F[t+1]<F[t])t++;
      if(f<=F[t])break;
      Q[i]=Q[t];F[i]=F[t];i=t
     }
     Q[i]=last;F[i]=f;return o
   }
   push(a,0);
   while(Q.length>1){
    let o=pop(),u=o%nx,v=(o/nx)|0,m=(v-Z)*W+u-X;
    if(o===b){
     for(let i=0;i<W*H;i++){
      path.push(o);if(o===a)return path.reverse();
      let k=prev[m]-1;if(k<0||k>7)return null;o-=dirs[k];m-=indices[k]
     }
     return null
    }
    if(s[m]<0)continue;
    let base=s[m];s[m]=-1;
    for(let k=0;k<8;k++){
     const p=o+dirs[k],n=m+indices[k],xx=p%nx,zz=(p/nx)|0;
     if(!field[p]||xx<X||zz<Z||xx>highX||zz>highZ||s[n]<0)continue;
     if(k>=4&&(!field[o+dirs[k-4]]||!field[o+dirs[(k-3)%4]]))continue;
     const rise=Math.abs(heights[o]-heights[p]);if(rise>(k>=4?76:55))continue;
     let cost=base+(field[p]+field[o])*(k>=4?.70710678:.5)+rise*.049;
     if(s[n]&&s[n]<=cost+.001)continue;
     s[n]=cost;prev[n]=k+1;
     let dx=Math.abs(x1-xx),dz=Math.abs(z1-zz);
     push(p,cost+11.75*(Math.max(dx,dz)+.41421356*Math.min(dx,dz)))
    }
   }
   return null
 }
 function clearLine(p,q){
  let a=find(p,1),b=find(q,1);
  return a>=0&&b>=0&&line(a,b)
 }
 return {solve,find,point,field,heights,step,x0,z0,nx,nz,clearLine,connected}
}
