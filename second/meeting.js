// Central conference table, scaled from the M101 photograph. Position and
// labels of movable equipment are interpretive. All coordinates in metres.
export function meetingKit(k,base){
 const {box,beam,axis}=k;
 const y=base+.752, ivory=0xf2f0df, charcoal=0x28292b, shadow=0xc3ae84;
 function cylinder(x,z,h,r,d,c,m='edge',segments=14){
  beam(m,[x,h,z],[x,h+d,z],r,c,1,segments)
 }
 // Three recessed power grommets set between the table leaf joints.
 for(const z of [-59.055,-57.346,-55.107]){
  const x=z===-55.107?12.022:11.647;
  cylinder(x,z,y+.0003,.067,.002,0x9d8a68);
  cylinder(x,z,y+.0024,.064,.003,0x8d8e8a,'rail',18);
  cylinder(x,z,y+.0057,.053,.002,0x5b5d5b);
  box('edge',x+.024,y+.0083,z,.024,.002,.028,charcoal)
 }
 // Desktop conference microphone on a three-legged folding base.
 const mx=11.796,mz=-55.575;
 for(let i=0;i<3;i++){
  let a=i*Math.PI*2/3+.21,fx=mx+.099*Math.sin(a),fz=mz+.099*Math.cos(a);
  cylinder(fx,fz,y+.001,.013,.009,charcoal);
  beam('rail',[fx,y+.009,fz],[mx,y+.104,mz],.006,0x575758,1,7)
 }
 cylinder(mx,mz,y+.087,.017,.067,charcoal);
 beam('dark',[mx-.068,y+.183,mz+.014],[mx+.093,y+.136,mz-.018],.016,charcoal,1,10);
 beam('rail',[mx-.03,y+.171,mz+.006],[mx-.019,y+.168,mz+.004],.017,0x818389,1,9);
 beam('edge',[mx-.088,y+.189,mz+.018],[mx-.039,y+.174,mz+.008],.024,0x302f33,1,11);
 // Socket strip and the adapter next to the computer.
 const xf=11.416,zf=-55.533,S=axis(xf,zf,xf+.994,zf-.11);
 S.box('edge',0,y+.002,0,.339,.0035,.078,shadow);
 S.box('edge',0,y+.019,0,.337,.032,.076,ivory);
 for(let u of [-.109,-.036,.037,.11]){
  for(let sign of [-1,1])S.box('edge',u+.012,y+.0358,.013*sign,.013,.0018,.004,0x504b41);
  S.box('edge',u-.012,y+.036,0,.005,.002,.012,0x666257)
 }
 S.box('edge',.147,y+.036,0,.019,.004,.031,0xbf4120);
 S.box('dark',-.107,y+.065,0,.052,.058,.049,charcoal);
 S.box('dark',.038,y+.058,0,.067,.042,.048,charcoal);
 // Soft leads lie on the desk, rising only at their actual plugs.
 function wire(f,n=24,r=.0039,c=charcoal){
  let p=f(0);
  for(let i=1;i<=n;i++){
   const end=f(i/n);beam('edge',p,end,r,c,1,6);p=end
  }
 }
 const loop=(x,z,a,b,phase=Math.PI*.5,turns=1.74)=>s=>[x+a*(1-.18*s)*Math.sin(phase+s*Math.PI*2*turns)+s*.038,y+.005+.0048*s,z+b*Math.cos(phase+s*Math.PI*2*turns)+s*.024];
 wire(loop(11.49,-57.59,.238,.095,.413),39,.0033,0x3e4143);
 wire(t=>[11.308-.085*Math.sin(4.35*t)+.111*t,y+.006+.085*(1-t)**6,-55.52-.39*t+.127*Math.sin(t*8)],21);
 wire(t=>[mx+.091-.441*t+.041*Math.sin(t*9),y+.009+.129*(1-t)**7,mz-.018-.29*Math.sin(t*Math.PI)+.038*t],25);
 wire(t=>[11.445-.07*t+.134*Math.sin(7.3*t),y+.008+.075*(1-t)**6,-55.534+1.619*t+.08*Math.sin(4.81*t)],36);
 box('edge',11.373,y+.032,-53.911,.032,.017,.021,0x22282c);
 // Pen, thin bound notebook and a stack of indexing slips.
 for(let [x,z,w,d,a,c] of [[12.351,-56.234,.166,.218,.15,0xd9b36c],[10.801,-58.965,.181,.245,-.155,0x486d73],[12.557,-58.688,.162,.225,.074,0xc27455]]){
  const f=axis(x,z,x+Math.cos(a),z-Math.sin(a));
  f.box('edge',0,y+.003,0,w+.004,.004,d+.004,c);
  f.box('edge',0,y+.011,0,w-.005,.014,d-.002,ivory);
  f.box('edge',0,y+.019,0,w+.004,.002,d+.005,c);
  f.box('edge',-w*.48,y+.012,0,.008,.019,d+.004,c);
  f.box('edge',w*.31,y+.0208,0,.006,.0017,d+.007,charcoal);
  f.box('edge',-.018,y+.0219,-.048,.083,.001,.027,0xe7dcb9);
  f.box('edge',-.013,y+.0228,-.049,.055,.001,.002,0x60675e);
  beam('rail',f.at(w*.591,y+.005,.07),f.at(w*.61,y+.005,-.069),.0048,0x313945,1,7);
  beam('rail',f.at(w*.602,y+.005,-.031),f.at(w*.61,y+.005,-.044),.0055,0xccb596,1,7)
 }
}
export function paperCup(k,x,y,z,angle){
 const {beam,axis}=k;
 const r=.041,r0=.029;
 // Tapered waxed paper with a pale print and a rolled upper edge.
 beam('edge',[x,y+.001,z],[x,y+.092,z],r0,0xf4efce,r/r0,16);
 beam('edge',[x,y+.091,z],[x,y+.095,z],.043,0xf8f6df,1,16);
 beam('edge',[x,y+.095,z],[x,y+.0958,z],.039,0xbfb485,1,16);
 beam('edge',[x,y+.024,z],[x,y+.033,z],.0327,0xd4cb72,1.04,16);
 beam('edge',[x,y+.071,z],[x,y+.074,z],.0387,0xe7c873,1.016,16);
 const q=axis(x,z,x+Math.cos(angle),z-Math.sin(angle));
 for(let s of [-1,1])q.box('edge',0,y+.057,s*.037,.022,.015,.002,0x90ac63);
}
