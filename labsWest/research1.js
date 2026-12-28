import {junction} from './portico.js';
import {A,G,one,shaft} from './frame.js';
import {white,cream,ink,silver,steel,oak,red,mid,deck,guard,glassBay,plane,core,entry,inner,den,textureSheet,post,pad,closed,strip,lights,label,letters,vents} from './details.js';
import {reception,bowl,settee,lowDesk} from './furniture.js';
import {crossGalleries} from './galleries.js';
import {secondFloor} from './lounge.js';
import {atrium} from './atrium.js';
import {auditorium} from './hall.js';
const W=A.w,D=A.d,roof=one[5],H=one[1]-G,front=61.201,oxide=0x9c673f;
const footprint=[[0,D],[17.781,20.959],[17.781,0],[W,0],[W,D]];
export function cutWing(J,detail=true){
 for(let j=0;j<6;j++){
   let y=one[j],cap=j===5,holes=cap?[]:A.bank.map(d=>shaft(A,d));
   if(j&&j<5)holes.push(A.stairs);
   let finish=cap?'roof':'marble',c=cap?0xc6c2b7:0xe2e3db;
   if(j===0){
     deck(J,[17.781,0,W,D],y,holes,'marble',c);
     textureSheet(J,'一楼斜翼',[[0,D],[17.781,20.959],[17.781,D]],y-.269,y,c,'marble')
   }else{
     // Atrium perimeter biased to the surveyed oblique colonnade on the west.
     deck(J,[17.781,0,W,23.815],y,holes,finish,c);
     deck(J,[57.43,23.815,W,42.664],y,holes,finish,c);
     deck(J,[16.808,42.664,W,D],y,holes,finish,c);
     textureSheet(J,'西廊三角垫层',[[0,D],[17.781,20.959],[17.781,23.815],[23.276,23.815],[16.808,42.664],[16.808,D]],y-.267,y,c,finish);
     if(cap)textureSheet(J,'西北屋面',[[16.808,23.815],[23.276,23.815],[16.808,42.664]],y-.269,y,c,finish)
   }
 }
}
function officeBand(J,f,y,h,bays,gap=1.6){
 pad(J,f,0,f.L,y,h,0,0x555a5e,'plaster',.16);
 for(let i=0;i<bays;i++){
   let t=(i+.5)*f.L/bays;
   closed(J,f,t,y,1.047,.11,2.287,i%2?1:-1,0xa87b58);
   f.box('trim',t+.861,y+1.609,.098,.379,.151,.054,0x47565b);
   f.box('inside',t-.931,y+2.042,.094,.444,.101,.023,0x8e9697);
   let end=(i+1)*f.L/bays-.218;
   if(t+1.432<end)glassBay(J,f,t+1.348,end,y+.899,1.153,{glazing:'window',bar:ink,offset:.115,pitch:1.283,solid:false})
 }
}
function floors(J){
 secondFloor(J);crossGalleries(J);
 for(let i=0;i<5;i++){
   const y=one[i],h=one[i+1]-y;
   const center=J.axis(24.372,21.48,57.212,21.48),back=J.axis(57.212,44.909,15.109,44.909);
   const z0=i?21.48:17.186,z1=i?44.909:46.862;
   const a=J.axis(24.363,z0,57.212,z0),b=J.axis(57.212,z1,15.119,z1);
   const west=J.axis(4.281,65.919,i?21.638:17.934,21.727);
   const nr=J.axis(57.212,z0,57.212,1.303),sr=J.axis(57.212,65.289,57.212,z1);
   const sc=J.axis(15.103,z1,15.103,65.316),nc=J.axis(24.362,.419,24.362,z0);
   // Closed departmental areas preserve the public perimeter galleries and east service spine.
   for(let [q,n] of [[a,5],[b,6],[west,7],[nr,3],[sr,3],[sc,3],[nc,3]]){
    if(!i&&q===west){
       // Link the oblique west portico to the clear strip behind the auditorium.
       const at=q.L*(65.919-45.109)/(65.919-21.727),l=at-1.487,r=at+1.487;
       for(let [l0,r0] of [[0,l],[r,q.L]])pad(J,q,l0,r0,y,h,0,0x737877,'plaster',.184);
       pad(J,q,l,r,y+3.187,h-3.187,0,0x727876,'plaster',.183);
       for(let a of [l,r])q.box('trim',a,y+1.581,0,.064,3.165,.233,silver);
       q.box('trim',at,y+3.185,0,r-l,.055,.239,silver);
       label(J,q,at,y+3.484,.162,2.025,.374,'西 门','WEST EXIT');
       continue
    }
    if(!i&&(q===nr||q===a))continue;
    if(i===1&&[nr,sr,nc,sc].includes(q))continue;
    pad(J,q,0,q.L,y,h,0,0x64696b,'plaster',.184);
    if(i&&q!==sc&&q!==nc)for(let j=0;j<n;j++){
      let p=(j+.5)*q.L/n,left=p+1.102,right=(j+1)*q.L/n-.251;
      if(right>left+.08)glassBay(J,q,left,right,y+1.004,1.541,{offset:.117,glazing:'glass',bar:ink,tint:0x405667,solid:false})
    }
   }
   if(!i){
     pad(J,a,0,24.768,y,h,0,0x696c6c,'plaster',.184);
     const q=J.axis(49.129,z0,57.212,1.073);
     // VR 21 shows daylight at the foot of the stairs looking towards the north exit.
     pad(J,q,0,q.L,y,h,0,0x6b7074,'plaster',.182);
     glassBay(J,q,.154,q.L-.12,y+.28,2.486,{glazing:'glass',offset:.127,transom:2.102,bar:ink,solid:false});
     for(let i=0;i<4;i++)q.box('inside',i*q.L/4+.663,y+1.849,.204,.618,.187,.039,0x44585e);
     J.box('plaster',59.216,y+3.846,8.306,3.514,.099,14.591,white);
     for(let j=0;j<4;j++)strip(J,59.269,y+3.774,2.124+j*3.844,1.04,.202);
     J.floor('carpet',58.25,.167,61.217,1.676,G+.015,0x526365);
     bowl(J,53.61,G,13.077,1.783)
   }
   for(let [l,r] of [[26.793,26.915],[29.546,29.661],[32.292,32.404],[35.036,35.183]]){
      J.box('pier',62.566,y+h*.5,mid(l,r),2.913,h,r-l,0xcccac5,0,true)
   }
   for(let z of [26.827,35.129])J.box('pier',60.818,y+h*.5,z,.772,h,.128,0xdbdad6,0,true);
   J.box('plaster',40.74,y+h*.5,1.072,33.078,h,.13,cream,0,true);
   J.box('plaster',36.144,y+h*.5,65.273,42.236,h,.127,cream,0,true);
   let y0=i===0?-.81:y-.519,y1=y+h+.379;
   den(J,'一科 '+(i+1)+' 层内廊',[10,0,W,D],y0,y1,14,()=>{
     for(let [f,n] of [[a,5],[b,6],[west,7],[nr,3],[sr,3],[sc,3],[nc,3]]){
       if(!i&&f===nr)continue;
       if(i===1&&[nr,sr,nc,sc].includes(f))continue;
       for(let j=0;j<n;j++){
         if(!i&&((f===a&&j>=3)||(f===west&&j===3)))continue;
         let m=f.L*(j+.5)/n;
         closed(J,f,m,y,1.07,.14,2.39,j%2?1:-1,j%2?0x915d39:0x986e4b);
         f.box('trim',m+.911,y+1.664,.121,.452,.142,.056,ink);
         let l=m+1.212,r=(j+1)*f.L/n-.186;
         if(r-l>.613){
           f.box('inside',mid(l,r),y+1.786,.125,r-l,1.256,.073,0x36494e);
           glassBay(J,f,l,r,y+1.183,1.218,{offset:.181,glazing:'window',pitch:1.22,bar:ink,solid:false})
         }
       }
     }
     let H=y+(i?Math.min(3.34,h-.396):3.786);
     for(let [x,z,u,v] of [[24.48,z0,57.212,z0+(i?2.297:1.447)],[15.101,z1-2.197,57.212,z1],[57.311,i?1.691:15.643,60.692,65.319],[21.434,2.172,24.19,i?20.948:16.967]]){
       J.box('plaster',mid(x,u),H+.046,mid(z,v),u-x,.084,v-z,0xdddeda);
       if(i){
         const along=(u-x)>(v-z),count=Math.max(1,Math.round(Math.max(u-x,v-z)/4.77));
         for(let j=0;j<count;j++){
           const a=(j+.5)/count;
           strip(J,along?x+(u-x)*a:mid(x,u),H-.031,along?mid(z,v):z+(v-z)*a,along?.913:.113,along?.113:.913,(i+j)%5===0)
         }
       }else lights(J,x,z,u,v,H-.032,4.282,4.29,.885,.149)
     }
     J.block('plaster',60.692,26.896,61.234,35.037,H+.004,H+.088,0xe8e7e2);
     for(let z of [28.23,30.98,33.72])strip(J,60.641,H-.064,z,.144,1.173);
     if(i>0){
       let X=60.463;
       for(let [l,r] of [[.354,13.639],[22.733,26.807],[35.136,35.953],[44.9,66.083]]){
         let f=J.axis(X,l,X,r);
         pad(J,f,0,r-l,y,h,0,white,'plaster',.153);
         for(let z=l+2.78;z<r-.594;z+=5.457)closed(J,f,z-l,y,1.174,.126)
       }
       if(i===1)return; // P-01 lounge and east meeting room have their own layout.
       let f=J.axis(X,36.053,X,44.867);
       entry(J,f,y,3.306,[[1.918,1.818,null]]);
       J.box('honey',62.948,y+.711,40.911,1.304,.097,4.385,0xb88f5e,0,true);
       J.box('inside',62.948,y+.382,40.911,.703,.761,3.942,ink,0,true);
       for(let j=0;j<5;j++)for(let s of [1,-1]){
         let x=62.948+1.21*s,z=39.253+j*.811;
         J.shape('fabric','cushion',[x,y+.413,z],[.454,.101,.526],0x565d61);
         J.shape('fabric','cushion',[x+s*.171,y+.599,z],[.089,.572,.52],0x5d5f5b);
         J.box('inside',x,y+.228,z,.101,.434,.097,ink);
         J.seat(x,y+.465,z,-s*Math.PI*.5,'东侧会议席')
       }
       for(let x of [8.36,12.894])for(let z of [56.811,62.326]){
          let p=x+(z===56.811?.83:0);
          if(x>10&&z<58)continue;
          J.shape('honey','cyl1_24',[p,y+.732,z],[.561,.066,.561],oak);
          J.shape('rail','cyl1_12',[p,y+.37,z],[.057,.735,.057],steel);
          J.collision(p,y+.362,z,.942,.748,.937);
          for(let j=0;j<3;j++){
             let t=j*2*Math.PI/3,X=p+.858*Math.sin(t),Z=z+.858*Math.cos(t);
             J.shape('inside','cyl1_12',[X,y+.237,Z],[.202,.441,.202],0x52646b);
             J.seat(X,y+.46,Z,-t,'西廊茶座')
          }
       }
     }
   })
 }
}
function frontage(J){
 const f=J.axis(W,D,W,0);
 // Two jamb columns triangulated from 168/3,169/3 and 170/3. 2022 tour.
 const grid=[.456,5.491,10.659,15.916,21.073,25.673,30.517,35.33,40.24,45.15,50.192,55.378,60.43,65.94],n=grid.length-1;
 let l=G+5.74,R=roof+1.12;
 for(let i=0;i<=n;i++){
   let at=grid[i];
   post(J,W-.649,at,G,l-G,.995,.944,false)
 }
 junction(J,W,6.145,35.499,.849);
 // The bays used to sit behind a continuous concrete wall. Make the reveals real,
 // keeping one full-width collision plane and the original sequence of panes.
 const openings=[[0,2.323],[11.355,15.391],[23.89,27.713],[39.064,44.166],[46.181,49.822],[57.264,66.4]];
 const panel=(a,b,lo,hi)=>pad(J,f,a,b,lo,hi-lo,-.392,0xf6f6ed,'pier',.741,false);
 let start=0;
 for(const [a,b] of openings){
   panel(start,a,l,R);
   let sill=l;
   for(let i=1;i<5;i++){
     const y=one[i]+.539;
     panel(a,b,sill,y);
     glassBay(J,f,a,b,y,3.216,{bar:0x454143,glazing:'glass',offset:-.146,tint:0x507078,pitch:1.231,solid:false,transom:2.46});
     sill=y+3.216;
   }
   panel(a,b,sill,R);
   start=b
 }
 panel(start,D,l,R);
 f.solid(D/2,mid(l,R),-.392,D,R-l,.741);
 // Brown-red horizontal aluminium fins, stepped around the illuminated characters.
 let bar=0x775e63;
 for(let i=0;i<34;i++){
   let y=l+1.352+.636*i,swatch=J.tint(bar,.9+.115*J.rnd());
   let chunks=i===3||i===4?[[0,25.214],[64.732,D]]:[[0,D]];
   for(let [a,b] of chunks){
     f.box('blade',mid(a,b),y,.196,b-a,.149,.091,swatch);
     f.box('trim',mid(a,b),y+.081,.207,b-a,.014,.109,0xa2908c);
     f.box('trim',mid(a,b),y-.081,.204,b-a,.015,.108,0x6f5f59)
   }
 }
 for(let i=0;i<=24;i++)f.box('steel',.146+i*(D-.292)/24,mid(l+1.155,R),.04,.065,R-l-1.157,.222,0x847a77);
 for(let j=0;j<7;j++){
   const p=3.097+9.694*j;
   f.box('inside',p,l+.979,-.032,1.43,.256,.174,0x73746d);
   for(let d=0;d<7;d++)f.box('trim',p,l+.879+d*.032,.063,1.364,.018,.028,0xbbbcb3);
 }
 for(let a of [25.232,64.711])for(let h of [3.27,3.91]){
   f.box('steel',a,l+h,.351,.048,.117,.124,0x87817a);
   f.box('trim',a,l+h,.422,.042,.045,.017,0x66625b)
 }
 for(let j=0;j<=12;j++)f.box('trim',D*j/12,mid(l,R),-.018,.012,R-l,.018,0xa9a7a3);
 pad(J,f,25.212,64.733,l+2.761,1.594,.057,0xeeeee6,'pier',.189,false);
 const characters='第一科研楼';
 for(let i=0;i<characters.length;i++)
   letters(J,f,26.166+2.887*i,l+3.572,.354,2.26,2.08,characters[i],'#18393e','',true);
 letters(J,f,52.139,l+3.545,.354,24.792,1.906,'RESEARCH BUILDING 1','#16393b');
 pad(J,f,0,D,l,1.02,-.432,white,'pier',.866,false);
 J.box('soffit',W-2.146,l+.051,D/2,4.269,.151,D,0xb39989);
 // Recessed tobacco-orange lobby wall between the two front porticos.
 const gate=J.axis(front,45.15,front,35.33);
 entry(J,gate,G,l-G-.748,[[2.455,2.563,'第一科研楼正门南扇'],[7.365,2.563,'第一科研楼正门北扇']],{pitch:1.315,weight:.074,tint:0x3e4b49,bar:0x263737});
 pad(J,gate,0,9.82,l-.752,.778,.063,oxide,'plaster',.239,false);
 for(let [x,z,u,v] of [[front,D,front,45.157],[front,35.33,62.16,35.33],[62.16,35.33,62.16,.19],[62.16,.19,64.8,.19]]){
   let q=J.axis(x,z,u,v);
   pad(J,q,0,q.L,G,l-G,0,oxide,'plaster',.211);
   if(q.L>4)for(let j=4.835;j<q.L-2.38;j+=11.084){
     const east=x>61.9&&u>61.9;
     let k=east&&j>13?17.83:Math.max(1.624,j);
     glassBay(J,q,k-1.475,k+1.479,G+.074,l-G-.084,{bar:ink,glazing:'glass',offset:.143,tint:0x50646c,solid:false});
     if((east&&j>13)||x===front&&z===D&&j>13){
       const mark=east?'A3':'A1';
       const uv=J.materials.sticker('研究楼-'+mark,135,68,(c,w,h)=>{
         c.fillStyle='#8b9591';c.fillRect(0,0,w,h);c.fillStyle='#273639';c.textAlign='center';
         c.font='bold 18px sans-serif';c.fillText('第一科研楼',w/2,19);
         c.font='9px Arial';c.fillText('RESEARCH BUILDING 1',w/2,31);
         c.font='bold 27px Arial';c.fillText(mark,w/2,60)
       });
       q.side('sign',k-.463,k+.463,2.742,3.214,.216,0x8d9390,uv);
       q.box('steel',k,3.298,.154,2.95,.062,.111,ink)
     }
   }
 }
 let sign=J.axis(61.225,45.15,61.225,35.33);
 for(const m of [2.455,7.365]){
   const uv=J.materials.sticker('科研一楼玻璃门',197,51,(c,w,h)=>{
     c.fillStyle='#9da4a1';c.fillRect(0,0,w,h);c.fillStyle='#172828';c.textAlign='center';
     c.font='bold 23px sans-serif';c.fillText('第一科研楼',w/2,25);
     c.font='bold 11px Arial';c.fillText('RESEARCH BUILDING 1',w/2,43)
   });
   sign.side('sign',m-.787,m+.787,G+2.931,G+3.32,.076,0x686d70,uv)
 }
 for(let i=1;i<=n;i++)strip(J,63.37,l-.092,mid(grid[i-1],grid[i]),1.512,.127,false)
}
function otherSides(J){
 let a=J.axis(0,D,W,D),b=J.axis(W,0,17.781,0),c=J.axis(17.781,0,17.781,20.959),d=J.axis(17.781,20.959,0,D);
 for(let [f,n] of [[a,12],[b,9],[c,4],[d,9]]){
   let ground=f===a?5.394:6.061;
   // The portico stays at its photographed head height; the deeper spandrel masks the slab.
   pad(J,f,0,f.L,G+ground-.011,one[1]-(f===a?1.341:.532)-G-ground+.024,-.22,white,'pier',.435);
   pad(J,f,0,f.L,roof-.249,1.473,-.221,white,'pier',.462);
   if(f===a){
     pad(J,f,0,17.325,G,ground,0,cream);
     pad(J,f,17.325,56.683,G,ground,-.96,oxide,'plaster');
     for(let i=0;i<7;i++)glassBay(J,f,18.197+i*5.53,21.28+i*5.53,G+.698,3.071,{glazing:'glass',bar:ink,offset:-.774,solid:false});
     entry(J,J.axis(56.683,D,W,D),G,ground,[[1.985,2.03,'第一科研楼南门']],{tint:0x456972});
     for(let i=0;i<9;i++)post(J,Math.min(65.08,16.21+i*6.13),D-.424,G,ground,.758,.713,false);
     for(let i=1;i<5;i++){
       let y=one[i];
       pad(J,f,0,f.L,y-1.341,1.8,-.217,white,'pier',.467);
       pad(J,f,0,f.L,y+.411,.622,-.172,0xe6e2d7,'pier',.38);
       pad(J,f,i===1?15.097:0,58.979,y+1.034,2.154,-1.013,cream,'plaster');
       glassBay(J,f,i===1?15.105:13.198,57.76,y+1.034,2.124,{glazing:'glass',pitch:1.468,bar:ink,tint:0x405768,offset:-.872,solid:false});
       f.box('trim',36.71,y+1.763,-.181,45.55,.038,.05,ink);
       for(let j=0;j<32;j++)f.box('steel',13.98+1.432*j,y+1.345,-.178,.038,.766,.04,steel);
       pad(J,f,0,i===1?4.664:12.892,y,4.502,-.194,white,'pier',.434);
       pad(J,f,62.097,W,y,4.501,-.19,white,'pier',.428)
     }
     glassBay(J,f,58.968,62.218,one[1]-.411,roof-one[1]+.366,{glazing:'glass',bar:silver,pitch:1.42,tint:0x65929d});
     for(let i=0;i<10;i++)f.box('trim',60.57,one[1]+.231+i*1.797,.054,3.21,.076,.118,steel)
   }else{
     if(f===d){
       let t=J.axis(17.781,20.959,0,D);
       let t0=f.L-3.425;
       const pt=(p)=>{let f0=t.at(p,0,0);return A.q(f0[0],f0[2])};
       pad(J,t,0,t0-1.275,G,ground,-.142,cream);
       pad(J,t,t0+1.275,t.L,G,ground,-.142,cream);
       entry(J,J.axis(...pt(t0-1.275),...pt(t0+1.275)),G,ground,[[1.275,2.04,'第一科研楼西门']]);
       letters(J,t,t0-4.478,G+4.413,.192,12.87,.747,'第一科研楼  RESEARCH BUILDING 1');
       for(let i=0;i<3;i++)closed(J,t,6.143+i*10.28,G,1.96,.027,3.041,1,0xc7914f)
     }else if(f===b)entry(J,b,G,ground,[[5.838,2.158,'第一科研楼北门']],{pitch:1.783,bar:ink});
     else pad(J,f,0,f.L,G,ground,-.218,white,'pier',.439);
     for(let i=1;i<5;i++){
       let y=one[i];
       pad(J,f,0,f.L,y-.532,4.534,-.393,0xdcdcd7,'pier',.322);
       for(let j=0;j<n;j++){
         let m=(j+.5)*f.L/n,bay=f.L/n;
         let slot=f===c?1.738:f===b?3.476:2.178;
         pad(J,f,m-bay/2,m-slot/2,y-.532,4.524,-.141,white,'pier',.29,false);
         pad(J,f,m+slot/2,m+bay/2,y-.532,4.524,-.141,white,'pier',.29,false);
         pad(J,f,m-slot/2,m+slot/2,y-.532,1.389,-.141,white,'pier',.29,false);
         pad(J,f,m-slot/2,m+slot/2,y+3.128,.873,-.141,white,'pier',.29,false);
         glassBay(J,f,m-slot/2,m+slot/2,y+.85,2.29,{glazing:'glass',pitch:1.073,transom:1.814,offset:-.157,tint:0x476a76,solid:false})
       }
     }
   }
 }
}
function lobby(J){
 den(J,'一科迎宾厅',[44.722,18.01,64.85,54.31],-.83,8.181,18,()=>{
   J.floor('carpet',58.861,35.879,61.108,44.657,G+.013,0x496068);
   reception(J,J.axis(57.414,52.85,57.414,46.88),3.09,G,4.041,'第一科研楼','RESEARCH BUILDING 1');
   bowl(J,57.716,G,45.963,1.77);
   bowl(J,60.445,G,35.871,1.628);
   settee(J,[52.273,45.918],[47.72,45.918],G,4,'门厅长椅',0x614b43);
   lowDesk(J,49.99,G,44.423,1.102,.638,false);
   lights(J,45.515,43.139,57.429,45.889,one[1]-.371,3.39,3.54,1.31,.231);
   for(let z of [22.947,42.811]){
     let f=J.axis(44.722,z,57.34,z);
     label(J,f,4.49,3.674,0,4.472,.436,z<30?'↑ 中庭交流平台       ← 报告厅':'← 一层报告厅       电梯 →');
     for(let X of [3.19,5.786])f.box('steel',X,4.939,0,.026,2.188,.03,ink)
   }
 });
 J.spawn('第一科研楼',[77.976,J.Y(77.976,42.006)+1.653,42.006],[62.51,4.668,39.168],'红棕横向遮阳百叶下的双扇玻璃门通往报告厅与中庭。')
}
export function research1(J){
 cutWing(J);frontage(J);otherSides(J);floors(J);core(J);
 lobby(J);atrium(J);auditorium(J)
}
