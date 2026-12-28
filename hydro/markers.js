// Backstroke pennants five metres from the two ends. Wind and sag are
// integrated along a short textile strip. A metre of fabric stays a metre
// even when the line is wet and the curled tip lifts away from the swimmer.
import {D,T,TAU,signal as U,standard,col} from '../src/base.js';

function cloth(){
 const mat=standard('泳池 · 仰泳标志旗',0xffffff,.739,.017,{vertexColors:true,side:T.DoubleSide});
 mat.onBeforeCompile=m=>{
  Object.assign(m.uniforms,{flagRain:U.wet});
  m.vertexShader='varying vec2 ribbonUV;\n'+m.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n ribbonUV=uv;');
  m.fragmentShader='varying vec2 ribbonUV;\nuniform float flagRain;\n'+m.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 ribbon=vec2(.478,.339)*ribbonUV;
   float drawFlag=length(fwidth(ribbon));
   float slant=(.5-abs(ribbonUV.x-.5)-ribbonUV.y*.5)*.392;
   float margin=min(slant,ribbon.y*.566);
   float hem=1.-smoothstep(.008,.010+drawFlag,margin);
   vec2 thread=sin(ribbon*vec2(2408.,2042.));
   float weave=thread.y*thread.x*(1.-smoothstep(.00044,.00188,drawFlag));
   float seam=(1.-smoothstep(.00044,.00081+drawFlag,abs(margin-.0055)))*(1.-smoothstep(.00076,.0031,drawFlag));
   float stitch=seam*smoothstep(-.49,.08,cos(1579.*(ribbon.x+1.143*ribbon.y)));
   diffuseColor.rgb*=(1.-.101*hem+.065*weave-.174*flagRain);
   diffuseColor.rgb+=vec3(.227,.194,.11)*stitch;
   totalEmissiveRadiance+=diffuseColor.rgb*(.049-.029*hem);
  `);
 };
 mat.customProgramCacheKey=()=>'swim-pennant-v1';
 return mat
}
export function pennants(frame,k,top){
 const {b}=k,{a,L,W,x,y,z}=frame,ca=Math.cos(a),sa=Math.sin(a);
 const items=[],pos=[],uv=[],colors=[],idx=[];
 const n=9,width=.475,H=.338;
 const outer=W*.5+2.63;
 for(let sign of [-1,1]){
  const u=sign*(L*.5-5.183);
  const l=-outer+.63,r=outer-.67;
  const cord=v=>frame.l(u,v,top+2.233+.317*(v/outer)**2);
  for(const t of [l,r]){
   b.disk('steel',...frame.l(u,t,top+1.282),.031,2.581,a);
   b.disk('steel',...frame.l(u,t,top+.033),.079,.066,a,0xbebebb);
   b.disk('white',...frame.l(u,t,top+2.566),.036,.041,a,0xeeeee1);
   b.disk('white',...cord(t),.043,.052,a,0x475962);
   b.rod('white',cord(t),cord(Math.sign(t)*13.475),.0064,0x44505a,6,1,false)
  }
  for(let j=-27;j<=27;j++){
   let v=j*.49,base=pos.length/3,[X,Y,Z]=cord(v);
   const tint=col(j%2?0x2273ad:0xf6f6ee).multiplyScalar(.955+.044*Math.sin(j*5.81+u));
   b.rod('white',cord(v-.245),cord(v+.245),.0062,0x404f63,6,1,false);
   items.push({X,Y,Z,u,v,origin:base,flap:j*.461+sign*2.66});
   for(let row=0;row<=n;row++){
    const seg=n-row,j0=pos.length/3;
    for(let ix=0;ix<=seg;ix++){
     const h=row/n,q=(ix-.5*seg)/n;
     pos.push(X+sa*q*width,Y-h*H,Z+ca*q*width);
     uv.push(q+.5,h);
     colors.push(tint.r,tint.g,tint.b);
     if(ix<seg){
      const e=j0+ix;
      idx.push(e,e+1,e+seg+1);
      if(ix<seg-1)idx.push(e+1,e+seg+2,e+seg+1)
     }
    }
   }
  }
 }
 const geo=new T.BufferGeometry(),points=new T.Float32BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage);
 geo.setAttribute('position',points);
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 geo.setIndex(idx);geo.computeVertexNormals();
 geo.getAttribute('normal').setUsage(T.DynamicDrawUsage);
 const banner=new T.Mesh(geo,cloth());
 banner.name='泳池 · 仰泳标志旗';banner.receiveShadow=banner.castShadow=true;
 geo.computeBoundingSphere();geo.boundingSphere.radius+=.43;
 k.trim.group.add(banner);
 let prior=-3;
 const edge=H/n,step=width/n;
 function shape(dt,t,camera){
  const dx=camera.position.x-x,dz=camera.position.z-z,dh=camera.position.y-y;
  const distance=dx*dx+dz*dz+dh*dh;
  if(distance>181**2)return;
  if(Math.abs(t-prior)<(D.filmTake?.00005:distance>59**2?.079:distance>33**2?.039:.015))return;
  prior=t;
  const axis=U.windDir.value,wind=U.wind10.value*U.gust.value;
  const push=ca*axis.x-sa*axis.y,parallel=axis.x*sa+axis.y*ca;
  const wet=U.wet.value;
  for(const sheet of items){
   let {X,Y,Z,u,v,flap}=sheet;
   const lane=axis.x*X+axis.y*Z;
   const breeze=.688+.147*Math.sin(1.314*t-lane*.517)+.087*Math.sin(3.79*t+flap)-.184*wet;
   const load=push*wind*breeze;
   const flex=Math.min(.324,.018+wind*.029)*(1.-.55*wet);
   const turnover=Math.atan(.254*load*Math.abs(load));
   const phase=5.873*t-lane*1.25+flap;
   const curl=.174*parallel*Math.min(.9,wind*.34)+flex*.238*Math.cos(phase);
   let i=sheet.origin;
   for(let row=0;row<=n;row++){
    const p=row/n,N=n-row;
    let fold=phase-p*3.32;
    let hang=turnover*(.70+.376*p)+flex*(.382+p)*Math.sin(fold)+.011*Math.sin(flap);
    if(row>0){
     const su=Math.sin(hang)*Math.cos(curl),sv=Math.sin(curl);
     X+=(ca*su+sa*sv)*edge;
     Z+=(-sa*su+ca*sv)*edge;
     Y-=edge*Math.cos(hang)*Math.cos(curl)
    }
    for(let ix=0;ix<=N;ix++){
     let span=(ix-N*.5)*step;
     let ripple=p*.0201*Math.sin(28.331*span+fold)*(.45+flex);
     let sag=Y+span*(.634*v/(outer*outer))+.009*p*Math.sin(flap+31.43*span);
     points.setXYZ(i++,X+sa*span+ca*ripple,sag,Z+ca*span-sa*ripple)
    }
   }
  }
  points.needsUpdate=true;
  geo.computeVertexNormals();
 }
 D.updates.push(shape);
 if(__DEV__)D.pool.pennants={banner,items,shape,n}
}

