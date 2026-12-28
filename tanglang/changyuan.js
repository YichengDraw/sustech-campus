// Exterior podium, public concourse and elevated walks. The solids follow the
// planning drawings. The interior displays and seating are representative.
import {frame} from '../gym/frame.js';
import {distance,PI,at,p3,mix,yaw,shift,positive,edgeLoop,contains,seedRand} from '../center/kit.js';
import {steps,rail} from '../center/parts.js';
import {faceFrame,expand,terrace} from './highrise.js';
import {market,bench} from './arcade.js';
import {stations} from './line.js';
import plan from './yujing.json';
import {planting} from './lily.js';
import {illustrations,panel} from './wayfinding.js';
import links from './yj-links.json';

const dark=0x273747,metal=0x677377,slate=0x455668,pewter=0x8c9a9c;
const stone=0xc8c0b2,sand=0xd0c5af,ochre=0x998467,bronze=0x87745a;
const cw=r=>positive(r)?r.slice().reverse():r;
const center=r=>r.reduce((v,q)=>v.map((m,i)=>m+q[i]/r.length),[0,0]);
const whole=r=>[...r.map(p=>p.l),...r.slice().reverse().map(p=>p.r)];
const canopyMat={edge:0x516471,under:0xb7b6b1,side:'shaft',cast:true,collision:false};
const borderColor=0x4b5c67,palm=0x6c885a;
const A=39.79-22.2,R=58.98-22.2,N=40.36-22.2;
function plinth(city,name,base,level,n,c){
 const {k}=city,l=cw(plan[name]),retail=name==='office';
 const cuts=links.gates.filter(q=>q.name===name);
 const g=city.near('长源 · '+name,center(l),307);
 city.include('plot-'+name,level,l,center(l));
 edgeLoop(l,(a,b,i)=>{
  const C=cuts.find(q=>q.edge===i),L=distance(a,b);
  if(L<.045)return;
  const width=retail?5.764:5.135,nu=Math.max(1,Math.round(L/width));
  const known={repeat:nu,seed:43+i*7.852};
  if(retail){
   city.edge(a,b,base,A,2,23,c,known);
   city.edge(a,b,A+4.872,level,2,23,c,known);
   for(const [j,y] of [A-4.8,A,A+4.88,A+11.379].entries()){
    city.strip(a,b,y-.483,y+.153,.535,j===1?pewter:slate,.474);
    city.strip(a,b,y-.428,y-.352,.154,0xf1ce9b,.589,-.598,g);
    city.strip(a,b,y-.704,y-.557,.399,dark,.34,0,g);
   }
   const run=(u,v)=>{
    const len=distance(u,v);if(len<=.046)return;
    city.edge(u,v,A,A+4.873,1,23,0x435162,{pitch:width*.791});
    for(let z=1;z<Math.round(len/width);z++)city.pier(u,v,z/Math.round(len/width),A-.047,A+4.936,.462,.455,slate);
   };
   if(C){run(a,C.start);run(C.end,b);}
   else run(a,b);
  }else{
   city.edge(a,b,base,level,n,23,c,known);
   // Glazed street units below a continuous stone cap.
   if(n===2)city.strip(a,b,(base+level)*.5-.196,(base+level)*.5+.176,.558,metal);
   city.strip(a,b,level-.584,level+.115,.46,0x637077);
   city.strip(a,b,level-.257,level-.167,.21,0xf0c87d,.491,-.393,g);
  }
  for(let j=0;j<nu;j++){
   const u=j/nu;
   city.pier(a,b,u,base,retail?A:level,.731,.517,dark);
   if(retail){
    city.pier(a,b,u,A+4.873,level,.779,.511,dark);
    if(j%5===1||j%5===2){
     for(let z=1;z<7;z++)city.pier(a,b,(j+z/7)/nu,A+4.921,level-.534,.187,.476,bronze,0,g);
    }
   }else{
    city.pier(a,b,u,level-1.622,level-.775,.563,.787,ochre);
    city.pier(a,b,u,level-1.502,level-.872,.426,.818,0xffdc91,0,g);
    const u1=Math.min(1,(j+.027)/nu),u0=Math.max(0,(j-.027)/nu);
    city.strip(at(a,b,u0),at(a,b,u1),level-1.473,level-.952,.179,0xffdf9d,.841,-.85,g);
   }
  }
  if(!retail){
   const fence=(u,v)=>{
    const len=distance(u,v);
    if(len<.081)return;
    k.barrier(u,v,level,1.294,.16);
    city.strip(u,v,level+1.164,level+1.242,.19,borderColor,.094);
    city.strip(u,v,level+.121,level+.175,.23,borderColor,.099);
    const count=Math.max(1,Math.round(len/2.143));
    for(let i=0;i<count;i++)city.pier(u,v,i/count,level,level+1.179,.078,.122,borderColor,-.038,g);
    k.panel(u,v,level+.145,level+.145,level+1.178,level+1.178,0x8db9c1,'glass');
   };
   if(C){fence(a,C.start);fence(C.end,b);}else fence(a,b);
  }
 });
 if(retail){
  city.cap(l,level,0xa59c8f);
  city.band(l,level-.481,level+.821,.42,0x858684,.349);
  city.band(l,level+.747,level+.886,.442,dark,.383);
 }else k.slab(l,level,.447,0x93aa7a,'lawn',[],{edge:0x85987c,uv:.132});
}
function connectors(city,route,h0,h1,covered){
 const {k}=city;
 for(let i=0;i<route.length-1;i++){
  const a=route[i],b=route[i+1],h=mix(h0,h1,a.t),H=mix(h0,h1,b.t);
  const l=[a.l,b.l,b.r,a.r],top=(x,z)=>l.some((p,i)=>(i===0||i===3)&&p[0]===x&&p[1]===z)?h:H;
  k.slab(l,top,.459,0xc6c3bb,'stationDeck',[],{edge:0x898f91,under:0xa49d91,uv:.224,side:'shaft'});
  if(covered)k.slab(l,(x,z)=>top(x,z)+3.435,.162,0xc0c5c8,'shaft',[],canopyMat);
  for(const n of ['l','r']){
   const u=a[n],v=b[n],count=Math.ceil(distance(u,v)/4.716);
   rail(k,u,v,h,{height:1.167,glass:true,color:metal,dense:false,dy:H-h});
   k.panel(u,v,h-.293,H-.293,h+.061,H+.061,0x736c5f,'alum');
   if(covered){
    k.panel(u,v,h+3.055,H+3.055,h+3.438,H+3.438,0x414c55,'alum');
    for(let j=0;j<=count;j++){
     k.box(at(u,v,j/count),mix(h,H,j/count)+1.642,.118,3.29,.176,0x767e7c,'alum',yaw(u,v));
    }
   }
  }
  const f=faceFrame(k,a.p,b.p);
  if(covered){
   const n=Math.ceil(f.l/4.5);
   for(let j=0;j<n;j++){
    const t=(j+.5)/n;
    f.ctr((t-.5)*f.l,mix(h,H,t)+3.242,0,1.662,.056,.148,0xffecdc,'bright');
   }
  }
  if(i>0){
   const p=a.p,y=k.H(...p)-k.ground;
   k.cyl(p,(h-.434+y)*.5,.619,h-y-.398,0xb8b6ac,'stone',true,true);
   f.ctr(-f.l*.5,h-.633,0,.984,.523,5.023,0xb8b6b1,'stone',0,true);
  }
 }
}
function gateway(k,g,t,enter){
 const f=faceFrame(k,g.start,g.end),w=f.l;
 for(let s of [-1,1]){
  f.ctr(s*(w/2+.078),t+2.398,.216,.379,4.803,.632,metal,'alum',0,true,true);
  f.ctr(s*(w/2+.078),t+2.145,.569,.214,4.014,.059,stone,'stone');
  f.ctr(s*(w/2+.372),t+1.689,.125,.284,1.329,.24,dark,'alum');
 }
 f.ctr(0,t+4.029,.167,w+.227,1.629,.863,dark,'alum',0,true);
 f.ctr(0,t+3.327,.321,w+.632,.156,1.362,pewter,'alum');
 const title=enter?'御 景 峯　｜　长 源':'长源一街　 ·　 商 业 连 廊';
 f.sign(-2.089,.612,2.089,.612,t+4.068,.531,title,'#ffeed3','#273747');
 f.sign(1.83,-.278,-1.83,-.278,t+3.814,.465,enter?'地铁　5 号线　长岭陂站　↑':'长源一街　 ↑　 长源二街','#fbfbeb','#284d54');
 k.light(f.p(0,-1.47),t+3.04,25,8.64,0xffdfa9);
}
function exhibit(city,f,h,i){
 const {k}=city,n=Math.max(1,Math.round(f.l/3.19)),p=i%2?0x927c65:0xac8969;
 const a=-f.l*.5,b=f.l*.5;
 f.wall(a,-.177,b,-.177,h,h+4.25,.35,p,'wood',true,true);
 f.wall(a,.031,b,.031,h,h+.137,.069,metal,'alum',false,false);
 f.wall(a,.044,b,.044,h+3.49,h+3.58,.095,stone,'bright',false,false);

 for(let j=0;j<n;j++){
  const x=(j+.5)*f.l/n+a,w=f.l/n-.095;
  f.ctr(x,h+1.675,.04,w,2.663,.062,0x4b4641,'alum');
  f.ctr(x,h+1.675,.073,w-.081,2.578,.027,0xbeae92,'stone');
  if(w>1.183){
   const side=Math.min(w-.124,2.49);
   if(!(j%3===2&&n>=4))panel(city,f,x,h+1.678,side,side,(i+j)%8);
   else for(let v=-7;v<=7;v++)f.ctr(x+v*.113,h+1.675,.108,.055,1.05+Math.sin(i+v*.263)*.571,.083,0x786451,'wood');
  }
 }
 if(f.l>5.89)bench(f,-.444,1.105,h,0,3,'在连廊休息');
}
function arcade(city){
 const k=city.k,pts=links.corridor,l=whole(pts);
 city.zone('长源商业廊',center(l),229);
 const b=A,t=b+4.352;
 k.slab(l,b,.295,0xc9c1af,'concourse',[],{side:'shaft',edge:metal,uv:.185});
 k.slab(l,t+.281,.306,0xafb4b3,'stone',[],{side:'solid',edge:metal,under:0xbcb7ab,collision:false});
 const g=city.near('长源一街 · 展廊',center(l),196);
 const global=frame(k,[0,0],0);
 for(let i=0;i<pts.length-1;i++){
  const a=pts[i],e=pts[i+1];
  for(let p=0;p<2;p++){
   const u=p?a.l:e.r,v=p?e.l:a.r,f=faceFrame(k,u,v),index=i*2+p;
   if(f.l<.136)continue;
   if([0,1,4,9,13,16,17].includes(index))exhibit(city,f,b,index);
   else{
    market(global,...u,...v,b,t-.427,{seed:(index+3)%16,depth:1.131,back:index%3?0x524c45:0x59412f,cast:false});
    f.ctr(0,t-.226,0,f.l,.521,.651,index%2?0xac865c:0x797372,'wood');
    f.ctr(0,b+.087,.078,f.l,.167,.117,slate,'alum');
   }
   city.strip(u,v,b+.015,b+.032,.209,0xa89784,.483,0,g);
   const count=Math.max(1,Math.floor(f.l/.533));
   for(let j=0;j<count;j++){
    const x=f.l*((j+.5)/count-.5);
    f.ctr(x,t-.137,.74,.13,.216,1.566,0x916a49,'wood');
   }
   f.ctr(0,t-.149,1.632,f.l,.247,.107,dark,'alum');
   f.ctr(0,t-.184,1.715,f.l-.048,.062,.097,0xfce3ab,'bright');
   f.ctr((.397)*f.l,t-.344,1.848,.489,.077,.439,pewter,'alum');
   f.ctr((.397)*f.l,t-.394,1.848,.343,.044,.317,0xf9efcb,'bright');
   k.cyl(u,(b+t)*.5,.267,t-b,0x84786b,'stone',true,true);
   k.cyl(u,b+.081,.291,.162,0x504744,'alum');
  }
  const f=faceFrame(k,a.p,e.p);
  const n=Math.max(1,Math.round(f.l/5.732));
  for(let j=0;j<n;j++){
   const x=((j+.5)/n-.5)*f.l;
   for(let az of [-1,1]){
    f.ctr(x,t-.048,az*1.491,2.33,.056,.161,0xffefd2,'bright');
    f.ctr(x,t-.044,az*1.739,1.973,.081,.016,dark,'alum');
   }
   k.light(f.p(x,0),t-.771,21.4,9.352,0xffe6bc);
  }
 }
 gateway(k,links.gates[0],b,true);gateway(k,links.gates[1],b,false);
}
function roofGarden(city){
 const g=city.near('长源 · 天顶檐口',[1198,-154],354);
 for(const [i,key]of ['roof1','roof2'].entries()){
  const l=cw(plan[key]),b=R+.041,h=R+(i?1.548:1.979);
  city.include('clearstory-'+i,h,l,center(l));
  city.wall(l,b,h,1,20,0x6e908c,{pitch:2.13,cap:0x667f82,collision:false});
  city.band(l,h-.146,h+.091,.232,slate,.186);
  const u=center(l);
  edgeLoop(l,(p,v)=>{
   const n=Math.ceil(distance(p,v)/1.758);
   for(let j=0;j<n;j++)city.strip(at(p,v,j/n),u,h+.021,h+.096,.106,pewter,.074,0,g);
  });
 }
}
export function changes(city){
 const k=city.k;
 city.zone('长源平台', [1272.52,-74.18],965);
 plinth(city,'office',6.469,R,5,0x435262);
 plinth(city,'north',6.52,N,1,0x43525c);
 plinth(city,'south',7.64,N,2,0x58636e);
 roofGarden(city);
 city.zone('长源连桥', [1218.782,-113.663],682);
 connectors(city,links.entry,A,A,true);
 connectors(city,links.skywalk,A,N,true);
 connectors(city,links.southwalk,N,N,false);
 illustrations(city);
 arcade(city);
 planting(city);
 const f=frame(k,stations[1].origin,stations[1].angle);
 const all=[f.p(-46.03,94.662),...links.entry.map(o=>o.p),...links.corridor.slice(1).map(o=>o.p),...links.skywalk.slice(1).map(o=>o.p),...links.north.slice(1),...links.southwalk.slice(1).map(o=>o.p),...links.south.slice(1)];
 k.visits.push(['长岭陂 A1 经商业连廊至长源二街',[...all[0],A],all.slice(1),N]);
 k.visits.push(['长源二街经天桥回站',[...all.at(-1),N],all.slice(0,-1).reverse(),A]);
}
