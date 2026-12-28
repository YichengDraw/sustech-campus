import {PI,TAU,rand} from '../science/kit.js';
import layout from './layout.json';
import routes from './route.json';
import {notice} from './wayfinding.js';

const radial=([x,z],phi,d)=>[x+Math.cos(phi)*d,z+Math.sin(phi)*d];
function tangent(k,o,phi,r,dir=1){
 const [x,z]=radial(o,phi,r);
 return k.axis(x,z,x+dir*Math.sin(phi),z-dir*Math.cos(phi))
}
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const slat=[0xffd1ab,0xffd9b5,0xffccb5,0xfad3b3,0xf8c9ae,0xffded1];
function bench(k,f,y,a,label){
 const metal=0xd4d7d4,bolts=0xb0b9b7;
 for(let [w,d,t] of [[1.084,.409,.0024],[.236,.136,.0035]]){
   k.face('contact',f.at(-w,y+t,d),f.at(w,y+t,d),f.at(w,y+t,-d),f.at(-w,y+t,-d))
 }
 // Three slats on the back and five on the seat. Tubular arms have a short curved front return.
 for(let i=0;i<5;i++)f.box('boards',0,y+.432,-.203+i*.095,1.83,.032,.083,k.tint(k.pick(slat),1.11));
 for(let j=0;j<3;j++)f.box('boards',0,y+.623+j*.104,.222+j*.019,1.822,.085,.027,k.tint(k.pick(slat),1.06));
 const arc=(pts,thick)=>{
   for(let i=1;i<pts.length;i++)k.beam('steel',pts[i-1],pts[i],thick,metal,1,10)
 };
 for(let sign of [-1,1]){
    let x=sign*.928;
    const q=(z,h)=>f.at(x,y+h,z);
    arc([q(-.244,.405),q(.194,.405),q(.223,.413),q(.233,.441),q(.306,.909)],.0217);
    let p=[q(-.238,.409)];
    for(let j=1;j<=10;j++){
      let t=j*.1;
      p.push(q(-.238+.351*t+.152*t*t,.409+.419*t-.198*t*t))
    }
    arc(p,.0237);
    k.beam('steel',f.at(sign*.059,y+.041,.007),f.at(sign*.059,y+.316,.007),.021,bolts,1,10);
    f.box('steel',sign*.059,y+.037,.007,.089,.074,.115,0x6b7676);
    for(let u of [-.633,.633])f.box('steel',u,y+.396,0,.044,.038,.424,0x8a9394);
 }
 const pts=[];
 for(let i=-12;i<=12;i++)pts.push(f.at(i*.076,y+.297+.119*(i/12)**2,.012));
 arc(pts,.0251);
 f.solid(0,y+.322,.002,1.874,.252,.489);
 f.solid(0,y+.681,.246,1.887,.465,.092);
 for(let u of [-.605,0,.605]){
    const seat=f.at(u,y+.449,-.016);k.seat(...seat,a,label+'长凳');
    k.out.parkSeats.push({pos:f.at(u,y+.058,-1.08),focus:seat})
 }
 for(let s of [-1,1]){
    for(let j=0;j<5;j++){
      const d=-.203+j*.095;
      k.beam('steel',f.at(s*.855,y+.447,d),f.at(s*.855,y+.451,d),.0069,bolts)
    }
    for(let j=0;j<3;j++){
      const h=y+.623+j*.104,d=.222+j*.019;
      k.beam('steel',f.at(s*.855,h,d-.014),f.at(s*.855,h,d-.0185),.007,bolts)
    }
 }
}
function deck(k,o,y,r,i){
 const phi=(i*.75+.42)*1.716,axis=k.axis(...o,...radial(o,phi,1));
 const depth=2*r/Math.ceil(2*r/.154);
 const end=z=>Math.sqrt(Math.max(.001,r*r-z*z));
 const rng=rand(186+i);
 // Separate slats clipped to a round perimeter, with cut ends, board joints and continuous UV grain.
 for(let d=-r,j=0;d<r-.002;d+=depth,j++){
   const start=d+.002,endD=d+depth-.002,L=end(start),R=end(endD),small=Math.min(L,R),q=[];
   for(let u=-(j%3)*1.29-3.61;u<small-.247;u+=3.78)if(u>-small+.247)q.push(u);
   const extent=[null,...q,null];
   for(let n=0;n+1<extent.length;n++){
      const a=extent[n],b=extent[n+1],ul=a===null?-R:a+.002,ur=b===null?R:b-.002,
         ll=a===null?-L:a+.002,lr=b===null?L:b-.002;
      const p=axis.at(ul,y,endD),e=axis.at(ur,y,endD),t=axis.at(lr,y,start),s=axis.at(ll,y,start);
      const v=.097*j+rng()*.813,f=.907*rng();
      const color=k.tint(k.pick(slat),.94+rng()*.24);
      k.face('boards',p,e,t,s,color,[ul*.55+f,v,ur*.55+f,v,lr*.55+f,v+.162,ll*.55+f,v+.162]);
      const down=P=>[P[0],y-.049,P[2]];
      k.face('boards',down(p),down(e),e,p,k.tint(color,.44),k.uv((ur-ul)/2,.048));
   }
 }
 const count=56;
 for(let j=0;j<count;j++){
   let f=k.axis(...radial(o,TAU*j/count,r-.045),...radial(o,TAU*(j+1)/count,r-.045));
   f.box('boards',f.L*.5,y-.096,0,f.L+.014,.176,.093,0xe2c4ad);
   f.box('steel',f.L*.5,y-.007,-.024,f.L+.008,.018,.014,0x686961)
 }
 k.beam('rail',[o[0],y-.18,o[1]],[o[0],y-.029,o[1]],r-.042,0x392a23,1,48);
 k.out.colliders.push({center:[o[0],y-.11,o[1]],cylinder:[.22,r-.012]});
}
function edge(k,o,y,r,cfg,solid){
 const marks=cfg.access.map(q=>q<0?q+TAU:q).sort((a,b)=>a-b);
 const radius=r-.163,space=Math.asin(1.247/radius),t=0x393538;
 const spans=[];
 for(let j=0;j<marks.length;j++){
   const a=marks[j]+space,b=(j+1<marks.length?marks[j+1]:marks[0]+TAU)-space;
   if(b-a<.11)continue;
   const n=Math.ceil((b-a)*radius/1.51),step=(b-a)/n;
   for(let d=0;d<n;d++)spans.push([a+d*step,a+(d+1)*step,d===n-1]);
 }
 for(let [a,b,last] of spans){
   const u=radial(o,a,radius),v=radial(o,b,radius),f=k.axis(...u,...v),m=f.L*.5;
   for(let x of last?[0,f.L]:[0]){
     f.box('rail',x,y+.483,0,.047,.963,.047,t);
     f.box('steel',x,y+.023,0,.105,.044,.112,0x646060)
   }
   // The paired slopes at the top of the railing are visible in the school's 2020 park photograph.
   k.beam('rail',f.at(0,y+.933),f.at(m,y+1.145),.024,t);
   k.beam('rail',f.at(m,y+1.145),f.at(f.L,y+.933),.024,t);
   f.box('rail',m,y+.113,0,f.L,.038,.042,t);
   if(solid){
     for(let j=0;j<4;j++)f.box('boards',m,y+.184+j*.122,0,f.L-.048,.113,.035,0xfcc5a8)
   }else f.box('rail',m,y+.488,0,f.L,.035,.035,t);
   f.solid(m,y+.521,0,f.L+.019,1.042,.077)
 }
}
export function platforms(k){
 k.out.parkSeats=[];k.out.parkSurfaces=[];
 for(let [i,q] of layout.decks.entries()){
   const {x,z,title,key,r}=q,o=[x,z],y=q.ground+.117,cfg=routes.decks[key];
   k.out.parkSurfaces.push({x,z,y,r});
   k.nearby(x,z,()=>{
     deck(k,o,y,r,i);
     edge(k,o,y,r,cfg,['high','ridge','grove','east'].includes(key));
     parkLights(k,o,y,r,cfg);
     for(let a of cfg.seats)bench(k,tangent(k,o,a,r-.943),y,a-PI*.5,title);
     if(cfg.notice!==null){
       const f=tangent(k,o,cfg.notice,r-.571,-1);notice(k,f,i,y);
       const [a,h,b]=f.at(0,y+1.759,.311);
       k.out.lights.push({x:a,y:h,z:b,intensity:3.61,radius:3.9,c:0xffddac})
     }
   });
   let focus=cfg.seats[0],view=focus+PI-.408;
   const [px,pz]=radial(o,view,Math.min(r*.57,2.673)),[tx,tz]=radial(o,focus,r-1.2);
   const mountain=['north','high','ridge'].includes(key)?'白雀山':'麻坑窝';
   k.spawn(key==='west'?'步道公园西入口':title,[px,y+1.651,pz],[tx,y+1.16,tz],
      '沿洗石米小径散步，翻看林间导览图，坐在木凳上看荔枝林。','景观',
      {aliases:[title,'步道公园'+title,...(key==='high'||key==='grove'?[mountain+'荔枝林']:[])]})
 }
}

