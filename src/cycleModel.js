import {T,V,PI,TAU,D,standard,rng,clamp} from './base.js';
import {Batch,paintTexture} from './geom.js';
import {solid,arcWire,rings,groupOf} from './parts.js';
const black=0x242527,rubber=0x16191b,rim=0xadb1ae,carbon=0x373b3e,nickel=0xd2d4ce;
const paints=[0xe46021,0x227875,0x222932,0xa1312f,0x113457,0xd1d5d6,0x878442,0xe0b33d];
export const axle=1.0675,radius=.335;
const z0=axle*.5,z1=-z0;
function rimMesh(t,slim){
 return solid('辐条轮 · '+(slim?'街景':t),b=>{
   const ring=(r,t,color,n,k)=>rings(b,[0,0,0],r,t,color,[0,PI*.5,0],n,k);
   ring(.311,.024,rubber,slim?6:12,slim?26:64);
   ring(.288,.012,slim?0x949897:rim,slim?5:9,slim?26:56);
   for(let i of [-1,1])if(!slim){
    rings(b,[i*.021,0,0],.316,.002619,0xb8b5a6,[0,PI*.5,0],4,56);
    rings(b,[i*.014,0,0],.291,.0029,carbon,[0,PI*.5,0],4,56);
    b.rod('white',[i*.026,0,0],[i*.036,0,0],.033,nickel,18);
   }
   let n=slim?13:30;
   for(let j=0;j<n;j++){
    let a=j*TAU/n,s=j%2?1:-1;
    let r=.274;
    b.rod('white',[s*.028,.023*Math.cos(a-.28),.023*Math.sin(a-.28)],[0,r*Math.cos(a),r*Math.sin(a)],slim?.00191:.001233,rim,4);
    if(!slim&&j%15===0)b.oval('white',0,.167*Math.cos(a),.167*Math.sin(a),.006,.041,.017,[a,0,0],0xe1992f)
   }
   b.rod('white',[-.086,0,0],[.086,0,0],.0165,carbon,12);
   b.rod('white',[-.043,0,0],[.043,0,0],.023,slim?carbon:rim,12);
   if(!slim)b.rod('white',[.002,-.278,0],[.002,-.249,0],.0032,black)
 })
}
function wheelGuard(b,s,t,c,slim){
 const N=slim?10:24;
 let A=s===1?-1.94:-1.405,B=s===1?1.232:.571;
 for(let i=0;i<N;i++){
   let o=A+(B-A)*i/N,p=o+(B-A)/N;
   const mid=q=>[0,.359*Math.cos(q),-.359*Math.sin(q)+t];
   let q=mid((o+p)*.5);
   b.box('white',...q,.061,.012,(p-o)*.366,[-(o+p)*.5,0,0],c)
 }
}
function chassis(t,slim,post){
 const shift=post||0;
 let tone=paints[t%paints.length],single=t<=1||t===7;
 return solid('车架 · '+t+(slim?'s':'d')+shift,b=>{
   const beam=(p,q,r,c=tone,n=slim?6:12)=>b.rod('white',p,q,r,c,n);
   // Seat stays and drivetrain flanking the wheel.
   for(let s of [-1,1]){
    beam([s*.061,.336,z0],[s*.025,.292,.086],.014);
    beam([s*.058,.336,z0],[s*.013,.731,.196],.012);
    beam([s*.051,.37,z0],[s*.025,.543,z0+.247],.0042,carbon,5);
    beam([s*.064,.35,z0],[s*.021,.727,z0+.075],.0078,black,6)
   }
   beam([0,.289,.086],[0,.789,.22],.02451);
   beam([0,.722,.201],[0,.919+shift,.248],.0167,nickel);
   beam([0,.765,.214],[0,.791,.221],.0282,carbon);
   if(single){
    arcWire(b,[[0,.289,.089],[0,.317,-.089],[0,.459,-.248],[0,.74,-.433]],.034,tone,slim?5:14,slim?5:18);
    arcWire(b,[[0,.567,.149],[0,.499,-.106],[0,.528,-.246],[0,.821,-.406]],.021,tone,slim?5:12,slim?5:15)
   }else{
    beam([0,.309,.068],[0,.751,-.431],.0268);
    beam([0,.691,.195],[0,.82,-.405],.0231);
    beam([0,.316,.081],[0,.362,-.001],.028,carbon)
   }
   beam([0,.694,-.452],[0,.877,-.38],.0297);
   beam([0,.732,-.437],[0,.815,-.403],.0308,0xedeae0);
   for(let i of [-1,1]){
    beam([i*.044,.909+shift,.174],[i*.061,.916+shift,.302],.005,rim);
    beam([i*.061,.916+shift,.302],[i*.05,.935+shift,.324],.006,rim)
   }
   b.oval('white',0,.955+shift,.293,.089,.035,.109,[.049,0,0],black,15);
   b.oval('white',0,.953+shift,.171,.048,.027,.105,[-.037,0,0],black,13);
   if(!slim)b.oval('white',0,.936+shift,.31,.085,.025,.089,[.014,0,0],carbon,12);
   b.box('white',0,.751,.567,.127,.017,.354,0,0x303439);
   b.box('white',0,.743,.739,.092,.048,.039,0,black);
   b.box('white',0,.744,.761,.079,.039,.013,0,0xaf2920);
   if(!slim){
    for(let i of [-1,0,1])beam([.039*i,.766,.427],[.039*i,.766,.696],.0049,0x828585,7);
    for(let j=.424;j<.698;j+=.038)beam([-.059,.771,j],[.059,.771,j],.0034,rim,5);
    beam([.068,.385,.076],[.068,.374,z0],.0048,0x534938,5);
    beam([.068,.213,.09],[.068,.296,z0],.0048,0x423c32,5);
    beam([.038,.345,z0],[.064,.342,z0],.064,carbon,16);
    b.oval('white',.072,.341,z0,.0075,.047,.046,0,0x959a97)
   }
   b.beam('white',[.075,.346,.061],[.075,.373,.533],.067,.033,single?tone:carbon);
   wheelGuard(b,1,z0,single?tone:carbon,slim)
 })
}
function frontAssembly(t,slim){
 const color=paints[t],single=t<2||t===7;
 return solid('车把 · '+t+(slim?'s':'d'),b=>{
   const rod=(p,q,r,c=carbon,n=slim?6:11)=>b.rod('white',p,q,r,c,n);
   const bar=(p,r,c)=>arcWire(b,p,r,c,slim?5:11,slim?5:14);
   for(let s of [-1,1]){
    bar([[s*.024,.741,-.434],[s*.057,.644,-.469],[s*.062,.438,-.509],[s*.061,.334,z1]],.017,color);
    if(!slim){
     rod([s*.061,.374,z1],[s*.024,.525,z1-.254],.0036);
     rod([s*.061,.491,-.512],[s*.064,.653,-.462],.011,0x777b73);
    }
    bar([[0,1.067,-.508],[s*.133,1.069,-.521],[s*.176,1.124,-.487],[s*.29,1.127,-.436]],.0113,single?nickel:carbon);
    const handle=q=>[s*(.187+q*.104),1.126,-.481+q*.045];
    rod(handle(-.053),handle(1.072),.0189,rubber,slim?7:16);
    rod(handle(-.087),handle(.034),.0217,carbon);
    rod(handle(-.18),handle(-.043),.019,black);
    rod(handle(1.031),handle(1.096),.0202,carbon);
    if(!slim){
      for(let j=0;j<21;j++)rod(handle(j/21+.043),handle((j+.27)/21+.043),.01926,0x393c3c,12);
      rod(handle(-.134),[s*.183,1.105,-.525],.009,black);
      bar([[s*.183,1.105,-.525],[s*.184,1.085,-.542],[s*.257,1.081,-.531],[s*.283,1.089,-.518]],.00545,nickel);
      b.oval('white',s*.283,1.089,-.518,.0073,.0069,.0077,0,nickel);
      bar([[s*.173,1.115,-.5],[s*.153,1.134,-.553],[s*.069,1.124,-.594],[-s*.045,.977,-.504],[-s*.058,.824,-.47],[-s*.032,.668,-.466]],.0035,black)
    }
   }
   rod([0,.876,-.38],[0,1.026,-.366],.02,rim);
   rod([0,1.011,-.367],[0,1.069,-.511],.018,carbon);
   rod([-.041,1.07,-.509],[.041,1.07,-.509],.0247,black);
   b.box('white',.136,1.126,-.499,.037,.035,.056,0,black);
   b.disk('white',.139,1.164,-.499,.029,.034,0,carbon,14);
   b.oval('white',.139,1.189,-.499,.029,.014,.029,0,0x797b7d,16);
   rod([.159,1.16,-.484],[.184,1.149,-.455],.0062);
   b.box('white',.182,1.149,-.455,.016,.011,.022,0,black);
   wheelGuard(b,-1,z1,single?color:carbon,slim);
   if(single){
    b.box('white',0,.766,-.671,.326,.019,.241,0,0x2d2e2d);
    for(let side of [-1,1])rod([.049*side,.384,-.544],[.086*side,.773,-.729],.0083,0x4d4f4e);
    const corner=(u,v,k)=>[u*(.162+.036*k),.773+k*.239,-.672+v*(.12+.036*k)];
    for(let s of [-1,1]){
     let n=slim?5:20;
     for(let t=0;t<=n;t++){
      let j=2*t/n-1;
      rod(corner(s,j,0),corner(s,j,1),slim?.0024:.00161,0x303230,5);
      rod(corner(j,s,0),corner(j,s,1),slim?.0024:.00161,0x303230,5)
     }
     for(let i of [0,.35,.69,1]){
      rod(corner(s,-1,i),corner(s,1,i),i===1?.005:.0028,black,6);
      rod(corner(-1,s,i),corner(1,s,i),i===1?.005:.0028,black,6)
     }
    }
    b.box('white',0,.89,-.814,.169,.132,.015,[-.146,0,0],color);
    for(let s of [-1,1])b.box('white',.036*s,.896,-.825,.059,.013,.004,[-.146,0,s*.573],nickel)
   }
   if(!single)rod([0,.751,-.433],[0,.747,-.74],.009,carbon,7);
   rod([0,.747,-.732],[0,.724,-.794],.042,black);
   rod([0,.725,-.794],[0,.72,-.807],.032,0xeee7d4)
 })
}


