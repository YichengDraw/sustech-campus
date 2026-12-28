// A short original demonstration of superposition, made for the gallery.
// The black video work shrinks to its idle strip when the projector is off.
import * as T from 'three';
import {PI,TAU,seedRand,clamp} from './kit.js';
const font='"PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif';
const pages=['光与时间','一滴雨的波纹','两列波相遇','波峰与波谷'];
export function projector(k,p,b,G){
 const pos=[-268.988,27.87],white=0xdbddd9,metal=0x3c4141;
 const box=(dx,h,dz,w,H,d,c=metal,m='museumMetal')=>k.box([pos[0]+dx,pos[1]+dz],b+h,w,H,d,c,m);
 k.cyl(pos,b+3.524,.029,.693,metal,'museumMetal');
 box(0,3.58,0,.315,.057,.175);
 box(0,3.169,0,.324,.088,.278);
 box(0,3.092,0,.521,.144,.381,0x34383a);
 for(let i=0;i<10;i++)box(-.209+i*.044,3.094,.192,.018,.096,.018,0x27292a);
 const rot=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),PI/2);
 k.primitive('round',[-268.89,27.654],b+3.093,.111,.097,.111,0x151414,'museumMetal',rot);
 k.primitive('round',[-268.89,27.605],b+3.093,.092,.012,.092,0xc6e8e8,'lamp',rot);
 if(typeof document==='undefined'||k.rawBake)return;
 const display=document.createElement('canvas');display.width=960;display.height=540;
 const tex=new T.CanvasTexture(display);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=3;
 const c=display.getContext('2d',{alpha:false}),rng=seedRand(664);
 const stars=Array.from({length:252},()=>[rng()*960,rng()*540,.375+rng()**4*2.191]);
 const m=new T.MeshBasicMaterial({map:tex,color:0xd1dce6,depthWrite:false,toneMapped:true});
 const quad=new T.Mesh(new T.PlaneGeometry(1,1),m);
 quad.position.set(-269.081,b+1.882,21.438);quad.renderOrder=1;
 quad.scale.set(1.855,.827,1);k.getZone().add(quad);
 const control=[p[0]+.206,p[1]+.075];
 k.box(control,b+1.092,.322,.015,.181,0x343a3d,'museumMetal');
 for(let j=0;j<6;j++)k.box([control[0]+j*.047-.114,control[1]+.031],b+1.11,.036,.017,.043,j===0?0xe47961:j===5?0x75b096:0xb1b5b7,'museumMetal');
 const state=G.show={page:-1,clock:0,frame:-1,running:false,paused:false};
 function switchMode(){
  state.running=!state.running;
  state.page=state.running?0:-1;
  state.frame=-1;state.clock=0;state.paused=false;
  return state.running?'短讲开始，每 12 秒换一页。可以入座观看。':'短讲结束，展厅恢复放映。';
 }
 function next(){
  if(!state.running)return switchMode();
  state.page=(state.page+1)%4;state.frame=-1;state.clock=0;
  return pages[state.page];
 }
 k.action([p[0]+.307,p[1]+.112],b+1.126,()=>state.running?'结束短讲':'播放短讲《光与时间》',switchMode,1.743);
 k.action([p[0]-.397,p[1]+.109],b+1.107,'切换投影片',next,1.188);
 function text(s,x,y,h,c0='#f8f3dc',style=450){
  c.fillStyle=c0;c.font=style+' '+h+'px '+font;c.fillText(s,x,y,865);
 }
 function backdrop(t){
  const g=c.createLinearGradient(122,32,918,512);
  g.addColorStop(0,'#1a2d48');g.addColorStop(.43,'#2b3d68');g.addColorStop(1,'#335871');
  c.fillStyle=g;c.fillRect(0,0,960,540);
  for(const [x,y,r]of stars){
   const j=.54+.35*Math.sin(y*123.65+t*1.22+x);
   c.fillStyle='rgba(212,236,239,'+j+')';c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
  }
 }
 function line(fn,col,stroke){
  c.strokeStyle=col;c.lineWidth=stroke;c.beginPath();
  for(let x=80;x<=881;x+=2)c.lineTo(x,fn(x));
  c.stroke();
 }
 function draw(t){
  if(!state.running){
   const h=c.createLinearGradient(0,120,950,400);
   h.addColorStop(0,'#3b625e');h.addColorStop(.34,'#91ccd3');h.addColorStop(1,'#ddb790');c.fillStyle=h;c.fillRect(0,0,960,540);
   for(let j=0;j<67;j++){
    const x=j*15,p=t*.242+j*.22,y=Math.sin(p)*110+210+Math.cos(j*3.74)*52;
    c.fillStyle=['#e9d7bb','#6b413f','#283d4b','#d6854a','#bb9a88','#95b58a'][j%6];
    c.fillRect(x,y,7+(j%3)*1.68,135+117*Math.cos(p*2.85));
   }
   for(let i=0;i<5;i++)line(x=>188+Math.sin(.009*x+t*.656+i)*76+Math.cos(.003*x-1.37*t)*41,'#f2efdf',2.76);
  }else{
   backdrop(t);
   text('南科大中心    /    212',52,62,22,'#c2cbc9');
   text('0'+(1+state.page)+'     /     04',779,62,22,'#f2d3a7');
   if(state.page===0){
    for(let j=0;j<27;j++)line(x=>366-3*j+48*Math.sin(.011*x+1.136*t+j*.15),'rgba(161,213,219,.51)',1.17);
    text('光与时间',342,216,72,'#f8f1d9',610);
    text('从阅湖的水纹，看波的叠加',310,451,28);
   }else{
    text(pages[state.page],58,151,46,'#fef4d9',570);
    if(state.page===1){
     for(let j=0;j<8;j++){
      const r=(j*40+t*51)%340;
      c.strokeStyle='rgba(153,233,238,'+(.98-r/380)+')';c.lineWidth=3;
      c.beginPath();c.ellipse(467,293,r,r*.382,0,0,TAU);c.stroke();
     }
     text('水面升起又落下，波纹向外传播。',203,470,30);
    }else if(state.page===2){
     const f=x=>67*Math.sin(.022*x-t*2.721),g=x=>51*Math.cos(.026*x+t*2.344);
     line(x=>309+f(x),'#deaa72',2.5);line(x=>309+g(x),'#8ccac8',2.5);
     line(x=>309+f(x)+g(x),'#f2eed6',5.27);
     text('白线画出两列波在同一时刻的和。',211,470,30);
    }else{
     const s=1+Math.cos(t*1.141),f=x=>45*Math.sin(.029*x-1.792*t);
     line(x=>295+f(x),'#d69e71',2.74);line(x=>295+f(x)*(s-1),'#82d8ca',2.74);
     line(x=>295+s*f(x),'#f8f1db',4.18);
     text('波峰和波谷相遇，起伏会减小。',231,470,30);
    }
   }
  }
  tex.needsUpdate=true;
 }
 draw(0);
 k.updaters.push((dt,t,camera)=>{
  const visible=k.zones.museum.visible&&camera&&Math.abs(camera.position.y-k.ground-b-1.68)<3.1&&Math.abs(camera.position.x+269)<10.5&&camera.position.z>20&&camera.position.z<42;
  if(!visible)return;
  state.clock+=Math.min(.2,dt);
  if(state.running&&state.clock>=12)next();
  const frame=Math.floor(state.clock*(state.running?24:12));
  if(frame!==state.frame){state.frame=frame;draw(state.clock);}
  const h=G.photo.value+=(Number(state.running)-G.photo.value)*(1-Math.exp(-dt*4.841));
  quad.scale.set(1.855+h*2.626,.827+h*1.693,1);
  m.color.setScalar(.711+.287*h);
 });
}

