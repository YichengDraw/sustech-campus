import {roundLabel,flexibleCord,panel,canvas,PI,TAU,ground as Y,graphite,rand,print,stroke,disc,stool,workstation} from './hardware.js';
import {table,wheel,switches,pressure,motor,crank,part,azure,frame,stainless,rubber,black} from './labTools.js';
import {beamState,beamStep,deflection,length,width,young,moment} from './mechanics.js';

const paint=0xb2aea3,stone=0xe2e0d8,chrome=0xbac2c4,steel=0x62686c,red=0xab3528,blue=0x255d8d;
function outerBench(env,x,z,angle,i){
 const {k,ink}=env;
 const f=panel(k,x,z,angle),{box,rod,shape,label}=f;
 const yt=Y+.792,w=2.614,d=1.234;
 table(f,0,0,yt,w,d,0x1f508c,false);
 box(0,yt+.005,0,w+.038,.058,d+.05,black,'seatBase');
 box(0,yt+.037,0,w+.011,.009,d+.017,0x21595a,'inside');
 for(let t of [-1,1]){
  box(1.217*t,Y+.426,.001,.039,.571,.997,0x1c518f,'seatBase');
  box(1.18*t,Y+.417,.001,.019,.483,.897,0x2d649c,'inside');
 }
 box(.006,Y+.581,-.504,2.361,.294,.062,0x20568d,'seatBase');
 const b=yt+.042;
 for(let j=0;j<2;j++){
  const direction=j?1:-1;
  const u=j?.631:-.614;
  box(u,b+.034,.097,.924,.068,.72,0x929797,'rail');
  motor(f,u-direction*.204,b+.069,-.067,direction,.845,0x7e8982);
  for(let end of [-1,1]){
   const v=u+end*.377;
   box(v,b+.304,-.262,.054,.536,.124,0x929797,'seatBase');
   box(v,b+.362,.101,.043,.063,.656,0x8d9494,'rail');
   rod(v,b+.078,.333,v,b+.404,.333,.013,chrome);
  }
  for(let h of [.127,.248,.417]){
   rod(u-.398,b+h,.147,u+.398,b+h,.147,h>.35?.019:.013,chrome);
   if(h>.35){
    for(let s of [-1,1]){
     rod(u+s*.297,b+h,.147,u+s*.264,b+h,.147,.048,steel);
     rod(u+s*.281,b+h,.157,u+s*.281,b+.591,.124,.009,chrome);
    }
   }
  }
  for(let s of [-1,1])pressure(f,u+s*.106,b+.442,.042,.067,ink,(i+j)*.371+.988*s);
  box(u+.143,b+.147,.265,.404,.156,.211,0xe1dfd4);
  switches(f,u+.121,b+.15,.378);
  for(let s of [-1,1]){
   const a=u+s*.226;
   flexibleCord(f,[[a,b+.248,.147],[a+.092*s,b+.197,.229],[a+.133*s,b+.093,.345],[a+.073*s,b+.02,.512],[a-.037*s,b+.016,.537],[u+.114+.104*s,b+.117,.365]],.0046,black,14);
   rod(a,b+.226,.147,a,b+.266,.147,.019,steel,'rail');
  }
  f.solid(u,b+.284,.032,.931,.569,.772);
 }
 stool(f,-.631,1.013,true,'坐在力学实验台旁',-.129+i*.112);
 if(i!==1)stool(f,.681,.931,true,'坐在力学实验台旁',.113);
}
function tower(env,x,z,angle,index){
 const {k,ink}=env,f=panel(k,x,z,angle),{box,rod,shape,label}=f;
 const y=Y+.795;
 table(f,0,0,y,1.789,1.013,paint,true,true);
 box(0,y+.021,0,1.836,.043,1.076,0x3e4141,'seatBase');
 for(let s of [-1,1]){
  const u=s*.431;
  box(u,y+.063,.002,.649,.042,.616,stainless,'rail');
  for(let t of [-1,1]){
   const v=u+t*.233;
   rod(v,y+.081,0,v,y+1.218,0,.019,chrome,'rail',1,12);
   for(let h of [.149,.361,1.114]){
    rod(v,y+h-.044,0,v,y+h+.045,0,.033,steel);
    rod(v,y+h,0,v,y+h,.119,.009,black,'seatBase');
   }
  }
  for(let j of [.142,.374,1.113])box(u,y+j,0,.513,.069,.157,j===.374?0x727976:paint,'rail');
  rod(u,y+.177,0,u,y+1.083,0,.011,chrome);
  for(let h of [.291,.953,1.191])rod(u,y+h-.044,0,u,y+h+.045,0,.033,steel);
  rod(u-.238,y+.687,.02,u+.004,y+.687,.02,.012,chrome);
  pressure(f,u-.183,y+.694,.087,.082,ink,index*.737+s*.14);
  shape('ring',u+.019,y+1.211,0,.233,.235,.193,steel,'seatBase',0,PI/2);
  for(let j=0;j<3;j++)rod(u,y+1.211,0,u+.125*Math.cos(j*TAU/3),y+1.211,.117*Math.sin(j*TAU/3),.008,chrome);
 }
 f.solid(0,y+.596,0,1.623,1.195,.664);
}
function pc(env,x,z,angle,count=2){
 const {k}=env,f=panel(k,x,z,angle),y=Y+.749;
 table(f,0,0,y,1.324*count,.912,0xe5e0d8,false);
 for(let j=0;j<count;j++){
  const u=(j-.5*(count-1))*1.324;
  const h=f.place(u,-.107);
  workstation(h,null,y,'classic',j===1);
  h.box(.449,Y+.348,.091,.175,.491,.441,0x282a2b);
  h.box(.45,Y+.369,.315,.136,.402,.017,black);
  h.box(.45,Y+.534,.325,.053,.009,.011,0x657978);
  if(j!==1)stool(f,u,.833,true,'坐在采集工作站',-.183);
 }
}
function dialArt(ink){
 return ink.add('beam-displacement',256,256,(c,w,h)=>{
  c.fillStyle='#343538';c.fillRect(0,0,w,h);
  disc(c,128,128,126,'#faf8ed','#a9aaa9',3.7);
  for(let i=0;i<=80;i++){
   const a=-PI*.75+PI*1.5*i/80,dx=Math.sin(a),dy=-Math.cos(a);
   const l=i%10===0?82:i%5===0?89:96;
   stroke(c,[[128+dx*l,128+dy*l],[128+dx*109,128+dy*109]],'#1a2223',i%5===0?2.4:1.34);
   if(i%10===0)print(c,String(i/2),128+dx*68,128+dy*68,17,'#2d3234','center');
  }
  print(c,'mm',128,168,15,'#474c54','center');
  print(c,'跨中位移',128,208,17,'#6e4140','center');
 });
}
function display(k,s){
 const {ctx:c,map}=canvas(k,'maeBeam',608,326,{lit:false,fast:true});
 const x0=35,x1=571;
 return ()=>{
  const a=s.force,b=deflection(s,0)*1000;
  c.fillStyle='#162d3b';c.fillRect(0,0,608,326);
  print(c,'简支梁横向弯曲',22,30,23,'#d6edf0','left',251,600);
  print(c,'跨度 1.36 m    板厚 '+Math.round(s.thickness*1000)+' mm',585,30,20,'#d8d4b4','right');
  stroke(c,[[21,56],[586,56]],'#51747e',1.4);
  const dx=(x1-x0)*.1;
  for(let i=0;i<=10;i++)stroke(c,[[x0+dx*i,87],[x0+dx*i,237]],'#2f515b',1.3);
  for(let j=0;j<=4;j++){
   stroke(c,[[x0,90+j*34],[x1,90+j*34]],j?'#2f515b':'#729295',1.2);
   if(j>0)print(c,String(j*10),26,90+j*34,13,'#92b4b9','right');
  }
  const line=[];
  for(let i=0;i<=100;i++)line.push([x0+(x1-x0)*i/100,90+3400*deflection(s,length*(i/100-.5))]);
  stroke(c,line,'#80d4d7',4.6);
  const x=303,y=90+b*3.4;
  stroke(c,[[x,67],[x,y-6]],'#f6b585',3.5);
  stroke(c,[[x-7,y-17],[x,y-6],[x+7,y-17]],'#f6b585',3.5);
  for(let u of [x0,x1])stroke(c,[[u-9,108],[u,91],[u+9,108],[u-9,108]],'#cfd5b8',2.4);
  stroke(c,[[22,251],[585,251]],'#44636f');
  print(c,'中心载荷  '+a.toFixed(1)+' N',23,287,24,'#efcc8f');
  print(c,'跨中位移  '+b.toFixed(2)+' mm',584,287,24,'#acdcd6','right');
  map.needsUpdate=true;
 };
}
function flex(k,g,f,s,y,z){
 const T=k.T,geo=new T.BoxGeometry(length+.091,1,width,56,1,1),p=geo.attributes.position;
 const flat=p.array.slice(),c=new T.Color(0xadc3ca),cols=[];
 for(let i=0;i<p.count;i++)cols.push(c.r,c.g,c.b);
 geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));
 const obj=new T.Mesh(geo,k.mat.rail);
 obj.name='简支铝梁';obj.position.fromArray(f.at(0,y,z));obj.rotation.y=f.yaw;
 obj.castShadow=true;obj.receiveShadow=true;obj.frustumCulled=false;g.add(obj);
 return ()=>{
  for(let i=0;i<p.count;i++){
   const x=flat[i*3],u=flat[i*3+1];
   p.setY(i,(u+.5)*s.thickness-deflection(s,x));
  }
  p.needsUpdate=true;geo.computeVertexNormals();
 };
}


