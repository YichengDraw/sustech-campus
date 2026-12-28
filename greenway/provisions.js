import {waterWeight} from './liquid.js';
import {waterBottle,cup} from '../lakeside/appliances.js';
import {jet} from './flow.js';
import {TAU} from '../science/kit.js';
import sites from './sites.json';

// Aim at a reachable drainer when lowering the porcelain cup. This is a
// placement candidate only. The visitor still checks all five support rays,
// the full descent volume and the horizontal clearance around the rim.
function restCup(stream,target){
 stream.stand=target;
 return stream
}
function aimedSupport(k){
 return (eye,dir)=>{
    let best=Math.cos(.192),target=null;
    for(const q of k.out.samples.streams){
       if(!q.stand)continue;
       const [x,y,z]=q.stand,a=x-eye.x,b=y+.064-eye.y,c=z-eye.z;
       if(b< -1.059||b>-.191)continue;
       const reach=a*a+c*c;
       if(reach>.824**2||reach<.354**2)continue;
       const score=(dir.x*a+dir.y*b+dir.z*c)/Math.sqrt(reach+b*b);
       if(score>best){best=score;target=q.stand}
    }
    return target
 }
}
const nickel=0xc6c8c4,gun=0x525c5d,pale=0xece4d2;
const canColors=[0x2a7165,0xad4d31,0x328895,0x24658a,0x9d663c];
function supply(k,origin,angle){
 const T=k.T,o=k.out;
 if(!o.loose){o.loose=new T.Group();o.loose.name='绿道 · 杯子与瓶装水';o.toys=[]}
 const mm={looseItem:k.mat.pearl},updaters=[];
 const a={ground:0,mm,updaters,loose:o.loose,toys:o.toys};
 const camera={position:new T.Vector3()};
 k.animate((dt,t,x,y,z)=>{
   if(!updaters.length)return;
   camera.position.set(x,y,z);
   for(let step of updaters)step(dt,t,camera)
 });
 return {k:a,pt:(u,y,v)=>origin(u,v,y),a:angle}
}
function fitting(k,geo,name,pt,rotation=0,stretch=1){
 const T=k.T;
 let m=k.mat.basinChrome;
 if(!m){
    m=k.materials.surface('basinChrome','拉丝不锈钢',.179,.925,[.627,.684,.689],
      {vertexColors:false,envMapIntensity:2.13,normalMap:k.materials.tex.concreteN,
       normalScale:new T.Vector2(.033,.012)});
 }
 const mesh=new T.Mesh(geo,m);mesh.name=name;mesh.position.fromArray(pt);mesh.rotation.y=rotation;
 mesh.scale.z=stretch;mesh.castShadow=true;mesh.receiveShadow=true;k.group.add(mesh);
 k.animate((_dt,_t,x,y,z)=>{mesh.visible=(x-pt[0])**2+(z-pt[2])**2+(y-pt[1])**2<67**2})
}
function faucet(k,p,u,v,y,reach=.279){
 const O=(a,b)=>p(u,v+a,y+b);
 k.beam('tapMetal',O(0,-.018),O(0,.029),.037,nickel,1,18);
 const T=k.T,curve=new T.CurvePath(),pt=(a,b)=>new T.Vector3(...O(a,b)).sub(new T.Vector3(...O(0,0)));
 curve.add(new T.LineCurve3(pt(0,.018),pt(0,.321)));
 curve.add(new T.CubicBezierCurve3(pt(0,.321),pt(0,.321+.681*reach),pt(reach,.321+.681*reach),pt(reach,.321)));
 curve.add(new T.LineCurve3(pt(reach,.321),pt(reach,.284)));
 fitting(k,new T.TubeGeometry(curve,40,.015,14,false),'弯管出水嘴',O(0,0));
 k.beam('tapMetal',O(reach,.322),O(reach,.276),.0185,nickel,1,14);
 k.beam('web',O(reach,.277),O(reach,.273),.015,gun,1,14);
 return O(reach,.272)
}
function button(k,p,f,u,v,y,w=.065,c=gun){
 const ax=s=>p(u,v+s,y);
 k.beam('rivets',ax(-.013),ax(.024),w,nickel,1,18);
 k.beam('enamel',ax(.024),ax(.036),w*.865,0x383a36,1,18);
 const press=new k.T.Group();press.position.fromArray(ax(.038));press.rotation.y=f.a;k.group.add(press);
 k.under(press,()=>{
   k.beam('enamel',[0,0,-.009],[0,0,.017],w*.734,c,1,18);
   k.shape('led','box',[0,0,.017],[w*.691,.005,.003],0x90e4c1)
 });
 return {focus:ax(.051),lever:s=>press.position.fromArray(ax(.038-s*.014))}
}
function rim(k,p,f,u,v,y,r=.335){
 const s=.78;
 const T=k.T;
 const profile=[[0,-.019],[.37,-.019],[.897,-.016],[.969,-.009],[.997,.016],[1,.045],[.981,.058],
    [.947,.061],[.925,.055],[.897,.043],[.821,.037],[.491,.024],[.197,.021],[.155,.017],[.147,.004]];
 const geom=new T.LatheGeometry(profile.map(([x,z])=>new T.Vector2(x*r,z)),48);
 fitting(k,geom,'下凹式不锈钢接水盘',p(u,v,y),f.a,s);
 k.shape('joints','cyl1_18',p(u,v,y+.018),[r*.184,.012,r*.184],0x36454b);
 for(let j=-2;j<=2;j++){
    let d=j*.015,a=r*.182,b=Math.sqrt(Math.max(0,a*a-d*d));
    k.beam('rivets',p(u-b,v+d,y+.025),p(u+b,v+d,y+.025),.0028,nickel,1,5)
 }
}
export function eastWater(k,h){
 // Two-level wash counter at the side of the access stair.
 const {f,p,box,block}=h,u=8.772,v=12.131;
 const bench1=[u-1.422,u+.352,.966],bench2=[u+.352,u+1.337,.811];
 for(let [l,r,y]of [bench1,bench2]){
    block('aggregate',l,v-.412,r,v+.405,.063,y-.041,0xe2d2bc,true);
    block('aggregate',l-.009,v-.419,r+.009,v+.413,y-.053,y,0xf6e9d6,true);
    block('web',l+.019,v-.386,r-.021,v+.373,0,.069,0x786d5f);
    let t=l+(r-l)*.377;
    box('joints',t,v+.406,.371,.138,.006,.033,0x34383c);
    for(let i of [-1,1])box('rivets',t+i*.053,v+.411,.371,.007,.005,.007,nickel)
 }
 const mu=u+.818,spout=faucet(k,p,mu,v-.246,.811,.292);
 rim(k,p,f,mu,v+.046,.812,.318);
 const level=.852;
 // A dry steel grate separates the mug from the waste outlet.
 box('tapMetal',mu,v+.046,level-.006,.304,.293,.012,0x9ca5a2,true);
 for(let j=-5;j<=5;j++)box('joints',mu,v+.046+j*.023,level+.0008,.226,.009,.0014,0x4e5853);
 const q=supply(k,p,f.a);
 cup(q,mu,v+.046,level);
 const porcelain=k.out.toys.at(-1);
 porcelain.name='瓷杯';porcelain.label='拿起陶瓷杯';
 if(q.k.mm.cupWater)k.mat.cupWater=q.k.mm.cupWater;
 const pos=p(mu,v+1.341);
 k.out.samples.items.push({pos,focus:porcelain.pos,item:porcelain});
 const th=button(k,p,f,u+.562,v+.411,.621,.055,0x2d777c);
 const stream=jet(k,{...th,pos:p(u+.52,v+1.317),source:spout,drain:p(mu,v+.046,level),allowCup:true,title:'饮水台'});
 restCup(stream,p(mu,v+.046,level));
 porcelain.supportTarget=aimedSupport(k);
 stream.cup=porcelain;stream.syncMass=waterWeight(k,porcelain);
 let high=u-.199;
 const large=faucet(k,p,high,v-.242,.966,.291);
 rim(k,p,f,high,v+.049,.971,.308);
 // The wire grating on the upper basin supports the foot of a cup.
 const highRest=p(high,v+.049,.997);
 k.out.colliders.push({center:p(high,v+.049,.991),cylinder:[.012,.128]});
 restCup(jet(k,{...button(k,p,f,u+.136,v+.412,.766,.052,0x337875),pos:p(u+.06,v+1.321),source:large,
    drain:highRest,allowCup:true,title:'饮水台'}),highRest);
 const a=h.ax(u-.974,v+.415,u-.304,v+.415);
 a.box('terracotta',0,h.g+.762,.019,.818,.172,.026,0x4d4738);
 k.print('basin',a,0,h.g+.762,.797,.158,.034);
 // Backed service stool beside the short end of the counter.
 const stool=h.ax(6.547,12.761,6.547,11.716);
 const chairPos=stool.at(.483,h.g+.482,0);
 stool.box('oak',.483,h.g+.447,0,.421,.063,.444,0xc99766,true);
 for(let s of [-1,1])for(let dir of [-1,1]){
   let V=.17*dir,U=.483+.156*s;
   k.beam('terracotta',stool.at(U+.036*s,h.g+.017,V+.017*dir),stool.at(U,h.g+.452,V),.021,0x604d3e,1,8);
   if(dir<0)k.beam('terracotta',stool.at(U,h.g+.395,V),stool.at(U,h.g+.838,V-.084),.018,0x725f4b,1,8)
 }
 stool.box('oak',.483,h.g+.767,-.233,.448,.217,.046,0xcba070,true);
 stool.solid(.483,h.g+.201,0,.376,.392,.39);
 k.seat(...chairPos,Math.atan2(h.f.c,-h.f.s),'饮水台旁木椅');
 // Marking on the red cabinet shown in the proposed interior.
 const r=h.ax(5.416,12.871,5.416,12.341);
 r.box('enamel',.265,h.g+1.493,0,.456,.544,.132,0xb52722);
 r.box('enamel',.265,h.g+1.493,.064,.388,.474,.026,0xdf3429);
 r.box('clear',.265,h.g+1.474,.085,.306,.248,.019,0xb4868a);
 r.box('enamel',.265,h.g+1.474,.107,.164,.057,.018,0xf6f5eb);
 r.box('enamel',.265,h.g+1.474,.108,.052,.177,.018,0xf6f5eb);
 for(let t of [.097,.442])r.box('rivets',t,h.g+1.275,.086,.014,.049,.017,nickel);
 jet(k,{pos:p(4.36,3.493),focus:p(4.332,2.191,1.065),source:p(4.332,2.205,1.037),drain:p(4.332,2.205,.876),
   title:'洗手池水龙头',duration:2.97,flow:.000131,vy:-.791})
}

