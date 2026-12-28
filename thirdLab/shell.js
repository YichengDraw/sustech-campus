import {Soup} from '../src/geom.js';
import {edge,along,rect,pi,half} from './kit.js';
export const F=[.075,5.97,11.59,17.2,21.65,25.95,30.25,34.55,38.85,43.15,47.5];
const chalk=0xf2eee3,al=0xe5e1d4,iron=0x41474b,bronze=0xae7340;
// Four-storey courtyard set back within the podium. The two lengths of the glazed tower share the same slab.
const inner=[[-490.5,-653],[-422,-653],[-422,-595.7],[-422,-576.85]],
 deck=[[-490.92,-693.716],[-449.72,-694.192],[-404.03,-766.12],[-377.85,-765.85],[-378.22,-576.78],...inner.slice().reverse()];
export function structure(k){
 const {features,out,ground,B,inside,fine,sky,layer,wall,box,slab,stairs,railing,glazing,sign,spot,beam,contact}=k;
 const [podium,tower,power]=features;
 const cores=[[-397,-609.5],[-476,-677.3]];
 for(const [i,[x,z]] of cores.entries())out.lifts.push({x,z,width:3.2,depth:3.3,levels:F.slice(0,-1).map(y=>ground+y),label:'第三科研楼 · '+(i?'西梯':'东梯')});
 const stairCut=rect(-392.1,-607.65,-387.3,-614.87);
 for(let j=0;j<F.length;j++){
  let y=F[j],plan=j<4?podium.footprint:j===4?deck:tower.footprint;
  let cuts=[];
  if(j>0&&j<10){
   for(const [x,z] of cores)cuts.push(rect(x-1.6,z-1.65,x+1.6,z+1.65));
   cuts.push(stairCut)
  }
  if(j===1)cuts.push(rect(-414,-594,-387,-582));
  if(j===6||j===7)plan=[...plan.slice(0,5),[-409.27,-656.8],[-403.45,-656.8],[-403.45,-645.9],[-409.32,-645.9],...plan.slice(5)];
  slab(plan,y,j===10||j===3||j===4?'paving':'stone',j===0?.59:.315,j<3?0xe8e5da:j===10?0xaba99e:0xdfddd7,cuts);
 }
 for(const [x,z] of cores){
  for(let j=0;j<10;j++){
   const y=F[j],Y=F[j+1];
   for(const s of [-1,1])box(x+s*1.72,(y+Y)/2,z+.04,.226,Y-y,3.7,0xbbb9b0,'satin',0,true);
   box(x,(y+Y)/2,z-1.74,3.65,Y-y,.18,0xd7d8d6,'satin',0,true);
   box(x,Y-.87,z+.008,3.4,1.74,3.36,0xc9c6bd,'satin');
   sign([x+2.24,z+1.667],y+1.63,.69,.59,0,(j+1)+'F','','#1b3840','#f6ecd6',124);
   box(x+2.24,y+1.63,z+1.597,.81,.675,.121,0x37444a,'alloy');
  }
 }
 // Stairs open south onto each lift lobby. Pitch and riser count vary with level.
 let x=-392.1,X=-387.3,z=-607.65,Z=-614.87,q=-613.08;
 for(let j=0;j<9;j++){
  const y=F[j],top=F[j+1],mid=(y+top)/2;
  stairs([x+1.2,z+.032],[x+1.2,q],y,mid,2.34);
  stairs([X-1.2,q],[X-1.2,z+.032],mid,top,2.34);
  slab(rect(x,q+.02,X,Z),mid,'stone',.164);
  for(const [a,b,u,v] of [[x+2.325,x+2.325,y,mid],[X-2.325,X-2.325,top,mid]]){
   railing([a,z],[b,q],u,v,1.024,1.15)
  }
  for(const t of [x+.087,X-.087])beam([t,z],[t,q],(t<x+1?y:top)+.92,mid+.92,.051,.054,bronze);
  box(x+2.4,mid+2.74,q-.9,2.75,.045,.19,0xfff3d8,'lamps');
 }
 for(let t of [x-.074,X+.074])wall([t,z],[t,Z],F[0],F[10]-.3,.157,0xe1e1da,'satin',true,false);
 wall([x,Z],[X,Z],F[0],F[10]-.3,.132,0xe8e7de,'satin',true,false);
 railing([x,z],[x+2.4,z],F[9]);
 for(let j=0;j<10;j++){
  let y=F[j],Y=F[j+1];
  wall([x,z],[X,z],y+2.64,Y-.28,.173,0xc4c6c5,'satin',true,false);
  sign([(x+X)/2,z+.098],y+2.971,1.99,.438,0,'步行楼梯  ↑','STAIRS');
  wall([-403.26,-607.8],[-399,-607.8],y,Y-.3,.153,0xc7c5bb,'satin');
  sign([-401.25,-607.71],y+1.731,2.77,.55,0,'↖ 西翼　　电梯 →','WEST WING      LIFTS');
  box(-397,Y-.464,-605.42,11.47,.092,.39,0xfff2d6,'lamps');
 }
 const atrium=rect(-414,-594,-387,-582);
 for(let n=0;n<4;n++)railing(atrium[n],atrium[(n+1)%4],F[1],F[1],1.24);
 // The low-detail stand-in preserves the silhouette, including the recessed lower garden.
 layer(sky);const roofs=new Soup();
 for(const [ring,b,t,color] of [[podium.footprint,0,F[3],0xb5b3a9],[deck,F[3],F[4],0x747e82],[tower.footprint,F[4],F[10],0x68808d],[power.footprint,power.ground-ground,power.ground-ground+8.2,0xacaeaa]]){
  roofs.slab([ring],ground+t,ring===tower.footprint?0x49596e:0xb2b3aa);
  for(let j=0;j<ring.length;j++){
   const A=ring[j],Z=ring[(j+1)%ring.length];
   wall(A,Z,b,t,.32,color,'matte',false,false);
   if(ring===tower.footprint)for(let q=5;q<=10;q++)wall(A,Z,F[q]-.54,F[q],.58,0xddd9c9,'matte',false,false)
  }
 }
 k.out.far.add(roofs.toMesh(k.m.soffit,false,true));
 layer(B)
}
export function facade(k){
 const {features,layer,B,fine,wall,box,slab,glazing,railing,sign,spot,rand}=k;
 const [podium,tower]=features;
 const y=F[0],top=F[3];
 // Horizontal fillets, narrow shadow reveals and vertical fins follow the actual map edges.
 function ribbon(A,Z,base,end,{n=0,wide=0,entry=false,crown=false}={}){
  const {L,at,a}=edge(A,Z);let N=n||Math.round(L/3.25),p=L/N;
  const gap=entry?entry-.001:0;
  if(gap)glazing(A,Z,base,base+4.94,{gap:3.24,mid:gap,label:'第三科研楼西门',pitch:1.81});
  const low=gap?base+4.95:base;
  wall(at(0,-.244),at(L,-.244),low,end,.09,0x465965,'smoke',true,false);
  for(let i=0;i<N;i++){
   const r=(i+.5)*p;
   if(wide){
    wall(at(i*p,-.086),at(i*p+.48,-.086),low,end,.31,al,'chalk',false,true);
    wall(at(i*p+.482,-.151),at((i+1)*p,-.151),low+.03,end-.08,.074,rand()>.39?0x455765:0x4c606c,'smoke',false,false);
    wall(at(r+.24,-.09),at(r+.24,-.01),low,end,.05,iron,'alloy',false,false);
   }else{
    wall(at(i*p,-.1),at((i+1)*p-.085,-.1),low,end,.31,i%4===0?0xe8e2d4:chalk,'chalk',false,true);
    const w=Math.min(.38*p,.94);
    wall(at(r-w/2,.068),at(r+w/2,.068),low+1.07,end-1.98,.04,0x304758,'smoke',false,false);
    for(let v of [-1,1])wall(at(r+v*w/2,.052),at(r+v*w/2,.157),low+1.03,end-1.92,.053,0xe4ded0,'alloy',false,false);
    for(const q of [low+1.09,(low+end)/2,end-1.96])wall(at(r-w/2,.104),at(r+w/2,.104),q,q+.056,.08,iron,'alloy',false,false)
   }
  }
  for(const q of [low,end-.25])wall(A,Z,q,q+.247,.38,0xd8d6cc,'chalk',false,true);
  if(crown)railing(A,Z,end,end,1.22,1.76)
 }
 let r=podium.footprint;
 for(let j=1;j<r.length;j++){
  if(j===9)continue;
  let A=r[j],Z=r[(j+1)%r.length],len=edge(A,Z).L;
  ribbon(A,Z,y,top,{n:Math.ceil(len/(j===10?4.01:3.37)),wide:j===1||j===10,crown:j===8||j===10});
 }
 ribbon(r[9],r[10],y,top,{n:14,entry:24.24,crown:true});
 const west=edge(r[9],r[10]),w=west.at;
 wall(w(6.7,1.45),w(west.L,1.45),4.62,4.86,3.52,bronze,'matte',false,true);
 sign(w(24.24,.075),3.384,3.27,.509,west.a,'第三科研楼 · 西门','WEST ENTRANCE');
 // South entrance. Two separate circulation points sit underneath the cantilever.
 const s=-576.82,left=-462.58,right=-378.21;
 for(const [a,b,c] of [[left,-412,-431],[-412,right,-397]]){
  glazing([a,s],[b,s],y,5.34,{gap:3.2,mid:c-a,label:'第三科研楼南门',pitch:1.84,frame:0x936e49});
  sign([c,s+.097],3.36,3.21,.488,0,'第三科研楼　入口','ENTRANCE   /   RESEARCH BUILDING III','#25383b','#faf8ea',512);
 }
 const {L,a,at}=edge([left,s],[right,s]),n=24,p=L/n;
 wall(at(0,-.23),at(L,-.23),5.16,top,.114,0x35485c,'smoke',true,false);
 for(let i=0;i<=n;i++){
  const u=i*p;
  wall(at(u,-.29),at(u,.251),5.03,top,.363,0xeae7dc,'chalk',false,true);
  if(i===n)break;
  wall(at(u+.19,-.1),at(u+p-.19,-.1),5.19,top-.39,.113,rand()>.68?0x47586c:0x384b60,'smoke',false,false);
  for(let v of [u+.21,u+p/2,u+p-.21])wall(at(v,-.08),at(v,.014),5.15,top,.048,0x1d2d35,'alloy',false,false);
  for(let q of [5.57,11.38,16.81])wall(at(u,.015),at(u+p,.015),q,q+.107,.044,iron,'alloy',false,false)
 }
 wall(at(0,0),at(L),top-.28,top+.07,.68,chalk,'chalk',false,true);
 railing(at(0),at(40.57),top,top,1.24);
 box(-415.72,4.892,-574.27,74.92,.34,5.96,0xc58443,'matte',0,false,true);
 box(-415.72,4.691,-574.27,74.16,.069,5.91,0xc58e57,'veneer');
 box(-415.72,4.624,-571.41,74.42,.049,.094,0xffd597,'led');
 box(-415.72,5.049,-571.28,74.914,.086,.109,0xe2a15b,'alloy');
 layer(fine);
 for(let i=0;i<158;i++)box(-452.43+i*.464,4.633,-574.28,.021,.042,5.86,0x563921,'matte');
 for(let i=0;i<23;i++)box(-451.8+i*3.254,4.579,-574.42,.123,.045,2.7,0xfff2d8,'lamps');
 layer(B);
 // Welcome text and burnished bronze portal frame.
 box(-397,5.713,-571.293,15.84,1.661,.43,0x293838,'alloy',0,false,true);
 sign([-397,-571.06],5.723,12.2,1.351,0,'第 三 科 研 楼','RESEARCH BUILDING III    /    SUSTech','','#fff5de',1024);
 for(let x of [-404.63,-389.37])box(x,2.472,-575.28,.52,4.89,2.841,0xb88c5e,'alloy',0,true,true);
 // Recessed fourth-floor perimeter facing the lower roof garden.
 for(let j=0;j<deck.length;j++){
  const A=deck[j],Z=deck[(j+1)%deck.length],L=edge(A,Z).L;
  if(j===6){
   glazing(A,Z,F[3],F[4]-.22,{gap:3.04,mid:31.3,label:'下层花园门',openIn:false});
   sign([-422.085,-627],20.48,3.85,.467,-half,'四层 · 花园廊','LOWER TERRACE')
  }else if(j===7)glazing(A,Z,F[3],F[4]-.22,{gap:2.8,mid:49,label:'庭院北门',openIn:false});
  else glazing(A,Z,F[3],F[4]-.22,{pitch:2.16,k:'lowE'});
  const e=edge(A,Z);
  for(let t=.24;t<L;t+=3.18){
   if((j===6&&Math.abs(t-31.3)<1.82)||(j===7&&Math.abs(t-49)<1.65))continue;
   let [x,z]=e.at(t,.104);box(x,19.32,z,.186,4.26,.44,al,'chalk',e.a,false,true)}
  wall(A,Z,F[4]-.37,F[4],.55,chalk,'chalk',false,true);
  if(j===4)railing(A,Z,F[4],F[4],1.2,1.59);
  if(j===3){
   railing(A,e.at(20.94),F[4],F[4],1.24);
   railing(e.at(e.L-18.8),Z,F[4],F[4],1.24)
  }
  if(j===2)railing(A,Z,F[4],F[4],1.2,1.59);
  if(j===1)railing(e.at(e.L-24.9),Z,F[4],F[4],1.2,1.59)
 }
 towerFace(k)
}
function towerFace(k){
 const {features,rand,layer,B,fine,wall,box,glazing,sign,slab,railing}=k;
 const ring=features[1].footprint;
 for(let j=0;j<ring.length;j++){
  const A=ring[j],Z=ring[(j+1)%ring.length],{a,L,at}=edge(A,Z),N=Math.max(2,Math.round(L/3.28)),p=L/N;
  let end=j===0||j===5,west=j===4,north=j===7;
  const lo=F[4],top=F[10];
  for(let i=4;i<10;i++){
   const y=F[i],Y=F[i+1];
   const gate=i===4&&(j===4||j===1||j===5),mid=j===4?77:j===5?12.62:18.2;
   const voidSlot=west&&i>4&&i<8;
   let spans=voidSlot?[[0,25.26],[36.18,L]]:[[0,L]];
   if(i===5&&j===2)spans=[[5.92,L]];
   if(i===5&&j===4)spans=[[0,12.01],[17.14,25.26],[36.18,L]];
   for(const [u,v] of spans){
    if(!gate){
     wall(at(u,-.291),at(v,-.291),y+.72,Y-.47,.06,0x7294a5,'lowE',false,false);
     wall(at(u,-.287),at(v,-.287),y,Y,.087,0x273544,'glass',true,false);
    }else{
     glazing(at(u,-.22),at(v,-.22),y,Y-.221,{gap:2.87,mid,label:'上层花园门',pitch:1.61,openIn:true});
    }
    if(!gate)wall(at(u,-.24),at(v,-.24),y,y+.72,.192,0x616e77,'alloy',false,false);
    wall(at(u,-.139),at(v,-.139),Y-.624,Y-.298,.34,0x405363,'smoke',false,false);
    wall(at(u),at(v),Y-.397,Y+.032,end?2.1:.78,al,'chalk',false,true);
    wall(at(u,.052),at(v,.052),Y-.42,Y-.38,end?2.02:.77,0x696561,'alloy',false,false);
    if(!gate)wall(at(u,-.161),at(v,-.161),y+1.21,y+1.269,.219,iron,'alloy',false,false);
   }
   for(let t=0;t<N;t++){
    const u=(t+.5)*p;
    if(voidSlot&&u>24.5&&u<37.12)continue;
    if(i===5&&((j===2&&u<6.42)||(j===4&&u>11.6&&u<17.64)))continue;
    if(gate&&Math.abs(u-mid)<2.84)continue;
    const v=rand();
    wall(at(u,-.253),at(u,-.063),y+.51,Y-.29,.065,iron,'alloy',false,false);
    if(!gate&&v<.67){
     let amount=.49+rand()*2.04;
     wall(at(u-p*.478,-.509),at(u+p*.478,-.509),Y-.66-amount,Y-.66,.04,v>.413?0x98988e:0x616c75,'satin',false,false);
    }
    if(!gate&&v>.64)wall(at(u-p*.383,-1.79),at(u+p*.383,-1.79),Y-.777,Y-.692,.24,0xffe7bf,'shutter',false,false);
   }
  }
  for(let i=0;i<=N;i++){
   let u=i*p;
   if((j===2&&u>1&&u<5.92)||(j===4&&u>12.01&&u<17.14)){
    wall(at(u,-.396),at(u,.25),F[6],top,.267,al,'chalk',false,true);
    wall(at(u,-.396),at(u,.25),lo,F[5],.267,al,'chalk',false,true);
   }else if(west&&u>25&&u<36.4){
    wall(at(u,-.41),at(u,.2),F[8],top,.279,al,'chalk',false,true);
    if(Math.abs(u-77)>1.86)wall(at(u,-.41),at(u,.2),lo,F[5],.279,al,'chalk',false,true)
   }else{
    const diff=(j===4||j===1||j===5)&&Math.abs(u-(j===4?77:j===5?12.62:18.2))<1.93;
    wall(at(u,-.396),at(u,.25),diff?F[5]:lo,top,i===0||i===N?.69:end?.124:.267,al,'chalk',false,true)
   }
  }
  wall(at(0),at(L),top-.04,top+.79,1.272,chalk,'chalk',true,true);
  wall(at(0),at(L),top+.786,top+.844,1.341,0xd8d0bf,'alloy',false,false)
 }
 // The short glass bridge connects the west gallery to the east wing.
 const bridge=[[-426.116,-664.976],[-409.232,-664.976],[-409.208,-670.04],[-423.048,-670.04]];
 slab(bridge,F[5],'stone',.29,0xe4e4df);
 slab(bridge,F[6],'paving',.242,0xb4b8b6);
 for(let j of [0,2]){
  const A=bridge[j],Z=bridge[j+1];
  glazing(A,Z,F[5],F[6]-.24,{pitch:1.61,frame:0x8c9ca2,k:'lowE'});
  wall(A,Z,F[5]+1.07,F[5]+1.142,.135,0xdfe0e0,'alloy',false,false);
  wall(A,Z,F[6]-.37,F[6],.17,0x96a3a9,'alloy',false,false)
 }
 for(let x=-422;x<-410;x+=2.704)box(x,F[6]-.337,-667.5,.073,.038,4.79,0xfff4e3,'lamps');
 k.spot('第三科研楼 · 六层连廊',-417.84,F[5],-668.89,-455,F[3]+1,-612.45);
 // A three-storey recess between the two glazed bays.
 for(let z of [-656.8,-645.9])wall([-409.34,z],[-403.45,z],F[5],F[8],.184,al,'chalk');
 glazing([-403.45,-656.8],[-403.45,-645.9],F[5],F[8],{k:'lowE',pitch:2.13});
 box(-406.64,F[5]-.02,-651.37,5.66,.161,10.89,0x588540,'matte',0,true);
 for(let z of [-654.62,-651.32,-648.35])k.plant(-406.93,F[5]+.05,z,2.32,1,1);
 for(let i=0;i<12;i++)k.plant(-407.86,F[5]+.05,-656.09+i*.841,.71,5,1.3);
 railing([-409.28,-656.75],[-409.28,-645.93],F[5]);
 // Photovoltaic racks and the lighter access strips visible from the hills.
 function field(x,z,n,d){
  for(let i=0;i<n;i++){
   let X=x+i*3.013;
   box(X,48.08,z,2.83,.112,d,0x254974,'smoke',0,false,true);
   for(let sign of [-1,1]){
    box(X+sign*1.428,48.149,z,.065,.074,d+.19,0xcccac4,'alloy');
    box(X+sign*.93,47.783,z,.101,.55,d-.26,0x6d747b,'alloy');
   }
   for(let j=0;j<=Math.round(d/2.39);j++)box(X,48.148,z-d/2+j*d/Math.round(d/2.39),2.83,.038,.049,0xb2bbbf,'alloy');
  }
 }
 for(let i=0;i<9;i++)field(-404.8,-605.1-i*15.59,8,13.76);
 field(-486.6,-686.24,23,10.63);field(-486.6,-673.2,19,10.63);
 for(let j=0;j<3;j++)field(-419.83-j*7.18,-730+j*11.89,4+j*2,9.41)
}
