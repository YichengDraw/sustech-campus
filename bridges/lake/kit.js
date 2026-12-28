// Shared path coordinates. Miter each bend once so kerbs, pavers, rails and
// road lines meet at a common section even where the road changes width.
import {T, D, H, edges, lerp, col, rng, standard, configureTexture, addBox, landmarkGroup, signal} from '../../src/base.js';
import {Soup, paintTexture} from '../../src/geom.js';
export const tint = (color,r)=>col(color).multiplyScalar(r);
export const lerp3=(p,q,t)=>p.map((v,i)=>lerp(v,q[i],t));
export function axis(pts) {
  const spans=[...edges(pts,false)],stations=[0],offsets=[];
  for (const e of spans) {
    const prev=spans[e.i-1]||e;
    const f=1/(1+prev.dx*e.dx+prev.dz*e.dz);
    offsets.push([-(e.dz+prev.dz)*f,(e.dx+prev.dx)*f]);
    e.start=stations.at(-1);
    stations.push(e.start+e.l);
  }
  const last=spans.at(-1), length=stations.at(-1);
  offsets.push([-last.dz,last.dx]);
  const at=u=>spans.find(e=>u<=e.start+e.l+1e-6)||last;
  function xy(u,v=0) {
    const e=at(u),s=u-e.start,t=s/e.l,i=e.i;
    return [e.p[0]+e.dx*s+lerp(offsets[i][0],offsets[i+1][0],t)*v,
      e.p[1]+e.dz*s+lerp(offsets[i][1],offsets[i+1][1],t)*v];
  }
  function p(u,v=0,h=0) {const [x,z]=xy(u,v);return [x,H(x,z)+h,z]}
  function parts(start,end,step,f) {
    let prev=start;
    for (const u of [...stations.filter(x=>x>start+.001&&x<end-.001),end]) {
      const n=Math.max(1,Math.ceil((u-prev)/step));
      for(let k=0;k<n;k++)f(lerp(prev,u,k/n),lerp(prev,u,(k+1)/n));
      prev=u;
    }
  }
  function ribbon(s,a,b,left,right,h,c,repeat=1,step=1.35) {
    const val=(u,n)=>typeof n==='number'?n:n(u),edge=(u,t)=>p(u,lerp(val(u,left),val(u,right),t),val(u,h));
    // A bridge can have a shallow crown or join a cross-sloping hillside.
    // Sample across the width so the underlying paving never cuts through.
    const width=val(a,right)-val(a,left),cols=Math.max(1,Math.ceil(Math.abs(width)/.44));
    parts(a,b,step,(u,w)=>{
      let A=edge(u,0),D=edge(w,0);
      for(let i=0;i<cols;i++){
        const B=edge(u,(i+1)/cols),C=edge(w,(i+1)/cols);
        s.quad(A,B,C,D,c,width/repeat/cols,(w-u)/repeat,width/repeat*i/cols,u/repeat);
        A=B;D=C;
      }
    });
  }
  return {length,stations,xy,at,p,parts,ribbon};
}

export function barrier(A,B,h,d=.18,group='rail'){
  let x=B[0]-A[0],z=B[2]-A[2];
  addBox((A[0]+B[0])/2,(A[1]+B[1]+h)*.5,(A[2]+B[2])*.5,
    Math.hypot(x,z)+.015,h+Math.abs(B[1]-A[1]),d,Math.atan2(-z,x),{group});
}

export function mesh(b,s,m,name,cast=true,far=0,center) {
  if(!s.i.length)return;
  let obj=s.toMesh(m,cast);
  obj.name=name;
  if(far)landmarkGroup(obj,...center,far);
  b.group.add(obj);
  return obj;
}