function smallMetal(k,f,g,w=.434){
 return (u,v,h)=>f.at(u,g+h,v)
}
export function bubbler(k,x,z,y,yaw,loc='东'){
 const f=k.axis(x,z,x+Math.cos(yaw),z-Math.sin(yaw)),p=smallMetal(k,f,y);
 const nozzle=(u,h,r)=>{
    // A soft guard covers the post. The chrome throat faces along the
    // initial trajectory, with a dark inset representing its open bore.
    const aim=t=>p(u,-.082+.353*t,h+.141+.936*t),n=aim(0);
    const rear=p(u,-.168,h+.053),top=p(u,-.142,h+.094),bend=aim(-.026);
    k.beam('tapMetal',rear,top,.026,nickel,1,20);
    k.beam('tapMetal',top,bend,.0215,nickel,.94,20);
    k.beam('enamel',p(u,-.139,h+.089),p(u,-.139,h+.179),.042,gun,.821,24);
    k.beam('enamel',p(u,-.139,h+.179),p(u,-.139,h+.186),.0345,gun,.921,24);
    k.beam('enamel',p(u,-.139,h+.186),p(u,-.139,h+.189),.032,gun,.75,24);
    k.beam('tapMetal',bend,aim(-.012),.0185,nickel,.863,24);
    k.beam('enamel',aim(-.0125),aim(-.009),.0156,gun,1,24);
    k.beam('tapMetal',aim(-.009),aim(-.002),.0171,nickel,.873,24);
    k.beam('tapMetal',aim(-.002),aim(-.001),.0149,nickel,.873,24);
    k.beam('enamel',aim(-.001),n,.0084,0x122127,.86,20);
    let stem=p(u,-.011,h-.038);
    k.out.colliders.push({center:p(u,-.034,h-.023),cylinder:[.081,r*.997]});
    k.shape('enamel','cyl1.18_32',stem,[r*.814,.071,r*.716],0x8c9999);
    rim(k,p,f,u,-.021,h,r);
    // Centre the vessel where the *descending* stream crosses its rim.
    // The two sides use identical drain heights relative to their nozzles.
    let level=h+.026;
    k.out.colliders.push({center:p(u,-.019,level-.007),cylinder:[.014,.143]});
    const rest=p(u,.012,level);
    restCup(jet(k,{...button(k,p,f,u,-.004+r*.75,h-.038,.053,0x3d7781),source:n,
        pos:p(u,1.211,0),drain:p(u,.046,level),vy:1.115,flow:.000081,duration:3.653,allowCup:true,title:'直饮水'}),rest)
 };
 k.nearby(x,z,'park',()=>{
   f.box('enamel',0,y+.042,0,1.048,.083,.618,0x919997,true);
   f.box('web',0,y+.099,-.06,.813,.058,.397,gun);
   f.box('enamel',0,y+.459,-.099,.398,.716,.336,0xb0b9b3,true);
   f.box('rivets',0,y+.823,-.121,.388,.054,.344,0x848c8c,true);
   f.box('enamel',0,y+.839,-.206,.298,.319,.14,0x87a4a3);
   for(let j=0;j<10;j++)f.box('joints',0,y+.232+j*.019,.075,.232,.009,.016,0x343e42);
   f.box('web',0,y+.584,.071,.349,.143,.016,0x4a635b);
   k.print('basin',f,0,y+.584,.334,.07,.082);
   for(let s of [-1,1]){
      const u=s*.359,h=s===-1?.794:1.006,r=.271;
      const a=p(u*.349,-.09,h-.283),b=p(u,-.075,h-.057);
      k.beam('enamel',a,b,.064,0xb4b8b6,1,18);
      k.beam('tapMetal',p(u,-.107,h-.121),p(u,-.107,h-.044),.086,nickel,1,14);
      nozzle(u,h,r)
   }
   for(let j=0;j<11;j++)f.box('joints',0,y+.007,.382+j*.021,.997,.012,.013,0x61706c)
 });
 return {p,f}
}
export function publicBubbler(k){
 const [x,z,,h]=sites.pads.water;
 return bubbler(k,x,z,h,.069)
}

