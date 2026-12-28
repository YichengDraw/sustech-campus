import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {PI,shift,at,seedRand} from '../center/kit.js';
import {frame} from '../gym/frame.js';
import {banner} from './arcade.js';
import {guide} from './line.js';

const grain=0xaf794a,roast=0x40281b,cream=0xf4e9cf,ink=0x272727,steel=0x70797b;
function cupGeometry(lid=false){
 const p=[];
 function shape(y,r,R,h,color){
  const g=new T.CylinderGeometry(R,r,h,22).translate(0,y,0);
  const c=new T.Color(color),n=g.attributes.position.count,data=new Float32Array(n*3);
  for(let j=0;j<n;j++)c.toArray(data,j*3);
  g.setAttribute('color',new T.BufferAttribute(data,3));p.push(g);
 }
 shape(-.005,.0378,.0512,.127,cream);
 shape(-.004,.043,.048,.049,0x8e5130);
 shape(.057,.0515,.0522,.0058,cream);
 if(lid){
  shape(.063,.0558,.0531,.009,ink);shape(.068,.0516,.047,.0086,ink);
 }else shape(.061,.0465,.046,.003,0x594533);
 const g=mergeGeometries(p);p.forEach(o=>o.dispose());return g;
}

export function coffee(f,x,z,y,name){
 const {k}=f;
 const q=frame(k,f.p(x,z),f.a);
 // Double boiler, drain board and three lit selection keys.
 q.ctr(.0,y+.243,-.053,.874,.482,.444,ink,'shaft',0,true,true);
 q.ctr(0,y+.468,0,.936,.241,.662,0xcf8043,'shaft',0,true);
 q.ctr(0,y+.311,.217,.896,.061,.191,steel,'alum');
 q.ctr(.0,y+.013,.244,.902,.026,.332,0x687372,'steel',0,false,true);
 for(let j=-10;j<=10;j++)q.ctr(j*.04,y+.026,.276,.019,.005,.203,0xa7aaa4,'alum');
 for(let s of [-1,1]){
  q.ctr(s*.247,y+.414,.339,.265,.075,.026,ink,'alum');
  q.ctr(s*.246,y+.415,.356,.154,.019,.013,0x8cddaa,'bright');
  q.beam(s*.246,y+.28,.317,s*.246,y+.227,.317,.026,ink,'steel','round');
  q.ctr(.433*s,y+.233,.172,.021,.381,.207,0x78766b,'alum');
 }
 for(let j=0;j<3;j++)q.ctr((j-1)*.05,y+.461,.339,.036,.04,.026,0xf9ecd2,'bright');
 for(let j=0;j<13;j++){
  const r=.04+j*.00042;
  k.cyl(q.p(.256,.058),y+.613+.013*j,r,.026,cream,'solid');
 }
 k.loose??=new T.Group();
 k.mm.paperCup??=new T.MeshStandardMaterial({vertexColors:true,roughness:.54});
 k.mm.espresso??=new T.MeshStandardMaterial({color:0x723817,roughness:.212});
 const mug=new T.Mesh(cupGeometry(true),k.mm.paperCup);mug.castShadow=mug.receiveShadow=true;
 mug.position.fromArray(q.pt(-.246,y+k.ground+.103,.317));mug.visible=false;k.loose.add(mug);
 const toy={mesh:mug,name:'咖啡',label:'拿起咖啡',size:[.102,.14,.102],cylinder:[.14,.048],enabled:false,pos:mug.position.toArray(),mass:.335,friction:.59,bounce:.086,drag:.113};
 k.toys.push(toy);
 const empty=new T.Mesh(cupGeometry(),k.mm.paperCup);empty.position.fromArray(q.pt(-.246,y+.103,.317));
 empty.castShadow=empty.receiveShadow=true;k.getZone().add(empty);
 const stream=new T.Mesh(new T.CylinderGeometry(.0041,.0031,.065,8),k.mm.espresso);
 stream.position.fromArray(q.pt(-.246,y+.196,.317));stream.visible=false;k.getZone().add(stream);
 let clock=0,phase=0;
 const atSpout=()=>mug.position.distanceToSquared(new T.Vector3(...toy.pos))<.36;
 k.action(q.p(.258,.343),y+.428,()=>phase===1?'正在萃取':phase===2?'重新放杯':'萃取一杯咖啡',()=>{
  if(phase===1)return '咖啡机正在萃取。';
  if(phase===2){
   if(atSpout())return '咖啡在出杯口，移开杯子后可再冲一杯。';
   toy.enabled=false;toy.reset?.();empty.visible=true;phase=0;
   return '已在出杯口放好空杯。';
  }
  phase=1;clock=0;
  return '萃取约需四秒，完成后可拿起咖啡。';
 },2.647);
 k.interact[k.interact.length-1].when=()=>phase!==2||!atSpout();
 k.updaters.push(dt=>{
  if(phase!==1)return;
  clock+=Math.min(.15,dt);stream.visible=clock>.51&&clock<3.831;
  stream.scale.x=stream.scale.z=.81+.23*Math.sin(clock*13);
  if(clock>4.031){
   stream.visible=false;empty.visible=false;toy.enabled=true;mug.visible=true;
   mug.position.fromArray(toy.pos);toy.reset?.();phase=2;
  }
 });
}

