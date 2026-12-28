// Parts use a shared forward axis +Z, with the ears and lids rotating locally.
export function shape(T,positions,indices,colors,uv) {
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  if(colors)g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(indices);g.computeVertexNormals();
  return g;
}
const TAU=Math.PI*2;
const sat=x=>Math.min(1,Math.max(0,x));
function unit(i){return Math.sin(i*78.7631+13.4267)*16713.191%1}
const mix=(a,b,t)=>a+(b-a)*t;
export function add(parent,T,g,m,shadow=false) {
  const a=new T.Mesh(g,m);parent.add(a);a.castShadow=shadow;a.receiveShadow=true;return a;
}

export function auricle(T,s,fur) {
  const pos=[],idx=[],colors=[],M=40,N=21;
  const base=new T.Color(fur), pink=new T.Color(0xaa6b65), ivory=new T.Color(0xead6bc);
  // Narrow tips with a rolled rim, open concha and a recessed inner surface.
  for(let j=0;j<=N;j++)for(let i=0;i<M;i++){
    const t=j/N,theta=TAU*i/M,u=Math.cos(theta),v=Math.sin(theta);
    const taper=Math.pow(1-t,.72),w=23.42*taper+.28;
    const rim=Math.exp(-15*(v-.39)*(v-.39));
    const x=8.71*t+w*u-2.03*Math.sin(1.1*t*Math.PI);
    const y=56.1*t-7.15*u*taper+3.4*v*taper;
    const fold=Math.exp(-.5*((t-.37)*11.)**2);
    const z=-4.8*t+taper*(v<0?15.15*v:2.4+7.5*rim-8.9*v-1.72*fold)-6.4*taper*u+3.9*t*t;
    pos.push(s*x,y,z);
    const col=base.clone();
    if(v>0){
      const lining=sat((v-.49)*2.94)*sat((1.012-t)*6.74)*sat((t-.12)*4.7);
      col.lerp(ivory,sat(.43+.46*unit(i+j*M))*.98).lerp(pink,lining);
      col.multiplyScalar(.84+.13*unit(i+j*M)+.19*t);
    }
    col.multiplyScalar((.91+.11*unit(i+j*M))*(v>.52 ? .55+.61*t:.996));
    colors.push(col.r,col.g,col.b);
    if(j<N){
      const l=j*M+i,r=j*M+(i+1)%M;
      if(s>0)idx.push(l,l+M,r,r,l+M,r+M);else idx.push(l,r,l+M,r,r+M,l+M);
    }
  }
  // Cream tufts sprout along the folded edges of each ear.
  let k=406193+s;
  const random=()=>(k=(Math.imul(k,1664525)+1013904223)>>>0)/4294967296;
  for(let i=0;i<510;i++){
    const edge=random()>.5?1:-1,t=.098+random()*.828,u=(.63+.35*random())*edge;
    const v=Math.sqrt(1-u*u),w=Math.pow(1-t,.72);
    const x=8.71*t+(23.42*w+.28)*u-2.03*Math.sin(1.1*t*Math.PI);
    const y=56.1*t-7.15*u*w+3.4*v*w;
    const z=-4.8*t+w*(2.4+7.5*Math.exp(-15*(v-.39)*(v-.39))-8.9*v)-6.4*w*u+3.9*t*t;
    const d=(.89+random()*.75)*(1.-.74*t),wide=.07+.23*random();
    const r=pos.length/3;
    pos.push(s*(x-wide),y,z-.1,s*(x+wide),y+.15,z+.44,s*(x-edge*d*(2.7+10.*random())),y+(1.7+12.*random())*d,z+3.6*d);
    const light=ivory.clone().lerp(base,.12+.67*random()).multiplyScalar(.61+.48*random());
    for(let a=0;a<3;a++)colors.push(light.r,light.g,light.b);
    if(s>0)idx.push(r,r+1,r+2);else idx.push(r,r+2,r+1);
  }
  return shape(T,pos,idx,colors);
}

