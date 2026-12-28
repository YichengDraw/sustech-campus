import {coatedRoof,pan,seam,gutter} from './standingSeam.js';
import {timber} from './timber.js';
// Framing shared by the two timber pavilions. Coordinates in the floor plans
// are (u,v,h). u follows the building axis and v is normal to it, into the site.
import {TAU,rand} from '../science/kit.js';
import {halls,wideBeam,quadCollision} from './course.js';
import {raised} from './signs.js';
import sites from './sites.json';

export const ink=0x493c30,zinc=0x77776f,pale=0xdcc3a7,burnished=0x98653c;
const wood=[0xba8654,0xc48b57,0xc89460,0xb58353,0xb48455,0xa46f41];

export function pavilionMaterials(k){
 const T=k.T,{surface,tex,own}=k.materials;
 coatedRoof(k);
 let horizontal=tex.wood?.clone();
 if(horizontal){horizontal.center.set(.5,.5);horizontal.rotation=Math.PI*.5;horizontal.needsUpdate=true;own.push(horizontal)}
 // Shared wood is dark rosewood. Derive the tonal variation of the fibres
 // separately from the timber colour to reproduce pale oak without tinting
 // near-black shadows bright red. Keep glancing highlights from the grain.
 for(let [id,name,rotated,unit,roughness] of [
     ['oak','木梁与长椅',true,[2.44,.983],.529],
     ['upright','竹木竖板',false,[1.371,2.763],.537],
     ['soffit','木质内衬',true,[2.71,1.731],.598]
 ]){
    let m=surface(id,name,roughness,.028,[1,1,1],{map:rotated?horizontal:tex.wood,normalMap:tex.concreteN,normalScale:new T.Vector2(.069,.064)},unit);
    m.onBeforeCompile=s=>{
       s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
        #ifdef USE_MAP
        vec3 grain = texture2D(map,vMapUv).rgb;
        float ray=clamp(.587+3.76*grain.r+.58*grain.g,.497,1.105);
        diffuseColor.rgb*=vec3(ray,ray*.998,ray*.986);
        #endif
       `)
    };
    m.customProgramCacheKey=()=> 'pavilion_ash_v1'
 }
 let aggregate=surface('aggregate','浅暖灰细砂岩',.684,.023,[1,1,1],{map:tex.concrete,normalMap:tex.concreteN,normalScale:new T.Vector2(.134,.137)},[2.486,2.486]);
 aggregate.onBeforeCompile=s=>{
    s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
      #ifdef USE_MAP
      vec3 chips = texture2D(map,vMapUv).rgb;
      diffuseColor.rgb*=mix(vec3(.501),chips*vec3(2.934,3.875,5.97),.458);
      #endif
    `)
 };
 aggregate.customProgramCacheKey=()=> 'pavilion_terrazzo_v1';
 surface('pearl','釉面瓷',.197,.067,[.967,.97,.974],{normalMap:tex.concreteN,normalScale:new T.Vector2(.017,.017)},[.846,.846]);
 surface('satin','拉丝铜色梯边',.327,.571,[1,1,1],{normalMap:tex.concreteN,normalScale:new T.Vector2(.047,.058)},[2.173,1.132]);
 surface('terracotta','陶棕氧化金属',.544,.281,[1,1,1],{normalMap:tex.concreteN,normalScale:new T.Vector2(.074,.069)},[1.738,2.114]);
 surface('acoustic','炭灰穿孔吸音板',.72,.043,[.924,.919,.949],{normalMap:tex.pebbleN,normalScale:new T.Vector2(.063,.104)},[1.38,2.433]);
 surface('tapMetal','镀铬细件',.224,.812,[.919,.936,.944],{},[1,1],false);
 surface('mirrorGlass','盥洗室镜面',.135,.924,[1,1,1],{},[1,1],false);
 surface('lens','筒灯透镜',.239,.079,[1,1,1],{emissive:0xffe2b2,emissiveIntensity:2.39},[1,1],false)
}
export function hall(k,west=false){
 const spec=halls.find(h=>h.name===(west?'翠鸣堂':'野趣厅'));
 let A=west?spec.ring[0]:sites.passage[1],B=west?spec.ring.at(-1):sites.passage[0];
 const f=k.axis(...A,...B),g=spec.y;
 const uv=([x,z])=>[(x-A[0])*f.c+(z-A[1])*f.s,(z-A[1])*f.c-(x-A[0])*f.s];
 const rim=spec.ring.map(uv),p=(u,v,h=0)=>f.at(u,g+h,v),ax=(u,v,s,t)=>{
    let a=p(u,v),b=p(s,t);return k.axis(a[0],a[2],b[0],b[2])
 };
 const box=(id,u,v,h,w,d,t,c,solid=false)=>f.box(id,u,g+h,v,w,t,d,c,solid);
 const block=(id,u0,v0,u1,v1,lo,hi,c,solid=false)=>box(id,(u0+u1)/2,(v0+v1)/2,(lo+hi)/2,
   Math.abs(u1-u0),Math.abs(v1-v0),hi-lo,c,solid);
 const coll=(u0,v0,u1,v1,lo,hi)=>f.solid((u0+u1)/2,(lo+hi)/2+g,(v0+v1)/2,Math.abs(u1-u0),hi-lo,Math.abs(v1-v0));
 const side=(u,v,s,t,lo,hi,c,id='upright',depth=.146,solid=true)=>{
    let a=ax(u,v,s,t);a.box(id,a.L/2,g+(lo+hi)/2,0,a.L,hi-lo,depth,c,solid);return a
 };
 const pivot=(u,v,h,yaw=f.a)=>{let a=new k.T.Group();a.position.fromArray(p(u,v,h));a.rotation.y=yaw;k.group.add(a);return a};
 const center=p(west?15.7:9.8,west?11.68:6.913);
 const zone=(s,fn)=>{
   const g=k.nearby(center[0],center[2],s,fn);
   if(s==='base'||s==='park')k.stationBatches.set(g,{center,name:spec.name})
 };
 return {f,g,uv,rim,p,ax,box,block,coll,side,pivot,zone,spec}
}