function station(env,x,z,angle,live=false,index=0){
 const {k,ink,actions,g}=env;
 const f=panel(k,x,z,angle),{box,shape,rod,label,solid}=f;
 const state=beamState(),rear=-.248,front=.237;
 const h=Y+1.211,yt=Y+.827,recess=.114;
 table(f,0,0,yt,.982,.819,0xcac6bc,true,true);
 box(0,yt+.012,0,1.036,.036,.869,0x373a3e,'seatBase');
 box(0,yt+.059,-.071,.914,.078,.381,0xc6c8c6,'inside');
 for(let s of [-1,1]){
  const u=s*.945;
  for(let end of [-1,1]){
   const a=u+.398*end;
   for(let t of [-1,1]){
    const b=.279*t;
    box(a,Y+.609,b,.056,1.118,.061,paint);
    box(a,Y+.043,b,.104,.076,.098,paint);
    rod(a,Y+.002,b,a,Y+.018,b,.034,black,'seatBase');
    rod(a,Y+.067,b,a,Y+.091,b,.019,chrome,'rail');
   }
   box(a,Y+.073,.006,.057,.06,.652,paint);
  }
  for(let y of [Y+.271,Y+.688,Y+.983,Y+1.133]){
   box(u,y,rear,.783,.051,.051,paint);
   if(y<Y+.581||y>Y+.904)box(u,y,front,.783,.057,.054,paint);
  }
  box(u,Y+1.121,0,.879,.106,.659,paint);
  box(u,Y+1.168,front+.048,.861,.043,.071,0xafb3b0,'rail');
  box(u,yt+.003,.099,.717,.03,.258,0x939798,'rail');
  rod(u-.391,Y+.746,.028,u+.394,Y+.746,.028,.026,chrome);
  rod(u-.319,Y+.746,.028,u+.271,Y+.746,.028,.051,steel,'rail');
  rod(u,Y+.391,rear,u,Y+.391,.363,.027,chrome);
  rod(u,yt-.124,.046,u,Y+.424,.051,.013,chrome);
  rod(u+.186*s,yt-.126,.113,u+.186*s,Y+.274,.206,.014,chrome);
  for(let j=0;j<5;j++){
   const y=Y+.422+j*.045;
   rod(u,y,.127,u,y+.023,.127,.037,steel,'rail');
  }
  if(!live){
   crank(f,u,Y+.719,.361,.106,black);
   for(let j=-1;j<=1;j++)pressure(f,u+j*.235,Y+.906,.193,.074,ink,index*.523+j*.971);
   box(u,Y+.917,-.042,.615,.124,.173,0xb0b6af);
   rod(u-.218,Y+.848,.073,u+.221,Y+.848,.073,.023,chrome);
  }
  box(.68*s,h-.027,recess,.139,.054,.133,steel,'seatBase');
  rod(.68*s,h-.011,recess-.039,.68*s,h-.011,recess+.039,.011,chrome,'rail',1,12);
  for(let d of [-1,1]){
   const X=s*1.194;
   box(X,h+.076,d*.164,.032,.199,.03,paint);
   rod(X,h+.176,d*.164,X,h+.199,d*.164,.022,steel);
  }
  box(s*1.194,h+.157,0,.081,.053,.416,paint);
  box(s*1.194,h+.203,-.159,.158,.087,.109,paint);
  solid(u,Y+.621,0,.857,1.236,.66);
  f.shade(u,Y,.006,1.412,1.019);
 }
 // Twin guide shafts are set back so the deflected edge can be seen from the aisle.
 rod(-1.24,h+.181,-.162,1.239,h+.181,-.162,.021,chrome,'rail',1,12);
 rod(-1.233,h+.105,-.165,1.241,h+.105,-.165,.014,steel,'rail');
 box(0,h+.189,-.068,.091,.075,.321,paint);
 box(0,h+.131,recess,.068,.057,.086,steel,'rail');
 box(0,h+.361,-.138,.064,.318,.073,paint);
 shape('box',0,h+.507,-.093,.119,.044,.196,paint,'seatBase');
 const u=-.867,a=h+.297,v=.179;
 box(u,a,v-.085,.534,.366,.132,0x918d86,'seatBase');
 box(u,a,v-.027,.505,.346,.067,0xe1ded8);
 box(u,a-.021,v+.013,.459,.264,.022,black,'seatBase');
 label(u,a+.135,v+.016,.223,.045,ink.badge('简支梁试验台'));
 box(u,h+.063,.086,.101,.144,.091,paint);
 if(live)label(u,a-.022,v+.025,.44,.236,[0,0,1,0,1,1,0,1],'maeBeam');
 else box(u,a-.021,v+.026,.442,.242,.005,0x444946);
 for(let s of [-1,1])box(s*.309,yt+.173,-.004,.179,.134,.286,stone);
 switches(f,.319,yt+.179,.152);
 for(let s of [-1,1]){
   flexibleCord(f,[[s*.309,yt+.24,-.074],[s*.399,yt+.317,-.081],[s*.48,yt+.311,-.029],[s*.587,yt+.302,.027],[s*.654,h-.032,.062]],.0055,black,8);
   flexibleCord(f,[[s*1.282,Y+.968,.116],[s*1.231,Y+.791,.172],[s*1.113,Y+.426,.214],[s*1.021,Y+.283,.167],[s*.924,Y+.315,.184],[s*.899,Y+.536,.133],[s*.91,Y+.63,.11],[s*.97,Y+.721,.116]],.0043,black,19);
 }
 solid(.002,yt+.363,.004,2.212,.738,.414);
 const dialY=h+.352,dialZ=.083;
 rod(0,dialY,-.137,0,dialY,dialZ,.116,black,'seatBase',1,24);
 rod(0,dialY,dialZ-.031,0,dialY,dialZ+.014,.119,chrome,'rail',1,24);
 roundLabel(f,0,dialY,dialZ+.015,.113,dialArt(ink),'maeLabels',40);
 rod(0,dialY,dialZ+.016,0,dialY,dialZ+.027,.008,steel);
 if(!live){
  box(0,h+.005,recess,1.447,.01,width,chrome,'rail');
  rod(0,h+.012,recess,0,h+.143,recess,.019,steel);
  rod(0,dialY,dialZ+.019,-.066,dialY-.067,dialZ+.019,.0027,red,'seatBase');
  return null;
 }
 const read=display(k,state),refresh=flex(k,g,f,state,h,recess);
 const pointer=part(k,g,f,0,dialY,dialZ+.022,q=>q.rod(0,-.021,0,0,.097,0,.0026,red,'seatBase'));
 const shoe=part(k,g,f,0,h,recess,q=>{
  q.rod(0,.004,0,0,.132,0,.014,steel,'rail',1,10);
  q.rod(0,.01,-.022,0,.01,.022,.01,chrome,'rail',1,14);
  q.box(0,.057,0,.058,.042,.067,paint);
 });
 const knobs=[];
 for(let s of [-1,1]){
  const u=.945*s;
  rod(u,Y+.727,.014,u,Y+.727,.354,.021,steel);
  knobs.push(part(k,g,f,u,Y+.727,.361,q=>crank(q,0,0,0,.114,s<0?blue:red)));
  box(u,Y+.914,.288,.337,.129,.036,0xc6c6bd);
  label(u,Y+.926,.308,.252,.058,ink.badge(s<0?'试件板厚':'中心载荷'));
 }
 let elapsed=0,turn=0;
 function update(dt){
  const w=deflection(state,0);
  refresh();
  shoe.position.y=h+state.thickness-w;
  pointer.rotation.z=.75*PI-w*PI*1.5/.04;
  turn+=((state.thickness>.01?1:0)-turn)*(1-Math.exp(-dt*7.694));
  knobs[0].rotation.z=turn*PI*.967;knobs[1].rotation.z=-state.force*.1424;
  elapsed+=dt;if(!dt||elapsed>.042){read();elapsed=0;}
 }
 update(0);
 const load=()=>{
  state.massIndex=(state.massIndex+1)%4;
  if(!state.massIndex)return '已卸载，观察铝梁回弹。';
  return '跨中加载至 '+state.massIndex*15+' 牛，观察铝梁下挠与指针读数。';
 };
 const switchBar=()=>{
  if(state.massIndex||state.force>.001)return '先用红色手轮卸去载荷，再换试件。';
  state.thickness=state.thickness>.01?.008:.012;update(0);
  return '换上 '+Math.round(state.thickness*1000)+' 毫米铝板。用红色手轮施加相同载荷，再比较跨中位移。';
 };
 f.control(.945,Y+.727,.393,'调整中心载荷',load,2.111);
 f.control(-.945,Y+.727,.393,'更换简支梁试件',switchBar,2.111);
 f.control(0,dialY,dialZ+.038,'查看跨中挠度',()=>'跨中位移 '+(deflection(state,0)*1000).toFixed(2)+' 毫米，载荷 '+state.force.toFixed(1)+' 牛。',2.147);
 actions.push((dt,t,u,y,v)=>{
  if(Math.abs(u-x)>14||Math.abs(v-z)>13||y>5.69)return;
  if(Math.abs(state.massIndex*15-state.force)<.00001&&Math.abs(state.v)<.00003&&Math.abs((state.thickness>.01?1:0)-turn)<.0001)return;
  beamStep(state,Math.min(.089,dt));update(dt);
 });
 return {state,f,load,switchBar,pointer,shoe};
}
export function solid(env){
 const {k}=env;
 for(let i=0;i<3;i++){
  outerBench(env,73.39+2.913*i,1.938,0,i);
  tower(env,81.794+2.018*i,1.707,0,i);
 }
 pc(env,85.644,5.936,-PI/2,3);
 pc(env,85.626,11.571,-PI/2,2);
 pc(env,72.488,13.446,PI);
 const beam=station(env,78.157,8.602,-PI/2,true);
 for(let [i,[x,z]] of [[82.32,9.249],[78.194,5.401],[82.442,5.564],[73.449,5.314]].entries())station(env,x,z,-PI/2,false,i);
 outerBench(env,72.163,9.344,PI/2,1);
 k.spawn('力航 · 固体力学教学实验室',[72.564,Y+1.65,12.214],[80.911,1.361,5.398],'蓝色工作台旁是弯曲试验架。红色手轮逐级加载，观察挠度计的指针。','室内');
 k.spawn('力航 · 简支梁演示',[76.506,Y+1.65,8.612],[78.075,1.224,8.523],'红色手轮逐级加载，卸载后可用蓝色手轮更换厚度不同的铝板。','室内');
 return beam;
}