// A refillable bank of bottled water. The initial drop and the collection tray
// both use the shared rigid-body scene, so a second bottle cannot fall through
// one that is still waiting in the opening.
export function dispenser(k,h){
 const g=h.g,f=h.ax(10.422,6.831,9.422,6.831),p=(u,v,y=0)=>f.at(u,g+y,v);
 const mount=(id,u,v,y,w,d,t,col,solid=false)=>f.box(id,u,g+y,v,w,t,d,col,solid);
 const stocks=[],q=supply(k,p,f.a);
 h.zone('park',()=>{
   const metal=0x466360,body=0x42635e;
   mount('enamel',0,-.083,.048,1.314,.697,.078,0x374d49,true);
   mount('enamel',0,-.168,1.074,1.435,.524,1.994,body,true);
   mount('enamel',0,.255,.149,1.434,.439,.154,metal,true);
   mount('seatMat',-.167,.292,.228,.882,.315,.022,0x262f2e,true);
   mount('enamel',0,.266,.644,1.436,.393,.023,0x6b9990,true);
   for(let [u,w]of [[-.653,.139],[.496,.446]])mount('enamel',u,.265,.428,w,.423,.429,metal,true);
   mount('enamel',0,.461,.195,1.427,.073,.056,0x8aa6a1);
   for(let y of [.111,.159])for(let i=0;i<12;i++)mount('joints',-.629+.113*i,.481,y,.086,.018,.011,0x303736);
   mount('enamel',.499,.269,1.356,.442,.399,1.419,0x477970,true);
   mount('web',.493,.486,1.352,.361,.059,.269,0x12292a,true);
   k.print('art',f,.496,g+1.352,.334,.218,.518);
   mount('enamel',-.193,.413,1.952,1.085,.112,.226,0xb8c9ae,true);
   k.print('shop',f,-.192,g+1.942,.713,.212,.473);
   for(let y of [.732,.916])mount('enamel',.501,.478,y,.297,.057,.061,0xa6b8a7);
   mount('web',-.212,.133,1.217,.951,.027,1.186,0x30504e);
   mount('clear',-.215,.438,1.215,.933,.023,1.219,0xa7cac0,true);
   for(let u of [-.681,.248])mount('led',u,.331,1.229,.027,.025,1.17,0xe4f4e9);
   for(let j=0;j<4;j++){
      const y=.654+j*.294;
      mount('enamel',-.211,.29,y,.947,.276,.042,0x84a49f);
      mount('rivets',-.211,.361,y+.009,.943,.117,.019,nickel);
      for(let i=0;i<8;i++){
         let u=-.592+i*.1074;
         const tint=canColors[(i+j*3)%canColors.length],color=i<5?0x88adaf:0xbfc6b1;
         k.shape('pearl','cyl1_10',p(u,.287,y+.119),[.034,.168,.034],color);
         k.shape('pearl','cyl0.48_10',p(u,.287,y+.223),[.034,.041,.034],0xbccbc9);
         k.shape('enamel','cyl1_10',p(u,.287,y+.255),[.017,.026,.017],tint);
         k.shape('enamel','cyl1_10',p(u,.287,y+.122),[.035,.079,.035],tint);
         k.shape('pearl','cyl1_10',p(u,.287,y+.109),[.036,.011,.036],0xe6e9dc)
      }
   }
   const [x,y,z]=p(-.187,.594,1.907);
   k.out.lights.push({x,y,z,c:0xb0edec,intensity:.537,radius:1.38,aim:p(-.256,.211,.684),inner:.771,cone:.147,live:true})
 });
 for(let i=0;i<6;i++){
   waterBottle(q,-.223,.342,.371);
   let t=k.out.toys.at(-1);t.enabled=false;t.mesh.visible=false;t.name='瓶装饮用水';
   stocks.push(t)
 }
 const b=button(k,p,f,.486,.474,1.101,.079,0x25695b);
 const bin=p(-.223,.342,.356);
 let head=0,flash=0,last=null;
 const obstructed=()=>stocks.some(t=>{
    if(!t.enabled||!t.body)return false;
    let at=t.body.isEnabled()?t.body.translation():t.mesh.position;
    return Math.hypot(at.x-bin[0],at.y-bin[1],at.z-bin[2])<.285
 });
 function dispense(){
    if(obstructed())return '先拿走取货口里的水。';
    const t=stocks[head];
    if(!t)return '饮用水已取完';
    t.enabled=t.mesh.visible=true;t.reset?.();
    last=t;head++;flash=.43;
    return '请从下方取水。'
 }
 const pos=p(.179,1.781);
 k.interact(b.focus,()=>head===stocks.length?'饮用水已取完':obstructed()?'从下方取货':'取一瓶水',dispense,2.513);
 k.animate(dt=>{if(flash>0){flash=Math.max(0,flash-dt);b.lever(Math.sin(Math.PI*flash/.43))}});
 k.out.samples.dispenser={pos,focus:b.focus,dispense,get last(){return last},bin}
}
