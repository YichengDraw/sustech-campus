import {add,shape} from './detail.js';
const TAU=Math.PI*2;
export const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
export function angle(x){return Math.atan2(Math.sin(x),Math.cos(x))}
function mix(a,b,t){return a*(1-t)+b*t}
export function tail(T,parent,config,material) {
  const {pose,coat}=config,N=coat===3?24:53,M=16;
  const V=(x,y,z)=>new T.Vector3(x,y,z);
  const path=pose==='stand'?[[0,194,-158],[0,184,-216],[8,143,-258],[17,120,-308],[23,111,-381],[15,126,-427],[-24,158,-451]]:
     pose==='sit'?[[0,82,-119],[-58,51,-150],[-113,23,-117],[-135,18,-44],[-131,17,54],[-96,17,114],[-36,14,157]]:
     [[0,59,-164],[-67,39,-187],[-118,23,-132],[-120,17,-56],[-115,17,32],[-105,15,96],[-64,14,129]];
  if(coat===3)path.length=3;
  const c=new T.CatmullRomCurve3(path.map(p=>V(...p))),pts=c.getSpacedPoints(N);
  const a=[],idx=[],uv=[],len=c.getLength(),angles=[];
  for(let i=0;i<M;i++)angles.push([Math.cos(TAU*i/M),Math.sin(TAU*i/M)]);
  for(let j=0;j<=N;j++)for(let i=0;i<M;i++){
    const k=j*M+i,r=j*M+(i+1)%M;
    a.push(0,0,0);uv.push(j/N,TAU*i/M);
    if(j<N)idx.push(k,r,k+M,r,r+M,k+M);
  }
  // Tangential guard hairs use the same moving frame as the underlying pelt.
  let seed=513382;
  const rnd=()=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  const strands=[];
  for(let j=1;j<N-1;j++)for(let i=0;i<19;i++){
    const angle=rnd()*TAU,k=a.length/3,u=j/N,l=2.12+rnd()*5.94;
    strands.push(Math.cos(angle),Math.sin(angle),l,.39+1.73*rnd(),.13+.27*rnd(),.56-rnd());
    uv.push(u,angle,u,angle,u+l/len,angle);
    a.push(0,0,0,0,0,0,0,0,0);idx.push(k,k+1,k+2);
  }
  const geo=shape(T,a,idx,null,uv),mesh=add(parent,T,geo,material,true);
  const position=geo.attributes.position,normal=geo.attributes.normal;
  const delta=V(0,0,1),e=V(1,0,0),n=V(0,1,0),side=V(0,0,1),cur=pts.map(p=>p.clone());
  const standing=pose==='stand';
  mesh.frustumCulled=false;
  position.setUsage(T.DynamicDrawUsage);normal.setUsage(T.DynamicDrawUsage);
  function move(t,focus,walk,bob,near=true){
    geo.setDrawRange(0,near ? idx.length : N*M*6);
    for(let j=0;j<=N;j++){
      const u=j/N,q=pts[j],p=cur[j];
      p.copy(q);
      if(standing){
        // Raised tail on approach. Rotate the entire curve to keep its length.
        const a=1.038*focus+.062*Math.sin(t*1.24+u);
        p.y=194+Math.cos(a)*(q.y-194)-Math.sin(a)*(q.z+160)+bob;
        p.z=-160+Math.cos(a)*(q.z+160)+Math.sin(a)*(q.y-194);
        p.x+=u*u*(34+15*walk)*Math.sin(t*1.89-2.03*u);
      }else{
        const strength=coat===3 ? .22:1;
        p.z+=strength*u*u*(4+11*focus)*Math.sin(t*2.19-3.05*u);
        p.y+=strength*u*u*u*(2+22*focus)*(.51+.49*Math.cos(t*3.-u));
        p.x-=strength*u*u*9*Math.sin(t*1.3-u);
      }
    }
    e.set(1,0,0);
    for(let j=0;j<=N;j++){
      const p=cur[j],u=j/N;
      delta.subVectors(cur[Math.min(j+1,N)],cur[Math.max(j-1,0)]).normalize();
      side.crossVectors(delta,e).normalize();
      e.crossVectors(side,delta).normalize();
      const outer=16.26-u*3.67+Math.sin(u*4.4)*.8;
      const round=clamp(1.-(1.-u)*len/outer);
      const q=Math.sqrt(1.-round*round),radius=outer*q;
      for(let i=0;i<M;i++){
        n.copy(e).multiplyScalar(angles[i][0]).addScaledVector(side,angles[i][1]);
        position.setXYZ(j*M+i,p.x+n.x*radius,p.y+n.y*radius,p.z+n.z*radius);
        normal.setXYZ(j*M+i,n.x*q+delta.x*round,n.y*q+delta.y*round,n.z*q+delta.z*round);
      }
      if(near&&j>0&&j<N-1)for(let f=0;f<19;f++){
        const id=(j-1)*19+f,r=(N+1)*M+id*3,o=id*6;
        const dx=strands[o],dy=strands[o+1],l=strands[o+2],h=strands[o+3];
        const w=strands[o+4],wisp=strands[o+5];
        n.copy(e).multiplyScalar(dx).addScaledVector(side,dy);
        const x=dy*e.x-dx*side.x,y=dy*e.y-dx*side.y,z=dy*e.z-dx*side.z;
        const px=p.x+n.x*(radius-.31),py=p.y+n.y*(radius-.31),pz=p.z+n.z*(radius-.31);
        position.setXYZ(r,px+x*w,py+y*w,pz+z*w);
        position.setXYZ(r+1,px-x*w,py-y*w,pz-z*w);
        position.setXYZ(r+2,px+n.x*h+l*delta.x+x*wisp,py+n.y*h+l*delta.y+y*wisp,pz+n.z*h+l*delta.z+z*wisp);
        for(let m=0;m<3;m++)normal.setXYZ(r+m,n.x,n.y,n.z);
      }
    }
    position.needsUpdate=true;normal.needsUpdate=true;
  }
  move(0,0,0,0);
  return move;
}

