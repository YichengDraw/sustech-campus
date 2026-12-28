import * as T from 'three';
import {PI,TAU,seedRand} from '../../center/kit.js';
import {texture} from '../../gym/frame.js';
// Slightly recessed steel pans with a different grain, sauce and garnish in
// each well. The relief is drawn once and shared by all three dining halls.
const colours=[
 [0xe08e28,0xad3023,0xeac35c,0xba2412,0x668035],
 [0x29502a,0x76a236,0x4a721a,0xb1c74c,0xb6a03b],
 [0x773c19,0xb86025,0x97321b,0x512912,0xd38b42],
 [0x87422d,0x568026,0xe45a2c,0x984622,0xa4461f],
 [0xbd9025,0xedc768,0xc9692a,0xdab56e,0x456d2c],
 [0xb55823,0x7d2c1c,0x62311a,0xc95625,0x719322],
 [0xeecc74,0x759944,0x87422e,0xae3621,0xd6b08b],
 [0xc9ab78,0xf7e0be,0xefdbc2,0xd6b685,0x9d6b40]
];
function counterAtlas(c,w,h){
 const rand=seedRand(914),span=w/4;
 const fill=n=>'#'+n.toString(16).padStart(6,'0');
 for(let j=0;j<8;j++){
  const x=j%4*span,y=(j>>2)*span,C=colours[j];
  c.save();c.translate(x,y);c.beginPath();c.rect(0,0,span,span);c.clip();
  c.fillStyle=fill(C[0]);c.fillRect(0,0,span,span);
  for(let k=0;k<346;k++){
   const cx=rand()*span,cy=rand()*span,t=rand()*TAU,rad=4+rand()*13;
   c.fillStyle='rgba(44,28,12,.56)';c.beginPath();c.ellipse(cx+2,cy+3,rad*.842,rad*1.36,t,0,TAU);c.fill();
   c.fillStyle=fill(C[Math.floor(rand()*5)]);
   c.beginPath();c.ellipse(cx,cy,rad*(.417+rand()*.439),rad*1.6,t,0,TAU);c.fill();
   c.fillStyle='rgba(255,236,175,.53)';c.beginPath();c.ellipse(cx,cy-3,rad*.113,rad*.821,t,0,TAU);c.fill();
  }
  c.restore();
 }
}
export function hotFood(q,y,w,index,kind){
 const {k}=q;
 // Cabinet light is already present in the baked room. Keep just the moving highlights.
 k.light(q.p(.013,k.rawBake?-.013:.222),y+1.768,k.rawBake?4.52:.253,2.88,0xffdfb4);
 if(k.rawBake)return;
 if(!k.mm.foodPan){
  const map=texture(1024,512,counterAtlas);
  k.mm.foodPan=new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.018,roughness:.346,metalness:.018,side:T.DoubleSide,emissiveMap:map,emissive:0xffecd2,emissiveIntensity:.178});
 }
 const rand=seedRand(978+index+kind*33),gw=(w-1.121)/5;
 for(let j=0;j<5;j++){
  const u=(j-2)*(w-.88)/5,r=(j+index*3+kind)%8,lo=u-gw*.5,hi=u+gw*.5;
  const uv=(x,z)=>[(r%4+x)/4,1-((r>>2)+z)/2],h=y+1.035;
  q.ctr(u,y+.987,-.254,gw+.042,.074,.354,0xb7bdbc,'steel');
  q.ctr(u,y+1.027,-.254,gw+.072,.018,.37,0xcdd2d2,'brushed');
  k.face([[lo,-.405],[lo,-.104],[hi,-.104],[hi,-.405]].map(([x,z])=>q.pt(x,h+.003,z)),0xffffff,'foodPan',[uv(.02,.02),uv(.02,.98),uv(.98,.98),uv(.98,.02)]);
  for(let i=0;i<12;i++){
   const a=lo+gw*((i%4)+.17+.63*rand())/4,b=-.406+(.21+Math.floor(i/4)+rand()*.589)*.091;
   const c=colours[r][Math.floor(rand()*5)];
   k.primitive('globe',q.p(a,b),h+.014,.089+.033*rand(),.046+.043*rand(),.067+.032*rand(),c,'read',rand()*PI);
  }
  if(j%2===index%2){
   k.primitive('smooth',q.p(u-.054,-.251),h+.049,.093,.027,.071,0xb8bdb7,'steel');
   q.beam(u-.031,h+.047,-.257,u+.078,h+.229,-.374,.009,0xb2baba,'steel');
  }
 }
 const c=kind?0xe7e4d6:0x6a6b57;
 q.ctr(0,y+1.41,-.524,w-.156,.89,.039,c,'read');
 q.ctr(0,y+1.62,-.431,w-.202,.043,.209,0x868b88,'alum');
 q.ctr(0,y+1.649,-.332,w-.203,.031,.026,0xa3a6a1,'steel');
 for(let s of [-1,1]){
  q.ctr(s*w*.362,y+1.47,-.42,.022,.706,.022,0x9fa6a6,'alum');
  for(let i=0;i<4;i++){
   const x=s*(w*.341-.138*i),h=1.662+rand()*.054;
   q.ctr(x,y+h,-.416,.105,.119,.112,i%2===0?0x804633:0x997448,'read');
   q.ctr(x,y+h+.074,-.412,.113,.029,.12,0xe0ddd4,'read');
  }
 }
 for(let i=0;i<2;i++){
  const x=(i-.5)*w*.174;
  q.ctr(x,y+1.365,-.482,.488,.294,.066,0xc8c6b6,'read');
  q.ctr(x,y+1.439,-.44,.444,.069,.021,0x315e5e,'read');
  q.sign(x-.21,-.418,x+.21,-.418,y+1.439,.053,i?'按需取餐':'排队取餐');
  for(let j=0;j<3;j++)q.ctr(x,y+1.281+.043*j,-.439,.241+.137*rand(),.014,.016,0x586d69,'read');
 }
 if(kind){
  q.ctr(0,y+1.521,-.094,w-.21,.029,.025,0x87918e,'alum');
  for(let s of [-1,1])q.ctr(s*w*.211,y+1.448,-.092,.021,.916,.023,0x869b95,'alum');
 }
}
