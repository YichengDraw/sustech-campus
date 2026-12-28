import * as T from 'three';
import {texture} from '../gym/frame.js';
import {TAU} from '../center/kit.js';

// Single vertical mass on a spring with viscous damping. All distances are
// metres. The static spring extension is included in the rest position.
export function mechanism(){
 const mass=.744,K=31.29,omega=Math.sqrt(K/mass),frequency=omega/TAU;
 const damping=[.035,.15,.51],drive=[.58,frequency,2.03];
 const signal=new Float32Array(2*360);
 let pen=0,unplotted=0;
 const motion={amplitude:.0068,frequency,damp:1,drive:0,run:0,phase:0,x:0,v:0,base:0,rate:0,signal};
 function tick(dt){
  const w=TAU*drive[motion.drive],eta=2*damping[motion.damp]*omega;
  // Piecewise smooth motor ramp avoids impulses when switching frequencies.
  const ramp=(motion.run?1:0)-motion.rate;
  motion.rate+=ramp*(1-Math.exp(-dt*4.26));
  const last=motion.base;
  motion.phase=(motion.phase+w*dt)%TAU;
  motion.base=motion.rate*motion.amplitude*Math.sin(motion.phase);
  const vy=(motion.base-last)/dt;
  // Implicit midpoint integration for the linear spring and dashpot.
  const h=.5*dt,w2=K/mass,bmid=.5*(last+motion.base);
  const vmid=(motion.v+h*(w2*(bmid-motion.x)+eta*vy))/(1+h*eta+h*h*w2);
  motion.x+=dt*vmid;
  motion.v=2*vmid-motion.v;
  unplotted+=dt;
  if(unplotted>=1/60-1e-8){
   unplotted-=1/60;
   signal[pen*2]=motion.base;signal[pen*2+1]=motion.x-motion.base;
   pen=(pen+1)%360;
  }
 }
 function step(sec){
  if(!(sec>0))return;
  const n=Math.ceil(sec*480);
  for(let j=0;j<n;j++)tick(sec/n);
 }
 return Object.assign(motion,{step,driveHz:()=>drive[motion.drive],damping:()=>damping[motion.damp],first:()=>pen});
}
function chart(model){
 const map=texture(768,384,()=>{}),c=map?.image.getContext('2d');
 if(!c)return {map,draw(){}};
 map.generateMipmaps=false;map.minFilter=T.LinearFilter;
 const draw=()=>{
  c.fillStyle='#122735';c.fillRect(0,0,768,384);
  const line=(a,b,x,y,col='#304353',w=1)=>{
   c.beginPath();c.strokeStyle=col;c.lineWidth=w;c.moveTo(a,b);c.lineTo(x,y);c.stroke();
  };
  const label=(s,x,y,C='#c1c9d1',size=20)=>{
   c.font='500 '+size+'px "PingFang SC","Noto Sans CJK SC",sans-serif';
   c.fillStyle=C;c.fillText(s,x,y);
  };
  c.textBaseline='middle';
  label('惯性地震计     ·     示教',24,29,'#fbf7ef',27);
  label(model.driveHz().toFixed(2)+' Hz',343,29,'#81d6eb',24);
  label('阻尼比  '+model.damping().toFixed(3),493,29);
  label(model.run?'运行':'停止',682,29,model.run?'#c5d873':'#b4bdbd',23);
  for(let j=0;j<=24;j++)line(22+j*30,59,22+j*30,318,j%4?'#233841':'#475c65');
  for(let j=0;j<=8;j++)line(22,60+j*32,742,60+j*32,j===4?'#778b90':'#2b444e');
  for(let axis=0;axis<2;axis++){
   const col=axis?'#f4bc7b':'#7be0ee';
   c.lineWidth=2.93;c.strokeStyle=col;c.beginPath();
   for(let j=0;j<360;j++){
    const i=(model.first()+j)%360,s=model.signal[i*2+axis];
    const x=22+j*2,y=188-Math.max(-126,Math.min(126,s*1130));
    if(j)c.lineTo(x,y);else c.moveTo(x,y);
   }
   c.stroke();
   label(axis?'重物相对位移':'底座位移',axis?202:24,351,col,23);
  }
  label('1 大格 = 1 秒   共 6 秒',499,351,'#c8d2d5',20);
  map.needsUpdate=true;
 };
 draw();return {map,draw};
}
function helix(k,q,x,y,z){
 const points=[];
 for(let j=0;j<=112;j++){
  const t=j/112,a=TAU*t*8;
  points.push(new T.Vector3(.031*Math.cos(a),.237*t,.031*Math.sin(a)));
 }
 const g=new T.TubeGeometry(new T.CatmullRomCurve3(points),139,.0039,6,false);
 const node=new T.Mesh(g,k.mm.brushed);
 k.getZone().add(node);node.position.fromArray(q.pt(x,y,z));return node;
}
export function seismometer(q,x,B){
 const {k}=q,m=mechanism(),plot=chart(m);
 const panel=new T.Mesh(new T.PlaneGeometry(.681,.341),new T.MeshBasicMaterial({map:plot.map,toneMapped:false}));
 panel.name='惯性地震计 · 相对位移曲线';
 panel.position.fromArray(q.pt(x+.284,B+1.607,.34));panel.rotation.y=q.a;k.getZone().add(panel);
 q.ctr(x+.284,B+1.602,.304,.732,.411,.066,0x23333e,'trim');
 // The plate and the moving frame sit on two vertical guide rods.
 const c=x-.377,z=.286;
 q.ctr(x,B+1.199,z,1.372,.036,.397,0x8f9298,'brushed');
 q.ctr(x+.284,B+1.309,.284,.113,.207,.063,0x404c59,'trim');
 q.ctr(x+.284,B+1.225,.28,.224,.03,.153,0x263443,'trim');
 for(const s of [-1,1]){
  k.cyl(q.p(c+s*.223,z),B+1.322,.016,.21,0x3d4653,'alum');
  k.cyl(q.p(c+s*.223,z),B+1.229,.041,.034,0x777e81,'alum');
 }
 const movable=fn=>{
  const node=new T.Group();k.getZone().add(node);const binding=k.bind(node,fn);
  return y=>{node.position.y=y;binding.dirty=true;};
 };
 const frame=movable(()=>{
  q.ctr(c,B+1.381,z,.542,.041,.269,0x28425d,'trim');
  for(const p of [-1,1]){
   k.cyl(q.p(c+p*.215,z),B+1.666,.013, .558,0xa8adac,'brushed');
   k.cyl(q.p(c+p*.215,z),B+1.422,.026,.046,0xe4c89d,'brushed');
  }
  q.ctr(c,B+1.947,z,.493,.028,.087,0x475e6e,'brushed');
  q.ctr(c,B+1.645,z-.097,.181,.421,.032,0x1f3241,'trim');
  for(let j=0;j<15;j++)q.ctr(c+.061,B+1.5+j*.02,z-.072,j%5?.033:.055,.004,.004,0xe8d7ba,'lining');
 });
 const spring=helix(k,q,c,B+1.696,z);
 const mass=movable(()=>{
  k.cyl(q.p(c,z),B+1.635,.083,.116,0xb7823e,'brushed',false,false,'disc');
  for(const s of [-1,1])k.cyl(q.p(c,z),B+1.635+.047*s,.086,.014,0xe8b25c,'brushed',false,false,'disc');
  k.cyl(q.p(c,z),B+1.699,.025,.02,0x7c8285,'brushed');
  q.ctr(c+.097,B+1.637,z,.136,.009,.011,0xd26c32,'trim');
 });
 const controls=[
  [()=>m.run?'停止振动':'启动地震计',()=>{
   m.run=!m.run;
   return m.run?'蓝线是底座位移，橙线是重物相对底座的位移。':'底座正在停止，观察悬挂重物的余振。';
  }],
  ['调节振动频率',()=>{
   m.drive=(m.drive+1)%3;m.run=true;
   return '驱动 '+m.driveHz().toFixed(2)+' Hz · 固有频率 '+m.frequency.toFixed(2)+' Hz';
  }],
  ['调节阻尼',()=>{
   m.damp=(m.damp+1)%3;
   return '阻尼比 '+m.damping().toFixed(3)+' · '+['余振衰减较慢','中等阻尼','余振衰减较快'][m.damp];
  }]
 ];
 let repaint=0,off=7,active=false;
 const hooks=[];
 for(let [i,[label,doIt]]of controls.entries()){
  const u=x+(i-1)*.382;
  q.ctr(u,B+1.059,.621,.342,.117,.075,0xb3b8b3,'brushed');
  q.ctr(u-.113,B+1.056,.672,.068,.07,.036,[0x368d65,0x3c7698,0xc38954][i],'line');
  q.sign(u-.049,.663,u+.147,.663,B+1.058,.064,['启停','频率','阻尼'][i],'#182f3b');
  k.action(q.p(u-.111,.698),B+1.061,label,()=>{
   active=true;off=0;const msg=doIt();plot.draw();return msg;
  },1.869);
  hooks.push(k.interact.at(-1));
 }
 return {
  model:m,hooks,update(dt){
   if(!active)return;
   if(m.run)off=0;else off+=dt;
   m.step(dt);
   frame(m.base);mass(m.x);
   spring.position.y=B+1.696+m.x;
   spring.scale.y=(.237+m.base-m.x)/.237;
   if((repaint+=dt)>1/25){
    repaint=0;plot.draw();
   }
   if(!m.run&&off>6.7&&Math.abs(m.x)+Math.abs(m.v)<.00002)active=false;
  }
 };
}
