// Facing views from the April 2022 tour, 610/1 and 610/3. The panels,
// roof, signs and bicycle bays follow the shore. The original e-bulletin
// text is unreadable; the insert is a new guide to places in this model.
import {D,T,H,PI,signal,point,addBox,standard,rng} from '../../src/base.js';
import {CN,Soup,paintTexture,sign} from '../../src/geom.js';
import marks from '../../src/letters.json';
import {tiles,axis,mesh,tint} from './kit.js';
import {createFleet} from '../../hui/fleet.js';

const yaw=-2.13208;
const plan=(u,v)=>point(-60.947,-203.526,yaw,u,v);

function ink(ctx,name,x,y,w,c){
 const glyph=marks[name],h=glyph.h;
 ctx.save();ctx.translate(x,y+h*w*.5);ctx.scale(w,-w);ctx.fillStyle=c;
 for(const rings of glyph.shapes){
  ctx.beginPath();
  for(const points of rings){
   for(let [i,[x,y]] of points.entries())i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
   ctx.closePath()
  }
  ctx.fill('evenodd')
 }
 ctx.restore()
}
function heading(b,p,u){
 const key=u<0?'Yuehu-Bulletin-name':'Yuehu-Bulletin-SUSTech';
 const map=paintTexture(key,960,90,(c,w,h)=>{
  c.fillStyle='#ebeae2';c.fillRect(0,0,w,h);
  if(u<0){
    ink(c,'emblem',347,45,44,'#df541b');
    ink(c,'name',504,45,222,'#24262b')
  }else{
    ink(c,'emblem',382,45,55,'#df541b');
    c.fillStyle='#152421';c.font='600 46px Arial';c.textBaseline='middle';
    c.fillText('SUSTech',419,50,172)
  }
 });
 b.label(standard(key,0xffffff,.529,.109,{map}),...p(u,.108,2.885),2.92,.278,yaw);
}
function windowMap(side){
 const key=side<0?'Yuehu-Bulletin-cards':'Yuehu-Bulletin-digital';
 const map=paintTexture(key,1024,552,(c,w,h)=>{
  c.textAlign='center';c.textBaseline='middle';
  function type(x,y,sz,str,c0='#f9efc9',weight=600){
   c.fillStyle=c0;c.font=weight+' '+sz+'px '+CN;c.fillText(str,x,y)
  }
  const sky=c.createLinearGradient(0,0,w,h);
  sky.addColorStop(0,side<0?'#b2bdd0':'#cf8e7a');
  sky.addColorStop(.458,side<0?'#bfb7d4':'#dfab8d');
  sky.addColorStop(1,side<0?'#ada3c3':'#c57155');
  c.fillStyle=sky;c.fillRect(0,0,w,h);
  if(side<0){
    const panels=[
     ['阅湖','READING LAKE','迎新桥','湖畔书社','湖畔公园','追光桥'],
     ['风雨操场','SPORTS CENTER','游泳池','内院楼梯','屋顶花园','天台网球场'],
     ['校园漫步','WALKS','跌水花园','一丹图书馆','琳恩图书馆','树仁书院']
    ];
    for(let [i,[name,eng,...list]] of panels.entries()){
      const x=i*344+164, base=i===0?'#66615a':'#564f86';
      c.fillStyle=i?'#bcb4d5':'#a19d94';c.fillRect(x-165,0,330,h);
      type(x,65,35,name,base);type(x,108,17,eng,base);
      c.fillStyle='#ede8dc';c.fillRect(x-124,143,248,3);
      c.strokeStyle=base;c.lineWidth=2;
      c.beginPath();c.moveTo(x-92,224);c.lineTo(x-92,421);c.stroke();
      for(let [j,line] of list.entries()){
        let y=224+j*64;
        c.beginPath();c.arc(x-92,y,8,0,2*PI);c.fill();
        type(x+12,y,23,line,base);
      }
      ink(c,'emblem',x,507,37,base);
    }
  }else{
    // A shallow V-shaped pixel pattern is visible through the outer glazing
    // in the original e-paper display.
    ink(c,'emblem',82,76,81,'#f4e5ce');
    ink(c,'name',261,76,238,'#f5e3c7');
    for(let j=0;j<8;j++){
     c.beginPath();c.moveTo(-30,300+24*j);
     c.bezierCurveTo(114,502+14*j,391,548-j*4,617,420+j*11);
     c.bezierCurveTo(917,251+j*23,999,331,1068,273);
     c.strokeStyle='rgba(134,58,31,.39)';c.lineWidth=3;c.stroke()
    }
    type(517,199,64,'风雨操场 · 阅湖');
    type(517,276,31,'SPORTS CENTER   /   SUSTech','#f0dacd',500);
    type(517,340,25,'南方科技大学','#744537');
  }
  for(let i=-11;i<32;i++){
    let y=i*25;
    c.beginPath();c.moveTo(0,y+115);c.lineTo(512,y);c.lineTo(w,y+115);
    c.strokeStyle='rgba(45,42,43,.22)';c.lineWidth=2.3;c.stroke()
  }
  for(let j=0;j<552;j+=4){
    c.fillStyle='rgba(45,29,41,.112)';c.fillRect(0,j,w,1);
  }
 });
 const m=standard(key,0xffffff,.296,.094,{map,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.11});
 D.updates.push(()=>{m.emissiveIntensity=.099+(side<0?.16:.38)*signal.night.value;m.roughness=.292-.112*signal.wet.value});
 return m
}
function facade(b){
 const Y=H(...plan(0,0));
 const p=(u,v,h)=>{const [x,z]=plan(u,v);return [x,Y+h,z]};
 const box=(mat,u,v,h,w,t,d,c,solid=false,shadow=true)=>b.box(mat,...p(u,v,h),w,t,d,yaw,c,solid,shadow);
 const d=0x165857,teal=0x0a726f,ivory=0xf6f4eb;
 const panel=new Soup(),turf=new Soup();
 const enamel=standard('lake-board-coat',0xffffff,.593,.059);
 for(let j=0;j<14;j++){
   const l=-4.257+j*.606,r=l+.606;
   turf.quad(p(l,.652,.062),p(r,.652,.062),p(r,-.661,.062),p(l,-.661,.062),tint(0x78934b,.979+.06*Math.sin(.432*j)),.229,.494,.229*j,.016);
 }
 mesh(b,turf,standard('lake-board-turf',0xffffff,.972,0,{map:D.tex.meadow,vertexColors:true,side:T.DoubleSide}),'宣传栏 · 草边',false);
 box('white',0,.658,.05,8.63,.059,.121,0xd8d2c7);
 for(let i of [-1,1])box('white',4.263*i,0,.042,.083,.067,1.293,0xcac6bc);
 box('tint',0,-.091,1.648,.521,3.327,.383,teal,true);
 for(let q of [-1,1]){
   const u=3.681*q;
   box('tint',u,-.036,1.669,1.042,3.352,.393,teal,true);
   box('tint',u,-.023,.094,1.101,.193,.436,d);
   // Pale orange inclined wing, wrapping out from the board to its foot.
   const pt=(x,y)=>p(q*x,.168,y);
   panel.quad(pt(3.16,.044),pt(3.946,.044),pt(3.946,.649),pt(3.16,.649),0xf2bf8d);
   panel.quad(pt(3.16,.648),pt(3.946,.648),pt(3.405,2.846),pt(3.16,2.846),0xf7c498);
   box(enamel,q*1.731,0,1.492,2.918,1.748,.192,ivory,true);
   box('darkMetal',q*1.731,.094,1.494,2.815,1.644,.062,0x53554f);
   for(let d of [-1,1]){
    box(enamel,q*1.731+1.421*d,.137,1.49,.094,1.753,.1,ivory);
    box(enamel,q*1.731,.137,1.492+.831*d,2.844,.091,.1,ivory);
    for(let e of [-1,1]){
     b.oval('steel',...p(q*1.731+1.422*d,.192,1.494+.794*e),.0071,.0071,.004,yaw,0x68665f,8,false)
    }
    b.rod('steel',p(q*1.731+d*1.394,-.155,.713),p(q*1.731+d*1.394,-.444,.033),.013,0xaaa89d,6);
   }
   if(q<0)for(let t of [-.464,.464])box(enamel,q*1.731+t,.153,1.493,.102,1.622,.066,ivory);
   b.label(windowMap(q),...p(q*1.731,.132,1.493),2.786,1.601,yaw);
   box(enamel,q*1.731,.011,2.883,2.964,.287,.176,ivory);
   heading(b,p,q*1.731);
   box(enamel,q*1.731,.077,2.741,2.948,.012,.098,0xaaa79b);
   b.contact(...p(q*3.614,0,.003),1.799,1.12,yaw);
 }
 b.label(sign('宣传栏','e-Bulletin Board',{ratio:2.14,color:'#f5f6ed',tracking:.036}),...p(3.797,.179,2.903),.703,.322,yaw);
 const crest=paintTexture('Yuehu-Bulletin-crest',124,122,(c,w,h)=>ink(c,'emblem',w*.5,h*.5,112,'#f5cd6b'));
 b.label(standard('lake-crest',0xffffff,.412,.23,{map:crest,alphaTest:.46}),...p(-3.79,.183,2.904),.364,.364,yaw);
 mesh(b,panel,standard('lake-board-edge',0xffffff,.515,.072,{side:T.DoubleSide,vertexColors:true}),'风雨操场 · 宣传栏侧翼');
 box(enamel,0,.199,3.311,7.141,.111,1.007,ivory);
 box('darkMetal',0,.662,3.256,7.112,.018,.048,0x848375);
 box(enamel,0,.704,3.323,7.156,.093,.021,0xe1ded2);
 (D.rainCovers??=[]).push({center:p(0,.192,3.314),size:[7.141,.115,1.015],yaw});
 for(let i of [-2.718,-.177,.177,2.718])
   b.rod('steel',p(i,.066,3.092),p(i,.58,3.249),.023,0xe2dfd0,8);
 b.contact(...p(0,0,.003),10.638,1.634,yaw);
 D.sensors.push({pos:p(1.723,.173,1.649),label:'看风雨操场宣传栏',reach:2.786,
  action:()=>'风雨操场  ·  Sports Center　　楼内有游泳池，内院楼梯通往屋顶花园和网球场。过路沿湖向南，可到迎新桥。'});
}
function bicycles(b){
 const start=-1.816,end=8.938,at=(u,v,y=.039)=>{const [x,z]=plan(u,v);return[x,H(x,z)+y,z]};
 const road=axis([plan(start,9.949),plan(end,9.949)]);
 tiles(b,road,.002,road.length,-1.312,1.312,.028,'road','风雨操场 · 椰林单车位',4.371,.727);
 for(let d of [-1,1])b.beam('white',at(start,9.949+d*1.311,.026),at(end,9.949+d*1.311,.026),.018,.106,0xe5e1cf,false);
 for(let u of [start,end])b.beam('white',at(u,8.622,.026),at(u,11.271,.026),.018,.093,0xe6e1cc,false);
 const bays=D.bikeBays??=[];
 for(let [u,v,a,t] of [[-.813,9.974,-.303,2],[3.821,10.092,.079,4],[6.893,10.107,-.276,1],[7.912,9.924,-.331,2]]){
  const [x,y,z]=at(u,v,.026);bays.push({x,y,z,a:yaw+a,t})
 }
}
// Two stationary electric scooters in the rear row, one ivory and the
// other blue-green. Use the same metal, tyres and glass as Huiyuan.
function eBikes(b){
 const cars=[];
 for(const [u,v,a,s,c]of [[5.277,9.906,.227,1,0xdadbd8],[2.249,9.869,.16,.907,0x226e7a]]){
   const [x,z]=plan(u,v),y=H(x,z)+.032,angle=yaw+PI+a;
   cars.push({x,y,z,a:angle,type:'moped',scale:s,color:c});
   addBox(x,y+.497*s,z,.486*s,.88*s,1.542*s,angle,{group:'停放车辆'});
   b.contact(x,y,z,.861*s,2.257*s,angle);
   for(let d of [-1,1]){
    const [X,Z]=point(x,z,angle,0,d*.513*s);
    b.contact(X,y+.001,Z,.321,.481,angle)
   }
 }
 const fleet=createFleet(cars,{near:25,mid:56,far:109});
 fleet.group.name='风雨操场 · 单车区电动车';b.group.add(fleet.group);
 D.updates.push((dt,t,camera)=>fleet.update(camera));
}
function lifeline(b){
 const [x,z]=plan(14.063,9.918),y=H(x,z);
 const fire=standard('lake-hydrant-enamel',0xffffff,.473,.158);
 const steel=0x6c736d,red=0xa9271f,orange=0xd43426;
 const p=(u,v,h)=>{const [X,Z]=point(x,z,yaw-.218,u,v);return [X,y+h,Z]};
 for(let [l,h,a,d,c] of [[-.015,.09,.134,.117,0x505d50],[.089,.244,.088,.084,red],[.235,.266,.117,.115,red],[.264,.341,.09,.122,red],[.34,.523,.122,.117,red],[.522,.548,.13,.131,orange],[.543,.579,.117,.096,red],[.573,.604,.074,.074,0xe6b65a]]){
  b.disk(fire,x,y+(l+h)*.5,z,a,h-l,0,c,16,true,d/a)
 }
 b.oval(fire,x,y+.586,z,.082,.053,.082,0,orange,14);
 b.disk(fire,x,y+.645,z,.037,.061,0,red,6);
 for(let i of [-1,1]){
  b.rod(fire,p(.097*i,0,.418),p(.156*i,0,.418),.067,red,12);
  b.rod(fire,p(.152*i,0,.418),p(.19*i,0,.418),.076,steel,14);
  b.rod(fire,p(.167*i,0,.418),p(.205*i,0,.418),.062,red,12);
  b.rod(fire,p(.199*i,0,.418),p(.222*i,0,.418),.024,0x794231,6);
 }
 for(let j=0;j<8;j++){
  let a=2*PI*j/8;
  b.disk('tint',x+.103*Math.cos(a),y+.27,z+.103*Math.sin(a),.009,.012,0,steel,6,false)
 }
 D.colliders.push({center:p(0,0,.307),cylinder:[.634,.151],group:'street'});
 b.contact(x,y,z,.716,.69);
 const [X,Z]=plan(17.43,10.311),v=H(X,Z);
 b.disk('tint',X,v+.012,Z,.333,.054,0,0x84796e,24,false);
 b.disk('tint',X,v+.044,Z,.29,.016,0,0x55594e,24,false);
 for(let j=-4;j<=4;j++){
  let a=.0528*j,[u,w]=point(X,Z,yaw,0,a);
  b.box('tint',u,v+.054,w,2*Math.sqrt(.26*.26-a*a),.006,.018,yaw,0x747667,false,false)
 }
}
export function lakesideBulletin(b){
 facade(b);bicycles(b);eBikes(b);lifeline(b);
 // Number and placement in the 610 reverse view. Keep a strip of open
 // grass between the palms and the azalea border.
 for(const [u,v,h,w]of [[5.283,12.93,6.68,1.053],[2.723,14.803,7.842,.917],[-.839,15.583,6.91,.981]]){
  const [x,z]=plan(u,v);
  (D.extraTrees??=[]).push([x,z,14,h,w])
 }
}
