// Red waterside spur visible from Gate 1. OSM 978035225 provides both
// landings. The centreline, level bottom and tapered approaches are estimates
// from the SUSTech river photo and the 2022 panoramas 209 and 210.
import {T,D,clamp,lerp,rng,smooth,signal as U} from '../src/base.js';
import {Soup,Batch} from '../src/geom.js';

const line=[[-53.5,434.97],[-50.48,439.32],[-47.65,442.4],[-44.53,443.48],[-40,443.44],[-34,442.817],
 [-27,440.62],[-21,437.63],[-12.03,433.6],[-3.55,427.7],[2.665,421.9],[10.5,414.11],[14.61,407.51],
 [15.62,403.11],[15.53,397.26],[15.13,392.5],[15.11,388.29]];

export function walkPlan(H,level){
 const c=new T.CatmullRomCurve3(line.map(([x,z])=>new T.Vector3(x,0,z)));
 c.arcLengthDivisions=530;
 const L=c.getLength(),N=Math.ceil(L/.565),step=L/N;
 const points=[];
 const low=level+.828;
 for(let i=0;i<=N;i++){
   const u=i/N,d=u*L,p=c.getPointAt(u),t=c.getTangentAt(u);
   let a=H(...line[0]),b=H(...line.at(-1)),crest=lerp(a,b,u)+.024;
   let grade=smooth(17.34,45.87,d)*(1-smooth(59.67,88.47,d));
   let y=lerp(crest,low,grade);
   if(d<15.2||d>90.35)y=H(p.x,p.z)+.029;
   points.push({x:p.x,z:p.z,y,d,dx:t.x,dz:t.z,nx:-t.z,nz:t.x})
 }
 // A small spatial grid means the rest of the 1.6 km channel does not pay
 // for the path projection. v>0 faces the water.
 const cells=new Map(),key=(i,j)=>i*4096+j;
 for(let i=0;i<points.length-1;i++){
   const a=points[i],b=points[i+1];
   const x=b.x-a.x,z=b.z-a.z;
   let entry={x,z,a,b,l:1/(x*x+z*z)};
   for(let ix=Math.floor((a.x-8)/5);ix<=Math.floor((a.x+8)/5);ix++)
     for(let iz=Math.floor((a.z-8)/5);iz<=Math.floor((a.z+8)/5);iz++){
       let k=key(ix,iz),arr=cells.get(k);if(!arr)cells.set(k,arr=[]);
       arr.push(entry)
     }
 }
 function nearest(x,z){
   if(x<-62||x>24||z<377||z>452)return;
   const list=cells.get(key(Math.floor(x/5),Math.floor(z/5)));
   if(!list)return;
   let best=49,e=null;
   for(let j=0;j<list.length;j++){
     const {a,b,x:dx,z:dz,l}=list[j];
     let u=x-a.x,w=z-a.z,t=clamp((u*dx+w*dz)*l,0,1);
     let D=(u-t*dx)**2+(w-t*dz)**2;
     if(D<best){
       best=D;e={v:(dx*w-dz*u)*Math.sqrt(l),s:lerp(a.d,b.d,t),y:lerp(a.y,b.y,t),d:Math.sqrt(D)}
     }
   }
   return e
 }
 function grade(x,z,height,crest,d,opposite){
   const m=nearest(x,z);
   if(!m||m.s<8.6||m.s>L-7)return height;
   let {v,y,s}=m;
   let track=y-.065;
   // Seat the paving on the same triangulated slope used by the swimmer,
   // with a flat shoulder on either side and no intersecting grass.
   if(v< -1.21){
     const a=Math.max(.01,-v-1.21),k=d/(d+a);
     let h=lerp(crest,track,k);
     return lerp(h,height,smooth(4.6,6.9,-v))
   }
   if(v<1.21)return track;
   const head=track-level;
   const slope=Math.max(1.41,head*1.412+.22);
   const u=(v-1.21)/slope;
   const h=u<1?track-head*(u-.029*Math.sin(6.28318*u)):level-Math.min(2.018,(u-1)*slope*.955);
   const weight=smooth(9.7,15.7,s)*(1-smooth(90,96,s))*(1.-smooth(5.51,6.91,v));
   return lerp(height,Math.max(h,height),weight*smooth(2.8,4.3,opposite))
 }
 function at(d,v=0,h=0){
   const i=Math.min(N-1,Math.max(0,Math.floor(d/step)));
   const a=points[i],b=points[i+1],u=clamp((d-a.d)/step,0,1);
   return [lerp(a.x+a.nx*v,b.x+b.nx*v,u),lerp(a.y,b.y,u)+h,lerp(a.z+a.nz*v,b.z+b.nz*v,u)]
 }
 function sample(add){
   for(let i=15;i<=N-11;i++){
     const p=points[i];
     for(let q of [-2.34,-1.59,-1.262,-.89,.36,1.15,1.53,1.95,2.68,3.37]){
       let x=p.x+q*p.nx,z=p.z+q*p.nz;
       add(x,z,false)
     }
   }
 }
 return {points,grade,nearest,at,sample,L}
}