export function table(f,x,z,y,a=0,label='坐在窗边',width=1.19){
 const {k}=f,r=frame(k,f.p(x,z),f.a+a);
 r.ctr(0,y+.735,0,width,.052,.723,grain,'wood',0,true);
 r.ctr(0,y+.695,0,width-.086,.032,.662,ink,'alum');
 r.ctr(0,y+.344,0,.07,.677,.069,ink,'alum');
 r.ctr(0,y+.027,0,.513,.049,.419,ink,'shaft');
 k.solidBox(r.origin,y+.376,width,.764,.725,r.a);
 k.shadow(r.origin,y+.008,1.743,1.513,r.a);
 for(const s of [-1,1]){
  const q=frame(k,r.p(.015*s,.68*s),r.a+(s>0?0:PI));
  for(const l of [-1,1]){
   q.ctr(.19*l,y+.206,0,.034,.416,.066,ink,'alum');
   q.ctr(.19*l,y+.031,0,.034,.034,.419,ink,'alum');
   q.ctr(.19*l,y+.598,.204,.036,.421,.038,ink,'alum');
  }
  q.ctr(0,y+.424,0,.448,.047,.448,grain,'wood');
  q.ctr(0,y+.457,0,.427,.037,.412,0x755139,'textile');
  q.ctr(0,y+.768,.224,.47,.19,.055,grain,'wood');
  k.solidBox(q.origin,y+.236,.449,.475,.452,q.a);
  k.solidBox(q.p(0,.222),y+.677,.456,.39,.059,q.a);
  k.shadow(q.origin,y+.008,.791,.774,q.a);
  k.seat(q.origin,y,-q.a,label,.476);
 }
 r.ctr(width*.342,y+.832,-.201,.114,.152,.082,0x45342a,'wood');
 r.ctr(width*.342,y+.873,-.196,.097,.109,.092,cream,'solid');
}
export function coffeeRoom(f,u,v,b,label,ceiling=4.13){
 // The shop opens onto the plaza. Furniture and shop displays are original
 // arrangements, not a floor survey or a claim about a current tenant.
 const {k}=f,g=frame(k,f.p(u,v),f.a);
 const t=b+ceiling,w=9.128,d=5.057;
 g.deck(-w,-d,w,d,b+.047,0xdac6ab,'wood',.065,[],{uv:.477,cast:false});
 g.deck(-w-.261,-d,w+.261,d+.569,t+.109,0xb3a892,'stone',.257,[],{side:'wood',under:0xc4a981});
 g.ctr(0,t-.363,d+.148,18.694,.927,1.274,0x593b2b,'wood',0,true);
 banner(g,-3.138,d+.802,3.138,t-.728,t-.049,1);
 g.ctr(0,(b+t)*.5,-d,w*2,ceiling,.15,0x754e31,'wood',0,true,true);
 for(let s of [-1,1]){
  g.gate(w*s,-d,w*s,d,b,ceiling-.078,{pitch:2.032,framing:ink,glaze:'smoke'});
  const a=s<0?-w:2.016,A=s<0?-2.016:w;
  g.gate(a,d,A,d,b,ceiling-.58,{pitch:1.714,framing:ink,glaze:'smoke'});
  for(let j=0;j<4;j++){
   const x=s*(3.347+j*1.573);
   g.ctr(x,t-.131,0,.105,.152,9.973,0x6c432e,'wood');
   g.ctr(x,t-.225,0,.028,.032,8.72,0xfeecdf,'bright');
  }
  for(const v of [-1.13,2.573]){
   for(let j=0;j<2;j++){
    const x=s*(3.675+3.71*j);
    table(g,x,v,b+.047,.025*j,label+' · 桌边');
    k.cyl(g.p(x,v),t-.62,.021,1.069,ink,'alum');
    k.cyl(g.p(x,v),t-1.164,.218,.141,0xb36943,'shaft');
    k.cyl(g.p(x,v),t-1.241,.192,.024,0xffe6b3,'bright');
   }
  }
  for(let j=0;j<7;j++){
   g.ctr(s*6.176,b+.527+.329*j,-4.48,5.26,.049,.723,grain,'wood',0,true);
   if(j>0&&j!==6){
    for(let i=0;i<9;i++){
     const x=s*(4.13+.517*i);
     g.ctr(x,b+.671+.329*j,-4.26,.369,.223,.257,[0x784c39,0xd4b186,0x88453a,0x668069][(j+i)%4],'solid');
     g.ctr(x,b+.679+.329*j,-4.126,.313,.088,.02,cream,'solid');
    }
   }
  }
  g.ctr(s*6.176,b+.541,-4.438,5.27,1.069,.814,roast,'wood',0,true,true);
 }
 g.ctr(0,b+.573,-2.134,5.2,1.046,1.033,roast,'wood',0,true,true);
 g.ctr(0,b+1.102,-2.134,5.24,.128,1.093,cream,'shaft',0,true,true);
 g.ctr(0,b+.998,-1.601,5.192,.033,.043,0xffd199,'bright');
 for(let j=0;j<44;j++)g.ctr(-2.464+.115*j,b+.571,-1.612,.073,.824,.036,0xaf8056,'wood');
 coffee(g,.787,-2.016,b+1.166,label);
 g.ctr(-1.468,b+1.267,-1.934,.106,.167,.193,steel,'shaft');
 g.ctr(-1.468,b+1.464,-1.934,.567,.349,.089,ink,'alum');
 g.ctr(-1.468,b+1.466,-1.884,.521,.318,.019,0x5e7562,'read');
 g.sign(-1.702,-1.862,-1.232,-1.862,b+1.467,.118,'点单','#d8e2ca','#3a5c56');
 g.ctr(0,b+2.517,-4.937,4.622,1.366,.108,ink,'read');
 g.sign(-2.155,-4.869,2.155,-4.869,b+2.743,.376,'浓缩咖啡　｜　拿铁　｜　冷萃','#ecdcb8','#232523');
 g.sign(-2.11,-4.869,2.11,-4.869,b+2.21,.239,'ESPRESSO　　  LATTE　　  COLD BREW','#e6d5ba','#232523');
 k.light(g.p(0,-.68),t-.437,17.42,9,0xffdcad);
 for(let s of [-1,1])k.light(g.p(5.55*s,1.315),t-1.247,11.95,6.634,0xffe2bf);
 g.spawn(label,.044,3.66,b+.047,.717,-2.21,b+1.364);
 guide(k,g,label+'·进入',[[.0,6.219,b],[.0,3.271],[.0,-.721,b+.047]]);
 guide(k,g,label+'·窗边走道',[[-7.855,.764,b+.047],[.091,.764],[7.771,.764,b+.047]]);
}
