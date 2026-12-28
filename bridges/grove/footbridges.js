import {D,H,PI,standard,lerp,spawn} from '../../src/base.js';
import {paintTexture,CN} from '../../src/geom.js';
import {section,bollard,lamp,marker,stormDrain} from './kit.js';
import {planting,creepers,shoreFlowers,bouquet} from './planting.js';

// Chainage runs west to east for all four spans. The sign is on the
// approaching pedestrian's right at either end, fixed to the flower trough.
export const footNames={
 '533170968':{name:'博观桥',near:-1,reverse:true,apron:[5.9,4.3],offset:[-.21,.07],desc:'桥名取意于“博观而约取，厚积而薄发”。',where:'沿河的红砖小径通向行政楼和琳恩图书馆。'},
 '978032245':{name:'博学桥',near:-1,apron:[8.3,13.6],offset:[-.09,.04],desc:'桥名取自《中庸》中的“博学之，审问之，慎思之，明辨之，笃行之”。',where:'过桥后沿棕榈树下的步道走向琳恩图书馆。'},
 '978932078':{name:'博雅桥',near:-1,apron:[3.62,2.54],offset:[-.13,.0],desc:'校方以“博雅林夫子，隐居城市中”解释桥名。',where:'花槽沿着栏杆伸到对岸，桥两侧是湖面和小径。'},
 '1162856338':{name:'博闻桥',near:1,apron:[10.7,3.44],offset:[-.13,.006],desc:'桥名取意于“博闻强识”，形容见闻广博，记忆力强。',where:'从创知南路过桥，沿对岸小径可以走到大榕树。'}
};
function plaque(name){
 const tex=paintTexture('grovePlate'+name,224,448,(ctx,w,h)=>{
   ctx.fillStyle='#ea611f';ctx.fillRect(0,0,w,h);
   ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.fillStyle='#372624';ctx.font='600 93px '+CN;
   for(let j=0;j<3;j++)ctx.fillText(name[j],w*.604,71+110*j);
   const small={'博观桥':'BOGUAN BRIDGE','博学桥':'BOXUE BRIDGE','博雅桥':'BOYA BRIDGE','博闻桥':'BOWEN BRIDGE'}[name];
   ctx.save();ctx.translate(w*.153,h*.486);ctx.rotate(-PI/2);
   ctx.fillStyle='#592917';ctx.font='600 20px Arial';ctx.fillText(small,0,0);ctx.restore();
   ctx.fillStyle='#f08e54';ctx.fillRect(13,370,w-29,2);
   ctx.font='600 15px Arial';ctx.fillStyle='#66321e';ctx.fillText('SUSTech',w/2,402)
 });
 return standard('grovePlaque'+name,0xffffff,.55,.09,{map:tex})
}
function nameplates(k,cfg,half){
 const {L,b,p,angle,trim}=k,m=plaque(cfg.name);
 for(let dir of [-1,1]){
  const u=dir<0?0:L,v=-dir*(half+.043),a=angle(u);
  let pos=p(u+dir*.054,v,.837);
  b.box('tint',...pos,.046,.548,.283,a,0xc34a1b);
  const mark=p(u+dir*.079,v,.837);
  b.label(m,...mark,.276,.543,a+dir*PI*.5);
  for(let s of [-1,1]){
   trim.box('tint',...p(u-dir*.027,v,.862+s*.109),.134,.028,.184,a,0x70584d,false,false);
   for(let t of [-1,1])trim.rod('steel',p(u+dir*.079,v+t*.122,.838+s*.249),p(u+dir*.085,v+t*.122,.838+s*.249),.0066,0xffffff,6,1,false);
  }
  D.sensors.push({pos:mark,reach:2.87,label:'读桥牌 · '+cfg.name,action:()=>cfg.desc})
 }
}
function railings(k,half,florid){
 const {L,b,trim,p,angle,railSolid}=k;
 const a=angle(0),n=Math.max(3,Math.round(L/1.534)),pitch=L/n;
 for(let sign of [-1,1]){
  const v=sign*half,run=(m,u,U,h,w,d,color,s=0,draw=b,shadow=true)=>draw.beam(m,p(u,v+s*sign,h),p(U,v+s*sign,h),w,d,color,shadow);
  const pale=0xa7afaf;
  for(let j=0;j<=n;j++){
    let u=j*pitch;
    b.box('tint',...p(u,v,.561),.067,1.08,.085,a,pale);
    trim.box('tint',...p(u,v,.047),.132,.044,.148,a,0x777a77,false,false);
    trim.box('tint',...p(u,v,1.087),.078,.028,.089,a,0xe1e0d9,false,false);
    for(let t of [-1,1])trim.disk('tint',...p(u+.045*t,v-.048*sign,.072),.011,.014,a,0x646462,6,false);
    if(j===n)break;
    let U=(j+1)*pitch,reps=Math.round(pitch/.133);
    run('tint',u,U,.123,.046,.047,0x989d9e);
    run('tint',u,U,.914,.042,.058,0xb5b9b4);
    run('tint',u,U,1.079,.042,.083,0xc5c7c5);
    for(let q=1;q<reps;q++){
     let t=lerp(u,U,q/reps);
     b.box('tint',...p(t,v,.512),.026,.789,.041,a,0x929a9b,false,false)
    }
    // Three horizontal red-stained laths sit outside each bay. A dark reveal
    // below the rim and a planting bed remain visible at hand height.
    run('tint',u+.009,U-.009,.989,.187,.159,0x632e24,.131);
    run('white',u+.009,U-.009,1.087,.022,.167,0x94523d,.131,b,false);
    run('white',u+.016,U-.016,1.101,.011,.126,0x392a20,.131,b,false);
    for(let row of [0,1,2])run('white',u+.008,U-.008,.906+row*.064,.055,.021,row===1?0x9e4b31:0x8c422e,.219,trim,false);
    for(let t of [.14,.86]){
     let q=lerp(u,U,t);
     trim.box('tint',...p(q,v+sign*.134,.879),.032,.035,.251,a,0x646764,false,false);
     trim.box('tint',...p(q,v+sign*.225,.961),.031,.166,.016,a,0x5f615c,false,false)
    }
    railSolid(p(u,v,0),p(U,v,0),1.097,.117);
    // Small supports and recesses sit below the diamond-sawn edge, following
    // the local grade instead of extrapolating a flat span above a sloping path.
    run('white',u,U,.012,.066,.182,0xc1bdae,.014);
    run('white',u,U,-.052,.089,.337,0xa19d90,.014);
    run('white',u,U,-.215,.283,.249,0x877f72,.008);
    run('white',u,U,-.121,.038,.038,0x5d5c55,.139,trim,false);
   }
   creepers(k,.168,L-.166,v+sign*.119,sign,florid)
 }
}
// The four paved approaches have twin waist-low vehicle stops. Their spacing
// leaves a bicycle-width gap in the middle and room to walk past on either side.
function ends(k,cfg,half) {
 const {p,L,surface}=k;
 for(let j=0;j<2;j++){
  let side=j===0?-1:1,dist=cfg.apron[j],edge=j===0?0:L,shift=cfg.offset[j];
  let u=edge+dist*side;
  // The path axes fan out slightly beyond each bridge. Align the first few
  // metres of paving to the adjoining path while keeping the deck level.
  let F=(t,v,h=.046)=>p(t,v+shift*Math.abs(t-edge),h);
  const w=Math.min(half+.076,j===0&&cfg.name==='博观桥'?1.96:1.821);
  let start=Math.min(u,edge),end=Math.max(u,edge);
  surface(F,start,end,-w+.132,w-.132,'brick',0xc8c1b7,.56,.65);
  for(let s of [-1,1]){
    let l=s>0?w-.132:-w;
    surface(F,start,end,l,l+.131,'plain',0xb7b6a7,.52,.25)
  }
  if((cfg.near===side)&&dist>1.2){
    let d=cfg.name==='博闻桥'?1.08:Math.min(dist*.66,2.13);
    for(let s of [-1,1]){
      let [x,y,z]=F(edge+side*d,s*.79);
      bollard(k,x,z)
    }
  }
 }
}
function sortingBin(k,u,v){
 const {b,trim,p,angle}=k,[x,y,z]=p(u,v),a=angle(u)-PI*.5;
 b.box('tint',x,y+.516,z,.905,1.038,.423,a,0xb8bcb2,true);
 for(let dir of [-1,1]){
   let m=v+dir*.214;
   b.box('tint',...p(u-.216,m,.441),.413,.872,.039,a,dir<0?0x339daf:0xceb548);
   b.box('ink',...p(u-.216,m,.765),.235,.174,.047,a,0x666666,false,false);
   trim.box('white',...p(u-.221,m,.57),.15,.035,.051,a,0xe2e5d8,false,false);
 }
 b.box('white',x,y+1.047,z,.938,.074,.484,a,0xd7d5c7);
 b.contact(x,y+.025,z,1.33,.932,a)
}

