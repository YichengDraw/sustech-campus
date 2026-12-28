import {T,V,D,col,TAU,PI,lerp,clamp,smooth,landmarkGroup,rng} from '../src/base.js';
import {Batch,Soup,sign} from '../src/geom.js';
import {crownCard,leaves} from '../src/vegetation.js';

// Wuming Ridge, west stair at Lixin Road. Plan aligned with OSM way 580326324.
// The 2025 photo and 2021/22 views (709,1005,1006) show three flights,
// the right return, shrubs, narrow rails and yellow nosings. Geometry above the
// visible bend follows the public centreline and terrain; exact grades are inferred.
const x0=6.908,z0=-371.655,c=.76582251146,u=-.64305200485;
const xy=(s,v)=>[x0+s*c-v*u,z0+s*u+v*c];
const drift=[[0,0],[20,0],[27,-1.06],[32,-2.64],[37,-5.2],[42,-8.8],[48,-14.65],[55,-18.7],[61,-22.3],[67,-26.1],[75,-25.4]];
function lift(s,q){
 if(s<7.8||s>74)return 0;
 let i=1;while(s>drift[i][0])i++;
 const [a,b]=drift[i-1],[d,e]=drift[i],v=q-lerp(b,e,(s-a)/(d-a));
 const r=Math.max(0,v),cross=clamp((13.02-r)/10.92,0,1);
 const grade=clamp((s-7.82)*.286,0,2.581)*(1-smooth(21,74,s));
 const notch=.146*smooth(6.01,8.05,s)*smooth(17.14,15.116,s)*smooth(2.27,1.24,Math.abs(v));
 return Math.max(0,grade-notch)*smooth(-15,-2,v)*lerp(cross,smooth(14,2,r),smooth(18,27,s))
}
export function boardHeight(x,z){
 return lift((x-x0)*c+(z-z0)*u,(z-z0)*c-(x-x0)*u)
}
function grass(S,parent){
 const terrain=new Soup(),active=[],cols=68;
 for(let j=0;j<=108;j++){
   const s=j<=34?7.64+.367*j:20.118+(j-34)*.735;
   const mid=j<=34?0:-Math.min(25.9,(s-20.12)*.602);
   for(let k=0;k<=cols;k++){
     const q=mid+(k-cols/2)*(j<34?.46:.559),[x,z]=xy(s,q),h=lift(s,q);
     const y=S.H(x,z)+h-.022;
     const idx=terrain.p.length/3;
     const cc=col(0x92b07a).multiplyScalar((.967+.052*Math.cos(q*2+s))*(1-.217*smooth(1.98,.47,Math.abs(q))));
     active.push(h>0);terrain.p.push(x,y,z);terrain.n.push(0,1,0);terrain.c.push(cc.r,cc.g,cc.b);terrain.uv.push(x/3.27,-z/3.27);
     if(k&&j){
       const l=idx-cols-1;
       if(active[idx]||active[idx-1]||active[l]||active[l-1])
         terrain.i.push(l-1,l,idx,l-1,idx,idx-1)
     }
   }
 }
 const bank=terrain.toMesh(S.materials.grass,false,true);
 bank.geometry.computeVertexNormals();bank.name='无名岭西侧 · 缓坡';
 parent.add(bank);S.colliders.push({mesh:bank})
}

