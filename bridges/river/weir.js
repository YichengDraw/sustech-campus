// The shared ground model grades way/1506997104 down to the dam crest.
// 202106 nodes 13–14, 46 and 202204 node 200 show broad stairs on both banks,
// a light unrailed crossing, and a stepped downstream spillway.
import {D,T,H,addBox,col,lightDot,point,rng,spawn,standard,signal as U} from '../../src/base.js';
import {Soup} from '../../src/geom.js';
import {paving,stone,garden,leafPaint} from './span.js';
import {shadeDeck} from './shade.js';

function cascade(m,y,water,start,stop){
 const {a,b,level}=m,L=stop-start,middle=.5*(start+stop);
 const stonework=new Soup(),flow=new Soup();
 const top=y+.009;
 const profile=[[-2.109,top+.01,0]];
 const td=.269,dh=(top-water)/6.54;
 for(let i=0;i<7;i++){
   const h=top-(i+1)*dh,v=-2.104-i*td;
   if(i<6){
     profile.push([v-.063,h+.059,i*.4+.13],[v-.128,h+.021,i*.4+.22],
       [v-td+.002,h+.02,i*.4+.395]);
   }
   for(let j=0;j<2;j++){
     let va=j?v:v-.002,vb=j?v-td:va,ha=j?h:h+dh,hb=h;
     const c=j?0x776c56:0x615847;
     stonework.quad(level(start,va,ha),level(stop,va,ha),level(stop,vb,hb),level(start,vb,hb),c,L,j?td:dh,.382*i,0);
   }
   for(let u of [start,stop]){
     stonework.quad(level(u,v,h),level(u,v-td,h),level(u,v-td,water-.578),level(u,v,water-.578),0x746955,td,h-water+.578)
   }
   addBox(...level(middle,v-.5*td,h-.685),L,1.37,td+.001,a,{group:'weir'});
 }
 let lip=-2.104-6*td;
 profile.push([lip-.14,water+.044,2.54],[lip-.47,water+.031,2.975],[lip-1.92,water+.022,4.25]);
 for(let i=1;i<profile.length;i++){
    const [v,y,t]=profile[i-1],[u,h,j]=profile[i];
    flow.quad(level(start+.409,v,y),level(stop-.415,v,y),level(stop-.415,u,h),level(start+.409,u,h),
      0xffffff,L-.824,j-t,0,t);
 }
 b.group.add(stonework.toMesh(stone('溢流台石',.71,.266,.5),true));
 // This small sheet is the only extra moving geometry. UV.y measures the
 // distance down the risers, then along the dissipating foam. It shares the
 // river's normal texture and scene clock, so pauses and rain stay in sync.
 const waterMat=new T.ShaderMaterial({
   uniforms:{rWave:{value:D.tex.concreteN},rTime:U.time,rWet:U.wet,rNight:U.night,rHaze:U.haze,rLength:{value:L-.824}},
   transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
   vertexShader:`
    varying vec2 flowCoord; varying vec3 w;
    void main(){flowCoord=uv;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
   `,
   fragmentShader:`
    uniform sampler2D rWave;
    uniform float rTime,rWet,rNight,rLength;
    uniform vec3 rHaze;
    varying vec2 flowCoord; varying vec3 w;
    void main(){
      float x=flowCoord.x,y=flowCoord.y,t=rTime*(.66+.19*rWet);
      float tail=smoothstep(2.43,2.76,y);
      vec2 p=vec2(x,y);
      vec2 a=texture2D(rWave,p*vec2(.161,.041)+vec2(.009*t,-.13*t)).rg-.5;
      vec2 b=texture2D(rWave,p*vec2(.078,.13)+vec2(-.007*t,-.23*t)+.069*a).rg-.5;
      float stripe=texture2D(rWave,vec2(x*.54,y*.090-.25*t)+.071*a).r;
      float mask=.52+.21*cos(2.1*x)+.117*sin(.71*x+.67)+.178*sin(.9*x-.2)+a.y*.68;
      float film=smoothstep(.28,.84,mask+rWet*.45);
      float wet=mix(.34,1.,film);
      float froth=clamp(.39+a.y*.56+b.y*.87+stripe*.26+.19*tail-.28*(1.-film),0.,1.);
      float edges=smoothstep(.02,1.27,min(x,rLength-x));
      float foam=1.-smoothstep(2.62,4.17,y+a.y*1.75);
      float power=wet*edges*foam*(.73+stripe*.29)*mix(1.,.73,tail);
      vec3 col=mix(vec3(.078,.197,.186),vec3(.885,.958,.942),froth);
      col*=1.-rNight*.861;
      float d=length(cameraPosition-w);
      gl_FragColor=vec4(mix(col,rHaze,1.-exp(-d*d*.00000126)),power);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
   `
 });
 const curtain=new T.Mesh(flow.toGeo(),waterMat);
 curtain.name='大沙河 · 跌水';curtain.renderOrder=2;
 m.detail('跌水堰 · 流沫',199).add(curtain);
}

