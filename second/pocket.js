import {signal} from '../src/base.js';
import {rand} from '../science/kit.js';
export function pocketGarden(k){
 k.zone2('二教 · 下沉草庭',23.98,20.9,67,g=>{
  k.fx.push(bed(k,g))
 },-1.9,31.8)
}
// The front and right faces of panorama 15 share one focal point.
// Positions below intersect its view rays with the floor level estimated from the plans.
function bed(k,g){
 const T=k.T,R=rand(120571),range=(lo,hi)=>lo+R()*(hi-lo),tau=Math.PI*2;
 const V=(...xyz)=>new T.Vector3(...xyz),rgb=(c,p=1)=>new T.Color(c).multiplyScalar(p);
 const step=(x,z,r,h=0)=>V(Math.cos(x)*r,h,Math.sin(x)*r).add(z);
 function data(){
  const pos=[],idx=[],col=[],uv=[],flex=[];
  function point(v,c,a,b,t=0){
   pos.push(v.x,v.y,v.z);col.push(c.r,c.g,c.b);uv.push(a,b);flex.push(t);
   return flex.length-1
  }
  function done(){
   const b=new T.BufferGeometry(),add=(key,v,n)=>b.setAttribute(key,new T.Float32BufferAttribute(v,n));
   add('position',pos,3);add('color',col,3);add('uv',uv,2);add('freeEnd',flex,1);
   b.setIndex(idx);b.computeVertexNormals();b.computeBoundingSphere();return b
  }
  return {point,idx,done}
 }
 const wood=data(),green=data(),cover=data(),detail=rand(402735);
 const roots=[[30.658,16.322,.935],[27.799,22.049,1.103],[33.119,23.701,.814],
   [16.191,16.686,.543],[18.505,22.699,1.164],[23.155,17.521,.49]];
 const sat=u=>Math.min(1,Math.max(0,u));
 // The stone curb on the west side is higher than the carpet. Keep the
 // curb and walking surface fixed, varying only the top of the vegetation.
 function bedField(x,z){
  const edge=Math.min(x-12.482,35.858-x,z-14.285,27.446-z);
  const low=Math.sin(.833*x+.925*z)*Math.sin(1.053*x-.793*z);
  const ridge=Math.sin(3.978*x+z*.616)*Math.sin(2.88*z-.483*x)+.44*Math.sin(4.63*z+3.473*x);
  const fleck=Math.sin(x*15.3-z*6.18)*Math.cos(z*9.01+x*.921);
  const bank=sat(1.91*(13.018-x)),dry=sat(1.48*(13.28-x)+.35*low+.21*ridge+.077*fleck);
  const relief=.043+.017*low+.011*ridge+.008*fleck;
  const y=.197+sat(edge*3)*relief+bank*.096;
  let shade=.94;
  for(const [u,v,r]of roots){
   const d=((x-u)**2+(z-v)**2)/(r*r);
   if(d<4)shade*=1.-.861*Math.exp(-1.46*d);
  }
  // More skylight reaches the open corner opposite the camera in VR 15.
  const sky=2.126-1.62*sat((z-15.58)*.122)+.18*low+.258*ridge;
  const value=sky*shade*(.893+.124*fleck+.21*ridge)*(1-.254*sat(1-2*edge));
  return {value,dry,y,relief,shade}
 }
 function shoot(a,b,r0,r1,c,n=6,base=0){
  const d=b.clone().sub(a).normalize(),u=V(Math.abs(d.z)>.932?1:0,0,Math.abs(d.z)>.932?0:1).cross(d).normalize();
  const v=d.clone().cross(u);
  for(let j=0;j<=n;j++){
   const ang=base+j*tau/n,t=u.clone().multiplyScalar(Math.cos(ang)).addScaledVector(v,Math.sin(ang));
   const f=.77+.31*Math.abs(Math.sin(ang*5.1+.42*a.y));
   const root=wood.point(a.clone().addScaledVector(t,r0),c.clone().multiplyScalar(f*.72),j/n,a.y*.53);
   wood.point(b.clone().addScaledVector(t,r1),c.clone().multiplyScalar(f),j/n,b.y*.53);
   if(j)wood.idx.push(root-2,root,root+1,root+1,root-1,root-2)
  }
 }
 // Folded costapalmate leaves. A short undivided base becomes separate
 // tapering strips, each with a midrib and its own drooping end.
 function palm(x,z,H,dia,phase){
  const trunk=.786*H,stem=t=>V(x+.033*Math.sin(t*4+phase),.147+trunk*t,z+.031*Math.sin(t*2.6+phase));
  let root=stem(0);
  for(let i=0;i<53;i++){
   const u=(i+1)/53,p=stem(u),rad=.094+.051*Math.pow(1-u,6)+.029*u*u+.008*R();
   shoot(root,p,rad*(i%2?.997:1.062),rad+.006,rgb(i>29?0x34241b:0x493726,range(.43,1.21)),12,i*.022);
   const tip=p.clone();tip.y-=range(.012,.025);
   shoot(tip,p,rad+.009,rad+.009,rgb(i%6?0x302619:0x79654a,.65),12,i*.06);
   root=p
  }
  // Attached stubs and older cut leaf bases gather immediately below
  // the crown. Stagger their ends instead of repeating horizontal rings.
  for(let j=0;j<128;j++){
   const u=.101+.833*detail(),phi=j*2.39996;
   const rad=.093+.04*Math.pow(1-u,6)+.034*u*u;
   const top=step(phi,stem(u),rad+.018+.05*u*u*detail());
   const foot=step(phi-.031,stem(u),rad-.012,-.089-.117*detail());
   shoot(foot,top,.033+.028*u,.016+.019*detail(),rgb(detail()<.81?0x422a19:0x755433,.382+detail()*.447),4,phi)
  }
  for(let j=0;j<37;j++){
   const theta=phase+j*2.39996,t=j/36,p=t<.78?.139:.183;
   const a=step(theta,root,p+R()*.062,-.248-t*.754),b=step(theta,root,.129,-.055-t*.898);
   shoot(a,b,.05,.061,rgb(R()<.4?0x664627:0x291912),5,theta)
  }
  for(let j=0;j<24;j++){
   const phi=phase+j*2.39996+range(-.11,.11),t=j/23;
   const lower=H<5.8&&j<4,aged=j<2;
   const up=-.205+t*1.179+range(-.217,.229),radius=dia*range(.808,1.088);
   const along=V(Math.cos(phi),0,Math.sin(phi)),across=V(-along.z,0,along.x);
   // The older, lower fronds emerge from the shaft itself. Sample
   // its curved centreline at their actual height, including the lean.
   const startY=root.y-.199+.194*t-(lower?.528:0);
   const start=stem((startY-.147)/trunk).addScaledVector(along,.071);
   const petiole=radius*range(.35,.453),length=radius*range(.55,.7);
   const wrist=start.clone().addScaledVector(along,petiole*Math.cos(up));wrist.y+=petiole*Math.sin(up)-(lower?.128:0);
   shoot(start,wrist,.032,.012,rgb(aged?0x857042:0x8e9243),5,phi);
   const lift=up-.13,spread=range(.749,1.123),count=18+(R()*6|0);
   const blade=rgb(aged?(j===1?0xb08d44:0x686729):[0x496321,0x6a7d24,0xa4ad3e,0x405b1d][j%4],(.674+.57*t)*range(.742,1.331));
   function leafPoint(i,u,h,shade,bend=0,bias=0){
    const a=(i/count*2-1)*spread,alongLen=Math.cos(a)*u*length;
    const v=wrist.clone().addScaledVector(along,alongLen*Math.cos(lift)).addScaledVector(across,Math.sin(a)*u*length);
    v.y+=alongLen*Math.sin(lift)+h+(.086+.117*t)*Math.sin(u*3.14)-(.263-t*.19+Math.abs(a)*.142+bend)*u*u;
    return green.point(v,blade.clone().multiplyScalar(shade),u,(i%1)+bias,u*u*.061)
   }
   for(let n=0;n<count;n++){
    const cut=range(.49,.762),L=range(.802,1.086),dip=range(.026,.26);
    const p=leafPoint(n,0,.001,.228);
    leafPoint(n,cut,-.009,.87);leafPoint(n+.5,cut,.029,1.368);leafPoint(n+1,cut,-.009,.78,0,.97);
    leafPoint(n+.172,L*.867,-.012,1.01,.53*dip);
    leafPoint(n+.51,L*.892,.005,1.32,.53*dip);
    leafPoint(n+.843,L*.879,-.01,.812,.53*dip,0);
    leafPoint(n+range(.29,.76),L,-.031,1.06,dip);
    const K=green.idx;
    K.push(p,p+1,p+2,p,p+2,p+3,p+1,p+4,p+5,p+1,p+5,p+2,p+2,p+5,p+6,p+2,p+6,p+3,p+4,p+7,p+5,p+5,p+7,p+6)
   }
  }
 }
 palm(30.658,16.322,6.08,1.633,.489);
 palm(27.799,22.049,5.494,1.56,2.774);
 // The single deciduous tree beside the far landing has a narrow crown.
 function young(x,z,h){
  const foot=V(x,.183,z),bark=rgb(0x745a3e);
  let a=foot;
  for(let i=1;i<=13;i++){
   const t=i/13,c=step(t*6.5,foot,.052*t,h*t);
   shoot(a,c,.011+.052*(1.-t),.008+.05*(1.-t),bark,7,i*.43);
   if(i>3){
    for(let j=0;j<3;j++){
     const r=i*2.381+j*2.09+.27*R(),L=.68*(Math.sin((t-.19)*3.441)+.6)*range(.63,.96);
     const main=step(r,c,L,.311+R()*.433);
     shoot(c,main,.019*(1.38-t),.006,bark,5,r);
     for(let b=0;b<4;b++){
      const toward=r+(b%2?1:-1)*range(.31,2.132),branch=main.clone().lerp(c,.197*b);
      const tip=step(toward,branch,.208+R()*.199,.16+R()*.23);
      shoot(branch,tip,.006,.002,bark,4,toward);
      for(let l=0;l<16;l++){
       const bearing=toward+l*2.4+range(-.217,.217),anchor=branch.clone().lerp(tip,(l+.75)*.063);
       const end=step(bearing,anchor,range(.152,.313),range(-.111,.098));
       const axis=V(-Math.sin(bearing),0,Math.cos(bearing)),mid=anchor.clone().lerp(end,.46);
       mid.y+=.014;
       const tint=rgb([0x81a840,0x779530,0x63943a,0x677727][l%4],range(.72,1.456));
       const f=green.point(anchor,tint.clone().multiplyScalar(.62),0,.5,0);
       green.point(mid.clone().addScaledVector(axis,.081),tint,.46,1,.011);
       green.point(mid.clone().add(V(0,.014,0)),tint.clone().multiplyScalar(1.23),.46,.5,.012);
       green.point(mid.clone().addScaledVector(axis,-.072),tint,.46,0,.011);
       green.point(end,tint.clone().multiplyScalar(.84),1,.5,.026);
       green.idx.push(f,f+1,f+2,f,f+2,f+3,f+1,f+4,f+2,f+2,f+4,f+3);
      }
     }
    }
   }
   a=c;
  }
 }
 young(33.119,23.701,5.97);
 // Woody secondary tips around the three thin stems in the foreground.
 function spray(x,z,h,r){
  const foot=V(x,.188,z);
  const upright=z<21;
  shoot(foot,V(x,upright?1.33:.36,z),upright?.039:.057,upright?.013:.033,rgb(0x463525,.51),7);
  for(let a=0;a<18;a++){
   const ang=a*2.4+R()*.635,tail=V(x,(upright?.638:.201)+R()*(upright?.613:.061),z);
   const top=step(ang,foot,r*range(.26,.829),h*range(upright?.52:.36,.907));
   const elbow=tail.clone().lerp(top,upright?.471:.335);elbow.x+=range(-.097,.056);elbow.z+=range(-.082,.039);
   shoot(tail,elbow,.014,.008,rgb(0x493421,.57),4,ang);
   shoot(elbow,top,.008,.002,rgb(0x503220,.577),4,ang);
   for(let i=0;i<5;i++){
    const bearing=ang+(i%2?-1:1)*range(.5,2.64);
    const base=elbow.clone().lerp(top,range(.06,1)),tip=step(bearing,base,range(.105,.293),range(.061,.324));
    shoot(base,tip,.0043,.0017,rgb(0x5b3a23,.435),3);
    const face=rgb([0x4a5522,0x586329,0x46461e,0x323a17,0x817231][i],range(.395,1.084));
    for(let j=0;j<7;j++){
     const az=j*2.399+bearing,start=base.clone().lerp(tip,.113+j*.144);
     const t=step(az,start,range(.069,.133),range(-.042,.063));
     const u=V(Math.sin(az)*.025,0,-Math.cos(az)*.025);
     const mid=t.clone().lerp(start,.453);mid.y+=.012;
     const l=green.point(start,face,0,.5);
     green.point(mid.clone().add(u),face,.56,0,.003);
     green.point(mid.clone().sub(u),face,.56,1,.003);
     green.point(t,face.clone().multiplyScalar(1.26),1,.5,.008);
     green.idx.push(l,l+1,l+2,l+2,l+1,l+3)
    }
   }
  }
 }
 spray(16.191,16.686,2.77,.744);
 spray(18.505,22.699,2.421,.975);
 spray(23.155,17.521,2.219,.688);
 // Small fragments and seed heads along the shaded western drainage edge.
 for(let j=0;j<464;j++){
  const p=V(range(12.162,12.459),.312,range(14.396,27.468)),c=rgb([0x50311e,0x78612a,0x59391b,0x977553,0x887152][j%5],.82);
  const a=range(0,tau),l=range(.027,.087);
  const q=wood.point(p.clone().add(V(0,range(.003,.021),0)),c,.5,.5);
  for(let b=0;b<5;b++){
   wood.point(step(a+b*tau/5,p,l*range(.41,1.15),-.002),c.clone().multiplyScalar(.534),b*.25,1);
   wood.idx.push(q,q+1+b,q+1+(b+1)%5)
  }
 }
 // The surface beneath the blades shares the branch batch. Low, irregular
 // raised patches are aligned to the same field as each tuft's root.
 {
  const X=97,Z=54;
  for(let j=0;j<=Z;j++)for(let i=0;i<=X;i++){
   const x=12.478+(35.868-12.478)*i/X,z=14.278+(27.449-14.278)*j/Z;
   const v=bedField(x,z);
   const c=rgb(0x40511a).lerp(rgb(0x806430),v.dry).multiplyScalar(v.value*(.613+.647*detail()));
   const q=wood.point(V(x,v.y,z),c,i/X,j/Z,-v.shade);
   if(i&&j)wood.idx.push(q-X-2,q-1,q,q,q-X-1,q-X-2)
  }
 }
 // Narrow arching leaves over the clipped turf, split into many short
 // clumps so the same triangle budget does not read as a grid of stars.
 const nx=118,nz=66;
 for(let i=0;i<9;i++){
  const a=i*2.399963+.553*R(),width=range(.0038,.0082);
  const root=step(a+range(-1,1),V(0,-.017,0),range(.024,.125));
  const r=range(.061,.128),h=range(.066,.121);
  const n=V(-Math.sin(a)*width,0,Math.cos(a)*width);
  const mid=step(a,root,r*.37,h*.722),end=step(a,root,r,h*range(.74,1.12));
  const tint=rgb([0xbbda7b,0xddeb94,0x719b48,0xb9d286,0xe0cd7c,0x9ccf4a,0x8ea245][i%7],range(.708,1.243));
  // Extend only the buried section to accommodate the slope between
  // samples. Visible stems retain the same bend and blade-tip height.
  root.y=-.053;
  const bot=tint.clone().multiplyScalar(.186);
  const q=cover.point(root.clone().sub(n),bot,0,0);
  cover.point(root.clone().add(n),bot,0,1);
  if(i>=7){
   cover.point(end,tint.clone().multiplyScalar(1.4),1,.52,.009);
   cover.idx.push(q,q+1,q+2);continue
  }
  cover.point(mid.clone().sub(n),tint,.47,0,.003);
  cover.point(mid.clone().add(n),tint,.47,1,.003);
  cover.point(end,tint.clone().multiplyScalar(1.25),1,.52,.009);
  cover.idx.push(q,q+1,q+3,q,q+3,q+2,q+2,q+3,q+4)
 }
 function add(mesh,tag,cast){
  mesh.name=tag;mesh.material.name=tag;
  mesh.receiveShadow=true;mesh.castShadow=cast;
  g.add(mesh);return mesh
 }
 const density={value:1.14};
 function flexible(mat,instanced){
  mat.onBeforeCompile=program=>{
   const u=program.uniforms;
   if(instanced)u.bedDensity=density;
   u.wind10=signal.wind10;u.gust=signal.gust;u.bedTime=signal.time;u.direction=signal.windDir;
   program.vertexShader='attribute float freeEnd;uniform float wind10,gust,bedTime,bedDensity;uniform vec2 direction;\n'+program.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    #ifdef USE_INSTANCING
     vec3 home=instanceMatrix[3].xyz;
     float bladeGrowth=smoothstep(0.,.108,bedDensity-float(gl_InstanceID)/${nx*nz}.);
    #else
     vec3 home=position;
    #endif
    float reach=freeEnd*min(2.4,wind10*.186*gust);
    float f=dot(home.xz,vec2(1.27,.855))-.812*bedTime;
    vec3 wind=vec3(direction.x,0.,direction.y)*mat3(modelMatrix);
    transformed+=reach*(.564+.42*sin(f*1.347)+.263*sin(2.716*f))*wind;
    transformed.y+=reach*(.321*sin(f*3.83)-.162);
    #ifdef USE_INSTANCING
     transformed*=bladeGrowth;
    #endif
   `);
   if(!instanced){
    program.vertexShader='varying float lowerTwig;\n'+program.vertexShader.replace('#include <project_vertex>',`
     lowerTwig=1.-smoothstep(2.12,3.39,position.y);
     #include <project_vertex>
    `);
    program.fragmentShader='varying float lowerTwig;\n'+program.fragmentShader.replace('#include <opaque_fragment>',`
     outgoingLight*=mix(vec3(1.),vec3(.403,.395,.358),lowerTwig);
     #include <opaque_fragment>
    `);
   }
   if(instanced){
    program.fragmentShader=program.fragmentShader.replace('#include <normal_fragment_maps>',`
     #include <normal_fragment_maps>
     normal=normalize(normal+1.18*viewMatrix[1].xyz);
    `)
   }
  };
  mat.customProgramCacheKey=()=>instanced?'courtBlade4':'courtPetiole4'
 }
 const stalk=new T.MeshStandardMaterial({roughness:.994,vertexColors:true,side:T.DoubleSide});
 // Keep the understory and stems in the original draw. Modulate the
 // ground with the campus' grass texture in two rotated scales. The
 // negative flex values carry the occlusion under each group of roots.
 if(k.mat.lawn.map){
  stalk.onBeforeCompile=s=>{
   s.uniforms.sod={value:k.mat.lawn.map};
   s.vertexShader='attribute float freeEnd; varying vec3 vBed;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    vBed=vec3(position.xz,-freeEnd);
   `);
   s.fragmentShader='uniform sampler2D sod; varying vec3 vBed;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    if(vBed.z>.001){
     vec3 fine=texture2D(sod,vBed.xy*.205).rgb;
     vec3 fine2=texture2D(sod,mat2(.081,.292,-.292,.081)*vBed.xy).rgb;
     float grain=dot(fine,vec3(2.58,13.9,1.74))*.68+dot(fine2,vec3(2.07,15.12,1.65))*.32;
     float tone=clamp(.104+grain*grain, .254,1.69)*(.478+.532*vBed.z);
     outgoingLight*=vec3(.945,.891,.591)*tone;
    }else{
     outgoingLight*=vec3(.724,.712,.631);
    }
    #include <opaque_fragment>
   `);
  };
  stalk.customProgramCacheKey=()=>'second-sod-3';
 }
 add(new T.Mesh(wood.done(),stalk),'中庭 · 棕榈茎痕与枝干',true);
 const leaf=new T.MeshStandardMaterial({vertexColors:true,map:k.mat.foliage.map,roughness:.887,side:T.DoubleSide});
 leaf.color.setRGB(1.59,1.586,1.316);
 flexible(leaf,false);
 add(new T.Mesh(green.done(),leaf),'中庭 · 折扇叶',true);
 const grass=new T.MeshStandardMaterial({roughness:.934,vertexColors:true,side:T.DoubleSide});
 flexible(grass,true);
 // A coprime stride distributes the far-distance fade over the lawn.
 const floor=add(new T.InstancedMesh(cover.done(),grass,nx*nz),'中庭 · 短草',false);
 const m=new T.Matrix4();
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
  const x=12.542+(i+R())*23.258/nx,z=14.337+(j+R())*13.027/nz;
  const v=bedField(x,z),seed=((i+j*nx)*1297)%(nx*nz);
  const tall=.694+v.relief*5.8+range(-.146,.163);
  // Keep roots on the raised bed at its perimeter, including the
  // 38 cm stone strip beside the west wall.
  const margin=Math.min(x-12.478,35.868-x,z-14.278,27.449-z);
  const spread=Math.min(1.,margin/.218);
  m.makeRotationY(R()*tau).scale(V(range(.882,1.614)*spread,tall,range(.891,1.535)*spread)).setPosition(x,v.y-.002,z);
  floor.setMatrixAt(seed,m);
  const c=rgb(R()<.19?0x8f9e4d:R()<.45?0x668334:0x7a992d);
  c.lerp(rgb(0xb18d4d),v.dry).multiplyScalar(v.value*range(.416,1.513));
  floor.setColorAt(seed,c)
 }
 floor.computeBoundingSphere();
 return (dt,t,x,y,z)=>{
  const d=Math.hypot(x-24.16,z-20.87,y-1.26);
  floor.visible=y<16.5&&d<31;
  if(floor.visible){
   density.value=(31-d)/18;
   floor.count=Math.min(nx*nz,Math.ceil(nx*nz*density.value));
  }
 }
}