const run=.332,rise=.157,landing=1.405,floor0=.083,w=1.107,turn=17.619;
const joins=[17,23,32,34];
function align(S){
 const road=D.g.roads.find(o=>o.k==='580326324'),pts=road.pts.slice().reverse(),y=S.H(...xy(6.25,0));
 const main=[],side=[];
 const stair=(list,pos,s,h,n=0,gap=0)=>list.push({p:pos(s),y:y+h,steps:n,gap,s});
 const start=s=>xy(s,0);
 const cap=floor0+17*rise;
 let a=8.105;
 stair(main,start,6.002,.054);
 stair(main,start,a,floor0,6);
 stair(main,start,a+=6*run,floor0+6*rise);
 stair(main,start,a+=landing,floor0+6*rise,6);
 stair(main,start,a+=6*run,floor0+12*rise);
 stair(main,start,a+=landing,floor0+12*rise,5);
 stair(main,start,turn-1.06,cap,0,1);
 stair(main,start,turn+1.06,cap);
 // Right-hand return stops short of the tactile paving on the lakeside path.
 const ret=v=>xy(turn,v);
 stair(side,ret,w,cap);
 stair(side,ret,3.405,cap,-5);
 stair(side,ret,5.065,floor0+12*rise);
 stair(side,ret,6.785,floor0+12*rise,-6);
 stair(side,ret,8.777,floor0+6*rise);
 stair(side,ret,10.827,floor0+6*rise,-6);
 stair(side,ret,12.819,floor0);
 stair(side,ret,14.069,.054);
 const distance=[0];
 for(let k=1;k<pts.length;k++)distance.push(distance[k-1]+Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]));
 const junctions=joins.map(k=>distance[k]);
 for(let k=2;k<pts.length;k++){
   const [x,z]=pts[k-1],[X,Z]=pts[k],len=distance[k]-distance[k-1];
   let stations=k===2?[len]:[];
   if(k!==2){
     // At every intersecting footpath leave a level, open crossing.
     const from=joins.includes(k-1)?1.86:0,to=joins.includes(k)?len-1.86:k===pts.length-1?len-4.69:len;
     if(from)stations.push(from);
     const n=Math.ceil((to-from)/2.67);
     for(let i=1;i<=n;i++)stations.push(lerp(from,to,i/n));
     if(joins.includes(k))stations.push(len);
   }
   const ux=(X-x)/len,uz=(Z-z)/len;
   for(const d of stations){
     let s=distance[k-1]+d,p=[x+ux*d,z+uz*d];
     const q=v=>{let a=p[0]-uz*v,b=p[1]+ux*v;return S.H(a,b)+boardHeight(a,b)};
     const gap=junctions.some(t=>s>=t-1.864&&s<t+1.855)?2:0;
     const cross=junctions.some(t=>Math.abs(s-t)<2.22);
     let base=q(0),delta=.043;
     if(!cross&&s<distance.at(-1)-5)delta=.064;
     const y=Math.max(base,q(-w),q(w))+delta+Math.max(0,(31-s)*.011);
     main.push({p,y,s,gap})
   }
 }
 return {main,side}
}
function route(S,list,width,isMain,wood,random){
 const deck=new Soup(),sides=new Soup(),physical=new Soup(),thick=.088,railWidth=width-.073;
 const g=new T.Group();g.name='无名岭 · '+(isMain?'木栈道':'西口回折木阶');
 S.loose.add(g);
 const rails=new Batch(g.name,g);
 // Close-range hardware is batched in small sections and culled independently.
 let batches=[];
 const near=(at)=>{
   const j=Math.floor(at.s/62);
   if(!batches[j]){
     const [x,z]=at.p,r=new Batch('栈道 · 连接件');
     g.add(landmarkGroup(r.group,x,z,93));batches[j]=r
   }
   return batches[j]
 };
 const axes=list.slice(1).map((b,i)=>{
   const [x,z]=list[i].p,dx=b.p[0]-x,dz=b.p[1]-z,l=Math.hypot(dx,dz);
   return {x,z,l,dx:dx/l,dz:dz/l,a:Math.atan2(-dz,dx)}
 });
 for(let i=0;i<list.length;i++){
   const v=axes[i]||axes.at(-1),q=axes[i-1]||v,n=1+v.dx*q.dx+v.dz*q.dz;
   list[i].m=[-(q.dz+v.dz)/n,(q.dx+v.dx)/n]
 }
 const shade=col(0x8a5240),cut=col(0x69392e);
 for(let j=0;j<axes.length;j++){
   const A=list[j],B=list[j+1],{l,dx,dz,a}=axes[j],nearby=near(A);
   const goal=A.steps||0,v0=A.y,v1=B.y;
   const pos=(t,q,h)=>[lerp(A.p[0],B.p[0],t)+q*lerp(A.m[0],B.m[0],t),h,lerp(A.p[1],B.p[1],t)+q*lerp(A.m[1],B.m[1],t)];
   const ramp=(t,q,h=0)=>pos(t,q,lerp(v0,v1,t)+h);
   physical.quad(ramp(0,-width),ramp(0,width),ramp(1,width),ramp(1,-width));
   // Straight ramp collider, discrete treads, dark reveal and ochre edge tread.
   const count=goal?2*Math.abs(goal):Math.max(2,Math.round(l/.144));
   sides.quad(ramp(0,-width,-thick),ramp(0,width,-thick),ramp(1,width,-thick),ramp(1,-width,-thick),cut);
   for(let k=0;k<count;k++){
     const t=k/count,f=(k+1)/count;
     const h=goal?lerp(v0,v1,(Math.floor(k/2)+(goal>0?1:0))/Math.abs(goal)):lerp(v0,v1,t);
     const H=goal?h:lerp(v0,v1,f);
     const tint=shade.clone().multiplyScalar(.813+.369*random()),off=random()*.932,delta=.0046/l;
     const P=pos(t,-width,h),Q=pos(t,width,h),R=pos(f-delta,width,H),T=pos(f-delta,-width,H);
     deck.quad(P,Q,R,T,tint,1.1,.194,off,k*.133);
     if(goal&&k%2===0){
       const hh=goal>0?h:h-rise;
       if(goal>0)sides.quad(pos(t,-width,h-rise-.016),pos(t,width,h-rise-.016),Q,P,cut,1.42,.195,off,k*.146);
       // On downhill flights the vertical face belongs to the downhill edge.
       if(goal<0)sides.quad(pos(f+1/count,-width,hh-.012),pos(f+1/count,width,hh-.012),pos(f+1/count,width,h),pos(f+1/count,-width,h),cut,1.47,.156,off,.317);
       const tt=goal>0?t:f+1/count;
       const nosing=goal>0?tt+.026/l:tt-.026/l;
       const caution=k===0||k===count-2;
       nearby.box('white',...pos(nosing,0,h+.004),.052,.009,2*width-.152,a,caution?0xe9ae37:0x684e3b,false,false);
       for(const sign of [-1,1])sides.quad(pos(t,sign*width,h),pos(f+1/count,sign*width,h),pos(f+1/count,sign*width,h-.263),pos(t,sign*width,h-.263),cut,.33,.263)
     }
     if(!goal)for(const sign of [-1,1]){const end=t+.038/l;
       const loc=ramp(end,sign*(width-.169),.0028);
       nearby.box('darkMetal',...loc,.011,.003,.011,a,0x736352,false,false)
     }

   }
   // Oak stringers under the planks and one collision surface per railing run.
   for(const sign of [-1,1]){
     const front=sign*railWidth;
     rails.beam(wood,ramp(0,front,-.117),ramp(1,front,-.117),.178,.117,0x5a322e,true);
     if(A.gap===2||sign>0&&A.gap===1)continue;
     const height=goal?.976:.936;
     physical.quad(ramp(0,front,-.038),ramp(1,front,-.038),ramp(1,front,height),ramp(0,front,height));
     const N=Math.max(1,Math.ceil(l/2.08));
     for(let k=0;k<=N;k++){
       const f=k/N;
       // Shared posts are drawn once at a joint.
       if(k===0&&j>0&&!(list[j-1].gap===2||sign>0&&list[j-1].gap===1))continue;
       if(k===0&&!isMain)continue;
       const [x,y,z]=ramp(f,front),h=y-S.H(x,z)-boardHeight(x,z);
       const drop=clamp(h+.053,.186,.95);
       rails.box(wood,x,y+(.997-drop)*.5,z,.116,1.02+drop,.116,a,0x733e32,false,true);
       nearby.box(wood,x,y+1.028,z,.129,.034,.129,a,0x815043,false,false);
       nearby.box('darkMetal',x,y+.046,z,.121,.074,.121,a,0x574d46,false,false);
       if(goal){
         const p=ramp(f,front-sign*.084,.418),q=ramp(f,front-sign*.059,.418),mid=ramp(f,front-sign*.088,.418);
         nearby.rod('steel',p,q,.043,0x939898,9,1,false);
         nearby.rod('lamp',mid,p,.031,0xffdfaf,9,1,false);
         if(sign>0&&k===N)S.addLight(ramp(f,front-sign*.24,.481),3.35,3.61,0xffdeb7)
       }
       for(let off of [.315,.606,.902]){
         nearby.rod('steel',ramp(f,front-sign*.055,off),ramp(f,front-sign*.065,off),.011,0xbdb6a8,6,1,false)
       }
     }
     for(const [h,depth,span] of [[.321,.041,.037],[.62,.052,.041],[.912,.079,.062]]){
       rails.beam(wood,ramp(0,front,h),ramp(1,front,h),depth,span,0x7a4637,h>.7)
     }
   }
 }
 rails.flush();
 for(const b of batches)if(b)b.flush();
 const surf=deck.toMesh(wood,true,true);
 const support=sides.toMesh(wood,false,true);g.add(surf,support);
 S.colliders.push({mesh:new T.Mesh(physical.toGeo(),wood)});
 landmarkGroup(g,isMain?90:23,isMain?-507:-381,isMain?503:289)
}

