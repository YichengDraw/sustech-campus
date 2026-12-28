import {flight} from './escalator.js';
import * as T from 'three';
import {PI,clamp,shift,p3} from '../center/kit.js';
import {frame} from '../gym/frame.js';
import {baseY,stations,guide} from './line.js';
const ivory=0xe4e7e4,ink=0x212a31,alloy=0xb6bdc1,cyan=0x6bb7bd,pillar=0x8898a4;
const id=(i,s)=>'S'+i+'-'+s;
export function lift(f,x,z,y,top,a,name,opts={}){
 const {k}=f,[X,Z]=f.p(x,z),w=opts.w||2.36,d=opts.d||2.42;
 k.lifts.push({x:X,z:Z,yaw:f.a+a,width:w,depth:d,levels:[baseY+y,baseY+top],label:name,interior:0x9fbdba,
  floorNames:opts.platform?['站厅','站台']:['地面','站厅']});
 const ww=Math.abs(Math.cos(a))>.5?w:d,dd=ww===w?d:w;
 return f.rect(x-ww*.5,z-dd*.5,x+ww*.5,z+dd*.5);
}
function roof(q,s){
 const {k}=q,Y=s.platform,w=s.w,l=75.6,r=w+1.28;
 const crest=v=>Y+6.03-.96*Math.pow(v/r,2)-.27*Math.pow(v/r,8);
 k.zone=id(s.i,'shell');
 for(let i=-14;i<14;i++){
  const z=r*i/14,v=r*(i+1)/14;
  for(const h of [0,-.21]){
   k.face([q.pt(-l,crest(z)+h,z),q.pt(-l,crest(v)+h,v),q.pt(l,crest(v)+h,v),q.pt(l,crest(z)+h,z)],h?0x767c7f:ivory,'shaft');
  }
  for(let x of [-l,l])q.beam(x,crest(z)-.076,z,x,crest(v)-.076,v,.14,alloy,'shaft','tube');
 }
 for(let d of [-1,1]){
  const e=d*r;
  q.beam(-l,crest(e)-.095,e,l,crest(e)-.095,e,.189,alloy,'shaft','round');
  q.ctr(0,Y-.747,d*(w-.605),148.88,1.587,1.24,0x939997,'shaft');
  q.ctr(0,Y-1.461,d*(w-.211),148.939,.247,.736,0xb5b6b1,'solid');
  q.ctr(0,Y+.072,d*(w-.658),148.98,.131,1.306,ivory,'shaft');
  const face=d*(w+.175),start=-69.49,end=69.49;
  q.ctr(0,Y+1.077,d*(w-.209),146.83,.074,.079,0x939896,'steel');
  // Tanglang has curved ribs. Changlingpi uses triangular braces.
  for(let i=0;i<=14;i++){
   const x=start+(end-start)*i/14;
   if(s.i){
    if(i===14)break;
    const X=start+(end-start)*(i+1)/14;
    q.beam(x,Y-.631,d*w,(x+X)*.5,Y+4.641,d*(w+.911),.24,0x586971,'shaft','block');
    q.beam(X,Y-.631,d*w,(x+X)*.5,Y+4.641,d*(w+.911),.24,0x697880,'shaft','block');
   }else{
    let last;
    for(let j=0;j<=10;j++){
     const t=j/10,v=d*(w-.063+.97*t+.89*Math.sin(PI*t)),y=Y-1.009+t*5.632;
     if(last)q.beam(x,last[0],last[1],x,y,v,.182,0x72808b,'shaft','block');
     last=[y,v];
    }
   }
  }
  shiftSign(q,s,d);
  for(let x of [-69.49,-59.5629,-49.6357,-39.7086,-29.7814,-19.8543,-9.9271,0,9.9271,19.8543,29.7814,39.7086,49.6357,59.5629,69.49]){
   q.beam(x,Y+4.526,d*(w+.877),x,Y+5.343,d*(w+.426),.156,0x7e8c91,'shaft','block');
  }
  for(let y of [Y+.461,Y+1.48,Y+3.361])q.beam(-73.7,y,face,73.7,y,face,.053,alloy,'shaft');
  k.zone=id(s.i,'skin');
  for(let i=0;i<7;i++){
   const b=Y-1.207+i*.176;
   q.ctr(0,b,d*(w+.059),146.317,.089,.248,0xa8aca9,'shaft');
  }
  for(let i=-56;i<=56;i++)q.ctr(i*1.288,Y+.562,d*(w-.218),.033,1.035,.046,0x626869,'shaft');
  k.zone=id(s.i,'shell');
 }
 k.zone=id(s.i,'canopy');
 for(let i=-15;i<=15;i++){
  const x=i*4.849;
  for(let j=-3;j<3;j++){
   const z=w*j/3,v=w*(j+1)/3;
   q.beam(x,crest(z)-.41,z,x,crest(v)-.41,v,.15,0x838888,'shaft','block');
  }
  q.ctr(x,Y+4.196,0,.107,.198,2*w-.48,0x949c9d,'shaft');
  for(let u=-3;u<=3;u++)q.ctr(x,.5*(Y+4.196+crest(u*w*.286)),u*w*.286,.071,crest(u*w*.286)-Y-4.196,.071,0x8f9596,'shaft');
 }
 for(let i=-2;i<=2;i++){
  const z=w*.338*i;
  q.ctr(0,Y+4.293,z,146.62,.22,.238,0x798588,'shaft');
  q.ctr(0,Y+4.17,z,146.62,.046,.302,0x9faaa9,'shaft');
  q.ctr(0,Y+4.652,z+.253,146.62,.051,.054,0x92928d,'shaft');
 }
 for(let v of s.cx){
  for(let d of [-1,1])for(let i=-17;i<=17;i++){
   const x=i*4.029,z=v+d*2.258;
   q.ctr(x,Y+4.029,z,2.657,.101,.146,0x818889,'shaft');
   q.ctr(x,Y+3.969,z,2.54,.044,.114,0xf3f6f9,'bright');
   if(i%3===0)k.light(q.p(x,z),Y+3.772,23.7,10.87,0xe4efff);
  }
  for(let i=-6;i<=6;i++){
   if(Math.abs(i)<=2||Math.abs(i)===4||Math.abs(i)===5)continue;
   const x=i*10.443;
   q.ctr(x,Y+1.361,v,.519,2.722,.897,0xd1d4d1,'shaft',0,true,true);
   for(let d of [-1,1]){
    q.beam(x,Y+2.56,v,x+d*1.096,Y+4.962,v+.052,.145,pillar,'shaft','block');
    q.beam(x,Y+2.56,v,x,Y+4.41,v+d*1.17,.118,pillar,'shaft','block');
   }
   for(let d of [-1,1]){
    const u=x+d*.262;
    q.sign(u,v+.411*d,u,v-.411*d,Y+2.052,.225,s.name,'#20292d');
    q.sign(u,v+.376*d,u,v-.376*d,Y+1.822,.129,s.en,'#20292d');
   }
  }
  for(let i=-17;i<=17;i++){
   q.ctr(i*4.03,Y+4.041,v,.113,.157,6.62,0xa1a9a7,'shaft');
   if(i%3===0){
    q.beam(i*4.03,Y+4.234,v,i*4.03,Y+3.61,v,.017,0xa3aaa6,'shaft');
    k.cyl(q.p(i*4.03,v),Y+3.514,.139,.117,0xe9e1ca,'line',false,false,'tube');
   }
  }
 }
}
function shiftSign(f,s,d){
 const k=f.k,w=(s.w+1.166)*d,y=s.platform-1.048;
 const letters=s.i?'长岭陂站':'塘朗站',en=s.i?'CHANGLINGPI':'TANGLANG';
 function word(a,b,h,t,color){
  const u=k.atlas.label(t,color,'',53);
  k.face([f.pt(a*d,y-h*.46,w),f.pt(b*d,y-h*.46,w),f.pt(b*d,y+h*.54,w),f.pt(a*d,y+h*.54,w)],0xffffff,'glowText',u);
 }
 for(let j=0;j<letters.length;j++)word(-7.4+j*2.05,-5.62+j*2.05,1.977,letters[j],'#f54941');
 word(s.i?1.1:-.1,8.161,1.256,en,'#ff5955');
 for(let dx of [-6.5,-5,-3.5,-1.5,0,2,4,6,8])f.beam(dx*d,y,d*s.w,dx*d,y,w-.162*d,.057,0x4d5655,'shaft');
 k.light(f.p(0,w+d*.55),y,5.51,7.2,0xf74638);
}
function hallFacade(f,s,portals){
 const k=f.k,b=s.hall,t=s.platform-2.027,h=t-b;
 k.zone=id(s.i,'shell');
 for(let d of [-1,1]){
  const gaps=portals.filter(p=>d===p[1]).map(([x,z,w])=>[x-w/2,x+w/2]).sort((a,b)=>a[0]-b[0]);
  const spans=[];let left=-72;
  for(const [a,c] of gaps){spans.push([left,a]);left=c;}
  spans.push([left,72]);
  const v=d*(s.w-.19);
  for(const [x,X] of spans){
   if(X<=x+.15)continue;
   const n=Math.round((X-x)/2.34);
   f.wall(x,v,X,v,b,t,.052,0x407c8d,'azure',false,true);
   f.wall(x,v,X,v,b,b+.621,.168,0x327689,'shaft',false,false);
   f.wall(x,v,X,v,t-.558,t,.176,0x1f4957,'shaft',false,false);
   for(let y of [b+.631,b+2.233,t-.534])f.ctr((x+X)/2,y,v,X-x,.059,.142,0x5d787d,'shaft');
   for(let i=0;i<=n;i++)f.ctr(x+i*(X-x)/n,(b+t)*.5,v,.053,h,.119,0x364e55,'shaft');
  }
  for(let a of [-1,1]){
   f.wall(a*72.03,v,a*72.03,0,b,t,.139,0x5a7483,'shaft',false,true);
  }
 }
 for(let d of [-1,1])f.ctr(0,t-.29,d*(s.w-.094),145.17,.734,.248,0x999e99,'shaft');
}
function stairBank(f,s,z,side){
 const k=f.k,b=s.hall,t=s.platform,x=side*28.5,X=side*14.22,width=3.437;
 const yRise=t-b;
 k.zone=id(s.i,'hall');
 for(const i of [-1,1]){
  flight(f,x,z+i*width*.25,X,z+i*width*.25,width*.5,b,t,i,
   {label:s.name+'站 · '+(side<0?'西':'东')+(z===0?'':z<0?'北':'南')+(i>0?'上行':'下行'),pitch:.366,speed:.664});
 }
 for(const u of [-width/2,.019,width/2]){
  const v=z+u;
  if(Math.abs(u)>.2){
   f.rail(X,v,x,v,t,1.152,{glass:true,color:alloy});
   k.panel(f.p(x,v),f.p(X,v),b+.028,t+.028,t,t,0x7eb6bc,'shaft');
   k.barrier(f.p(x,v),f.p(X,v),b,yRise,.077);
  }
  k.panel(f.p(x,v),f.p(X,v),b+.034,t+.037,b+.956,t+.958,0x9cbaaf,'smoke');
  f.beam(x,b+.972,v,X,t+.972,v,.056,ink,'shaft','tube');
  f.beam(x,b+.125,v,X,t+.125,v,.055,alloy,'shaft','tube');
  f.beam(x,b+.23,v,x,b+.974,v,.061,ink,'shaft','tube');
  if(Math.abs(u)<.21){
   f.rail(x,v,X,v,b,.996,{dy:yRise,glass:true,color:0x41494e});
  }
 }
 f.rail(x,z-width*.5,x,z+width*.5,t,1.15,{glass:true,color:alloy});
 f.ctr(x+side*.269,b+.012,z,1.19,.022,width,0x757978,'steel');
 for(let i of [-1,1]){
  const xStart=x+side*3.53,v=z+i*.822;
  f.ctr(x+side*.026,b+.541,z+i*1.667,.238,.944,.193,greyBlue,'steel');
  f.ctr(x+side*.168,b+.726,z+i*1.667,.045,.127,.143,i>0?0x11896e:0xb04332,'line');
  guide(k,f,s.name+'站 '+z+' '+side+' '+i+' 站厅至站台',[[xStart,v,b],[x,v],[X,v],[X-side*2.795,v,t]]);
  guide(k,f,s.name+'站 '+z+' '+side+' '+i+' 站台至站厅',[[X-side*2.795,v,t],[X,v],[x,v],[xStart,v,b]]);
 }
 return f.rect(Math.min(x,X),z-width*.5,Math.max(x,X),z+width*.5);
}
const greyBlue=0x75878e;
function turnstiles(f,s,side){
 const {k}=f,x=side*34.24,b=s.hall,w=s.w-1.124,n=s.i?6:4,step=1.566;
 k.zone=id(s.i,'hall');
 for(let i=-n;i<=n;i++){
  const z=i*step;
  f.ctr(x,b+.474,z,1.558,.948,.321,0x9da7a6,'steel',0,false,true);
  f.ctr(x,b+.949,z,1.592,.088,.322,0x293437,'shaft');
  for(let a of [-1,1]){
   f.ctr(x+a*.561,b+1.009,z,.223,.034,.179,0x397987,'shaft');
   f.ctr(x+a*.792,b+.673,z,.06,.167,.184,a===1?0x188c65:0x8f4e40,'line');
   f.ctr(x+a*.794,b+.937,z,.04,.067,.321,0xba4e38,'shaft');
  }
  if(i<n){
   for(let a of [-1,1]){
    const v=z+(a>0?step-.27:.27);
    f.ctr(x,b+.593,v,.031,.506,.241,0x5ab5b2,'smoke');
   }
  }
  k.shadow(f.p(x,z),b,2.52,.902,f.a);
 }
 for(let d of [-1,1]){
  f.rail(x,d*step*n,x,d*(s.w-.216),b,1.135,{glass:true,color:alloy});
  const z=d*(n*step*.53);
  for(let dir of [-1,1]){
   const u=x+.098*dir;
   f.ctr(x,b+2.874,z,.171,.512,4.22,ink,'shaft');
   const entry=dir===side;
   f.sign(u,z+dir*2.019,u,z-dir*2.019,b+2.874,.433,entry?'↑  进站    To Trains':'↑  出口    Exit',entry?'#f6f5f6':'#f9ed83','#202834');
  }
  for(let i of [-1,1])f.posts(x,z+i*1.82,b+3.12,b+4.35,.026,pillar,false);
 }
}
function machines(f,s,dir){
 const {k}=f,b=s.hall,x=dir*(s.i?62.9:58.15),Y=s.platform-2.37;
 k.zone=id(s.i,'hall');
 f.wall(x,1.185,x,s.w-.89,b,Y,.221,0xbfcdd1,'shaft');
 f.wall(x,-1.185,x,.82-s.w,b,Y,.221,0xbfcdd1,'shaft');
 const ax=x-dir*.51;
 for(let d of [-1,1]){
  for(let j=0;j<3;j++){
   const z=d*(2.843+1.035*j),q=ax-dir*.451;
   f.ctr(ax,b+1.189,z,.893,2.38,.996,0x6c7779,'shaft',0,false,true);
   f.ctr(q,b+1.452,z,.041,.518,.721,0x233a47,'shaft');
   f.ctr(q-dir*.039,b+1.47,z,.035,.398,.606,0x88b9c4,'line');
   for(let n=0;n<4;n++)f.ctr(q-dir*.066,b+1.351+n*.071,z,.024,.052,.514,n===2?0x4f9584:0xebd49e,'read');
   f.ctr(q-dir*.026,b+.703,z,.107,.159,.612,0x172c35,'shaft');
   f.ctr(q,b+2.107,z,.055,.278,.939,0x224450,'shaft');
   f.sign(q-dir*.044,z-dir*.411,q-dir*.044,z+dir*.411,b+2.104,.143,'单程票','#f2f3f4');
   let issued=false;
   k.action(f.p(q-dir*.169,z),b+1.398,'领取单程票',()=>{issued=!issued;return issued?'已取票 · 5 号线，请由前方闸机进站':'已回收车票';},1.914);
  }
 }
 for(let d of [-1,1]){
  const z=d*(s.w-.819);
  const start=x-dir*2.25,end=x-dir*7.21;
  f.ctr((start+end)*.5,b+1.36,z,5.27,2.46,.249,0xb4c9cb,'shaft');
  f.sign(start,z-.131*d,end,z-.131*d,b+1.36,.83,s.i?'长  岭  陂':'塘    朗','#193435');
 }
}
function hallDetail(q,s){
 const {k}=q,b=s.hall,h=s.platform-b-2.163;
 k.zone=id(s.i,'hall');
 const color=s.i?0x9bd3d4:0xa7bbc4;
 const rows=s.i?[-13.04,0,13.04]:[-5.621,5.621];
 for(let z of rows){
  for(let i=-5;i<=5;i++){
   const x=i*10.349;
   if(s.i&&Math.abs(z)<.4&&Math.abs(i)===3)continue;
   q.ctr(x,b+h*.5,z,.71,h,.765,color,'shaft',0,true,true);
   q.ctr(x,b+.125,z,.749,.25,.813,0x5e6e70,'shaft');
   k.shadow(q.p(x,z),b,1.833,1.874,q.a);
   for(let y of [.872,1.811,2.774,3.699])q.ctr(x,b+y,z,.721,.012,.776,0x667174,'shaft');
  }
 }
 // Dark perforated ceiling and two continuous banks of diffused fittings.
 const t=b+h-.343;
 for(let z of s.i?[-13.16,-9.02,-2.4,2.4,9.02,13.16]:[-6.97,-3.67,3.67,6.97]){
  q.ctr(0,t,z,140.76,.189,.644,0x657379,'shaft');
  q.ctr(0,t-.119,z,140.61,.055,.383,0xe4eef3,'bright');
  for(let j=-17;j<=17;j++)q.ctr(j*4,t-.145,z,.049,.062,.487,0x778588,'shaft');
  for(let x=-65;x<=65;x+=13)k.light(q.p(x,z),t-.366,19.6,12.27,0xdfffff);
 }
 for(let i=-18;i<=18;i++){
  const x=i*3.894;
  if(Math.abs(x)>12&&Math.abs(x)<30)continue;
  q.ctr(x,t+.072,0,.156,.241,s.w*1.974,0x363f45,'shaft');
 }
 for(let d of [-1,1]){
  turnstiles(q,s,d);machines(q,s,d);
  const z=s.i?d*3.33:d*2.83;
  guide(k,q,s.name+'站过闸 '+d,[[d*44.018,d*2.352,b],[d*25.5,d*2.352,b]]);
 }
}
function buildStation(k,s){
 const f=frame(k,s.origin,s.angle),y=s.hall,t=s.platform,w=s.w;
 k.zone=id(s.i,'shell');
 const holes=[];
 const gates=s.i?[[-45.46,1,5.1],[-47.316,-1,5.42],[58.35,-1,5.161]]:[[-37.86,1,5.74],[48.31,1,5.44],[-37.86,-1,5.54],[47.17,-1,5.6]];
 if(s.i){
  holes.push(lift(f,55.71,-14.31,s.base,y,PI*.5,'长岭陂站 C 口电梯'));
 }
 f.deck(-73.77,-w,74.68,w,y,0xd1d4d0,'concourse',.589,holes,{side:'shaft',under:0x9b9b93,uv:.209});
 const platforms=[];
 for(const z of s.cx){
  const gaps=[lift(f,0,z,y,t,-PI*.5,s.name+'站 · '+(z>=0?'东':'西')+'站台电梯',{platform:true,w:2.379,d:2.536})];
  for(let d of [-1,1])gaps.push(stairBank(f,s,z,d));
  const w0=s.platformHalf;
  k.zone=id(s.i,'shell');
  f.deck(-71.01,z-w0,71.01,z+w0,t,0xc0bcb2,'stationDeck',2.037,gaps,{side:'shaft',under:0x313536,uv:.231});
  platforms.push([z-w0,z+w0]);
 }
 let i=-w;
 // The dark soffit below the track slab is also the ticket hall ceiling.
 for(const [a,b] of [...platforms,[w,w]]){
  if(a>i+.009)f.deck(-73.94,i,74.19,a,t-1.398,0x65665f,'stationDeck',.639,[],{side:'shaft',under:0x313536});
  i=b;
 }
 for(let x of [-69.6,-53.7,-37.12,-21.47,-5.64,10.91,26.72,42.77,58.52,72.13]){
  for(let d of [-1,1]){
   const v=d*(w-2.057),h=k.H(...f.p(x,v))-baseY;
   f.ctr(x,(h+y-.897)*.5,v,1.068,Math.max(.245,y-h+.89),1.048,0xc8c8bf,'stone',0,true,true);
   f.ctr(x,y-.832,v,1.744,.513,2.316,0xb9bcb6,'shaft');
  }
  f.ctr(x,y-.764,0,1.34,.38,2*w-.314,0xc5c6bf,'shaft');
 }
 roof(f,s);hallFacade(f,s,gates);hallDetail(f,s);
 f.spawn(s.name+'站 · 站厅',-41.625,2.36,y,-21,1.578,y+1.623);
 f.spawn(s.name+'站 · 高架站外',23.5,w+6.975,k.H(...f.p(23.5,w+6.975))-baseY,-11,2,y+1.672);
 k.zone=id(s.i,'street');
}
export function terminals(k){
 for(let s of stations)buildStation(k,s);
}