export function bicycle(t=1,slim=false,post=0){
 let main=groupOf(null,'自行车'),front=groupOf(main,'转向',[0,.742,-.43]),base=chassis(t,slim,post);
 main.add(base);
 let fork=frontAssembly(t,slim);fork.position.set(0,-.742,.43);front.add(fork);
 const wheels=[rimMesh(t,slim),rimMesh(t,slim)];
 wheels[0].position.set(0,radius,z0);wheels[1].position.set(0,radius-.742,z1+.43);
 main.add(wheels[0]);front.add(wheels[1]);
 let crank=solid('脚踏齿盘',b=>{
  b.rod('white',[-.087,0,0],[.087,0,0],.021,carbon,11);
  b.rod('white',[.052,0,0],[.079,0,0],.088,nickel,25);
  b.rod('white',[.081,0,0],[.094,0,0],.069,carbon,25);
  for(let s of [-1,1]){
   b.beam('white',[s*.087,0,0],[s*.087,s*.145,0],.024,.019,0x424448);
   b.rod('white',[s*.087,s*.145,0],[s*.188,s*.145,0],.0087,rim,7)
  }
 });
 crank.position.set(0,.294,.086);main.add(crank);
 const pedals=[];
 for(let s of [-1,1]){
  let pedal=solid('脚踏板',b=>{
    b.box('white',0,0,0,.085,.022,.067,0,black);
    for(let sign of [-1,1])b.box('white',0,0,sign*.034,.061,.012,.003,0,0xd39236)
  });pedals.push(pedal);pedal.position.set(s*.146,s*.145,0);crank.add(pedal)
 }
 const stand=solid('后撑',b=>{
  b.rod('white',[-.055,.306,.261],[-.186,.032,.33],.0093,black,7);
  b.box('white',-.18,.024,.33,.044,.017,.089,0,black)
 });
 stand.visible=slim;
 main.add(stand);
 function pose(distance,ang,steer,park=false){
   front.rotation.y=-steer;
   crank.rotation.x=-ang;
   for(let pedal of pedals)pedal.rotation.x=ang;
   for(let w of wheels)w.rotation.x=-distance/radius;
   stand.visible=park
 }
 return {main,front,pose,wheels,crank,stand}
}

export function parkedCycle(t=1){
 return solid('停车 · '+t,(_,part)=>{
   const bike=bicycle(t,true);
   bike.pose(.447,1.093,-.148,true);
   part(bike.main)
 })
}

