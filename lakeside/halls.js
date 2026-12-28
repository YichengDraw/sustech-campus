import * as T from 'three';
import {frame,texture} from '../gym/frame.js';
import {PI,TAU,distance,at,yaw,p3,shift,seedRand,clamp} from '../center/kit.js';
import {table,chair,plant,volume,coffee,lounge,shelf,monitor} from '../center/furniture.js';
import {recLight} from '../center/parts.js';
import {base,deck} from './plans.js';
import {edgeW,edgeE} from './promenade.js';
import {balustrade,ivory,render,iron,white,clay,screen} from './finishes.js';
import {zhiren,zhicheng,shude,recreation,decor} from './inside.js';
const pavement=.077,top=deck-.407,brass=0xbc9262;
export const hallData=[
 {id:0,door:12.137,title:'致仁书院',cn:'致仁书院活动室',color:'#245945',cn2:'Z H I R E N',windows:[5.985,19.45,25.93,31.47],mood:0xecce99},
 {id:2,door:16.87,title:'致诚书院',cn:'致诚书院活动室',color:'#b44940',cn2:'Z H I C H E N G',windows:[4.558,10.46,22.851],mood:0xf1d9ba},
 {id:5,door:17.34,title:'湖畔健身房',cn:'舞蹈室与健身房',color:'#4b5055',cn2:'F I T N E S S',windows:[6.958,12.419,24.456,29.059],mood:0x363f46},
 {id:8,door:18.888,title:'树德书院',cn:'树德书院活动室',color:'#953744',cn2:'S H U D E',windows:[5.419,11.18,25.052,32.146],mood:0xcdb898}
];
function carved(c,w,h){
 const seed=seedRand(731);
 c.fillStyle='#d0ad88';c.fillRect(0,0,w,h);
 c.strokeStyle='#351900';c.lineCap='round';c.lineJoin='round';
 c.globalCompositeOperation='destination-out';
 for(let i=0;i<6;i++)for(let j=0;j<15;j++){
  const x=(i+.5)*w/6,y=(j+.5)*h/15;
  c.beginPath();c.moveTo(x-10,y);c.lineTo(x+9,y-18);c.lineTo(x+18,y+1);c.lineTo(x-3,y+15);c.lineTo(x-18,y+6);c.lineWidth=8+seed()*13;c.stroke();
 }
}
function skirting(c,w,h){
 const rd=seedRand(9845);
 for(let i=0;i<107;i++){
  const x=w*rd(),HT=rd()**3*h*.87;
  const g=c.createLinearGradient(x,0,x,HT);g.addColorStop(0,'rgba(95,68,46,'+(.08+rd()*.326)+')');g.addColorStop(1,'rgba(116,87,66,0)');
  c.fillStyle=g;c.fillRect(x,0,rd()*10,HT);
 }
}
function poster(k){
 const tex=texture(1024,1024,(c,w,h)=>{
  const rd=seedRand(3234);
  const titles=['书院沙龙','未来之声','师生午餐会','生活空间','湖畔读书会','创意工坊','讲座预告','书院生活'];
  for(let j=0;j<2;j++)for(let i=0;i<4;i++){
   const x=i*256,y=j*512,index=i+j*4;
   c.fillStyle=['#334b47','#974138','#db843c','#456c85','#2f454a','#716a53','#832e31','#5a4147'][index];c.fillRect(x,y,256,512);
   c.fillStyle='#fff0c8';c.font='bold 32px "Noto Sans CJK SC",sans-serif';c.fillText(titles[index],x+20,y+63,220);
   c.font='bold 14px sans-serif';c.fillText('RESIDENTIAL  COLLEGES',x+22,y+92);
   c.save();c.beginPath();c.rect(x+16,y+122,224,226);c.clip();
   for(let u=0;u<32;u++){
    c.fillStyle=['#ffffff73','#8dc4bc98','#eca767f1','#b8755ded','#e6efdf6e'][Math.floor(rd()*5)];c.beginPath();c.arc(x+256*rd(),y+122+226*rd(),8+rd()*72,0,TAU);c.fill();
   }
   c.restore();c.fillStyle='#f5e4c0';
   for(let u=0;u<5;u++)c.fillRect(x+20,y+369+u*14,125+rd()*84,4);
   c.font='bold 18px sans-serif';c.fillText('SUSTech',x+20,y+480);
  }
 });
 k.mm.circular=new T.MeshBasicMaterial({map:tex,toneMapped:true});
}
export function leaflets(q,x,z,y,n=3,dir=-1,h=.77,start=0){
 const {k}=q,dx=h*.648*dir;
 for(let i=0;i<n;i++){
  const u=x+(i-(n-1)/2)*dx,ra=u-.255*h*dir,rb=u+.255*h*dir;
  const idx=(start+i)%8;
  const a=idx%4*.25,b=1-(Math.floor(idx/4)+1)*.5;
  k.face([q.pt(ra,y-h/2,z),q.pt(rb,y-h/2,z),q.pt(rb,y+h/2,z),q.pt(ra,y+h/2,z)],0xf1eee5,'circular',[[a,b],[a+.25,b],[a+.25,b+.5],[a,b+.5]]);
 }
}
function doorsAndWindows(q,conf){
 const {k}=q,{door:u,windows,title,cn2,L,id}=conf;
 const high=top-pavement;
 const decoration=id===2||id===8;
 const reveal=2.002;
 let edge=.029;
 for(const [x,w,door] of [[u,reveal,true],...windows.map(v=>[v,1.794,false])].sort((a,b)=>a[0]-b[0])){
  const a=x-w,b=x+w;
  if(a>edge)q.wall(edge,.131,a,.131,pavement,top,.274,ivory,'stucco');
  edge=b;
  if(!door){
   q.wall(a,.131,b,.131,pavement,1.063,.274,ivory,'stucco');
   q.wall(a,.131,b,.131,2.306,top,.274,ivory,'stucco');
   q.gate(a,.19,b,.19,1.063,1.243,{framing:iron,pitch:.93,sill:.075,glaze:'glaze'});
   if(decoration&&x<u){
    q.ctr(x,1.692,.139,3.583,1.206,.022,0x73343a,'read');
    leaflets(q,x,.12,1.693,5,-1,1.06,id);
   }
   continue;
  }
  q.wall(a,.13,b,.13,3.321,top,.274,ivory,'stucco');
  for(const side of [a,b])q.wall(side,.132,side,1.213,pavement,top,.197,ivory,'stucco');
  q.gate(a,1.173,b,1.173,pavement,high,{doors:{width:2.153,t:.5,label:conf.cn+'玻璃门',doorH:2.644},pitch:.982,framing:iron,sill:.041});
  q.ctr(x,2.992,1.001,3.304,.452,.087,id===0?0x364e42:0x5d4b41,'wood');
  q.sign(x+1.259,.953,x-1.259,.953,2.993,.335,conf.cn,'#fdf5db');
  const adj=(id===2||id===8)?a-.453:2.16;
  if(decoration) {
   const label=id===8?'树德创意空间':title;
   for(let i=0;i<label.length;i++)q.sign(adj+.169,-.018,adj-.169,-.018,2.76-.35*i,.399,label[i],id===8?'#402d21':'#bd8c38');
  }else{
   q.sign(adj+1.295,-.017,adj-1.295,-.017,2.83,.554,title,'#352d28');
   q.sign(adj+1.113,-.017,adj-1.113,-.017,2.412,.193,cn2,'#594b3a');
  }
  for(const t of [a+.435,b-.435])plant(k,q.p(t,.621),pavement,.937);
 }
 if(L>edge)q.wall(edge,.131,L,.131,pavement,top,.274,ivory,'stucco');
 for(let u=0;u<L;u+=4.6){
  const w=Math.min(4.6,L-u);
  screen(q,u+w/2,top-.377,-.015,w,.771,0xf0e4ce,'rain',-1);
 }
}
function envelope(k,data){
 const {id}=data;
 const a=edgeW[id],b=edgeW[id+1],A=edgeE[id],B=edgeE[id+1];
 const q=frame(k,a,yaw(a,b)),L=distance(a,b),back=distance(A,B),D0=q.uv(A),D1=q.uv(B);
 const depth=u=>D0[1]+(D1[1]-D0[1])*clamp((u-D0[0])/(D1[0]-D0[0]),0,1);
 const t=top-pavement;
 k.zone='club';
 const conf={...data,L,D0,D1,depth};q.conf=conf;q.b=pavement;
 k.slab([a,b,B,A],pavement,.016,data.mood,'tile',[],{cast:false,uv:.354});
 doorsAndWindows(q,conf);
 for(const [start,end,pitch] of [[a,A,2.04],[b,B,1.924],[A,B,2.824]]){
  const l=distance(start,end),r=yaw(start,end);
  const u=frame(k,start,r),side=end===A?-1:1;
  k.zone='club';
  u.gate(0,0,l,0,pavement,t,{framing:0x2d3c3f,glaze:'glaze',pitch:1.279,sill:.054,split:2.996});
  for(let i=.742;i<l-.26;i+=pitch){
   const w=Math.min(l-i,.965);
   screen(u,i,pavement+t*.5,side*.19,w,t-.141,0xbd8054,'carved',side,true);
   for(const s of [-1,1])u.ctr(i+w*.5*s,pavement+t*.5,side*.16,.062,t,.175,0x75462e,'wood');
  }
  for(let j=0,n=Math.ceil(l/5.63);j<=n;j++){
   const p=l*j/n;
   u.ctr(p,pavement+t/2,-side*.143,.245,t,.354,ivory,'solid',0,true,true);
  }
 }
 k.zone=id===5?'fitness':id===8?'makers':'clubFit';
 for(let i=2;i<L;i+=4.308)for(let j=1;j<=3;j++){
  const v=depth(i)*j*.25;
  recLight(k,q.p(i,v),top-.082,1.874,.17,q.a);
  if(j!==2)k.light(q.p(i,v),top-.242,11.83,7.13,0xffe8c5);
 }
 for(let v of [.21,.532,.83])q.ctr(L/2,top-.124,depth(L/2)*v,L-.356,.212,.154,0xded7c8,'read');
 return q;
}
function waterside(k){
 for(const i of [1,3,4,6,7]){
  const a=edgeE[i],b=edgeE[i+1],l=distance(a,b);
  balustrade(k,a,b,.058,1.148,{color:0x69716c});
  const q=frame(k,a,yaw(a,b));
  for(let j=0,n=Math.max(1,Math.floor(l/2.837));j<n;j++){
   const x=l*(j+.5)/n;
   q.sign(x+.192,-.048,x-.192,-.048,.918,.139,'亲水平台','#efe3cb','#b8372e',43);
  }
 }
 k.zone='clubFit';
 for(const [i,us] of [[1,[4.721,7.941]], [3,[4.729,7.84]], [6,[3.19]],[7,[12.986]]]){
  k.zone=i===6||i===7?'makers':'clubFit';
  const a=edgeW[i],b=edgeW[i+1],q=frame(k,a,yaw(a,b));
  for(let u of us){
   const v=i===1?8.42:i===3?7.33:6.03;
   q.ctr(u,.819,v,.803,.104,2.33,0xbda993,'wood',0,false,true);
   for(let d of [-1,1]){
    q.ctr(u,.452,v+d*.881,.47,.749,.105,0x4b5151,'alum',0,false,true);
    q.ctr(u+d*.794,.512,v,.432,.094,2.31,0x7b5843,'wood',0,false,true);
    for(let j of [-1,1])q.ctr(u+d*.794,.267,v+j*.871,.339,.438,.08,0x434441,'alum');
    for(let j of [-1,0,1])k.seat(q.p(u+d*.794,v+j*.747),.06,-q.a-d*PI*.5,'在湖边休息',.501);
   }
  }
 }
}
export function halls(k){
 k.mm.carved=new T.MeshStandardMaterial({map:texture(384,1024,carved),metalness:.318,roughness:.516,alphaTest:.36,side:T.DoubleSide});
 k.mm.rain=new T.MeshBasicMaterial({map:texture(512,256,skirting),transparent:true,depthWrite:false,opacity:.664,side:T.DoubleSide,forceSinglePass:true});
 poster(k);
 for(const config of hallData){
  const q=envelope(k,config);
  k.zone='clubFit';
  if(config.id===0)zhiren(q);
  if(config.id===2)zhicheng(q);
  if(config.id===5)recreation(q);
  if(config.id===8)shude(q);
 }
 waterside(k);
}
