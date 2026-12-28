// The three blocks across Liuxian Avenue use the public site plans filed for
// T506-0057, T506-0059 and CRED 129005. All measurements and earlier names
// used in the registration are documented under tanglang/README.md.
import {distance,at,edgeLoop,positive,p3,seedRand,rad,shift,yaw} from '../center/kit.js';
import {frame} from '../gym/frame.js';
import {faceFrame,planAngle,expand} from './highrise.js';
import {shade} from './mesh.js';
import {changes} from './changyuan.js';

const office=[
 ['1089048450',42,160.8,50.66],['1089048451',42,160.8,39.37],['1089048452',48,183.75,32.06]
];
const housing=[
 ['1089046414',56,169.45],['1089046415',56,175.45],['1089046416',57,178.45],
 ['1089046417',54,163.45],['1089046418',54,163.45],['1089046419',32,98.95],['1089046420',32,98.95],
 ['1089048853',54,180.45],['1089048854',54,180.45]
];
export const changyuanKeys=[...office,...housing,['1089048852'],['1089345930']].map(r=>r[0]);
const face=0x2a3e54,blue=0x304353,steel=0x667886,dark=0x17293b,glass=0x497697;
const satin=0x596675,brown=0x785e4c,warm=0x9b8270,onyx=0x485261;
const cw=ring=>positive(ring)?ring.slice().reverse():ring;
const datum=22.2,commercial=39.79-datum,roof=58.98-datum;
const deckN=40.36-datum,deckS=40.36-datum;
const shell=(city,l,b,t,n,mat,c,opt={})=>city.wall(l,b,t,n,mat,c,{close:false,...opt});
function row(city,a,b,bottom,top,n,m,c,r,o={}){
 city.edge(a,b,bottom,top,n,m,c,{repeat:r,...o});
}
function officeTower(city,[id,n,h,range],index){
 const k=city.k,d=city.map.get(id),f=frame(k,d.center,range*rad);
 const top=d.ground+h-datum-(index===2?3.28:1.626),b=roof+3.79;
 const g=city.near('御景峯 · '+(3-index)+' 座',d.center,309);
 const l=cw(f.q([[-18.2,-12.2],[18.2,-12.2],[18.2,-3.3],[16.7,-3.3],[16.7,3.3],[18.2,3.3],[18.2,12.2],[-18.2,12.2],[-18.2,3.3],[-16.7,3.3],[-16.7,-3.3],[-18.2,-3.3]]));
 city.include(id,top+.83,l);
 // A recessed sky lobby supports the projecting frame of the office floors.
 const core=f.rect(-13.32,-9.69,13.32,9.69);
 shell(city,core,roof-.031,b,1,19,blue,{pitch:3.51});
 for(let x of [-16.83,-9.1,0,9.1,16.83])for(let side of [-1,1]){
  city.box(f,x,(roof+b)*.5,side*10.78,.723,b-roof,.821,0xb2a9a2);
 }
 city.cap(l,b,dark,false);
 const floors=n-6,dlt=(top-b-.784)/floors;
 edgeLoop(l,(a,e,i)=>{
  const L=distance(a,e),main=L>30,m=main?8:L>8.2?2:1;
  const text=L<1.86?8:L<7.7?19:18;
  row(city,a,e,b,top-.784,floors,text,dark,m,{seed:index*26.176+i*3.187+1});
  city.pier(a,e,0,b-.039,top,.383,.398,face);
  if(text===18){
   const panels=main?4:1;
   for(let j=0;j<=panels;j++){
    const q=j/panels;
    city.pier(a,e,q,b-.043,top+.032,j===0||j===panels?.862:1.16,.526,dark);
    city.pier(a,e,q,b+.187,top-.184,.089,.637,steel,0,g);
   }
   for(let j=0;j<panels;j++){
    city.pier(a,e,(j+.5)/panels,b+.033,top-.293,.243,.207,blue);
    for(let offset of [.249,.751])city.pier(a,e,(j+offset)/panels,b+.045,top-.47,.109,.151,face,0,g);
   }
   for(let level=floors-2;level>0;level-=3){
    const y=b+level*dlt,mechanical=level===floors-17||level===floors-32;
    city.strip(a,e,y-.366,y+.536,.331,dark,.314);
    if(mechanical)city.strip(a,e,y+.573,y+1.911,.173,blue,.159);
    city.strip(a,e,y+.362,y+.408,.082,0x627581,.363,0,g);
   }
  }
  if(L>6.1)city.strip(a,e,top-.17,top-.097,.087,0xadceeb,.46,-.925);
 });
 city.band(l,b-.292,b+.336,.424,dark,.359);
 city.band(l,top-.798,top,.645,face,.502);
 city.cap(l,top-.525,0x81898a);
 city.roof(f,0,0,top-.522,index===2?10.32:15.83,7.77,0x787c80,2.106);
 if(index===2){
  // Public roof plan shows six square equipment wells on the tallest tower.
  for(const [x,z]of [[-14,-8],[-14,0],[-14,8],[-8,8],[4,8],[12.9,8]]){
   city.box(f,x,top+.022,z,4.132,.864,4.151,0xacb1b6);
   city.box(f,x,top+.479,z,3.68,.123,3.693,0x434f58);
   for(let j=-3;j<=3;j++)city.box(f,x+j*.484,top+.573,z,.057,.155,3.677,0x7f8788,0,g);
  }
 }
}
function house(city,[id,n,h],index){
 const k=city.k,d=city.map.get(id),f=frame(k,d.center,planAngle(d.footprint));
 const south=index>=7,deck=south?deckS:deckN;
 const top=d.ground+h-datum,b=deck+4.858,balcony=south?0x455263:0x434f60;
 const near=city.near('长源公馆 · '+(south?'南':'北'),south?[1178.1,58.9]:[1323,-92.76],310);
 const line=cw(d.footprint.map(p=>at(d.center,p,index===8?.922:.958)));
 const mid=line.map(p=>at(d.center,p,.861));
 city.include(id,top+1.077,line);
 shell(city,mid,deck-.026,b,1,19,dark,{pitch:3.13});
 city.cap(line,b,0x53606d,false);
 const crowns=index<5?1.47:1.085,increment=(top-b)/(n-2+crowns);
 const edge=top-increment*crowns;
 edgeLoop(line,(a,e,i)=>{
  const L=distance(a,e);
  if(L<.29)return;
  const p=at(a,e,.5),u=f.uv(p);
  const flank=(L>10.426&&L<14.993&&Math.min(Math.abs(u[0]),Math.abs(u[1]))<9.04);
  const broad=L>=14.99;
  const count=Math.max(2,Math.round(L/3.16));
  const bay=flank?22:broad?21:20;
  const timber=index>=3&&index<5?warm:index>=5&&index<7?0xaf9181:0x8f7565;
  const r=flank?.22:broad?.131:.118;
  // Lift shafts keep their warm metal skin and balcony screens. The crown
  // is a lighter glazed return above the last apartment floor.
  row(city,a,e,b,edge,n-2,bay,balcony,count);
  row(city,a,e,edge,top,crowns,20,steel,count,{collision:false});
  if(flank){
   city.strip(at(a,e,.067),at(a,e,.448),b+.241,edge-.16,.312,timber,.291);
   city.strip(at(a,e,.059),at(a,e,.077),b+.079,edge+.081,.246,onyx,.334);
   city.strip(at(a,e,.441),at(a,e,.463),b+.079,edge+.081,.246,onyx,.334);
  }else if(!broad&&L>7.34){
   city.strip(at(a,e,.042),at(a,e,.27),b+.059,edge-.127,.262,timber,.227);
   city.strip(at(a,e,.716),at(a,e,.955),b+.059,edge-.127,.262,timber,.227);
  }
  for(const side of [r,1-r]){
   city.pier(a,e,side,b+.036,edge,.356,.352,flank?brown:dark);
   city.pier(a,e,side,b+.036,edge,.088,.421,steel,0,near);
  }
  if(broad){
   const x=at(a,e,.251),X=at(a,e,.749);
   for(let q=1;q<n-2;q++){
    const y=b+increment*q;
    city.strip(x,X,y-.242,y+.055,.763,0x657381,.752,0,near);
    city.strip(x,X,y+.917,y+.968,.075,0x9cabb6,.732,0,near);
   }
  }
  city.pier(a,e,0,b,top,.289,.233,face);
  if(i%2===0||L>13.6){
   const foot=at(a,e,.087,-.469);
   city.strip(foot,at(a,e,.087+.687/L,-.469),deck,b,.651,0x51595c,.142);
  }
 });
 city.band(line,edge-.186,edge+.145,.153,onyx);
 city.band(line,top-.387,top+.105,.288,face);
 city.cap(line,top-.27,0x878881);
 if(!south&&index<5)city.band(line,top-.134,top-.064,.082,0xc9dae7,.318,-.374);
 city.roof(f,0,0,top-.27,6.721,5.31,timberColor(index),2.178);
}
function timberColor(i){return i>4?0x907e72:0x887c74}
function southTower(city){
 const d=city.map.get('1089048852'),f=frame(city.k,d.center,planAngle(d.footprint));
 const top=d.ground+177.85-datum,b=deckS+3.824;
 const l=cw(f.rect(-14.24,-14.23,14.24,14.23));
 city.include(d.k,top,l);
 shell(city,l.map(q=>at(d.center,q,.84)),deckS-.046,b,1,19,onyx);
 city.cap(l,b,0x79808a,false);
 shell(city,l,b,top,44,20,glass,{repeat:9});
 edgeLoop(l,(a,q,i)=>{
  city.pier(a,q,0,b,top,.425,.476,face);
  if(i%2===0){
   const x=at(a,q,.059),X=at(a,q,.952);
   for(let j=0;j<45;j++){
    const y=b+j*(top-b)/44;
    city.strip(x,X,y-.107,y+.127,.621,j%5===4?onyx:0x384d61,.612);
   }
   for(let j of [16,34]){
    const y=b+j*(top-b)/44;
    city.strip(at(a,q,.265),at(a,q,.836),y+.068,y+2.325,.153,dark,.11);
   }
  }
 });
 city.band(l,top-.187,top+.213,.316,dark);
 city.cap(l,top,0x77818a);
 city.roof(f,-2,0,top,8.44,7.545,0x6b7075,1.822);
}
function annex(city){
 const d=city.map.get('1089345930'),top=deckS+12.85;
 const a=cw(d.footprint.map(q=>at(d.center,q,.961)));
 city.include(d.k,top,a);
 shell(city,a,deckS-.037,top,3,5,0xe7e3d5,{pitch:3.04});
 for(let j=1;j<4;j++){
  const y=deckS+(top-deckS)*j/3;
  city.band(a,y-.435,y+.069,.512,j===2?0xd7ac6d:0xdad6c5);
 }
 city.cap(a,top,0xc7c6b4);
}
export function changyuan(city){
 changes(city);
 office.forEach((q,i)=>officeTower(city,q,i));
 housing.forEach((q,i)=>house(city,q,i));
 southTower(city);annex(city);
}
