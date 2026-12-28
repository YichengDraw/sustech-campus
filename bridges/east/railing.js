// The glazing and metalwork are shared by the two newest entrances.
import {D,T,PI,H,standard,col,signal as U,lightDot,addBox} from '../../src/base.js';
import {paintTexture,CN} from '../../src/geom.js';
import {bouquet,planting} from '../grove/planting.js';

function balustradeGlass(){
 let key='桥侧 · 夹胶玻璃';
 if(D.mats[key])return D.mats[key];
 let pane=standard(key,0xc1e2e2,.108,.29,{vertexColors:true,side:T.DoubleSide,transparent:true,
     opacity:.119,depthWrite:false,forceSinglePass:true,envMapIntensity:1.17});
 // Edge reflections grow at grazing angles; the water stays visible at eye height.
 pane.onBeforeCompile=sh=>{
  sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',`
   float facing = abs(dot(normalize(vViewPosition),normal));
   diffuseColor.a+=.31*pow(1.-facing,3.1);
   #include <opaque_fragment>`)
 };
 pane.customProgramCacheKey=()=> 'bridgePane2026';
 return pane
}
export function crystal(f,k,level,s0,s1,v,bow=false){
 const {p,a,L,body,rail,near,detail,steel,face,barrier}=f;
 let pane=face(balustradeGlass(),rail);
 const top=bow?1.108:1.164,bottom=.156,tone=bow?0xe8e9e6:0xd9d2bf;
 const post=bow?.039:.053,n=Math.round((s1-s0)/(bow?1.83:1.698)),step=(s1-s0)/n;
 let at=(s,h,d=0)=>p(s,v+d*k,level(s)+h);
 for(let j=0;j<=n;j++){
  const s=s0+step*j;
  for(let sign of [-1,1])near.box(steel,...at(s,top*.488,sign*.027),post,top*.975,.015,a,tone,false,false);
  rail.box(steel,...at(s,.535),.035,1.052,.029,a,0xa7acaa);
  near.box(steel,...at(s,.042),.115,.083,.128,a,0x898e90,false,false);
  near.box(steel,...at(s,.084),.126,.012,.139,a,tone,false,false);
  for(let side of [-1,1]){
   let dx=side*.044;
   if((s===s0&&side<0)||(j===n&&side>0))continue;
   for(let h of [bottom+.08,.877]){
    near.box(steel,...at(s+dx,h),.058,.046,.047,a,0xbbc2be,false,false);
    detail.rod(steel,at(s+dx,h,-.026),at(s+dx,h,-.034),.0094,0x777975,8,1,false)
   }
  }
  if(j===n)continue;
  let t=s+step;
  body.rod(steel,at(s-.006,top),at(t+.006,top),bow?.044:.05,tone,10,1,false);
  rail.rod(steel,at(s,.571),at(t,.571),bow?.018:.013,0xd4dbd8,7,1,false);
  near.beam(steel,at(s,bottom-.059),at(t,bottom-.059),.025,.032,tone,false);
  const u=s+.036,w=t-.036;
  pane.quad(at(u,bottom),at(w,bottom),at(w,top-.115),at(u,top-.115));
  for(let d of [u,w])detail.box(steel,...at(d,(bottom+top-.115)*.5),.008,top-bottom-.108,.017,a,0x9bb7ad,false,false);
  near.beam(steel,at(u,top-.115),at(w,top-.115),.009,.017,0x9eb5b0,false)
 }
 barrier(v,s0,s1,top+level(L*.5)+.036,-.019,.137);
}