function apron(S,wood,random){
 const f=new Batch('无名岭 · 排水沟及树架');
 const at=(s,v,h=0)=>{
   let [x,z]=xy(s,v);return [x,S.H(x,z)+boardHeight(x,z)+h,z]
 };
 const a=Math.atan2(-u,c),yaw=a-PI/2;
 // The dark grid in the photograph runs across the hillside behind the road apron.
 for(let side of [-1,1]){
   for(let j=0;j<(side===1?11:14);j++){
     const q=side*(1.587+.969*j),P=at(6.855,q,.03);
     f.box('tint',...P,.818,.054,.962,a,0x383d3c,false,false);
     for(let k=0;k<15;k++)f.box('steel',...at(6.855,q+.063*(k-7),.058),.813,.013,.014,a,0x7e8177,false,false);
     for(let k=-3;k<4;k++)f.box('steel',...at(6.855+k*.123,q,.062),.011,.009,.946,a,0x7b827f,false,false)
   }
 }
 const edge=at(7.793,0);
 for(let k=-1;k<=1;k++){
   const [x,z]=xy(6.867,.681+k*.061);
   f.box('white',x,edge[1]+.079,z,1.712,.011,.031,a,0xc99442,false,false);
 }
 for(let k=0;k<6;k++)for(let j=0;j<3;j++){
   const [x,z]=xy(7.816+j*.065,.529+k*.063);
   f.disk('brass',x,edge[1]+.083,z,.019,.016,0,0xcfa449,7,false)
 }
 const signPos=at(8.518,-1.37,1.116);
 S.addLight(at(8.21,-.78,.842),3.17,3.38,0xffddb4);
 f.box(wood,...signPos,.507,.184,.031,yaw,0x554942);
 f.label(sign('小心台阶','WATCH YOUR STEP',{bg:'#e8e5d2',color:'#353b38',weight:650,ratio:2.77,pixels:288}),
  ...at(8.498,-1.37,1.122),.488,.172,yaw);
 f.rod('steel',at(8.518,-1.37,.014),at(8.518,-1.37,1.133),.017,0x666e64,5);
 S.interact.push({pos:signPos,reach:2.68,label:'查看栈道方向',action:()=> '上台阶后直行通往创意路，右转可下到湖畔步道。'});
 // Staked sapling to the right of the commemorative marker and a low ribbon between posts.
 const plant=at(8.915,5.129);
 S.extraTrees.push([plant[0],plant[2],0,6.984,.795,plant[1]-.064,true]);
 for(let i=0;i<4;i++){
   let angle=i*TAU/4+.742;
   const P=at(8.915+1.849*Math.cos(angle),5.129+1.849*Math.sin(angle),.011);
   const Q=at(8.915+.078*Math.cos(angle),5.129+.078*Math.sin(angle),2.716);
   f.rod('steel',P,Q,.018,0x909389,6,1,true)
 }
 f.disk('tint',plant[0],plant[1]+1.11,plant[2],.149,.113,0,0xad4a37,12,false);
 for(const side of [-1,1]){
   const p=at(6.144,side*1.067,.572);
   for(let k=1;k<=22;k++){
     const t=k/22,b=side>0?at(6.144+2.771*t,1.067+4.062*t,.572-.212*Math.sin(PI*t)):at(6.144+.693*t,-1.067-6.374*t,.572-.13*Math.sin(PI*t));
     f.beam('white',p,b,.029,.005,k%4?0xe0dbcc:0xc34b56,false);p.splice(0,3,...b)
   }
 }
 f.box(wood,...at(6.837,-7.441,.381),.079,.759,.078,a,0x643c2f);
 const bush=new Soup();
 for(const side of [-1,1])for(let i=0;i<44;i++){
   const s=8.493+i*.216,v=side*(1.329+random()*.312);
   if(side===1&&s>15.6)continue;
   let [x,y,z]=at(s,v);
   S.extraTrees.push([x,z,5,.439+random()*.253,.886,y-.053,false]);
   let base=V(x,y,z);
   for(let k=0;k<10;k++){
     let stem=base.clone().add(V(random()*.174,.368+random()*.243,random()*.172));
     let end=stem.clone().add(V(random()*.328-.164,random()*.304,random()*.356-.178));
     crownCard(bush,stem,end,.325,random()*3.12,col(i%3?0x8aa347:0x9abb5c),base)
   }
 }
 for(let k=0;k<28;k++){
   let [x,y,z]=at(16.298,2.1+k*.328);
   S.extraTrees.push([x,z,5,.441+random()*.218,.887,y-.066,false])
 }
 for(const [s,v,h] of [[12.1,-5.2,7.2],[16.6,-4.68,8.74],[23.36,6.24,9.81],[25.51,-5.273,9.18],[20.516,8.89,6.7],[11.55,-9.98,4.67],[17.76,-9.41,6.72]]){
   let [x,y,z]=at(s,v);
   S.extraTrees.push([x,z,Math.floor(random()*3),h,.86+random()*.257,y-.026,true])
 }
 // Heart-shaped climbers around the short rail posts.
 const vine=new Soup();
 for(const dir of [-1,1])for(let i=0;i<25;i++){
   let s=8.973+i*.257,p=V(...at(s,dir*1.217,.45+random()*.46));
   for(let j=0;j<9;j++){
     let f=j/9,t=.034+.059*random(),a=Math.sin(f*19)*.24;
     const q=p.clone().add(V(.026*j-.11,-f*.53,.032*dir+.043*Math.cos(j)));
     const d=V(Math.cos(a)*t,0,-Math.sin(a)*t),r=V(-dir*.042,-.137,dir*.087);
     const color=col(0x8da550).multiplyScalar(.52+random()*.772);
     const left=q.clone().sub(d),right=q.clone().add(d),point=q.clone().add(r);
     left.y-=.026;right.y-=.036;
     const mid=q.clone().lerp(point,.38);mid.y+=.026;
     const l=left.toArray(),b=mid.toArray(),v=point.toArray(),h=q.toArray(),k=right.toArray();
     vine.tri(l,h,b,color);vine.tri(l,b,v,color);
     color.multiplyScalar(.716);vine.tri(k,b,h,color);vine.tri(k,v,b,color)
   }
 }
 f.group.add(vine.toMesh(new T.MeshLambertMaterial({name:'栈道 · 攀援藤',side:T.DoubleSide,vertexColors:true}),false));
 const foliage=new T.Mesh(bush.toGeo(),leaves('ash'));foliage.castShadow=foliage.receiveShadow=true;f.group.add(foliage);
 S.loose.add(landmarkGroup(f.flush(),18,-379,151))
}
// Rasterise the walk surface at its own elevation. The terrain grid under the
// stair flights can be several metres below the deck. Test each candidate against
// the actual standing capsule before replacing a blocked terrain sample.
function deckGrid(main,side,{field,heights,x0,z0,nx,step,block}){
 const world=D.player?.world;
 if(!world)return;
 const probe=V(),cells=new Map(),rails=[];
 for(const line of [main,side]){
   const half=(line===main?w:1.06)-.073;
   for(let j=1;j<line.length;j++){
     const A=line[j-1],B=line[j],[x,z]=A.p,[X,Z]=B.p;
     const dx=X-x,dz=Z-z,len2=dx*dx+dz*dz;
     const from=Math.ceil((Math.min(x,X)-.74-x0)/step),to=Math.floor((Math.max(x,X)+.74-x0)/step);
     const low=Math.ceil((Math.min(z,Z)-.74-z0)/step),high=Math.floor((Math.max(z,Z)+.74-z0)/step);
     for(let v=low;v<=high;v++)for(let u=from;u<=to;u++){
       const a=x0+u*step,b=z0+v*step,t=clamp(((a-x)*dx+(b-z)*dz)/len2,0,1);
       const d=Math.hypot(a-x-t*dx,b-z-t*dz),id=u+v*nx;
       if(d>.736||cells.get(id)?.d<=d)continue;
       cells.set(id,{a,b,d,y:lerp(A.y,B.y,t)})
     }
     for(const sign of [-1,1]){
       if(A.gap===2||A.gap===1&&sign>0)continue;
       const d=sign*half,ax=x+A.m[0]*d,az=z+A.m[1]*d,bx=X+B.m[0]*d,bz=Z+B.m[1]*d;
       rails.push([(ax+bx)/2,(az+bz)/2,Math.min(A.y,B.y)-4,Math.max(A.y,B.y)+1,Math.hypot(bx-ax,bz-az)/2,.012,Math.atan2(az-bz,bx-ax),0,.338])
     }
   }
 }
 for(const [id,{a,b,y,d}] of cells){
   const hit=world.floor(a,y+.21,b,.405);
   if(!hit||hit.normal.y<.65||Math.abs(y-hit.p.y)>.16)continue;
   // The extra 5 cm under the capsule accommodates the 47% stair ramp.
   const h=hit.p.y;
   if(!world.free(probe.set(a,h+world.height*.5+.061,b),world.wide+.038,world.height-.049))continue;
   heights[id]=Math.round(h*100);field[id]=d<.355?6:10
 }
 // Close both rails all the way up to their physical ends. Leave the landing,
 // right return and the four genuine trail junctions open.
 for(const rail of rails)block(...rail)
}

