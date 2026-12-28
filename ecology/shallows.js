import {T,D,TAU,clamp,rng,signal as U} from '../src/base.js';
import {foxtail,foxtailMat} from './flora/plumes.js';
const {cos,sin,pow}=Math;
function tussock(near){
 const random=rng(3801);
 const p=[],c=[],normal=[],ind=[];
 const palette=[0x74883e,0x59782c,0x65832f,0x667426,0xa59e54,0x638540,0x425e23,0x8c9f47];
 function ribbon(origin,a,h,spread,w,fold,n,color){
   const dx=cos(a),dz=sin(a),off=p.length/3;
   const r=random()*.54;
   for(let i=0;i<=n;i++){
     let t=i/n,l=spread*(.21*t+.79*t*t),skew=.035*sin(a*3)*t*t;
     let x=origin[0]+dx*l+skew,y=origin[1]+h*t-fold*pow(t,2.35),z=origin[2]+dz*l+.027*t*t;
     let b=w*(.81+.6*t)*Math.pow(1-t,.54);
     let px=cos(a+r*t+.08*sin(a*4)),pz=sin(a+r*t+.08*sin(a*4));
     let k=.35+1.18*Math.sqrt(t);
     for(let side of [-1,1]){
       p.push(x-pz*b*side,y+side*t*b*.31,z+px*b*side);
       normal.push(.39*dx+.21*side*pz,.82,.39*dz-.21*side*px);
       c.push(color.r*k,color.g*k,color.b*k)
     }
     let j=off+i*2;
     if(i)ind.push(j-2,j-1,j,j,j-1,j+1)
   }
 }
 let count=near?27:8;
 for(let j=0;j<count;j++){
   let a=j*2.39996+random()*.48,rad=.163*Math.sqrt(random()),x=cos(a)*rad,z=sin(a)*rad;
   let h=.57*(.57+random()*.65),spread=.174+.36*random(),bend=clamp((rad-.043)*4.66,0,.58);
   let w=(near?.015:.039)*(.59+random()*.76),color=new T.Color(palette[~~(random()*palette.length)]);
   ribbon([x,-.062,z],a,h,spread*(.45+bend),w,bend*h,near?4:2,color)
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));
 g.setAttribute('normal',new T.Float32BufferAttribute(normal,3));
 g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ind);
 return g
}
function grassMaterial(){
 let m=new T.MeshLambertMaterial({name:'河岸 · 野茅丛',vertexColors:true,side:T.DoubleSide});
 m.onBeforeCompile=s=>{
   s.uniforms.breeze=U.wind;s.uniforms.tempo=U.time;
   s.vertexShader='uniform float breeze,tempo;\n'+s.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     vec3 root=instanceMatrix[3].xyz;
     float free=smoothstep(.08,1.1,position.y);
     float phase=root.x*.72-root.z*.45;
     transformed.x+=free*(.056*sin(phase+tempo*1.392)+.017*sin(tempo*3.021-root.z))*breeze;
     transformed.z+=free*(.065*cos(phase-tempo*1.158)+.014*sin(tempo*4.3+root.x))*breeze;
   `);
   s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',`
     #include <normal_fragment_begin>
     if(!gl_FrontFacing)normal=-normal;
   `);
 };
 return m;
}
function stone(near){
 let g=new T.IcosahedronGeometry(1,near?1:0),p=g.attributes.position;
 for(let i=0;i<p.count;i++){
   let x=p.getX(i),y=p.getY(i),z=p.getZ(i),l=1+.091*Math.cos(6.3*x+3.3*y-1.7*z)+.059*Math.sin(5.16*z+1.5*x);
   p.setXYZ(i,(x+.126*y)*l,Math.min(.842,y*l),z*l);
 }
 g.computeVertexNormals();return g
}
function scatter(soil,level){
 const random=rng(12886),rocks=[],reeds=[],herbs=[];
 const put=(dest,x,y,z,scale,squeeze,color,stone=false)=>{
   const o=new T.Object3D();
   o.position.set(x,y,z);o.rotation.y=random()*TAU;
   if(stone){o.scale.set(scale,scale*(.45+.374*random()),scale*(.63+.33*random()));o.rotation.x=.6*random()-.3}
   else o.scale.set(scale,scale*squeeze,scale);
   o.updateMatrix();dest.push({x,y,z,m:o.matrix,c:new T.Color(color)})
 };
 for(let [x,y,z,kind] of soil.seeds){
   const patch=.5+.18*sin(x*.29+z*.225)+.181*cos(x*.45-z*.640)+.142*cos(.885*x+z*.22);
   if(kind===2){
     put(random()<.17?reeds:herbs,x,y-.024,z,.38+.59*random(),.82,0xb8dda4);continue
   }
   if(kind===3||kind===4){
     let size=kind===3?.53+random()*.514:.526+random()*.69;
     let tint=patch>.585?0xd5e4b3:patch<.364?0xbac38a:0xd3d29d;
     put(kind===3?reeds:herbs,x,y-.02,z,size,.72+random()*.369,tint);
     continue
   }
   if(kind===0){
     let c=random();
     if(c<.47){
       let size=.031+random()**2*.215;
       put(rocks,x,y-.156*size,z,size,1,random()>.62?0xfffafa:0xe4e1d2,true)
     }
     if(patch<.36||random()<.19)continue;
     let type=patch>.647&&y>level-.12;
     let scale=type?.495+random()*.481:.4+.47*random();
     put(type?reeds:herbs,x,y-.024,z,scale,.79+random()*.36,patch>.73?0xd0dea7:0xd2cab7);
   }else if(y<level+1.9&&patch>.56&&random()>.25){
     put(herbs,x,y-.031,z,.296+.45*random(),.614+.29*random(),0xcddd9e)
   }
 }
 return [herbs,reeds,rocks]
}
function setGroup(group,plants,kind,material){
 let close=kind===2?21:28,far=kind===1?114:78;
 let layers=[0,1].map(i=>{
   let g=kind===2?stone(i===0):kind===1?foxtail(T,i===0):tussock(i===0);
   let o=new T.InstancedMesh(g,material,plants.length);
   o.name=['水线野草','岸边芒穗','滩石'][kind]+(i===0?' · 近':' · 远');
   o.instanceMatrix.setUsage(T.DynamicDrawUsage);
   o.instanceColor=new T.InstancedBufferAttribute(new Float32Array(plants.length*3),3).setUsage(T.DynamicDrawUsage);
   o.receiveShadow=!i;o.frustumCulled=false;o.visible=false;o.count=0;
   group.add(o);return o
 });
 function refresh(p,k){
   let r1=(close*k)**2,r2=(far*k)**2;
   for(let o of layers)o.count=0;
   for(let j=0;j<plants.length;j++){
     let a=plants[j];
     let dx=p.x-a.x,dz=p.z-a.z,dy=p.y-a.y;
     let d=dx*dx+dy*dy+dz*dz;if(d>r2)continue;
     let o=layers[d<=r1?0:1];o.setMatrixAt(o.count,a.m);o.setColorAt(o.count++,a.c)
   }
   for(let o of layers){
     o.visible=o.count>0;
     if(!o.visible)continue;
     for(let attr of [o.instanceMatrix,o.instanceColor]){
       attr.clearUpdateRanges();attr.addUpdateRange(0,o.count*attr.itemSize);attr.needsUpdate=true
     }
   }
 }
 return {refresh,layers}
}
export function decorateRiver(group,soil,level,climate){
 const m=grassMaterial(),plumes=foxtailMat(T),stones=new T.MeshStandardMaterial({name:'滩石 · 湿砾岩',color:0xfffbea,roughness:.77,map:D.tex.pebble,metalness:.012});
 const plants=scatter(soil,level),sets=plants.map((p,i)=>setGroup(group,p,i,i===2?stones:i===1?plumes:m));
 let q=-1,prev=new T.Vector3(1e8,0,0);
 return {
   counts:plants.map(p=>p.length),
   update(dt,t,camera){
     let p=camera.position;
     if(prev.distanceToSquared(p)<3.2&&q===climate.quality)return;
     prev.copy(p);q=climate.quality;
     for(let a of sets)a.refresh(p,q===0?.55:1)
   },
   dispose(){for(let s of sets)for(let o of s.layers){o.geometry.dispose();o.dispose()}stones.dispose();plumes.dispose();m.dispose()}
 }
}

