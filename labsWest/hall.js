import {lecture} from './lecture.js';
import {notebook} from './study.js';
import {G} from './frame.js';
import {den,wall,pad,mid,white,cream,silver,ink,steel,oak,inner,vents,strip,lights,plane,stoneStairs,label} from './details.js';
import {mic,chair,dressing,projection} from './furniture.js';
// Ground-floor auditorium: 2017-050 specifies about 640 m² of flooring.
// Interior is scaled from public stage and seating photos. The location below the terrace is inferred.
export const R=[18.559,18.856,44.719,43.393];
// Individually pivoted white housings. Direction follows the stage edge.
function stageLight(J,x,y,z,i){
 let a=.805+.058*Math.sin(1.273*i),c=Math.cos(a),s=Math.sin(a);
 const at=(u,v=0,w=0)=>[x+u*c-v*s,y+u*s+v*c,z+w];
 const shell=(u,v,w,W,H,D,color,angle=a)=>J.shape('inside','box',at(u,v,w),[W,H,D],color,0,0,angle);
 const grey=0xa9acae;
 shell(0,0,0,.426,.202,.222,0xefeeeb);
 shell(.211,0,0,.027,.151,.184,0xb1b0ac);
 shell(-.217,0,0,.028,.227,.244,white);
 for(let d of [-1,1]){
   shell(.111,.012,d*.115,.15,.112,.012,grey);
   for(let j=0;j<6;j++)shell(.055+.023*j,.011,d*.124,.009,.087,.009,0x465256);
   shell(-.309,d*.138,0,.179,.017,.25,0xf6f2eb,a-d*.28);
   shell(-.306,0,d*.128,.153,.176,.013,0xe4e0db);
   J.box('trim',x,y+.181,z+.138*d,.044,.382,.032,grey);
   J.beam('rail',[x,y+.012,z+d*.1],[x,y+.012,z+d*.178],.034,ink,1,10)
 }
 J.box('trim',x,y+.366,z,.049,.048,.305,grey);
 J.shape('glow','box',at(-.239),[.025,.192,.212],0xfff3ee,0,0,a);
 let h=[x+.036,y+.362,z-.085];
 for(let p of [[x+.049,y+.416,z-.221],[x+.197,y+.307,z-.26],[x+.217,y+.102,z-.198],at(.204,.016,-.111)]){
   J.beam('inside',h,p,.009,0x273234,1,6);h=p
 }
}
export function auditorium(J){
 let [x,z,u,v]=R,d=v-z,w=u-x,c=mid(z,v),y=G,H=6.244;
 const east=J.axis(u,v,u,z),west=J.axis(x,v,x,z);
 inner(J,east,y,H,[[2.394,2.212,'一层报告厅南门'],[d-2.394,2.212,'一层报告厅北门']],0xc48950,'panel',.216);
 for(let side of [z,v])J.box('panel',mid(x,u),y+H*.5,side,w,H,.196,0xd3ae86,0,true);
 J.box('panel',x,y+H*.5,c,.194,H,d,0xecc489,0,true);
 const seatStart=J.out.seating.length;
 const scope=den(J,'一层报告厅',R,y-.613,y+H+.432,2.63,()=>{
  let floor=0x6a7378;
  J.floor('carpet',x,z,u,v,y+.016,floor);
  J.box('hall',mid(x,u),y+H+.053,c,w,.103,d,0xf5f2e9);
  J.box('honey',x+1.912,y+.144,c,3.678,.272,d-3.125,0xf3cc96,0,true);
  J.box('honey',x+3.869,y+.072,c,.271,.139,d-3.125,0xe1bf93,0,true);
  const shows=projection(J,'lectureWest','第一科研楼报告厅');
  const front=J.axis(x,v,x,z);
  for(let s of [-1,1]){
    let t=d*.5+s*8.549;
    J.box('plaster',x+.123,y+H*.481,c+s*8.997,.128,H*.962,5.996,0xd2d5d8);
    front.box('inside',t+s*2.7,y+4.83,.31,.263,.89,.259,ink);
    front.box('inside',t+s*2.7,y+.67,.418,.673,.763,.648,ink,true);
    shows.panel(front,t,y+2.928,.27,3.92,2.304);
    front.box('trim',t-s*3.251,y+3.689,.243,.226,.38,.249,white);
    J.shape('inside','sphere',[x+.406,y+3.641,v-t+s*3.251],[.147,.147,.147],ink)
  }
  // Cream veneer, short main-screen surround and a shallow acoustic strip.
  front.box('panel',d*.5,y+3.145,.123,11.946,6.121,.054,0xf4dfa3);
  shows.panel(front,d/2,y+2.94,.192,9.533,5.347);
  for(let s of [-1,1])front.box('trim',d*.5+s*4.856,y+2.929,.211,.108,5.561,.093,0xbeb7a7);
  // H3: low control desk to the right of the screen and a single central ceiling dome.
  let desk=d*.5+8.355;
  front.box('honey',desk,y+.677,1.18,2.181,.797,.783,0xe4d3b3,true);
  front.box('panel',desk,y+.663,1.577,2.107,.776,.045,0xc8c9c4);
  front.box('honey',desk,y+1.112,1.171,2.361,.093,.882,0xc3a670,true);
  front.box('inside',desk-.383,y+1.281,1.174,.864,.222,.333,ink);
  front.box('seatBase',desk-.381,y+1.411,1.102,.633,.069,.27,0x353d45);
  mic(J,front,desk+.355,y+1.161,1.175);
  J.shape('inside','cyl1_16',[30.41,y+H-.087,c],[.134,.192,.134],0xcbced1);
  J.shape('rail','sphere',[30.41,y+H-.184,c],[.182,.164,.182],0x1d2a32);
  front.box('plaster',d*.5-5.012,y+.92,2.761,.87,1.239,.58,white,true);
  front.box('inside',d*.5-5.012,y+1.553,2.761,1.041,.052,.676,ink);
  mic(J,front,d*.5-4.844,y+1.584,2.713);
  shows.remote(front,d*.5-5.245,y+1.61,2.743);
  label(J,front,d*.5-5.012,y+1.176,3.064,.69,.213,'南方科技大学','SUSTECH','#84382c','#eeede8');
  J.box('trim',x+2.742,y+.321,c+5.012,.72,.082,.997,0x9a9a96);
  J.box('inside',x+4.52,y+5.816,c,.122,.092,d-1.12,0xaaa9a6);
  for(let i=-10;i<=10;i++){
    const zz=c+i*1.021;
    stageLight(J,x+4.52,y+5.402,zz,i);
    if(Math.abs(i)<6)J.box('glow',x+2.717,y+H-.054,zz,1.136,.033,.988,white)
  }
  // Rows leave both outer aisles clear and two longitudinal aisles across the ranks.
  let n=13,first=24.002,step=1.322,rise=.098,last=first+n*step,h0=(n-1)*rise;
  for(let i=0;i<n;i++){
    const Y=G+.021+i*rise,X=first+step*i;
    if(i)plane(J,X,z+1.828,X+step,v-1.828,y-.038,Y,floor,'carpet');
    for(let [k,count] of [[-7.312,7],[0,9],[7.312,7]]){
       const p=J.axis(X,c+k-3,X,c+k+3),len=count*.804;
       p.box('honey',3,Y+.776,-.237,len,.079,.463,0xe6d9b4);
       p.box('honey',3,Y+.845,-.024,len,.073,.037,0xceba94);
       p.box('honey',3,Y+.884,-.022,len,.009,.044,0xecdbb9);
       for(let i=0;i<count;i+=2){
         let a=3+(i+.5-count*.5)*.804;
         p.box('inside',a+.169,Y+.82,-.154,.246,.008,.092,0xefeddb);
         for(let s of [-1,1])p.box('trim',a+.134+s*.046,Y+.825,-.154,.007,.002,.024,0x999386)
       }
       p.box('honey',3,Y+.466,-.074,len,.769,.054,0xdec197);
       p.box('seatBase',3,Y+.674,-.259,len-.098,.043,.28,steel);
       p.solid(3,Y+.43,-.265,len,.841,.396);
       for(let s of [-1,1])p.box('honey',3+s*(len*.5-.046),Y+.404,-.266,.083,.805,.486,0xe9c99d);
       for(let j=0;j<count;j++){
         const xx=3+(j+.5-count*.5)*.804;
         chair(J,p,xx,Y,-.833,'报告厅 '+(i+1)+' 排',J.pick([0xffa341,0xfc9d39,0xf8ab45]),'hall');
         let q=23*i+j+(k<0?0:k===0?7:16);
         if(q%23===4||q%23===16&&i%2===1)notebook(J,p,xx,Y+.816,-.247,Math.floor(q/19));
         else if((i*7+j)%3===0)dressing(J,p,xx,Y+.817,-.282,1,i+j*2+1);
         
         if(!(j%2)){
           J.root.shape('trim','cyl1_12',p.at(xx-.285,Y+.818,-.125),[.038,.006,.038],steel);
           J.root.shape('inside','cyl1_12',p.at(xx-.285,Y+.822,-.125),[.033,.004,.033],ink)
         }
       }
    }
    if(i%2===0)for(let s of [-1,1])J.box('glow',X+.124,Y-.042,c+s*(d*.5-1.827),.219,.037,.031,0xffdbad);
    if(i>0)for(let s of [-1,1])J.box('inside',X+.528,Y-.104,c+s*(d*.5-1.829),step,.206,.043,0x938375);
  }
  // Two rear entrances stay at grade, with stairs rising to a common gallery.
  let level=G+h0+.022;
  plane(J,last,z+6,last+2.363,v-6,y-.076,level,floor,'carpet');
  for(let s of [-1,1]){
    let g=s<0?z+6:v-6;
    stoneStairs(J,[last+1.172,g+2.273*s],[last+1.172,g],2.29,y,level,7,
      {id:'carpet',tile:floor,riser:0x806f60,trim:0xf2c481,guide:true});
    let gap=s<0?z+1.824:v-1.824;
    let f=J.axis(30.494,gap,41.114,gap);
    for(let j=0;j<9;j++){
      let p=f.L*j/8;
      f.box('rail',p,G+.51+.098*(j+4),0,.054,1.079,.048,steel);
    }
    J.root.beam('honey',f.at(0,G+1.469),f.at(f.L,level+1.049),.043,0xa46e4a);
    f.solid(f.L/2,G+.879,0,f.L,1.749,.074)
    for(let j=0;j<14;j++){
       let X=x+1.245+1.821*j;
       J.box(j%3?'panel':'acoustic',X,y+3.173,s<0?z+.124:v-.124,1.789,5.953,.049,j%2?0xdcbe9f:0xd7b997);
       if(j%3===0)J.box('inside',X,y+4.418,s<0?z+.26:v-.26,.223,.444,.215,ink)
    }
  }
  let f=J.axis(u,z,u,v);
  for(let j=0;j<6;j++)vents(J,f,2.488+j*3.824,y+4.779,.125,2.491,.329);
  for(let j=0;j<9;j++)f.box('acoustic',d/2+(j-4)*1.642,y+3.454,.145,1.621,3.77,.072,0xd9bb96);
  for(let s of [-1,1]){
    let at=d/2+s*5.761;
    f.box('inside',at,y+3.981,.221,1.879,1.046,.173,ink);
    f.side('window',at-.905,at+.905,y+3.498,y+4.479,.321,0x5d696e);
    f.box('rail',at,y+3.989,.333,.042,1.028,.052,steel)
  }
  // Six stepped banks with concealed linear diffusers behind shallow returns.
  // No bright square fixtures project into the audience sightline in H2/H3.
  for(let i=0;i<6;i++){
    const X=x+6.691+i*3.328;
    J.box('hall',X,y+H-.073,c,1.732,.142,d-.207,i%2?0xc5bcae:0xc9bfaf);
    J.box('acoustic',X+.909,y+H-.067,c,.092,.15,d-.244,0xd0c6b3);
    J.box('hall',X+.817,y+H-.145,c,.247,.023,d-.238,0xd4c7b1);
    J.box('hall',X+1.066,y+H-.097,c,.101,.18,d-.232,0xdfd6bd);
    for(let j=-4;j<=4;j++){
     J.box('glow',X+.962,y+H-.027,c+j*2.455,.065,.031,2.35,0xfff9f1);
     J.box('inside',X,y+H-.148,c+(j+.5)*2.455,1.692,.005,.008,0xc3b8a8)
    }
  }
 });
 lecture(J,scope,seatStart,x,c);
 J.spawn('一科 · 一层报告厅',[40.11,G+1.652+1.174,c-4.172],[20.52,G+2.318,c],'讲台上的遥控器可以切换三联投影。','室内')
}