function eyes(T,lineage,faceState) {
  const a=[],uv=[],ids=[];
  for(const s of [-1,1]){
    const b=a.length/3,M=52,N=9;
    for(let j=0;j<=N;j++)for(let i=0;i<M;i++){
      const t=j/N,theta=i*TAU/M,u=Math.cos(theta)*t,v=Math.sin(theta)*t;
      // The outer corner is higher than the tear duct. The cornea is convex.
      const x=21.7+u*11.21,y=5.8+u*1.69+v*(8.31-1.26*u*u);
      const z=43.02-3.22*u+4.51*(1.-t*t)-.42*v;
      a.push(s*x,y,z);uv.push(s*(u+2),v);
      if(j>0){
        const l=b+(j-1)*M+i,r=b+(j-1)*M+(i+1)%M;
        if(s>0)ids.push(l,l+M,r+M,l,r+M,r);else ids.push(l,r+M,l+M,l,r,r+M);
      }
    }
  }
  const mat=new T.MeshStandardMaterial({name:'校猫 · 眼睛',roughness:.32,metalness:0,envMapIntensity:.27});
  mat.onBeforeCompile=s=>{
    s.uniforms.expression=faceState;
    s.uniforms.tint={value:lineage};
    s.vertexShader='varying vec2 cornea;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n cornea=uv;');
    s.fragmentShader=`
    varying vec2 cornea;
    uniform vec4 expression;
    uniform float tint;
    vec3 catEye(vec2 st){
      float side=sign(st.x);st.x-=side*2.;
      vec2 q=vec2(st.x*1.206,st.y*(.99-.16*st.x*st.x));
      vec2 u=q-vec2(.129*expression.z-.093*side,.086*expression.w);
      float r=length(st),d=length(u);
      float lid=expression.x;
      float crease=st.y+lid*(.113-.099*st.x*st.x);
      float aperture=length(vec2(st.x,crease/max(.019,1.-lid)));
      float v=atan(u.y,u.x);
      float grain=sin(v*61.+d*7.5)+.62*sin(151.*v-4.*d)+.41*sin(274.*v+21.*d);
      vec3 base=vec3(.63,.633,.365);
      if(tint<.5)base=vec3(.589,.677,.531);
      if(tint>1.5)base=vec3(.624,.637,.396);
      if(tint>2.5)base=vec3(.514,.622,.395);
      vec3 iris=mix(vec3(.596,.466,.21),base,smoothstep(.21,.65,d));
      iris*=vec3(1.+.102*grain)*(.78+.29*smoothstep(.06,.48,d))*(1.-.38*st.y);
      iris=mix(iris,vec3(.831,.705,.427),.43*(1.-smoothstep(.0,.21,abs(d-.51-.035*grain))));
      iris=mix(iris,vec3(.089,.083,.04),smoothstep(.80,1.14,d));
      float dil=.155+expression.y*.668;
      float pupil=length(vec2(u.x/(dil*(1.-.29*abs(u.y))),u.y/(.71+.181*expression.y)));
      iris=mix(vec3(.028,.034,.028),iris,smoothstep(.956,1.05,pupil));
      float gleam=smoothstep(-.05,.48,st.y)*(.126+.043*st.x);
      iris+=vec3(.74,.83,.95)*gleam;
      float cap=distance(st,vec2(-.21,.312)),spark=distance(st,vec2(.028,.411));
      iris*=1.-.41*smoothstep(.28,.81,st.y);
      iris+=vec3(.82,.82,.79)*(1.-smoothstep(.026,.124,cap))+.44*(1.-smoothstep(.017,.061,spark));
      float pool=length((st-vec2(.16,-.619))*vec2(.91,2.7));
      iris+=vec3(.047,.062,.075)*(1.-smoothstep(.13,.61,pool));
      vec3 edge=vec3(.064,.044,.031);
      iris=mix(iris,edge,max(smoothstep(.81,.934,aperture),smoothstep(.82,.98,r)));
      iris=mix(iris,edge,smoothstep(.74,.86,lid));
      vec3 eyelid=tint<.5?vec3(.781,.528,.274):tint<2.5?vec3(.518,.439,.318):vec3(.197,.169,.141);
      eyelid*=.975+.061*sin(99.*st.x+35.*st.y)+.072*sin(179.*st.x+6.*st.y);
      float fold=smoothstep(.008,.075,(aperture-.919)*max(.019,1.-lid));
      eyelid*=.715+.19*max(0.,st.y)+.18*abs(st.x);
      return pow(mix(iris,eyelid,fold*smoothstep(.002,.24,lid)),vec3(2.2));
    }\n`+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb*=catEye(cornea);');
  };
  mat.customProgramCacheKey=()=> 'eco-cat-eye-v1';
  return [shape(T,a,ids,null,uv),mat];
}

