// Four small beds beside Bridge 4. Their outlines and planting centres come
// from habitat.js. Leaves, stalks and seed heads share the wind deformation.
import {T,D,PI,TAU,col,rng,standard,landmarkGroup,signal as U} from '../../src/base.js';
import {Batch} from '../../src/geom.js';
const sin=Math.sin,cos=Math.cos,pow=Math.pow;
const TAU_LEAF=2.39996323;
const bedX=750.5,bedZ=-11.82,bedLimit=59;
const leafPalette=[0x40642a,0x648849,0x447436,0x648346,0x3c642e,0x5b7435,0x3e6837];
const headPalette=[0xc7c9a4,0xc3c7b3,0xa9b184,0xddd3b8,0xc7c796,0x96a373];

// One strip for blades and two independently drawn sides of the inflorescence.
// Upright veins on the left, pale gold glumes on the right. The near
// seed-head fibres follow the same tangent as the rib of the curved stem.
function bristleSheet(){
 const el=document.createElement('canvas');el.width=512;el.height=896;
 const c=el.getContext('2d'),r=rng(6489);
 const fiber=(x,y,u,v,a,b,d,color)=>{
   c.strokeStyle=color;c.lineWidth=d;
   c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(u,v,a,b);c.stroke();
 };
 c.lineCap='round';
 c.fillStyle='#e7e9d3';c.fillRect(0,0,149,896);
 for(let j=0;j<133;j++){
   let x=5+136*r(),w=.48+r()*1.285;
   fiber(x,-4,x+6*r()-3,422,x,900,w,j%5?'#fffed85f':'#6978384c');
 }
 fiber(72,-2,73,426,72,902,8,'#868a4169');
 fiber(75,-2,76,426,75,902,4.8,'#ffffffbc');
 fiber(7,-2,7,456,7,902,3,'#ffffefaf');
 fiber(141,-2,141,456,141,902,3,'#fffbe6b7');
 const glume=(left,width,n,index)=>{
   const axis=left+.5*width;
   c.save();c.beginPath();c.rect(left+3,0,width-6,896);c.clip();
   fiber(axis,0,axis+1,431,axis,856,3.96,'#cabe8d');
   const tint=['#ebe6dc','#ffffff','#fffeee','#f0efe7','#e5dec8','#f2ece2'];
   for(let j=0;j<n;j++){
      let t=(j+.89*r())/n;
      const x=axis+(r()-.5)*5.1,y=19+t*810;
      const dir=j%2===index?1:-1;
      const span=(.22+.78*pow(sin(PI*t),.215))*(1.027-.13*t);
      const dx=dir*span*(7+r()*17),dy=16+26*r();
      fiber(x,y,x+dx*.27,y+dy*.522,x+dx,y+dy,2.4+1.83*r(),j%3?'#e4e0c3':'#bcc38e');
      for(let q=0;q<10;q++){
         const ax=x+dx*.339,ay=y+dy*.21+6*r();
         const w=dir*(.096+.29*r()+.61*r()**1.392)*span*width*.482;
         const h=(27+48*r())*(1-.35*t*t);
         fiber(ax,ay,ax+w*(.34+.45*r()),ay+h*.33,ax+w,ay+h,.44+r()*1.149,tint[(q+index)%6]);
      }
   }
   c.restore();
 };
 glume(150,181,140,0);glume(331,181,162,1);
 const tex=new T.CanvasTexture(el);
 tex.name='四号桥 · 叶脉与穗毛';tex.flipY=false;tex.anisotropy=6;
 tex.colorSpace=T.SRGBColorSpace;return tex;
}

