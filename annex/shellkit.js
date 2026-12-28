import {PI} from '../science/kit.js';
import {ink,ivory,white,teal,amber,hazard,railGrey,stairHole} from './frame.js';
export function edges(k,ring,fn){
 for(let i=0;i<ring.length;i++){
   const p=ring[i],q=ring[(i+1)%ring.length];
   const f=k.axis(...p,...q);
   if(f.L>.009)fn(f,i,p,q)
 }
}
export function slab(k,ring,holes,y,m='topping',col=0xdad5ca,d=.24,under='raw',ceiling=0xbcb8af,edge='raw'){
 const {T,face}=k,vec=v=>new T.Vector2(...v);
 const triangles=T.ShapeUtils.triangulateShape(ring.map(vec),holes.map(h=>h.map(vec)));
 const base=ring.concat(...holes),top=base.map(([u,v])=>[u,y,v]),bot=base.map(([u,v])=>[u,y-d,v]);
 const indices=[];
 for(let [i,j,l] of triangles){
   let a=top[i],b=top[j],c=top[l];
   if((b[0]-a[0])*(c[2]-a[2])>(c[0]-a[0])*(b[2]-a[2]))[j,l]=[l,j];
   indices.push(i,j,l);
   for(let q=0;q<2;q++){
     const v=q?[bot[i],bot[l],bot[j],bot[j]]:[top[i],top[j],top[l],top[l]];
     const unit=q?3.405:3.61;
     face(q?under:m,...v,q?ceiling:col,v.flatMap(([x,,z])=>[x/unit,-z/unit]))
   }
 }
 for(let path of [ring,...holes])edges(k,path,f=>f.side(edge,0,f.L,y-d,y,0,col,k.uv(f.L/2.3,d/2.3)));
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(top.flat(),3));g.setIndex(indices);
 const mesh=new T.Mesh(g);mesh.visible=false;k.group.add(mesh);k.out.colliders.push({mesh});
}
export function rail(k,x,z,X,Z,y,{h=1.126,steel=0x878b8a,guard=false,warn=false,th=.046,end=1}={}){
 const f=k.axis(x,z,X,Z),n=Math.max(1,Math.ceil(f.L/1.21));
 f.box('trim',f.L*.5,y+h,0,f.L+.032,.054,.061,warn?amber:steel);
 f.box('trim',f.L*.5,y+h*.566,0,f.L,.04,.043,warn?hazard:steel);
 if(warn)f.box('trim',f.L*.5,y+.072,0,f.L,.143,.053,0xcb6148);
 for(let i=0;i<n+end;i++){
   const u=f.L*i/n;
   f.box('trim',u,y+h*.5,0,th,h,.049,warn?hazard:steel);
   if(i<n&&guard)f.side('window',u+.024,u+f.L/n-.024,y+.095,y+h-.03,0,0x9cbabc)
 }
 f.solid(f.L/2,y+h*.5,0,f.L,h+.024,.089);
}
export function stair(k,t,lo,hi,{metal=false,upper=true,publicLanding=false}={}){
 const {x,z,width:w,run:r,landing:d,dir:s}=t;
 const rise=(hi-lo)*.5,m=lo+rise,e=z+s*r,b=e+s*d,n=Math.ceil(rise/.17);
 const wall=metal?'trim':'raw',face=metal?'tread':'topping',c=metal?0x839191:0xd6d0c4;
 const tint=metal?teal:0x8a9291,balustrade=metal?0x38788e:0xc0c3bc;
 k.block(wall,x,Math.min(e,b),x+2*w,Math.max(e,b),m-.183,m,c,true);
 rail(k,x,b-.033*s,x+2*w,b-.033*s,m,{steel:tint});
 for(let xx of [x+.018,x+2*w-.018])rail(k,xx,e,xx,b,m,{steel:tint});
 for(let j=0;j<2;j++){
   const l=x+w*j,R=l+w,xx=l+w/2,h=j?m:lo,z0=j?e:z,z1=j?z:e,q=j?-s:s;
   k.ramp(xx,z0-.034*q,xx,z1+.04*q,w+.007,h+.052,h+rise+.051);
   for(let i=0;i<n;i++){
     const zz=z0+(z1-z0)*(i+.5)/n,y=h+rise*(i+1)/n;
     k.box(face,xx,y-.038,zz,w,.076,r/n+.003,c);
     k.box(wall,xx,y-.088,zz+q*(r/n*.5-.032),w,.185,.064,metal?0x546871:0xb8b4a9);
     k.box('trim',xx,y+.004,zz+q*(.031-r/n*.5),w-.12,.008,.036,i===0||i===n-1?amber:0x697374)
   }
   const side=q>0?R:l,toward=q>0?l:R;
   k.face(wall,[toward,h-.103,z0],[side,h-.103,z0],[side,h+rise-.103,z1],[toward,h+rise-.103,z1],c,k.uv(w/2.75,r/2.75));
   for(let u of [l+.034,R-.034]){
     k.beam('trim',[u,h-.03,z0],[u,h+rise-.03,z1],.091,tint,1,6);
     k.beam('rail',[u,h+1.017,z0],[u,h+rise+1.017,z1],.033,balustrade);
     k.beam('trim',[u,h+.551,z0],[u,h+rise+.551,z1],.016,tint);
     for(let i=0;i<=n;i+=2)k.box('trim',u,h+rise*i/n+.524,z0+(z1-z0)*i/n,.032,1.032,.034,tint);
     k.collision(u,h+rise*.5+.51,(z0+z1)/2,.078,rise+1.086,r-.017)
   }
 }
 if(upper){
   const [a,p,b,q]=stairHole(t);
   for(let x0 of [a-.049,b+.049])rail(k,x0,p,x0,q,hi,{steel:tint});
   const far=s>0?q:p;
   rail(k,a,far+s*.049,b,far+s*.049,hi,{steel:tint});
   if(!publicLanding)rail(k,a,z-s*.038,x+w-.02,z-s*.038,hi,{steel:tint});
 }
}
export function stripLight(k,x,y,z,length=1.285,a=0){
 k.box('trim',x,y,z,length+.066,.067,.131,0x565f60,a);
 k.box('glow',x,y-.04,z,length,.023,.102,0xfff5e5,a)
}
export function solidPanel(f,x,z,h,w,y,c=white,m='inside'){
 f.box(m,x,y+h/2,z,w,h,.13,c,true);f.box('trim',x,y+.061,z,w+.016,.125,.151,0x717975);
}
export function localLights(k){
 k.out.lights=[];
 k.pole=(u,y,v,intensity=14,radius=8,c=0xffe6ca,aim=[u,y-5,v],cone=.241,inner=.783,live=false)=>{
   const [x,h,z]=k.world(u,y,v);
   k.out.lights.push({x,y:h,z,intensity,radius,c,aim:k.world(...aim),cone,inner,live})
 }
}