function stairs(m,y){
 const {a,b,p,level}=m,slabs=new Soup(),q=rng(294);
 // Steps are built over the terrain ramp. Each riser has a matching physical
 // step. The approach flares towards the wider stone-and-gravel landings.
 for(let sign of [-1,1]){
  const start=sign<0?-2.:42.2,end=sign<0?-16.4:56.6;
  const n=18,d=(end-start)/n,dh=(p(end,0,0)[1]-y)/n;
  const radius=t=>2.324+(sign<0?2.625:3.06)*t/n;
  for(let k=0;k<n;k++){
    const u0=start+d*k,u1=u0+d,w=radius(k),w1=radius(k+1),h=y+(k+1)*dh+.015;
    const c=col(k%3===2?0xbba889:0xd5c1a1).multiplyScalar(.935+.12*q());
    const at=(u,v,f=0)=>level(u,v,h+f);
    slabs.quad(at(u0,w),at(u0,-w),at(u1,-w1),at(u1,w1),c,w+w1,.8,-w,.8*k);
    slabs.quad(at(u0,w),at(u0,-w),at(u0,-w,-dh-.017),at(u0,w,-dh-.017),0x97866d,w*2,dh,-w,0);
    b.box('white',...at(u0+.028*sign,0,.003),.056,.011,2*w,a,0xe1d1b6,false,false);
    for(let sg of [-1,1]){
      const t=sg*w,v=sg*w1;
      slabs.quad(at(u0,t),at(u1,v),at(u1,v,-dh-.017),at(u0,t,-dh-.017),0x93836d,.8,dh);
      b.beam('white',at(u0,t,-.021),at(u1,v,-.021),.108,.146,0xd2c4aa,false)
    }
    addBox(...at((u0+u1)/2,0,-dh*.55),Math.abs(d)+.005,dh*1.1,w+w1,a,{group:'weir-stairs'});
  }
 }
 b.group.add(slabs.toMesh(stone('滨水阶石',1.01,.8,.5)));
}