// The same 42 blade roots and eight flowering stalks are sampled at each
// distance. Only curve subdivision and fine hairs change with range.
function tuft(seed,lod) {
 const rand=rng(seed),hair=rng(seed+81973),fine=lod===0;
 const pos=[],nor=[],uv=[],colors=[],phase=[],indices=[];
 let rootX,rootZ;
 const verts=(x,y,z,nx,ny,nz,u,t,c,k,bend)=>{
    const f=1/Math.hypot(nx,ny,nz);
    pos.push(x,y,z);nor.push(nx*f,ny*f,nz*f);uv.push(u/512,.005+.99*t);
    colors.push(c.r*k,c.g*k,c.b*k);phase.push(bend,rootX,rootZ);
 };
 const row=()=>{
   const j=pos.length/3-4;
   indices.push(j,j+1,j+2,j+1,j+3,j+2);
 };
 // Integrate a rotating tangent over arc length. This keeps all parts
 // of the panicle attached to a continuous, tapered and curving culm.
 function arc(r0,h0,l,a,b,t) {
   const theta=a+b*t;
   return [r0+l*(cos(a)-cos(theta))/b,h0+l*(sin(theta)-sin(a))/b,theta]
 }
 for(let j=0;j<42;j++){
   const a=j*TAU_LEAF+rand()*.51,ca=cos(a),sa=sin(a);
   const q=rand(),root=.024+.142*q,lean=.027+rand()*.144+.121*q;
   const turn=.461+1.394*q+.473*rand(),len=.444+rand()*.276+.082*(1-q);
   const tilt=rand()*.92-.46,twist=rand()*2.02-1.01,hook=(rand()-.5)*.175;
   const width=(.0071+.0071*rand())*[1,1.38,1.97][lod];
   const bend=rand()*TAU,c=col(leafPalette[Math.floor(rand()*leafPalette.length)]);
   if(j>=[42,28,17][lod])continue;
   rootX=ca*root;rootZ=sa*root;
   const seg=[5,4,2][lod];
   for(let i=0;i<=seg;i++){
     const t=i/seg,[r,y,th]=arc(root,0,len,lean,turn,t);
     const roll=tilt+twist*t,ct=cos(th),st=sin(th),cr=cos(roll),sr=sin(roll);
     const w=width*(.895+.898*t)*pow(1-t*.996,.768);
     // Twisting ribbon with a narrow keel and two different edge normals.
     // Positive sky component represents diffuse transmission through the blade.
     for(let side of [-1,1]){
       const R=r+w*side*ct*sr,S=t*t*hook+w*side*cr;
       const knurl=roll+side*.371;
       const nr=-ct*cos(knurl),ns=sin(knurl);
       const shade=(.304+.816*Math.min(1,2.19*y)+.082*t)*(1+.071*side);
       verts(ca*R-sa*S,y-w*side*st*sr,sa*R+ca*S,
         ca*nr-sa*ns,.363+st*cos(knurl),sa*nr+ca*ns,74+side*67,t,c,shade,bend);
     }
     if(i)row();
   }
 }
 for(let j=0;j<8;j++){
   const a=TAU_LEAF*j+rand()*.77,ca=cos(a),sa=sin(a),bend=rand()*TAU;
   const root=.007+.123*rand(),lean=.021+rand()*.117;
   const turn=.105+rand()*.508,len=.465+rand()*.238;
   const [rTop,yTop,thTop]=arc(root,0,len,lean,turn,1);
   const length=.076+rand()*.062,curve=.087+rand()*.435;
   const tilt=rand()*PI,bristle=.012+.0055*rand();
   const straw=col(0x719346),cream=col(headPalette[Math.floor(rand()*headPalette.length)]);
   rootX=ca*root;rootZ=sa*root;
   function rib(t,offset,angle,head){
     const [r,y,th]=head?arc(rTop,yTop,length,thTop,curve,t):arc(root,0,len,lean,turn,t);
     const dx=cos(angle),dz=sin(angle),ct=cos(th),st=sin(th);
     const R=r+offset*ct*dx,S=offset*dz;
     return [ca*R-sa*S,y-offset*st*dx,sa*R+ca*S,
       ca*ct*dx-sa*dz,.535-st*.347*dx,sa*ct*dx+ca*dz];
   }
   for(let side=0;side<(fine?2:1);side++){
     const seg=[4,3,2][lod];
     for(let i=0;i<=seg;i++){
       let t=i/seg,w=(1-.392*t)*[.00174,.00261,.0038][lod];
       for(let s of [-1,1]){
          const theta=tilt+side*PI/2;
          verts(...rib(t,w,theta+(s<0?PI:0),false),74+39*s,t,straw,.393+.674*t,bend);
       }
       if(i)row();
     }
   }
   for(let side=0;side<(fine?3:2);side++){
     const seg=[4,3,1][lod],axis=side%2?421.5:240.5;
     for(let i=0;i<=seg;i++){
       const t=i/seg,w=bristle*(lod===2?.816:(.68+.32*pow(sin(PI*t),.465))*(1.067-.18*t));
       const roll=tilt+PI*side/(fine?3:2)+.257*t;
       for(let s of [-1,1]){
          verts(...rib(t,w,roll+(s<0?PI:0),true),axis+87*s,t,cream,.652+.264*t,bend);
       }
       if(i)row();
     }
   }
   // Sparse, physically separated glumes at grazing angles. The main
   // fibre density is drawn into the shared mask to avoid subpixel triangles.
   if(fine)for(let i=0;i<10;i++){
      const t=.046+hair()*.811,theta=TAU_LEAF*i+tilt,dx=.068+hair()*.095;
      const dist=bristle*(.59+.42*hair())*pow(sin(PI*t),.22);
      const k=pos.length/3;
      verts(...rib(t,dist*.23,theta-.189,true),74,t,cream,.81,bend);
      verts(...rib(t+.017,dist*.323,theta+.18,true),74,t,cream,.92,bend);
      verts(...rib(Math.min(1,t+dx),dist,theta,true),74,t,cream,1.13,bend);
      indices.push(k,k+1,k+2)
   }
 }
 const g=new T.BufferGeometry();
 for(let [name,list,n] of [['position',pos,3],['normal',nor,3],['uv',uv,2],['color',colors,3],['spikeBase',phase,3]])
   g.setAttribute(name,new T.Float32BufferAttribute(list,n));
 g.setIndex(indices);g.computeBoundingSphere();g.boundingSphere.radius+=.23;
 return g;
}

