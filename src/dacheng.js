import {T,D,PI,TAU,col,point,addBox,addSeat,clamp,standard,landmarkGroup} from './base.js';
import {Batch,Soup,CN,sign,paintTexture} from './geom.js';
import {seatGeo} from './eduFixtures.js';
function screen(){
 const tex=paintTexture('礼堂大屏',1536,864,(c,w,h)=>{
   let g=c.createLinearGradient(0,0,w,h);
   g.addColorStop(0,'#960c11');g.addColorStop(.64,'#c71a21');g.addColorStop(1,'#930407');c.fillStyle=g;c.fillRect(0,0,w,h);
   c.globalCompositeOperation='screen';c.lineWidth=2;
   for(let k=0;k<125;k++){
    let v=k/125;c.strokeStyle='rgba(255,184,110,'+(.022+.047*v)+')';
    c.beginPath();c.moveTo(-38,731+140*v);c.bezierCurveTo(423,466+411*v,883,1020-185*v,1578,527+239*v);c.stroke()
   }
   c.strokeStyle='#fea494';c.globalAlpha=.61;c.lineWidth=2;
   for(let [x0,x1,flip] of [[19,507,1],[1081,1523,-1]]){
    for(let u=x0;u<x1;){
      let ht=((u*1331)%1009/1009)*147+57,width=19+u*37%33;
      if(u<180||u>1446)ht*=1.44;
      let bottom=789+23*Math.sin(u*.018);
      c.strokeRect(u,bottom-ht,width,ht);
      for(let i=8;i<ht;i+=9)c.fillStyle=i%7?'#530906':'#ba6234',c.fillRect(u+4,bottom-i,width-8,2);
      u+=width+6
    }
   }
   c.globalCompositeOperation='source-over';c.globalAlpha=1;
   c.fillStyle='#fff8ef';c.font='570 37px '+CN;c.textAlign='left';c.fillText('SUSTech  南方科技大学',75,92);
   c.font='480 26px '+CN;c.textAlign='right';c.fillText('南方科技大学商学院',1451,91);
   c.fillStyle='#fff6e9';c.globalAlpha=.49;c.fillRect(75,126,1372,2);c.globalAlpha=1;
   c.font='590 101px '+CN;c.textAlign='center';c.fillText('大 成 礼 堂',w*.5,416);
   c.font='500 29px Georgia,serif';c.fillText('D A C H E N G    A U D I T O R I U M',w*.5,506);
   c.font='500 24px '+CN;c.fillText('中国 · 深圳',w*.5,674);
 });
 return standard('dc114',0xffb5ac,.414,.013,{map:tex,emissive:0xffdad2,emissiveMap:tex,emissiveIntensity:.764})
}
// The wall, screen, stage and wood lectern follow the April 2024 opening
// photographs. Row count and aisle geometry are an estimate within the plan.
export function dacheng(kit){
 const {P,F,a,f,k,para,wall,box,doorway,steps,inside:b,trim:t,ground,r,panel,spot}=kit;
 const x0=97.55,x1=114.84,z0=20.67,z1=41.39,xc=(x0+x1)*.5;
 const y=F[0],top=F[2]-.37,stage=y+.323;
 const oak=0xe7b77b,cherry=0x804121,edge=0x342d27;
 wall(P(x1,z0),P(x1,z1),y,top,'veneer',oak,.282);
 for(let z of [z0,z1])wall(P(x0,z),P(x1,z),y,top,'veneer',oak,.289);
 const gates=[[z0,28.06],[28.06,34.21],[34.21,z1]];
 for(let [i,[z,T]]of gates.entries()){
  if(i===1)wall(P(x0,z),P(x0,T),y,top,'veneer',oak,.219);
  else doorway(P(x0,z),P(x0,T),y,top,{w:1.575,center:(T-z)*.514,k:'veneer',c:oak,label:'大成礼堂',en:'114  AUDITORIUM',edge:0x603219})
 }
 panel('大成礼堂','DACHENG AUDITORIUM',P(x0-.176,31.124),2.73,3.99,1.116,a-PI/2,{bg:'#65341e',color:'#ffe5b9',weight:550,pixels:896});
 for(let tx of [x0+.148,x1-.182]){
   for(let v=z0+.37;v<z1-.14;v+=.707){
    if(tx<xc&&(v>22.86&&v<25.425||v>36.486&&v<39.424))continue;
    box('tint',P(tx,v),.029,.014,y,top,0x935b33,a,false,t,false)
   }
   for(let v of [25.48,36.09])for(let i=0;i<3;i++)box('ink',P(tx,v),.226,.47,4.423+i*.463,4.853+i*.463,0xf9f9f9,[0,a,.1],false,b,false)
 }
 for(let u=xc-8.144;u<xc+8.481;u+=.681){
  for(let x of [z0+.161,z1-.162])box('tint',P(u,x),.012,.033,y,top,0x9d6341,a,false,t,false);
 }
 box('veneer',P(xc,22.578),14.06,3.711,y,stage,0xd9a761,a,true);
 for(let side of [-1,1]){
   steps(P(xc+6.093*side,25.162),P(xc+6.093*side,24.421),y,stage,1.602,{n:2,rails:false,riser:0xb37a4c})
 }
 // Recessed wall returns either side of the LED screen, applied veneer and perforations.
 for(let s of [-1,1]){
  let x=xc+s*6.314;
  box('veneer',P(x,21.019),4.419,.441,y,top,oak,a,true);
  for(let i=0;i<70;i++)box('tint',P(x-2.077+i*.06,21.251),.019,.018,.442,7.72,0xaf7e4b,a,false,t,false);
  box('ink',P(xc+s*4.731,21.379),.22,.246,3.19,4.371,0xc5c5c5,a,false,b,false);
  for(let i=0;i<4;i++)b.disk('darkMetal',...para(xc+s*4.731,21.552,3.367+i*.279),.078,.039,[PI/2,a,0],0xbcbcbc,10,false)
 }
 let led=screen();led.userData.reactive=true;
 box('ink',P(xc,21.043),8.646,.307,.719,5.615,0xf4f4f4,a,true);
 b.label(led,...para(xc,21.214,3.165),8.504,4.783,a+PI);
 for(let i=0;i<8;i++){
  let u=xc-7.337+i*2.096;
  box('tint',P(u,21.26),.691,.361,6.103,6.492,0x222827,a,false,b);
  t.disk('luminaire',...para(u,21.463,6.225),.086,.022,[PI/2,a,0],0xd7e2de,8,false)
 }
 let lx=xc+4.827;
 box('veneer',P(lx,23.44),.664,.486,stage,stage+.99,cherry,a,true);
 box('tint',P(lx,23.44),.913,.701,stage,stage+.102,0x512d16,a,false);
 box('veneer',P(lx,23.44),.998,.617,stage+.91,stage+1.096,cherry,a,false);
 box('tint',P(lx,23.491),.851,.692,stage+1.083,stage+1.127,edge,a,false);
 panel('南方科技大学','SUSTech',P(lx,23.694),stage+.543,.507,.163,a+PI,{color:'#f2e3cc',pixels:256});
 b.box('ink',...para(lx,23.523,stage+1.25),.38,.247,.021,[.27,a,0],0xffffff,false,false);
 b.box('smokedTV',...para(lx,23.511,stage+1.245),.347,.201,.018,[.27,a,0],0xffffff,false,false);
 for(let s of [-1,1])t.rod('ink',para(lx+s*.293,23.431,stage+1.123),para(lx+s*.214,23.321,stage+1.402),.007,0xffffff,6,1,false);
 D.sensors.push({pos:para(lx,23.295,stage+1.18),reach:2.31,label:()=>led.emissiveIntensity>.2?'关闭礼堂大屏':'开启礼堂大屏',action:()=>{
   let on=led.emissiveIntensity<.2;led.color.setHex(on?0xffb5ac:0x090705);led.emissiveIntensity=on?.764:0;return on?'大屏已开启':'大屏已关闭'
 }});
 let stageLights=[-4.8,-1.37,1.37,4.8];
 for(let x of stageLights){
  let [X,Z]=P(xc+x,23.764);
  D.lights.push({x:X,y:ground+5.547,z:Z,c:0xffe7c6,intensity:9.75,radius:7.6,live:true})
 }
 let finish=new Soup(),YX=ground+y;
 finish.slab([[P(x0+.146,z0+.17),P(x1-.163,z0+.17),P(x1-.163,z1-.168),P(x0+.146,z1-.168)]],YX+.017,0x888681,2.83);
 b.group.add(finish.toMesh('eduCarpet',false,true));
 for(let j=0;j<11;j++){
  const v=26.653+j*1.069;
  const fan=(u)=>.421*(1-(u/7.787)**2);
  for(let part of [-1,0,1]){
   let n=part?6:8,shift=part*4.898;
   for(let i=0;i<n;i++){
    let x=shift+(i-(n-1)/2)*.561;
    let Z=v+fan(x),a1=a-2*Math.atan(x*.0071);
    let c=j%2?0x54383b:0x5d3c3e;
    let p=para(xc+x,Z,y+.036);
    b.put(seatGeo('fixed',c,c),'equipment',...p,1,1,1,a1,0xffffff,false);
    addSeat(p[0],p[1]+.438,p[2],-a1,'大成礼堂 '+(j+1)+' 排');
    addBox(p[0],p[1]+.421,p[2],.514,.807,.491,a1,{group:'礼堂座椅'});
    t.contact(...p,.856,.863,a1)
   }
  }
 }
 // These suspended acoustic clouds leave room above for the double-height auditorium.
 for(let i=0;i<6;i++){
   let T=22.592+i*3.25,h=7.577-.228*i;
   for(let j=0;j<5;j++){
    let x=xc+(j-2)*3.383;
    b.box('tint',...para(x,T,h),3.338,.211,3.041,[.064,a,0],j===0||j===4?0xc7a583:0xece2d4,false,true);
    for(let h1 of [-.81,.81])t.disk('luminaire',...para(x+h1,T+.293,h-.137),.113,.035,0,0xf3eef1,12,false)
   }
   box('luminaire',P(xc,T-1.571),16.7,.087,h+.039,h+.11,0xfff4cf,a,false,b,false)
 }
 for(let i=0;i<3;i++){
   f.desk(P(xc+(i-1)*3.261,39.691),y,a,2.659,.84,{slab:true});
   f.monitor(P(xc+(i-1)*3.261+.254,39.768),y+.764,a,{on:i===1});
   f.seat(P(xc+(i-1)*3.261,40.384),y,a,'office','在控制台落座',0x20282e)
 }
 spot('114 大成礼堂',P(xc+2.714,36.024),y+.027,P(xc,21.65),3.022,{desc:'校方平面图与揭牌照片可见木质舞台、大屏和讲台。观众区按空间估排。',aliases:['114','报告厅','大成礼堂','商学院114']});
 spot('大成礼堂 · 讲台',P(lx,22.69),stage+.01,P(xc-.141,34.77),1.656)
}
