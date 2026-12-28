// The 2022 panorama approach (nodes 253–255) crosses Chuangye Road.
// F is metres along the avenue, t is the right hand verge. Gate Two is
// further along the branch. The aluminium rail ends before the crosswalk.
import {D,H,point,addBox,PI,landmarkGroup} from './base.js';
import {Batch,sign} from './geom.js';
const a=.89478,turn=a-PI*.5,pt=(s,t)=>point(141.048,322.626,a,s,t);
function local(s,t,y=0){const [x,z]=pt(s,t);return [x,H(x,z)+y,z]}
export function approach(parent,deck,stencil,crosswalk,stripe){
 const q=new Batch('创业路 · 二号门支路路口');
 const tint=0xffbb42,casing=0x696964,lip=0xe1e1d9;
 const line=(s,t,w,h,color)=>stripe(deck,...pt(s,t),a,w,h,color,.025);
 stencil(...pt(18.39,1.873),a,2,2.411,3.772);
 crosswalk(deck,...pt(24.175,0),a,7.304,3.252);
 crosswalk(deck,...pt(40.17,0),a,7.298,3.184);
 line(21.342,1.853,.28,3.502,lip);
 line(42.635,-1.854,.263,3.482,lip);
 for(const side of [-1,1]){
  const n=side>0?21.75:24.158,edge=side*4.014;
  controller(n,edge,1);
  controller(41.987,-edge,-1);
  // Six recessed grates in each cast iron edge frame.
  for(let pos of [22.23,26.06,39.264,42.61]){
   line(pos,side*3.307,.661,.327,0x424141);
   for(let i=-3;i<=3;i++)stripe(deck,...pt(pos+.084*i,side*3.307),a,.018,.283,0x171e22,.028);
  }
 }
 function controller(s,t,dir){
  q.box('satin',...local(s,t,.134),.538,.24,.444,a,0xaba99e);
  q.box('enamel',...local(s,t,.658),.417,1.036,.332,a,tint);
  q.box('tint',...local(s,t,.307),.44,.133,.359,a,0x514f43);
  q.box('satin',...local(s,t,.728),.42,.839,.26,a,casing);
  q.box('enamel',...local(s,t,1.176),.45,.046,.378,a,0xfbc046);
  q.box('darkMetal',...local(s-dir*.217,t,.986),.021,.062,.171,a,0x535c61);
  q.box('alloy',...local(s-dir*.23,t,.985),.011,.024,.088,a,0xe4d4a7);
  q.disk('steel',...local(s,t,1.221),.088,.047,0,0xa68147,14);
  addBox(...local(s,t,.635),.455,1.226,.374,a,{group:'路边道闸箱'})
 }
 // The two cabinets on the open side face across the brick turn.
 controller(28.249,-9.053,-1);
 controller(36.369,-9.061,1);
 for(let j=0;j<6;j++){
  let s=32.38-.024*(5.46*j+.884);
  stripe(deck,...pt(s,-10.98-5.46*j),turn,2.356,.129,0xddd9c6,.026)
 }
 for(const side of [-1,1]){
  for(let i=0;i<32;i++){
   const t=-8.957-i*.964,u=32.38+.024*(t+10.2)+side*3.488;
   q.box('chalk',...local(u,t,.046),.121,.092,.948,a+.02399,i%3?0xbcb8b3:0xc8c7be,false,false);
   stripe(deck,...pt(u-side*.189,t),a+.02399,.075,.972,0xdbc57b,.026)
  }
 }
 // A bus-sized street can't continue across the bank path. Leave the
 // two ends of the road open to walkers and cyclists.
 for(const d of [-2.84,-1.417,0,1.417,2.84]){
   let u=31.628+d,t=-40.749;
   q.disk('steel',...local(u,t,.329),.051,.647,0,0x878e91,14,false);
   q.disk('enamel',...local(u,t,.571),.054,.057,0,0xd5a33b,14);
   q.disk('steel',...local(u,t,.039),.098,.058,0,0x707477,14);
   addBox(...local(u,t,.332),.112,.671,.102,a,{group:'步道口车止'})
 }
 // Drained grate, stainless street sign and a dark freestanding reader.
 for(const side of [-1,1]){
   const ii=side>0?1:-1;
   for(const s of [17.57,19.9]){
     stripe(deck,...pt(s,3.672*ii),a,2.271,.154,0x3c4142,.027);
     for(let j=-19;j<=19;j++)stripe(deck,...pt(s+.0578*j,3.672*ii),a,.012,.148,0x848178,.031);
   }
 }
 const rock=local(22.468,-9.439,.876);
 q.box('satin',...rock,.226,1.811,.684,a,0x605044);
 q.box('alloy',...local(22.468,-9.439,1.763),.243,.088,.705,a,0x908274);
 q.label(sign('创业路','CHUANGYE ROAD',{ratio:1.193,color:'#f8fbef',bg:'#5c4839',pixels:256}),...local(22.344,-9.439,1.293),.615,.516,turn);
 addBox(...rock,.225,1.819,.704,a,{group:'校园导览牌'});
 for(let j=0;j<9;j++){
  const s=13.795+j*.808,t=-6.96-Math.max(0,s-16.27)*.384;
  (D.extraTrees??=[]).push([...pt(s,t),5,.561+.086*Math.cos(1.093*j),1.892,undefined,false])
 }
 for(let j=0;j<7;j++){
  const s=16.44+j*.846;
  D.extraTrees.push([...pt(s,5.892),5,.737+.095*Math.sin(2.3*j),1.815,undefined,false])
 }
 const rail=4.147,start=17.216,last=21.23;
 for(let j=0;j<=3;j++){
  const s=start+(last-start)*j/3;
  q.disk('satin',...local(s,rail,.586),.032,1.029,0,0x979c9a,12);
  q.disk('steel',...local(s,rail,.112),.078,.074,0,0x676c6e,12);
  if(!j)continue;
  for(let h of [.272,1.074])q.rod('satin',local(s,rail,h),local(s-(last-start)/3,rail,h),.026,0xbac2c0,9,1,false);
  for(let u=1;u<9;u++)q.disk('satin',...local(s-(last-start)/27*u,rail,.663),.012,.802,0,0x9ba19f,8,false)
 }
 addBox(...local((start+last)/2,rail,.591),last-start,1.068,.071,a,{group:'路缘栏杆'});
 // Signal heads, sun hoods and a dark polycarbonate rear case.
 for(const [s,t,spin] of [[20.8,3.971,1],[42.828,-3.977,-1]]){
  q.disk('satin',...local(s,t,1.169),.043,2.236,0,0x46494c,12);
  q.disk('satin',...local(s,t,.183),.076,.282,0,0x424646,16);
  q.box('tint',...local(s,t,2.326),.192,.754,.343,a,0x454741);
  q.box('darkMetal',...local(s-spin*.107,t,2.326),.027,.718,.341,a,0x252525);
  for(let j=0;j<3;j++){
   const h=2.56-j*.233;
   q.disk('enamel',...local(s-spin*.136,t,h),.097,.041,[-PI*.5,a+PI*.5*spin,0],
            [0x602c29,0x5f4f2d,0x264936][j],18,false);
   q.box('tint',...local(s-spin*.226,t,h+.107),.238,.014,.229,a,0x242622);
  }
  addBox(...local(s,t,1.278),.107,2.502,.148,a,{group:'信号杆'})
 }
 // Approach to the branch and a small sign set back from the travel lane.
 for(const [s,t] of [[26.714,5.379],[39.856,-5.448]]){
  q.disk('satin',...local(s,t,2.704),.057,5.319,0,0xcbcbc4,16);
  q.disk('satin',...local(s,t,.286),.122,.513,0,0xe4e2d3,14);
  q.beam('white',local(s,t,5.208),local(s,t-Math.sign(t)*.806,5.161),.064,.061,0xebebe3);
  q.box('satin',...local(s,t-Math.sign(t)*.834,5.15),.486,.114,.139,a,0xe1e4dd);
  addBox(...local(s,t,2.71),.131,5.358,.131,a,{group:'路侧监控杆'});
 }
 for(let j=0;j<11;j++){
  const s=34.86+1.14*j, t=6.056+.58*Math.sin(2.09*j);
  D.extraTrees.push([...pt(s,t),5,.811+.305*Math.sin(j*.71),2.212,undefined,false])
 }
 for(let [s,t,kind,h,w]of [[41.63,-6.198,2,8.386,1.27],[47.755,-11.76,1,9.136,1.031],[40.76,7.214,0,10.819,1.151],[47.12,9.815,2,9.095,1.164],[52.14,7.39,0,9.724,1.137]]){
  let [x,z]=pt(s,t);
  if(D.surface(x,z,1)==='grass'||D.surface(x,z,1)==='lawn')D.extraTrees.push([x,z,kind,h,w])
 }
 const p=local(25.972,6.37,1.975);
 q.disk('steel',...local(25.972,6.37,1.224),.034,2.32,0,0x999b99,10);
 q.label(sign('二 号 门   →','GATE   2',{ratio:2.97,color:'#f8f9fa',bg:'#345867',pixels:580}),...p,1.136,.437,turn);
 const [x,z]=pt(31,0);
 parent.add(landmarkGroup(q.flush(),x,z,162))
}