// Low troughs of shrubs follow the rounded steel fascia on bridge four.
// On the older service bridges the flowering branches hang below the top rail.
export function vergeLeaves(f,k,v,s0,s1,bow=false){
 const {p,flat,a,L,rail,near,detail,face,r}=f;
 let mats=planting(),q={q:r,sprigs:face(mats.sprig,near)},bud=face(mats.bud,detail),leaf=face(mats.leaf,detail);
 let y=bow?.141:-.093;
 let n=Math.ceil((s1-s0)/2.14);
 for(let i=0;i<n;i++){
   let s=s0+(s1-s0)*i/n,t=s0+(s1-s0)*(i+1)/n;
   rail.beam(bow?f.steel:'darkMetal',p(s,v,y-.106),p(t,v,y-.106),.178,.342,bow?0x9a9f96:0x7c6c5a,false);
   near.beam('ink',p(s,v,y-.014),p(t,v,y-.014),.027,.308,0xb89d66,false);
   near.beam(f.steel,p(s,v+.172*k,y-.046),p(t,v+.172*k,y-.046),.055,.023,bow?0xb8b8a2:0x89928d,false);
   near.box(f.steel,...p(t,v,y-.123),.055,.204,.395,a,0x959693,false,false);
 }
 let count=Math.ceil((s1-s0)/.237);
 for(let j=0;j<count;j++){
  let s=s0+(j+.38+r()*.21)*(s1-s0)/count;
  let d=v+(r()-.5)*.154;
  let h=(bow?.291:.427)*(.57+.63*r()+.216*Math.sin(s*1.37)+.124*Math.sin(s*3.84));
  let scale=.222+r()*.154;
  bouquet(q,p(s,d,y-.066),scale,h+.077,7,.866+.241*r());
  if(j%3===0||bow&&r()<.51)continue;
  let open=!bow&&(r()<.42+.28*Math.sin(s*.96)),dangle=r()>.467;
  let base=p(s,d,y+.033);
  let turns=3+Math.floor(r()*3);
  let lean=r()-.5;
  for(let i=1;i<=turns;i++){
    let t=i/turns,drip=dangle?.29*Math.pow(t,2.15):0;
    let rad=t*1.6;
    let c=p(s+t*lean*.3,d+k*.291*t,y+.035+h*Math.sin(rad)-drip);
    let left=p(s+t*lean*.3+.008,d+k*.291*t,y+.035+h*Math.sin(rad)-drip);
    leaf.tri(base,c,left,0x526323);base=c;
    for(let h=0;h<2;h++){
     let b=t*3.2+j*2.45+PI*h,sc=.046+r()*.043;
     let pt=(ax,ay)=>[c[0]+sc*(ax*Math.cos(b)+ay*Math.sin(b)),c[1]+sc*(.75*ax-.36*ay),c[2]+sc*(ax*Math.sin(b)-ay*Math.cos(b))];
     leaf.quad(c,pt(.558,.369),pt(1,0),pt(.447,-.347),r()<.54?0x769334:0x839923)
    }
    if(open&&i>turns-2){
     for(let j=0;j<3;j++){
      let a=j*2.094+r()*.45,R=.042+.032*r();
      const P=(x,z,h)=>[c[0]+R*(x*Math.cos(a)-z*Math.sin(a)),c[1]+h*R,c[2]+R*(z*Math.cos(a)+x*Math.sin(a))];
      bud.quad(c,P(.49,.44,.52),P(.945,0,.82),P(.44,-.38,.51),[0xda4378,0xe95977,0xbd2758][j]);
      bud.tri(c,P(.118,.005,.75),P(.069,.095,.626),0xffebb5)
     }
    }
  }
 }
}

function numberplate(name,num){
 let key='桥名牌 · '+name;
 if(D.mats[key])return D.mats[key];
 const map=paintTexture(key,192,512,(ctx,w,h)=>{
   ctx.fillStyle='#e85422';ctx.fillRect(0,0,w,h);
   ctx.fillStyle='#f57121';ctx.fillRect(0,0,w,172);
   ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fffbee';
   ctx.font='bold 148px Arial';ctx.fillText(num,w/2,94);
   ctx.fillRect(26,170,w-52,3);
   ctx.font='bold 86px '+CN;
   for(let j=0;j<3;j++)ctx.fillText(name[j],w/2,234+99*j)
   ctx.fillStyle='#71351c';
   for(let x of [13,w-13])for(let y of [13,h-13]){ctx.beginPath();ctx.arc(x,y,3.5,0,2*PI);ctx.fill()}
 });
 return standard(key,0xffffff,.68,.08,{map})
}