export function contact(T,obj,pose,drive,scale){
  const dims={stand:[39,125,48,-120],sit:[28,107,66,30],loaf:[43,172,54,-72]}[pose];
  const mat=new T.ShaderMaterial({
    name:'校猫 · 贴地阴影',transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,
    uniforms:{stride:drive,toes:{value:new T.Vector4(...dims)},darkness:{value:pose==='loaf' ? .73:pose==='sit' ? .63:.21}},
    vertexShader:`
      varying vec2 p;
      void main(){p=position.xy*vec2(1.,-1.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`
      ${pawMotion}
      uniform vec4 toes,stride;
      uniform float darkness;
      varying vec2 p;
      float stamp(vec2 t,float f){
        vec2 paw=pawMotion(stride.x,f,step(0.,p.x));
        t.y+=paw.x*stride.y;
        vec2 d=vec2(abs(p.x),p.y)-t;
        d/=vec2(24.,32.);
        return .69*exp(-dot(d,d))*(1.-stride.y*paw.y*.029);
      }
      void main(){
        vec2 u=p/vec2(104.,169.);
        float amount=darkness*exp(-dot(u,u)*1.3);
        amount+=stamp(toes.xy,1.)+stamp(toes.zw,0.);
        gl_FragColor=vec4(.037,.025,.016,min(.78,amount));
        #include <colorspace_fragment>
      }`
  });
  const plane=new T.Mesh(new T.PlaneGeometry(464,640),mat);
  plane.scale.setScalar(scale*.001);plane.position.y=.0029;plane.rotation.x=-Math.PI/2;obj.add(plane);
  return plane;
}

// The long axis follows a surveyed strip of pavement. Lateral clearance
// leaves enough room for a sidestep while keeping the paws off the tactile strip.
export function stroll(anchor,cfg) {
  const [lo,hi,left,right]=cfg.walk;
  const s=Math.sin(cfg.yaw),c=Math.cos(cfg.yaw);
  let along=0,side=0,heading=0,speed=0,phase=0;
  let end=hi,cross=0,pause=1.65,evade=0,watch=0,previousGreeting=0,dash=1.1;
  let prevX=NaN,prevZ=NaN,vx=0,vz=0;
  // Visitor motion is measured in the pavement frame. A map jump is not a run.
  return function update(dt,cam,greeting,t,observed){
    const x=cam.x-cfg.x,z=cam.z-cfg.z;
    const q=x*s+z*c,across=x*c-z*s;
    const dx=q-along,dz=across-side,dist=Math.hypot(dx,dz);
    const active=!observed&&cam.y>cfg.y-.08&&cam.y<cfg.y+2.4;
    if(Number.isFinite(prevX)&&dt>0){
      const u=(q-prevX)/dt,v=(across-prevZ)/dt;
      if(u*u+v*v<72){
        const a=1-Math.exp(-dt*14);
        vx=mix(vx,u,a);vz=mix(vz,v,a);
      }else vx=vz=0;
    }
    prevX=q;prevZ=across;
    // Estimate the closest point on the two paths over the next second.
    const ux=vx-speed*Math.cos(heading),uz=vz-speed*Math.sin(heading);
    const eta=clamp(-(dx*ux+dz*uz)/(ux*ux+uz*uz+.001),0,1.07);
    const minSep=Math.hypot(dx+ux*eta,dz+uz*eta);
    const need=active&&(dist<(cfg.shy ? 1.23 : .61)||(dist<5.86&&minSep<.58));
    evade=Math.max(0,evade-dt);watch=Math.max(0,watch-dt);
    if(need&&evade<=0){
      // Check both the path to a refuge and the clearance after stopping.
      // The calibrated bounds keep paws off shop windows, steps and planters.
      let best=-1e5;
      const rush=Math.hypot(vx,vz);
      dash=1.06+.224*Math.min(5.,rush);
      const reach=Math.min(1.86,1.12+rush*.24);
      for(let i=0;i<20;i++){
        const a=i*TAU/20,u=clamp(along+Math.cos(a)*reach,lo,hi),v=clamp(side+Math.sin(a)*reach,left,right);
        const du=u-along,dv=v-side,d=Math.hypot(du,dv);
        if(d<.18)continue;
        const turn=Math.abs(angle(Math.atan2(dv,du)-heading)),delay=turn/9.4+.058;
        const ox=u-q,oz=v-across,h=clamp((ox*vx+oz*vz)/(rush*rush+.0001),delay+d/dash,2.1);
        const clear=Math.hypot(ox-h*vx,oz-h*vz);
        const x0=dx+vx*delay,z0=dz+vz*delay,rx=vx-dash*du/d,rz=vz-dash*dv/d;
        const mid=clamp(-(x0*rx+z0*rz)/(rx*rx+rz*rz+.0001),0,d/dash);
        const margin=Math.hypot(x0+rx*mid,z0+rz*mid);
        const score=4.17*Math.min(1.21,clear,margin)+.76*clear-.22*turn+.18*d;
        if(score>best){best=score;end=u;cross=v}
      }
      evade=1.17;pause=0;watch=0;
    }
    if(greeting>.45&&previousGreeting<=.45&&!cfg.shy&&evade<=0){
      const travel=clamp(dist-1.05,0,.65)/(dist||1);
      end=clamp(along+travel*dx,lo,hi);
      cross=clamp(side+travel*dz,left,right);
      pause=0;watch=3.8;
    }
    previousGreeting=greeting;
    const da=end-along,db=cross-side,length=Math.hypot(da,db);
    pause=Math.max(0,pause-dt);
    const face=observed||watch>0&&length<.09;
    const wanted=observed&&cfg.shy ? heading
      : face&&!cfg.shy ? Math.atan2(dz,dx) : length>.028 ? Math.atan2(db,da) : heading;
    const turn=angle(wanted-heading);
    const spin=pause>0&&!face?0:clamp(turn,-dt*(evade>0?9.4:4.08),dt*(evade>0?9.4:4.08));
    const before=heading;
    heading=angle(heading+spin);
    const moving=!observed&&pause<=0&&Math.abs(turn)<.24&&length>.017;
    const goal=moving?Math.min(evade>0 ? dash : watch>0 ? .47 : .273,Math.max(.043,length*(evade>0?8.1:4.81))):0;
    speed=mix(speed,goal,1-Math.exp(-dt*(evade>0?17:11.27)));
    const displacement=Math.min(speed*dt,length);
    // The centre advances only while the paws are in motion.
    const oldA=along,oldB=side;
    along=clamp(along+displacement*Math.cos(heading),lo,hi);
    side=clamp(side+displacement*Math.sin(heading),left,right);
    if(length<.023&&watch<=0&&evade<=0&&!observed&&pause===0){
      end=along>(lo+hi)*.5?lo:hi;
      cross=clamp(.14*Math.sin(t*.76),left,right);
      pause=3.32+1.42*Math.sin(t*.68);
    }
    anchor.position.set(cfg.x+along*s+side*c,cfg.y,cfg.z+along*c-side*s);
    anchor.rotation.y=cfg.yaw+heading;
    phase=(phase+Math.hypot(along-oldA,side-oldB)/(.276*cfg.scale)+Math.abs(angle(heading-before))*.284)%1;
    const gait=clamp(speed/.271+.39*clamp(Math.abs(spin)/(dt*2.2+.001)));
    return [phase,gait,gait*2.87*Math.cos(2*TAU*phase+.64)];
  };
}

// A complete paw cycle lasts 276 mm of forward travel. During the stance
// interval each pad cancels the displacement of the body, then swings forward.
export const pawMotion=`
vec2 pawMotion(float cycle,float fore,float side){
  float p=fract(cycle+side*.5+fore*.363);
  float swing=clamp((p-.538)/.462,0.,1.);
  float arc=sin(swing*3.14159265);
  return vec2(276.*(.269-p+smoothstep(0.,1.,swing)),arc*arc*27.);
}
`;