function lamp(k,o,y,r,a){
 const [x,z]=radial(o,a,r-.193),color=0x5c6067;
 const post=(h,H,R,t,c=color,id='rail')=>k.beam(id,[x,y+h,z],[x,y+H,z],R,c,t,12);
 post(0,.129,.106,.91);post(.11,.974,.08,.806);post(.953,2.416,.057,.805);
 post(2.392,2.48,.064,1.323);
 post(2.471,2.743,.077,1.736,0xe7dfc6,'diffuser');
 post(2.736,2.808,.156,1.0);post(2.806,2.857,.154,.496);
 for(let j=0;j<4;j++){
    const b=PI*.5*j;
    k.beam('rail',[x+.076*Math.cos(b),y+2.469,z+.076*Math.sin(b)],[x+.136*Math.cos(b),y+2.751,z+.136*Math.sin(b)],.008,0x3c403f)
 }
 k.out.lights.push({x,y:y+2.553,z,intensity:18.73,radius:8.451,c:0xffe5bf});
}
function parkLights(k,o,y,r,cfg){
 const used=[],max=r>6?3:2;
 for(let j=0;j<max;j++){
   let best=0,t;
   for(let n=0;n<96;n++){
     const a=n*TAU/96;
     let dist=d=>Math.abs(wrap(a-d))*(r-.197);
     const score=Math.min(...cfg.access.map(d=>dist(d)-1.286),...cfg.seats.map(d=>dist(d)-1.043),dist(cfg.notice)-.772,...used.map(d=>dist(d)-r*1.64));
     if(score>best){t=a;best=score}
   }
   if(t!==undefined){used.push(t);lamp(k,o,y,r,t)}
 }
}