function plumeMaterial(){
 const foot=new T.Vector4(0,-500,0,0);
 D.updates.push(dt=>{
   const p=D.player;
   if(p?.grounded&&!p.fly&&!p.bus&&!p.swim&&Math.abs(p.feet.x-bedX)<12&&Math.abs(p.feet.z-bedZ)<13)
     foot.set(p.feet.x,p.feet.y,p.feet.z,p.bike?.66:1);
   else if(foot.w>.0001)foot.w*=Math.exp(-dt*1.34);
   else foot.w=0;
 });
 const m=standard('四号桥 · 狼尾草',0xffffff,.829,0,{
   vertexColors:true,map:bristleSheet(),side:T.DoubleSide,alphaTest:.319,alphaToCoverage:true
 });
 m.onBeforeCompile=sh=>{
   Object.assign(sh.uniforms,{
     plumeSteps:{value:D.turf?.tracks??Array(12).fill(new T.Vector4(0,-500,0,0))},
     plumeFoot:{value:foot},plumeClock:U.time,plumeWind:U.wind,plumeDir:U.windDir,plumeFlow:U.windFlow,
     plumeWet:U.wet,plumeSun:U.sun,plumeCloud:U.cloud
   });
   sh.vertexShader=`uniform float plumeClock,plumeWind;
     uniform vec2 plumeDir,plumeFlow;
     uniform vec4 plumeSteps[12],plumeFoot;
     attribute vec3 spikeBase;
     `+sh.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     #ifdef USE_INSTANCING
       float spikePhase=spikeBase.x;
       vec2 root=instanceMatrix[3].xz;
       vec2 downwind=(vec3(plumeDir.x,0.,plumeDir.y)*mat3(instanceMatrix)).xz;
       vec2 lateral=vec2(-downwind.y,downwind.x);
       vec2 swell=root-plumeFlow*.74;
       float wave=dot(swell,vec2(.985,.637))+plumeClock*1.32;
       float rustle=sin(3.53*plumeClock+spikePhase+dot(root,vec2(1.57,.813)));
       float v=min(3.,plumeWind);
       float h=max(position.y,0.);
       float tilt=v*(.0288*v+.029*sin(wave)+.016*sin(wave*1.527)+.014*rustle);
       vec2 flex=h*h*(downwind*tilt+lateral*v*(.017*cos(.643*wave)+.011*rustle));
       transformed.xz+=flex;
       transformed.y-=.56*dot(flex,flex)/max(.01,h);
       // A tread bends the plant about its own root. Read the same twelve
       // fading tracks as the lawn, and retain pressure while standing still.
       if(distance(cameraPosition.xz,root)<4.5){
         vec3 stemRoot=instanceMatrix[3].xyz+mat3(instanceMatrix)*vec3(spikeBase.y,0.,spikeBase.z);
         stemRoot.y+=.056;
         vec3 away=stemRoot-plumeFoot.xyz;
         float pressure=plumeFoot.w*(1.-smoothstep(.006,.119,dot(away,away)));
         for(int k=0;k<12;k++){
            vec3 d=stemRoot-plumeSteps[k].xyz;
            float vStep=plumeSteps[k].w*(1.-smoothstep(.006,.119,dot(d,d)));
            if(vStep>pressure){pressure=vStep;away=d;}
         }
         if(pressure>.0001){
           vec2 local=(vec3(away.x,0.,away.z)*mat3(instanceMatrix)).xz+spikeBase.yz*.147;
           vec2 radial=local/max(.0001,length(local));
           float angle=pressure*1.149;
           float along=dot(radial,transformed.xz-spikeBase.yz);
           float rise=transformed.y;
           transformed.y=clamp(rise*cos(angle)-along*sin(angle),0.,max(.001,rise));
           transformed.xz+=radial*(rise*sin(angle)+along*(cos(angle)-1.));
         }
       }
       // Match updateLOD's distance. At the outer boundary the tips
       // disappear into the lawn progressively instead of cutting out
       // the whole bed in one frame. A culm and its fibres share one key.
       float range=length(vec3(cameraPosition.xz-vec2(${bedX},${bedZ}),max(0.,cameraPosition.y-67.)*.68));
       float reedDelay=fract(dot(root,vec2(.6323,.7935))+.15915*spikePhase);
       transformed*=1.-.999*smoothstep(${bedLimit-11}.+4.75*reedDelay,${bedLimit-5}.+4.75*reedDelay,range);
     #endif
   `);
   sh.fragmentShader=`uniform float plumeWet,plumeCloud;
     uniform vec3 plumeSun;
     `+sh.fragmentShader
   .replace('#include <alphatest_fragment>',`
     float fw=clamp(.53*fwidth(diffuseColor.a),.026,.29);
     diffuseColor.a=smoothstep(alphaTest-fw,alphaTest+fw,diffuseColor.a);
     if(diffuseColor.a<.025)discard;
   `)
   .replace('#include <normal_fragment_begin>',`
     #include <normal_fragment_begin>
     if(!gl_FrontFacing)normal=-normal;
   `)
   .replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     roughnessFactor*=1.-.365*plumeWet;
   `)
   .replace('#include <opaque_fragment>',`
     // Light passing through a thin blade is strongest against a low sun.
     vec3 solar=mat3(viewMatrix)*plumeSun;
     float rim=pow(max(0.,dot(solar,-normalize(vViewPosition))),5.);
     float light=smoothstep(.01,.28,plumeSun.y)*(1.-.86*plumeCloud);
     outgoingLight+=reflectedLight.indirectDiffuse*.217+diffuseColor.rgb*(light*rim*.38);
     #include <opaque_fragment>
   `);
 };
 m.customProgramCacheKey=()=> 'bridgeFountainGrass';
 return m;
}

export function fountainGrass(group){
 const m=plumeMaterial(),seeds=[615752,71441,928742];
 const cuts=[0,18,33,bedLimit];
 const tiers=cuts.slice(1).map((dist,lod)=>{
    const b=new Batch('四号桥 · 河岸花序 '+(lod+1));
    group.add(b.group);
    landmarkGroup(b.group,bedX,bedZ,dist,cuts[lod]);
    return {b,geo:seeds.map(s=>tuft(s,lod))};
 });
 return {
   add(n,x,y,z,scale,angle,value){
     const c=col(0xfffdfa).multiplyScalar(value);
     for(let {b,geo} of tiers)b.put(geo[n%geo.length],m,x,y,z,1,scale,1,angle,c,false);
   },
   flush(){for(let {b} of tiers)b.flush()}
 }
}
