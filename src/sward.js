import {southPatch} from './floraEast.js';
import {lanePatch,lakeApron} from './floraLane.js';
import {T,V,D,H,TAU,rng,bytes,signal as U} from './base.js';

// A streaming lattice of rooted tufts. Each tier adds finer blades to the
// same terrain triangles. The world seed, never the camera, fixes position.
// Slots are disjoint, so blades do not change orientation at a tile boundary.
const tiers=[12,23,43],pitch=2,limit=108000,history=12;
const hash=x=>x-Math.floor(x);
// Timber and ceramic terraces above the old south pool contours.
// Exclude tuft anchors only. Woody cover grows along the retaining slope.
function poolTimber(x,z){
 if(x< -24.2||x>48.6||z< -275.8||z> -190.4)return false;
 const a=x-7.345,b=z+233.316;
 const u=.50512*a-.86305*b, v=.86305*a+.50512*b;
 return u> -35.1&&u<39.67&&v> -15.82&&v<24.4
}
// The 2022/04 entrance square matches administration.js, including
// the skew angle, curb reveal and a margin around the living trunk.
function administrationApron(x,z){
 if(x< -178.58||x> -165.97||z<334.94||z>347.84)return false;
 const dx=x+172.18,dz=z-343.76;
 const u=0.715120393*dx-0.699001305*dz,v=0.699001305*dx+0.715120393*dz;
 return u> -3.126&&u<6.35&&v> -5.78&&v<2.267&&Math.max(Math.abs(u),Math.abs(v))>.699
}
function exclusions(){
 if(!D.data['sward.bin'])return ()=>false;
 const body=bytes('sward.bin'),[x0,z0,res,W,H]=new Int32Array(body,0,5);
 const rows=new Uint32Array(body,20,H+1),run=new Uint16Array(body,24+H*4);
 delete D.data['sward.bin'];
 function overlap(j,x){
  let lo=rows[j]>>1,hi=rows[j+1]>>1;
  while(lo<hi){let m=(lo+hi)>>1;
   if(run[2*m+1]<x)lo=m+1;
   else if(run[2*m]>x+1)hi=m;
   else return true
  }
  return false
 }
 return (x,z)=>{
  let i=Math.floor((x-x0)*res),j=Math.floor((z-z0)*res);
  return i<0||i>=W||j<1||j>=H-1||overlap(j,i)||overlap(j-1,i)||overlap(j+1,i)
 }
}
const floorType={grass:1,lawn:2,forest:3};
function fieldCells(){
 let cache=new Map(),skip=exclusions();
 const scratch=new Float32Array(tiers.at(-1)**2*8);
 let edge=new Uint8Array(tiers.at(-1)**2);
 const layers=D.g.terrain.groups,keys=Object.keys(layers);
 let caps=[],n=0;
 for(let k of keys)caps.push(n+=3*layers[k]);
 const empty=new Float32Array(0),entries=new Map();
 let idx=D.land.indices,p=D.land.verts;
 function tile(i,k,l,step){
  let key=(k*32768+i)*3+l;
  let old=cache.get(key);if(old){old.frame=step;return old.data}
  const x=i*pitch,z=k*pitch,N=tiers[l];
  const list=D.surface(x+1,z+1,3);
  const rand=rng((Math.imul(i,91231323)^Math.imul(k,57161597)^Math.imul(l+1,11519))>>>0);
  let offset=0;
  edge.fill(0,0,N*N);
  if(list)for(let f of list){
   if(f>=idx.length)continue;
   let a=idx[f]*3,b=idx[f+1]*3,c=idx[f+2]*3;
   let ax=p[a]-x,bx=p[b]-x,cx=p[c]-x,az=p[a+2]-z,bz=p[b+2]-z,cz=p[c+2]-z;
   let X=Math.max(ax,bx,cx),x0=Math.min(ax,bx,cx),Z=Math.max(az,bz,cz),z0=Math.min(az,bz,cz);
   if(x0>=2||X<=0||z0>=2||Z<=0)continue;
   let m=0;while(m<caps.length&&f>=caps[m])m++;
   let kind=floorType[keys[m]];
   const edgeCell=keys[m]==='pave'&&x>=-32&&x<4&&z>=-427&&z< -385;
   const campusE=x>=-306&&x<=-288&&z>=269&&z<=285;
   if(edgeCell||campusE&&keys[m]==='pave')kind=1;
   if(!kind)continue;
   let ux=bx-ax,uz=bz-az,vx=cx-ax,vz=cz-az;
   let denom=ux*vz-uz*vx;
   if(Math.abs(denom)<.000002)continue;
   const dy1=p[b+1]-p[a+1],dy2=p[c+1]-p[a+1];
   if(Math.abs(uz*dy2-vz*dy1)+Math.abs(vx*dy1-ux*dy2)>Math.abs(denom)*1.4)continue;
   const s=Math.max(0,Math.floor(x0*N*.5)),end=Math.min(N,Math.ceil(X*N*.5));
   const q=Math.max(0,Math.floor(z0*N*.5)),finish=Math.min(N,Math.ceil(Z*N*.5));
   for(let h=q;h<finish;h++)for(let j=s;j<end;j++){
    const t=h*N+j;if(edge[t])continue;
    // A cell always proposes one point, even when several triangles intersect it.
    let seed=(Math.imul(t+7,73856093)^Math.imul(key,49871893))>>>0;
    seed=Math.imul(seed^(seed>>>16),0x7feb352d);
    seed=Math.imul(seed^(seed>>>15),0x846ca68b);seed^=seed>>>16;
    let xx=(j+.075+.85*(seed&65535)/65536)*2/N,zz=(h+.075+.85*(seed>>>16)/65536)*2/N;
    let dx=xx-ax,dz=zz-az;
    let U=(dx*vz-dz*vx)/denom,W=(ux*dz-uz*dx)/denom;
    if(U<0||W<0||U+W>1)continue;
    edge[t]=1;
    let y=p[a+1]+U*dy1+W*dy2;
    xx+=x;zz+=z;
    const r=rand(),u=rand();
    if(lakeApron(xx,zz)||poolTimber(xx,zz))continue;
    if(administrationApron(xx,zz))continue;
    // The brick bicycle bay in front of the field house, panorama 610.
    if(xx> -76&&xx< -66&&zz> -213&&zz< -199){const x=xx+60.947,z=zz+203.526,u=-.53227*x+.84658*z,v=-.84658*x-.53227*z;if(u> -1.97&&u<9.09&&v>8.479&&v<11.42)continue}
    // Grass stops at the outer rim of the paved electric shuttle bay.
    if(xx> -145.931&&xx< -128.33&&zz>265.76+.16697*(xx+180.69)-6.762+.0307*Math.max(0,xx+138.73)&&zz<268.99)continue;
    const campusPatch=campusE?southPatch(xx,zz):0;
    if(campusPatch<0||campusE&&keys[m]==='pave'&&!campusPatch)continue;
    if(campusPatch)y+=.045;
    else if(edgeCell){
      if(!lanePatch(xx,zz))continue;
      y+=.013
    }else if(skip(xx,zz))continue;
    const fertility=Math.sin(xx*1.61+zz*.68)+Math.sin(zz*3.841-xx*1.176)+
      Math.sin(zz*.413+xx*.37+Math.sin(zz*4.005))*.738;
    let height=kind===3?.153:kind===2?.047:.078;
    height*=Math.max(.27,1+.167*fertility)*(r*.711+.599);
    if(kind===3&&r<.208||fertility< -1.77&&u<.6)continue;
    // Neighbouring roots share a folded bed of dry straw. Individual
    // tufts still vary within each bed, even on the same triangle.
    const short=kind===2,lx=xx+48.861,lz=zz-124.45;
    const axp=.7838217*lx+.620986*lz,azp=.620986*lx-.7838217*lz;
    // The stone return and five-mast apron on Future Plaza, panorama 421.
    if(axp>164.37&&axp<174.443&&azp> -61.55&&azp< -25.73||
       axp>174.11&&axp<180.00&&azp> -53.8&&azp< -32.98)continue;
    const plaza=short?Math.min(1,Math.max(0,Math.min(axp+55,155-axp,azp+80,-6.9-azp)/6)):0;
    const dry=.52+.17*Math.sin(.671*xx-.226*zz+.4*fertility)+.14*Math.cos(zz*.43+.613*xx)+.16*Math.sin(zz*.25+xx*.18);
    // The convention centre letters stand in recently mown, trampled
    // grass. The edge runs along the freestanding letter support in
    // hall/src/33_portal.js and tapers off into the longer lawn.
    let traffic=0,shortCut=0;
    if(xx> -346&&xx< -299&&zz>432&&zz<471){
      const dhx=xx+316.91266,dhz=zz-458.484865;
      const along=-.686823*dhx-.726825*dhz,across=.726825*dhx-.686823*dhz;
      const close=Math.hypot(Math.max(0,Math.abs(along)-4.92),across+.071);
      shortCut=Math.max(0,Math.min(1,(11.93-close)/5.2));
      traffic=Math.max(0,Math.min(1,(1.454+.159*fertility-close)/1.203));
      height*=1.-shortCut*(.491+.071*r)-traffic*.151;
      if(close<.237||traffic>u*1.77)continue;
    }
    scratch[offset++]=xx;scratch[offset++]=y-(.0071-.0039*shortCut);scratch[offset++]=zz;scratch[offset++]=height;
    scratch[offset++]=rand()*TAU;scratch[offset++]=.749+.52*u+shortCut*(.297+.196*dry);
    scratch[offset++]=kind===3?-.46+.19*dry:(short?1:0)+Math.min(.981,.292*plaza+.19*shortCut+.226*traffic+.419*dry+rand()*.17+(r>.94?.281:0));scratch[offset++]=l+.902*r
   }
  }
  let result=offset?scratch.slice(0,offset):empty;
  cache.set(key,{data:result,frame:step});return result
 }
 return {tile,gc(step){
  if(cache.size>650)for(let [k,t] of cache)if(step-t.frame>3)cache.delete(k)
 }}
}
function stems(){
 let g=new T.InstancedBufferGeometry(),points=[],data=[],indices=[];
 for(let j=0;j<5;j++){
  let theta=j*2.39996323,s=.54+.458*hash(.554+j*.7188);
  let first=points.length/3;
  for(let [x,y,z]of [[-1,0,0],[1,0,0],[-.674,.59,.28],[.674,.59,.28],[.014,1,1]]){
   points.push(x,y,z);data.push(theta,s,j*.254)
  }
  for(let k of [0,1,2,2,1,3,2,3,4])indices.push(first+k);
 }
 const p=new T.Float32BufferAttribute(points,3),buffer=new T.InstancedInterleavedBuffer(new Float32Array(limit*8),8);
 buffer.setUsage(T.DynamicDrawUsage);
 g.setAttribute('position',p);
 g.setAttribute('normal',new T.Float32BufferAttribute(data,3));
 g.setAttribute('soil',new T.InterleavedBufferAttribute(buffer,4,0));
 g.setAttribute('tuft',new T.InterleavedBufferAttribute(buffer,4,4));
 g.setIndex(indices);g.instanceCount=0;
 return [g,buffer]
}
const header=`
attribute vec4 soil,tuft;
uniform vec3 radiusMix;
uniform vec4 tracks[12];
uniform vec2 bladeWind,travelled;
uniform sampler2D skyCut,groundColor;
uniform float tick,speedV,soak;
varying vec3 species;
varying float cavity;
`;
const bladeShape=`
 float u=position.y;
 vec3 spine=soil.xyz;
 float ring=length(cameraPosition-spine);
 float lod=tuft.w<1.?radiusMix.x:(tuft.w<2.?radiusMix.y:radiusMix.z);
 float fade=(1.-smoothstep(.53,1.,ring/lod))*(1.-soak*.074);
 if(fade<=0.){gl_Position=vec4(6.,3.,5.,1.);return;}
 float orientation=tuft.x+normal.x;
 vec2 forward=vec2(cos(orientation),sin(orientation)),edge=vec2(-forward.y,forward.x);
 float h=soil.w*fade*normal.y;
 float dry=tuft.z<0.?0.:fract(tuft.z);
 float prone=smoothstep(.097,.794,dry)*step(.982,normal.z);
 dry=clamp(dry+.36*prone-.14*soak,0.,1.);
 vec2 windPoint=spine.xz-travelled*.245;
 float front=.53+.289*sin(dot(windPoint,vec2(2.11,-.897))+.375*sin(tick))+.18*cos(dot(windPoint,vec2(.671,.812)));
 float wave=sin(dot(windPoint,vec2(7.931,1.048))+tuft.x*.38+tick*.8);
 float wind=smoothstep(0.,14.,speedV)*(.45+.68*front)+.016*wave*min(4.,speedV);
 vec2 bend=bladeWind*(wind+.023*sin(tick*5.13+orientation));
 float press=0.;
 if(ring<8.65){
   for(int k=0;k<12;k++){
    vec3 d=soil.xyz-tracks[k].xyz;
    float force=tracks[k].w*(1.-smoothstep(.003,.099,dot(d,d)));
    if(force>press){press=force;bend=mix(bend,d.xz*4.,force);}
   }
 }
 float lie=.26+.438*fract(orientation*.314)*normal.y+soak*.095;
 vec2 tilt=forward*(lie+1.41*prone)+bend*(1.-.71*prone);
 tilt+=edge*.19*sin(orientation*2.643+normal.x);
 vec2 root=forward*(.005+normal.z*.014);
 float width=soil.w*(tuft.z<-.15?.082:(tuft.z>1.?.058:.049))*(1.-.233*prone);
 width*=1.+.56*smoothstep(2.8,8.,ring);
 vec2 sprout=root+edge*position.x*width+tilt*h*position.z;
 float apex=h*(1.-.604*prone)*(1.-.751*press)*(1.-.26*min(1.,wind));
 vec3 transformed=spine+vec3(sprout.x,u*apex,sprout.y);
 vec3 objectNormal=normalize(vec3(-forward.x*.54+.15*position.x,1.,-forward.y*.54+.15*position.x));
 float field=texture2D(skyCut,(spine.xz-vec2(-1108.,-1748.))/vec2(2696.,2808.)).r;
 vec2 uv=vec2(soil.x,-soil.z)*.313;
 vec3 dye=texture2D(groundColor,uv).rgb;
 vec3 tip=mix(vec3(.139,.248,.052),vec3(.384,.287,.132),dry);
 tip*=1.+.081*step(1.,tuft.z);
 tip=mix(tip,vec3(.079,.127,.047),smoothstep(.17,.34,-tuft.z));
 float shade=(.62+.38*field)*tuft.y;
 species=mix(tip,tip*(.645+1.6*dye.g),.44)*shade;
 species*=mix(.529,1.267,u)*mix(1.,.763,soak);
 cavity=mix(.774,1.,u)*mix(.779,1.,field);
 float fadeTone=smoothstep(.32,.92,ring/lod);
 species=mix(species,mix(vec3(.142,.217,.049),vec3(.282,.211,.084),dry)*(.684+.36*tuft.y),fadeTone*.663);
`;
function straw(uniforms){
 const m=new T.MeshStandardMaterial({color:0xffffff,roughness:.846,side:T.DoubleSide,name:'草甸 · 叶鞘'});
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,uniforms);
  s.vertexShader=header+s.vertexShader.replace('#include <beginnormal_vertex>',bladeShape).replace('#include <begin_vertex>','');
  s.fragmentShader='uniform vec3 sunOnLeaf; varying vec3 species; varying float cavity;\n'+s.fragmentShader
   .replace('#include <color_fragment>','diffuseColor.rgb*=species;')
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n normal*=faceDirection;')
   .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
    reflectedLight.indirectDiffuse*=cavity;
    vec3 solar=mat3(viewMatrix)*sunOnLeaf;
    float transmit=pow(max(0.,dot(normalize(-vViewPosition),solar)),3.);
    reflectedLight.directSpecular*=.407;
    reflectedLight.indirectSpecular*=.224;
    reflectedLight.directDiffuse*=1.+vec3(.34,.395,.194)*cavity*(.285+transmit);
    
    reflectedLight.directDiffuse+=material.diffuseColor*.076*cavity*length(reflectedLight.directDiffuse);`)
 };
 m.customProgramCacheKey=()=>'sward-04';
 return m
}
export function sward(parent,climate){
 const lattice=fieldCells(),[g,buffer]=stems();
 const tracks=Array.from({length:history},()=>new T.Vector4(0,-500,0,0));
 const mix=new T.Vector3(),uniforms={sunOnLeaf:U.sun,tracks:{value:tracks},radiusMix:{value:mix},tick:U.time,bladeWind:U.windDir,
   travelled:U.windFlow,skyCut:{value:D.tex.skyCover},soak:U.wet,speedV:U.wind10,groundColor:{value:D.tex.meadow}};
 const mat=straw(uniforms),mesh=new T.Mesh(g,mat);
 mesh.name='近处草叶';mesh.frustumCulled=false;mesh.visible=false;mesh.receiveShadow=true;parent.add(mesh);
 let last=-1,lastZ=-1,lastQ=-1,frame=0,write=0;
 const lastFoot=V(0,-500,0);
 let monitor=D.turf={enabled:true,mesh,tracks,counts:[],time:0};
 D.updates.push((dt,t,cam)=>{
  const p=D.player,q=monitor.enabled?climate.quality:0;
  if(!q){mesh.visible=false;lastQ=-1;return}
  const C=cam.position,cellX=Math.floor(C.x),cellZ=Math.floor(C.z);
  const radius=q>=3?13:q===2?9.25:6;
  if(Math.abs(C.y-H(C.x,C.z))>radius+3){mesh.visible=false;lastQ=-1;return}
  for(let pt of tracks)pt.w*=Math.exp(-dt*1.34);
  if(p&&p.grounded&&!p.fly&&!p.bus&&p.feet.distanceToSquared(lastFoot)>.016){
    lastFoot.copy(p.feet);tracks[write].set(p.feet.x,p.feet.y,p.feet.z,p.bike?.66:1);
    write=(write+1)%history
  }
  if(last===cellX&&lastZ===cellZ&&lastQ===q)return;
  const now=performance.now();
  last=cellX;lastZ=cellZ;lastQ=q;frame++;
  let sizes=q>=3?[radius,6.64,2.814]:q===2?[radius,4.79,1.94]:[radius,2.87,1.42];
  mix.fromArray(sizes);
  let n=0;monitor.counts=[];
  for(let j=0;j<3;j++){
   let start=n,max=sizes[j]+2.2;
   for(let k=Math.floor((cellZ-max)/2);k<=(cellZ+max)/2;k++)
    for(let i=Math.floor((cellX-max)/2);i<=(cellX+max)/2;i++){
     if((i*2+.5-cellX)**2+(k*2+.5-cellZ)**2>max*max)continue;
     let parts=lattice.tile(i,k,j,frame);
     if(parts.length&&n+parts.length<=buffer.array.length){buffer.array.set(parts,n);n+=parts.length}
    }
   monitor.counts.push((n-start)/8);
  }
  buffer.clearUpdateRanges();buffer.addUpdateRange(0,n);
  mesh.visible=n>0;g.instanceCount=n/8;
  if(n>0)buffer.needsUpdate=true;
  lattice.gc(frame);monitor.time=performance.now()-now
 })
}