export function footbridge(b,r) {
 const cfg=footNames[r.k];
 if(!cfg)return false;
 const source=cfg.reverse?{...r,pts:[...r.pts].reverse()}:r;
 const k=section(b,source),{p,L,at,surface,angle}=k;
 const half=r.w*.5+.08;
 const main=(u,v)=>p(u,v,.039);
 // The light stone strip stops short of the rail ends, where the brick
 // approaches take over. Dark contact strips frame the sawn edges.
 const lead=cfg.name==='博闻桥'?.716:.284;
 surface(main,lead,L-lead,-half,half,'tile',0xbfbeb8,.51,.85);
 for(let u of [0,L-lead])surface(main,u,u+lead,-half,half,'brick',0xc6c5be,.36,.82);
 for(let u of [lead,L-lead])b.beam('tint',p(u,-half,.044),p(u,half,.044),.013,.022,0x6d685e,false);
 for(let s of [-1,1]){
   let v=s<0?-half-.209:half;
   surface(main,0,L,v,v+.212,'plain',0xbbbaad,.42,.25);
 }
 railings(k,half,cfg.name!=='博观桥');nameplates(k,cfg,half);ends(k,cfg,half);
 // Structural underside and its long shadow, separated from the bright cap.
 let m=Math.ceil(L/2.38);
 for(let i=0;i<m;i++){
   let t=L*i/m,T=L*(i+1)/m;
   b.beam('white',p(t,0,-.189),p(T,0,-.189),.326,2*half-.124,0x6a6a62,false)
 }
 for(let u of [0,L])b.box('white',...p(u,0,-.561),.298,1.051,2*half+.284,angle(u),0x8b8c80);
 const east=cfg.near===1,spot=east?L+2.72:-Math.min(4.17,cfg.apron[0]-.72),to=east?1.1:L-.29;
 let eye=p(spot,east?-.173:cfg.name==='博观桥'?-.538:.186,1.665);
 spawn(cfg.name,...eye,...p(to,.023,1.028),'风景',{desc:cfg.where});
 if(cfg.name!=='博观桥'){
   let pos=p(L*.531,half+.098,1.264);
   D.sensors.push({pos,reach:2.45,label:'看花 · 红萼龙吐珠',action:()=> '红萼龙吐珠的花萼呈紫红色，花冠鲜红。长长的花冠从花萼里伸出来。'})
 }
 if(cfg.name==='博闻桥'){
  lamp(k,...at(L-.208,half+1.455));
  stormDrain(k,L+1.777,-half-1.811);
  for(let [u,v] of [[-4.02,2.924],[-2.59,-3.17],[-9.28,3.496],[-7.9,-4.35]]){
    const [x,z]=at(u,v);
    if(D.surface(x,z,1)!=='void')(D.extraTrees??=[]).push([x,z,1,7.2+k.q(),.762])
  }
  shoreFlowers(k,...at(L+.59,-half-1.48),1.36,2.07,0xdb466d,13);
 }else if(cfg.name==='博观桥'){
  lamp(k,...at(-1.704,half+.893));
  // The circular dark covers with yellow collars beside the west ramp.
  for(let v of [-half-1.15,-half-2.625]){
    const [x,y,z]=p(-3.946,v);
    b.disk('white',x,y+.008,z,.343,.022,0,0xdeb445,20,false);
    b.disk('tint',x,y+.023,z,.279,.017,0,0x363835,20,false);
    for(let i=-2;i<=2;i++)k.trim.box('tint',...p(-3.946+i*.071,v,.038),.022,.008,.376,angle(0),0x535551,false,false)
  }
  const [x,y,z]=p(-1.565,-half-1.733);
  b.disk('white',x,y+1.586,z,.055,3.172,0,0xe9e8d8,9);
  b.box('white',x,y+1.936,z,.23,.384,.187,angle(0),0xd8d9cf);
  D.colliders.push({center:[x,y+1.58,z],cylinder:[3.16,.066]});
  shoreFlowers(k,...at(-.83,-half-.92),1.44,.72,0xd02c4e,11);
  shoreFlowers(k,...at(-1.934,half+2.232),1.12,.71,0xd63051,7)
 }else if(cfg.name==='博雅桥'){
  marker(k,...at(-1.14,half+1.181));
  stormDrain(k,-2.856,half+1.784);
  for(let [u,v] of [[L+1.82,3.65],[L+2.32,-3.77]]){
    (D.extraTrees??=[]).push([...at(u,v),1,5.5+k.q(),.721])
  }
  shoreFlowers(k,...at(-.188,half+3.56),1.18,.797,0xc94054,8);
  for(let i=0;i<7;i++)bouquet(k,p(-.31,half+.64+.34*i,.073),.478,.587,19,1.13)
 }else{
  sortingBin(k,-2.99,half+.901);
  // Date palms, documented from both directions in June 2021 and April 2022.
  for(let s of [-1,1])for(let u of [-6.41,-1.12,L+1.68,L+7.82,L+14.21,L+19.9]){
    const [x,z]=at(u,s*3.324+.042*Math.max(0,u-L));
    if(D.surface(x,z,1)==='void'||D.g.trees.some(t=>Math.hypot(t[0]-x,t[1]-z)<2.41))continue;
    if(s===1&&u>L+14.35)continue;
    (D.extraTrees??=[]).push([x,z,4,6.20+k.q()*1.167,.857,H(x,z)-.037,true])
  }
  lamp(k,...at(-2.415,-half-.972))
 }
 k.finish(planting());return true
}