export function boardwalk(S){
 const {main,side}=align(S),random=rng(580326324);
 const wood=new T.MeshStandardMaterial({name:'无名岭 · 防腐木',vertexColors:false,map:D.tex.wood,side:T.DoubleSide,roughness:.823});
 wood.color.setRGB(4.845,9.97,13.81);
 const bank=new T.Group();S.loose.add(landmarkGroup(bank,35,-405,426));grass(S,bank);
 route(S,main,w,true,wood,random);route(S,side,1.06,false,wood,random);
 apron(S,wood,random);
 S.deckHints=grid=>deckGrid(main,side,grid);
 const pt=(s,q,y=0)=>{const [x,z]=xy(s,q);return [x,S.H(x,z)+y,z]};
 S.spawn('无名岭 · 西口木阶',pt(3.781,1.951,1.674),pt(12.42,1.34,2.02),'从立心路走上木阶，转角右侧可下至湖边。','风景');
 S.spawn('无名岭 · 栈道转角',pt(turn,1.41,4.415),pt(turn,7.928,2.204),'沿右侧木阶回到湖畔步道。','风景')
 // Match the pedestrian simulator's [x,z,ground,left,right] format. Preserve
 // both original approaches outside the deck, regardless of travel direction.
 return function alignLanes(rows){
   const a=main[0].p,b=main.at(-1).p;
   const sq=(p,q)=>(p[0]-q[0])**2+(p[1]-q[1])**2;
   const ahead=(p,start,end)=>(p[0]-start[0])*(end[0]-start[0])+(p[1]-start[1])*(end[1]-start[1]);
   for(const row of rows){
     if(String(row[0])!=='580326324'||!row[3]?.length)continue;
     const original=row[3],first=original[0],last=original.at(-1);
     const reverse=sq(first,b)+sq(last,a)<sq(first,a)+sq(last,b);
     const points=reverse?original.slice().reverse():original;
     let head=0,tail=points.length;
     while(head<tail&&ahead(points[head],a,main[1].p)<-.04)head++;
     while(tail>head&&ahead(points[tail-1],b,main.at(-2).p)<-.04)tail--;
     const deck=main.map(({p,y,s})=>{
       const clear=s<19?.687:.779;
       return [p[0],p[1],y,clear,clear]
     });
     const result=[...points.slice(0,head),...deck,...points.slice(tail)];
     row[3]=reverse?result.reverse():result;
     row[2]=row[3].reduce((sum,p,i,r)=>i?sum+Math.sqrt(sq(p,r[i-1])):0,0)
   }
 }
}
