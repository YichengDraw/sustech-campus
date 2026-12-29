// Shared path coordinates. Miter each bend once so kerbs, pavers, rails and
// road lines meet at a common section even where the road changes width.
import {T, D, H, edges, lerp, col, rng, standard, configureTexture, addBox, landmarkGroup, signal} from '../../src/base.js';
import {rainFinish} from '../../second/rainskin.js';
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
  let [nx,ny]=({welcome:[20,40],road:[20,40],park:[4,13],deck:[2,26],walk:[6,12],wall:[6,10]})[type];
  return configureTexture(paintTexture(tag,640,640,(ctx,w,h)=>{
    const r=rng(710),W=w/nx,H=h/ny,wood=type==='deck',stone=type==='park'||type==='walk'||type==='wall';
    ctx.fillStyle=bump?'#32312d':wood?'#36251a':stone?'#736d5f':'#554944';
    ctx.fillRect(0,0,w,h);
    for(let j=0;j<ny;j++){
      for(let i=-1;i<nx;i++){
        const x=W*(i+(j%2)*.5)+r()*.316-.16,y=j*H+r()*.372-.186;
        const base=type==='welcome'?(j%10<2?[163,123,117]:[143,130,125])
          :type==='road'?(j%14<2?[92,87,86]:[130,85,75])
          :type==='park'?[203,184,156]:type==='walk'?[214,205,189]:type==='wall'?[191,185,177]:[148,88,61];
        const f=type==='welcome'?.901+.196*r():stone?.935+.107*r():.868+.232*r();
        const edge=wood?1.52:type==='park'?.62+.34*r():stone?.652:.357+.184*r();
        ctx.fillStyle=bump?'#dadada':'rgb('+base.map(c=>Math.round(c*f)).join(',')+')';
        ctx.fillRect(x+edge,y+edge,W-2*edge,H-2*edge);
        ctx.fillStyle=bump?'#828282':'rgba(26,23,19,.24)';
        ctx.fillRect(x+edge,y+H-edge-1,W-2*edge,1);
        ctx.fillStyle=bump?'#acacac':'rgba(255,246,209,.3)';
        ctx.fillRect(x+edge,y+edge,W-2*edge,.93);
        if(!wood&&r()<.531){
          const k=x+(r()<.5?edge:W-edge),v=y+H*(.39+r()*.551);
          ctx.fillStyle=bump?'#69645d':'rgba(49,44,36,.307)';
          ctx.beginPath();ctx.ellipse(k,v,(stone?1.378:.489)+.842*r(),r()*1.623+.338,.62,0,Math.PI*2);ctx.fill()
        }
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
      const x=(i/4)%w,y=Math.floor(i/4/w);
      const pore=r()<.019?(.519-r())*74:0;
      let a=(r()-.5)*(wood?15:stone?19:37)+pore;
      if(!bump&&type==='park')a+=1.61*Math.sin(.086*x+.258*y)+1.049*Math.cos(.243*y-.049*x);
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
    if(type!=='wall'){
      weatherStone(mat,type);
      const kind=type==='welcome'||type==='road'?'brick':type==='deck'?'wood':type==='park'?'granite':'slab';
      rainFinish(mat,{kind,shelter:0});
    }else D.updates.push(()=>{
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
    const c=tint(aged?0x988569:0xae925e,.92+r()*.125);
    s.quad(p(a,-.155,h),p(a,.155,h),p(w,.155,h),p(w,-.155,h),aged?0x7b6852:0x9e8151);
    s.quad(p(a+.003,-.153,h+.002),p(a+.003,.153,h+.002),p(w-.003,.153,h+.002),p(w-.003,-.153,h+.002),c);
    for(let z of [-.114,-.038,.038,.114]){
      const m=h+.0055;
      s.quad(p(a+.022,z-.016,m),p(a+.022,z+.016,m),p(w-.022,z+.016,m),p(w-.022,z-.016,m),aged?0xa68e6a:0xc4a36a);
      s.quad(p(a+.022,z-.019,h),p(a+.022,z-.016,m),p(w-.022,z-.016,m),p(w-.022,z-.019,h),aged?0x81634b:0xa17739);
      s.quad(p(a+.022,z+.016,m),p(a+.022,z+.019,h),p(w-.022,z+.019,h),p(w-.022,z+.016,m),aged?0x90745b:0xae7f4b);
    }
  });
  const stripe=D.mats.lakeTactile||rainFinish(standard('lakeTactile',0xffffff,.781,.009,{vertexColors:true,side:T.DoubleSide}),{kind:'brick',shelter:0});
  mesh(b,s,stripe,'盲道砖',false);
}

// Broad fading from service traffic, mineral grains and splash-darkened
// mortar. The surface normal follows the joint map only at short distances.
function weatherStone(mat,type){
 mat.customProgramCacheKey=()=> 'Yuehu-paving:'+type;
 mat.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{yxBoulders:{value:D.tex.pebble},yxWeather:{value:D.tex.concreteN}});
  s.vertexShader='varying vec3 yxPaving;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n yxPaving=position;');
  const wear=type==='welcome'?
   'vec2 yxSpan=yxPaving.xz-vec2(-99.654,-176.679);\n'+
   'float yxU=dot(yxSpan,vec2(-.36893,-.92946));\n'+
   'float yxV=dot(yxSpan,vec2(.92946,-.36893));\n'+
   'float yxEdge=smoothstep(1.552,2.34,abs(yxV)+.28*(yxVein-.581));\n'+
   'float yxWalk=1.-smoothstep(.25,1.11,abs(yxV-.293+sin(.317*yxU)*.14));\n'+
   'diffuseColor.rgb*=mix(vec3(1.0),vec3(.513,.591,.645),yxEdge*.781)*(1.+.063*yxWalk);\n':
   type==='park'?'diffuseColor.rgb*=1.+.147*(yxVein-.5)+.097*(yxGrain-.465);\n':'';
  s.fragmentShader='varying vec3 yxPaving;\nuniform sampler2D yxBoulders,yxWeather;\n'+s.fragmentShader
    .replace('#include <map_fragment>',
      '#include <map_fragment>\n'+
      'float yxDepth=length(cameraPosition-yxPaving);\n'+
      'float yxNear=1.-smoothstep(11.,47.,yxDepth);\n'+
      'vec2 yxS=mat2(.8,-.6,.6,.8)*yxPaving.xz;\n'+
      'float yxGrain=texture2D(yxBoulders,yxS*1.384).r;\n'+
      'vec3 yxSmall=texture2D(yxWeather,yxS*.448).rgb;\n'+
      'float yxVein=texture2D(yxWeather,yxPaving.xz*.0592).g;\n'+
      'float yxPits=1.-smoothstep(.341,.521,yxSmall.g*.573+yxVein*.301+yxGrain*.126);\n'+
      'float yxTone=.864+.195*yxSmall.r+.186*yxGrain-.081*yxPits;\n'+
      'diffuseColor.rgb*=clamp(yxTone,.717,1.144);\n'+wear)
    .replace('#include <roughnessmap_fragment>',
      'float yxPowder=.083*(yxGrain-.29)+.063*yxPits;\n'+
      '#include <roughnessmap_fragment>\n')
    .replace('#include <normal_fragment_maps>',
      'roughnessFactor=clamp(roughnessFactor*(.87+yxPowder),.067,.86);\nvec3 yxN=normal;\n#include <normal_fragment_maps>\n normal=normalize(mix(yxN,normal,.12+.82*yxNear));\n');
 }
}
