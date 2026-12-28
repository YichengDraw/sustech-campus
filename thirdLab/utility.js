import {T} from '../src/base.js';
import {Batch} from '../src/geom.js';
import {edge,rect,along,pi,half} from './kit.js';
import {bench} from './gardens.js';
export function utility(k){
 const {features,ground,H,group,layer,B,inside,fine,box,disk,rod,wall,slab,stairs,railing,bevel,spot,sign,glazing,action,contact,animated,m,W,plant}=k;
 const building=features[2],r=building.footprint,y=building.ground-ground+.071,Y=y+8.16,mid=y+4.16;
 const front=edge(r[3],r[0]);
 // Perforated plant-room screens echo the white outer fins of the research building.
 for(let i=0;i<4;i++){
  let q=r[i],p=r[(i+1)%4],{at,L,a}=edge(q,p);
  const n=Math.round(L/2.604),s=L/n;
  if(i===3)glazing(q,p,y,y+3.43,{gap:2.77,mid:22.39,label:'动力房展示厅',pitch:1.41});
  for(let j=0;j<n;j++){
   let bottom=i===3?y+3.43:y;
   wall(at(j*s),at((j+1)*s),bottom,Y,.15,0x28414a,'smoke',true,false);
   wall(at(j*s,.067),at((j+.744)*s,.067),bottom,Y,.263,0xe6dfd1,'chalk',false,true);
   for(let l=0;l<19;l++){
    const h=bottom+(l+.5)*(Y-bottom)/19;
    wall(at((j+.746)*s,.146),at((j+1)*s,.146),h,h+.062,.118,0x69767c,'alloy',false,false)
   }
  }
  wall(q,p,Y-.07,Y+.734,.385,0xdcd5c5,'chalk',true,true)
 }
 slab(r,y,'stone',.636);
 slab(r,mid,'stone',.245,0xc2c5bf,[rect(-388,-791,-383.81,-797.46)]);
 slab(r,Y,'paving',.26,0xbab9b1);
 for(let i=0;i<2;i++){
  const x=-386.94+i*2.09,level=y+2.08*i;
  stairs([x,i?-795.89:-790.965],[x,i?-790.965:-795.89],level,level+2.08,2.032,13)
 }
 slab(rect(-388,-795.89,-383.81,-797.48),y+2.08,'stone',.18);
 for(let x of [-388,-383.81])wall([x,-791],[x,-797.46],y,Y,.132,0xe1ded5,'satin');
 wall([-388,-797.46],[-383.81,-797.46],y,Y,.161,0xe0e2db,'satin');
 railing([-388,-791],[-385.91,-791],mid);
 railing([-385.98,-790.94],[-385.98,-795.89],y,y+2.08);
 railing([-385.89,-790.94],[-385.89,-795.89],mid,y+2.08);
 wall(front.at(12.41,1.368),front.at(32.35,1.368),y+3.282,y+3.483,3.081,0xb58a5c,'alloy',false,true);
 wall(front.at(12.41,2.917),front.at(32.35,2.917),y+3.16,y+3.263,.066,0xffe3a9,'led',false,false);
 sign(front.at(22.39,.137),y+2.966,3.417,.42,front.a,'动力房　 /　 展示厅','ENERGY CENTRE');
 sign(front.at(22.39,.272),y+5.625,5.34,1.099,front.a,'动 力 房','ENERGY CENTRE','#1c3439','#f3ecda',512);
 slab(rect(-406.4,-782.37,-387.55,-780.7),y,'paving',.33);
 bevel([-396.946,-780.7],[-396.946,-778.25],y,H(-396.946,-778.25)-ground+.03,14.48);
 for(let x of [-416,-411,-406.04,-400.44,-394.86,-389.04,-383.6,-379.1]){
  for(let z of [-788.1,-795.4,-802.7]){
   box(x,Y+.39,z,3.671,.759,5.711,0x7f8585,'alloy',0,false,true);
   for(let j of [-1,1]){
    disk(x,Y+.788,z+j*1.377,1.247,.158,0xd2cebc,'alloy',12);
    disk(x,Y+.881,z+j*1.377,1.136,.084,0x36484e,'matte',12)
   }
  }
 }
 layer(inside);
 for(let b of [y,mid]){
  for(let x of [-414,-408,-402,-396,-390,-384,-378])box(x,b+3.621,-795,.36,.097,22.556,0xf5f0de,'lamps');
  for(let x of [-414,-406,-398,-390])for(let z of [-802,-795]){
   if(x===-390&&z===-795)continue;
   box(x,b+.19,z,5.306,.383,3.458,0x666f6f,'satin',0,true);
   box(x,b+1.038,z,4.99,1.668,2.803,0x849694,'satin',0,true);
   for(let s of [-1,1]){
    box(x+s*1.177,b+1.103,z+1.434,2.215,1.235,.126,0x344752,'satin');
    for(let j=0;j<9;j++)box(x+s*1.177,b+.573+j*.125,z+1.527,2.13,.04,.127,0x7c908d,'alloy');
    disk(x+s*1.699,b+2.493,z,.139,1.32,s<0?0x376c80:0x995831,'satin');
    rod([x+s*1.699,b+3.092,z],[x+s*1.699,b+3.092,z+3.212],.134,s<0?0x376c80:0x995831,'satin')
   }
   contact(x,b,z,8.3,6.1)
  }
  for(let z of [-798.94,-791.9])for(let j=0;j<2;j++)rod([-417,b+3.201,z+j*.273],[-389,b+3.201,z+j*.273],.115,j===0?0x467185:0xbb6849,'satin');
  bench(k,-408.25,b,-784.9,4.19,0);
 }
 const X=-402.19,Z=-788.44;
 box(X,y+1.308,Z-.412,3.867,2.611,.619,0x344852,'alloy',0,true);
 box(X,y+1.297,Z-.076,3.673,2.34,.088,0x182d37,'matte');
 sign([X+.909,Z+.005],y+1.826,1.47,.438,0,'通风演示','VENTILATION','','#ead9b8',320);
 sign([X+.909,Z+.005],y+1.033,1.421,.332,0,'启动  /  暂停','','#296468','#f8f2e5',288);
 const f=new T.Group();f.position.set(...W(X-.869,y+1.318,Z+.061));group.add(f);
 const fan=new Batch('动力房 · 通风展具',f);
 for(let j=0;j<7;j++){
  const a=j*2*pi/7;
  fan.box(m.satin,.44*Math.cos(a),.44*Math.sin(a),0,.806,.246,.087,[0,0,a+.246],0xb4c7c8,false,false)
 }
 fan.flush();rod([X-.869,y+1.318,Z],[X-.869,y+1.318,Z+.211],.174,0xcf8244);
 for(let i=-7;i<=7;i++)box(X-.869+.123*i,y+1.303,Z+.237,.017,1.907,.019,0x9aa9aa,'alloy');
 let spin=false,speed=0;
 action([X+.892,y+1.114,Z+.23],()=>spin?'暂停风扇模型':'启动风扇模型',()=>{spin=!spin;return spin?'风扇模型已启动':'风扇模型正在停转'});
 animated.push((t,n,p,dt)=>{speed+=(Number(spin)*5-speed)*(1-Math.exp(-dt*3.17));f.rotation.z-=speed*dt});
 layer(B);
 spot('动力房 · 展示厅',-399.919,y,-784.92,X,y+1.444,Z);
}
