import {clamp,ease,random} from './shore.js';

// Only the transparent water above these beds uses the hydro solver. Here
// the diffuse, grain and normal response come from the campus sand and
// gravel scans; their phases and the contact field are in world metres.
function finish({THREE:T,D,U},contact,origin,kind,beams){
 const pebble=kind==='stone',patch=kind==='patch';
 const m=new T.MeshStandardMaterial({color:0xffffff,map:D.tex.pebble,roughness:pebble?.79:.943,
  metalness:0,normalMap:pebble?null:(D.tex.pebbleN||null),vertexColors:pebble||patch});
 m.name=pebble?'浅水 · 湿石':patch?'浅水 · 沉积层':'湖床 · 砂砾';
 m.normalScale.setScalar(.48);
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{bedSand:{value:D.tex.sand||D.tex.pebble},bedOcclusion:{value:contact},
    bedOrigin:{value:origin},bedTime:U.time,bedSun:U.sun,bedNight:U.night,bedCloud:U.cloud});
  const mineral=pebble?'varying vec4 mineralFace;\n':'';
  s.vertexShader=mineral+'varying vec3 gravelPoint;\n'+(patch?'attribute float bedRise;\n':'')+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   ${patch?'transformed.y-=smoothstep(4.26,5.87,length(position.xz-cameraPosition.xz))*(bedRise+.017);':''}
   ${pebble?'float cut=fract(sin(dot(instanceMatrix[3].xz,vec2(9.24,13.73)))*413.7)-.5; mineralFace=vec4(position,cut); transformed.x+=.28*cut*position.y*position.z; transformed.z+=.32*cut*position.y*position.x; transformed.y*=1.+.21*cut*position.x; transformed*=1.-smoothstep(3.74,5.22,length(instanceMatrix[3].xz-cameraPosition.xz));':''}
   gravelPoint=${pebble?'(instanceMatrix*vec4(transformed,1.)).xyz':'transformed'};
  `);
  s.fragmentShader=mineral+`
   varying vec3 gravelPoint;
   uniform sampler2D bedSand,bedOcclusion;
   uniform vec2 bedOrigin;
   uniform vec3 bedSun;
   uniform float bedTime,bedNight,bedCloud;
  `+s.fragmentShader.replace('#include <map_fragment>',`
   vec2 st=vec2(gravelPoint.x,-gravelPoint.z);
   vec2 oblique=mat2(.834,.552,-.552,.834)*st;
   vec3 roughRock=texture2D(map,st*.455).rgb;
   vec3 silt=texture2D(bedSand,oblique*.646).rgb;
   float sunStrength=(1.-bedNight)*(1.-bedCloud)*max(0.,bedSun.y);
   float caustic=1.;
   ${pebble?`
   vec3 mineralUV=mineralFace.xyz*.27+mineralFace.w;
   vec3 axisWeight=mineralFace.xyz*mineralFace.xyz;
   axisWeight/=max(.0001,dot(axisWeight,vec3(1.)));
   vec3 micro=texture2D(map,mineralUV.zy).rgb*axisWeight.x+
       texture2D(map,mineralUV.xz).rgb*axisWeight.y+texture2D(map,mineralUV.xy).rgb*axisWeight.z;
   float vein=texture2D(bedSand,oblique*vec2(1.43,5.57)+gravelPoint.y*2.28).g;
   float ochre=texture2D(map,st*9.19+gravelPoint.y*3.121).r;
   diffuseColor.rgb*=vec3(.461)+.537*silt+micro*1.62;
   diffuseColor.rgb*=vec3(.948)+vec3(.54,.41,.29)*ochre+.219*smoothstep(.315,.453,vein);
   float signature=mineralFace.w;
   vec3 stoneLocal=mineralFace.xyz;
   float oxide=texture2D(bedSand,stoneLocal.xz*.103+signature+stoneLocal.y*vec2(.068,.081)).r;
   float grainLine=dot(stoneLocal,vec3(.61+signature,.49,.3-signature))+.23*oxide+.061*ochre;
   float seam=1.-smoothstep(.015,.041+fwidth(grainLine),abs(grainLine+signature));
   float quartz=seam*smoothstep(.168,.365,abs(signature))*(.108+.212*vein);
   diffuseColor.rgb*=mix(vec3(.615,.652,.602),vec3(1.19,1.165,1.142),smoothstep(.117,.427,oxide));
   diffuseColor.rgb+=vec3(1.,.928,.814)*quartz;
   diffuseColor.rgb*=1.-.334*smoothstep(.39,.575,micro.g);

   `:`
   vec3 fine=texture2D(map,oblique*2.358).rgb;
   vec3 dust=texture2D(bedSand,st*6.785).rgb;
   float channel=smoothstep(.098,.322,texture2D(bedSand,st*.183).g+.145*roughRock.g-.091*fine.r);
   float sandMix=.12+.49*channel;
   vec3 baseGravel=mix(roughRock*.71+fine*.29,silt,sandMix);
   float drift=texture2D(bedSand,oblique*.268+vec2(fine.r*.027,roughRock.g*.031)).r;
   float runnel=smoothstep(.132,.384,drift*.67+.33*silt.g);
   diffuseColor.rgb*=baseGravel*(vec3(.767,.809,.744)+.74*dust+.549*fine);
   diffuseColor.rgb*=mix(vec3(.699,.761,.688),vec3(1.101,1.066,1.03),runnel);
   vec2 gUV=(gravelPoint.xz-bedOrigin)/14.;
   float contact=texture2D(bedOcclusion,clamp(gUV,0.,1.)).r;
   float rangeFade=1.-smoothstep(3.74,5.22,length(gravelPoint.xz-cameraPosition.xz));
   diffuseColor.rgb*=mix(1.,contact,rangeFade);
   `}
   vec2 sunUV=oblique*.851+bedSun.xz*.51;
   vec2 wave=texture2D(bedSand,sunUV*.346+vec2(.019,-.031)*bedTime).rg;
   float lace=texture2D(bedSand,sunUV*.603+wave*.164+vec2(.01,.023)*bedTime).r;
   caustic+=sunStrength*(.517*smoothstep(.372,.631,lace)-.048);
   diffuseColor.rgb*=caustic;
  `);
  beams?.patch(s,kind);
 };
 m.customProgramCacheKey=()=>'littoral-gravel-'+kind;
 return m;
}

function roundedStone(T,detail){
 const g=new T.IcosahedronGeometry(1,detail),p=g.attributes.position;
 const tint=[];
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),r=1+.071*Math.sin(3.78*x+2.7*z+1.973*y)+.032*Math.cos(9*x-3.8*z);
  p.setXYZ(i,r*(x+.129*y*z),r*(y-.091*y*y*y+.072*z),r*(z+.104*x*y));
  const top=.386+.72*ease(-.34,.73,y);
  tint.push(top,top,top);
 }
 g.computeVertexNormals();
 // Keep small grains slightly faceted. The larger stones use a finer shell
 // and averaged normals so a close focus resolves the wear of the surface.
 const n=g.attributes.normal;
 if(detail>1){
  const smooth=new Map(),all=[];
  for(let i=0;i<n.count;i++){
   const key=Math.round(p.getX(i)*10000)+'/'+Math.round(p.getY(i)*10000)+'/'+Math.round(p.getZ(i)*10000);
   let sum=smooth.get(key);if(!sum)smooth.set(key,sum=new T.Vector3());
   const normal=new T.Vector3().fromBufferAttribute(n,i);sum.add(normal);all.push(sum);
  }
  for(let i=0;i<n.count;i++)all[i].normalize().toArray(n.array,3*i);
 }
 for(let i=0;i<n.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
  const q=new T.Vector3(n.getX(i),n.getY(i),n.getZ(i)).multiplyScalar(.46).addScaledVector(new T.Vector3(x,y,z),.54).normalize();
  n.setXYZ(i,q.x,q.y,q.z);
 }
 // The lowermost faces are buried even at the steepest visible bed slope.
 const visible=[];
 for(let i=0;i<p.count;i+=3){
  if(Math.max(p.getY(i),p.getY(i+1),p.getY(i+2))>-.212)visible.push(i,i+1,i+2);
 }
 g.setIndex(visible);
 g.setAttribute('color',new T.Float32BufferAttribute(tint,3));return g;
}

const N=16,row=N+1,size=row*row,px=64,width=14*px;
const pigments=[0xb2a283,0xb49977,0x736453,0x736956,0xbbb29e,0x8c8572,0xb8b199,0x766f66,0x958c7f,0x655949,0xb6a083,0x877965,0x5d5a51];
// The small patch is rebuilt only on crossing a two-metre cell. A bounded
// cache retains the unchanged tiles across steps and along the swim path.
function newTile(){
 return {vertices:new Float32Array(size*3),normals:new Float32Array(size*3),colors:new Float32Array(size*3),
  uv:new Float32Array(size*2),indices:new Uint16Array(N*N*6),h:new Float32Array(size),
  toe:new Float32Array(2*size),pebbles:new Float32Array(4*(38+8)*8)};
}
function buildTile(shore,k,tx,tz,work){
 const {h,d,wet}=work;
 const sample=(x,z)=>shore.sample(k,x,z,wet);
 const x=tx*2,z=tz*2,dry=k.y-k.depth,river=k.type==='river',step=k.k.startsWith('955206099:');
 const c=sample(x+1,z+1);
 if(!c&&!river&&!k.rings.some(r=>r.some(([u,v])=>Math.abs(u-x-1)<1.55&&Math.abs(v-z-1)<1.55))){
  if(!sample(x,z)&&!sample(x+2,z)&&!sample(x,z+2)&&!sample(x+2,z+2))return null;
 }
 
 let any=false;
 function rise(a){
  if(!a)return river?-.004:-.019;
  return (a.y-dry)*ease(.079,.23,a.distance)-.004*(1-ease(.05,.178,a.distance));
 }
 for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){
  const u=x+j*.125,v=z+i*.125,a=sample(u,v),q=i*row+j;
  d[q]=a?.distance??-1;h[q]=rise(a);
  any||=h[q]>.002;
 }
 if(!any)return null;
 const tile=work.spares.pop()||newTile();
 const {vertices,normals,colors,uv,indices,pebbles,toe}=tile;
 tile.h.set(h);
 let ni=0,nc=0,np=0;
 for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){
  const u=x+j*.125,v=z+i*.125,q=i*row+j;
  const n=q*3;vertices[n]=u;vertices[n+1]=dry+h[q];vertices[n+2]=v;
  uv[q*2]=u/2.2;uv[q*2+1]=-v/2.2;
  // Neighbouring tiles share the same normal at their common vertices.
  const sx=((j?h[q-1]:rise(sample(u-.125,v)))-(j<N?h[q+1]:rise(sample(u+.125,v))))*4;
  const sz=((i?h[q-row]:rise(sample(u,v-.125)))-(i<N?h[q+row]:rise(sample(u,v+.125))))*4;
  const inv=1/Math.sqrt(1+sx*sx+sz*sz);
  normals[n]=sx*inv;normals[n+1]=inv;normals[n+2]=sz*inv;
  const light=.63+.447*ease(.018,.074,h[q]),near=1-ease(.39,3.082,d[q]);
  if(river){
   // Feather the transition into the original bed under the river berm.
   const mix=ease(.001,.031,h[q]);
   colors[n]=1+(.9*light-1)*mix;colors[n+1]=1+(.948*light-1)*mix;colors[n+2]=1+(.835*light-.097*near-1)*mix;
   if(d[q]<0&&(i&&d[q-row]>=0||i<N&&d[q+row]>=0||j&&d[q-1]>=0||j<N&&d[q+1]>=0)){toe[nc++]=u;toe[nc++]=v;}
  }else{
   colors[n]=light*(step?1.093:1.02);colors[n+1]=light*(step?1.012:1.018);colors[n+2]=light*.847-.097*near;
  }
  if(j<N&&i<N){
   if(Math.max(h[q],h[q+row],h[q+1])>.001){indices[ni++]=q;indices[ni++]=q+row;indices[ni++]=q+1}
   if(Math.max(h[q+row],h[q+row+1],h[q+1])>.001){indices[ni++]=q+row;indices[ni++]=q+row+1;indices[ni++]=q+1}
  }
 }
 // Interpolate the actual triangle height at the centre of a stone. This
 // keeps half-buried grains in contact through small variations in relief.
 function add(u,v,r,seed,a,b){
  const fx=(u-x)*8,fz=(v-z)*8,U=Math.floor(fx),V=Math.floor(fz),i=V*row+U;
  if(Math.min(d[i],d[i+1],d[i+row],d[i+row+1])<.173)return;
  const s=fx-U,t=fz-V;
  const height=dry+(s+t<1?h[i]*(1-s-t)+h[i+1]*s+h[i+row]*t:
   h[i+row+1]*(s+t-1)+h[i+row]*(1-s)+h[i+1]*(1-t));
  const w=r*(.577+.371*a),thick=r*(.342+.338*b);
  pebbles[np++]=u;pebbles[np++]=height-thick*.13;pebbles[np++]=v;pebbles[np++]=r;
  pebbles[np++]=thick;pebbles[np++]=w;pebbles[np++]=seed*6.2831853;
  pebbles[np++]=Math.floor(random(Math.floor(u*58),Math.floor(v*58),222)*pigments.length);
 }
 for(let i=x;i<x+2;i++)for(let j=z;j<z+2;j++){
  const b=shore.rock(k,i,j);
  if(b){
   add(b.x,b.z,b.r,random(i,j,65),random(i,j,66),random(i,j,67));
   // Small neighbouring grains accumulate in the lee of larger cobbles.
   const drift=6.283*random(i,j,68),group=2+Math.floor(6*random(i,j,69));
   for(let a=0;a<group;a++){
    const s=75+a*7,theta=drift+a*2.39+random(i,j,s)*.42;
    const r=.009+.028*random(i,j,s+1)**1.9,dist=b.r*(1.16+.43*random(i,j,s+2))+r;
    const u=b.x+Math.cos(theta)*dist,v=b.z+Math.sin(theta)*dist;
    if(u>i&&u<i+1&&v>j&&v<j+1)add(u,v,r,random(i,j,s+3),random(i,j,s+4),random(i,j,s+5));
   }
  }
  const cloud=.377+.623*random(i,j,11),n=Math.round((river?38:29)*cloud);
  for(let t=0;t<n;t++){
   const s=370+t*10,u=i+random(i,j,s),v=j+random(i,j,s+1);
   if(random(i,j,s+3)<.2&&Math.sin(u*3.81+v*5.43)<0)continue;
   const r=.0083+.048*random(i,j,s+2)**3.73;
   if(b&&(u-b.x)**2+(v-b.z)**2<(b.r+r*.547)**2)continue;
   add(u,v,r,random(i,j,s+4),random(i,j,s+5),random(i,j,s+6));
  }
 }
 tile.ni=ni;tile.nc=nc;tile.np=np;
 return tile;
}


// Share a single greyscale texture for occlusion by stones and roots. Keep
// texels at fixed world spacing to avoid crawling when the local mesh moves.
function footprint(field,origin,x,z,a,b,angle,dark){
 const cs=Math.cos(angle),sn=Math.sin(angle),u=(x-origin.x)*px-.5,v=(z-origin.y)*px-.5;
 const r=Math.ceil(1.75*px*Math.max(a,b)),is=1/(a*px),it=1/(b*px);
 const x1=Math.max(0,Math.ceil(u-r)),x2=Math.min(width-1,Math.floor(u+r));
 const z1=Math.max(0,Math.ceil(v-r)),z2=Math.min(width-1,Math.floor(v+r));
 for(let i=z1;i<=z2;i++)for(let j=x1;j<=x2;j++){
  const s=((j-u)*cs-(i-v)*sn)*is,t=((j-u)*sn+(i-v)*cs)*it;
  const d=s*s+t*t;if(d>3.04)continue;
  const idx=i*width+j,value=255*(1-dark*(1-ease(.22,3.04,d)));
  if(value<field[idx])field[idx]=value;
 }
}
export function installBottom(args,shore,plants,beams){
 const {THREE:T,D,camera,U}=args;
 const original=D.mats.lakeBed;
 const beds=D.colliders.filter(c=>c.group==='bed'&&c.mesh?.material===original).map(c=>c.mesh);
 const field=new Uint8Array(width*width).fill(255),contact=new T.DataTexture(field,width,width,T.RedFormat);
 contact.minFilter=contact.magFilter=T.LinearFilter;contact.needsUpdate=true;
 const origin=new T.Vector2(),base=finish(args,contact,origin,'base',beams);
 for(const mesh of beds)mesh.material=base;
 const group=new T.Group();group.name='局部沉积物';shore.group.add(group);
 const max=88,cap=5200;
 const geom=new T.BufferGeometry(),attr=geom.attributes;
 function stream(array,n){
  return new T.BufferAttribute(array,n).setUsage(T.DynamicDrawUsage)
 }
 for(const [name,n]of Object.entries({position:3,normal:3,color:3,uv:2,bedRise:1})){
  geom.setAttribute(name,stream(new Float32Array(max*size*n),n));
 }
 const index=stream(new Uint16Array(max*N*N*6),1);
 geom.setIndex(index);geom.setDrawRange(0,0);
 const silt=new T.Mesh(geom,finish(args,contact,origin,'patch',beams));
 const worn=finish(args,contact,origin,'stone',beams);
 function batch(detail,capacity){
  const mesh=new T.InstancedMesh(roundedStone(T,detail),worn,capacity);
  mesh.count=0;
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  mesh.setColorAt(0,new T.Color());mesh.instanceColor.setUsage(T.DynamicDrawUsage);
  return mesh;
 }
 const stones=batch(1,cap),cobbles=batch(4,192);
 for(const o of [silt,stones,cobbles]){o.frustumCulled=false;o.receiveShadow=true;group.add(o)}
 group.visible=false;
 const matrix=new T.Matrix4(),scale=new T.Vector3(),tones=pigments.map(hex=>new T.Color(hex));
 const work={h:new Float32Array(size),d:new Float32Array(size),wet:{},spares:[]};
 const cache=new Map(),record=shore.basins.map((k,id)=>({k,id,roots:[]}));
 for(const b of plants?.beds||[])record.find(r=>r.k===b.k)?.roots.push(b);
 const stats={beds:beds.length,cells:0,stones:0,roots:0,builds:0,ms:0,peak:0};
 // Both consumers copy their data before the next cache lookup. A retired
 // tile can then be reused regardless of the lifetime of a Rapier collider.
 const tileKey=(id,tx,tz)=>id*1073741824+tx+tz*32768;
 function getTile(id,tx,tz){
  const key=tileKey(id,tx,tz);
  let tile=cache.get(key);
  if(tile===undefined){
   if(cache.size>=152){
    const old=cache.keys().next().value,retired=cache.get(old);
    if(retired)work.spares.push(retired);
    cache.delete(old);
   }
   tile=buildTile(shore,record[id].k,tx,tz,work);
  }else cache.delete(key);
  cache.set(key,tile);
  return tile;
 }
 function sync(a,count){
  if(!count)return;
  a.clearUpdateRanges();a.addUpdateRange(0,a.itemSize*count);a.needsUpdate=true;
 }
 let lastX=NaN,lastZ=NaN,lastY=-Infinity,active=true;
 function update(){
  if(!active)return;
  const {x,y,z}=camera.position,i=Math.floor(x*.5),j=Math.floor(z*.5);
  if(i===lastX&&j===lastZ&&Math.abs(y-lastY)<.98)return;
  lastX=i;lastZ=j;lastY=y;
  const left=(i-3)*2,top=(j-3)*2;
  const close=record.filter(({k})=>k.y+3.3>=y&&k.y-k.depth-.77<=y&&
    k.b.maxx>=left&&k.b.minx<=left+14&&k.b.maxz>=top&&k.b.minz<=top+14);
  group.visible=false;
  if(!close.length){stats.cells=stats.stones=stats.roots=0;return;}
  const start=performance.now();
  field.fill(255);origin.set(left,top);
  let vertices=0,indices=0,count=0,large=0,roots=0;
  const sun=U.sun.value;
  for(const {id,k,roots:clumps} of close){
   for(let tx=i-3;tx<=i+3;tx++)for(let tz=j-3;tz<=j+3;tz++){
    if(tx*2+2<k.b.minx||tz*2+2<k.b.minz||tx*2>k.b.maxx||tz*2>k.b.maxz)continue;
    const tile=getTile(id,tx,tz);
    if(!tile||vertices>=max*size)continue;
    attr.position.array.set(tile.vertices,vertices*3);
    attr.normal.array.set(tile.normals,vertices*3);
    attr.color.array.set(tile.colors,vertices*3);
    attr.uv.array.set(tile.uv,vertices*2);
    attr.bedRise.array.set(tile.h,vertices);
    for(let n=0;n<tile.ni;n++)index.array[indices++]=vertices+tile.indices[n];
    vertices+=size;
    for(let p=0;p<tile.nc;p+=2)footprint(field,origin,tile.toe[p],tile.toe[p+1],.167,.167,0,.4);
    const q=tile.pebbles;
    for(let n=0;n<tile.np&&count<cap;n+=8){
     const u=q[n],v=q[n+2],r=q[n+3],h=q[n+4],w=q[n+5],a=q[n+6];
     if((u-i*2-1)**2+(v-j*2-1)**2>44.2)continue;
     matrix.makeRotationY(a).scale(scale.set(r,h,w)).setPosition(u,q[n+1],v);
     if(r>.061&&large<192){cobbles.setMatrixAt(large,matrix);cobbles.setColorAt(large++,tones[q[n+7]])}
     else{stones.setMatrixAt(count,matrix);stones.setColorAt(count++,tones[q[n+7]])}
     footprint(field,origin,u-sun.x*h*.62,v-sun.z*h*.62,r+.002,w+.002,a,.574);
    }
   }
   for(const b of clumps){
    if(b.x<left-1||b.z<top-1||b.x>left+15||b.z>top+15)continue;
    for(const o of b.roots){
     const r=clamp(o.height*.29,.071,.164);
     footprint(field,origin,o.x,o.z,r,r,0,.389);roots++;
    }
   }
  }
  if(indices){
   group.visible=true;
   for(const a of Object.values(attr))sync(a,vertices);
   sync(index,indices);geom.setDrawRange(0,indices);
   sync(cobbles.instanceMatrix,large);sync(cobbles.instanceColor,large);cobbles.count=large;
   sync(stones.instanceMatrix,count);sync(stones.instanceColor,count);stones.count=count;
  }
  contact.needsUpdate=true;
  stats.cells=vertices/size;stats.stones=count+large;stats.cobbles=large;stats.roots=roots;
  stats.builds++;stats.ms=performance.now()-start;stats.peak=Math.max(stats.peak,stats.ms);
 }
 function enabled(v){
  if(v===active)return;
  active=v;lastX=NaN;
  for(const o of beds)o.material=v?base:original;
  group.visible=false;
 }
 return {group,stats,enabled,update,tileKey,getTile,cobble:cobbles.geometry};
}

