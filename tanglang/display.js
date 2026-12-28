// Repeating, locally designed displays. Each branch has its own shelf,
 // merchandise silhouettes and equipment. No shop or event logos are used.
import {PI,seedRand} from '../center/kit.js';
import {poster} from './retailLook.js';
const ochre=0xc58f4a,ivory=0xf3e9d3,umber=0x76482c,iron=0x383b42,bronze=0xad8c5d;
const tones=[0xd8b871,0x7eafa8,0x772e2a,0x7d8e49,0xb26742,0xdac9a6,0x374456,0x3e7173,0xb53d29,0xdf9975];
function shelf(g,mode){
 const rd=seedRand(1357+mode*3);
 const short=mode===2;
 const pick=()=>tones[Math.floor(rd()*tones.length)];
 const h=short?.97:1.311;
 g.box(0,h*.5,-.122,1.168,h,.083,mode?umber:iron,.38);
 for(let s of [-1,1])g.box(s*.568,h*.5,0,.043,h,.339,mode?ochre:iron,.386);
 const counts=short?3:4;
 for(let j=0;j<counts;j++){
  const y=.07+j*h/counts;
  g.box(0,y,0,1.176,.039,.33,ochre,.56);
  g.box(0,y-.019,.168,1.07,.023,.017,ivory,1.26);
  const n=mode===0?9:mode===1?6:4;
  for(let i=0;i<n;i++){
   const x=1.042*((i+.5)/n-.5);
   const H=mode===0?.192+.097*rd():.122+.066*rd();
   const w=(1.021/n)*(mode===0?.972:.803),side=.079+rd()*.042;
   const c=pick();
   if(short){
    g.bar([x,y+.017,.023],[x,y+.064,.023],.108,ivory,8,.523,true);
    g.bar([x,y+.065,.023],[x,y+H,.023],.081,c,8,.36,true);
    g.bar([x,y+H,.023],[x,y+H+.01,.023],.062,ochre,8,.4,true);
   }else{
    // Visible front, shaded side and top keep small shelves inexpensive.
    g.rect(x-w/2,y+.019,side,x+w/2,y+H,side,c,.54);
    g.rect(x+w/2,y+.021,side,x+w/2,y+H,-.047,c,.209);
    g.floor(x-w/2,y+H,-.028,x+w/2,side,ivory,.37);
    g.rect(x-w*.407,y+H*.75,side+.002,x+w*.412,y+H*.816,side+.002,ivory,.638);
    if(mode===1)g.box(x,y+H+.017,.028,w*.63,.036,.082,bronze,.286);
   }
  }
 }
 g.box(0,h,.017,1.168,.067,.366,mode===0?iron:ochre,.47);
}
function fashion(g){
 const colors=[0x6e8979,0xb44831,0xede2c5,0x264757,0x9b764e,0x603926];
 const rack=0x45413c;
 for(let s of [-1,1])g.box(.634*s,.781,-.147,.029,1.583,.029,rack,.416);
 g.box(0,1.583,-.14,1.327,.038,.038,rack,.433);
 g.box(0,.061,-.085,1.481,.137,.385,0xceba97,.46);
 for(let i=0;i<5;i++){
  const x=(i-2)*.233,z=i*.046-.146;
  const c=colors[i],H=.275+.049*(i%3);
  g.bar([x,1.57,-.14],[x,1.439,z],.014,rack,4,.42);
  for(let s of [-1,1]){
   g.bar([x,1.439,z],[x+s*.198,1.331,z],.014,bronze,4,.39);
   g.face([[x+s*.104,1.377,z],[x+s*.189,1.342,z],[x+s*.317,1.124,z+.036],[x+s*.219,1.058,z+.032]],c,.49);
  }
  g.face([[x-.184,.779-H,z+.044],[x+.174,.788-H,z+.064],[x+.187,1.327,z],[x+.089,1.379,z],[x-.087,1.376,z],[x-.18,1.332,z]],c,.504);
  g.quad(x,1.174,z+.052,.169,.035,ivory,.56);
  g.face([[x-.087,1.376,z+.014],[x+.089,1.377,z+.014],[x+.014,1.301,z+.017]],rack,.39);
 }
}
function produce(g){
 const rd=seedRand(1625);
 g.box(0,.356,0,1.334,.711,.453,0xb38453,.414);
 for(let i=-2;i<=2;i++){
  g.box(i*.252,.391,.226,.016,.629,.012,umber,.37);
 }
 for(let s of [-1,1]){
  g.box(s*.328,.738,0,.63,.099,.477,0x806442,.312);
  g.box(s*.328,.799,.227,.61,.08,.029,0xe2be8d,.431);
  const c=s<0?0xa5b351:0xe5a44b;
  for(let j=0;j<3;j++)for(let i=0;i<4;i++){
   const x=.33*s+(i-1.5)*.129+.02*rd(),z=(j-1)*.136,y=.852+.031*rd();
   g.bar([x,y-.055,z],[x,y+.044,z],.068,c,6,.536,true);
   g.bar([x,y+.043,z],[x,y+.051,z],.041,0x747a3a,5,.382,true);
  }
 }
}
function cups(g){
 const rd=seedRand(2218);
 g.box(0,.322,-.05,1.193,.642,.39,0x74523b,.439);
 g.box(0,.659,-.04,1.292,.063,.415,ivory,.67);
 for(let i=0;i<4;i++){
  const x=(i-1.5)*.283,h=.17+rd()*.159;
  g.bar([x,.691,-.018],[x,.691+h,-.018],.097,i%2?0xb08055:0x9eac75,8,.533,true);
  g.bar([x,.733,-.018],[x,.817,-.018],.098,0xf1efdf,8,.611);
  g.bar([x,.678+h,-.018],[x,.718+h,-.018],.102,ivory,8,.442,true);
  g.bar([x,.719+h,-.018],[x+.061,.885+h,-.018],.008,iron,5,.419);
 }
 for(let i=0;i<7;i++)g.box((i-3)*.162,.34,.158,.112,.533,.015,0xb58761,.382);
}
const styles=[4,4,0,3,1,2,2,1,3,5,1,5,2,2,4,4];
const decor=[g=>shelf(g,0),g=>shelf(g,1),g=>shelf(g,2),produce,cups,fashion];
export function dress(city,g,j,b,t,seed,count){
 const n=count||Math.max(1,Math.round(g.l/7.531)),w=g.l/n;
 const rd=seedRand(1593+seed*7+j*71);
 const {k}=g;
 for(let i=0;i<n;i++){
  const mid=(i+.5)*w-g.l*.5;
  const which=(seed+j*5+7*i)%16,h=t-b-.977;
  const x0=mid-w*.5+.141;
  const kind=styles[which];
  for(const s of [-1,1]){
   const x=mid+s*Math.max(1.47,w*.318),m=kind===5?1.194:.869+rd()*.249;
   city.instance('橱窗陈列'+kind,decor[kind],g,x,b+.28,-.459,m,1.045+(j%2)*.098,1.01,31);
   if(s===1&&i%4===1){
    g.ctr(x,b+h-.653,-.115,w*.123,1.107,.029,0xd7cab2,'galleryTrim');
    poster(k,g.p(x-w*.06,-.096),g.p(x+w*.06,-.096),b+h-1.176,b+h-.137,(j+i+seed)%8);
   }
   const u=mid+s*w*.31;
   g.ctr(u,b+h-.053,-.326,.271,.042,.233,ivory,'galleryLine');
  }
  // End-panel reveals behind the shop glass.
  const d=1.766;
  g.ctr(x0+.022,b+h*.5,-.943,.031,h,d,kind===5?0x3a3f42:0x9c765a,'galleryEdge');
  g.ctr(x0+w-.31,b+h*.5,-.943,.028,h,d,kind===5?0x484543:0x835f42,'galleryEdge');
  g.ctr(x0+.069,b+h-.167,-.971,.041,.043,d,ivory,'galleryLine');
  g.ctr(x0+w-.335,b+h-.167,-.971,.041,.043,d,ivory,'galleryLine');
 }
}
