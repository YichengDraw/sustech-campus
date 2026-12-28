import {readers,ceiling} from './tyLife.js';
import {prepare} from './tySeats.js';
// 桃源之光 occupies a two-level volume at the west end of the G podium.
// The 3F/4F address, overall area, curved book wall, window counter,
// mezzanine, colourful play steps and furniture appear in references.
// The circulation plan joins them inside a measured map envelope. Its
// room partitions and vertical access remain a reconstruction.
import {frame} from '../gym/frame.js';
import {at,mix,contains} from '../center/kit.js';
import {autoGates} from './autogates.js';
import {shopLift} from './arcade.js';
import {bookLight} from './tyLight.js';
import {entry,windows,pavement} from './tyStreet.js';
import {cultural} from './tyForum.js';
import {greatHall} from './tyHall.js';
import {paperRooms} from './tyRoom.js';
import {loft} from './tyUpper.js';

const pi=Math.PI;
const shell='979983991';
export function bookPlan(city){
 const d=city.map.get(shell);if(!d)return null;
 const {k}=city;
 const f=frame(k,[-321.09,841.54],.38945),a=-21.332,b=35.64;
 const cut=(p,q)=>{
  const [u,v]=f.uv(p),[U,V]=f.uv(q);
  if(v*V<=0||Math.abs(V-v)>4.1||Math.max(u,U)<=a||Math.min(u,U)>=b)return [p,q];
  const left=Math.min(u,U),right=Math.max(u,U);
  if(left<a){const s=at(p,q,(a-u)/(U-u));return u<U?[p,s]:[s,q];}
  if(right>b){const s=at(p,q,(b-u)/(U-u));return u<U?[s,q]:[q,s];}
  return null;
 };
 // Piecewise linear projection of the north and south street walls.
 const south=x=>x<17.1132?mix(10.8851,11.6262,(x+24.2757)/41.3889):11.6262+(x-17.1132)*.000036;
 const north=x=>x<17.0035?mix(-25.7016,-24.1181,(x+24.9499)/41.9534):mix(-24.1181,-25.7637,(x-17.0035)/27.0558);
 const outer=f.q([[a,north(a)],[17.0035,-24.1181],[b,north(b)],[b,south(b)],[17.1132,11.6262],[a,south(a)]]);
 const inner=f.q([[a,-23.446],[b,-23.446],[b,11.038],[17.1132,11.038],[a,10.876]]);
 const lights=[];
 const level=[.063,4.926,9.178,13.386,17.925],base=0;
 function lamp(x,y,z,power=.769){lights.push([x,y,z,power]);}
 function route(tag,X,V,y,targets,Y=y){
  k.visits.push(['桃源之光 · '+tag,[...f.p(X,V),y],targets.map(q=>f.p(...q)),Y]);
 }
 function zone(tag,d=127){city.zone('桃源之光 · '+tag,f.origin,d);}
 function locate(x,y,z){
  if(x< -365||x> -264||z<782||z>873||y<k.ground+.12||y>k.ground+level[4]-.12)return null;
  const uv=f.uv([x,z]);
  if(y<k.ground+level[2])return (uv[0]>10.686&&uv[0]<29.34&&uv[1]>-2.44&&uv[1]<11.54)?lobby:null;
  return contains(inner,[x,z])?outer:null;
 }
 const lobby=f.rect(10.52,-2.53,29.51,11.74);
 return {id:'桃源之光',cut,a,b,north,south,inner,outer,lobby,level,base,f,k,city,lights,lamp,route,zone,locate,origin:f.origin,angle:f.a};
}
function circulation(t,autoDoors){
 const {city,f,k,zone,level,route,lamp}=t,[ground,mid,y,Y,top]=level;
 // Independent mezzanine circulation and descending street stair.
 const core=f.rect(22.729,-.691,27.498,6.861);
 const pits=[13.112,16.635].map((x,j)=>shopLift(f,x,2.258,[ground,y,Y],0,'桃源之光 · '+(j+1)+'号客梯',['1F 临街入口','3F 书馆','4F 图书馆'],2.612,2.531));
 const voids=[core,...pits];
 const entryGate=frame(k,f.p(19.615,11.2063),f.a);
 autoDoors.push(...autoGates(city,entryGate,[0],ground,'桃源之光 · 临街感应门'));
 zone('楼梯与前厅',129);
 const main=0xf1eee6,tile=0xc4bdb0;
 f.deck(10.637,-2.379,29.27,11.626,ground,tile,'tyTile',.244,[],{cast:false});
 // Mid-landing at commercial level. Only the public stair landing is open.
 f.deck(10.637,-2.379,29.27,11.626,mid,0xe5ded0,'tyTile',.251,voids,{cast:true,under:0xe3dfd6,side:'tyMatte'});
 f.wall(10.66,-2.327,10.66,11.537,ground,y,.151,main,'tyMatte');
 f.wall(29.197,-2.327,29.197,11.537,ground,y,.151,main,'tyMatte');
 f.wall(10.646,-2.294,29.195,-2.294,ground,y,.163,main,'tyMatte');
 f.wall(10.696,3.738,18.627,3.738,mid,y,.135,main,'tyMatte');
 f.wall(18.57,-2.303,18.57,3.782,mid,y,.135,main,'tyMatte');
 const stair=(name,g,h)=>{
  const m=mix(g,h,.5),x=23.85,X=26.369,w=2.107;
  f.stairs(x,6.904,x,1.179,w,g,m,{count:15,stone:0xb1aa9f,stairsMat:'tyTile',glass:true});
  f.stairs(X,1.179,X,6.904,w,m,h,{count:15,stone:0xb1aa9f,stairsMat:'tyTile',glass:true});
  f.deck(22.742,-.681,27.485,1.197,m,tile,'tyTile',.251);
  f.rail(22.818,-.601,27.419,-.601,m,1.146,{glass:true});
  for(const u of [22.801,27.419])f.rail(u,-.658,u,1.144,m,1.133,{glass:true});
  for(let i=0;i<3;i++){
   // Wall-mounted strips follow the stair. Keep them clear of the user's
   // head when entering either landing or passing underneath the stair.
   const z=2.118+i*1.779;
   for(const s of [-1,1]){
    const u=s<0?22.774:27.452,frac=(z-1.179)/5.725;
    const a=s<0?mix(m,g,frac):mix(m,h,frac);
    f.ctr(u,a+.321,z,.071,.089,.467,0xfff4df,'tyLamp');
    lamp(u-s*.136,a+.347,z,.174);
   }
  }
  f.ctr(25.111,m+1.882,-.672,4.121,.071,.196,0x5c635a,'tyMetal');
  f.ctr(25.111,m+1.846,-.593,4.078,.067,.094,0xffe5be,'tyLamp');
  lamp(25.111,m+1.782,-.442,.772);
  f.ctr(25.11,m+1.86,-.736,4.841,1.467,.097,0xe6e3dc,'tyMatte');
  route(name+'上',x,7.952,g,[[x,.341],[X,.341],[X,7.963]],h);
  route(name+'下',X,7.951,h,[[X,.341],[x,.341],[x,7.951]],g);
 };
 for(let i=0;i<3;i++)stair(['街口','商业层','服务点'][i],level[i],level[i+1]);
 // Small rails guard the stair slab void on the long and short sides.
 for(const h of [mid,y,Y]){
  f.rail(22.694,-.711,27.512,-.711,h,1.126,{glass:true});
  for(const x of [22.717,27.491])f.rail(x,-.69,x,6.86,h,1.102,{glass:true});
  if(h===Y)f.rail(22.784,6.861,25.036,6.861,h,1.104,{glass:true});
 }
 // Continuous stone jamb and cove strip at the lifts, kept out of the pits.
 for(const h of [ground,y,Y]){
  for(const u of [11.444,14.879,18.307])f.ctr(u,h+1.455,2.258,.699,2.91,2.534,0xaa9f87,'tyTile',0,true,true);
  f.ctr(14.877,h+1.498,.872,7.463,2.984,.268,0xc2b597,'tyWood',0,true,true);
  f.ctr(14.874,h+3.041,3.813,7.59,.142,.549,0x5e4b38,'tyWood');
  f.ctr(14.874,h+2.967,3.905,7.46,.037,.161,0xffdeb0,'tyLamp');
  for(let i=0;i<4;i++)lamp(11.995+i*1.905,h+2.832,3.947,.411);
 }
 route('街口到客梯',19.612,16.519,ground,[[19.613,9.455],[13.112,6.920],[13.112,4.798]]);
 route('下楼到街口',26.366,8.316,ground,[[19.61,8.514],[19.61,16.981]],0);
 route('门厅到楼梯',19.614,14.674,ground,[[19.61,8.66],[23.85,8.015]]);
 route('书馆到电梯',6.132,5.968,y,[[13.11,5.959],[16.634,4.813]]);
 route('图书馆到电梯',19.522,5.937,Y,[[13.117,5.779],[13.117,4.982]]);
 t.pits=voids;
}
function floors(t){
 const {k,f,zone,level,inner,outer,pits}=t,[,,y,Y,top]=level;
 zone('楼面',175);
 // A rectangular loft opening lets daylight reach the lower reading area.
 const atrium=f.rect(-18.958,-21.655,7.668,8.634);
 k.slab(inner,y,.275,0xcfaa89,'tyBoards',pits,{uv:.35,side:'tyMatte',edge:0xe6e0d4,under:0xe2dfd7});
 k.slab(inner,Y,.275,0xc6a085,'tyBoards',[...pits,atrium],{uv:.35,side:'tyMatte',edge:0xf9f5eb,under:0xe7e3dc});
 k.slab(outer,top-.199,.139,0xedede8,'tyMatte',[],{edge:0xe8e5df,under:0xf8f7f2,side:'tyMatte',collision:false,cast:true});
 for(const h of [y,Y]){
  const nw=inner.slice(0,2),sw=inner.slice(2,5);
  const strips=[[...outer.slice(0,3),...nw.reverse()],[...outer.slice(3,6),...sw.reverse()]];
  for(const p of strips)k.slab(p,h-.003,.091,0xd0aa89,'tyBoards',[],{uv:.35,side:'tyMatte'});
 }
 for(const u of [t.a+.02,t.b-.02])f.wall(u,t.north(u),u,t.south(u),y,top,.169,0xeae8df,'tyMatte');
 for(const v of [-21.602,8.643])f.rail(-18.992,v,7.711,v,Y,1.093,{glass:true});
 f.rail(-18.959,-21.634,-18.959,8.622,Y,1.103,{glass:true});
 f.rail(7.768,-21.634,7.768,-11.652,Y,1.103,{glass:true});
 f.rail(7.768,-8.641,7.768,8.622,Y,1.103,{glass:true});
}
export function bookBuild(city,t,autoDoors,raw){
 if(!t)return;
 t.mirror=bookLight(t,raw);
 prepare(t);
 circulation(t,autoDoors);
 floors(t);
 entry(t);
 pavement(t);
 windows(t);
 greatHall(t);
 paperRooms(t);
 cultural(t);
 loft(t);
 readers(t);ceiling(t);
 t.dispose=()=>t.mirror?.dispose?.();
 return t;
}
