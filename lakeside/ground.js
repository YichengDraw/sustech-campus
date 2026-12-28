import {finishDoor,officeTrim,hallFront} from './zhirenDoor.js';
import {PI,seedRand,shift,at,yaw,p3,distance} from '../center/kit.js';
import {plant,table,chair,shelf,monitor,volume} from '../center/furniture.js';
import {frame,surface} from '../gym/frame.js';
import {base,deck} from './plans.js';
import {screen,ivory,white,render,iron} from './finishes.js';
import {leaflets} from './halls.js';
import {office,registration,bistro,readingSpace,mailroom,makers} from './services.js';
import {store,stockMaterials} from './store.js';
import {washing,payPoint} from './washing.js';
import {parking} from './parking.js';
const H=deck-.233-base,lintel=0x645042,oak=0xd4b58b;
const options={framing:0x273336,glaze:'glaze',pitch:1.078,split:2.598,sill:.048};
// Street-side service units use the same door, transom and glazing detail.
// The local origin is the left corner of the shopfront looking in from the street.
function unit(f,x,z,w,d,label,cfg={}){
 const {k}=f;
 const q=frame(k,f.p(x,z),f.a+(cfg.turn||0));
 q.w=w;q.d=d;q.b=base;q.label=label;q.i=cfg.at??w*.5;q.zone=cfg.zone||'amenity';
 k.pods.push(q);
 if(k.fromWest3){
  k.zone='shops';
  q.ctr(w/2,deck+.311,-d/2,w,1.151,d,ivory,'solid',0,true);
 }
 const index=cfg.id||label;
 const layout=cfg.college?{...options,glaze:'studyGlass',pitch:.719,framing:0x272f32,split:5.1}:cfg.panorama?{...options,glaze:'studyGlass'}:options;
 const pane=(u,v,U,V)=>q.gate(u,v,U,V,base,H,layout);
 const wall=(u,v,U,V)=>q.wall(u,v,U,V,base,base+H,.164,0xece7d8,'solid',true,true);
 k.zone='shops';
 const {i}=q;
 const point=(u,v)=>[...q.p(u,v),base];
 const doors={width:cfg.door||1.95,t:i/w,label:label+'大门',doorH:2.53,fixed:cfg.open||false};
 const source=k.rand;
 if(cfg.college){k.rand=seedRand(6951);doors.doorH=2.238;}
 q.gate(0,0,w,0,base,H,{...(cfg.rear?options:layout),doors});
 if(cfg.college||cfg.panorama&&!doors.fixed)finishDoor(k);
 if(cfg.second){
  const {at}=cfg.second;
  q.gate(w,0,w,-d,base,H,{...options,doors:{...doors,width:2.09,t:at/d,label:label+'侧门',fixed:false}});
  k.visits.push([index+'侧门',point(w+1.39,-at),[point(w-1.567,-at)],base]);
 }else (cfg.right?pane:wall)(w,0,w,-d);
 (cfg.left?pane:wall)(0,-d,0,0);
 (cfg.rear?pane:wall)(0,-d,w,-d);
 if(cfg.college){
  // Former 11 glazed panels consumed 11 colour draws.
  k.rand=source;for(let t=0;t<11;t++)source();
  officeTrim(q,doors.width);
 }
 const c=cfg.color||0x493e33;
 if(!cfg.plain){
  const length=Math.min(w-.143,cfg.titleW||Math.max(2.748,.498*label.length));
  const cx=Math.max(.049+length/2,Math.min(w-.049-length/2,i));
  q.ctr(cx,2.991,.079,length,.671,.084,c,cfg.grain?'wood':'alum');
  q.sign(cx-length*.465,.128,cx+length*.465,.128,3.009,.434,label,cfg.text||'#fff1d1');
 }
 if(cfg.posters)leaflets(q,cfg.posters[0],.089,1.378,cfg.posters[1],1,.826,1);
 if(cfg.strip){
  const width=doors.width;
  for(const [a,b]of [[.036,i-width/2-.024],[i+width/2+.024,w-.036]])if(b>a){
   q.ctr((a+b)/2,1.192,.057,b-a,.111,.01,0x495c59,'solid');
  }
 }
 k.visits.push([index+'入口',point(i,1.278),[point(i,-Math.min(cfg.distance||2.095,d*.62))],base]);
 if(!cfg.backless) surface(q,.079,-d+.074,w-.079,-.051,base+.01,cfg.tiles||0xddd8ce,'porcelain',1/2.4);
 const nx=Math.max(1,Math.floor(w/2.23)),nz=Math.max(1,Math.floor(d/2.376));
 for(let j=0;j<nz;j++)for(let h=0;h<nx;h++){
  const u=(h+.5)*w/nx,v=-(j+.5)*d/nz;
  q.ctr(u,deck-.476,v,.267,.257,1.227,0xc8c6bb,'solid');
  q.ctr(u,deck-.61,v,.252,.025,1.183,0xffebcb,'lamp');
 }
 const n=Math.max(1,Math.round(Math.max(w,d)/5.9));
 for(let r=0;r<n;r++)k.light(q.p(w*(w<d?.5:(r+.5)/n),-d*(w<d?(r+.5)/n:.5)),3.537,19,7.2,cfg.light||0xffdeac);
 k.zone=q.zone;
 return q;
}
function pilotis(f){
 const {k,plan:p}=f;
 const pods=k.pods.filter(o=>distance(o.p(o.w/2,-o.d/2),f.p(17,9))<93.1);
 function occupied(t){
  return pods.some(q=>{
   const [u,v]=q.uv(t);
   return u>-.103&&u<q.w+.103&&v> -q.d-.111&&v<.138;
  });
 }
 k.zone='shops';
 const columns=[];
 function support(q,x,z,round=false,raise=0){
  const roof=deck+raise;
  const P=q.p(x,z);
  if(occupied(P)||columns.some(g=>distance(P,g)<1.126))return;
  columns.push(P);
  if(round)q.posts(x,z,base,roof-.188,.225,0xeceadc,true);
  else q.ctr(x,(base+roof-.188)/2,z,.424,roof-base-.188,.478,ivory,'stucco',0,true,true);
  q.ctr(x,base+.085,z,.461,.165,.513,0xb2b1a9,'solid');
  k.shadow(P,base,2.188,1.973,q.a);
 }
 for(const r of f.rows){
  const q=r.f,s=r.direction,D=r.depth,top=deck+r.raise;
  for(const [x,n]of r.rooms){
   for(let i=0;i<=n;i+=2){
    const u=x+3.5*i;
    support(q,u,-s*.617,i%4===0,r.raise);
    if(i>0&&i<n)support(q,u,-s*(D-.342),false,r.raise);
    q.ctr(u,top-.529,-s*D/2,.332,.547,D-.324,0xdad8ce,'solid',0,true);
   }
   q.ctr(x+1.75*n,top-.481,-s*.617,3.5*n+.276,.481,.386,ivory,'solid',0,true);
   q.ctr(x+1.75*n,top-.479,-s*(D-.342),3.5*n+.125,.48,.328,render,'solid');
   k.zone='services';
   // A red sprinkler main and pendant outlets follow the transverse girders.
   const v=-s*(D-.958),y=top-.88;
   q.beam(x+.127,y,v,x+n*3.5-.147,y,v,.054,0x9d4640,'alum');
   q.beam(x+.127,y-.067,v+.198,x+n*3.5-.147,y-.067,v+.198,.033,0xa9abaa,'alum');
   for(let i=0;i<n;i++){
    const u=x+(i+.66)*3.5;
    q.ctr(u,top-.532,v,.014,.766,.015,0x586463,'steel');
    q.ctr(u,y-.082,v+.111,.078,.043,.436,0x696f6f,'alum');
    q.beam(u-.623,y,v,u-.623,y,v+s*2.223,.019,0xa34d3e);
    q.posts(u-.623,v+s*2.223,y-.166,y,.02,0x9b845d,false);
    q.posts(u-.623,v+s*2.223,y-.166,y-.152,.041,0xc2c2b4,false);
    if(i%2===0&&!occupied(q.p(u,-s*D*.49))){
     q.ctr(u,top-.448,-s*D*.49,1.172,.107,.195,0xe7e9e3,'read');
     q.ctr(u,top-.508,-s*D*.49,1.112,.022,.157,0xefe5c8,'lamp');
     k.light(q.p(u,-s*D*.49),top-.712,7.91,6.328,0xffe0ba);
    }
   }
   k.zone='shops';
  }
 }
}
function marker(q,id,x,z){
 const {k}=q;
 q.ctr(x,2.195,z,1.373,4.247,.532,ivory,'stucco',0,true,true);
 q.sign(x-.474,z+.274,x+.474,z+.274,2.311,.828,String(id),'#39362b');
 q.sign(x-.587,z+.271,x+.587,z+.271,1.675,.22,'湖 畔 宿 舍','#473f35');
 q.sign(x-.465,z+.271,x+.465,z+.271,1.481,.121,'STUDENT RESIDENCE','#473f35');
 q.ctr(x,1.588,z+.277,.855,.018,.033,0x9d8769,'alum');
}
function lobby(f){
 const {k,plan:p}=f,[x,z]=p.entry,id=p.id;
 const q=frame(k,f.p(x,z),f.a+(id===4?.14312:id===6?PI:0));
 k.zone='shops';
 const w=id===6?5.564:2.671,half=w/2;
 q.gate(-half,-.184,half,-.184,base,H,{...options,glaze:id===1?'studyGlass':'glaze',doors:{width:2.17,t:.5,label:'湖畔 '+id+' 栋门厅',doorH:2.59}});
 if(id===1)finishDoor(k);
 for(const s of [-1,1])q.wall(s*half,-.148,s*half,-2.817,base,deck-.186,.128,ivory,'solid');
 const tall=(id===4||id===5);
 if(tall){
  q.ctr(0,3.43,-.021,w+.219,1.424,.289,0xeee7d3,'solid',0,true);
  q.sign(-1.14,.132,1.14,.132,3.363,.388,'学生宿舍  '+id,'#384241');
  q.ctr(0,.092,.214,2.079,.047,.437,0x3a4140,'rubber');
 }else{
  if(id===1)hallFront(f);else marker(q,id,-half-.66,-.269);
 }
 for(const t of [-1,1]){
  q.ctr(t*1.122,1.76,-.113,.182,.724,.029,0x973822,'alum');
  q.ctr(t*1.119,2.36,-.112,.184,.255,.025,0xeddbac,'read');
 }
 q.ctr(.971,1.298,-.087,.129,.197,.064,0x1c303b,'solid');
 q.ctr(.966,1.349,-.047,.084,.053,.021,0x87afbf,'line');
 q.ctr(0,base+.01,.416,1.921,.021,.818,0x574c44,'rubber');
 q.ctr(0,3.89,-1.254,1.315,.066,.222,0xffe7b2,'lamp');
 k.light(q.p(0,-1.464),3.32,10.54,6.217);
 const point=z=>[...q.p(0,z),base];
 const d=id===4?5.894:id===6?6.45:id===5?6.109:7.549;
 k.visits.push(['湖畔 '+id+' 栋门厅',point(1.267),[point(-2.17),point(-d)],base]);
}
function studyOffice(f,rid,title,north=false){
 const east=f.plan.id===1,college=east&&!north;
 const r=f.rows[rid],g=r.f,[start,w]=r.study[0],q=unit(g,start+.142,north?r.depth-.169:-.16,w-.317,r.depth-.318,title,{id:title+' '+f.plan.id,college,panorama:east,at:college?2.871:1.51,door:college?1.461:1.95,open:!college,plain:college||north,right:start>.8,left:start<.8,rear:north,strip:!college,posters:north||college?null:[3.916,4]});
 office(q,north);
 if(north)leaflets(frame(q.k,q.p(q.w+.086,-q.d/2),q.a+PI/2),0,0,1.459,7,1,.741,2);
}
function first(f){
 const {k}=f;
 const reg=unit(f,28.186,18.201,6.619,5.628,'学生事务中心',{plain:true,at:4.183,door:1.918,left:false,right:false});
 registration(reg);
 const tea=unit(f,35.263,20.496,12.426,7.821,'致仁咖啡',{panorama:true,at:8.301,color:0x27544a,titleW:4.16,grain:true,light:0xffcd8e});
 bistro(tea);
 studyOffice(f,0,'致仁书院');studyOffice(f,1,'书院学习空间',true);
 const wash=unit(f,3.822,20.462,6.584,6.28,'自助洗衣房',{at:4.871,open:true,strip:true,tiles:0x817467});
 washing(wash,true);
 parking(f,27.94,4.21,0,1);
}
function second(f){
 const {k}=f;
 const south=unit(f,40.153,20.513,7.892,5.751,'致诚书院',{turn:PI/2,at:5.732,open:false,left:true,color:0xb3936a,posters:[2.065,5]});
 office(south,false,true);
 studyOffice(f,1,'书院会议室',true);
 const q=unit(f,14.218,20.52,6.575,6.768,'自助洗衣房',{open:true,at:4.633});
 washing(q);
 parking(f,28.265,2.539,-.064,2);
}
function third(f){
 const {k}=f;
 const q=unit(f,72.871,28.791,5.756,20.281,'湖畔超市',{at:2.061,door:2.067,plain:true,second:{at:10.137},rear:true,light:0xffefd4});
 store(q);k.fromWest3=true;
 makers(unit(f,24.813,20.463,6.332,7.783,'创客空间',{at:1.806,distance:1.791,posters:[4.69,3],color:0x595346}));
 washing(unit(f,4.112,20.512,6.674,6.588,'自助洗衣房',{at:4.624,open:true}));
 k.fromWest3=false;parking(f,61.477,24.519,PI,3);
}
function fourth(f){
 const r=f.rows[2],g=r.f;
 const q=unit(g,.104,-.179,13.53,6.217,'无人值守图书馆',{at:7.153,plain:true,door:2.121,strip:true});
 readingSpace(q);
 const east=unit(g,16.851,-.147,6.077,6.211,'树德书院',{at:1.609,right:true,strip:true,posters:[4.224,4]});
 office(east);
 studyOffice(f,0,'书院自习区',true);
 const u=f.rows[1].f;
 washing(unit(u,3.771,-.175,6.818,6.12,'自助洗衣房',{at:4.845,open:true}));
 lanterns(f,28.15,16.823);
 payPoint(f,31.018,15.181);
}
function fifth(f){
 mailroom(unit(f,27.579,16.949,9.918,6.172,'湖畔收发室',{at:4.629,titleW:3.18,color:0x6a8287,text:'#f1f7ed',right:true,strip:true}));
 const u=unit(f,.183,16.922,6.682,6.163,'书院阅览室',{at:5.051,left:true,plain:true});
 office(u,true);
 washing(unit(f,21.751,.159,6.632,6.197,'自助洗衣房',{turn:PI,at:4.621,open:true}));
 parking(f,21.512,13.951,PI,5);
}
function sixth(f){
 const {k}=f;
 const q=unit(f,2.194,7.566,3.798,4.187,'理学院学生工作办公室',{turn:-PI/2,at:1.899,plain:true,rear:false,open:false});
 q.wall(0,-4.015,3.78,-4.015,base,4.219,.072,0xe0d9cb,'solid');
 q.ctr(1.899,3.476,.117,4.523,1.137,.389,0xeee8d5,'solid');
 q.sign(-.094,.326,3.886,.326,3.581,.382,'理学院学生工作办公室','#515652');
 q.sign(.161,.328,3.62,.328,3.251,.129,'STUDENT AFFAIRS OFFICE','#626864');
 for(const i of [.253,3.548]){
  plant(k,q.p(i,.639),base,1.076);
  q.ctr(i,1.397,.143,.233,.974,.053,0xa33b2c,'read');
 }
 const t0=base+.011;
 const e=frame(k,q.p(.333,-3.191),q.a+PI/2);
 q.ctr(1.912,2.181,-3.925,3.691,2.647,.069,0x617c7b,'read');
 q.sign(.382,-3.875,3.39,-3.875,2.308,.283,'理学院学生工作办公室','#f8ead7');
 q.sign(.512,-3.874,3.212,-3.874,2.021,.118,'STUDENT AFFAIRS OFFICE','#efcf97');
 q.ctr(1.984,t0+.417,-3.345,2.998,.834,.624,0xbc8e64,'wood',0,false,true);
 q.ctr(1.985,t0+.866,-3.334,3.098,.069,.677,0xf5efe0,'read');
 monitor(k,q.p(1.154,-3.285),t0+.913,q.a+PI);
 q.ctr(2.687,t0+.922,-3.319,.317,.038,.298,0xedebdd,'read');
 for(let j=0;j<4;j++)q.ctr(2.661,t0+.948,-3.377+j*.044,.211,.008,.005,0x475a55,'alum');
 for(let i=0;i<2;i++)chair(k,e.p(-1.014-i*.718,.21),t0,e.a+PI,{col:0xc4a677,label:'在咨询台旁等候'});
 plant(k,q.p(3.21,-2.411),base,1.28);
 const p=unit(f,.133,.171,7.045,6.202,'学生咨询室',{turn:-PI/2,at:3.628,plain:true,open:true,right:false,posters:[1.091,3]});
 const t=unit(f,.148,11.706,7.027,6.151,'学生活动室',{turn:-PI/2,at:3.734,plain:true,open:true,posters:[1.459,3]});
 office(p);office(t,true);
 washing(unit(f,27.596,18.634,6.341,6.82,'自助洗衣房',{at:4.632,open:true}));
 parking(f,23.327,15.282,PI,6);
}
function lanterns(f,x,z){
 const {k}=f;
 for(const s of [-1,1]){
  const u=x+s*1.797;
  f.posts(u,z,3.697,deck-.296,.019,slate,false);
  k.primitive('smooth',f.p(u,z),3.599,.682,.475,.682,0xb42c1c,'read',f.a);
  for(const y of [3.356,3.82])f.posts(u,z,y-.048,y+.055,.137,0xcf9233,false);
  f.posts(u,z,3.099,3.356,.043,0xe69c35,false);
  for(let i=0;i<16;i++){
   const a=i*PI/8;
   f.ctr(u+.329*Math.cos(a),3.599,z+.329*Math.sin(a),.013,.178,.016,0xf3ae54,'alum',-a);
  }
  k.light(f.p(u,z),3.275,2.172,2.153,0xff9527);
 }
}
const slate=0x455451;
export function entrance(f){
 const {k,plan:p}=f;
 if(!k.mm.items)stockMaterials(k);
 [first,second,third,fourth,fifth,sixth][p.id-1](f);
 lobby(f);pilotis(f);
}