function rubber(){
 const m=new T.MeshStandardMaterial({name:'大沙河 · 红色透水路面',roughness:.91,map:D.tex.asphalt,
   normalMap:D.tex.asphaltN,normalScale:new T.Vector2(.225,.225),vertexColors:true});
 m.onBeforeCompile=s=>{
   s.uniforms.parkWet=U.wet;s.uniforms.parkNight=U.night;
   s.fragmentShader='uniform float parkWet,parkNight;\n'+s.fragmentShader.replace('#include <map_fragment>',`
     vec3 a=texture2D(map,vMapUv).rgb;
     float grain=a.r*3.41+texture2D(map,vMapUv*2.43).r*1.76;
     float marbling=texture2D(map,vMapUv*.16).r;
     float dist=abs(vMapUv.x);
     float contact=smoothstep(.725,1.086,dist);
     float washed=.303+.82*grain+.36*marbling;
     diffuseColor.rgb*=washed*(1.-contact*(.25+.77*marbling))*(1.-.42*parkWet);
   `).replace('#include <emissivemap_fragment>',`
     #include <emissivemap_fragment>
     float s=vMapUv.y/.76;
     float nearest=13.62+clamp(floor((s-13.62)/8.728+.5),0.,8.)*8.728;
     vec2 deltaLamp=vec2(vMapUv.x+1.474,(nearest-s)*.74);
     float conic=dot(deltaLamp,deltaLamp);
     totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.774,.462)*parkNight*.648*exp(-1.388*conic);
   `)
 };
 return m
}
function granite(){
 const m=new T.MeshStandardMaterial({name:'大沙河 · 水边汀石',vertexColors:true,roughness:.82,map:D.tex.concrete,
   normalMap:D.tex.concreteN,normalScale:new T.Vector2(.71,.71)});
 m.color.setRGB(3.15,3.46,4.06);return m
}
function top(soup,at,s,t,l,r,h,H,c,rep=1,bias=0){
 // Along × outward points down. Cross first to make the upper side front-facing.
 soup.quad(at(s,l,h),at(s,r,H),at(t,r,H),at(t,l,h),c,(r-l)/rep,(t-s)/rep,l/rep+bias,s/rep)
}
export function makeWalk(plan,level){
 const {at,L,points}=plan;
 const place=new T.Group();place.name='大沙河 · 亲水红道';
 const deck=new Soup(),edges=new Soup(),mortar=new Soup(),skirt=new Soup(),batch=new Batch('河滩 · 步道细部');
 const rand=rng(3160541);
 function face(g,d,e,w,h,k,c){
   const A=at(d,w,h),B=at(e,w,h),C=at(e,w,k),D=at(d,w,k);
   if(w>0)g.quad(B,A,D,C,c,e-d,h-k,-e,h);else g.quad(A,B,C,D,c,e-d,h-k,d,h)
 }
 for(let i=0;i+1<points.length;i++){
   let a=points[i],b=points[i+1],s=a.d,t=b.d,step=t-s;
   deck.quad(at(s,-1.025,.007),at(s,1.025,.007),at(t,1.025,.007),at(t,-1.025,.007),
      0xaa5754,2.05,(t-s)*.76,-1.025,s*.76);
   for(let w of [-1,1]){
     const inner=w<0?-1.132:1.016,outer=w<0?-1.016:1.132;
     let tone= i%4===2?0xb8acad:0xcabeba;
     top(edges,at,s,t-.004,inner,outer,.012,.012,tone,.674);
     face(edges,s,t,w*1.131,.012,-.284,0xcfc0b2);
     top(edges,at,s,t,inner,outer,-.013,-.013,0x78695e,.8);
   }
   if(s>14.9&&t<90){
     // The revetment follows the ramp, including a narrow inset drain.
     const h1=-.057,h2=-.111;
     top(edges,at,s,t,1.132,1.198,h1,h1,0x96877d,.73);
     top(edges,at,s,t,1.198,1.303,h2,h2,0x564f47,.61);
     top(edges,at,s,t,1.304,1.367,h1,h1,0x9f928a,.73);
     face(edges,s,t,1.198,h1,h2,0xa19585);face(edges,s,t,1.367,h1,-.218,0xaf9c87);
     let pa=at(s,1.368,-.074),pb=at(t,1.368,-.074);
     const da=.33+.67*smooth(15.1,26,s)*(1-smooth(78,89.4,s));
     const db=.33+.67*smooth(15.1,26,t)*(1-smooth(78,89.4,t));
     let ua=at(s,1.368+.87*da,-.074-.42*da),ub=at(t,1.368+.87*db,-.074-.42*db);
     let va=at(s,1.368+1.271*da,-.074-.824*da),vb=at(t,1.368+1.271*db,-.074-.824*db);
     mortar.quad(pa,ua,ub,pb,0xb7ad9c,.91,(t-s)*.72,.12,.72*s);
     mortar.quad(ua,va,vb,ub,0x8b836f,.58,(t-s)*.72,1.03,.72*s);
     const lower=p=>[p[0],p[1]-.33,p[2]];
     skirt.quad(vb,va,lower(va),lower(vb),0x746e60,(t-s)*.72,.33,-t*.72,0);
     if(s-step<=14.9){
       skirt.quad(ua,pa,lower(pa),lower(ua),0x908470);
       skirt.quad(va,ua,lower(ua),lower(va),0x726856)
     }
     if(t+step>=90){
       skirt.quad(ub,vb,lower(vb),lower(ub),0x726856);
       skirt.quad(pb,ub,lower(ub),lower(pb),0x908470)
     }
     for(let j=0;j<3;j++){
       const rad=.078+rand()*.093,k=.17+.285*j+(rand()-.5)*.154;
       let start=s+(t-s)*(.167+.66*rand());
       let q=at(start,1.369+k*da,-.103-.467*k*da);
       batch.oval('tint',...q,rad,.088+.033*rand(),.118+rand()*.093,[0,.6+rand()*2.16,rand()*.43],j===1?0xbbac94:rand()>.4?0xb0a28f:0x8a8177,6,false)
     }
   }
 }
 const track=deck.toMesh(rubber(),false,true),side=edges.toMesh(granite(),false,true);
 track.name='亲水红道 · 路面';side.name='亲水红道 · 花岗岩缘石';
 const bind=new T.MeshStandardMaterial({map:D.tex.pebble,roughness:.95,vertexColors:true});
 bind.color.setRGB(2.31,2.61,3.14);
 let rubble=mortar.toMesh(bind,false,true),base=skirt.toMesh(bind,false,true);
 rubble.name='亲水红道 · 卵石护脚';
 place.add(track,side,rubble,base,batch.flush());
 const colliders=[{mesh:track,group:'redTrail'},{mesh:rubble,group:'stoneApron'}];
 const spawns=[{name:'大沙河 · 亲水红道',pos:at(37.15,0,1.662),target:at(60.41,.32,1.047),kind:'风景',
   aliases:['滨河绿道','红道','河滩','亲水步道'],desc:'从一号桥沿岸边来到亲水步道。浅石、观赏草和长坡随河道向东北弯去。'}];
 function update(dt,t,camera){
   const p=camera.position;
   place.visible=p.x>-252&&p.x<220&&p.z>182&&p.z<654;
   batch.group.visible=(p.x+17)**2+(p.z-424)**2<122**2
 }
 return {place,colliders,spawns,update,dispose(){
   base.geometry.dispose();
   for(let m of [track,side,rubble]){m.geometry.dispose();m.material.dispose()}
   batch.group.traverse(o=>{if(o.isInstancedMesh)o.dispose()})
 }}
}
