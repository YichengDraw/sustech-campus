import {PI,TAU,rand,clamp} from '../../science/kit.js';
export {PI,TAU,rand,clamp};
export const ground=.098,top=5.81,graphite=0x21252a,satin=0xabafb1,milk=0xece7df;
export function panel(k,x,z,yaw=0){
 const f=k.axis(x,z,x+Math.cos(yaw),z-Math.sin(yaw));
 const box=(u,y,v,w,h,d,c=milk,m='inside',solid=false)=>f.box(m,u,y,v,w,h,d,c,solid);
 const rod=(u,y,v,U,Y,V,r,c=satin,m='rail',t=1,n=8)=>k.beam(m,f.at(u,y,v),f.at(U,Y,V),r,c,t,n);
 const shape=(g,u,y,v,w,h,d,c,m='inside',a=0,p=0,r=0)=>k.shape(m,g,f.at(u,y,v),[w,h,d],c,f.a+a,p,r);
 const label=(u,y,v,w,h,uv,id='maeLabels')=>f.side(id,u-w/2,u+w/2,y-h/2,y+h/2,v,0xffffff,uv);
 const patch=(u,y,v,w,h,col,axis=1)=>{
  const z=v,sign=Math.sign(axis);
  f.side('inside',u-.5*w*sign,u+.5*w*sign,y-h*.5,y+h*.5,z,col);
 };
 const control=(u,y,v,a,b,range=1.99)=>k.interact(f.at(u,y,v),a,b,range);
 const shade=(u,y,v,w,d)=>{
  k.face('shadow',f.at(u-w/2,y+.004,v+d/2),f.at(u+w/2,y+.004,v+d/2),f.at(u+w/2,y+.004,v-d/2),f.at(u-w/2,y+.004,v-d/2),0x261f16);
 };
 const place=(u,v,angle=0)=>{
  const [a,,d]=f.at(u,0,v);return panel(k,a,d,yaw+angle);
 };
 return {k,f,at:f.at,yaw,box,solid:f.solid,shape,rod,label,control,place,patch,shade};
}
export function canvas(k,name,w,h,{lit=true,repeat=false,fast=false,emission=0}={}){
 const {T}=k,c=document.createElement('canvas');c.width=w;c.height=h;
 const ctx=c.getContext('2d',{alpha:false}),map=new T.CanvasTexture(c);
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=fast?1:8;
 if(fast){map.generateMipmaps=false;map.minFilter=T.LinearFilter;}
 if(repeat)map.wrapS=map.wrapT=T.RepeatWrapping;
 const m=lit?k.mat.inside.clone():new T.MeshBasicMaterial({toneMapped:false,vertexColors:true});
 if(lit){
  m.customProgramCacheKey=k.mat.inside.customProgramCacheKey;
  m.onBeforeCompile=k.mat.inside.onBeforeCompile;
  if(emission){m.emissive.setHex(0xffffff);m.emissiveMap=map;m.emissiveIntensity=emission;}
 }
 m.map=map;m.name=name;k.mat[name]=m;
 const dispose=k.materials.dispose;
 k.materials.dispose=()=>{map.dispose();dispose()};
 return {ctx,map,mat:m,name,c};
}
export function print(c,s,x,y,size,color='#203c48',align='left',max=1250,weight=500){
 c.fillStyle=color;c.font=weight+' '+size+'px "Noto Sans CJK SC","PingFang SC",sans-serif';
 c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y,max);
}
export function stroke(c,points,col='#4c676e',width=1){
 c.strokeStyle=col;c.lineWidth=width;c.beginPath();
 for(let [x,y] of points)c.lineTo(x,y);
 c.stroke();
}
export function disc(c,x,y,r,fill,edge,line=1){
 c.beginPath();c.arc(x,y,r,0,Math.PI*2);
 if(fill){c.fillStyle=fill;c.fill();}
 if(edge){c.strokeStyle=edge;c.lineWidth=line;c.stroke();}
}
export function artwork(k){
 const W=2048,H=1024;
 const {ctx:c}=canvas(k,'maeLabels',W,H,{emission:.043});
 let x=0,y=0,height=0,keys=new Map();
 function add(name,w,h,fn){
  if(keys.has(name))return keys.get(name);
  if(x+w+3>=W){x=0;y+=height+4;height=0;}
  if(y+h+3>H)throw Error('力航展板画布已满 '+name+' '+[x,y,w,h]);
  c.save();c.translate(x+1,y+1);c.beginPath();c.rect(0,0,w,h);c.clip();
  c.fillStyle='#f3f4ef';c.fillRect(0,0,w,h);
  fn(c,w,h);c.restore();
  const u=(x+1.5)/W,v=1-(y+h+.5)/H,U=(x+w+.5)/W,V=1-(y+1.5)/H;
  const rect=[u,v,U,v,U,V,u,V];
  keys.set(name,rect);x+=w+3;height=Math.max(height,h);
  return rect;
 }
 function tag(title,subtitle,accent='#166672'){
  return add(title,354,80,(c,w,h)=>{
   c.fillStyle=accent;c.fillRect(0,0,w,h);
   c.fillStyle='#f0b46c';c.fillRect(12,12,3,56);
   print(c,title,27,26,27,'#faf7ed','left',307,700);
   print(c,subtitle,27,58,14,'#e8efe8','left',309,500);
  });
 }
 function badge(title){
  return add(title,239,53,(c,w,h)=>{
   c.fillStyle='#8a989c';c.fillRect(0,0,w,3);
   print(c,title,w/2,27,23,'#18343d','center',220,700);
   c.fillStyle='#34788a';c.fillRect(0,h-6,w*.36,6);
  });
 }
 return {add,tag,badge,used:()=>({x,y,height,count:keys.size})};
}
export function stool(f,x,z,roll=true,label='坐在实验凳',orientation=0){
 const {box,rod,k,at,shape,shade}=f,b=ground,steel=0x999b9e;
 const u=f.place(x,z,orientation),c=0x232627;
 u.rod(0,b+.098,0,0,b+.423,0,.032,satin);
 u.rod(0,b+.116,0,0,b+.302,0,.044,c,'seatBase');
 if(roll){
  for(let i=0;i<5;i++){
   const a=TAU*i/5,s=Math.sin(a)*.246,v=Math.cos(a)*.246;
   u.rod(0,b+.123,0,s,b+.077,v,.017,satin);
   u.shape('cyl1',s,b+.041,v,.037,.045,.037,c,'seatBase',a+1.267,0,PI*.5);
  }
  u.shape('ring',0,b+.188,0,.435,.435,.416,steel,'rail',0,PI*.5);
  for(let t of [-1,1])u.rod(0,b+.188,0,t*.209,b+.188,0,.009,steel);
 }else for(let t of [-1,1])for(let s of [-1,1])u.rod(t*.161,b+.017,s*.143,t*.123,b+.414,s*.122,.012,steel);
 u.rod(0,b+.43,0,0,b+.486,0,.181,graphite,'fabric',1,16);
 u.rod(0,b+.422,0,0,b+.439,0,.183,steel,'rail',1,16);
 u.rod(0,b+.389,0,0,b+.422,0,.148,c,'seatBase',1.19,12);
 u.solid(0,b+.249,0,.375,.483,.376);u.shade(0,b,0,.858,.783);
 if(label)k.seat(...u.at(0,b+.475,0),-u.yaw,label);
}
export function workstation(f,lit,deck=.756,style='classic',arm=false){
 const {box,shape,rod,label}=f;
 const w=style==='wide'?.592:.531,h=w*.564,y=deck+.278;
 if(arm){
  rod(-.024,deck,0,-.024,deck+.348,0,.018,0x555a59,'seatBase');
  rod(-.024,deck+.238,0,-.169,deck+.343,-.083,.024,0x44484b,'seatBase');
  rod(-.169,deck+.343,-.083,0,deck+.309,.049,.024,graphite,'seatBase');
  box(-.024,deck+.019,0,.074,.072,.097,0x363b40,'seatBase');
 }else{
  box(0,deck+.008,0,.192,.016,.169,0x36383a,'seatBase');
  box(0,deck+.166,-.018,.064,.306,.047,0x33383b,'seatBase');
 }
 box(0,y-.007,.082,w+.025,h+.037,.038,0x16191a);
 box(0,y,.057,.235,.177,.036,graphite);
 box(0,y,.102,w,h,.005,0x232932,'inside');
 box(.198,y-h*.5-.021,.102,.007,.0035,.004,0x96ceb8,'beacon');
 if(lit)label(0,y,.105,w-.005,h-.005,lit.uv,lit.id);
 const x=-.032,v=.337;
 box(x,deck+.008,v,.389,.016,.118,0x181b1e);
 for(let i=0;i<5;i++)box(x-.025,deck+.018,v-.046+i*.022,.322,.011,.017,0x303336);
 box(x+.167,deck+.018,v,.034,.012,.096,0x393b3d);
 shape('cushion',.225,deck+.017,.331,.064,.029,.094,0x252628,'seatBase');
 const p=[[w*.291,y-.106,.058],[.216,deck+.007,-.036],[.319,deck+.007,.017],[.306,deck+.007,.209],[.224,deck+.009,.293]];
 for(let i=1;i<p.length;i++)rod(...p[i-1],...p[i],.0023,0x1e2325,'seatBase',1,5);
}


export function roundLabel(f,x,y,z,r,uv,id='maeLabels',n=24){
 const center=f.at(x,y,z),uc=(uv[0]+uv[4])*.5,vc=(uv[1]+uv[5])*.5;
 let a,ua,va;
 for(let i=0;i<=n;i++){
  const t=TAU*i/n,c=Math.cos(t),s=Math.sin(t),b=f.at(x+r*c,y+r*s,z);
  const ub=uc+c*(uv[2]-uv[0])*.5,vb=vc+s*(uv[5]-uv[1])*.5;
  if(i>0)f.k.face(id,a,b,center,center,0xffffff,[ua,va,ub,vb,uc,vc,uc,vc]);
  a=b;ua=ub;va=vb;
 }
}
export function flexibleCord(f,path,r=.004,col=0x1d2024,n=0){
 const {T}=f.k;
 const curve=new T.CatmullRomCurve3(path.map(p=>new T.Vector3(...p)));
 const points=curve.getPoints(n||path.length*2.51|0);
 for(let j=1;j<points.length;j++){
  const p=points[j-1],q=points[j];
  f.rod(p.x,p.y,p.z,q.x,q.y,q.z,r,col,'seatBase',1,5);
 }
}

