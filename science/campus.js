import {scienceLetters} from './roofLetters.js';
import {eastCore} from './ess/frame.js';
import {roofTerraces} from './rooftop.js';
import {downBeam} from './fixtures.js';
import {PI} from './kit.js';

// Rectified corner stations based on the local survey in tools/measure.py.
export const Level=8.24, Bay=4.36, Roof=Level+3*Bay,Tower=Level+8*Bay;
export const Ground=.098,Deck=4.32;
const beige=0xe1d8c7,edge=0xeee6d5,steel=0x344143,dark=0x1d2b31;
const wings=[[0,0,113.6,31],[27.7,31,55.5,171],[89,31,113.6,143],[2,171,79.2,199.35]];
const bridge=[79.2,174.25,95,143.01];

export function architecture(k){
 const {axis,box,block,collision,face,mat,uv,pick,rnd,tint,zone,under,far}=k;
 const veil=new k.T.Group();veil.name='理学院 · 夹胶栏板与玻璃收口';k.group.add(veil);
 const panelColors=[0x546c74,0x49616d,0x567580,0x47606a,0x3e5963,0x4d686e];
 function glass(f,l,r,b,t,d,kind=1,seed=rnd(),color=pick(panelColors),windowUv=undefined){
   f.side('glass',l,r,b,t,d,color,windowUv,[f.c,f.s,seed,kind])
 }
 // Mullions are aligned in pairs at the low blocks. The tower uses a continuous single-panel rhythm.
 function ribbon(f,b,t,opts={}){
   const {dense=false,openings=true,fin=true,step=dense?1.40:2.79,returns=true,
     band=true,kind=1,base=-.48,depth=.53,recess=0,divs=dense?1:2,slat=.192}=opts;
   const n=Math.max(1,Math.round(f.L/step)),bs=f.L/n,wp=bs/divs,offset=base+recess;
   if(band){
     const lip=dense?.353:.233;
     f.box('blade',f.L*.5,b,offset+.155,f.L+.02,.214,depth+.33,dense?0xbeb090:beige);
     under(veil,()=>f.box('blade',f.L*.5,b,offset+.32+.5*(depth+lip),f.L+.02+2*lip,.231,lip+.006,dense?0xc0b492:opts.northWing?0xbab095:beige));
     under(veil,()=>f.box('steel',f.L*.5,b-.127,offset+.271+depth*.5+lip,f.L+2*lip,.025,.052,0x495151));
     f.box('steel',f.L*.5,b+.132,offset+.014,f.L,.074,.078,steel)
   }
   const yh=(t+b)*.5,office=kind>.4&&t-b>2.68,group=office?(divs===1?3:2):1;
   if(office){
     // The operable vent opens between two horizontal glazing bars.
     // The most visible bars continue behind the independent stone fins.
     const cuts=t-b>5?[.186,.359,.594,.773]:[.293,.633];
     for(let ratio of cuts)f.box('steel',f.L*.5,b+(t-b)*ratio,offset+.025,f.L+.007,.071,.082,0x243338)
   }
   // A continuous room behind a run of glass. Every pane still retains its own
   // frame, reflection normal and tint. Vary only the room interior as a unit.
   let roomSeed=0;
   for(let j=0;j<n;j++){
     const start=j*bs;
     const seed=rnd(),index=j%group,span=Math.min(group,n-j+index)*divs;
     if(!index)roomSeed=seed;
     for(let i=0;i<divs;i++){
       const x=start+i*wp,a=x+wp*.5;
       const tone=pick(panelColors),windowUv=office?uv(1/span,1,(index*divs+i)/span):undefined;
       glass(f,x,x+wp,b+.025,t-.036,offset,kind,roomSeed,tone,windowUv);
       if(i||!fin||(opts.northWing&&Math.abs(b-Level-Bay)<.05))f.box('steel',x,yh,offset+.021,.062,t-b-.084,.105,dark);
       const vent=openings&&rnd()<=.083&&wp<=2.3;
       if(b<8.27&&!(b>8.2&&f.at(x,0,0)[0]>88&&f.at(x,0,0)[2]>57.4&&f.at(x,0,0)[2]<142.2)){
         const mid0=b+(t-b)*.293,mid1=b+(t-b)*.633;
         const o={stile:.091,bar:.076,cover:depth+.31,lip:.139,efficiency:.577};
         if(office&&vent){
            k.pane?.(f,x,x+wp,b+.095,mid0,offset,o);
            k.pane?.(f,x,x+wp,mid1,t-.096,offset,o)
         }else{
           k.pane?.(f,x,x+wp,b+.095,t-.096,offset,{...o,bars:!office?[]:t-b>5?[.186,.359,.594,.773].map(v=>b+(t-b)*v):[mid0,mid1]})
         }
       }
       if(!vent)continue;
       // Top hung vents project off the curtain wall and leave a triangular reveal.
       const y=b+(t-b)*.294,h=Math.min(1.39,(t-b)*.338),p=.231+rnd()*.194;
       const x1=x+.045,x2=x+wp-.045,d=offset+.056;
       if(b<8.27&&!(b>8.2&&f.at(x,0,0)[0]>88&&f.at(x,0,0)[2]>57.4&&f.at(x,0,0)[2]<142.2)){
          const phi=Math.atan2(p,h),slant=Math.hypot(h,p);
          k.pane?.(f,x1,x2,y+h-slant,y+h,d,{angle:()=>phi,stile:.056,bar:.05,cover:.65,lip:.061,efficiency:.662})
       }
       const P=f.at(x1,y,d+p),Q=f.at(x2,y,d+p),R=f.at(x2,y+h,d),S=f.at(x1,y+h,d);
       face('glass',P,Q,R,S,0x74909a,undefined,[f.c,f.s,seed,.1]);
       for(const q of [x1,x2]){
         k.beam('steel',f.at(q,y,d+p),f.at(q,y+h,d),.029,dark);
         under(veil,()=>{
           k.beam('steel',f.at(q,y+.423*h,d+.553*p),f.at(q,y+.039,d+.011),.021,0x9da4a4);
           f.box('steel',q,y+h*.5,d-.017,.044,h,.079,0x485053)
         })
       }
       f.box('steel',a,y,d+p,wp-.06,.055,.058,dark);
       f.box('steel',a,y+h,d,wp-.05,.063,.06,dark);
       f.side('seal',x1,x2,y-.043,y+h,d-.02,0x152125)
     }
     if(fin&&!opts.skip?.(j,n)&&(!dense||j!==0||!returns)){
       const middle=opts.northWing&&Math.abs(b-Level-Bay)<.05&&start>f.L-31.42&&start<f.L-2.167;
       const family=dense?0xb8aa83:opts.northWing?0xb8ac8d:beige;
       const drift=tint(family,.886+rnd()*.111);
       // A single horizontal strip of glass crosses the north colonnade.
       // Keep the pale fins above/below and the existing dark glazing bars.
       f.box('blade',start,yh,offset+(middle?.028:depth*.44),middle?.062:slat,t-b+.02,middle?.106:depth+.065,middle?0x213236:drift)
     }
   }
   if(returns&&(!dense||!fin))f.box(fin?'blade':'steel',f.L,yh,offset+(fin?depth*.43:.024),fin?slat:.079,t-b,fin?depth:.107,fin?beige:steel)
 }
 function railTop(f,y,pitch,depth=.47){
   const n=Math.round(f.L/pitch),ht=1.57;
   for(let j=0;j<=n;j++){
     const x=f.L*j/n;
     f.box('blade',x,y+ht*.5,-depth*.49,.187,ht,depth,beige);
     if(j<n)f.box('steel',x+f.L/n*.5,y+ht*.49,-.41,.052,ht,.05,dark);
   }
   under(veil,()=>{
     const dx=f.L/n;
     for(let i=0;i<n;i++){
       let l=i*dx+.074,r=l+dx-.148;
       const seed=.01+.98*Math.abs(Math.cos(i*8.864+f.L*.236));
       f.side('glass',l,r,y+.08,y+.857,-.372,0x28414c,uv(1,1),[f.c,f.s,seed,.058]);
       f.side('window',l,r,y+.856,y+ht-.034,-.394,0x74b9c6);
     }
     f.box('steel',f.L*.5,y+.864,-.396,f.L,.062,.119,steel);
     f.box('steel',f.L*.5,y+1.397,-.393,f.L,.034,.083,dark);
   });
   f.box('blade',f.L*.5,y+ht,-depth*.435,f.L+.374,.179,depth+.334,beige);
   f.box('blade',f.L*.5,y,-.169,f.L+.341,.238,.904,edge);
   f.box('steel',f.L*.5,y+.36,-.43,f.L,.048,.065,steel)
 }
 function low(stations,opts={}){
   const f=axis(...stations),b=Level,first=opts.first??0,last=opts.last??3;
   for(let i=first;i<last;i++){
     const recess=opts.notch?.includes(i);
     const dense=opts.dense;
     ribbon(f,b+Bay*i,b+Bay*(i+1),recess?{fin:false,recess:-.76,band:false,openings:false}:{...opts,dense});
     if(recess){
       f.box('blade',f.L/2,b+Bay*i,-.74,f.L,.188,1.55,beige);
       f.box('soffit',f.L/2,b+Bay*(i+1)-.165,-.615,f.L-.2,.164,1.22,dark);
       for(let j=1;j<f.L/3;j++)f.box('strip',j*3,b+Bay*(i+1)-.25,-.678,.08,.022,.75,0xdcd8c8);
     }
   }
   if(opts.rail!==false)railTop(f,Roof,opts.step||2.79);
   return f
 }
 function skin(stations,b,t,opts={}){
   const f=axis(...stations),step=(opts.step||1.38),height=(opts.pitch||3.6),rows=Math.max(1,Math.round((t-b)/height));
   for(let i=0;i<rows;i++){
     const a=b+(t-b)*i/rows,top=b+(t-b)*(i+1)/rows;
     ribbon(f,a,top,{step,divs:1,fin:false,band:false,openings:false,base:opts.base??.01,kind:opts.kind??.14});
     if(i>0)f.box('steel',f.L*.5,a,(opts.base??.01)+.018,f.L,.071,.11,dark)
   }
   return f
 }
 function cover(x0,z0,x1,z1,top=Roof,base=Level){
   if(x0===89&&z0===31){
     eastCore(k,base,top);return
   }
   const w=x1-x0,d=z1-z0;
   block('soffit',x0,z0,x1,z1,base-.32,base-.025,0x494742);
   block('matt',x0+1.42,z0+1.42,x1-1.42,z1-1.42,base-.025,top-.116,0x263841);
   block('roof',x0+.26,z0+.26,x1-.26,z1-.26,top-.134,top+.112,0xb6b4ab);
   collision((x0+x1)/2,(base+top)/2-.107,(z0+z1)/2,w,top-base+.43,d)
 }
 function tier(stations,from=0,to=8,opts={}){
   const f=axis(...stations);
   for(let r=from;r<to;r++){
     const b=Level+r*Bay;
     ribbon(f,b,b+Bay,{dense:true,depth:.986,base:-.694,slat:.308,...opts});
   }
   f.box('blade',f.L*.5,Level+to*Bay,-.137,f.L+.7,.249,1.112,edge)
 }
 function tower(){
   // A dark glazed vertical link separates the two independent cantilevered upper volumes.
   const x0=89,x1=113.6,s0=91.45,s1=112.05,s2=118.55,s3=143;
   const neck=Roof+2.35;
   cover(x0,s2,x1,s3,Tower,Roof);
   cover(x0,s0,x1,s1,Tower,neck);
   block('matt',x0+1.94,s0+.91,x1-1.94,s3-1.3,Roof-.15,Tower-.07,0x263a44);
   block('roof',x0+1.25,s1,x1-1.25,s2,Tower-.13,Tower+.042,0xaaafa8);
   collision((x0+x1)/2,(Tower+Roof)/2,(s0+s3)/2,x1-x0-1.3,Tower-Roof,s3-s0-1.1);
   tier([x0,s3,x1,s3]);tier([x1,s3,x1,s2]);
   tier([x0,s2,x0,s3]);
   tier([x1,s2,x1,s0],0,3);
   tier([x0,s0,x0,s2],0,3);
   skin([x1-1.05,s2+.05,x1-1.05,s0+.05],Roof-.035,neck+.32,{base:.05,kind:.3});
   skin([x0+1.05,s0-.05,x0+1.05,s2+.05],Roof-.035,neck+.34,{base:.05,kind:.3});
   for(const [a,b] of [[x1-1.12,s2],[x0+1.12,s1]]){
     const sign=b===s2?-1:1;
     skin([a,b,a,b+sign*(s2-s1)],neck-.1,Tower-.1,{kind:.42});
   }
   for(const pr of [[x1,s1,x1,s0],[x0,s0,x0,s1],[x1,s0,x0,s0],[x0,s1,x1,s1],[x1,s2,x0,s2]]){
     const f=axis(...pr),y0=pr[1]===s2?Roof:neck;
     if(y0>Roof)ribbon(f,y0,Level+4*Bay,{dense:true,base:-.694,depth:.986,slat:.308,openings:false});
     else ribbon(f,Roof,Level+4*Bay,{dense:true,base:-.694,depth:.986,slat:.308});
     tier(pr,4,8)
   }
   for(const v of [s0+.32,s2+.26]){
     block('blade',x0+.51,v,x1-.51,v+.09,Tower-.05,Tower+.47,edge);
   }
 }
 function bridgeShell(){
   const f=axis(...bridge),w=f.L,th=5.82,y0=Level,y1=15.36;
   // The entrance passage is left open all the way from the school stone to the garden.
   f.box('soffit',w/2,(y0+y1)/2-.12,-th/2,w+.36,y1-y0+.27,th-.25,0x253237,true);
   for(const [x,z] of [[0,0],[w,0]]){
     const side=x===0?-1:1;
     f.box('blade',x+side*.04,(y0+y1)/2,-th/2,.2,y1-y0,th,beige)
   }
   const p=f.at(w,0,-th),q=f.at(0,0,-th),g=axis(p[0],p[2],q[0],q[2]);
   for(const wall of [f,g]){
     ribbon(wall,y0,y1,{step:2.71,base:-.077,depth:.48,slat:.198,openings:false});
     wall.box('steel',w*.5,(y0+y1)*.5,-.025,w,.108,.095,dark);
     wall.box('blade',w*.5,y1,.055,w+.23,.255,.82,edge)
   }
   f.box('roof',w*.5,y1,-th*.5,w+.04,.213,th,0xb9b7ae);
   f.box('matt',w*.5,y0-.289,-th*.5,w+.06,.154,th,0x514d46);
   for(let i of [2,5,8])downBeam(k,f.at(w*i/11,y0-.564,-th*.5),64.12,13.22,0xffe9cc,.711,.961);
   for(let i=1;i<11;i++)f.box('strip',w*i/11,y0-.372,-th*.5,.095,.019,th-.52,0xbfbfb8)
 }
 function foot(stations,opts={}){
   const f=axis(...stations),pitch=opts.pitch||3.81,step=f.L/Math.max(1,Math.round(f.L/pitch));
   const h=Level-.32,mid=h*.5;
   const depth=opts.depth||.34;
   if(opts.blind){
     f.box('pier',f.L*.5,mid,.026,f.L,h,.174,beige);
     return
   }
   for(let j=0;j<Math.round(f.L/step);j++){
     const x=j*step,w=opts.full?step-.07:step*(opts.width||.398);
     const seed=rnd();
     // Occupied ground-floor bays transmit a direct view through the mullions.
     // Run the original pier grid through the entry slot, using its rhythm
     // for the two glazed returns and keeping the rest of the facade aligned.
     if(opts.entry!=null&&j>=opts.entry){if(!opts.full)rnd();continue}
     if(opts.live){
       k.pane?.(f,x,x+w,.008,h,.043,{bays:w>1.85?2:1,bars:[2.62,5.26],bar:.097,stile:.076,cover:.89,lip:.103,efficiency:.585});
       f.side('window',x,x+w,.008,h,.043,0x87a7a7);
       f.solid(x+step*.5,mid,-.018,step,h,.162)
     }else glass(f,x,x+w,.008,h,.043,.32,seed,0x304953);
     f.box('steel',x+.01,mid,.067,.063,h,.119,dark);
     if(w>1.85)f.box('steel',x+w*.5,mid,.068,.083,h,.118,dark);
     for(let y of [2.62,5.26])f.box('steel',x+w*.5,y,.079,w,.09,.115,0x19262c);
     if(opts.full)f.box('steel',x+w,mid,.042,.084,h,.119,dark);
     else{
       const col=tint(beige,.9+.081*rnd());
       f.box('pier',x+(step+w)*.5,mid,depth*.5+.04,step-w-.014,h,depth,opts.arcade?0xbcb49f:col);
       if(opts.arcade){
         for(let g=1;g<8;g++)f.box('seal',x+(step+w)*.5,g*.996,depth+.044,step-w-.013,.009,.009,0x716b5e);
         f.box('steel',x+w*.5,.17,.086,w-.054,.153,.131,0x3a3933)
       }
       f.box('seal',x+w,mid,.094,.037,h,.142,0x423f37)
     }
   }
 }
 function solid(x,z,x1,z1,opts={}){
   const h=Level-.313;
   if(!opts.open)block('matt',x,z,x1,z1,-.28,h,0x232f32,true);
   if(opts.n!==false)foot([x1,z,x,z],opts.n);
   if(opts.e!==false)foot([x1,z1,x1,z],opts.e);
   if(opts.s!==false)foot([x,z1,x1,z1],opts.s);
   if(opts.w!==false)foot([x,z,x,z1],opts.w)
 }
 function columns(stations,spacing=4.14,wide=1.36,deep=1.13,offset=0,skip=null){
   const f=axis(...stations),n=Math.round(f.L/spacing),h=Level-.316;
   for(let i=0;i<=n;i++){
     const u=(f.L-2*offset)*i/n+offset;
     if(skip?.(u,i))continue;
     f.box('pier',u,h*.5,-.05,wide,h,deep,beige,true);
     // Protective metal return to the sides of each stone-faced pier.
     for(let d of [-1,1])f.box('steel',u+d*(wide*.5+.012),h*.5,-.083,.032,h,deep-.065,0x514f49);
     f.box('trim',u,.146,-.05,wide+.026,.124,deep+.026,0x77786f);
   }
 }
 function lightChannel(x0,z0,x1,z1,step,alongZ=true){
   const x=(x0+x1)*.5,z=(z0+z1)*.5,n=Math.ceil((alongZ?x1-x0:z1-z0)/step);
   for(let j=0;j<n;j++){
     const t=(j+.5)/n,p=alongZ?x0+(x1-x0)*t:x,q=alongZ?z:z0+(z1-z0)*t;
     const w=alongZ?.125:x1-x0,d=alongZ?z1-z0:.125;
     if(!alongZ&&x0>88&&((q>71.42&&q<80.71)||(q>119.67&&q<125.12))){
       for(let [a,b]of [[x0,97.205],[100.099,x1]]){
          box('steel',.5*(a+b),Level-.323,q,b-a,.021,d+.057,0x292d29);
          box('strip',.5*(a+b),Level-.342,q,b-a-.054,.033,d,0xe3e3cf)
       }
       continue
     }
     box('steel',p,Level-.323,q,w+.057,.021,d+.057,0x292d29);
     box('strip',p,Level-.342,q,w,.033,d,0xe3e3cf)
   }
 }
 function ground(){
   solid(2.82,3.17,10.28,28.94,{w:{blind:true},s:{blind:true},n:{full:true},e:{width:.56,arcade:true}});
   solid(26.77,3.17,55.16,29.72,{n:{full:true},e:{width:.51},w:{width:.79,arcade:true}});
   solid(89.44,3.17,112.72,30.7,{n:{full:true},e:{width:.43},s:false,w:{width:.47}});
   columns([112.23,.92,89.83,.92],4.34,1.29,1.2);
   columns([55.35,.92,26.74,.92],4.35,1.35,1.2);
   columns([10.06,.89,3.15,.89],3.46,1.15,1.24);
   lightChannel(.4,.89,113,30.3,3.45);
   solid(29.72,31.47,53.64,63.55,{w:{full:true},e:{width:.43}});
   solid(29.72,149.31,53.64,171.15,{w:{width:.58},e:{width:.45},s:false});
   columns([28.62,32.28,28.62,62.62],4.5,1.17,1.18);
   columns([54.5,62.36,54.5,32.4],4.55,1.02,1.03);
   columns([54.48,169.8,54.48,149.98],4.35,1.18,1.17);
   for(let x of [28.73,40.74,54.34]){
     for(let z of [64.4,79.58,122.76,148.0])if(z!==122.76||x!==40.74)box('pier',x,3.96,z,1.27,7.92,1.31,beige,0,true)
   }
   lightChannel(28.14,31.67,55.08,170.56,3.68,false);
   solid(90.43,30.7,112.72,56.52,{n:false,e:{width:.44},w:{width:.36},s:{blind:true}});
   solid(90.43,106.82,112.72,141.93,{open:true,n:false,e:{pitch:3.49,width:.41,live:true},w:{width:.4,live:true,entry:7},s:{width:.366,live:true}});
   columns([89.82,30.68,89.82,55.72],4.16,1.04,.98);
   columns([89.83,107.6,89.83,140.33],4.11,1.04,.98);
   lightChannel(89.6,31.54,112.91,142.7,3.7,false);
   solid(5.47,171.35,15.4,198.1,{w:{blind:true},s:{width:.27},e:{width:.34}});
   solid(30.34,171.19,51.31,198.1,{s:{width:.348},e:{width:.32},n:false});
   solid(61.22,172.48,77.02,198.1,{s:{width:.31},e:{width:.39}});
   for(let u of [16.48,29.74,52.67,59.97,77.81])for(let v of [172.22,197.72]){
     box('pier',u,3.96,v,1.11,7.92,1.14,beige,0,true)
   }
   // The southern opening is lower than the adjacent breezeway.
   block('matt',51.2,194.21,61.36,198.05,4.58,7.95,dark,true);
   skin([51.3,198.13,61.27,198.13],4.61,7.92);
   box('blade',56.24,4.61,198.13,10.12,.159,.27,beige);
   lightChannel(2.7,171.47,78.2,198.8,3.4);
   // The open passageways here receive light on the ground mesh supplied
   // by the campus. The enclosed spaces use the separate ceiling layout.
   const channel=(x0,z0,x1,z1,pitch,across,picks)=>{
     let n=Math.ceil((across?x1-x0:z1-z0)/pitch);
     for(let [j,places] of picks)for(let v of places){
       let f=(j+.5)/n,p=across?x0+(x1-x0)*f:v,q=across?v:z0+(z1-z0)*f;
       downBeam(k,[p,Level-.587,q],55.7,13.18,0xffe3be,.599,.899)
     }
   };
   channel(.4,.89,113,30.3,3.45,true,[[5,[5.92,15.53,25.36]],[18,[5.92,16.31,25.36]],[22,[5.92,16.31,25.36]]]);
   channel(28.14,31.67,55.08,170.56,3.68,false,[[10,[34.83,47.08]],[25,[34.83,47.08]],[28,[34.83,47.08]],[30,[34.83,47.08]]]);
   channel(2.7,171.47,78.2,198.8,3.4,true,[[5,[175.91,184.33,194.62]],[7,[175.91,184.33,194.62]],[16,[176.37,186.48]]]);
   // Diagonal portal abutments as observed from the campus sign.
   const f=axis(...bridge);
   for(let i of [.91,f.L-1.03])f.box('pier',i,3.96,-2.3,1.77,7.91,3.6,beige,true)
 }
 function direction(){
   for(let it of wings)cover(...it);
   low([113.6,0,79.4,0]);low([79.4,0,53.3,0],{notch:[1,2]});low([53.3,0,0,0],{step:2.56,northWing:true});
   low([0,0,0,31]);low([0,31,27.7,31]);
   low([55.5,31,89,31]);
   low([27.7,31,27.7,84.65]);low([27.7,84.65,27.7,103.43],{notch:[1,2],rail:false});
   low([27.7,103.43,27.7,171]);
   low([55.5,171,55.5,31]);
   low([89,31,89,91.45]);
   low([113.6,91.45,113.6,67],{step:2.18});low([113.6,67,113.6,0]);
   low([2,171,2,199.35]);low([27.7,171,2,171]);
   low([79.2,171,55.5,171]);low([2,199.35,53,199.35]);
   low([53,199.35,79.2,199.35],{notch:[1]});
   low([79.2,199.35,79.2,174.25],{notch:[1]});
   low([79.2,174.25,79.2,171],{step:1.65,divs:1});
   tower();bridgeShell()
 }
 function farBuilding(){
   for(const [x,z,xe,ze] of wings){
     block('matt',x,z,xe,ze,Level-.31,Roof,0x63777a);
     block('matt',x+.24,z+.24,xe-.24,ze-.24,Roof,Roof+.81,0xb5b7aa);
     for(let i=0;i<4;i++)block('matt',x-.04,z-.04,xe+.04,ze+.04,Level+i*Bay-.14,Level+i*Bay+.23,0xcdc6b7)
   }
   for(const [x,z,xe,ze] of [[2.3,2,10,29],[26.5,3,55,30],[30,31,53.6,63],[35.86,63.55,55.1,130.52],[30,149,53.6,171],[90.6,3.4,112.6,142],[5.5,172,15.4,198],[30.2,172,76,198]]){
     block('matt',x,z,xe,ze,-1,Level-.306,0x8c938e)
   }
   for(const [a,b] of [[91.45,112.05],[118.55,143]]){
     block('matt',89,a,113.6,b,Roof,Tower,0x8c9890);
     for(let i=0;i<6;i++)block('matt',88.94,a-.06,113.66,b+.06,Roof+i*Bay-.12,Roof+i*Bay+.25,0xddd9ca)
   }
   block('matt',90.2,112.04,112.4,118.6,Roof,Tower-.12,0x34484e);
   const f=axis(...bridge);f.box('matt',f.L/2,11.68,-2.9,f.L,7.26,5.8,0x5e747c);
   block('matt',55.12,84.28,90.49,101.45,-.08,7.95,0x52646b);
   block('matt',54.95,84.14,90.55,101.62,7.86,8.09,0xc2bbaa)
 }
 direction();ground();
 scienceLetters(k,axis,Roof);
 // The public south bridge has a glass top rail and a glazed return over
 // the open path. Keep the existing 4.6 m passage clear beneath it.
 zone('理学院 · 南桥栏板',87.31,159.12,352,()=>{
   const f=axis(...bridge),w=f.L,h=15.498;
   for(let s of [-.276,-5.576]){
     f.side('window',.32,w-.32,h+.028,h+1.121,s,0x7a9693);
     f.box('steel',w/2,h+1.132,s,w,.053,.058,0x344244);
     f.box('trim',w/2,h+.067,s,w,.086,.096,0x818982);
     for(let j=0;j<21;j++)f.box('trim',w*j/20,h+.606,s,.026,1.088,.038,0x707c79)
   }
   for(let i=0;i<11;i++){
     const u=1.137+(w-2.274)*i/11,v=1.137+(w-2.274)*(i+1)/11;
     const a=(u+v)/2;
     f.box('blade',u,6.341,-.609,.13,3.165,.219,beige);
     f.box('steel',a,6.341,-.642,.058,3.156,.141,0x405052);
     f.side('window',u+.053,v-.042,4.822,7.816,-.741,0x4e7777);
     f.side('window',u+.053,v-.042,4.822,7.816,-5.322,0x58756f);
     f.box('steel',a,7.62,-.642,v-u+.034,.071,.125,0x536061);
   }
   f.box('blade',w*.5,4.811,-.583,w-1.87,.194,.509,beige);
   f.box('matt',w*.5,4.849,-2.972,w-2.19,.162,4.72,0x9c9b8d,true)
 });
 // Restrained seams at the first beam and the ceiling return of the pillars.
 zone('理学院 · 北廊石材收边',20.18,3.4,187,()=>{
   for(const [a,b,n,r] of [[55.35,26.74,7,1.35],[10.06,3.15,2,1.15]]){
     for(let i=0;i<=n;i++){
       const x=a+(b-a)*i/n;
       for(let y=.886;y<7.87;y+=.906)box('seal',x,y,.914,r+.012,.006,1.226,0x7b7263);
     }
   }
   for(let y of [Level+.1,Level+Bay+.1,Level+2*Bay+.1,Roof+.139]){
     for(let x=.563;x<36.113;x+=1.41)box('seal',x,y,-.641,.009,.211,.021,0x716859)
   }
 });

 roofTerraces(k,Roof,Tower,wings);
 under(far,farBuilding);
 return {foot,skin,columns,glass,lightChannel}
}
