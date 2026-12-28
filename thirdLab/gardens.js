import {rect,along,edge,pi,half} from './kit.js';
import {F} from './shell.js';
export function bench(k,x,y,z,w=3,a=0){
 const {box,contact,seat}=k,f=along(x,z,a);
 for(let s of [-1,1]){
  let [X,Z]=f(s*(w/2-.24));box(X,y+.198,Z,.167,.395,.611,0x4a5252,'alloy',a)
 }
 for(let j=-2;j<=2;j++){
  const [X,Z]=f(0,j*.116);box(X,y+.438,Z,w,.082,.103,0xbe8a59,'veneer',a,false,true)
 }
 k.solid(x,y+.253,z,w,.497,.607,a);contact(x,y,z,w*1.44,1.37,a);
 for(let s of [-1,1]){let [X,Z]=f(s*w*.24);seat(X,y+.49,Z,-a,'花园长椅')}
}
function bed(k,x,z,w,d,y,htree=0){
 const {slab,box,plant,rand}=k;
 let c=0x8fb767;
 box(x,y+.184,z,w,.362,d,0xaaa498,'matte',0,true,true);
 box(x,y+.375,z,w+.076,.084,d+.076,0xd4cdbc,'chalk');
 slab(rect(x-w/2+.162,z-d/2+.162,x+w/2-.162,z+d/2-.162),y+.422,'plant',0,c,[],2.53,false);
 const n=Math.min(18,Math.max(3,Math.ceil((w+d)*.604)));
 for(let j=0;j<n;j++)plant(x+(rand()-.5)*(w-.69),y+.419,z+(rand()-.5)*(d-.65),.59+rand()*.631,5,1.69);
 if(htree>0)for(let i=0;i<Math.ceil(w*d/76);i++)plant(x+(rand()-.5)*w*.58,y+.41,z+(rand()-.5)*d*.67,htree*(.81+rand()*.23),Math.floor(rand()*3),.9)
}
function pergola(k,x,y,z,w,d,a=0){
 const {box,wall}=k,f=along(x,z,a);
 for(let i=-1;i<=1;i+=2){
  wall(f(i*w*.5,-d*.5),f(i*w*.5,d*.5),y+3.18,y+3.37,.164,0xb2855b,'veneer',false,true);
  for(let j of [-1,1]){
   let [X,Z]=f(i*w*.5,j*d*.5);
   box(X,y+1.62,Z,.168,3.25,.168,0x92643e,'veneer',a,true,true);
   box(X,y+.18,Z,.22,.36,.22,0x3e4747,'alloy',a)
  }
 }
 for(let j of [-1,1])wall(f(-w*.5,j*d*.5),f(w*.5,j*d*.5),y+3.12,y+3.327,.14,0x80552e,'veneer',false,true);
 const count=Math.ceil(d/.263);
 for(let j=0;j<=count;j++)wall(f(-w*.5-.33,(j/count-.5)*d),f(w*.5+.33,(j/count-.5)*d),y+3.36,y+3.478,.09,0xc8a570,'veneer',false,true);
}
export function garden(k){
 const {layer,B,inside,fine,spot,slab,wall,box,beam,stairs,railing,glazing,plant,sign,rand}=k;
 const y=F[3],Y=F[4];
 // A continuous walkway connects the main terrace to the lower pavilion and northern lift.
 for(const [x,z,w,d,h] of [[-452,-639,17.3,15.7,4.2],[-438.2,-638.8,7,16,5.4],[-452,-618.6,17.38,13.07,4.1],[-438.18,-618.6,7,13.07,5.5],[-477,-642.05,15.6,10.8,3.9],[-464.72,-629.5,1.81,9.1,3.1],[-456.46,-596.39,6.17,21.2,4.1],[-432.45,-593.4,12.722,16.7,4.6]])bed(k,x,z,w,d,y,h);
 for(const [x,z] of [[-466,-643.11],[-466,-635.1],[-466,-625.6],[-466,-618.4]]){
  plant(x,y,z,4.8,1,.97)
 }
 for(const [x,z,a] of [[-456,-629,0],[-452,-629,0],[-439,-629,0],[-438,-617.98,half],[-450,-609,pi],[-440,-609,pi],[-448,-589,0],[-447.8,-595.8,pi],[-478.14,-633.1,0]])if(z!==-617.98)bench(k,x,y,z,3.21,a);
 pergola(k,-448.17,y,-593.7,7.46,10.702);
 pergola(k,-477.46,y,-632.4,6.77,5.41);
 // Four-storey skylight, glazed x-axis canopy and a broad stair against the side terrace.
 wall([-461.6,-626.3],[-422.05,-626.3],y+3.04,y+3.16,3.61,0x81a2a6,'glass',false,false);
 for(let j=0;j<11;j++)for(let s of [-1,1]){
  const x=-461.6+j*3.957,z=-626.3+s*1.67;
  if(j%2===0)box(x,y+1.54,z,.143,3.088,.142,0xf3f1e7,'chalk',0,true,true);
  if(s>0)box(x,y+3.157,-626.3,.112,.135,3.679,0xdedcd5,'alloy',0,false,true)
 }
 for(let s of [-1,1]){
  const z=-626.3+s*1.67;
  wall([-461.68,z],[-422,z],y+2.937,y+3.219,.153,0xe8e7e2,'chalk',false,true);
  wall([-461.5,z],[-422,z],y+2.906,y+2.931,.056,0xffe7c9,'led',false,false)
 }
 stairs([-434.32,-605],[-421.92,-605],y,Y,4.432,29);
 for(let v of [-1,1])railing([-434.32,-605+v*2.161],[-421.94,-605+v*2.161],y,Y);
 stairs([-462.95,-641.4],[-462.95,-653.1],y,Y,3.26,28);
 for(let i of [-1,1])railing([-462.95+i*1.581,-641.4],[-462.95+i*1.581,-653.1],y,Y);
 for(let [A,Z] of [[[-490.45,-653],[-464.58,-653]],[[-461.32,-653],[-422,-653]],[[-422,-653],[-422,-607.21]],[[-422,-602.79],[-422,-576.86]]])railing(A,Z,Y,Y,1.27);
 for(let [x,z,w,d,h] of [[-419,-644,3.44,12,4.19],[-419,-626,3.44,18,5.5],[-419,-612.4,3.44,6.85,3.6],[-419,-590,3.2,15.51,3.8],[-414,-582,3.13,4,3.8],[-391.5,-582,18.2,3.81,4.7],[-427.8,-656.4,7.52,3.4,4.2],[-438.5,-656.4,8.9,3.4,4.7],[-456,-656.4,8.75,3.4,4.09],[-480,-656.4,14,3.4,4.71],[-392,-754,18,3.1,2.9]])bed(k,x,z,w,d,Y,h);
 for(const [x,z,a] of [[-416.27,-641,-half],[-416.22,-619,-half],[-388,-585.42,0],[-396,-585.42,0],[-435,-659.3,0],[-458,-659.3,0]])bench(k,x,Y,z,3.09,a);
 // Low bollards and their recessed lamps.
 for(let [x,z] of [[-485,-648],[-452,-647.61],[-435,-647.61],[-458,-630],[-440,-630],[-442,-610],[-451,-606],[-438,-583],[-421,-610],[-463,-644],[-432,-619],[-432,-638]]){
  box(x,y+.33,z,.152,.643,.147,0x424947,'alloy');
  box(x,y+.599,z,.167,.084,.161,0xffe6b4,'lamps')
 }
 spot('第三科研楼 · 空中花园',-451.65,y,-604.52,-423,y+9,-641,'地标');
 spot('第三科研楼 · 观景平台',-411.4,Y,-583,-461,y+1.82,-633,'地标')
}
export function plaza(k){
 const {ground,H,layer,box,wall,slab,bevel,stairs,railing,plant,spot,sign,proxy,surf,P}=k;
 const y=F[0],z=-572.02;
 // Ramp top is level with the lobby. Each end segment meets its sampled terrain height.
 slab(rect(-462.51,-576.88,-378.28,z),y,'paving',.24,0xcfcac0);
 const surfPts=(x,Z)=>Math.max(H(x,Z)-ground+.033,-1.41);
 for(let j=0;j<27;j++){
  const x0=-462.48+j*84.13/27,x1=x0+84.13/27;
  const end=-564.89, p=[P([x0,z],y),P([x0,end],surfPts(x0,end)),P([x1,end],surfPts(x1,end)),P([x1,z],y)];
  surf('paving').quad(...p,j%6===4?0xaba9a0:0xd3cfc8,1.033,2.347);proxy.quad(...p);
 }
 for(const x of [-455.6,-443.61,-417.34,-410.86,-383.62]){
  const h=H(x,-568.79)-ground;
  box(x,h+.178,-568.79,4.69,.584,3.24,0xb9b2a5,'chalk',0,true,true);
  slab(rect(x-2.19,-570.27,x+2.19,-567.31),h+.479,'plant',0,0x7e9f5c,[],2,false);
  plant(x,h+.449,-568.8,5.8,1,.99);
  for(let j=0;j<4;j++)plant(x+(j-1.5)*1.16,h+.472,-568,.66,5,1.48);
 }
 for(const x of [-454,-445.6,-420,-414,-384])bench(k,x,y,-573.136,3.37,pi);
 for(let x of [-403.12,-390.88]){
  box(x,y+1.155,-572.21,.47,2.3,.38,0x263137,'alloy',0,true,true);
  sign([x,-572.008],y+1.835,.33,.379,0,'3','','','#f5b367',128);
  box(x,y+2.285,-572.21,.455,.023,.38,0xffc16b,'led');
 }
 spot('第三科研楼 · 南入口',-395.4,H(-395.4,-565.5)-ground+.052,-565.5,-397,4.59,-578,'地标');
 spot('第三科研楼 · 西南鸟瞰',-616,151,-430,-426,23,-663,'航拍',true);
}
