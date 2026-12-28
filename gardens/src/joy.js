import {parcelCounter,vending} from './northHouse.js';
import {joyPrint,serviceSpot} from './print.js';
import {PI} from '../../center/kit.js';
import {table,shelf,plant,monitor} from '../../center/furniture.js';
import {GX,child,group,ivory,ash,steel,iron,ink,jade,acUnit,deck,pave,stripe,pane,fins,banner,windowWall,tree,lamp,route,spot} from './model.js';
import {bed,hedge,bins,bench,fireplug,bulletin,bikes,laundry,merchandise,register,ceilingGrid} from './street.js';
export const highland=[[1,94.9,-7.91,48],[2,62.22,-8.69,46.61],[3,31.36,-7.39,47.62],[4,-3.28,-11.27,44.76]];
const buff=0xeeece6,A=GX+.048,B=GX+.134,H=3.334;
const apron=0xd29683;
function commonRoom(f){
 const {k}=f;
 group(k,'XHomes',()=>{
  f.block(-11,-10.42,11,-10.217,B,B+H,ivory,'read',true);
  const w=child(f,-10.917,-5.16,-PI/2);
  w.ctr(0,B+.368,0,10.258,.736,.184,ivory,'stucco',0,true,true);
  w.ctr(0,B+2.964,0,10.258,.737,.184,ivory,'stucco',0,true,true);
  w.gate(-5.11,0,5.117,0,B+.719,1.901,{pitch:1.444,sill:0,split:1.371});
  for(let u of [-4.982,-1.134,2.697])w.ctr(u,B+1.638,0,.378,2.056,.201,ivory,'stucco',0,true,true);
  f.block(10.811,-10.25,11,0,B,B+H,ivory,'stucco',true);
  deck(f,-10.992,-10.341,10.98,-.01,B,0xe4e2d6,'interior',3.05,.216);
  f.ctr(-2.63,B+.09,-10.199,16.141,.168,.061,0x696961,'stone');
  group(k,'XLobby',()=>{
  for(const s of [-1,1]){
   const q=child(f,s*1.981,-5.081,-s*PI/2);
   windowWall(q,s>0?-2.423:-5.091,5.091,0,B,3.225,s*1.988,s<0?'欣园自习室':'欣园小卖部',1.93,iron,true);
   q.ctr(s*1.988,B+3.042,.113,2.071,.33,.07,jade,'read');
   q.sign(s*1.988-.952,.161,s*1.988+.952,.161,B+3.036,.239,s<0?'自习室':'便利店');
  }
  const q=child(f,0,-10.196);
  q.ctr(0,B+1.232,.047,1.757,2.465,.127,0x636763,'alum');
  q.ctr(0,B+1.225,.128,1.616,2.398,.039,0x414644,'read');
  for(const i of [-1,1])q.ctr(.382*i,B+1.266,.154,.136,.414,.042,0xc4d0d4,'alum');
  q.sign(-1.3,.018,1.3,.018,B+2.783,.224,'宿舍区','#6b6958');
  plant(k,f.p(-1.316,-9.475),B,1.541);
  ceilingGrid(f,-10.7,-9.81,10.7,-.241,B+H-.06,7,3);
  for(let u of [-8.548,-4.648])for(let v of [-7.016,-2.119])
   table(k,f.p(u,v),B,f.a,3,{width:2.775,depth:1.095,props:.789,label:'欣园自习室',color:0xdeb981,chairColor:0x688889});
  shelf(k,f.p(-6.845,-9.918),B,f.a,6.23,{height:2.15});
  plant(k,f.p(-10.16,-.966),B,1.536);
  f.ctr(6.423,B+1.685,-7.487,8.798,3.377,.167,0xe8ded0,'read',0,true,true);
  f.ctr(6.421,B+.827,-7.349,7.845,1.664,.12,0xebebdf,'read');
  windowWall(child(f,2.101,-8.87,-PI/2),-1.315,1.315,0,B,3.234,0,'欣园洗衣房',1.721,iron);
  // A compact laundry cabinet at the end of the public corridor.
  laundry(f,6.56,-9.82,B,9);
  for(const x of [5.117,7.683])merchandise(f,x,-4.324,B,3.819,PI/2);
  merchandise(f,10.529,-3.834,B,5.54,-PI/2,true);
  register(f,3.42,-1.393,B,PI);
  });
  spot(f,'欣园自习室',-2.886,-4.45,B,-8.112,-6.16,B+1.12,'学习');
  route(f,'欣园1栋进洗衣房',[.04,3.33,A],[[.03,-8.831],[7.26,-8.837]],B);
  route(f,'欣园1栋进自习室',[.04,3.33,A],[[.031,-3.192],[-.023,-3.077],[-2.964,-3.077],[-2.981,-4.54],[-6.153,-4.568]],B);
  route(f,'欣园1栋进便利店',[.04,3.33,A],[[.02,-3.099],[3.407,-3.091],[3.409,-5.41]],B);
 });
}
function receipt(f){
 const {k}=f,q=child(f,-11,-18.236,-PI/2);
 group(k,'XHomes',()=>{
  deck(q,-7.486,-9.047,7.479,.015,B,0xe3d9c7,'interior',3.151,.192);
  q.ctr(0,B+H-.067,-4.492,14.967,.134,9.081,ivory,'solid');
  for(const [l,r]of [[-7.527,-1.896],[1.895,7.484]]){
   q.ctr((l+r)*.5,B+.459,.011,r-l,.919,.231,buff,'stucco',0,true,true);
   q.gate(l,-.03,r,-.03,B+.908,1.548,{pitch:1.26,framing:steel,sill:.046});
  }
  windowWall(q,-1.943,1.943,-.032,B,2.519,0,'欣园收发室',2.151,steel);
  q.ctr(0,B+2.878,-.031,15.011,.921,.248,buff,'stucco',0,true,true);
  q.ctr(0,B+2.794,.105,4.926,.541,.067,0x376664,'read');
  q.sign(-2.237,.159,2.237,.159,B+2.853,.328,'欣 园 收 发 室');
  q.sign(-2.226,.161,2.226,.161,B+2.65,.097,'JOY HIGHLAND    /    MAIL ROOM','#dce5da');
  q.ctr(0,B+3.072,.752,5.018,.086,1.647,0x596362,'alum',0,true);
  for(const s of [-1,1])q.beam(s*2.199,B+3.67,.109,s*2.199,B+3.114,1.542,.019,steel);
  q.ctr(0,B-.068,.451,4.36,.134,1.122,ash,'stone',0,false,true);
 });
 group(k,'XPost',()=>{
  ceilingGrid(q,-7.132,-8.521,7.096,-.543,B+H-.152,5,3);
  parcelCounter(q,B);
  plant(k,q.p(6.244,-1.58),B,1.468);
  bulletin(q,-5.033,-6.251,B,0,2.415);
  serviceSpot(q,'欣园收发室',-1.846,-1.138,B,.923,-4.123,B+1.271,'生活','欣园1栋一楼。在柜台前可以拿起和放回纸箱。');
  route(q,'欣园1栋西侧收发室',[.017,4.819,A],[[.017,-1.634],[.934,-2.991]],B);
 });
}
function residence(X,[id,c,z,d]){
 const f=child(X,c,z),{k}=f;
 const roof=B+4*H+.138,width=11;
 group(k,'XHomes',()=>{
  if(id===1){
   f.block(-width,-d,width,-25.732,GX-.16,roof,buff,'stucco',true);
   f.block(-1.955,-25.732,width,-10.38,GX-.16,roof,buff,'stucco',true);
   f.block(-width,-25.732,-1.955,-10.38,B+H-.017,roof,buff,'stucco',true);
   f.block(-width,-10.793,-1.955,-10.38,GX-.161,B+H,buff,'stucco',true);
  }else if(id===2){
   f.block(-width,-d,width,-6.079,GX-.16,roof,buff,'stucco',true);
   for(let s of [-1,1]){
    f.block(4.965*s,-6.079,width*s,0,GX-.16,roof,buff,'stucco',true);
    f.block(1.764*s,-.212,4.966*s,.02,GX-.16,B+H,buff,'stucco',true);
   }
   f.block(-4.966,-6.079,4.966,0,B+H-.007,roof,buff,'stucco',true);
  }else f.block(-width,-d,width,0,GX-.16,roof,buff,'stucco',true);
  if(id===1){
   f.block(-width,-10.39,width,0,B+H-.015,roof,buff,'stucco',true);
   for(const s of [-1,1])f.block(s*1.801,-.221,s*11,0,GX-.127,B+H,buff,'stucco',true);
   f.ctr(0,B+3.084,-.071,3.739,.482,.288,buff,'stucco',0,true,true);
   windowWall(f,-1.82,1.82,-.087,B,2.96,.018,'欣园1栋门厅',2.221,0x555e60);
   f.ctr(0,B-.085,.46,4.29,.16,1.011,ash,'stone',0,false,true);
  }else if(id!==2){
   pane(f,-.047,B+1.237,.039,3.11,2.423,{fr:iron,frames:3,lit:false});
   for(const s of [-1,1])f.ctr(s*.145,B+1.174,.121,.037,.693,.051,steel,'alum');
  }
  f.ctr(0,roof+.036,-d/2,22.17,.135,d+.127,0xc0bfb8,'stone',0,true);
  for(const s of [-1,1]){
   f.ctr(s*10.947,roof+.307,-d/2,.155,.61,d+.164,buff,'stucco',0,true);
   const end=child(f,0,s>0?0:-d,s>0?0:PI);
   end.ctr(0,roof+.307,0,22.068,.61,.162,buff,'stucco',0,true);
   for(let j=0;j<4;j++){
    const y=B+j*H;
    if(j>0||s<0)pane(end,.391,y+1.78,.043,2.391,2.259,{frames:2,fr:0x464a4d});
    pane(end,6.132,y+1.729,.041,1.046,1.117,{frames:2,fr:0x525455});
    if(j===0&&s<0)pane(end,-5.2,y+1.366,.041,1.291,1.022,{frames:2,lit:false});
    if(j)end.ctr(0,y,.03,22.033,.03,.04,ash,'solid');
   }
   const side=child(f,s*11,-d/2,s*PI/2);
   for(let j=0;j<4;j++){
    if(id===1&&s===-1&&j===0)side.ctr(-12.784,B+1.719,.028,d-26.619,1.844,.063,0x424a4e,'sash');
    else side.ctr(0,B+j*H+1.719,.028,d-1.69,1.844,.063,0x424a4e,'sash');
    if(j>0)side.ctr(0,B+j*H,.021,d,.036,.055,ash,'stone');
   }
  }
  f.ctr(-2.533,roof+1.236,-d+3.434,5.245,2.413,6.052,0xe6e6db,'stucco',0,true,true);
  f.ctr(-2.533,roof+2.502,-d+3.434,5.426,.145,6.218,0xb9b6ae,'stone');
  f.ctr(0,B+2.96,.864,4.151,.074,1.831,0x5e6668,'alum',0,true);
  f.ctr(0,B+2.911,1.775,4.294,.138,.125,0x353c3d,'alum');
  for(let s of [-1,1]){
   f.beam(s*1.841,B+3.714,.005,s*1.841,B+2.941,1.632,.024,steel);
   f.ctr(s*1.919,B+1.548,.049,.111,2.483,.025,0x9e362b,'read');
  }
  banner(f,10.017,B+2.57,.053,''+id,'欣园',[0,0xb77b34,0x516d58,0x526a80,0xa34a32][id]);
 });
 group(k,'XWindow',()=>{
  for(const s of [-1,1]){
   const end=child(f,0,s>0?0:-d,s>0?0:PI);
   const u=-2.528;
   end.beam(u,B+.105,.189,u,roof+.28,.189,.056,0xcdab6b);
   for(let j=0;j<4;j++){
    end.ctr(u,B+1.664+j*H,.134,.161,.06,.18,iron,'alum');
    if(j>0){
     end.ctr(.391,B+1.099+j*H,.068,2.231,.644,.031,0xb0b3ad,'alum');
     fins(end,.391,B+1.112+j*H,.104,2.251,.718,0xabaead,.92);
     if(j%2===1)end.ctr(.808,B+2.262+j*H,.107,.272,.548,.045,0x9da8a5,'alum',.34);
    }
   }
   const side=child(f,s*11,-d/2,s*PI/2);
   for(let j=0;j<4;j++){
    const y=B+j*H+1.717,w=(d-1.726)/12;
    for(let i=0;i<12;i++){
     if(s===-1&&id===1&&j===0&&i>=5)continue;
     const u=(i-5.5)*w;
     const dir=i%2?-1:1;
     const width=w-.933;
     pane(side,u+dir*.383,y,.091,width,1.831,{fr:0x515254,frames:3});
     fins(side,u-dir*w*.5+dir*.391,y,.144,.804,1.876,0xd6d8d9,2.18);
     side.ctr(u-dir*w*.5+dir*.724,y,.145,.099,1.91,.177,0x656767,'alum');
     if(i%2===1&&k.rand()<.67)side.ctr(u+dir*.343,y+.081,.137,.637,1.737,.016,0xaca999,'read');
    }
    for(let i=1;i<6;i++)side.ctr((i*2-6)*w,y,.156,.239,1.96,.182,ivory,'stucco',0,true);
   }
   for(const z of [-7,-d+8])acUnit(f,10*s,roof+.435,z);
  }
  k.cyl(f.p(.033,.747),B+2.843,.167,.064,0xf4ebdd,'lamp');
  k.light(f.p(.021,.94),B+2.755,7.1,5.5);
  bulletin(f,-4.114,.313,A);
  fireplug(f,-6.096,.627,A);
  bins(f,-8.907,1.492,A);
  if(id===1)f.sign(-1.873,.066,1.873,.066,B+3.221,.283,'欣园一栋','#634428');
 });
 if(id===1){
  commonRoom(f);receipt(f);group(k,'XLobby',()=>vending(f,2.654,.512,A,1));
 }else if(id===2)joyPrint(f,A,B,H);
}
function support(X){
 const f=child(X,-3.703,34.486,PI/2),{k}=f;
 group(k,'XHomes',()=>{
  f.block(-13.885,-7.263,13.882,7.304,GX-.174,GX+4.49,0xf5f1e8,'stucco',true);
  f.ctr(0,GX+4.535,0,28.037,.142,14.739,0xaeadab,'stone');
  for(let s of [-1,1]){
   f.ctr(0,GX+4.692,s*7.296,27.996,.421,.163,0xf4f0e4,'stucco');
   for(let i=0;i<4;i++){
    const x=[-11.84,-8.913,7.801,11.019][i];
    pane(f,x,B+1.867,s*7.357,1.812,1.567,{frames:3,fr:ash,lit:false,dir:s});
    fins(f,x,B+1.884,s*7.423,1.843,1.611,0xc3c3b9,1.89,s);
   }
   const q=child(f,s*13.882,0,s*PI/2);
   q.ctr(0,GX+4.692,0,14.616,.421,.163,0xf4f0e4,'stucco');
   for(let x of [-3.841,.092,3.916])fins(q,x,B+1.962,.051,1.618,1.656,0xbfc1bd,1.1);
  }
  for(let x of [-4.073,-.53,3.179]){
   f.ctr(x,B+1.419,7.403,2.657,2.801,.211,0xe5e2dc,'solid');
   f.ctr(x,B+1.451,7.527,.036,2.814,.071,0x939895,'alum');
   for(let s of [-1,1])fins(f,x+s*.58,B+.727,7.521,1.137,.889,0xCED0CD,1.31);
   f.ctr(x,B+2.883,7.683,2.996,.136,.749,0xd8d5ce,'stone',0,true);
  }
  for(let i=0;i<6;i++)acUnit(f,-6.578+i*2.369,GX+5.028,-4.966,-1);
  banner(f,5.523,B+2.029,7.383,'6','欣园',0xa74533);
 });
}
function precinct(X){
 const {k}=X;
 group(k,'XPaving',()=>{
  // Main carriageway and the shuttle loop are supplied by the host scene.
  pave(X,-15.61,-11.389,106.144,-3.909,A,apron);
  pave(X,-15.61,3.892,43.19,7.256,A,apron);
  pave(X,-15.61,7.256,7.89,47.301,A,apron);
  // The red strip, shooting lanes, target wall and two rear benches are supplied by practiceFields.
  pave(X,7.89,7.256,39.005,47.39,GX+.009,0xa6cf73,'plotGrass',4.86);
  pave(X,33.15,44.359,42.828,47.59,A,apron);
  pave(X,7.816,47.39,33.172,49.036,A,apron);
  pave(X,38.969,7.23,42.882,44.359,GX+.032,0xc8bfb3,'apron',4.136);
  for(let x of [5.392,7.451,38.544])pave(X,x,4.24,x+.438,47.278,A+.006,0xc4c3b8,'apron',3.639);
  for(let z of [4.162,6.512,47.411])pave(X,-12.854,z,38.922,z+.584,A+.009,0xd8d6ca,'apron',3.636);
  for(let x of [3.181,21.614,33.045]){
   pave(X,x,-8.396,x+1.237,-3.993,A+.005,0xb9b2a6,'apron',3.6);
  }
  for(let x of [14.037,46.805,78.622]){
   pave(X,x-4.29,-55.702,x+4.286,-9.757,A+.002,apron);
   pave(X,x-2.41,-55.702,x+2.46,-3.62,A+.013,0xb0b0ad,'asphalt',4.95);
   for(const t of [-1,1])stripe(X,x+2.311*t,-55.159,x+2.311*t,-6.387,A+.018,0xdeb45c);
   for(let i=0;i<6;i++)stripe(X,x,-49.334+i*7.386,x,-46.888+i*7.386,A+.023,0xe8c777);
  }
  pave(X,42.537,3.898,62.782,5.958,GX+.026,apron);
  pave(X,62.601,3.891,70.427,44.353,GX+.021,0xa2a29e,'asphalt',5.35);
  pave(X,62.539,4.089,63.268,44.671,GX+.034,0xb8b5ab,'apron',3.891);
  for(let i=0;i<13;i++){
   if(i===3||i===4)continue;
   const z=6.306+i*2.652;
   if(i===2||i===5){
    const a=i===2?1:-1;
    stripe(X,63.49,z+a*.108,68.912,z+a*.108,GX+.027,0xe8cb7a,.112);
    continue;
   }
   if(i===6||i===7)continue;
   stripe(X,63.44,z,68.92,z,GX+.025,0xe8dfc4,.108);
   stripe(X,68.92,z,68.92,z+.567,GX+.025,0xe8dfc4,.108);
  }
  for(const [x,z]of [[6.671,8.642],[6.764,25.202],[6.702,42.682],[36.86,43.736],[37.791,7.111],[35.37,-4.52],[88.782,-4.473]])
   lamp(X,x,z,A,3.914);
 });
 group(k,'XGarden',()=>{
  for(const [id,x,z] of highland){
   bed(X,x+6.273,z+1.261,A,3.091,2.058,{trees:[[0,0,7.05,0,.8]],clr:0x477134});
   if(id!==4)tree(X,x-10.516,z+1.253,A,7.592,1,.874);
   if(id===2||id===4)bench(X,x-4.143,z+2.426,A,2.217,PI,'欣园 · 楼下');
  }
  for(let x of [14.07,46.744,78.654]){
   for(let i=0;i<5;i++){
    const sign=i%2===0?1:-1,z=-15.58-i*8.484;
    tree(X,x+sign*3.617,z,A,5.591+k.rand()*2.545,i%2,.756);
    bed(X,x+sign*3.659,z,A,1.321,3.102,{clr:0x3c6533,flowers:i===0});
   }
  }
  for(let x of [10.6,19.746,26.7,34.623])tree(X,x,48.976,GX,6.685+k.rand()*2.136,0,.724);
  for(let z of [12.397,20.629,30.48,39.08,46.272]){
   tree(X,4.764,z,A,5.596+k.rand()*2.712,1,.727);
   hedge(X,4.734,z,A,1.201,3.948,.428,0x4d672e);
  }
  for(let z of [12.161,17.247,35.539,39.689])bench(X,8.196,z,A,2.298,-PI/2,'欣园 · 草坪');
  bed(X,37.58,8.172,A,2.112,2.556,{flowers:true,deep:.077});
  bed(X,36.461,42.688,A,3.9,2.612,{trees:[[.137,.128,6.773,0,.84]]});
  tree(X,54.239,47.965,GX,7.4,0,.77);
  bins(X,43.421,4.951,GX+.031,PI);
  bikes(X,44.09,-21.331,PI/2,411,7,A);
  bikes(X,82.61,-15.491,-PI/2,412,6,A);
  spot(X,'欣园草坪',9.825,41.789,GX+.033,42.18,19.061,GX+6.742,'景观','雁落社训练场的东侧小路通向餐厅。沿靶网外侧的砖路可以回到宿舍。');
  spot(X,'欣园1栋',88.492,-1.63,GX+.016,96.312,-8.694,GX+3.296,'宿舍');
  spot(X,'欣园宿舍区',41.141,-.354,GX+.015,75.61,-7.452,GX+3.975,'宿舍');
  route(X,'欣园草坪到宿舍',[24.021,35.424,GX+.048],[[34.088,35.432],[34.088,5.218],[34.074,-5.009],[32.487,-5.017]],A);
 });
}
export function joy(X){
 for(const data of highland)residence(X,data);
 support(X);precinct(X);
}