// Convex clipping is also used for roof rafters. Their ends follow the measured
// footprint, including the variable angles around the open passage of 野趣厅.
function clip(poly,key,k,atMost){
 let result=[];
 for(let i=0;i<poly.length;i++){
    let a=poly[i],b=poly[(i+1)%poly.length],isIn=p=>atMost?p[key]<=k:p[key]>=k;
    if(isIn(a))result.push(a);
    if(isIn(a)!==isIn(b)){
       let frac=(k-a[key])/(b[key]-a[key]);
       result.push(a.map((v,j)=>v+(b[j]-v)*frac))
    }
 }
 return result
}
export function interval(poly,coord,key){
 const q=[];
 for(let j=0;j<poly.length;j++){
   let a=poly[j],b=poly[(j+1)%poly.length];
   if((a[key]>coord)===(b[key]>coord))continue;
   let t=(coord-a[key])/(b[key]-a[key]);
   q.push(a[1-key]+t*(b[1-key]-a[1-key]))
 }
 return q.sort((a,b)=>a-b)
}
export function panel(k,h,poly,H,depth,top,under,side,solid=true,shade=.902){
 let n=poly.length;if(n<3)return;
 const height=typeof H==='function'?H:()=>H;
 const g=poly.map(([u,v])=>h.p(u,v,height(u,v)));
 const b=g.map(([x,y,z])=>[x,y-depth,z]);let list=[];
 const uv=v=>v.flatMap(([x,,z])=>[x/2.374,-z/2.374]);
 for(let i=1;i<n-1;i++){
   let j=i,q=i+1,[x,y]=poly[0],[a,c]=poly[j],[u,v]=poly[q];
   let area=(a-x)*(v-y)-(c-y)*(u-x);
   if(Math.abs(area)<.00001)continue;
   if(area>0)[q,j]=[j,q];
   let t=[g[0],g[j],g[q],g[q]],r=[b[0],b[q],b[j],b[j]];
   if(top)k.face(top[0],...t,top[1],uv(t));k.face(under[0],...r,k.tint(under[1],shade),uv(r));
   list.push(0,j,q,n,n+q,n+j)
 }
 for(let i=0;i<n;i++){
   let j=(i+1)%n,t=[b[i],b[j],g[j],g[i]],length=Math.hypot(g[i][0]-g[j][0],g[i][2]-g[j][2]);
   if(length<1e-4)continue;
   // The clockwise outline has its interior to the left when viewed along
   // the positive y direction. This function accepts either winding.
   let cx=poly.reduce((x,p)=>x+p[0]/n,0),cz=poly.reduce((z,p)=>z+p[1]/n,0);
   let [a,b0]=poly[i],[c,d0]=poly[j],out=(cx-a)*(b0-d0)+(cz-b0)*(c-a)<0;
   if(!out)t=[t[1],t[0],t[3],t[2]];
   k.face(side[0],...t,side[1],k.uv(length/2.63,depth/2.63));
   if(out)list.push(i+n,j+n,j,i+n,j,i);else list.push(j+n,i+n,i,j+n,i,j)
 }
 if(solid&&list.length){
    let geom=new k.T.BufferGeometry(),mesh=new k.T.Mesh(geom);
    geom.setAttribute('position',new k.T.Float32BufferAttribute([...g,...b].flat(),3));geom.setIndex(list);
    mesh.visible=false;mesh.name=h.spec.name+' · 可达面';k.group.add(mesh);k.out.colliders.push({mesh})
 }
}

