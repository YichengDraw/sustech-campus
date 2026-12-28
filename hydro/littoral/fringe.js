import {clamp,random} from './shore.js';

// In a low, underwater view some existing emergent sedges end in a row of
// open blades. Read only the rooted ends of their current near-level mesh.
// A separate submerged bundle joins them to the bank. The leaves, their
// wind deformation and the collision geometry belong to the flora module.
const kinds=/^(穗草|风车草|香蒲|再力花|美人蕉|梭鱼草|铜钱草) · 近$/;
const central=new Set(['7659064','642817497','536044864']);
const capacity=3840;
function bases(g){
 const p=g.attributes.position,ix=g.index?.array;
 if(!ix)return [];
 const roots=[];
 for(let j=0;j+2<ix.length;){
  const first=ix[j],row=ix[j+1]-first;
  let hi=first;
  do{
   hi=Math.max(hi,ix[j],ix[j+1],ix[j+2]);j+=3;
  }while(j+2<ix.length&&Math.min(ix[j],ix[j+1],ix[j+2])<=hi);
  if(row<2||row>12||first+row>hi||p.getY(first)>-.018)continue;
  let x=0,y=0,z=0,r=0;
  for(let a=first;a<first+row;a++){x+=p.getX(a);y+=p.getY(a);z+=p.getZ(a)}
  x/=row;y/=row;z/=row;
  for(let a=first;a<first+row;a++)r=Math.max(r,Math.hypot(p.getX(a)-x,p.getZ(a)-z));
  const wx=row===2?p.getX(first)-x:0,wz=row===2?p.getZ(first)-z:0;
  if(y<-.013&&r<.048)roots.push({x,y,z,r,wx,wz});
 }
 return roots;
}

