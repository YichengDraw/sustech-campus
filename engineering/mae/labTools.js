import {roundLabel,flexibleCord,PI,TAU,panel,rand,graphite,satin,ground as Y,print,stroke,disc} from './hardware.js';

export const azure=0x19559a,frame=0x9b9d97,stainless=0xb5b6b1,black=0x262828,rubber=0x333434;
export function wheel(f,x,y,z,r=.069,glass=false){
 const {box,rod,shape}=f;
 rod(x,y+r,z,x,y+r*2.72,z,.018,frame,'rail');
 rod(x-.035,y+r,z,x+.035,y+r,z,r,glass?0xd4d0bf:rubber,'seatBase',1,10);
 rod(x-.043,y+r,z,x+.043,y+r,z,r*.556,0x969a9b,'rail');
 for(let t of [-1,1])box(x+t*.039,y+r*1.519,z,.009,r*1.37,.047,stainless,'rail');
}
export function table(f,x,z,y,width,depth,col=stainless,running=true,doors=false){
 const {box,rod,shade}=f;
 const m=col===stainless?'rail':'seatBase';
 box(x,y-.032,z,width,.06,depth,col,m);
 box(x,y-.079,z,width-.062,.04,depth-.057,col,'seatBase');
 for(let u of [-1,1])for(let v of [-1,1]){
  const a=x+u*(width*.5-.087),b=z+v*(depth*.5-.082);
  box(a,(Y+y+.064)*.5,b,.061,y-Y-.136,.063,col,m);
  if(running)wheel(f,a,Y,b,.046);
  else box(a,Y+.047,b,.103,.088,.111,0x323438,'seatBase');
 }
 for(let t of [-1,1]){
  box(x,Y+.203,z+t*(depth*.5-.086),width-.166,.051,.054,col,m);
  box(x+t*(width*.5-.083),Y+.209,z,.044,.063,depth-.158,col,m);
 }
 if(doors){
  box(x,(Y+y+.069)*.5,z,width-.21,y-Y-.326,depth-.14,col,'seatBase');
  for(let u of [-1,1]){
   const w=(width-.241)*.5;
   box(x+.505*w*u,(Y+y+.061)*.5,z+depth*.5-.043,w,y-Y-.348,.042,col,m);
   box(x+.089*u,(Y+y+.116)*.5,z+depth*.5-.008,.029,.113,.038,0x333a3e);
  }
 }
 f.solid(x,(y+Y)*.5,z,width,y-Y,depth);
 f.shade(x,Y,z,width+.843,depth+.791);
}
export function trimDial(ink){
 return ink.add('dial',133,133,(c,w,h)=>{
  c.fillStyle='#4d565b';c.fillRect(0,0,w,h);
  disc(c,66.5,66.5,65,'#f3f3ed','#b3b3ac',2);
  for(let i=0;i<=64;i++){
   const a=(-.374+i*1.75/64)*Math.PI,t=i%8===0?43:51;
   const x=Math.sin(a),y=-Math.cos(a);
   stroke(c,[[66+x*58,66+y*58],[66+x*t,66+y*t]],'#1e2731',1.31);
   if(i%8===0)print(c,String(i/8),66+x*35,66+y*35,10,'#193a48','center');
  }
  print(c,'MECH',66,68,13,'#242a2d','center');disc(c,66.5,66.5,4,'#273040');
 });
}
export function pressure(f,x,y,z,r,ink,a=0){
 f.rod(x,y,z-.061,x,y,z+.009,r,0x36393c,'seatBase',1,16);
 f.rod(x,y,z+.008,x,y,z+.018,r*.989,stainless,'rail',1,18);
 roundLabel(f,x,y,z+.019,.944*r,trimDial(ink));
 f.rod(x,y,z+.023,x+Math.sin(a)*r*.761,y+Math.cos(a)*r*.761,z+.023,.0027,0xb53629,'seatBase');
}
export function motor(f,x,y,z,dir=1,m=1,c=0x648170){
 const {rod,shape,box}=f;
 const a=y+.179*m;
 rod(x-.181*m,a,z,x+.181*m,a,z,.131*m,c,'seatBase',1,14);
 for(let j=-3;j<=3;j++)rod(x+j*.04*m-.006,a,z,x+j*.04*m+.006,a,z,.149*m,c,'seatBase',1,14);
 rod(x+.173*dir*m,a,z,x+.237*dir*m,a,z,m*.142,c,'inside',.871,14);
 rod(x+.236*dir*m,a,z,x+.249*dir*m,a,z,.109*m,0x292e2e,'seatBase',1,12);
 box(x,a+.124*m,z,.133*m,.081*m,.117*m,c);
 box(x,y+.036*m,z,.363*m,.071*m,.243*m,c,'seatBase');
 flexibleCord(f,[[x,y+.12*m,z+.074],[x+.216*dir*m,y+.057*m,z+.217*m],[x+.338*dir*m,y+.024*m,z+.201*m],[x+.321*dir*m,y+.008*m,z+.136*m],[x+.256*dir*m,y-.056*m,z+.107*m]],.007,black,12);
}
export function crank(f,x,y,z,r,col=0x252b2c){
 const {shape,rod}=f;
 for(let j=-1;j<=1;j++)shape('ring',x,y,z,r*(2+.065*j),r*(2+.065*j),r*4.32,col,'seatBase');
 for(let j=0;j<3;j++){
  const a=j*TAU/3+.258;
  rod(x,y,z-.009,x+r*Math.cos(a),y+r*Math.sin(a),z,.008,col,'seatBase');
 }
 rod(x,y,z-.069,x,y,z+.034,.023,col,'seatBase',1,12);
 rod(x,y,z+.032,x,y,z+.036,.017,satin,'rail');
 rod(x+r*.684,y+r*.183,z,x+r*.684,y+r*.183,z+.087,.012,graphite,'seatBase');
}
export function switches(f,x,y,z){
 f.box(x,y,z,.196,.069,.036,0xf3f4ed);
 for(let j=-1;j<=1;j++){
  const a=x+j*.059;
  f.rod(a,y,z+.012,a,y,z+.043,.019,0x5c666b,'seatBase');
  f.rod(a,y,z+.041,a,y,z+.06,.016,[0x498e76,0xb84334,0xca943c][j+1]);
 }
}
export function part(k,g,f,x,y,z,fn){
 const q=new k.T.Group();q.position.fromArray(f.at(x,y,z));q.rotation.y=f.yaw;g.add(q);
 k.under(q,()=>fn(panel(k,0,0),q));return q;
}

