// From view 210 and the university's Gate 1 photograph. Trees on the inside
// bend are staked. The lower shelf carries rushes, shrubs and open gravel gaps.
import {D,T,TAU,rng,smooth,lerp,signal as U} from '../src/base.js';
import {Batch} from '../src/geom.js';

const {cos,sin,hypot}=Math;
const southBend=[[-70.768,477.166],[2.961,438.415],[31.961,408.922],[63.119,349.915]];
const scienceFront=[[-94.453,468.063],[-17.63,430.563],[8.44,410.44],[28.486,384.524]];
const posts=[
  // Segment, fraction along the mapped crest, inset, width and trunk height.
  [0,.278,1.03,1.06,6.49],[0,.401,.96,.91,8.13],[0,.514,1.48,1.07,7.91],[0,.681,1.18,1.08,6.68],
  [0,.828,1.42,1.13,6.11],[0,.967,1.21,1.13,7.34],[1,.234,1.34,.86,6.72],[1,.62,1.18,.97,6.23],
  [2,.273,.94,1.09,6.18],[2,.55,.91,1.08,6.53],[2,.854,1.15,1.12,7.21]
];
function inset(track,j,k,d){
 let a=track[j],b=track[j+1],dx=b[0]-a[0],dz=b[1]-a[1],m=d/hypot(dx,dz);
 return [a[0]+dx*k+dz*m,a[1]+dz*k-dx*m]
}
function bushes(g,y,walk,list){
 const occupied=new Set(),r=rng(2027104);
 const grass=[];
 // Barycentric samples on the rendered surface. A displaced shoreline never
 // leaves a plant hanging at the previously predicted elevation.
 let p=g.p,I=g.ind;
 for(let i=0;i<I.length;i+=3){
   let a=3*I[i],b=3*I[i+1],c=3*I[i+2];
   let x=p[a],z=p[a+2];
   let gate=x>-55&&x<63&&z>306&&z<477;
   let across=x>108&&x<380&&z>-14&&z<285;
   let west=x>-362&&x<-213&&z>317&&z<514;
   let terrace=x>458&&x<889;
   if(!gate&&!across&&!west&&!terrace)continue;
   let h=p[a+1]-y;
   if(h<-.73||h>2.84)continue;
   let dx=p[b]-x,dz=p[b+2]-z,ex=p[c]-x,ez=p[c+2]-z;
   let area=.5*Math.abs(dx*ez-dz*ex);
   if(area>4.86)continue;
   let damp=.5+.221*sin(.147*x+.256*z)+.174*sin(.282*x-.349*z)+.098*cos(.804*z+.486*x);
   let density=gate?3.75:across?2.53:west?1.76:1.17;
   let n=Math.floor((.39+damp)*density*area+r());
   if(g.gap(x,z)<.92)continue;
   for(let j=0;j<n;j++){
     let u=Math.sqrt(r()),v=r()*u,b1=1-u;
     const X=x+v*dx+b1*ex,Z=z+v*dz+b1*ez,Y=p[a+1]+v*(p[b+1]-p[a+1])+b1*(p[c+1]-p[a+1]);
     let h=Y-y,m=gate&&walk.nearest(X,Z);
     if(h<-.119||h>2.46||m&&(m.d<1.94||m.v>0&&m.v<2.761))continue;
     let pattern=.37*sin(.56*X+.109*Z)+.29*cos(.64*Z-.18*X)+.32*sin(.227*X+.37*Z);
     let breadth=.175+.427*damp+.312*(1+pattern);
     let low=h<breadth,reed=(damp>.422&&pattern<.58);
     if(!low&&h>1.45+.55*pattern||damp<.277&&!gate)continue;
     if(!gate&&x>381&&damp<.682)continue;
     if(low&&pattern>.276&&damp>.34&&h>-.062&&h<1.27){
       let k=Math.floor(X*.842)*10000+Math.floor(Z*.842);
       if(!occupied.has(k)&&r()<(gate?.39:.193)&&g.gap(X,Z)>1.83){
         list.push([X,Z,5,.532+.371*r()+.148*pattern,1.37+.63*r(),Y-.028,false]);
         occupied.add(k)
       }
     }
     if(!low&&!(reed&&damp>.57))continue;
     // Keep the primary grass island's line of sight unobstructed.
     if(across&&X>157&&X<213&&Z>183&&Z<231&&h>1.48)continue;
     grass.push([X,Y,Z,reed&&r()<.626?3:4])
   }
 }
 g.seeds.push(...grass);
 return grass.length
}
function lowLight(){
 const m=new T.MeshStandardMaterial({name:'亲水红道 · 低位灯带',color:0xe8e1d3,emissive:0xffd082,roughness:.6});
 return m
}
export function bankPlanting(g,walk,level){
 const shade=new Batch('沿河 · 幼木支撑和矮柱灯');
 const list=[],r=rng(1629);
 let mature=0;
 function tree(x,z,h,width,staked=true){
   let gap=g.gap(x,z),q=walk.nearest(x,z);
   if(gap<2.86||(q&&q.d<2.12))return;
   if(D.g.trees.some(t=>Math.abs(t[0]-x)<3.13&&hypot(x-t[0],z-t[1])<3.13))return;
   let y=g.profile(x,z).y-.066;
   if(y<level+1.416)return;
   let at=list.length%4;
   list.push([x,z,at,h,width,y,true]);mature++;
   if(!staked)return;
   const R=.021*h,height=1.647+.293*r();
   for(let j=0;j<3;j++){
     const a=.52+j*TAU/3,px=x+.81*cos(a),pz=z+.81*sin(a);
     const y0=g.profile(px,pz).y;
     let A=[px,Math.min(y0-.129,y+.54),pz],B=[x+cos(a)*R*.86,y+height,z+sin(a)*R*.86];
     shade.rod('white',A,B,.037,0x897865,7,.665,true);
     const m=[lerp(px,B[0],.51),lerp(A[1],B[1],.51),lerp(pz,B[2],.51)];
     let join=[lerp(px,B[0],.89),lerp(A[1],B[1],.89),lerp(pz,B[2],.89)];
     shade.rod('white',m,join,.0326,0x8f8975,7,.87,false)
   }
   for(let j=0;j<3;j++)shade.disk('tint',x,y+height-.082+j*.049,z,R*1.11,.043,0,j===1?0x867252:0x455c44,12,false);
 }
 for(let [j,k,d,w,h] of posts)tree(...inset(southBend,j,k,d),h,w);
 for(let [j,k,d,h,w] of [[0,.096,-.985,9.15,1.45],[0,.189,-1.34,8.64,1.34],[0,.444,-1.053,8.74,.99],[0,.827,-1.037,6.95,1.24],[0,.978,-.928,7.11,1.08],[1,.23,-.913,7.6,.98],[1,.733,-1.016,7.38,.97]])
   tree(...inset(scienceFront,j,k,d),h,w,false);
 const dense=bushes(g,level,walk,list);
 const light=lowLight();
 // Bollards stand outside the 2.04 m clear strip. The top is lit by the
 // same weather/daylight uniform as the water, with no additional spot lights.
 const fixtures=[];
 for(let s=13.62;s<walk.L-13;s+=8.728){
   let [x,y,z]=walk.at(s,-1.474,0);
   let base=D.surface(x,z,2)?g.profile(x,z).y:D.surface(x,z);
   let a=walk.at(s+.4,-1.47),yaw=Math.atan2(z-a[2],a[0]-x);
   shade.box('darkMetal',x,base+.212,z,.089,.505,.121,yaw,0x8e8c82);
   shade.box(light,x,base+.478,z,.08,.047,.105,yaw);
   shade.box('darkMetal',x,base+.508,z,.093,.052,.135,yaw,0xc7c9be);
   shade.box('slate',x,base+.017,z,.197,.078,.219,yaw,0xb0ada2,false,false);
   fixtures.push([x,base,z])
 }
 const group=shade.flush();
 return {group,list,dense,mature,fixtures,update(dt,t,camera,night){
   const p=camera.position;group.visible=(p.x+16)**2+(p.z-414)**2<155**2;
   if(group.visible)light.emissiveIntensity=.022+night*2.67
 },dispose(){group.traverse(o=>{if(o.isInstancedMesh)o.dispose()});light.dispose()}}
}
