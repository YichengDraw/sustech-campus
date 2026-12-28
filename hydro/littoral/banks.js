// Soft edge visible at Yingxin Bridge (April 2022, station 566) and the
// eastern bank of Xin Lake (595). Keep raised bridges and lake levels.
// Each return tapers into the existing masonry so the dry route is intact.
import {T,D,H,PI,TAU,col,lerp,clamp,smooth,rng,standard,signal as U} from '../../src/base.js';
import {Soup,Batch,globe} from '../../src/geom.js';

function turfMaterial(){
 const m=standard('lakeSlope',0xffffff,.84,.013,{vertexColors:true,side:T.DoubleSide});
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{edgeDamp:U.wet,bankTurf:{value:D.tex.meadow},bankSoil:{value:D.tex.pebble}});
  s.vertexShader='varying vec3 turfPoint; varying float marginT;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n turfPoint=position; marginT=uv.y;');
  s.fragmentShader=`
   varying vec3 turfPoint; varying float marginT;
   uniform sampler2D bankTurf,bankSoil;
   uniform float edgeDamp;
  `+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float tideHeight=turfPoint.z< -400.?34.7:33.98;
   vec2 q=turfPoint.xz;
   vec2 slopeUV=mat2(.849,-.528,.528,.849)*q;
   vec3 turf=texture2D(bankTurf,q/3.6).rgb;
   vec3 mud=texture2D(bankSoil,slopeUV*.52).rgb;
   vec3 aggregate=texture2D(bankSoil,q*.891+turfPoint.y*.258).rgb;
   vec3 salt=texture2D(bankTurf,slopeUV*.136).rgb;
   float grain=smoothstep(.018,.245,aggregate.g);
   float vein=smoothstep(.013,.282,salt.g);
   float level=turfPoint.y-tideHeight+.046*(vein-.47)+.025*(grain-.41);
   float damp=1.-smoothstep(.012,.123+.12*vein,level);
   float grass=q.y> -251.?smoothstep(.011,.08+.059*vein,level):smoothstep(.034,.31+.135*vein,level);
   float wash=smoothstep(.21,.716,vein);
   vec3 soil=vec3(.084,.081,.048)*(.44+2.82*mud.g+1.031*grain);
   vec3 sod=vec3(.053,.094,.038)*clamp(vec3(.324)+turf*3.42+salt*1.21,.29,1.914);
   sod*=mix(vec3(.833,1.,1.012),vec3(1.013,1.028,.867),wash);
   // Use the lawn's metre-scale projection where the grass spills
   // over the lip. Damp silt becomes visible just above the water.
   float top=1.-smoothstep(.029,.613+.175*vein,marginT+.062*(grain-.6));
   float variegated=smoothstep(.047,.31,salt.r+salt.g);
   vec3 meadow=mix(vec3(.078,.108,.035),vec3(.124,.149,.049),variegated);
   meadow*=clamp(vec3(.585)+2.92*turf+salt*.74,.44,1.79);
   diffuseColor.rgb*=mix(mix(soil,sod,grass),meadow,.83*top);
   float sheen=max(damp*(1.-.74*top),(.77-.14*top)*edgeDamp);
   diffuseColor.rgb*=1.-.57*sheen;
   float lapping=1.-smoothstep(.003,.019,abs(level-.014));
   diffuseColor.rgb+=vec3(.016,.016,.007)*lapping;
  `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=clamp(.913-.391*sheen+.13*(grain-.49),.291,.954);');
 };
 m.customProgramCacheKey=()=> 'verge-subsoil';
 return m;
}

function foliage(){
 const m=standard('creekSedge',0xffffff,.785,0,{vertexColors:true,side:T.DoubleSide});
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{tideClock:U.time,bankWind:U.windDir,bankSpeed:U.wind10,bankWet:U.wet});
  s.vertexShader=`
   uniform float tideClock,bankSpeed;
   uniform vec2 bankWind;
  `+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   #ifdef USE_INSTANCING
    vec2 x=instanceMatrix[3].xz;
    float wave=sin(dot(x,vec2(1.94,.786))-.893*tideClock)+.44*sin(dot(x,vec2(2.673,1.923))-.749*tideClock);
    float bend=.13*sin(2.76*tideClock+dot(x,vec2(8.81,5.76)));
    transformed.xz+=position.y*position.y*vec2(.072*(wave+bend),.128*bend)*min(2.14,bankSpeed*.387);
   #endif
  `);
  s.fragmentShader='uniform float bankWet;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb*=1.-.4*bankWet;\n  totalEmissiveRadiance+=diffuseColor.rgb*.173;');
 };
 m.customProgramCacheKey=()=> 'green-bank-grass';
 return m;
}