// The soft grass embankments stop at this crossing. The exposed retaining
// faces turn back into the sloping banks about 6 m from the centre line.
// Follow the surveyed river boundary and the terrain profile independently.
function wingWalls(m,water){
 const {b,p,level}=m,panels=new Soup();
 const stem=stone('堰岸花岗石',.85,.338,.5);
 for(let bank of [-1,1])for(let side of [-1,1]){
   // Bank direction points inland. A slight step towards the water covers
   // the common terrain's vertical bank wall at this four-way junction.
   function along(v){
     if(bank>0)return 39.315-.00427*v;
     return v>5.682?-.098-(v-5.682)*.35066:-1.235+.2001*v;
   }
   const vs=side<0?[-2.119,-2.555,-2.822,-4.313,-4.524,-5.8,-6.072,-6.224,-7.288,-7.913]:
                   [2.119,2.28,2.727,3.98,4.488,5.682,5.8,6.247,7.328,7.889];
   const row=v=>{
     const u=along(v),h=p(u,v)[1]+.071;
     const at=(depth,y)=>level(u+depth*bank,v,y);
     return [at(-.128,water-.366),at(-.127,water+.168),at(-.081,water+.227),
       at(-.081,h-.128),at(-.142,h-.128),at(-.142,h-.017),at(-.114,h),at(.465,h),at(.465,h-.203)];
   };
   const palette=[0x746f5a,0x9d9077,0xb8ab94,0x847a67,0xd2c3a8,0xdfd1bc,0xd8c7ad,0xa7977f];
   for(let j=1;j<vs.length;j++){
     const v0=vs[j-1],v1=vs[j],a=row(v0),c=row(v1);
     for(let f=0;f<palette.length;f++){
       let A=a[f],B=c[f],C=c[f+1],E=a[f+1],d=Math.hypot(A[0]-E[0],A[1]-E[1],A[2]-E[2]);
       panels.quad(A,B,C,E,palette[f],v1-v0,d,v0,f===2?0:.084)
     }
     if(j===vs.length-1){
       panels.quad(c[0],c[6],c[7],level(along(v1)+bank*.465,v1,water-.366),0xad9e89);
     }
   }
 }
 b.group.add(panels.toMesh(stem,true));
 // Short planting beds behind the coping, visible in the 2021 panoramas.
 const foliage=[];
 for(let bank of [-1,1])for(let side of [-1,1])foliage.push({
     i:bank<0?-6.17:40.5,j:bank<0?(side<0?-3.02:-1.53):44.36,v:side*4.591,
     h:.371,d:.515,w:.967,rate:0,scale:1.038
 });
 garden(m,foliage,3436,84);
}

function planting(m){
 const {b,a,p}=m,q=rng(152),leaf=new Soup();
 for(let side of [1,-1]){
   const v=side*1.862;
   for(let i=0;i<18;i++){
     const u=.616+i*2.215;
     const h=.321+.051*q(),s=.439+.025*q();
     b.box('white',...p(u,v,h*.5),s,h,s,a,0xc3bca7);
     b.box('white',...p(u,v,h-.035),s+.055,.08,s+.055,a,0xd3cebc);
     b.box('white',...p(u,v,h+.003),s-.057,.024,s-.057,a,0x514231,false,false);
     addBox(...p(u,v,.18),s,.36,s,a,{group:'planter'});
     b.oval('white',...p(u,v,h+.079),s*.369,s*.279,s*.362,a,0x314719,8,false);
     // Anchor paired leaves to the low evergreen crown so individual cards
     // stay connected even when looking straight down into the pots.
     for(let j=0;j<58;j++){
       const alt=.107+.912*(j+q())/58,angle=2.399963*j+i*.32;
       const c=Math.cos(angle),t=Math.sin(angle),r=.18*Math.sqrt(Math.max(0,1-alt*alt))-.041*alt;
       const spread=.62+q()*.507;
       const tint=col(q()>.42?0x61862b:0x7fa33b).multiplyScalar(.77+q()*.56+.36*alt);
       function at(x,w,h0){
         return p(u+(r+x)*c+w*t,v+(r+x)*t-w*c,h+.039+alt*.185+h0);
       }
       const w=.095*spread,y=.057+q()*.056;
       leaf.quad(at(-.092,-w,-.067),at(-.092,w,-.067),at(.103,w,y),at(.103,-w,y),tint,.494,1);
     }
   }
 }
 const mat=leafPaint();
 m.detail('堰面盆栽叶片',93).add(leaf.toMesh(mat,false));
}