// Surface tiles in actual metre units. Bump and diffuse use the same stagger,
// with per-paver colour and small sandy highlights along the chamfered edges.
function paverTexture(type,bump){
  const tag='lake-'+type+(bump?'-height':'');
  let [nx,ny]=({welcome:[20,40],road:[20,40],park:[5,10],deck:[2,26],walk:[6,12],wall:[6,10]})[type];
  return configureTexture(paintTexture(tag,640,640,(ctx,w,h)=>{
    const r=rng(710),W=w/nx,H=h/ny,wood=type==='deck',stone=type==='park'||type==='walk'||type==='wall';
    ctx.fillStyle=bump?'#222':wood?'#36251a':stone?'#948e80':'#595044';
    ctx.fillRect(0,0,w,h);
    for(let j=0;j<ny;j++){
      for(let i=-1;i<nx;i++){
        const x=W*(i+(j%2)*.5),y=j*H;
        const base=type==='welcome'?(j%10<2?[162,130,117]:[148,136,123])
          :type==='road'?(j%14<2?[106,102,97]:[143,91,79])
          :type==='park'?[213,194,164]:type==='walk'?[214,205,189]:type==='wall'?[191,185,177]:[148,88,61];
        const f=type==='welcome'?.935+.137*r():stone?.907+.131*r():.81+.297*r();
        const edge=wood?1.6:stone?.64:type==='welcome'?.362:.45;
        ctx.fillStyle=bump?'#dedede':'rgb('+base.map(c=>Math.round(c*f)).join(',')+')';
        ctx.fillRect(x+edge,y+edge,W-2*edge,H-2*edge);
        ctx.fillStyle=bump?'#828282':'rgba(26,23,19,.24)';
        ctx.fillRect(x+edge,y+H-edge-1,W-2*edge,1);
        ctx.fillStyle=bump?'#acacac':'rgba(255,246,209,.3)';
        ctx.fillRect(x+edge,y+edge,W-2*edge,.9);
        if(wood){
          for(let k=0;k<8;k++){
            ctx.fillStyle=k%2?'rgba(247,195,168,.12)':'rgba(71,24,17,.22)';
            ctx.fillRect(x+2,y+2+k*(H-4)/8,W-4,.65);
          }
          for(let end of [6,W-6])for(let t of [5,H-5]){
            ctx.fillStyle=bump?'#6d6d6d':'#4d392e';ctx.fillRect(x+end,y+t,1.8,1.8)
          }
        }
      }
    }
    const pic=ctx.getImageData(0,0,w,h),buf=pic.data;
    for(let i=0;i<buf.length;i+=4){
      let a=(r()-.5)*(wood?17:stone?29:34);
      buf[i]+=a;buf[i+1]+=a;buf[i+2]+=a;
    }
    ctx.putImageData(pic,0,0);
  },bump),!bump);
}
export function masonry(type){
  const k='lake-'+type;
  if(!D.mats[k]){
    const mat=standard(k,0xffffff,.86,.015,{side:T.DoubleSide,vertexColors:true,
    map:paverTexture(type,false),bumpMap:paverTexture(type,true),bumpScale:type==='deck'?.0021:type==='welcome'?.00118:.0029});
    if(type==='welcome') weatherStone(mat);
    D.updates.push(()=>{
      mat.color.setScalar(1-.24*signal.wet.value);
      mat.roughness=.86-.28*signal.wet.value;
    });
  }
  return D.mats[k];
}

export function tiles(b,axis,start,end,left,right,h,type,name,repeat=4,step=.97) {
  const s=new Soup();
  axis.ribbon(s,start,end,left,right,h,0xffffff,repeat,step);
  mesh(b,s,masonry(type),name,false);
}

export function tactile(b,path,start,end,v,height,aged=false) {
  // Raised bars, .30 m square walking tiles. A shallow groove between tiles
  // and a dark lower course keep the relief visible under cloudy lighting.
  const s=new Soup();
  const p=(u,vv,y)=>path.p(u,v(u)+vv,y);
  const r=rng(911);
  path.parts(start,end,.305,(a,w)=>{
    const h=typeof height==='function'?height((a+w)/2):height;
    const c=tint(aged?0xa08a69:0xc99c55,.92+r()*.125);
    s.quad(p(a,-.155,h),p(a,.155,h),p(w,.155,h),p(w,-.155,h),aged?0x867458:0xb28c49);
    s.quad(p(a+.003,-.153,h+.002),p(a+.003,.153,h+.002),p(w-.003,.153,h+.002),p(w-.003,-.153,h+.002),c);
    for(let z of [-.114,-.038,.038,.114]){
      const m=h+.0055;
      s.quad(p(a+.022,z-.016,m),p(a+.022,z+.016,m),p(w-.022,z+.016,m),p(w-.022,z-.016,m),aged?0xb19b78:0xeabb70);
      s.quad(p(a+.022,z-.019,h),p(a+.022,z-.016,m),p(w-.022,z-.016,m),p(w-.022,z-.019,h),aged?0x81634b:0xa17739);
      s.quad(p(a+.022,z+.016,m),p(a+.022,z+.019,h),p(w-.022,z+.019,h),p(w-.022,z+.016,m),aged?0x90745b:0xae7f4b);
    }
  });
  mesh(b,s,'white','盲道砖',false);
}

// Washed aggregate and patchy rain build-up on the entrance bridge.
function weatherStone(mat){
 mat.customProgramCacheKey=()=> 'yingxin-granite';
 mat.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{paverWet:signal.wet,paverPebble:{value:D.tex.pebble},paverTone:{value:D.tex.concreteN}});
  shader.vertexShader='varying vec3 granitePoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n granitePoint=position;');
  shader.fragmentShader='varying vec3 granitePoint;uniform sampler2D paverPebble,paverTone;uniform float paverWet;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec2 paverPoint=granitePoint.xz;
   vec3 fine=texture2D(paverPebble,paverPoint*1.728).rgb;
   float dull=texture2D(paverTone,paverPoint*.296).g;
   float cloud=texture2D(paverTone,paverPoint*.0801).b;
   float basin=smoothstep(.398,.579,dull*.62+cloud*.38);
   float damp=clamp((1.36-.78*basin)*paverWet,0.,1.);
   diffuseColor.rgb*=clamp(vec3(.543)+fine*.528+.544*dull+.18*cloud,vec3(.724),vec3(1.216))*(1.-.158*damp);
  `).replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(.742-.56*damp+.152*(fine.g-.3),.137,.824);
  `)
 }
}