function primitives(T){
  const pos=[],ids=[],cols=[];
  const color=v=>new T.Color(v);
  const push=(v,c)=>{pos.push(...v);cols.push(c.r,c.g,c.b)};
  function ball(x,y,z,rx,ry,rz,tint,roll=0,N=8,M=14){
    const base=pos.length/3,col=color(tint);
    for(let j=0;j<=N;j++)for(let i=0;i<M;i++){
      const a=i/M*TAU,b=Math.PI*j/N;
      const u=rx*Math.cos(a)*Math.sin(b),v=ry*Math.cos(b);
      push([x+u*Math.cos(roll)-v*Math.sin(roll),y+u*Math.sin(roll)+v*Math.cos(roll),z+rz*Math.sin(a)*Math.sin(b)],col);
      if(j>0){
        const l=base+(j-1)*M+i,r=base+(j-1)*M+(i+1)%M;
        ids.push(l,r,l+M,r,r+M,l+M);
      }
    }
  }
  function stroke(points,width,tint,taper=.13,S=4,N=9){
    const base=pos.length/3,c=color(tint);
    const q=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
    const dirs=q.computeFrenetFrames(N,false);
    for(let j=0;j<=N;j++){
      const p=q.getPointAt(j/N);
      for(let i=0;i<S;i++){
        const r=width*mix(1,taper,j/N),a=i*TAU/S;
        const v=p.clone().addScaledVector(dirs.normals[j],Math.cos(a)*r).addScaledVector(dirs.binormals[j],Math.sin(a)*r);
        push(v.toArray(),c);
        if(j>0){
          const l=base+(j-1)*S+i,m=base+(j-1)*S+(i+1)%S;
          ids.push(l,m,l+S,m,m+S,l+S);
        }
      }
    }
  }
  function leather(tint){
    // Smooth triangular nose with a shallow central groove.
    const M=36,base=pos.length/3,c=color(tint);
    const cross=[[-22.91,.4,.42,61.6],[-22.57,2.1,1.25,61.86],[-21.2,3.71,1.71,62.08],
      [-19.7,5.68,2.08,62.29],[-18.15,7.18,2.24,62.35],[-17.01,7.36,2.03,62.37],
      [-15.63,6.36,1.65,62.33],[-14.91,4.13,1.23,62.31],[-14.69,2.19,.91,62.16],[-14.84,.1,.1,61.61]];
    for(let j=0;j<cross.length;j++){
      const [y,w,h,z]=cross[j];
      for(let i=0;i<M;i++){
        const a=i*TAU/M,x=w*Math.cos(a);
        const d=z+h*Math.sin(a)-.31*Math.exp(-x*x*.556);
        const k=c.clone().multiplyScalar(.67+.05*j+.053*unit(i+M*j));
        push([x,y-.08*Math.abs(x),d],k);
        if(j>0){
          const l=base+(j-1)*M+i,m=base+(j-1)*M+(i+1)%M;
          ids.push(l,l+M,m,m,l+M,m+M);
        }
      }
    }
  }
  return {ball,stroke,leather,finish(){return shape(T,pos,ids,cols)}};
}

export function features(T,head,fur,lineage,state) {
  const fine=new T.Group();head.add(fine);
  const parts=new T.MeshStandardMaterial({name:'校猫 · 耳廓与触须',vertexColors:true,roughness:.74,side:T.DoubleSide});
  const m=primitives(T),ears=[];
  const eye=add(fine,T,...eyes(T,lineage,state));
  const orange=lineage===0,dark=lineage===3||lineage===4;
  const nose=orange?0xdc9a87:dark?0x5e4341:0xab705d;
  // Flattened nose with two folded nostrils and a tapered lower lobe.
  m.leather(nose);
  m.stroke([[0,-22.4,61.96],[0,-25.94,58.3],[0,-29.09,57.96],[0,-33.45,57.74]],.446,0x503022,.98);
  for(const s of [-1,1]){
    const ear=add(head,T,auricle(T,s,fur),parts,true);
    ear.position.set(s*31.7,19.5,4.4);ears.push(ear);
    m.ball(s*4.68,-18.24,63.85,2.06,.83,.68,0x492522,s*.51);
    m.ball(s*5.95,-17.55,63.63,1.37,.81,.56,0x42251e,s*.1);
    m.stroke([[0,-33.37,57.82],[s*3.72,-35.31,56.32],[s*9.41,-36.19,53.35],[s*14.16,-36.55,52.88],[s*17.76,-35.29,53.89]],.701,0x3f3126,.26,5,14);
    for(let k=0;k<13;k++){
      const j=k%5,i=k/5|0;
      const x=13+j*2.12+.71*i+.5*unit(k+s),y=-32.64+4.12*i+.51*j+.61*unit(k+6*s);
      const z=45.1+17.4*Math.sqrt(Math.max(.05,1-((x-11.74)/15.35)**2-((y+27.2)/13.)**2));
      const dx=unit(k+139*s),dy=unit(k+18*s),dz=unit(k+3*s);
      m.ball(s*x,y,z+.42,.51,.33,.31,dark?0x18140f:0x907e62,0,4,6);
      const L=76+15*dx+5*i;
      m.stroke([[s*x,y,z],[s*(x+14),y+(i-1)*3+dy,z+7.2],[s*(L*.66),y+6*(i-1)+6*dy,69+7*dz],[s*L,y-6+13*(i-1)+14*dy,53+16*dz]],.182+.045*unit(k+11),k===1?0x7e6b52:k%4===0?0xb39f88:0xe7ddcf,.061,4,8);
    }
    for(let k=0;k<4;k++)m.stroke([[s*(22+k*3),17,41],[s*(30+k*4),31,48],[s*(45+k*5),51-2.2*k,39-k*4]],.132,0xddd3b8,.08,4,6);
  }
  add(fine,T,m.finish(),parts);
  return {fine,ears,eye,parts};
}

