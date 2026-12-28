import {PI} from '../../center/kit.js';
import {child,GX,group,ivory,steel,iron,ink,deck,pave,fins,awning,pane,windowWall,acUnit,route} from './model.js';
import {stairTower} from './gray.js';
const A=GX+.041,cut=6.244;
// The long bus-facing elevation on panorama 202106, nodes 297 and 298.
// +X on q goes to the little north window, +Z faces the coach bays.
export function depot(f,B,Y){
 const {k}=f,q=child(f,0,0,PI);
 k.mm.porcelain=k.mm.interior.clone();
 k.mm.porcelain.roughness=.222;k.mm.porcelain.metalness=.071;
 deck(f,-19.49,-cut,19.5,9.121,B,0xede5d7,'porcelain',3.39,.503);
 deck(f,-19.49,-10.42,-12.129,-cut,B,0xf1e8d8,'interior',3.39,.503);
 deck(f,-8.205,-10.42,19.5,-cut,B,0xf1e8d8,'interior',3.39,.503);
 deck(q,8.205,8.212,12.129,10.523,A,0xddd5c9,'interior',3.39,.132);
 q.stairs(10.167,8.219,10.167,cut,3.905,A,B,{edge:false,count:3,stone:0xe4dac6});
 q.block(-19.5,10.23,8.205,10.445,GX-.087,Y,ivory,'stucco',true);
 q.block(12.129,10.23,19.5,10.445,GX-.087,Y,ivory,'stucco',true);
 q.block(8.19,10.23,12.139,10.445,A+2.517,Y,ivory,'stucco',true);
 windowWall(q,8.202,12.132,10.348,A,2.531,10.167,'欣园餐厅总站门',1.942,0x454949,true,2.23);
 q.ctr(10.167,A+2.786,10.465,2.576,.513,.044,0xe9e7dc,'solid');
 q.sign(8.933,10.495,11.405,10.495,A+2.78,.398,'欣园餐厅','#a73329');
 // The service corridor is inferred from the three entrances and food counter.
 q.block(8.034,.011,8.201,10.347,A,Y,0xece9df,'solid',false,true);
 q.block(12.13,4.261,12.331,10.299,A,Y,0xeae7df,'solid',false,true);
 q.block(12.127,4.262,19.395,4.459,B,Y,0xeceadd,'solid',false,true);
 f.block(-19.5,.322,-18.274,.51,B,Y-.117,0xded8c9,'solid',false,true);
 f.block(-15.366,.322,19.5,.51,B,Y-.117,0xded8c9,'solid',false,true);
 f.block(-18.281,.322,-15.363,.51,B+2.832,Y-.117,0xddd8cd,'solid',false,true);
 q.block(18.261,-.364,18.404,4.32,B,Y,0xe4e3dc,'solid',false,true);
 q.ctr(13.197,B+.094,4.244,2.101,.176,.058,iron,'alum');
 q.ctr(14.189,B+.094,-.291,2.34,.177,.058,iron,'alum');
 for(let i=0;i<4;i++){
  const x=[-12.874,-4.71,3.47,12.047][i],w=[8.064,8.19,8.051,8.893][i],d=[1.589,1.436,1.772,1.439][i];
  awning(q,x,GX+3.688,10.458,w,d,0xc84c30,.549);
  q.ctr(x,GX+3.131,10.469+d,w,.043,.047,0xe6e1cd,'alum');
 }
 // Split air-conditioning units sit above small, mostly louvred openings.
 for(let i=0;i<6;i++){
  const x=-16.146+i*3.606;
  pane(q,x,A+2.045,10.486,1.018,.821,{frames:2,vent:.212,fr:ink,lit:false});
  q.ctr(x+1.695,A+1.114,10.47,.938,2.222,.076,0x767d77,'alum');
  q.ctr(x+1.695,A+1.107,10.512,.821,2.167,.036,0xbdbeb4,'solid');
  if(i%2===1)fins(q,x+1.69,A+1.833,10.539,.761,.602,0x737d7a,1);
  q.ctr(x+1.961,A+1.077,10.555,.176,.037,.043,0xb7c6c4,'alum');
 }
 pane(q,15.321,A+1.854,10.476,1.381,1.421,{frames:2,vent:.208,fr:ink,lit:false});
 pane(q,18.356,A+1.884,10.476,1.027,1.307,{frames:2,vent:.32,fr:ink,lit:false});
 q.block(13.742,10.463,14.644,10.544,A,A+2.561,0x384344,'alum',false,false);
 q.ctr(14.196,A+1.147,10.552,.785,2.136,.043,0x485357,'sash');
 q.ctr(14.522,A+1.162,10.633,.032,.266,.048,0x868d8e,'alum');
 // Under the canopy the entrance is a little brighter than the kitchen.
 group(k,'XTrim',()=>{
  for(let i=0;i<6;i++)acUnit(q,-14.572+3.606*i,A+2.853,10.495);
  for(let s of [1,-1])q.beam(17.116+s*.017,A+2.92,10.488,19.139+s*.017,A+2.92,10.488,.021,0xa7a9a1);
  q.beam(19.138,A+1.326,10.501,19.138,A+2.94,10.501,.027,0xbcbcaf);
  for(let i=0;i<2;i++){
   const x=16.452+i*.366;
   q.ctr(x,A+1.712,10.477,.331,.339,.048,0x9b4132,'solid');
   q.sign(x-.155,10.509,x+.155,10.509,A+1.712,.168,i?'禁烟':'慢行');
  }
  q.ctr(5.561,A+.52,10.784,3.201,.917,.504,0xa8a59a,'alum',0,false,true);
  q.ctr(5.561,A+1.021,10.784,3.237,.134,.516,0xbdb9a2,'alum');
  for(let i=0;i<6;i++){
   const x=4.211+.54*i;
   q.ctr(x,A+.513,11.053,.472,.697,.071,0xc5c5be,'alum');
   q.ctr(x,A+.733,11.095,.075,.037,.039,0x7a7872,'alum');
   q.ctr(x,A+.543,11.094,.286,.106,.019,0x984434,'read');
   q.sign(x-.129,11.109,x+.129,11.109,A+.544,.052,'厨余垃圾');
   q.ctr(x,A+1.129,10.743,.553,.207+.061*(i%2),.51,0xad3521,'solid');
  }
  q.ctr(7.353,A+1.125,10.536,.489,.951,.138,0xb0362a,'solid');
  q.ctr(7.353,A+1.107,10.61,.382,.758,.042,0xe1dcd1,'alum');
  q.sign(7.187,10.635,7.504,10.635,A+1.114,.135,'消防','#ae251d');
  q.ctr(12.804,A+1.278,10.501,1.073,1.825,.082,0x267897,'solid');
  q.sign(12.312,10.547,13.301,10.547,A+1.937,.192,'就餐须知');
  q.ctr(12.804,A+1.198,10.553,.939,1.139,.025,0xd7ded9,'solid');
  for(let j=0;j<9;j++)q.ctr(12.804,A+1.621-j*.099,10.572,.612+.074*(j%3),.018,.014,0x4f7273,'solid');
  q.ctr(12.805,A+.784,10.853,1.061,.063,.621,0xbab7a9,'solid',0,false,true);
  for(let x of [12.41,13.205])q.ctr(x,A+.356,10.951,.041,.706,.041,0x7c817d,'alum');
  q.ctr(12.803,A+.383,11.043,.841,.683,.071,0xb1aea3,'solid',0,false,true);
  for(let i=0;i<11;i++){
   const x=(i-5)*3.393;
   for(let j=0;j<5;j++){
    const y=Y+1.016+j*3.113;
    q.ctr(x,y,10.645,3.292,.035,.038,0xb7b9ba,'alum');
    q.ctr(x,y-.108,10.645,.028,.221,.036,0xb7b9ba,'alum');
    if((i+j*3)%8===0)q.ctr(x+.558,y+.264,10.67,1.061,.586,.053,0x2d3534,'sash',.109);
   }
  }
 });
 group(k,'XPass',()=>{
  q.ctr(13.197,Y-.169,2.145,10.17,.288,4.921,0xf1eee1,'solid');
  q.ctr(10.161,Y-.164,7.141,3.971,.273,6.333,0xeeeae0,'solid');
  for(const [x,z] of [[10.167,8.961],[10.167,5.921],[10.167,2.313],[13.702,2.313],[16.743,2.313]]){
   q.ctr(x,Y-.322,z,1.127,.047,.458,0xbfc4bd,'alum');
   q.ctr(x,Y-.353,z,1.041,.018,.407,0xfff3de,'lamp');
   k.light(q.p(x,z),Y-.448,13.33,5.722,0xfff3e1);
  }
  for(let x of [8.284,12.052]){
   q.beam(x,A+.87,9.017,x,A+.87,8.227,.028,steel);
   q.beam(x,A+.87,8.227,x,B+.87,6.241,.028,steel);
   q.beam(x,B+.87,6.241,x,B+.87,5.011,.028,steel);
   for(let [z,y] of [[8.81,A],[8.23,A],[6.242,B],[5.19,B]])q.beam(x,y+.872,z,x+(x<9?-.085:.085),y+.772,z,.017,iron);
  }
  // Wayfinding to the lawn side. The room beyond turns left.
  q.ctr(10.181,B+1.701,-.292,2.71,.593,.066,0x32634e,'read');
  q.sign(8.924,-.252,11.411,-.252,B+1.693,.344,'用餐区    →','#efe8d1');
  const wall=child(q,8.222,5.901,PI/2);
  for(let i=0;i<3;i++){
   const x=(i-1)*1.001;
   wall.ctr(x,B+1.706,.016,.804,1.227,.023,0xe1c991,'read');
   wall.ctr(x,B+1.706,.038,.782,1.204,.018,[0x416860,0xa96636,0x6b703e][i],'read');
   wall.sign(x-.353,.057,x+.353,.057,B+1.985,.173,['合理膳食','少油少盐','珍惜粮食'][i]);
   wall.ctr(x,B+1.618,.063,.426,.033,.022,0xeee8b5,'read');
   for(let j=0;j<4;j++)wall.ctr(x,B+1.482-.056*j,.065,.533+.022*(j%3),.012,.023,0xe7daba,'read');
  }
  const end=child(q,18.243,2.065,-PI/2);
  end.ctr(0,B+1.595,.027,2.476,1.561,.032,0xb98956,'read');
  end.ctr(0,B+1.595,.052,2.418,1.508,.028,0xe4d4ac,'read');
  end.ctr(0,B+1.614,.071,2.195,1.212,.025,0x457468,'read');
  end.sign(-.976,.089,.976,.089,B+1.767,.362,'欣 园 餐 厅','#fff1d1');
  end.sign(-.933,.091,.936,.091,B+1.489,.133,'JOY HIGHLAND CANTEEN','#eadcb0');
  end.sign(-.973,.091,.973,.091,B+1.233,.145,'←    用餐区    ·    草坪','#fff7d6');
  end.ctr(0,B+.094,.008,4.731,.176,.046,iron,'alum');
  q.ctr(16.244,B+.096,4.236,4.034,.178,.052,iron,'alum');
  q.ctr(10.742,B+.094,-.293,5.046,.176,.053,iron,'alum');
  q.ctr(8.226,B+.094,3.002,.049,.175,6.601,iron,'alum');
  q.ctr(12.108,B+.094,5.259,.047,.175,2.014,iron,'alum');
  q.ctr(14.111,B+1.863,4.213,2.401,.606,.108,0x32634e,'read');
  f.sign(-15.256,-4.149,-12.933,-4.149,B+1.863,.33,'总站出口    →');
 });
 route(q,'欣园总站进入餐厅',[10.167,14.789,GX+.024],[[10.166,11.461],[10.167,8.671],[10.167,2.22],[16.843,2.221],[16.844,-2.677],[11.811,-2.657]],B);
}
export function highlandEscape(f,Y){
 const {k}=f,q=child(f,19.52,-5.083,PI/2),levels=[A,...Array.from({length:5},(_,i)=>Y+.041+i*3.113)];
 group(k,'XFire',()=>{
  const path=stairTower(q,levels,'XTrim',{fullScreen:false});
  for(let h of levels.slice(1)){
   q.ctr(3.144,h+1.239,.029,1.432,2.483,.086,0xb6b8b6,'alum');
   q.ctr(3.144,h+1.247,.082,1.29,2.376,.049,0x444e50,'sash');
   q.ctr(3.762,h+1.115,.14,.047,.294,.051,0xbec2bf,'alum');
   q.ctr(3.144,h+2.329,.133,1.303,.051,.047,iron,'alum');
  }
  pave(q,-4.624,.055,4.474,4.173,GX+.035,0xbebeb3,'apron',3.972);
  route(q,'欣园5栋外梯登六楼',[3.215,3.012,A],path,levels.at(-1));
 });
}