function tuft(rand){
 const a=new Soup(),low=col(0xc4c4a3),mid=col(0xe7e7bd),tip=col(0xffffd3);
 for(let i=0;i<9;i++){
   const phi=i*2.4+rand()*.317,g=Math.cos(phi),s=Math.sin(phi);
   const x=(rand()-.5)*.61,z=(rand()-.5)*.61;
   const len=.49+.475*rand(),splay=.294+rand()*.361,w=.029+rand()*.056;
   function q(t,offset){
     let b=t*(.143+t*splay);
     return [x+g*b-s*w*offset,Math.sin(t*1.47)*len-.035,z+s*b+g*w*offset]
   }
   a.quad(q(0,-.55),q(0,.55),q(.39,.39),q(.39,-.39),low);
   a.quad(q(.39,-.39),q(.39,.39),q(.73,.29),q(.73,-.29),mid);
   a.tri(q(.73,-.29),q(.73,.29),q(1,0),tip)
 }
 return a.toGeo()
}

function makeEdge(body,detail,k,start,end,width,rand){
 const ring=k.rings[0],wm=k.y,hi=(x,z)=>Math.max(wm+.062,H(x,z)+.014);
 const unit=(dx,dz)=>{let d=Math.hypot(dx,dz)||1;return [dx/d,dz/d]};
 const axis=(i,j)=>unit(ring[j][0]-ring[i][0],ring[j][1]-ring[i][1]);
 const tang=i=>{let a=i>start?axis(i-1,i):axis(i,i+1),b=i<end?axis(i,i+1):a;
   const [x,z]=unit(a[0]+b[0],a[1]+b[1]),q=1/Math.max(.72,a[0]*x+a[1]*z);
   return [z*q,-x*q]
 };
 const profile=[[-.115,.997],[0,1],[.181,.946],[.457,.731],[.724,.383],[.898,.143],[1,0],[1.097,-.141],[1.34,-.326],[1.683,-.664],[1.794,-.945]];
 const strips=[];
 let total=0;
 for(let i=start;i<end;i++){
   let A=ring[i],B=ring[i+1],m=tang(i),n=tang(i+1),L=Math.hypot(A[0]-B[0],A[1]-B[1]);
   let steps=Math.ceil(L/.422);
   for(let j=0;j<=steps;j++){
     if(i!==start&&!j)continue;
     let t=j/steps;
     strips.push({u:total+L*t,x:lerp(A[0],B[0],t),z:lerp(A[1],B[1],t),nx:lerp(m[0],n[0],t),nz:lerp(m[1],n[1],t)})
   }
   total+=L
 }
 const at=(a,rise=0,amount=0)=>{
   let s=a.u,cap=smooth(.0,3.816,Math.min(s,total-s));
   const span=(.115+cap*(width-.115))*(1+.166*Math.sin(s*.543)+.064*Math.sin(1.513*s+1.34)+.031*Math.sin(4.17*s));
   const zoff=.016*Math.sin(s*5.31+6.4*amount)+.013*Math.sin(s*13.63-5.34*amount)+.009*Math.sin(s*18.291);
   const depth=hi(a.x,a.z)-wm;
   const shore=depth*rise+zoff*cap*smooth(.01,.328,amount);
   // The lawn bends below the water and ends on the actual bed. A
   // knee-high bank continued by its own height ended in mid-water,
   // leaving a ruler-straight, bright cutoff through the refracted mud.
   const lift=lerp(shore,-(k.depth??1.45)-.009,smooth(1.119,1.794,amount));
   const d=amount<0?-.104:amount*span;
   return [a.x+d*a.nx,wm+lift,a.z+d*a.nz]
 };
 const emit=tuft(rand),xin=k.k==='642817497',inlet=k.k==='7659064';
 const first=body.n.length;
 const blade=foliage();
 const rock=standard('lakePebble',0xffffff,.594,.017,{map:D.tex.pebble});
 let rows=[];
 for(let j=0;j<strips.length;j++){
   let s=strips[j],row=profile.map(([a,r])=>at(s,r,a));
   if(j){
     let previous=rows[j-1],prev=previous[0];
     for(let q=1;q<profile.length;q++){
       // The inward normal is the clockwise rotation of the arc tangent.
       const a=profile[q-1][0];
       body.quad(prev,row[q-1],row[q],previous[q],0xffffff,s.u-strips[j-1].u,profile[q][0]-a,strips[j-1].u,a);prev=previous[q]
     }
     const t=strips[j-1],b=Math.min(t.u,total-s.u);
     if(xin&&b>1.12) {
       // Separate clumps along the waterline in the 594 and 595 panoramas.
       const strength=Math.max(...[[3.6,3.2],[8.5,2.25],[14.4,3.62],[20.32,1.14],[23.9,1.53],[27.62,1.64],[31.45,1.45],[35.3,3.12],[42.85,3.52],[49.64,1.72]].map(([u,w])=>1.-Math.abs(s.u-u)/w));
       if(strength>0){
         const height=.545+.83*Math.sqrt(strength);
         for(let p=0;p<7;p++){
           const a=.18+.641*rand(),root=at(s,.816-a*.611,a),y=root[1]-.048;
           let h=height*(.62+.471*rand())*(a>.76?.52:1);
           const shade=col(rand()<.196?0x97955b:rand()<.39?0x84843e:0x5e8030).multiplyScalar(.72+.312*rand());
           detail.put(emit,blade,root[0]+.128*(rand()-.5),y,root[2]+.215*(rand()-.5),h*.657,h,h*.526,rand()*TAU,shade,false)
         }
       }
     }
     if(b>.168){
       for(let p=0;p<11;p++){
         let i=p===0?5:p>7?3+Math.floor(rand()*3):1+Math.floor(rand()*5),a=rand(),u=rand();
         const vertex=[0,1,2].map(h=>lerp(lerp(previous[i][h],previous[i+1][h],a),lerp(row[i][h],row[i+1][h],a),u));
         let [x,y,z]=vertex;
         if(y<wm+(inlet?.027:.055)||rand()<(inlet?.053:.185)&&p>1){
           const scale=.026+.131*rand()**2;
           if(y<wm+.25&&(!inlet||rand()<.117))detail.put(globe(6),rock,x,y-.017,z,scale,scale*(.47+rand()*.375),scale*.668,rand()*PI,rand()<.5?0xbfbaaa:0x849479,false);
           continue
         }
         const margin=clamp((y-wm)/(xin?.206:.82),0,1);
         const reeds=.5+.5*Math.sin(1.13*s.u+1.68*Math.sin(s.u*.346));
         const h=(.061+.079*rand())*(1+(inlet?.673:2.)*reeds*reeds*(1.-margin));
         const color=col(rand()<.423?0x648547:rand()<.542?0x67873b:0x899853).multiplyScalar(.647+.606*rand());
         detail.put(emit,blade,x,y-.027,z,h*.935,h,h*.91,rand()*TAU,color,false)
       }
     }
   }
   rows.push(row)
 }
 // Keep the surveyed vertices and collision triangles. The four
 // coincident normals once produced a rectangular patch at the waterline.
 const w=profile.length,acc=new Float32Array(w*rows.length*3);
 for(let pass=0;pass<2;pass++){
   let idx=first;
   for(let u=0;u<rows.length-1;u++)for(let v=0;v<w-1;v++){
    const k=u*w+v;
    for(let point of [k,k+w,k+w+1,k+1]){
      const base=3*point;
      if(!pass)for(let i=0;i<3;i++)acc[base+i]+=body.n[idx+i];
      else {
       const f=1/Math.max(1.e-9,Math.hypot(acc[base],acc[base+1],acc[base+2]));
       for(let i=0;i<3;i++)body.n[idx+i]=acc[base+i]*f
      }
      idx+=3
    }
   }
 }
 for(let j of [0,rows.length-1]){
   let r=rows[j];
   for(let i=3;i<r.length;i++)body.tri(r[1],r[i-1],r[i],0x888473)
 }
 return {id:k.k,start,end,total,width}
}

export function installBanks({D,scene,camera}){
 const body=new Soup(),detail=new Batch('贴水莎草',new T.Group(),84),rand=rng(44559);
 const basins=new Map(D.g.water.map(k=>[k.k,k]));
 const pieces=[];
 for(let [key,lo,hi,span]of [
   ['7659064',8,10,.738],['7659064',12,18,.769],['642817497',15,18,1.119]
 ]){
   const sheet=basins.get(key);if(!sheet)continue;
   pieces.push(makeEdge(body,detail,sheet,lo,hi,span,rand))
 }
 const mesh=body.toMesh(turfMaterial(),false);
 mesh.name='阅湖 · 心湖 · 临水坡岸';
 scene.add(mesh);
 D.colliders.push({mesh,group:'waterSlope'});
 detail.flush();scene.add(detail.group);
 const blades=detail.group.children;
 return {mesh,detail,pieces,update(){
  for(let blade of blades){
    const q=blade.boundingSphere;
    blade.visible=q.center.distanceToSquared(camera.position)<(q.radius+141)**2
  }
 }}
}
