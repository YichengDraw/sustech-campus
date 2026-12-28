import {twigFlexion} from './floraLamina.js';
// Sessile dew on actual leaf triangles. The three footprint vertices are
// displaced with the same stem and shoot motion used by twigDetail. Sampling
// the displaced triangle (rather than bending the centroid alone) keeps a
// millimetre-scale cap in contact when a gust folds a leaflet.
import {T,D,V,rng,signal as U,smooth,clamp} from './base.js';
import {air,windCode} from './floraWind.js';
import {readSky} from './dome.js';
const capacity=2048;
export function dewSites(g,kind){
 const panel=g.attributes.leafPanel.array,p=g.attributes.position.array,col=g.attributes.color.array;
 const r=rng(5072633+kind*417),sites=[];
 const strips=g.userData.strips,delta=g.attributes.closeShape?.array;
 let strip=0;
 for(let i=0;i<panel.length;i+=4){
    if(panel[i]!==0||panel[i+1]!==0||panel[i+2]!==85)continue;
    const record=strips?.[strip++];
    const w=record?record.width:panel[i+4]===255?1:2,rows=record?record.R:w===1?3:6,W=record?record.W:w;
    const stride=W+1,first=i>>2;
    const n=(w===1?1:2)+(r()<.361?1:0);
    for(let j=0;j<n;j++){
       const a=j===0?(.557+.36*r()):.183+.541*r();
       const half=w===1?0:(Math.floor(r()*2)+j)%2;
       const row=Math.min(rows-1,Math.floor(a*rows)),t=a*rows-row;
       const u=(half+.286+.451*r())*W/w,q=u%1,base=first+row*stride+Math.floor(u);
       // Indexed strip order in forest/sprig.cpp.
       let ids;
       // The element sequence gives the exact two diagonals of this panel.
       const A=base,B=base+1,C=base+stride,F=C+1;
       ids=t>=q?[[A,1-t],[C,t-q],[F,q]]:[[F,t],[B,q-t],[A,1-q]];
       const tap=ids.map(([idx,v])=>[p[3*idx],p[3*idx+1],p[3*idx+2],v,...(delta?[delta[3*idx],delta[3*idx+1],delta[3*idx+2]]:[])]);
       const pos=[0,0,0],tone=[0,0,0];
       for(const [index,f] of ids)for(let k=0;k<3;k++){
          pos[k]+=p[3*index+k]*f;tone[k]+=col[3*index+k]*f
       }
       const size=(j===0?.00116+.001341*r()**1.74:.000278+.000904*r()**1.51)*(w===1?.72:1.);
       sites.push({tap,pos,tone,size,age:r(),shape:r()})
    }
 }
 return sites
}
const vertex=windCode+twigFlexion+`
 attribute vec4 dewA,dewB,dewC;
 attribute vec4 dewFlex,treeRoot;
 attribute vec4 dewGauge;
 uniform float leafWater;
 varying vec3 worldDrop,normalDrop,leafDrop,surfaceDrop,beadLocal;
 varying vec2 fadeDrop;
 vec3 contactPoint(vec3 q){
   float t=q.y;
   q=twigSpring(q,dewFlex,dewGauge.w);
   vec3 src=(instanceMatrix*vec4(q,1.)).xyz;
   return src+windShift(treeRoot,src,1.,t,dewFlex.z);
 }
 void main(){
   vec3 p=contactPoint(dewA.xyz),q=contactPoint(dewB.xyz),t=contactPoint(dewC.xyz);
   vec3 centre=p*dewA.w+q*dewB.w+t*dewC.w;
   vec3 axis=normalize(cross(q-p,t-p)+vec3(0.,.000000001,0.));
   axis*=dewGauge.z;
   float growth=smoothstep(dewGauge.y*.616+.014,dewGauge.y*.615+.339,leafWater);
   float radius=dewGauge.x*(.316+.684*sqrt(leafWater))*growth;
   float squeeze=.171+.291*growth;
   float normalHeight=dot(axis,position);
   vec3 bend=position+axis*(.143-squeeze*normalHeight);
   beadLocal=bend;worldDrop=centre+bend*radius;
   surfaceDrop=axis;
   normalDrop=normalize(position+axis*normalHeight*squeeze/(1.-squeeze));
   leafDrop=instanceColor;
   float rangeM=length(centre-cameraPosition);
   float span=radius*projectionMatrix[1][1]/max(.001,rangeM);
   fadeDrop=vec2(growth,smoothstep(.00044,.001354,span));
   gl_Position=projectionMatrix*viewMatrix*vec4(worldDrop,1.);
 }
`;
const fragment=readSky+`
 varying vec3 worldDrop,normalDrop,leafDrop,surfaceDrop,beadLocal;
 varying vec2 fadeDrop;
 uniform float leafWater,skyDew,stormDew;
 uniform vec3 hazeDew;
 #ifdef DEW_COARSE
 uniform highp sampler2DShadow campusDepth;
 uniform mat4 campusSun;
 #endif
 float daylightDew(vec3 p){
  #ifdef DEW_COARSE
    vec3 uv=(campusSun*vec4(p+.065*solarRay,1.)).xyz;
    vec2 border=min(uv.xy,1.-uv.xy);
    if(min(border.x,border.y)>.0)return texture(campusDepth,uv-vec3(0.,0.,.000004));
  #endif
    return 1.;
 }
 void main(){
   float visibility=fadeDrop.x*fadeDrop.y;
   if(visibility<.004)discard;
   vec3 N=normalize(normalDrop);
   vec3 eye=normalize(cameraPosition-worldDrop);
   vec3 beam=reflect(-eye,N);
   float facing=clamp(dot(N,eye),0.,1.);
   float F=.020373+.979627*pow(1.-facing,5.);
   vec3 sunSky=molecularSky(beam);
   float horizon=smoothstep(-.266,.13,beam.y);
   vec3 nearModel=mix(leafDrop*.321,hazeDew*.487,.147);
   vec3 field=mix(nearModel,mix(sunSky,hazeDew,.17+.59*stormDew),horizon)*max(.012,skyDew);
   float open=daylightDew(worldDrop);
   vec3 stand=normalize(surfaceDrop);
   // Refract the ray into the cap (n_water=1.333). Intersect it with
   // the underlying lamina in bead radii. The image is compressed at
   // the apex, stretched and brighter along the curved meniscus.
   vec3 inWater=refract(-eye,N,.75019);
   float extent=max(.0,dot(beadLocal,stand));
   vec3 image=beadLocal+inWater*(extent/max(.12,-dot(stand,inWater)));
   float radius2=dot(image,image);
   float focus=1.-smoothstep(.15,.99,radius2);
   float arc=exp(-49.*(facing-.378)*(facing-.378));
   float cameraSun=max(.0,-dot(eye,solarRay));
   float sidebeam=smoothstep(.81,.992,cameraSun);
   float exposure=skyDew*(1.-stormDew*.867);
   float azimuth=clamp(.5+.5*dot(beam,solarRay),0.,1.);
   float caustic=arc*smoothstep(.284,.938,azimuth)*(.071+.929*open);
   vec3 pigment=leafDrop*(.314+.612*skyDew);
   vec3 sunlight=vec3(.139,.21,.018)*(.813+.619*abs(dot(stand,solarRay)))+leafDrop*.322;
   float glaze=smoothstep(-.101,.32,dot(stand,eye));
   vec3 refractLeaf=mix(pigment,sunlight,sidebeam*exposure)*(.597+.531*focus+.618*caustic);
   refractLeaf*=mix(.63,1.,glaze);
   vec3 tint=mix(refractLeaf,field,min(.967,F+.049+.064*horizon));
   // Bound the solar disk integral by the projected pixel footprint.
   float apparent=length(fwidth(beam))*.284;
   float sigma=.00035+apparent*apparent;
   float core=exp(-dot(beam-solarRay,beam-solarRay)/sigma);
   vec3 glint=solarIrradiance*core*open*(.0134/sigma)*(.861+.207*horizon);
   vec3 colour=tint+glint;
   colour+=vec3(1.,.948,.813)*exposure*(.124*arc+.828*caustic);
   float alpha=(.641+.331*F+.103*horizon+.219*caustic)*visibility;
   gl_FragColor=vec4(colour,clamp(alpha,.001,.98));
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }
`;
export function dewLens(group){
 const geom=new T.SphereGeometry(1,12,8);
 const attr=(name,n)=>{
   const a=new T.InstancedBufferAttribute(new Float32Array(capacity*n),n);
   a.setUsage(T.DynamicDrawUsage);geom.setAttribute(name,a);return a
 };
 const pa=attr('dewA',4),pb=attr('dewB',4),pc=attr('dewC',4);
 const flex=attr('dewFlex',4),roots=attr('treeRoot',4),gauge=attr('dewGauge',4);
 const uniforms={...air,leafWater:U.wet,skyDew:U.sky,stormDew:U.cloud,hazeDew:U.haze};
 const mat=new T.ShaderMaterial({transparent:true,depthTest:true,depthWrite:false,
   uniforms,vertexShader:vertex,fragmentShader:fragment});
 const object=new T.InstancedMesh(geom,mat,capacity);
 object.name='叶尖凝露 · 水珠';object.instanceMatrix.setUsage(T.DynamicDrawUsage);
 object.count=0;object.frustumCulled=false;object.visible=false;group.add(object);
 
 let active=false,armed=false,flow=[],nflow=0,accepted=0,p=V(),a=V(),b=V(),t=V(),n=V(),tone=new T.Color(),gain=.0,cone=.0;
 const origin=V(),look=V();
 const enable=climate=>{
    if(armed)return;
    if(!climate?.air?.uniforms)return;
    Object.assign(uniforms,climate.air.uniforms);
    if(D.sunCoverage?.uniforms){
       Object.assign(uniforms,D.sunCoverage.uniforms);mat.defines={DEW_COARSE:1}
    }
    armed=true
 };
 function begin(camera,climate){
    const gate=U.wet.value>.021&&climate.quality>=2;
    if(gate)enable(climate);
    const changed=active!==(gate&&armed);
    active=gate&&armed;
    object.visible=active&&object.count>0;
    return changed
 }
 function refresh(camera,climate){
    flow.length=nflow=accepted=0;
    origin.copy(camera.position);camera.getWorldDirection(look);
    const view=Math.tan(camera.fov*Math.PI/360)/Math.max(.01,camera.zoom);
    cone=Math.cos(Math.atan(view*Math.hypot(camera.aspect,1.))+.043);
    gain=1/view;
    if(!active)object.count=0
 }
 function add(suite,index,matrix,colour,dist){
    if(!active)return;
    if(gain<3.&&dist>2.96)return;
    const e=matrix.elements,scale=clamp(Math.hypot(e[4],e[5],e[6]),.51,1.227);
    for(const site of suite.sites){
      const range=p.fromArray(site.pos).applyMatrix4(matrix).sub(origin).length();
      if(range<.039||p.dot(look)<cone*range-.011)continue;
      const radius=site.size*scale,angle=gain*radius/range;
      if(angle<.000438)continue;
      const alignment=p.dot(look)/range,off=Math.max(.0,cone-alignment);
      const rank=angle*.97/(1.+.861*off*gain*gain);
      accepted++;
      if(nflow>=capacity&&rank<=flow[0].rank)continue;
      const current=nflow<capacity?{}:flow[0];
      current.site=site;current.suite=suite;current.index=index;current.radius=radius;current.rank=rank;
      // Keep a min-heap of the strongest projected highlights. At close
      // focus, a dense canopy sends over a hundred thousand sites through
      // this loop, but only the accepted subset needs matrices or sorting.
      if(nflow<capacity){
        let i=nflow++;
        while(i>0){
           const j=(i-1)>>1;
           if(flow[j].rank<=rank)break;
           flow[i]=flow[j];i=j
        }
        flow[i]=current
      }else{
        let i=0;
        while(i*2+1<nflow){
          let j=2*i+1;
          if(j+1<nflow&&flow[j+1].rank<flow[j].rank)j++;
          if(rank<=flow[j].rank)break;
          flow[i]=flow[j];i=j
        }
        flow[i]=current
      }
    }
 }
 const m=new T.Matrix4(),rgb=new T.Color();
 const contact=(attr,i,point,x)=>{
    if(x===0){attr.setXYZW(i,point[0],point[1],point[2],point[3]);return}
    attr.setXYZW(i,point[0]+x*point[4],point[1]+x*point[5],point[2]+x*point[6],point[3])
 };
 function finish(){
    if(!active){object.visible=false;if(__DEV__)D.dewInfo=null;return}
    const count=nflow;
    for(let i=0;i<count;i++){
       const {site,index,radius,suite}=flow[i],[A,B,C]=site.tap;
       suite.o.getMatrixAt(index,m);
       const matrix=m;
      // Orient once from the resting leaf, keeping the upper surface through
      // gusts instead of abruptly swapping the water from one side to another.
      a.fromArray(A).applyMatrix4(matrix);
      b.fromArray(B).applyMatrix4(matrix).sub(a);
      t.fromArray(C).applyMatrix4(matrix).sub(a);
      const sense=n.crossVectors(b,t).y>=0?1:-1;
       const row=index*4;
       const magnify=suite.weight?.array[index*2]||0;
       contact(pa,i,A,magnify);contact(pb,i,B,magnify);contact(pc,i,C,magnify);
       flex.array.set(suite.flex.array.subarray(row,row+4),i*4);
       roots.array.set(suite.root.array.subarray(row,row+4),i*4);
       gauge.setXYZW(i,radius,site.age,sense,magnify);
       suite.o.getColorAt(index,rgb);
       object.setMatrixAt(i,m);object.setColorAt(i,rgb.multiply(tone.fromArray(site.tone)))
    }
    object.count=count;object.visible=count>0;
    if(count)for(const a of [pa,pb,pc,flex,roots,gauge,object.instanceMatrix,object.instanceColor]){
       a.clearUpdateRanges();a.addUpdateRange(0,count*a.itemSize);a.needsUpdate=true
    }
    if(__DEV__)D.dewInfo={count,available:accepted}
 }
 return {begin,refresh,add,finish}
}