// Open metal lettering beside the eastern landing. A clipped corner and the
// large lower word are apparent in panorama 200, face 3. Upper letters inferred.
const letters={
 A:[[[0,0],[.43,1],[.57,1],[1,0]],[[.19,.399],[.81,.399]]],
 M:[[[0,0],[0,1],[.5,.416],[1,1],[1,0]]],
 U:[[[0,1],[0,.11],[.11,0],[.89,0],[1,.11],[1,1]]],
 S:[[[1,.81],[.79,1],[.06,1],[0,.94],[0,.59],[.1,.51],[.9,.51],[1,.424],[1,.06],[.94,0],[.18,0],[0,.16]]],
 E:[[[1,1],[0,1],[0,0],[1,0]],[[0,.5],[.8,.5]]],
 N:[[[0,0],[0,1],[1,0],[1,1]]],
 T:[[[0,1],[1,1]],[[.5,1],[.5,0]]],
 G:[[[1,.86],[.793,1],[.05,1],[0,.956],[0,.04],[.04,0],[1,0],[1,.44],[.645,.44]]],
 R:[[[0,0],[0,1],[.78,1],[1,.816],[1,.53],[0,.53]],[[.54,.53],[1,0]]],
 O:[[[.086,0],[0,.08],[0,.946],[.058,1],[.736,1],[1,.78],[1,.067],[.933,0],[.086,0]]],
 D:[[[0,0],[0,1],[.72,1],[1,.78],[1,0],[0,0]]]
};
function sculpture(m){
 const {b,xy}=m,[x,z]=xy(67,7.65),y=H(x,z),a=1.94;
 const p=(u,h)=>{
    const [X,Z]=point(x,z,a,u,0);
    return [X,y+h,Z];
 };
 b.box('white',...p(0,.147),5.89,.334,.349,a,0xccc1ac);
 b.box('white',...p(0,.317),5.944,.028,.377,a,0xddd6c4);
 addBox(...p(0,.85),5.86,1.735,.32,a,{group:'sign'});
 for(let [row,d,w,h,r,v,y0]of [['GROUND',.929,.725,.864,.107,.128,.385],['AMUSEMENT',.524,.375,.421,.061,.093,1.359]]){
   for(let i=0;i<row.length;i++){
     let base=d*(i-(row.length-1)*.5)-w*.5;
     for(let line of letters[row[i]])for(let j=1;j<line.length;j++){
       let [u,g]=line[j-1],[t,k]=line[j],X=(t-u)*w,Y=(k-g)*h,l=Math.hypot(X,Y);
       let q=r*.43;
       // Local x runs along the word. A local z rotation inclines the stroke
       // while preserving a common extrusion direction, including uprights.
       b.box('tint',...p(base+w*(u+t)*.5,y0+h*(g+k)*.5),l+q*2,r,v,
         [0,a,Math.atan2(Y,X)],0x462e24);
     }
   }
 }
}