function rootsGeometry(T){
 const g=new T.InstancedBufferGeometry(),v=[],ix=[],sides=6;
 for(let j=0;j<=5;j++)for(let i=0;i<sides;i++){
  const a=i*2*Math.PI/sides,index=j*sides+i,next=j*sides+(i+1)%sides;
  v.push(Math.cos(a),j*.2,Math.sin(a));
  if(j<5)ix.push(index,index+sides,next,next,index+sides,next+sides);
 }
 g.setIndex(ix);g.setAttribute('position',new T.Float32BufferAttribute(v,3));
 g.setAttribute('normal',new T.Float32BufferAttribute(new Float32Array(v.length),3));
 for(const key of ['reedStart','reedEnd','reedBow','reedWing']){
  g.setAttribute(key,new T.InstancedBufferAttribute(new Float32Array(capacity*4),4).setUsage(T.DynamicDrawUsage));
 }
 g.instanceCount=0;
 return g;
}
function tissue(T){
 const mat=new T.MeshStandardMaterial({roughness:.93,metalness:0});
 mat.name='水下 · 岸草根茎';
 mat.onBeforeCompile=s=>{
  s.vertexShader=`
   attribute vec4 reedStart,reedEnd,reedBow,reedWing;
   varying vec3 rootTone,rootUV;
   void rootPoint(out vec3 p,out vec3 n){
    float t=position.y;
    vec3 d=normalize(reedEnd.xyz-reedStart.xyz+(4.-8.*t)*reedBow.xyz);
    vec3 a=normalize(cross(d,abs(d.z)<.92?vec3(0.,0.,1.):vec3(1.,0.,0.)));
    if(dot(reedWing.xy,reedWing.xy)>.00000001){
     vec3 wing=vec3(reedWing.x,0.,reedWing.y);
     a=normalize(wing-d*dot(wing,d));
    }
    vec3 b=cross(a,d);
    float roll=mix(1.-reedWing.z,.92,smoothstep(.0,.62,t));
    n=normalize(a*position.x+b*position.z/roll);
    p=mix(reedStart.xyz,reedEnd.xyz,t)+4.*t*(1.-t)*reedBow.xyz;
    float fadeOut=1.-smoothstep(2.56,3.55,length(cameraPosition.xz-reedStart.xz));
    fadeOut*=1.-smoothstep(.54,.91,cameraPosition.y-reedStart.y);
    vec3 section=(a*position.x+b*position.z*roll)*mix(reedStart.w,reedEnd.w,t);
    section*=1.+.112*sin(18.*t+reedBow.w*17.)+.071*sin(7.*t+reedBow.w*6.);
    if(reedWing.z>.0&&t<.001)section=vec3(reedWing.x,0.,reedWing.y)*position.x;
    p+=section*fadeOut;
    rootUV=vec3(t,position.x*.82+position.z*.36,reedBow.w);
    float stem=step(.5,reedBow.w),fade=smoothstep(.0,.91,t);
    vec3 old=vec3(.062,.038,.014);
    vec3 tissue=mix(vec3(.145,.098,.045),vec3(.101,.183,.037),stem);
    rootTone=mix(tissue,old,fade)*(.83+fract(reedBow.w*2.)*.44);
   }
  `+s.vertexShader;
  s.vertexShader=s.vertexShader
   .replace('#include <beginnormal_vertex>','vec3 objectNormal,reedP;rootPoint(reedP,objectNormal);')
   .replace('#include <begin_vertex>','vec3 transformed=reedP;');
  s.fragmentShader='varying vec3 rootTone,rootUV;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   float fiber=sin(rootUV.y*19.47+1.57*sin(rootUV.x*7.963)+rootUV.z*49.);
   float ring=sin(rootUV.x*31.+.571*fiber+rootUV.z*31.);
   diffuseColor.rgb*=rootTone*(.946+.162*fiber+.081*ring);
  `);
 };
 return mat;
}

export function installFringe({THREE:T,D,camera},shore){
 const group=D.landmarks?.find(x=>x.name==='ecology')?.result?.parts?.flora?.group;
 const sources=(group?.children||[]).filter(m=>m.isInstancedMesh&&kinds.test(m.name))
   .map(mesh=>({mesh,base:bases(mesh.geometry),rev:-1})).filter(s=>s.base.length);
 if(!sources.length)return;
 const water=shore.basins.filter(k=>central.has(k.k)),geo=rootsGeometry(T),attrs=geo.attributes;
 const mesh=new T.Mesh(geo,tissue(T));
 mesh.frustumCulled=false;mesh.receiveShadow=true;mesh.visible=false;
 mesh.name='水下 · 近岸植株支根';shore.group.add(mesh);
 const stats={species:sources.map(s=>[s.mesh.name,s.base.length]),tufts:0,blades:0,strands:0};
 function put(x,y,z,r,u,v,w,s,dx,dy,dz,t,wx=0,wz=0){
  const a=geo.instanceCount;if(a>=capacity)return;
  attrs.reedStart.setXYZW(a,x,y,z,r);attrs.reedEnd.setXYZW(a,u,v,w,s);
  attrs.reedBow.setXYZW(a,dx,dy,dz,t);attrs.reedWing.setXYZW(a,wx,wz,(wx||wz)?.845:0,0);geo.instanceCount++;
 }
 function extend(k,bank,m,o,base){
  const x=m[o+12],y=m[o+13],z=m[o+14],h=m[o+5],scale=Math.hypot(m[o],m[o+2]);
  const X=Math.round(x*100),Z=Math.round(z*100),rand=a=>random(X,Z,811+a);
  const dx=bank.x-x,dz=bank.z-z,len=bank.distance,nx=dx/len,nz=dz/len;
  const rootX=x+.083*dx,rootZ=z+.083*dz;
  const rootY=Math.min(k.y-.108,y-.122*h)-.042-.023*rand(1);
  const width=clamp(scale*.0082,.0048,.013);
  stats.tufts++;
  let a=0;
  for(const p of base){
   const sx=x+p.x*m[o]+p.z*m[o+8],sz=z+p.x*m[o+2]+p.z*m[o+10];
   const sy=Math.min(k.y-.006,y+p.y*h+.001);
   const ox=rand(7+a)*.018-.009,oz=rand(85+a)*.018-.009;
   const r=clamp(p.r*scale,.00094,.0126);
   const wx=p.wx*m[o]+p.wz*m[o+8],wz=p.wx*m[o+2]+p.wz*m[o+10];
   put(sx,sy,sz,wx||wz?Math.hypot(wx,wz):r,rootX+ox,rootY,rootZ+oz,r*.44,(sx-x)*.12+ox*.44,-.004,(sz-z)*.12+oz*.44,.51+.48*rand(47+a),wx,wz);
   a++;stats.blades++;
  }
  // Several thin rhizomes reach the stone joints at slightly different
  // heights. Branch at points on each curved axis, not in empty water.
  for(let f=0;f<7;f++){
   const seed=412+f*19;
   const across=(rand(seed)-.5)*Math.min(.35,.72*len);
   const tx=bank.x+.054*nx+across*nz,tz=bank.z+.054*nz-across*nx;
   const ty=rootY-.049-.248*rand(seed+1),sag=Math.min(.087,len*(.055+.147*rand(seed+2)));
   const bx=nz*(rand(seed+3)-.5)*.059,bz=nx*(rand(seed+4)-.5)*.059;
   const rx=rootX+(rand(seed+5)-.5)*.012,rz=rootZ+(rand(seed+6)-.5)*.012,ry=rootY+.005;
   const r=f?width*(.237+.337*rand(seed+7)):width;
   put(rx,ry,rz,r,tx,ty,tz,r*.36,bx,-sag,bz,.492*rand(seed+8));
   for(let i=0;i<3;i++){
    const j=f*3+i;
    const t=rand(119+j)**2*.83,s=.00081+.00171*rand(139+j);
    const ax=rx+(tx-rx)*t+4*t*(1-t)*bx,az=rz+(tz-rz)*t+4*t*(1-t)*bz;
    const ay=ry+(ty-ry)*t-4*t*(1-t)*sag;
    const d=.046+.162*rand(198+j);
    put(ax,ay,az,s,ax+d*(rand(167+j)-.5),ay-d,az+d*(rand(226+j)-.5),.00019,
       .03*rand(263+j)-.015,.016*rand(280+j),.047*rand(301+j)-.023,.493*rand(334+j));
   }
  }
 }
 let stale=true;
 function update(){
  const p=camera.position;
  if(!shore.group.visible||!water.some(k=>p.y>=k.y-k.depth-.06&&p.y<=k.y+.9&&
   p.x>=k.b.minx-5&&p.x<=k.b.maxx+5&&p.z>=k.b.minz-5&&p.z<=k.b.maxz+5)){
   mesh.visible=false;stats.tufts=stats.blades=stats.strands=0;stale=true;return;
  }
  if(!stale&&sources.every(s=>s.rev===s.mesh.instanceMatrix.version&&s.live===(s.mesh.visible&&s.mesh.count>0)))return;
  stale=false;geo.instanceCount=0;stats.tufts=stats.blades=0;
  for(const src of sources){
   const o=src.mesh;src.rev=o.instanceMatrix.version;src.live=o.visible&&o.count>0;
   if(!o.visible)continue;
   const m=o.instanceMatrix.array;
   for(let j=0;j<o.count;j++){
    const i=j*16,x=m[i+12],y=m[i+13],z=m[i+14];
    if((x-p.x)**2+(z-p.z)**2>18.5||geo.instanceCount+src.base.length+28>capacity)continue;
    for(const k of water){
     if(y>k.y+.009||y<k.y-.121)continue;
     const bank=shore.nearest(k,x,z);
     if(!bank||bank.distance<.046||bank.distance>.964)continue;
     extend(k,bank,m,i,src.base);break;
    }
   }
  }
  stats.strands=geo.instanceCount;mesh.visible=geo.instanceCount>0;
  if(!mesh.visible)return;
  for(const name of ['reedStart','reedEnd','reedBow','reedWing']){
   const a=attrs[name];a.clearUpdateRanges();a.addUpdateRange(0,geo.instanceCount*4);a.needsUpdate=true;
  }
 }
 return {mesh,stats,update};
}