export function pawPads(T,pose,furColor){
  const p=primitives(T),pad=furColor===0?0xb97064:0x513732;
  const paws=pose==='stand'?[[39,112],[48,-133]]:pose==='sit'?[[28,94],[66,18]]:[[43,144]];
  for(const s of [-1,1])for(const [x,z0] of paws){
    const z=z0+(pose==='loaf'?(s===1?6:25):0);
    p.ball(s*x,2.7,z,10.13,2.9,9.1,pad);
    for(let j=0;j<4;j++){
      const dx=j-1.5;
      p.ball(s*x+dx*8.2,1.6,z+16.3+(2.5-Math.abs(dx))*4.3,3.57,1.71,4.76,pad,0,5,8);
    }
  }
  return p.finish();
}

// The portrait of 老吴 on page 60 shows a dark collar and a small brass bell.
// The band follows a cross-section measured directly from our standing form.
export function bell(T,body,material) {
  const a=[],idx=[],cols=[],N=56;
  const stitch=new T.Color(0xac8152),leather=new T.Color(0x60332c);
  const band=[[-11,.1],[-10,1.94],[-9,2.06],[-8.4,2.18],[-2,2.26],[-1,2.21],[.4,1.77],[1.,.2]];
  for(let j=0;j<band.length;j++){
    const [v,h]=band[j];
    for(let i=0;i<N;i++){
      const sn=Math.sin(i*TAU/N),cs=Math.cos(i*TAU/N);
      const r=43.24-7.06*sn+5.82*sn*sn-v*(.204+.115*sn)+h;
      a.push(r*cs,252.-.743*r*sn+.669*v,176.+.669*r*sn+.743*v);
      const color=j===2||j===5?stitch:leather;
      cols.push(color.r,color.g,color.b);
      if(j>0){
        const l=(j-1)*N+i,m=(j-1)*N+(i+1)%N;
        idx.push(l,l+N,m,m,l+N,m+N);
      }
    }
  }
  add(body,T,shape(T,a,idx,cols),material);
  const m=primitives(T),brass=0xc78d3b;
  m.stroke([[-1,2,-1],[-3.2,1.4,1],[-2.9,-4.,3.6],[0,-5.2,3.6],[2.8,-4.,3.6],[3.2,1.4,1],[1,2,-1]],.87,0xe8c56f,1,6,14);
  m.ball(0,-12.4,5.5,8.55,8.97,8.32,brass,0,14,20);
  m.ball(0,-12.3,5.5,9.03,1.14,8.87,0xf4ba54,0,6,20);
  m.ball(0,-15.11,13.3,1.72,1.61,.63,0x39251b);
  m.stroke([[0,-15.11,13.3],[0,-19.3,10.95],[0,-21.6,5.7]],.65,0x523725,.8);
  const bead=add(body,T,m.finish(),new T.MeshStandardMaterial({name:'老吴 · 铜铃',vertexColors:true,roughness:.32,metalness:.49}));
  bead.position.set(8.,214.,202.42);
  return (t,lift,gait,breath)=>{
    bead.position.y=214+lift+breath;
    bead.rotation.z=.091+.1*Math.sin(t*1.13)+gait*.29*Math.cos(t*9.7);
    bead.rotation.x=-.21-.136*gait*Math.sin(t*8.15);
  };
}
