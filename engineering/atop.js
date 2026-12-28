import {terraces} from './terraces.js';
import {rooftopMachinery} from './machinery.js';

// Roofs are horizontal, stepping down between wings. Only the stone perimeter
// and the cap of the parapet follow the inclined plane of the visible facade.
const zinc=0xcdd1d0,rail=0xa2aaab;
export function plantDeck(k,N,H,outline,ends){
 const {axis,face,T,under,far}=k;
 const {decks,steps,surface,...bays}=terraces(N,outline,ends);
 const hits=[];
 const cube=(id,p,w,h,d,t,a=0,r=0)=>k.shape(id,'case',p,[w,h,d],t,a,0,r);
 const railLine=(f,a,b,y,Y,d,w,h,color=rail,id='trim')=>{
   const length=Math.hypot(b-a,Y-y);if(length<.01)return;
   cube(id,f.at((a+b)/2,(y+Y)/2,d),length,h,w,color,f.a,Math.atan2(Y-y,b-a));
 };
 function surfaceTile(deck){
   const {points,y,turn}=deck;
   const s=Math.sin(turn),c=Math.cos(turn);
   const pts=points.map(([x,z])=>[x,y,z]);
   for(const t of T.ShapeUtils.triangulateShape(points.map(q=>new T.Vector2(...q)),[])){
     let [a,b,d]=t.map(j=>pts[j]);
     if((b[0]-a[0])*(d[2]-a[2])>(b[2]-a[2])*(d[0]-a[0]))[b,d]=[d,b];
     const u=[a,b,d,d].flatMap(([x,,z])=>[(c*x+s*z)/4.13,(s*x-c*z)/4.13]);
     face('roof',a,b,d,d,0xecf0ee,u);
     under(far,()=>face('matt',a,b,d,d,0xcacccd));
     hits.push(...a,...b,...d);
   }
 }
 function diaphragm({a,b,low,high,door}){
   const f=axis(...a,...b),z=high+.375,depth=z-low;
   const clo=0x978e7d,chi=0xb8ad9e;
   face('matt',f.at(0,low,.126),f.at(f.L,low,.126),f.at(f.L,z,.126),f.at(0,z,.126),[clo,clo,chi,chi]);
   cube('matt',f.at(f.L*.5,low+depth*.5),f.L,depth,.236,0xbfc1c2,f.a);
   f.solid(f.L*.5,low+depth*.5,0,f.L,depth,.255);
   cube('trim',f.at(f.L*.5,z+.035),f.L,.084,.316,zinc,f.a);
   under(far,()=>f.side('matt',0,f.L,low,z,.12,0xaba798));
   if(door>0&&depth>2.5){
     const d=f.L*door;
     cube('matt',f.at(d,low+1.11,.182),1.224,2.22,.095,0x555b5c,f.a);
     f.side('trim',d-.516,d+.516,low+.059,low+2.132,.231,0x747775);
     cube('trim',f.at(d,low+2.395,.473),1.669,.099,.704,0xeaece8,f.a);
     cube('trim',f.at(d,low+1.081,.24),.047,2.188,.034,0x424946,f.a);
     cube('matt',f.at(d,low+.054,.424),1.42,.108,.741,0xb4ada4,f.a)
   }
 }
 function parapet(it,i){
   const end=outline[(i+1)%outline.length],f=axis(...it,...end),L=f.L;
   const h=(d)=>{const [x,,z]=f.at(d,0);return H(x,z)};
   const points=[0,L];
   for(const step of steps)for(const p of [step.a,step.b]){
     const x=p[0]-it[0],z=p[1]-it[1],t=x*f.c+z*f.s;
     if(Math.abs(x*f.s-z*f.c)<.002&&t>.002&&t<L-.002)points.push(t)
   }
   points.sort((a,b)=>a-b);
   for(let j=1;j<points.length;j++){
     const u=points[j-1],v=points[j],w=v-u;if(w<.009)continue;
     const [x,,z]=f.at(.5*(u+v),0,-.33);
     const y=surface(x,z);if(y==null)continue;
     const l=h(u),r=h(v),A=f.at(u,l+.023,-.352),B=f.at(v,r+.023,-.352);
     const shade=[0x9fa4a8,0xa2a7aa,0xd0d4d5,0xd0d4d5];
     face('matt',f.at(v,y,-.349),f.at(u,y,-.349),A,B,shade);
     face('trim',f.at(u,l+.023,.044),f.at(v,r+.023,.044),B,A,0xe9ebea);
     if(w<1.33)continue;
     railLine(f,u,v,l-.035,r-.035,.043,.071,.107,0xd3d8d9);
     railLine(f,u,v,l-.087,r-.087,-.403,.132,.113,zinc);
     railLine(f,u,v,y+.088,y+.088,-.459,.24,.169,0x858986);
     const slope=(r-l)/w,mn=Math.min(l,r)-y;
     for(let t of [.34,.66]){
       const lo=y+(l-y)*t,hi=y+(r-y)*t;
       railLine(f,u,v,lo,hi,-.412,.104,.078,0x939695);
     }
     const n=Math.max(1,Math.round(w/3.87));
     for(let q=0;q<n;q++){
       const d=u+w*(q+.43)/n,t=h(d),dh=t-y;
       if(dh<.461)continue;
       cube('trim',f.at(d,y+.5*dh,-.442),.117,dh-.023,.122,0xa4a9a6,f.a);
       cube('trim',f.at(d,y+.169,-.469),.289,.338,.239,0xa0a4a6,f.a);
       if(dh>2.423){
         const reach=Math.min(1.35,.322*dh);
         const start=Math.max(y+.591,t-2.485);
         k.beam('matt',f.at(d,start,-.472),f.at(d,t-.089,-reach-.39),.074,0xe1e4e6,1,6);
         cube('trim',f.at(d,t-.089,-.488-reach*.5),.119,.113,reach+.106,0xe1e2e3,f.a);
         cube('trim',f.at(d,t-.212,-reach-.378),.183,.284,.184,0xc4c7c4,f.a);
       }
     }
     if(n>2&&mn>1.164){
       const width=Math.min(1.312,w*.167);
       for(const dir of [0,1]){
        const p=dir?u:v,a=dir?1:-1;
        const hv=h(p);
        face('matt',f.at(p,y+.011,-.348),f.at(p+width*a,y+.011,-.348),
          f.at(p+width*a,y+.011,-1.267),f.at(p,y+.011,-1.267),0xb8b9b4)
       }
     }
   }
 }
 function deckSurface(){
  // White concrete precast pavers with darker wet joints and looped flashing.
  const m=k.mat.roof;
  if(!m.userData.engineeringSlab){
   m.userData.engineeringSlab=true;
   const old=m.onBeforeCompile,key=m.customProgramCacheKey();
   m.onBeforeCompile=function(g,r){
    old.call(this,g,r);
    g.fragmentShader=g.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec2 field=abs(fract(vMapUv+.5)-.5);
      vec2 delta=max(vec2(.0001),fwidth(vMapUv));
      vec2 overlap=clamp((.026-field)/delta+.5,0.,1.)-clamp((-.026-field)/delta+.5,0.,1.);
      float crossing=max(overlap.x,overlap.y)*(1.-smoothstep(.55,1.15,max(delta.x,delta.y)));
      vec2 salts=fract(floor(vMapUv)*vec2(.4729,.6943));
      float wash=fract(dot(salts,salts.yx+vec2(10.07,41.45)));
      diffuseColor.rgb*=mix(vec3(.929+.111*wash),vec3(.475,.492,.503),crossing);
    `)
   };
   m.customProgramCacheKey=()=>key+'engineering roof grid 2'
  }
  for(let item of decks)surfaceTile(item);
  for(let item of steps)diaphragm(item);
  outline.forEach(parapet)
 }
 k.zone((N?'北':'南')+'楼屋面分层',62,N?54:208,1482,deckSurface);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(hits,3));
 const m=new T.Mesh(g);m.visible=false;k.group.add(m);k.out.colliders.push({mesh:m});
 const detail=()=>rooftopMachinery(k,N,surface,bays,cube);
 k.roofDetail.push(k.zone((N?'北':'南')+'楼屋面设备',64,N?54:208,1347,detail))
}