function landing(m){
 const {a,b,p}=m;
 const grit=standard('东岸 · 玄色砾石',0xffffff,.91,.013,{vertexColors:true,map:D.tex.pebble,normalMap:D.tex.pebbleN||D.tex.concreteN,normalScale:new T.Vector2(.31,.31),side:T.DoubleSide});
 paving(m,56.6,70,-5.24,5.24,.038,0x989fb1,grit,2.35,2.52);
 let tiles=stone('岸边长砖',1.416,.328,.5);
 const ribs=new Soup();
 for(let k=0;k<17;k++){
   let u=56.6+.794*k,d=.397-.126*k/17;
   let taper=k<=6?0:(k%3===0?1.22:k%3===1?.11:.51);
   const left=-5.24+(k%2?.55:0)*taper,right=5.24-taper;
   ribs.quad(p(u,left,.049),p(u,right,.049),p(u+d,right,.049),p(u+d,left,.049),
      k%5===2?0xbfae91:0xd4c3a7,right-left,d,-left,0);
 }
 b.group.add(ribs.toMesh(tiles,false));
 // Splayed extension to the 创新路 sidewalk, with an open grille around
 // the street tree that is already present in the shared terrain.
 const curb=new Soup(),curbY=v=>75.868+v*.451;
 for(let j=0;j<19;j++){
   let v=-5.24+10.48*j/19,e=v+10.48/19;
   let d=curbY(v)-70;
   curb.quad(p(70,e,.023),p(curbY(e),e,.023),p(curbY(v),v,.023),p(70,v,.023),0xb69f84,d,e-v,0,-e);
 }
 b.group.add(curb.toMesh(stone('广场人行砖',.793,.278,.5),false));
 const tree=D.g.trees.find(o=>Math.hypot(o[0]+214.32,o[1]-387.65)<.81);
 if(tree){
   let [x,z]=tree,y=H(x,z);
   b.disk('ink',x,y+.028,z,.826,.019,0,0xffffff,20,false);
   b.disk('white',x,y+.035,z,.469,.012,0,0x5b4d39,20,false);
   for(let j=0;j<36;j++){
      const t=j*Math.PI/18;
      const at=(r,s)=>[x+r*Math.cos(s),y+.048,z+r*Math.sin(s)];
      b.rod('slate',at(.482,t),at(.824,t),.011,0xd4cdc0,5,1,false);
      for(let r of [.475,.818])b.rod('slate',at(r,t),at(r,t+Math.PI/18),.017,0xe7dfce,5,1,false);
   }
 }
 const west=new Soup();
 for(let k=0;k<10;k++){
   let u=-16.4-k*.73,v=u-.73,w=4.94-k*.339,r=w-.339;
   west.quad(p(u,w,.022),p(v,r,.022),p(v,-r,.022),p(u,-w,.022),0xc5b497,.73,w*2,u,-w);
 }
 b.group.add(west.toMesh(tiles,false));
 for(let [u,v]of [[60.91,-5.525],[56.12,5.48],[-14.54,-5.245]]){
   b.disk('ink',...p(u,v,1.929),.052,3.96,0,0xffffff,9,true,.761);
   b.disk('ink',...p(u,v,.181),.101,.41,0,0xffffff,9);
   let e=v-.439*Math.sign(v);
   b.beam('ink',p(u,v,3.841),p(u,e,3.841),.04,.047);
   b.disk('ink',...p(u,e,3.777),.121,.125,0,0xffffff,9,true,.666);
   b.disk('lamp',...p(u,e,3.708),.098,.032,0,0xffffff,9,false);
   addBox(...p(u,v,1.906),.113,3.88,.113,a,{group:'lamp'});
   lightDot(...p(u,e,3.654),31,10,0xffe8b7);
 }
 sculpture(m);
}
export function weir(m){
 const {p,level,b,a}=m;
 const y=p(20,0)[1],water=D.g.water.find(o=>o.k==='916169200').y;
 const start=-2,stop=42.2,L=stop-start,mid=(start+stop)/2;
 const floor=paving(m,start,stop,-2.128,2.128,.016,0xcebb9c,stone('堰面',1.043,.535,.5));
 D.colliders.push({mesh:floor,group:'weir'});
 const base=water-2.064;
 b.box('white',...level(mid,0,(base+y)*.5-.052),L,y-base,4.19,a,0x998e77);
 b.box('white',...level(mid,0,y-.124),L,.238,4.257,a,0xc1b296);
 addBox(...level(mid,0,(base+y)*.5-.037),L,y-base,4.191,a,{group:'weir'});
 for(let sign of [-1,1]){
   b.box('white',...level(mid,sign*2.047,y-.016),L,.089,.184,a,0xe2d4b4);
   b.box('white',...level(mid,sign*1.646,y+.013),L,.014,.038,a,0x736653,false,false);
 }
 cascade(m,y,water,-1.831,39.986);
 shadeDeck(m.xy(start,0),m.xy(stop,0),4.23,y-water,.76);
 planting(m);
 if(y<20.2){stairs(m,y);wingWalls(m,water)}
 landing(m);
 spawn('大沙河跌水堰',...p(34,.309,1.686),...p(9,0,1.065),'风景',
   {desc:'经两岸台阶下到近水处。沿着花盆走到堰中间，西北侧能看见水从石阶上流下。'});
}