// Reading direction and number are split across the two end posts in node 295.
function thirdPlate(isDigit){
 const key=isDigit?'三号桥 · 桥号':'三号桥 · 桥名';
 if(D.mats[key])return D.mats[key];
 const map=paintTexture(key,192,288,(c,w,h)=>{
  c.fillStyle='#f06624';c.fillRect(0,0,w,h);
  c.fillStyle='#6d2c17';c.textAlign='center';c.textBaseline='middle';
  if(isDigit){
   c.font='500 161px Arial';c.fillText('3',w*.5,121);
   c.fillRect(36,202,120,2.3);c.font='600 23px '+CN;c.fillText('三 号 桥',w*.5,234)
  }else{
   c.font='600 71px '+CN;
   for(let j=0;j<3;j++)c.fillText('三号桥'[j],w*.558,61+j*80);
   c.save();c.translate(26,144);c.rotate(-PI/2);c.font='500 14px Arial';c.fillText('S A N H A O   B R I D G E',0,0);c.restore()
  }
  for(let x of [11,w-11])for(let y of [11,h-11]){c.beginPath();c.arc(x,y,2.9,0,PI*2);c.fill()}
 });
 return standard(key,0xffffff,.63,.10,{map})
}

// Narrow steel pickets and full-width rectangular handrails. The damped joint
// every 2.3 m breaks the otherwise continuous brushed-aluminium cap.
export function comb(f,k,name,no,level,desc){
 const {p,a,L,width,rail,near,detail,body,steel,plaque,barrier}=f;
 let v=k*(width-.212),s0=.447,s1=L-(no===1?2.116:.447);
 let capH=no===1?1.127:1.089;
 let at=(s,h,t=0)=>p(s,v+k*t,level(s)+h);
 let n=Math.round((s1-s0)/2.48),step=(s1-s0)/n;
 for(let j=0;j<n;j++){
  let s=s0+step*j,t=s+step;
  body.beam(steel,at(s,capH),at(t,capH),.079,.132,0xe4e7e4);
  rail.beam(steel,at(s,capH-.045,-.011),at(t,capH-.045,-.011),.025,.093,0x969c99,false);
  rail.beam(steel,at(s,.054),at(t,.054),.048,.077,0xa8acab);
  near.beam(steel,at(s,capH+.029,-.067),at(t,capH+.029,-.067),.016,.011,0xf3f3ee,false);
  if(j>0)near.box('ink',...at(s,capH),.012,.08,.133,a,0xb8bbc4,false,false);
  let div=Math.round(step/.132);
  for(let i=0;i<div;i++){
   let d=s+i*step/div;
   rail.box(steel,...at(d,capH*.5),i===0?.058:.0205,capH-.066,i===0?.08:.046,a,0xc6c9c7,false,i===0);
   if(i===0){
    near.box(steel,...at(d,.025),.117,.05,.127,a,0x939997,false,false);
    for(let u of [-1,1])detail.disk(steel,...at(d+u*.047,.056,-.037),.009,.013,a,0x757879,6,false)
   }
  }
 }
 rail.box(steel,...at(s1,capH*.5),.058,capH-.018,.08,a);
 barrier(v,s0,s1,level(L*.5)+capH+.055,-.022);
 let dir=k>0?1:-1,s=dir===1?s0:s1;
 if(no===3){
  for(let side of [dir,-dir]){
   const u=side>0?s0:s1;
   const P=(delta,y,v)=>at(u-side*delta,y,v);
   rail.box(steel,...P(0,.568,0),.108,1.105,.092,a,0xbfc3bf);
   rail.box(steel,...P(.006,.792,.205),.053,.526,.347,a,0xabafab);
   near.label(thirdPlate(side!==dir),...P(.034,.792,.205),.343,.516,a-side*PI/2);
   for(let h of [.598,.965])near.box(steel,...P(-.031,h,.11),.054,.036,.238,a,0x8c8d87,false,false)
  }
 }else{
  rail.box(steel,...at(s,.566,-.093),.081,1.104,.342,a,0xb7bdba);
  near.label(numberplate(name,no),...at(s-dir*.042,.607,-.093),.327,.872,a-dir*PI/2);
 }
 plaque(s-dir*.254,v-.274*k,'看'+name+'桥牌',desc,level(s)+.834);
}