const length=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
export function foldedRoof(k,h,{ridge,apex,fall,extension=1.047,ribSpacing=.849,batten=.083}){
 const {p,rim}=h,n=rim.length;
 const Y=(u,v)=>apex-fall*Math.abs(v-ridge);
 let center=rim.reduce(([x,z],[u,v])=>[x+u/n,z+v/n],[0,0]);
 const outer=rim.map(([x,z])=>[center[0]+(x-center[0])*extension,center[1]+(z-center[1])*extension]);
 const sides=[clip(outer,1,ridge,true),clip(outer,1,ridge,false)];
 for(let r of sides){
   panel(k,h,r,Y,.201,null,['soffit',0xc59a72],['terracotta',0x685345]);
   for(let i=0;i<r.length;i++){
      let a=r[i],b=r[(i+1)%r.length];if(length(a,b)<.012)continue;
      const P=(v,dy)=>p(...v,Y(...v)+dy);
      wideBeam(k,'terracotta',P(a,.019),P(b,.019),.104,.137,0x685243);
      wideBeam(k,'terracotta',P(a,-.238),P(b,-.238),.151,.368,0x755034);
      timber(k,P(a,-.432),P(b,-.432),.159,.041,0xb3855b)
   }
   let min=Math.min(...r.map(q=>q[0])),max=Math.max(...r.map(q=>q[0]));
   for(let x=min+.335;x<max-.112;x+=ribSpacing){
      const [a,b]=interval(r,x,0);
      if(!(b-a>.244))continue;
      timber(k,p(x,a,Y(x,a)-.327),p(x,b,Y(x,b)-.327),.142,.301,k.pick(wood));
      for(let t of [a+.26,b-.26]){
         h.box('terracotta',x,t,Y(x,t)-.38,.161,.066,.168,0x5d4531)
      }
   }
   for(let z=Math.min(...r.map(q=>q[1]))+.65;z<Math.max(...r.map(q=>q[1]))-.144;z+=1.527){
      const [a,b]=interval(r,z,1);
      if(b-a>.108)h.box('oak',(a+b)/2,z,Y(a,z)-.233,b-a,.095,batten,0x99673f)
   }
   const X0=Math.min(...outer.map(([x])=>x))-.216,pitch=.432,N=Math.ceil((max-X0)/pitch);
   const eave=r.findIndex((a,j)=>Math.abs(a[1]-ridge)>1&&Math.abs(a[1]-r[(j+1)%r.length][1])<.68);
   const A=r[eave],B=r[(eave+1)%r.length];
   const randCoat=rand(8152+Math.round(min*20));
   for(let j=0;j<N;j++){
      let x=X0+j*pitch,poly=clip(clip(r,0,x,false),0,x+pitch,true);
      if(poly.length<3)continue;
      let [a,b]=interval(r,x,0);
      const at=(x,z)=>p(x,z,Y(x,z));
      pan(k,at,poly,(u,v)=>[(u-x)/pitch,Math.abs(v-(A[1]+(u-A[0])*(B[1]-A[1])/(B[0]-A[0])))],k.tint(0x6e5d51,.88+randCoat()*.19));
      if(b-a>.119)seam(k,at(x,a),at(x,b))
   }
 }
 // This outline is clockwise. Point the normal of each collector outboard.
 const edge=(i,pct)=>outer[i].map((x,j)=>x*(1-pct)+pct*outer[(i+1)%n][j]);
 gutter(k,h,[[outer[0],outer[1]],[outer[3],outer[4]]],Y,[
   [6.012,14.852,...edge(0,.045)],[16.562,14.924,...edge(0,.91)],
   [1.739,-1.582,...edge(3,.899)],[11.197,-1.544,...edge(3,.08)]]);
 let [l,r]=interval(outer,ridge,1);
 h.box('terracotta',(l+r)/2,ridge,apex-.39,r-l,.323,.631,0x67472d);
 h.box('web',(l+r)/2,ridge,apex+.041,r-l+.154,.24,.094,0x725d49);
 return Y
}

