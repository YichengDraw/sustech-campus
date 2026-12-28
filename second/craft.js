import {turn} from './common.js';
import {upper as y,hallEast as E} from './frame.js';

// Design School photograph, shelves at the glazed partition, sloping concrete
// brace and the clear aisle on the printer side of the shared benches.
export const stations=[[37.741,34.408,1.928],[39.794,32.921,2.064],[37.903,37.204,1.837],[40.318,36.711,1.868]];
const steel=0xb9bcba,shoe=0x282d2c;
export function workshopBench(k,x,z,w){
 const f=turn(k,x,z,0),L=w*.5;
 const top=0x514d4a;
 for(let q of [-1,1]){
   f.box('inside',q*L*.5,y+.731,0,L-.003,.039,1.144,top);
   f.box('honey',q*L*.5,y+.73,0,L-.006,.033,1.15,0xb8844a);
   f.box('metal',q*L*.5,y+.677,0,L-.086,.066,1.021,steel);
   for(let s of [-1,1]){
    const X=q*(L-.059),Z=s*.514;
    f.box('metal',X,y+.367,Z,.044,.674,.045,steel);
    f.box('edge',X,y+.019,Z,.045,.035,.046,shoe);
    f.box('honey',q*L*.5,y+.731,s*.575,L-.003,.032,.009,0xbb8a50);
    f.box('metal',q*L*.5,y+.67,Z,L-.073,.058,.035,steel);
    f.box('metal',q*.033,y+.357,Z,.044,.682,.043,steel);
    f.box('edge',q*.033,y+.016,Z,.042,.033,.044,shoe)
   }
 }
 f.box('edge',0,y+.749,0,.004,.007,1.145,0x322c27);
 for(let dx of [-L+.061,-.033,.033,L-.061])for(let s of [-1,1])k.shadow(x+dx,z+s*.514,y,.16,.153,0);
 f.solid(0,y+.375,0,w,.75,1.147);
 return f
}
export function workshopChair(k,x,z,a,color){
 const f=turn(k,x,z,a);
 const rod=(p,q,r=.0101,c=0x999b94)=>k.beam('metal',p,q,r,c,1,7);
 for(let s of [-1,1]){
   const X=s*.216,q=(v,h)=>f.at(X,y+h,v);
   // Thin continuous steel runners with small black plastic shoes
   rod(q(-.176,.017),q(.174,.017));rod(q(-.203,.045),q(-.174,.017));
   rod(q(-.203,.045),q(-.164,.408));rod(q(.174,.017),q(.202,.045));rod(q(.202,.045),q(.164,.409));
   rod(q(-.164,.408),q(.164,.409));
   rod(q(.164,.409),q(.186,.561));rod(q(.186,.561),q(.226,.754));
   for(let t of [-1,1])f.box('edge',X,y+.014,t*.141,.027,.027,.069,shoe);
 }
 for(let t of [-1,1])rod(f.at(-.219,y+.413,t*.156),f.at(.219,y+.413,t*.156),.013);
 k.shape('inside','cushion',f.at(0,y+.439,0),[.47,.041,.428],color,a,.027);
 // Thermoformed back, shallow curved return and radiused upper corners.
 function p(i,j){
   let u=i/8*2-1,v=j/5;
   const width=.239-.011*Math.cos(v*Math.PI*2)-(j===5?.014:0);
   return f.at(u*width,y+.503+.297*v-(v>.92?.029:.005)*u**6,.196+.047*v-.045*u*u-.009*Math.sin(v*Math.PI))
 }
 for(let i=0;i<8;i++){
   for(let j=0;j<5;j++){
     k.face('moulded',p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),color,[i/8,j/5,(i+1)/8,j/5,(i+1)/8,(j+1)/5,i/8,(j+1)/5])
   }
   for(let j of [0,5])k.beam('inside',p(i,j),p(i+1,j),.0058,color,1,7)
 }
 f.solid(0,y+.36,.062,.462,.755,.414);
 k.seat(x,y+.452,z,-a,'工坊座位');k.shadow(x,z,y,.742,.749,a);
}
export function glazing(k){
 const {box,shape,axis,beam}=k;
 const wall=axis(36.054,38.744,36.054,32.981);
 // Small, almost closed aluminium Venetian blinds on the inside of the glass.
 for(let i=0;i<84;i++){
   const cy=y+.306+.0329*i;
   shape('metal','box',wall.at(2.856,cy,-.041),[5.698,.0043,.042],0x8b9387,wall.a,.998)
 }
 for(let i=0;i<8;i++){
   wall.box('edge',.039+.803*i,y+1.688,.019,.021,2.817,.019,0xe7ebe4);
   wall.box('edge',.079+.803*i,y+1.688,.017,.003,2.817,.007,0x555c56)
 }
 wall.box('edge',2.847,y+1.087,.027,5.69,.067,.007,0x4d7771);
 wall.box('edge',2.847,y+1.035,.031,5.69,.012,.009,0xdcb450);
 for(let z of [30.541,31.695,35.609,37.178]){
   const x=E(z)-.452;
   for(let dz of [-.011,.011])box('edge',x,y+1.755,z+dz,.027,3.39,.009,0x56667d,-.169)
 }
 for(let i=0;i<3;i++)shape('edge','box',[E(34.47)-.433,y+.87+i*.875,34.47],[.018,.008,8.461],0x475978,-.169);
 // Floor socket covers in the broad aisle and under the benches
 for(let [x,z] of [[40.592,34.598],[40.619,37.236],[37.821,34.602],[37.826,37.19]]){
   box('metal',x,y+.002,z,.148,.004,.131,0x956e41);
   box('edge',x+.011,y+.005,z-.004,.115,.003,.091,0xae935c);
   box('edge',x+.039,y+.007,z+.002,.031,.002,.048,0x403830)
 }
 // Shelving, four rows of deep grey open-front archival trays.
 const f=turn(k,36.46,36.714,Math.PI/2),L=3.535,H=1.914;
 for(let j=0;j<=4;j++)f.box('honey',0,y+.022+(H-.044)*j/4,0,L,.032,.518,0x988467);
 for(let i=0;i<=6;i++){
   const X=(i-3)*L/6;
   f.box('honey',X,y+H/2,0,.038,H,.511,0xae977f);
   if(i===6)continue;
   for(let j=0;j<4;j++){
    let r=(11*i+13*j)%19;
    if(r===0||r===3)continue;
    const x=X+L/12,h=y+j*(H-.044)/4+.046;
    f.box('edge',x,h+.146,-.027,.524,.292,.444,[0x474948,0x353734,0x4d4b48][r%3]);
    f.box('edge',x,h+.278,.197,.542,.022,.035,0x777870);
    f.box('dark',x,h+.214,.196,.143,.042,.01,0x212724);
    if(r%6===1)f.box('edge',x-.115,h+.077,.2,.132,.065,.006,0xdbc69b)
   }
 }
 f.solid(0,y+.957,0,L,H,.524);
 for(let x of [36.204,40.812]){
   const z=38.104;
   beam('metal',[x,y+3.495,z],[x,y+3.341,z],.065,0xdeead7);
   k.shape('dark','cushion',[x,y+3.318,z],[.091,.077,.096],0x31342e)
 }
}

