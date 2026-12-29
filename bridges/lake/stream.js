// The lake terrain pipeline creates the same rings used for swimming and for
// reflection. Only shared cross sections are weirs. The shrub islands and banks
// inherit their final height directly from the terrain triangles.
import {D,H,T,TAU,edges,point,rng,standard,signal,nearestEdge,landmarkGroup,lerp} from '../../src/base.js';
import {Soup} from '../../src/geom.js';
import {garden} from './garden.js';
import {crestStone} from './crestStone.js';
import {pocketIslands} from '../../hydro/isles.js';
import {mesh,masonry,axis,tint,lerp3} from './kit.js';
const boundaries=[
  [1.27,[[-108.6,-182.3],[-113,-180.9],[-115.1,-179.6],[-119.7,-178.4]]],
  [1.42,[[-110.7,-185.1],[-116,-183.6],[-121.3,-180.9],[-126.7,-180.4]]],
  [1.62,[[-110.8,-178.1],[-115.7,-175.8],[-119,-174.8],[-124.5,-173.9]]],
  [1.51,[[-115.1,-169.8],[-119.8,-168.8],[-125.3,-169.2],[-129.7,-168.1]]],
  [1.57,[[-124,-178],[-130.6,-176.4],[-134.5,-174.2]]],
  [2.65,[[-168.7,-166.2],[-162.4,-164.2],[-157.1,-162.6],[-154.7,-160.3]]],
  [2.35,[[-151.3,-162.4],[-147.3,-160.6],[-145.8,-158.2],[-141.2,-156.6]]],
  [1.47,[[-136.4,-156.2],[-131.7,-155.1],[-128.3,-152.9]]]
];
function edgeKey([x,z],[X,Z]){
  return x<X||x===X&&z<Z?[x,z,X,Z].join():[X,Z,x,z].join();
}
function waterEdges(water){
  const borders=new Map(),sills=[];
  for(let k of water)for(let ring of k.rings)for(let e of edges(ring)){
    const key=edgeKey(e.p,e.q),m=borders.get(key);
    if(m){
      if(Math.abs(k.y-m.y)>.004)sills.push({...e,y:Math.max(k.y,m.y),base:Math.min(k.y,m.y)});
      borders.delete(key);
    }else borders.set(key,{...e,y:k.y});
  }
  // The main lake and the downstream basin already own the two end walls.
  for(let k of D.g.water)if(k.k==='7659064'||k.k==='921139427'){
    for(let ring of k.rings)for(let e of edges(ring)){
      const key=edgeKey(e.p,e.q),match=borders.get(key);
      if(match&&Math.abs(match.y-k.y)>.004)
        sills.push({...e,y:Math.max(match.y,k.y),base:Math.min(match.y,k.y),canal:true});
      borders.delete(key);
    }
  }
  return {borders:[...borders.values()],sills};
}
function banks(b,borders,r) {
  const stone=new Soup(),dark=new Soup();
  const bridge=D.g.roads.filter(o=>o.k==='974593019'||o.k==='533171019'||o.k==='974593017');
  for(let e of borders) {
    if(e.l<.014)continue;
    const n=Math.ceil(e.l/1.36);
    for(let i=0;i<n;i++){
      const u=e.l*i/n,v=e.l*(i+1)/n;
      const P=point(...e.p,e.a,u,0),Q=point(...e.p,e.a,v,0),M=point(...e.p,e.a,(u+v)/2,0);
      // The east landing of the round ecology platform covers this bank.
      // Keep the retaining face buried, and leave its stair tread free.
      const landing=e.y===29.06&&Math.abs(e.x+121.16)<.023&&M[1]>-143.42&&M[1]<-139.45;
      const near=landing||bridge.some(t=>nearestEdge(...M,t.pts).d<t.w/2+t.side+.19);
      const offset=landing?-.119:near?-.062:.035;
      const A=[P[0],Math.max(e.y+.052,H(...P)+offset),P[1]];
      const B=[Q[0],Math.max(e.y+.052,H(...Q)+offset),Q[1]];
      const bottom=[P[0],e.y+.028,P[1]],bottom2=[Q[0],e.y+.028,Q[1]];
      const C=tint(e.z>-112?0xc6c4b8:0xf3f0e8,.923+.087*r());
      const waterline=new Array(2);
      for(const [j,top] of [A,B].entries())waterline[j]=[top[0],Math.min(top[1]-.006,e.y+.082),top[2]];
      stone.quad(waterline[0],waterline[1],B,A,C,(v-u)/3,(A[1]-e.y)/3,u/3,.01);
      dark.quad(bottom,bottom2,waterline[1],waterline[0],0x797862);
      if(!near) {
        let d=e.z>-115?.177:.207;
        b.beam('white',A,B,.082,d,tint(e.z>-115?0xb4b3a8:0xdad4bd,.9+r()*.135));
        if((v-u)>.46) b.box('white',...A,.006,.083,d*.92,e.a,0x938772,false,false);
      }
    }
  }
  const wall=mesh(b,stone,masonry('wall'),'跌水花园 · 浅色石岸');
  if(wall)D.colliders.push({mesh:wall,group:'bank'});
  mesh(b,dark,standard('lake-moss',0xffffff,.91,.007,{vertexColors:true,side:T.DoubleSide}),'水位线',false);
}
function flowingWater(){
  // Short translucent runs are interrupted by the stone sill. During rain,
  // more of the crest carries water. The standard water surface remains visible.
  const mat=new T.ShaderMaterial({
    name:'台地溢水',uniforms:{wet:signal.wet,time:signal.time,night:signal.night,
      wave:{value:D.tex.concreteN}},transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
    vertexShader:`varying vec2 st;
      void main(){st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 st;
      uniform float wet,time,night;
      uniform sampler2D wave;
      void main(){
        vec2 uv=vec2(st.x*1.34,st.y*.37-time*.46);
        float p=texture2D(wave,uv).x;
        float q=texture2D(wave,uv*vec2(3.,.43)+vec2(.173,-time*.42)).y;
        float live=smoothstep(.455,.56,texture2D(wave,vec2(st.x*.23,.25)).x+wet*.096);
        float f=smoothstep(.62,1.,st.y)*.14+.11+smoothstep(.495,.562,p*.59+q*.41)*.49;
        vec3 rgb=mix(vec3(.25,.46,.42),vec3(.82,.96,.93),f);
        gl_FragColor=vec4(rgb*(1.-night*.85),(.14+wet*.37)*live+f*.38);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  return mat;
}
function crests(b,items,r){
  const falls=new Soup(),stone=crestStone(b);
  for(let e of items){
    if(e.l<.06)continue;
    const lower=e.z>-114;
    const rim=e.canal||e.z>-60?.027:lower?.084:.037;
    const h=e.y-e.base+rim+.18;
    if(!lower)stone.unit(e,rim,h);
    else{
      b.box('tint',e.x,e.y+rim-h*.5,e.z,e.l+.037,h,.105,e.a,0x563d2f,true);
      b.box('white',e.x,e.y+rim,e.z,e.l+.015,.035,.123,e.a,0x714e36,false,true)
    }
    if(lower||e.l<.66)continue;
    const dir=e.dx>0?1:-1;
    function spill(u,v,h){
      const [X,Z]=point(...e.p,e.a,u,dir*v);
      return [X,h,Z];
    }
    const width=Math.min(2.1,e.l*.74);
    const u=(e.l-width)*(.25+.5*r()),v=u+width;
    const stream=[
      [-.116,e.y+.006],[.11,e.y+.062],[.156,e.y+.023],[.199,e.y-.113],
      [.243,e.base+.019],[.324,e.base+.006]
    ];
    let last=0;
    for(let i=1;i<stream.length;i++){
      const [a,y]=stream[i-1],[c,Y]=stream[i];
      const ds=Math.hypot(c-a,Y-y);
      falls.quad(spill(u,a,y),spill(v,a,y),spill(v,c,Y),spill(u,c,Y),0xffffff,width,ds,e.x,last);
      last+=ds;
    }
  }
  stone.finish();
  if(falls.i.length){
    const obj=b.mesh(falls.toGeo(),flowingWater(),false,false);
    obj.name='上游水花';
    landmarkGroup(obj,-138,-149,120);
  }
}
function islands(b,r){
  const g=garden(b,[-137,-170],821,52,162);
  const planted=[];
  const hues=[0x97ad35,0x8fa338,0x839933,0x7b9433,0x608435,0x608133,0x789432];
  for(const [radius,line] of boundaries){
    const q=axis(line),base=hues[Math.floor(r()*hues.length)];
    for(let u=-.41;u<q.length+.55;u+=.52)for(let j=-radius+.44;j<radius-.16;j+=.48){
      const [x,z]=q.xy(u+.24*r(),j+(r()-.5)*.23);
      if(D.surface(x,z,2)||D.surface(x,z,1)==='pave')continue;
      if(planted.some(([X,Z])=>(x-X)**2+(z-Z)**2<.084))continue;
      planted.push([x,z]);
      const y=H(x,z),size=.26+.18*r();
      g.mound([x,y+.127,z],size+.104,.225+r()*.26,.387+r()*.094,q.at(u).a,tint(base,.73+.4*r()),4,0,true);
    }
  }
  // Fast canopy atlas from the main vegetation pass, with tripod supports
  // matching the young trees visible on the two upper islands.
  for(let [x,z,h,t] of [[-110.9,-181.55,6.64,1],[-115.45,-183.8,7.48,0],
    [-116.12,-175.72,8.3,1],[-123.34,-169.19,6.93,0],[-130.38,-176.15,8.6,3],
    [-156.03,-161.6,8.2,0],[-147.66,-160.59,7.35,1],[-133.08,-155.47,6.5,2],
    // Young trees flanking the stepped basin in the north bridge panorama.
    [-148.04,-80.38,5.74,1],[-145.75,-86.84,6.26,0],[-143.97,-93.56,5.74,1],[-142.33,-99.46,6.27,1],
    [-139.95,-80.19,6.13,3],[-138.47,-86.16,6.37,1],[-136.92,-92.42,5.74,1],
    [-134.98,-98.76,5.71,1],[-132.31,-105.22,6.41,1]]){
    if(D.surface(x,z,2)||D.surface(x,z,1)==='pave'||D.g.trees.some(([a,c])=>Math.hypot(x-a,z-c)<3))continue;
    (D.extraTrees??=[]).push([x,z,t,h,z>-116?.63:.91]);
    const y=H(x,z);
    const phase=TAU*r();
    for(let j=0;j<3;j++){
      const a=phase+j*TAU/3,R=z>-116?.744:.886,X=x+Math.cos(a)*R,Z=z+Math.sin(a)*R;
      b.rod('tint',[X,H(X,Z)+.06,Z],[x+.097*Math.cos(a),y+1.896,z+.097*Math.sin(a)],.034,0x284239,6);
    }
    b.disk('tint',x,y+1.84,z,.146,.142,0,0x344e42,9);
  }
  g.finish();
  // The lower hedge needs local distance culling at Yidan North Bridge.
  const hedge=garden(b,[-139,-92],797,50,140);
  for(let i=0;i<52;i++){
    let z=-79.25-i*.523;
    const x=(z>=-102?-141.50-(z+80)*.249:-136.02-(z+102)*.66)+.62;
    if(D.surface(x,z,2)||D.surface(x,z,1)==='pave')continue;
    hedge.mound([x,H(x,z)+.161,z],.509,.32+.112*r(),.53,0,tint(0x467332,.85+.5*r()),11,0,true);
  }
  hedge.finish();
}
export function stream(b){
  const water=D.g.water.filter(k=>k.k.startsWith('955206099:'));
  if(!water.length)return;
  const r=rng(790566),{borders,sills}=waterEdges(water);
  banks(b,borders,r);
  crests(b,sills,r);
  islands(b,r);pocketIslands(b);
}
