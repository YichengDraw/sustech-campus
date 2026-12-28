import {D,T,TAU,clamp,rng,smooth,wrap} from '../src/base.js';
import {shoalPass} from './carp.js';
import {observation} from './watch.js';

// Water keys are the same as world.json. The ellipses bound each feeding area,
// leaving room for the full length of a carp at the edge of the school.
const patches=[
  ['7659064',-88.60,-274.05,2.32,3.85,16,1],
  ['7659064',-95.44,-319.67,3.58,4.66,11,.91],
  ['7659064',-86.36,-236.12,4.29,3.25,10,.82],
  ['7659064', 85.26,-344.37,4.19,2.98, 9,.74],
  ['916169200',-148.28,490.63,4.14,2.43,18,.49],
  ['916169200',-261.38,412.38,3.34,2.48,17,.47]
];
function newShoal(spec,id,pass,group){
 const [waterKey,x,z,rx,rz,n,scale]=spec;
 let river=waterKey==='916169200';
 const water=D.g.water.find(k=>k.k===waterKey),y=water.y;
 const span=Math.max(rx,rz)*2+2.28;
 const {mesh,phase,loc,pattern,capture}=pass.make(x,z,y,span,n);
 group.add(mesh);
 const rand=rng(3773+97*id);
 const fish=Array.from({length:n},(_,i)=>{
   const a=i*2.39996+.04*id,r=.77*Math.sqrt((i+.76)/n);
   const size=scale*(.334+.288*rand());
   const palette=river?7:[0,2,3,4,1,6,0,1,5,1,2,0,3,4,6,1][i%16];
   pattern.setXYZW(i,.91+rand()*.21,palette,rand(),.64+rand()*.56);
   return {size,px:rx*Math.cos(a)*r,pz:rz*Math.sin(a)*r,
     vy:0,a:a+1.74,s:.12+rand()*.13,turn:0,phase:rand()*TAU,
     depth:.105+rand()*.19,base:.158+rand()*.164,seed:rand()*TAU,
     cycle:9.6+rand()*19,offset:rand()*20,headX:0,headZ:0,threat:0};
 });
 let tick=0,quiet=0,interest=0,fx=0;
 const drops=Array.from({length:3},()=>({waterKey,start:-30,power:0}));
 const school={waterKey,x,z,y,rx,rz,n,span,capture,mesh,fish,events:drops,visible:false,update,watch(){interest=9.2}};
 function tickSchool(dt,t,p,swim,pace){
    tick+=dt;
    let relX=p.x-x,relZ=p.z-z;
    let within=relX**2+relZ**2<43&&Math.abs(p.y-y)<3.65;
    quiet=clamp(quiet+(within&&!swim&&pace<.8?1:-2.5)*dt,0,7.4);
    interest=Math.max(0,interest-dt);
    let curious=river?0:smooth(1.3,5.4,quiet)*.60+smooth(0,3.1,interest)*.29;
    let mx=rx*(.22*Math.cos(tick*.176+id)*(1-curious)+clamp(relX/rx,-.64,.64)*curious),
        mz=rz*(.25*Math.sin(tick*.133+id)*(1-curious)+clamp(relZ/rz,-.61,.61)*curious);
    for(let i=0;i<n;i++){
      let a=fish[i];
      let rx0=a.px/rx,rz0=a.pz/rz,q=Math.hypot(rx0,rz0);
      let fx0=(mx-a.px)/rx,fz0=(mz-a.pz)/rz;
      let wx=fx0*.74-fz0*.80,wz=fz0*.74+fx0*.80;
      const heading=a.a;
      const noise=.71*Math.sin(.53*tick+a.seed)+.39*Math.sin(.98*tick-a.seed*2.81)+.15*Math.cos(.87*tick+heading);
      wx+=Math.cos(heading+noise)*.7;wz+=Math.sin(heading+noise)*.7;
      let shoveX=0,shoveZ=0,alignmentX=0,alignmentZ=0,near=0;
      for(let j=0;j<n;j++){
        if(i===j)continue;
        let b=fish[j],dx=a.px-b.px,dz=a.pz-b.pz,d2=dx*dx+dz*dz;
        if(d2>1.55)continue;
        const safe=(a.size+b.size)*.68;
        if(d2<safe*safe){
          let d=Math.sqrt(d2)+1e-5,k=(1-d/safe)/d;
          shoveX+=k*dx;shoveZ+=k*dz
        }
        let k=1.55-d2;
        alignmentX+=k*Math.cos(b.a);alignmentZ+=k*Math.sin(b.a);near+=k
      }
      wx+=shoveX*3+alignmentX*.29/Math.max(.45,near);
      wz+=shoveZ*3+alignmentZ*.29/Math.max(.45,near);
      const dx=a.px-relX,dz=a.pz-relZ;
      let range=Math.hypot(dx,dz);
      if(within&&range<(swim?2.98:2.22)&&(swim||pace>2.55)){
        let danger=(1-smooth(.49,swim?2.98:2.22,range));
        a.threat=Math.max(a.threat,danger);
        wx+=danger*dx/Math.max(.01,range)*4.56;
        wz+=danger*dz/Math.max(.01,range)*4.56
      }else a.threat*=Math.exp(-1.06*dt);
      let inward=smooth(.63,.93,q)*4.5;
      wx-=rx0*inward;wz-=rz0*inward;
      let dv=wrap(Math.atan2(wz,wx)-heading);
      const steer=clamp(dv*2.57,-1.82-a.threat*1.75,1.82+a.threat*1.75);
      a.turn+=(steer-a.turn)*(1-Math.exp(-5.52*dt));
      a.a=wrap(heading+a.turn*dt);
      let speed=(.177+.062*Math.sin(a.seed+tick*.92)+.065*Math.sin(.533*tick-i*1.47)+a.threat*1.08)*(river?.87:1);
      a.s+=(speed-a.s)*(1-Math.exp(-2.84*dt));
      a.px+=dt*a.s*Math.cos(a.a);a.pz+=dt*a.s*Math.sin(a.a);
      q=Math.hypot(a.px/rx,a.pz/rz);
      if(q>.992){a.px*=.992/q;a.pz*=.992/q}
      // Individual rises to the surface followed by a small expanding ring.
      let ph=(tick+a.offset)%a.cycle;
      const rise=!river?1-smooth(.19,1.25+curious*.35,Math.min(ph,a.cycle-ph)):0;
      let target=a.base+.056*Math.sin(a.seed+tick*.66)-.032*curious;
      target=Math.max(.096,target)*(1-rise)+.072*rise+.246*a.threat;
      a.depth+=dt*3.91*(target-a.depth);
      a.phase=(a.phase+dt*(3.3+8.25*a.s/Math.max(.24,a.size)) )%TAU;
      a.headX=x+a.px+Math.cos(a.a)*a.size*.36;
      a.headZ=z+a.pz+Math.sin(a.a)*a.size*.36;
      if(!river&&ph<dt&&a.threat<.27&&a.depth<.11){
        let drop=drops[(fx++)%drops.length];drop.x=a.headX;drop.z=a.headZ;drop.start=t;drop.power=.54*a.size/.56
      }
    }
 }
 function update(dt,t,camera,night){
   const p=camera.position;
   let distance=(p.x-x)**2+(p.z-z)**2+(p.y-y)**2;
   school.visible=distance<43*43;
   mesh.visible=school.visible&&p.y<y+.015;
   if(!school.visible){quiet=interest=0;return}
   const player=D.player;
   let swim=!!player?.swim&&(Math.abs(player.feet.y-y)<2.1);
   let pace=player?.speed||0;
   let nSteps=Math.max(1,Math.ceil(dt/.049)),h=Math.min(dt/nSteps,.05);
   for(let j=0;j<nSteps;j++)tickSchool(h,t,p,swim,pace);
   for(let i=0;i<n;i++){
     let q=fish[i];
     loc.setXYZW(i,x+q.px,y-q.depth,z+q.pz,q.size);
     phase.setXYZW(i,Math.cos(q.a),Math.sin(q.a),q.phase,clamp(-q.turn*.38,-1,1))
   }
   loc.needsUpdate=phase.needsUpdate=true
 }
 return school
}
export function buildFish({H,climate}){
 const group=new T.Group();group.name='阅湖锦鲤 · 大沙河鱼群';
 const pass=shoalPass(climate?.quality??1),schools=patches.map((s,i)=>newShoal(s,i,pass,group));
 let anchor=[-92.52,H(-92.52,-274.05)+1.65,-274.05],target=[-88.83,33.85,-274.05];
 const watch=observation({name:'锦鲤',pos:[-91.44,34.56,-274.05],point:target,zoom:2.12,range:3.76,
   hint:'静候一会儿，锦鲤会向岸边游来',onUse:()=>schools[0].watch()});
 const spawns=[{name:'阅湖 · 锦鲤',pos:anchor,target,kind:'风景',aliases:['湖畔观鱼','鱼群','水边','水岸生态'],
    desc:'站在湖畔朝下看，按 E 拉近视野。安静等一会儿，锦鲤会靠近。'}];
 function update(dt,t,camera,night){
   watch.update(dt);
   for(let a of schools)a.update(dt,t,camera,night)
 }
 function dispose(){pass.dispose();for(let s of schools){s.mesh.geometry.dispose();s.mesh.material.dispose()}}
 return {group,schools,events:schools.flatMap(k=>k.events),spawns,interact:[watch.sensor],update,dispose}
}

