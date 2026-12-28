import {porchRoof} from './portalReturn.js';
import {G,level} from './frame.js';
import {slot,well,shafts,spiralOpening,amberOpening,spine,spiral,dogleg} from './stairs.js';
import {ivory,steel,mid,cutwall,deck,rects,guard,glazing,column,grille,section,slats,lampArray,closedDoor} from './common.js';

function floorplan(k,N,j,art){
 const {axis,box,block,floor}=k;
 const A=shafts[N?'north':'south'],top=j===A.floors;
 const x=.086,u=top?(N?12.87:15.18):(N?23.68:23.516);
 const z=N?(top?12.544:40.66):136.26,v=N?(top?83.61:105.98):(top?180.93:192.86);
 const y=level(j),end=top?y+3.41:level(j+1),height=end-y;
 const passage=N?[82,88.48]:[154.87,161.46];
 const offTop=N?82.01:154.88,offBottom=N?88.47:161.45;
 const holes=[well(A)];
 if(j>1)holes.push(slot(A));
 if(j===3&&N)holes.push(spiralOpening);
 if(j===5&&!N)holes.push(amberOpening);
 if(j===2||j===3){
   holes.push([0,offTop,6.99,offBottom],[17.93,offTop,24,offBottom]);
   for(const [a,b] of [[x,6.99],[17.93,u]]){
     for(let s of [offTop,offBottom])guard(k,axis(a,s,b,s),y,1.18,'balcony');
     const xx=a===x?b:a;
     guard(k,axis(xx,offTop,xx,offBottom),y,1.18,'balcony');
     box('trim',xx,y-.435,mid(...passage),.16,.777,passage[1]-passage[0],0xacb1af)
   }
 }
 const area=[x,z,u,v];
 deck(k,area,y,holes,'marble',j===1?0xeacba5:0xf6eee2,.255,4.17);
 if(j===1){
   // Set the deck flush with the corner on each side of the public underpass.
   deck(k,N?[23.656,85.181,29.32,88.48]:[23.52,154.88,28.22,157.46],y,[],'marble',0xeacba5);
   deck(k,[N?-2.21:-.08,passage[0],.082,passage[1]],y,[],'pave',0xd4d2cb,.15)
 }
 if(!N&&!top){
   const east=j<=2?[[147.566-z,153.661-z,height]]:[];
   const gaps=j===1?[...east,[offTop-z,157.62-z,height]]:east;
   cutwall(k,axis(23.44,z,23.44,157.54),y,height,gaps,ivory,.165);
   if(j===1){
     block('plaster',28.18,153.74,28.35,157.38,y,end,ivory,true);
     block('plaster',23.54,153.742,28.34,154.93,y,end,ivory,true)
   }
 }
 if(N&&!top){
   cutwall(k,axis(23.59,85.18,23.59,v),y,height,j===1?[[0,offBottom-85.18,height]]:[],ivory,.18);
   if(j===1){
     block('plaster',29.23,85.21,29.42,88.49,y,end,ivory,true);
     block('plaster',23.56,88.41,29.44,88.56,y,end,ivory,true)
   }
 }
 if(N)block('plaster',x,z,u,z+.17,y,end,ivory,true);
 else block('plaster',x,v-.178,u,v,y,end,ivory,true);
 if(top){
   block('plaster',u-.171,z,u,v,y,end,ivory,true);
   if(N)block('plaster',x,v-.179,u,v,y,end,ivory,true)
 }
 if(j===1)groundFloor(k,N,art,y);
 else if(!top)upperFloor(k,N,j,y,art);
 if((j>3||top)&&j!==8){
   const f=N?axis(.16,88.85,11.01,88.85):axis(.16,153.47,11.01,153.47);
   if(!top||!N)f.box('plaster',5.395,height*.5+y,0,10.79,height,.18,0xf3eee5,true)
 }
 const suppress=[well(A),slot(A)];
 if(N&&j===3||!N&&j===5){
   const [x0,z0,x1,z1]=N?spiralOpening:amberOpening;
   const c=N?0xf1eee4:0xdc811f;
   for(let x of [x0,x1])box(N?'inside':'amber',x,y-.386,mid(z0,z1),.078,.787,z1-z0,c);
   for(let z of [z0,z1])box(N?'inside':'amber',mid(x0,x1),y-.386,z,x1-x0,.787,.078,c)
 }
 if(j===1||j===2){
   suppress.push([0,offTop,7.07,offBottom],[17.85,offTop,24,offBottom])
 }
 if(N&&j===2)suppress.push(spiralOpening);
 if(!N&&j===4)suppress.push(amberOpening);
 if(!(j===1||j===8&&!N)){
   const cy=top?end-.232:end-.682;
   for(let r of rects(area,suppress))block('hall',...r,cy,cy+.161,0xf5f1e8,true);
   section(k,A.name+'走廊照明 '+j,area,y,end,16.4,()=>{
     const zA=N?(top?12.988:41.52):137.46;
     const zB=top?v-.43:v-.95;
     const count=Math.max(2,Math.floor((zB-zA)/3.46));
     const xA=top?(N?11.47:12.7):13.56;
     if((N&&(j===2||j===3))||(!N&&(j===4||j===5))){
       slats(k,[10.575,zA,N?16.34:17.783,zB],cy-.18,{gapB:2.131,gapA:2.07,step:.177,h:.126,wood:0xdfbb90});
       for(let z=zA+.471;z<zB;z+=4.161){
         k.beam('hall',[13.076,cy-.184,z],[13.076,cy-.223,z],.224,0xd4cfc8,1,16);
         k.beam('inside',[13.076,cy-.224,z],[13.076,cy-.235,z],.194,0xe6e4dd,1,16);
         k.beam('glow',[15.077,cy-.189,z],[15.077,cy-.197,z],.087,0xfff7e7,1,12)
       }
       return
     }
     for(let i=0;i<count;i++){
       const t=(i+.4)/count,h=zA+(zB-zA)*t;
       box('glow',xA,cy-(N&&(j===5||j===8)?.171:.055),h,1.557,.041,.081,0xfff3de)
     }
     for(let h=zA;h<zB;h+=.246){
       const fill=top&&N&&h<74.19;
       const a=fill?(h<26.54?9.594:10.321):xA-(top?1.065:2.31);
       const b=fill?12.71:xA+(top?1.065:2.31);
       box('honey',(a+b)/2,cy-.098,h,b-a,.133,.089,0xe0b486)
     }
   })
 }
 const liftFront=A.z-A.dir*1.415;
 const a=N?74.035:171.785,b=N?79.032:176.987;
 block('plaster',6.033,a,7.254,b,y,end,ivory,true);
 block('plaster',7.262,N?a:174.432,10.18,N?76.37:b,y,end,ivory,true);
 block('plaster',10.151,a,10.277,b,y,end,ivory,true);
 for(let xEdge of [7.252,10.137]){
   box('trim',xEdge,mid(y,end),A.z-A.dir*1.28,.092,height,.087,0x949d9e)
 }
 let d=N?1:-1;
 const liftSign=axis(A.x-d*2, liftFront,A.x+d*2,liftFront);
 art.place(liftSign,2,y+2.972,1.376,.331,(N?'北楼 ':'南楼 ')+j+'F',N?'NORTH':'SOUTH',N?0:2);
 if(j>1&&j<top&&(!N&&j===8||j===3||j===5||j===7)){
    const hint=N?'→  连廊  ·  南楼':'←  连廊  ·  北楼';
    const f=N?axis(14.15,79.1,10.7,79.1):axis(10.7,171.75,14.15,171.75);
    art.place(f,1.74,y+2.93,2.29,.526,j===8?'813 报告厅  ·  812 会议室':hint,j===8?'AUDITORIUM   /   CONFERENCE':'SKY BRIDGE',0);
    for(let dx of [-.65,.65])f.box('trim',1.74+dx,y+3.51,.108,.032,.79,.028,steel)
 }
}
function upperFloor(k,N,j,y,art){
 const {box,block,axis}=k;
 const O=ivory,h=4.5;
 if(N){
   const closed=axis(10.5,73.38,10.5,40.72);
   const entries=j===5?[[7.826,9.494,2.53],[19.566,21.234,2.53]]:j===8?[[13.996,15.064,2.223],[18.222,20.234,2.538]]:[];
   cutwall(k,closed,y,h,entries,O);
   cutwall(k,axis(10.53,73.39,.08,73.39),y,h,[],O);
   const wall=axis(16.63,40.79,16.63,73.35),atrium=j===2||j===3;
   cutwall(k,wall,y,h,atrium?[[10.51,25.76,h]]:[],O);
   cutwall(k,axis(16.59,73.38,23.65,73.38),y,h,[],O);
   if(atrium)for(let z of [51.29,66.55])block('plaster',16.59,z-.072,23.65,z+.072,y,y+h,O,true);
   if(j>3)block('plaster',.423,88.96,10.92,105.56,y,y+h,0xf2ebdf,true);

   section(k,'北楼办公廊 '+j,[9.8,41,23.2,75],y,y+h,12,()=>{
     for(const f of [closed,wall])for(let z of [3.22,8.66,14.53,20.4,27.66,31.04]){
       if(f===closed&&(j===5&&z===8.66||(j===5||j===8)&&(z===14.53||z===20.4)))continue;
       if(f===wall&&atrium&&z>10.51&&z<25.76)continue;
       closedDoor(k,f,z,y,1.096,0xe0b380)
     }
     if(atrium&&j===3)lampArray(k,[17,51.46,23.1,66.3],level(j+1)-.68,2,5,false);
   });
 }else{
   if(j!==8){
     const wing=axis(10.55,153.42,10.55,136.66);
     cutwall(k,wing,y,h,[],O);
     section(k,'南楼西侧房门 '+j,[10.25,136.6,11.65,153.55],y,y+h,9,()=>{
       for(let t of [3.33,8.89,14.24])closedDoor(k,wing,t,y,1.12,0xd4ab77)
     })
   }
   const wing=axis(10.55,192.79,10.55,177.29);
   cutwall(k,wing,y,h,j===4?[[2.97,6.231,3.293]]:[],O);
   cutwall(k,axis(.18,177.29,10.62,177.29),y,h,[],O);
   if(j!==4&&j!==5&&j!==8){
     cutwall(k,axis(16.86,164.97,16.86,192.8),y,h,[],O);
     cutwall(k,axis(23.43,164.94,16.79,164.94),y,h,[],O);
   }
   section(k,'南楼办公廊 '+j,[9.81,161,23.3,192.82],y,y+h,14,()=>{
     for(let t of (j===4?[14.09]:[3.25,8.49,12.43]))closedDoor(k,wing,t,y,1.18,0xe1ae7a);
     if(j===5)lampArray(k,[17.1,166,23.1,191.9],level(j+1)-.68,2,8,false)
   });
 }
}
function groundFloor(k,N,art,y){
 const {box,block,axis}=k;
 const z0=N?82:154.87,z1=N?88.48:161.46;
 const opp=N?96.35:165.78;
 const t=level(2);
 // A three-storey void flanks the lower cross-gallery. The wide inner floor opens on both sides.
 const left=axis(-.03,z0,-.03,z1);
 porchRoof(k,left,opp-z0,N);
 box('trim',4.21,4.466,z1,8.66,.304,.166,0xabb4b6);
 for(const x of [0,17.85]){
   const X=x===0?7.02:23.72;
   box('matt',mid(x,X),14.62,mid(z0,z1),X-x,.342,z1-z0,0xbab4a9,0,true);
   slats(k,[x,z0,X,z1],14.277,{gapB:2.59,gapA:2.24,step:.219,wood:0xd1a268});
   for(const z of [z0,z1]){
     const body=z===z0?-.009:.009;
     box('pier',mid(x,X),10.166,z+body,X-x,8.68,.156,0xf1ece2,0,true)
   }
 }
 slats(k,[7.01,z0,17.9,z1],4.39,{step:.211,gapA:2.07,gapB:3.12,wood:0xca986d});
 slats(k,[0,z1,12.6,opp],4.352,{step:.185,gapA:2.13,gapB:2.83,wood:0xcf9f70});
 slats(k,[12.61,N?88.5:161.5,23.39,N?105.68:169.2],4.336,{step:.191,ax:'z',gapA:2.38,gapB:2.91});
 box('matt',12.44,5.124,mid(z0,z1),10.79,1.212,z1-z0,0xbab5aa,0,true);
 box('matt',6.29,5.11,mid(z1,opp),12.62,1.187,opp-z1,0xb9b9b5,0,true);
 box('matt',17.99,5.119,mid(z1,N?105.78:169.35),11.01,1.184,(N?105.78:169.35)-z1,0xbab6af,0,true);
 // Vertical grille at the deep edge of the mezzanine overhang.
 for(let z=z0+.05;z<z1;z+=.132){
   for(let x of [6.976,17.935])box('trim',x,4.999,z,.094,1.263,.022,0x9da6a6)
 }
 for(let z of [z0,z1]){
   const f=axis(0,z,7.02,z);
   if(z===z0){
     if(N){
       // Keep the lower stair run accessible from the atrium.
       cutwall(k,f,y,5.88,[[1.62,6.25,3.459]],ivory,.17)
     }else glazing(k,f,y,5.68,[],1.56)
   }
 }
 if(N){
   // Northern collaboration room ends just before the main circulation core.
   block('plaster',.425,40.72,3.94,73.53,y,t,0xe4ddcf,true);
   block('plaster',.42,96.35,10.13,105.54,y,t,ivory,true);
   cutwall(k,axis(10.04,96.36,10.04,88.94),y,5.89,[],ivory,.164);
   grille(k,axis(10.04,96.36,10.04,88.94),3.36,y+2.87,.109,2.72,1.13);
   glazing(k,axis(5.244,88.623,5.244,96.295),y,4.354,[],1.272,0x949a94);
   glazing(k,axis(5.284,88.576,10.037,88.576),y,4.354,[],1.223,0x949a94);
   const office=axis(5.358,96.368,10.031,96.368);
   closedDoor(k,office,2.123,y,1.588,0xddbc99);
   box('honey',6.603,y+.466,91.617,1.49,.921,3.394,0xcaa27d);
   box('marble',6.589,y+.966,91.633,1.554,.093,3.43,ivory);
   for(let x of [10.08,19.17])column(k,x,89.24,y,4.52,.472);
   for(let z of [95.75,102.31])column(k,20.18,z,y,4.55,.467);
   for(let r of rects([.09,73.43,23.61,82.05],[well(shafts.north),slot(shafts.north)]))block('hall',...r,5.53,5.802,ivory,true);
   lampArray(k,[6.6,73.66,23.42,81.81],5.51,5,3);
   block('plaster',23.15,82.2,23.43,84.05,11.01,12.45,ivory)
 }else{
   block('plaster',.415,136.92,6.62,151.283,y,t,0xddd5c7,true);
   block('plaster',.425,177.34,10.62,192.41,y,t,ivory,true);
   for(let x of [6.64,15.58])column(k,x,162.66,y,4.62,.493);
   block('plaster',6.51,151.28,6.684,154.723,y,t,ivory,true);
   const bay=axis(.383,151.292,6.503,151.292);
   closedDoor(k,bay,3.524,y,1.644,0xe0ad74);
   lampArray(k,[.55,151.424,6.376,154.536],4.442,2,1,false);
   for(let z of [141.41,150.46])column(k,10.31,z,y,4.51,.487);
   // South canopy and lit reception area beside the lift.
   slats(k,[6.7,136.55,23.46,154.81],4.539,{ax:'z',step:.237,gapA:2.64,gapB:3.14});
   block('matt',6.7,136.46,23.41,154.88,4.757,5.67,0xbfb5a3,true);
   for(let r of rects([.16,166,23.4,192.75],[well(shafts.south),slot(shafts.south)]))
      block('hall',...r,4.555,4.821,ivory,true);
   lampArray(k,[10.53,166.52,23.1,192.33],4.53,4,8);
   const f=axis(10.72,192.23,10.72,177.41);
   for(let t of [2.35,7.5,11.86])closedDoor(k,f,t,y,1.44,0xcf9860);
   // Keep the east return of the south hall open to its long gallery.
   const e=axis(6.6,154.74,6.6,136.57);
   grille(k,e,4.9,y+2.87,.119,3.45,1.19);
   art.place(e,11.063,y+1.67,4.27,.994,'工学院  ·  南楼','COLLEGE OF ENGINEERING    /    SOUTH',1)
 }
}
function entrance(k,N,art,doors){
 const xc=N?17.17:16.53,sgn=N?1:-1,zc=N?105.843:136.555-.00953*xc;
 const f=k.axis(xc-2.188*sgn,zc,xc+2.188*sgn,zc);
 doors.pair(f,2.188,2.634,N?'北楼入口':'南楼入口',false,G);
 glazing(k,f,G,3.585,[[.871,3.505,2.716]],1.45);
 art.emblem(f,2.188,3.96,2.819,.604,N,false,.219);
 for(let side of [-1,1])f.box('pier',2.188+side*2.218,1.8,.071,.113,3.59,.421,0xf3ebde);
 f.box('pier',2.188,3.48,.047,4.49,.142,.35,0xf4eddf);
 f.box('pave',2.188,.027,1.07,4.54,.084,2.41,0xede9de);
}
export function floors(k,art,doors){
 for(let N of [true,false]){
   for(let j=1;j<=(N?10:9);j++)floorplan(k,N,j,art);
   entrance(k,N,art,doors);spine(k,N?'north':'south')
 }
 section(k,'酒红旋梯',[16.2,54.1,23.6,62.4],level(2),level(3),41.16,()=>spiral(k));
 section(k,'橙色折返梯',[15.5,171,23.4,187.45],level(4),level(5),37,()=>dogleg(k,shafts.amber,4,true));
 art.emblem(k.axis(88.54,307.46,100.4,293.16),5.716,26.701,10.816,2.175,false,false,.089);
 art.emblem(k.axis(23.52,157.44,105.85,155.03),49.35,30.535,3.102,10.438,false,true,.156);
 art.emblem(k.axis(124.2,19.82,124.2,0),8.56,36.572,9.87,2.08,true,false,.089);
 k.spawn('工学院南楼西厅',[-4.21,1.652,158.16],[12.57,3.55,158.12],'穿过木格栅下的架空层，右转可乘电梯前往八楼。','建筑');
 k.spawn('工学院北楼中庭',[3.07,1.728,85.46],[17.58,3.12,84.13],'通高的架空层把大学路和庭院连在一起。','建筑');
 k.spawn('工学院北楼旋梯',[16.63,level(2)+1.66,65.32],[19.79,level(2)+3.16,57.32],'沿酒红色旋梯可从二楼走上三楼。','室内');
 k.spawn('工学院南楼橙梯',[15.04,level(4)+1.66,187.9],[20.16,level(4)+2.78,180.32],'两层通高的窗边有一部黄色折返梯。','室内')
}
