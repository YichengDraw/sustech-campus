import {PI,TAU,rand} from '../science/kit.js';
import {A,stairA,atrium,lift,wing,hole,rect,stairHole,elevatorHole,white,railGrey,amber,hazard,ink,teal} from './frame.js';
import {edges,rail,stair,slab,stripLight} from './shellkit.js';

const lobby=22.211, threshold=-15.51;
const warm=0xcebaa3,silver=0xdcded8;
function wrap(k,f,lo,hi,green){
 const d=.729,w=f.L,n=Math.max(1,Math.ceil(w/3.19)),h=hi-lo;
 f.side('wrap',-.016,w+.016,lo,hi,d,green?0x269575:0xf2efe6,k.uv(Math.max(.13,w/3.211),h/3.16));
 for(let j=0;j<4;j++){
   const y=lo+j*h/3;
   f.box('trim',w/2,y,d+.068,w+.028,j===0?.169:.043,.055,j===0?hazard:0x79776e)
 }
 for(let i=0;i<n;i++){
   const a=w*i/n,b=w*(i+1)/n;
   f.box('trim',a,lo+h/2,d+.065,.049,h,.056,railGrey);
   if(b-a>1.16)k.beam('trim',f.at(a,lo+.068,d+.092),f.at(b,hi-.062,d+.092),.024,0x7c7d6c);
 }
}
function curtain(k,f,j,a,b,open,curve=false){
 const lo=A[j],top=A[j+1],width=b-a,m=(a+b)/2,band=j?silver:warm;
 const y=lo+(j?.723:.274),end=top-(j?.942:1.086);
 f.box('lintel',m,(y+lo)/2,.013,width+.019,y-lo,.342,band);
 f.box('lintel',m,(end+top)/2,.019,width+.033,top-end,.591,band);
 f.box('trim',m,top-.046,.207,width+.036,.092,.232,0xabaeab);
 f.box('trim',m,end-.019,.166,width+.023,.099,.471,0xcacdc9);
 f.box('trim',m,end+.08,.33,width+.032,.042,.098,0x5b6261);
 f.box('trim',m,y+.017,.044,width+.037,.112,.375,0x677778);
 if(width<.33)return;
 const count=curve?1:Math.max(1,Math.round(width/1.59));
 for(let i=0;i<count;i++){
    const x=a+width*i/count,X=a+width*(i+1)/count;
    const pane=k.pick([0x84acb8,0x8ea7ad,0x9ebabe,0x94acb4]);
    f.box('trim',x,(end+y)/2,.059,.064,end-y,.133,0x465959);
    if(!open){
      f.side('window',x,X,y,end,.026,pane);
      f.box('trim',(x+X)/2,end-.496,.074,X-x,.048,.095,0x51676d);
      if(!curve&&i%3===0){
        f.box('trim',(x+X)/2,end-.019,.066,X-x,.069,.099,0xd4d6d3);
        f.box('trim',x+.073,y+.933,.135,.025,.15,.061,0x7e8786)
      }
    }else{
      for(let n of [.55,1.063])f.box('trim',(x+X)/2,y+n,.02,X-x,.062,.054,n>.6?amber:hazard)
    }
    if(!curve&&i%2===0)f.box('trim',x,top-.536,.323,.012,.852,.009,0x8c857e);
 }
 if(!curve)f.box('trim',b,(end+y)/2,.059,.066,end-y,.133,0x465959);
 f.solid(m,(lo+top)*.5,0,width,top-lo,.259)
}
function entrance(k,f,u,primary){
 const {art,doors}=k;
 const y=A[0],w=primary?2.679:2.273,full=primary?6.677:5.365;
 const top=doors.pair(f,u,w,primary?'附楼南门':'附楼西侧门',false,y,-1),l=top+.683;
 for(let s of [-1,1]){
   const a=u+(w+.089)*.5*s,b=u+s*full/2;
   f.side('window',Math.min(a,b),Math.max(a,b),y,l,.0,0x83aab2);
   f.box('trim',b,(y+l)/2,.041,.117,l-y,.173,ink);
   f.solid((a+b)/2,(y+l)/2,.019,Math.abs(a-b),l-y,.126);
   f.box('trim',(a+b)/2,y+.114,.035,Math.abs(a-b),.152,.143,teal);
   f.box('trim',(a+b)/2,y+1.169,.035,Math.abs(a-b),.053,.154,0xb1c6c7);
   f.box('trim',(a+b)/2,y+1.229,.035,Math.abs(a-b),.018,.154,0x387e73)
 }
 f.side('window',u-w/2,u+w/2,top,l,0,0x7ca9ae);
 f.box('lintel',u,(A[1]+l)/2,.014,full,A[1]-l,.56,warm);
 f.box('trim',u,l-.038,.124,full+.09,.091,.36,0x535f60);
 const canopy=primary?2.363:1.818;
 f.box('lintel',u,l+.801,canopy*.5,full+.928,.283,canopy+.432,0xe2e2db);
 for(let i=0;i<12;i++)f.box('woodBoard',u,l+.641,.31+canopy*i/12,full+.81,.058,canopy/12-.015,0xc49868);
 for(let s of [-1,1]){
   const p=f.at(u+s*full*.344,l+.589,canopy*.69);
   stripLight(k,...p,1.156,f.a);k.pole(p[0],p[1]-.2,p[2],13.77,9.21)
 }
 art.place(f,u,l+.272,primary?4.329:2.88,.606,primary?'附属医院 · 西侧附楼':'附楼建设现场',primary?'ANNEX     /     UNDER CONSTRUCTION':'WEST ENTRANCE',0,.321);
 if(primary){
   art.place(f,u-2.372,y+1.801,1.16,.312,'施工区域','SITE WORKS',3,.094);
   f.box('trim',u+2.267,y+.564,.339,.582,1.116,.432,0x485d61,true);
   f.box('inside',u+2.267,y+1.222,.363,.421,.28,.21,0xced7d6);
   f.box('beacon',u+2.267,y+1.251,.47,.29,.066,.026,0x68d391)
 }
}
function perimeter(k,ring){
 const {under,far,art}=k;
 edges(k,ring,(f,i,p,q)=>{
   const [x,z]=p,[X,Z]=q;
   const south=Math.abs(Z-z)<.01&&z>-10;
   const west=Math.abs(x-X)<.01&&x<10;
   const unfinished=z<-30&&Z<-30;
   const curtainWall=x>35.86&&X>35.86||z<-38.8&&Z<-38.8;
   const curve=f.L<2.31,screen=curtainWall&&f.L>3;
   for(let j=0;j<2;j++){
     let g=j>0&&unfinished;
     if((south||west)&&j===0){
       const u=south?lobby-x:threshold-z;
       const d=(south?6.677:5.365)/2;
       curtain(k,f,j,0,u-d,false);curtain(k,f,j,u+d,f.L,false);
       entrance(k,f,u,south)
     }else curtain(k,f,j,0,f.L,g,curve);
     if(screen)wrap(k,f,A[j]+.066,A[j+1]+(j?.998:.037),j>0);
     under(far,()=>{
       f.side('lintel',0,f.L,A[j],A[j+1],0,j?0xe7e6df:warm);
       f.side('seal',0,f.L,A[j]+(j?.7:.27),A[j+1]-1,.021,screen?(j?0x298364:0xc6c7c2):0x567c89)
     });
   }
   const y=A[2];
   f.box('lintel',f.L/2,y+.274,.084,f.L+.043,.591,.296,silver);
   f.box('trim',f.L/2,y+.585,.074,f.L+.027,.053,.318,0xaab0ab);
   for(let [t,c] of [[.842,hazard],[1.136,amber]])f.box('trim',f.L/2,y+t,0,f.L+.048,.051,.046,c);
   const n=Math.max(1,Math.ceil(f.L/2.744));
   for(let i=0;i<n;i++)f.box('trim',i*f.L/n,y+.851,.02,.047,.625,.072,hazard);
   f.solid(f.L*.5,y+.573,0,f.L,1.146,.196);
   under(far,()=>f.side('lintel',0,f.L,y,y+.76,0,0xe2ddd5));
 });
}
function lightwell(k){
 const {art}=k;
 edges(k,hole(atrium),(f,i)=>{
   if(i===2){
     f.box('trim',f.L/2,A[0]+3.421,0,f.L,.182,.193,0x556664);
     art.place(k.axis(atrium[0],atrium[3],atrium[2],atrium[3]),f.L*.5,A[0]+3.419,2.38,.434,'内庭','COURTYARD',2,.138);
   }else{
     const n=4;
     for(let t=0;t<n;t++){
       let a=f.L*t/n,b=f.L*(t+1)/n;
       f.box('trim',a,(A[0]+A[1])/2,0,.069,A[1]-A[0],.166,0x526161);
       f.side('window',a,b,A[0],A[1]-.328,0,0x89acae)
     }
     f.solid(f.L/2,A[0]+2.136,0,f.L,4.275,.112)
   }
   for(let j of [1,2]){
     const [x,,z]=f.at(0,0),[X,,Z]=f.at(f.L,0);
     rail(k,x,z,X,Z,A[j],{guard:j===1,warn:j===2});
     f.box('lintel',f.L/2,A[j]-.375,0,f.L+.016,.738,.381,j===1?warm:silver);
     f.box('trim',f.L/2,A[j]-.584,.196,f.L+.034,.043,.054,0x687372)
   }
 });
}
function structure(k){
 const ring=wing();
 const stairs=hole(stairHole(stairA)),well=hole(elevatorHole(lift)),open=hole(atrium);
 slab(k,ring,[],A[0],'topping',0xc4c0b3,.249);
 slab(k,ring,[open,stairs,well],A[1],'topping',0xc6c4ba,.271);
 slab(k,ring,[open,stairs],A[2],'roof',0xcac7bd,.286);
 k.under(k.far,()=>slabFar(k,ring,A[2],0xbebdb8));
 const [u,v,w,d]=lift,[x,,z]=k.world(u,0,v);
 k.out.lifts=[{x,z,yaw:k.worldYaw(0),width:w,depth:d,label:'医院附楼施工梯',levels:A.slice(0,2).map(y=>y+k.elevation),interior:0xb5b4ae}];
 for(let j=0;j<2;j++){
   const lo=A[j],top=A[j+1];
   stair(k,stairA,lo,top,{publicLanding:j===0});
   for(let [x,z] of [[10.342,-11.766],[16.924,-11.766],[27.085,-11.766],[34.467,-11.766],
     [16.942,-26.655],[27.152,-26.655],[34.467,-26.655],[10.342,-35.385],[16.942,-35.385],[27.152,-35.385],
     [34.467,-19.77],[27.152,-19.77],[16.966,-19.77]]){
     k.box('raw',x,(top+lo)/2,z,.532,top-lo,.534,0xd1c9b8,0,true);
     k.box('trim',x,lo+.15,z,.563,.293,.556,0x657173);
     for(let m of [.811,.926])k.box('fascia',x,lo+m,z,.561,.074,.555,m>.9?amber:0x384a4f)
   }
   for(let z of [-35.385,-26.655,-19.77,-11.766]){
     const start=z===-19.77?16.916:9.36,stop=z===-35.385?31.108:36.329;
     if(z===-26.655){
       k.box('raw',13.97,top-.471,z,8.915,.583,.344,0xb9b8af);
       k.box('raw',31.261,top-.471,z,10.898,.583,.344,0xb9b8af);
     }else k.box('raw',(start+stop)/2,top-.471,z,stop-start,.583,.344,0xbdb9ad)
   }
   for(let x of [16.942,27.152])k.box('raw',x,top-.493,-23.573,.307,.575,28.844,0xbdbab1)
 }
 perimeter(k,ring);lightwell(k)
}
function slabFar(k,r,y,c){
 for(let i=1;i<r.length-1;i++)k.face('roof',[r[0][0],y,r[0][1]],[r[i][0],y,r[i][1]],[r[i+1][0],y,r[i+1][1]],[r[i+1][0],y,r[i+1][1]],c)
}
export function hospital(k){
 structure(k);
 k.spawn('附属医院 · 西侧附楼',[19.312,k.Y(19.312,-2.793)+1.658,-2.793],[23.151,3.221,-8.409],
    '两层附楼按公开建设资料估建。南侧是玻璃门，后侧局部保留脚手架。','建筑');
 k.spawn('医院附楼 · 内庭',[21.015,A[0]+1.657,-17.831],[23.212,2.708,-24.563],
    '楼板中间留出露天采光庭院，西侧楼梯可到二层。','室内')
}