export function grille(k,h,Y,u,v,s,t,slant=.27,open=.2,bottom=.044,lg=.128,depth=.203,alignment=null){
 const ax=h.ax(u,v,s,t),L=ax.L,g=h.g,n=Math.ceil((L+.018)/open),tone=k.pick(wood);
 const q=(d,dh=0,x=0)=>{
   let y=Y(u+(s-u)*d/L,v+(t-v)*d/L)-.373;
   return ax.at(d,g+y+dh,x)
 };
 const P=(d,dy)=>ax.at(d,g+dy,slant);
 wideBeam(k,'web',P(0,bottom+.144),P(L,bottom+.144),.096,.077,0x4c453d);
 wideBeam(k,'web',q(0,-.04),q(L,-.04),.112,.072,0x534734);
 for(let j=0;j<=n;j++){
    let d=(j+.17)*L/(n+.34),top=q(d),base=P(d,bottom),rise=top[1]-base[1];
    let slatTone=k.pick(wood);
    timber(k,base,top,lg,depth,alignment?k.tint(slatTone,.658):slatTone,[ax.c,0,ax.s]);
    if(j%5===0)wideBeam(k,'terracotta',P(d,bottom-.02),P(d,bottom+.273),depth+.019,lg+.004,0x725638)
 }
 for(let hfrac of alignment||[.347,.748]){
    let at=d=>ax.at(d,(g+bottom)*(1-hfrac)+q(d)[1]*hfrac,slant*(1-hfrac)-depth*.52);
    wideBeam(k,'web',at(0),at(L),alignment?.038:.062,alignment?.036:.048,alignment?0x918169:0x584839)
 }
 const height=Math.min(q(0)[1],q(L)[1])-g-bottom;
 ax.solid(L/2,g+bottom+height*.5,slant/2,L,height,Math.abs(slant)+depth*.866)
}
export function column(k,h,Y,u,v,w=.22){
 let top=Y(u,v)-.281;
 h.box('terracotta',u,v,top/2,w,w,top,0x614733,true);
 h.box('oak',u,v,top-.477,w+.089,w+.09,.812,0xaf754d);
 h.box('enamel',u,v,.111,w+.048,w+.048,.206,0x46443e)
}
export function downlight(k,h,u,v,y,intensity=16,reach=5.7,live=false,c=0xffe3bd,aim=null){
 const at=d=>h.p(u,v,y+d);
 k.beam('joints',at(.035),at(-.084),.084,0x39332a,1,12);
 k.beam(live?'lens':'led',at(-.082),at(-.088),.067,0xffefdc,1,12);
 const [x,H,z]=at(-.226);
 k.out.lights.push({x,y:H,z,intensity,radius:reach,c,aim:aim||at(-2.451),cone:.342,inner:.817,live})
}
export function label(k,h,u,v,s,t,H,text,height=.441){
 let a=h.ax(u,v,s,t),y=H+h.g;
 a.box('terracotta',a.L/2,y,0,a.L,height*1.562,.071,0x523926);
 raised(k,text,...a.at(a.L*.5,y,.042),a.a,height,.039,false,0xe9d3aa);
 a.box('web',a.L/2,y+height*.795,.095,a.L+.041,.075,.277,0x5e422d);
 a.box('strip',a.L/2,y+height*.732,.117,a.L-.091,.017,.097,0xffcca4);
 let [x,,z]=a.at(a.L*.5,y,.232);
 k.out.lights.push({x,y:y+height*.571,z,intensity:1.04,radius:1.92,c:0xffdbac,
    aim:a.at(a.L/2,y-.033,.032),cone:.249,inner:.657})
}

export function seats(k,h,u,v,s,t,H=0,style=0){
 const ax=h.ax(u,v,s,t),L=ax.L,g=h.g+H,tone=style?0xc4976b:0xa47047;
 for(let i=0;i<5;i++)ax.box('oak',L/2,g+.449,i*.086-.173,L,.059,.079,k.pick(wood));
 ax.box('terracotta',L/2,g+.398,.011,L-.118,.061,.417,0x604633);
 ax.solid(L*.5,g+.238,0,L,.477,.435);
 for(let i of [.157,L-.157]){
    for(let v of [-.149,.149])ax.box('terracotta',i,g+.2,v,.097,.412,.076,ink);
    for(let y of [.054,.35])ax.box('web',i,g+y,0,.097,.067,.414,0x595046)
 }
 if(style){
    for(let i of [.134,L-.134])ax.box('terracotta',i,g+.67,-.198,.062,.46,.054,ink);
    for(let j=0;j<3;j++)ax.box('oak',L/2,g+.612+j*.104,-.193,L,.096,.075,tone);
    ax.solid(L/2,g+.722,-.191,L,.362,.093)
 }
 let n=Math.max(1,Math.floor(L/.692));
 for(let j=0;j<n;j++){
   let t=(j+.5)*L/n,[x,y,z]=ax.at(t,g+.479,.036),target=ax.at(t,g+.826,1.446);
   k.seat(x,y,z,Math.atan2(target[0]-x,z-target[2]),'坐在'+h.spec.name+'的木凳上');
   if(j===Math.floor(n*.5))k.out.samples.seats.push({pos:ax.at(t,g,1.19),focus:ax.at(t,g+.744,.036)})
 }
}
