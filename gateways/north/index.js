import {D,H,T,PI,point,rng,spawn,landmarkGroup,standard,addBox} from '../../src/base.js';
import {Batch,Soup,sign} from '../../src/geom.js';
import {bin,local} from '../../src/streets.js';
import {firePoint} from '../../src/future.js';
import {boom,bollard,cone} from '../kit.js';
import {fence,canopy} from '../west/edges.js';
import {island,laneArrow,grate,easel,tap} from '../west/passages.js';
import {sheet} from '../west/markings.js';
import {kiosk} from '../west/kiosk.js';
import {shadow} from '../west/detail.js';
import {gantry,signs,lighting} from './details.js';
import {paths,paintRoad} from './path.js';
import {plants} from './plants.js';

function table(c){
 const {b,a,G}=c;
 const [x,y,z]=G(-4.318,-5.836,.055),A=a+PI/2,L=local(A,x,z,y);
 b.box('tint',...L(0,0,.741),1.48,.054,.599,A,0xd5d0bb);
 b.box('darkMetal',...L(0,0,.696),1.455,.058,.574,A);
 for(let s of [-1,1]){
  for(let t of [-1,1]){
   b.rod('steel',L(s*.608,t*.237,.007),L(s*.35,t*.199,.677),.021,0xa4a4a4,7);
   b.rod('aluminium',L(s*.28,t*.238,.678),L(s*.499,t*.222,.29),.012,0xb8bbb9,6);
   b.disk('darkMetal',...L(s*.608,t*.237,.013),.034,.043,A,0x4d5056,8)
  }
  b.rod('steel',L(s*.601,-.231,.059),L(s*.601,.231,.059),.018,0xd5d4bd,6)
 }
 addBox(...L(0,0,.393),1.45,.77,.555,A);
 b.contact(...L(0,0,0),2.33,1.221,A);
 const map=sign('访客登记','VISITORS',{color:'#ffffff',bg:'#174844',ratio:2.45,pixels:288});
 b.box('aluminium',...L(.342,.178,.850),.355,.161,.037,A);
 for(let s of [-1,1])b.label(map,...L(.342,.178+s*.02,.851),.341,.139,A+(s===1?0:PI));
 b.box('tint',...L(-.125,.007,.782),.307,.027,.4,A+.076,0x364d45);
 b.box('white',...L(-.125,.007,.803),.275,.019,.358,A+.076,0xf1efe1);
 b.box('steel',...L(-.137,-.17,.817),.095,.014,.036,A+.076);
 for(let i=0;i<8;i++)b.box('white',...L(-.132+.003*i,-.131+.038*i,.813),.236,.0024,.0027,A+.076,0x847865,false,false);
 b.rod('tint',L(-.31,.134,.78),L(-.339,-.02,.78),.007,0x2b454c,6);
 b.disk('steel',...L(-.543,-.092,.89),.043,.238,A,0x767973,10);
 b.disk('darkMetal',...L(-.543,-.092,1.029),.044,.05,A,0x3a4c51,10);
 D.sensors.push({pos:L(-.125,.002,.875),label:'翻阅值班簿',action:()=> '五号门　·　沿这条路进校，在大学路口右转可往工学院。'});
}
export function north(parent){
 const name='五号门',x=-524.63,z=-556.807,a=-1.547;
 const G=(u,v,h=0)=>{const [X,Z]=point(x,z,a,u,v);return [X,H(X,Z)+h,Z]};
 const b=new Batch(name+' · 大学路口'),fine=new Batch(name+' · 北侧步行道');
 const c={x,z,a,G,n:5,name,b,fine,ink:new Soup(),paint:new Soup(),tiles:new Soup(),green:new Soup(),litter:new Soup(),random:rng(4877)};
 paths(c);paintRoad(c);lighting(c);signs(c);gantry(c);
 island(c,-4.616,-.439,1.653,3.441);kiosk(c,-4.616,-.439);
 fence(c,[-19.813,-.735],[-7.296,0]);fence(c,[6.109,0],[19.219,-.661]);
 canopy(c,-5.543,-5.647,2.981,2.912,true);
 canopy(c,-5.61,-2.989,2.845,2.354,false);
 tap(c,-6.175,-.015,1.385,true);tap(c,4.924,.07,1.461);
 table(c);
 for(const s of [-1,1]){
  boom(b,G(3.407*s,-2.371,.015),a,-s,3.319,{base:0x545859,color:0xffd457,stripe:0x292d30,height:1.05});
  shadow(c,3.407*s,-2.371,.804,.92);
  laneArrow(c,s*1.761,-9.385,s<0?1:-1);
  grate(c,s*3.18,-15.256);
  grate(c,s*3.224,3.536);
  for(let t of [-1,1])bollard(b,G(3.824*s,t*1.62,.026),{r:.085,h:.68,band:0xe9943d});
 }
 for(let v of [-3.246,-2.21,-1.221,.307])cone(b,G(.011,v),{h:.649});
 easel(c,3.11,-4.634,'slow');
 let [X,Y,Z]=G(-4.157,-21.29,.054);
 firePoint(b,X,Z,Y,a-PI*.5);
 bin(b,...G(-6.398,-15.844,.067),a+PI*.5);
 plants(c);
 const mat=standard('五号门 · 叶面',0xffffff,.815,.01,{vertexColors:true,side:T.DoubleSide});
 for(let soup of [c.green,c.litter])if(soup.p.length)fine.group.add(soup.toMesh(mat,false));
 b.group.add(c.ink.toMesh(sheet(),false),c.paint.toMesh('white',false));
 b.group.add(landmarkGroup(fine.flush(),x,z,107));
 parent.add(landmarkGroup(b.flush(),x,z,262));
 spawn(name,...G(.917,11.738,1.671),...G(-.338,-2.061,1.986),'校门',{aliases:['大学路西北口'],desc:'大学路西北侧的入口。穿过黑黄限高架，沿红砖步道走向工学院。'})
}
