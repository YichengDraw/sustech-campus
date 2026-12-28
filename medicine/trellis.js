import {edging,monitor,planting,fanDeck} from './roofscapes.js';
import {PI,TAU} from '../science/kit.js';
import {A,B,W,D,core,bodies,oriented,points,bandTone,H,floor,court,platform,skyCourt,FL,post,ash,slate,teal,orange} from './frame.js';
import {edge,fillet,path,circ,rect,subdivide,surface,slab,side,middle} from './geometry.js';
import {panes} from './envelope.js';
import {plate} from './podium.js';
import {plane,stoneStairs,glassBay,group,wall} from '../academic/fabric.js';
import {portal,incline} from '../academic/corridors.js';
import {tree,grass,localLight,pole,tufts,edgeBench,lamp} from '../academic/landscape.js';
const offwhite=0xe5e7e5,white=0xf3f4f2,ceramic=0xd4d7d6,steel=0x777f7d;
export function glassRail(k,a,b,y,h=1.117,col=0x778280){
 const f=k.axis(...a,...b),w=f.L,n=Math.max(1,Math.round(w/1.435)),t=w/n;
 f.box('rail',w*.5,y+h,.012,w+.018,.055,.073,col);
 f.box('steel',w*.5,y+.089,.012,w,.094,.093,0x8b9699);
 f.side('window',0,w,y+.129,y+h-.022,0,0x92b2b7);
 for(let j=0;j<n;j++){
   const x=j*t;
   f.box('rail',x,y+h*.52,.022,.046,h-.121,.061,col);
   f.box('rail',x,y+.068,.019,.119,.136,.175,0xabb4b3)
 }
 f.solid(w*.5,y+.5*h,.011,w+.035,h,.095)
}
export function shapeExclusions(j,extra=.014){
 return bodies.filter(b=>b.lo<=j).map(b=>points(b.t,b.path.at(b.offset[j]+extra)))
}
export function exterior(k,ring,j,draw,exclude=[]){
 const hidden=shapeExclusions(j,.029).concat(exclude);
 for(let i=0;i<ring.length;i++){
  const p=ring[i],q=ring[(i+1)%ring.length];
  for(let [a,b] of subdivide(p,q,hidden))draw(a,b,i)
 }
}
function roofPavilion(k,art,doors,dir){
 const y=skyCourt,vs=dir>0?[[-6.34,16.956],[7.09,16.956],[4.087,29.46],[-3.77,29.46]]:
  [[-3.477,-27.113],[3.551,-27.113],[6.041,-16.482],[-5.846,-16.482]];
 const f=path(vs,1.49,9),h=y+4.097;
 const wing=dir>0?'中央电梯厅':'北梯厅';
 for(let e of f.edges){
  const front=e.i===2;
  const a=k.axis(...e.at(e.end),...e.at(e.start));
  if(front){
   const w=dir>0?2.525:3.979;
   if(dir>0)portal(k,a,a.L*.5,w,y,h-y,wing,doors,false,1);
   else {
     for(let i of [-1,1]){
      let u=i<0?0:a.L*.5+w*.5,v=i<0?a.L*.5-w*.5:a.L;
      a.box('backing',middle(u,v),middle(y,h),0,v-u,h-y,.25,white,true)
     }
     a.box('sealBay',a.L*.5,y+3.457,0,w,1.284,.251,post)
   }
   art.plate(a,a.L*.5,y+3.116,.172,2.018,.397,wing,dir>0?'LIFT':'STAIRS',true)
  }else if(e.i===0&&dir>0){
   const center=a.L*.5-.112,width=4.826;
   const l=center-width*.5,r=center+width*.5;
   for(let [a0,a1]of [[0,l],[r,a.L]]){
      a.box('backing',middle(a0,a1),middle(y,h),0,a1-a0,h-y,.264,white,true);
      a.box('steel',middle(a0,a1),y+.089,.133,a1-a0,.168,.018,0xc8ccc9)
   }
   panes(k,k.axis(...e.at(e.end-l),...e.at(e.end-r)),y,h,{real:true,cols:true,transom:.624,spacing:1.21});
   for(let u of [l-.444,r+.49]){
     a.box('steel',u,y+.641,.145,.137,.15,.038,0x838f90);
     a.box('strip',u,y+.639,.172,.105,.108,.029,0xf1ead5)
   }
  }else if(e.i===0||dir<0&&e.i===1){
    a.box('backing',a.L*.5,middle(y,h),0,a.L,h-y,.175,white,true)
  }else panes(k,a,y,h,{real:true,cols:true,transom:-1})
 }
 for(let arc of f.rounds)for(let i=0;i<arc.slices;i++){
  const a=arc.arc[i],b=arc.arc[i+1];
  const v=k.axis(b.x,b.z,a.x,a.z);
  if(dir<0&&(arc===f.rounds[0]||arc===f.rounds[1]))v.box('backing',v.L*.5,middle(y,h),0,v.L+.013,h-y,.159,white,true);
  else panes(k,v,y,h,{real:true,curved:true,mullions:i%3===0})
 }
 slab(k,f.at(.392),h+.862,[],{h:1.093,id:'shrub',tint:0x67951d,solid:false,wallTint:white,cover:true});
 fillet(k,f,[[.537,h-.231,offwhite],[.566,h-.179,white],[.566,h+.965,white],[.495,h+1.025,white],[.096,h+1.025,0xe8ebea],[.096,h+.856,ceramic]]);
 for(let x of [-1.94,1.95])k.box('glow',x,h-.324,dir*20.654,.071,.045,4.957,0xffefdb);
 k.box('steel',0,h+.972,dir*24.37,2.041,.311,1.298,0xb7b9b7);
 k.box('backing',0,h+1.14,dir*24.37,2.126,.053,1.345,white);
 if(dir<0)fanDeck(k,h);
}
function stripeGarden(k,p,r,y,far,i){
 const f=path(p,r,6);
 slab(k,f.at(0),y+.293,[],{id:far?'backing':'shrub',h:.32,tint:0x5c802b,wall:'backing',solid:!far});
 if(far)return;
 fillet(k,f,[[.021,y+.023,0xbdbfc1],[.021,y+.338,0xd2d4d5],[-.115,y+.338,0xe2e3dd],[-.115,y+.247,0x9b9c96]],'backing');
 edging(k,f,y,i)
}
export function garden(k,art,doors,cover,far){
 const y=skyCourt-.018;
 const beds=[
   [[-20.969,-8.51],[-17.339,-16.901],[-10.711,-17.582],[-8.847,-15.647],[-13.335,-8.269],[-16.841,-3.48],[-22.26,-2.51]],
   [[8.637,-14.518],[15.724,-17.226],[18.098,-10.34],[18.511,-1.178],[15.758,-2.19],[13.735,-8.147]],
   [[8.038,15.536],[13.471,11.844],[17.393,17.509],[13.512,25.172],[8.879,22.712]],
   [[-17.927,10.931],[-14.416,10.538],[-9.419,19.073],[-6.864,27.863],[-6.721,33.375],[-8.393,37.43]],
   [[-12.14,-26.949],[-9.564,-36.368],[-4.97,-41.953],[-4.127,-33.153],[-7.756,-24.141]],
   [[5.126,-40.418],[9.187,-35.976],[13.356,-27.389],[8.41,-23.353],[4.987,-33.873]]
 ];
 for(let i=0;i<beds.length;i++)stripeGarden(k,beds[i],.89,y,far,i);
 if(far)return;
 monitor(k);planting(k,y);
 exterior(k,cover,3,(a,b)=>{if(Math.hypot(...a)<65)glassRail(k,a,b,y+.028)});
 for(let s of [1,-1])roofPavilion(k,art,doors,s);
 for(let [x,z,a]of [[8.8,-16.644,.383],[-9.454,-20.158,-.53],[-4.139,32.131,-.393],[7.44,26.184,-1.89],[-2.214,46.779,0]]){
   edgeBench(k,x,z,2.739,y,a,0x97583a)
 }
 for(let j=0;j<20;j++){
   const a=j*TAU/20;
   const f=k.axis(Math.cos(a)*12.68,Math.sin(a)*12.68,Math.cos(a)*14.47,Math.sin(a)*14.47);
   f.box('sealBay',f.L*.5,y+.034,0,f.L,.009,.012,0xa7afac)
 }
 k.spawn('医学院 · 中央花园',[8.537,y+1.65,-12.762],[-.488,y+.356,1.597],'圆庭上方的花园平台连接四栋楼。北梯厅可下到首层，南侧电梯可到下沉花园。','庭院')
}
export function enclosure(k,art,doors,cover,lowerXY){
 const hole=(a,b,i)=>{
   const f=k.axis(...b,...a);
   if(f.L<.01)return;
   if(i===1||i===0)f.box('backing',f.L*.5,middle(court,FL),0,f.L+.015,FL-court,.208,0xe1e3e3,true);
   else panes(k,f,court,FL-.369,{real:true,cols:true})
 };
 exterior(k,lowerXY,0,hole);
 const omit=[rect(-14.8,49.85,13.6,57.817)];
 exterior(k,cover,1,(a,b)=>{
   const f=k.axis(...b,...a);
   if(f.L<.041)return;
   if(f.L>6&&Math.max(a[1],b[1])<-47){
      portal(k,f,f.L*.5,3.25,FL,H-.421,'中央北门',doors,false,1)
   }else if(f.L>6&&a[0]<-19&&b[0]<-19&&Math.max(a[1],b[1])>-1.951){
      const d=edge(b,a),u=Math.min(f.L-1.72,Math.max(1.722,d.byZ(-3.61)));
      portal(k,f,u,2.854,FL,H-.421,'林间步桥',doors,false,1)
   }else panes(k,f,FL,platform-.285,{real:true,cols:f.L>1.161,curved:f.L<.936})
 },omit);
 exterior(k,cover,2,(a,b)=>{
   const f=k.axis(...b,...a);
   if(f.L<.011)return;
   panes(k,f,platform-.37,skyCourt-.329,{real:true,cols:f.L>1.17,curved:f.L<.936});
   f.box('backing',f.L*.5,platform-.19,0,f.L+.007,.611,.323,0xe8ebea,true)
 },omit)
}
export function northSteps(k,art,doors){
 // Slightly overshoot the slab at the thresholds. The site rises toward the
 // eastern carriageway, with the southern street a storey beneath the lobby.
 const y=FL-.027;
 const fore=path([[36,-3.35],[78.45,-2.75],[84.68,1.29],[82.2,4.253],[39.3,4.253]],1.417,8).at(0);
 plate(k,fore,shapeExclusions(1,-.282),y,{id:'pave',h:.583,tint:0xdededa});
 stoneStairs(k,[57.47,17.128],[57.47,4.228],6.464,court,y,32,{guide:true,rail:[-3.106,3.106]});
 for(let [a,b]of [[[39.5,4.25],[54.27,4.25]],[[60.68,4.25],[81.81,4.25]],[[37.006,1.29],[39.53,4.24]]])glassRail(k,a,b,y);
 const opening=k.axis(52.1,-2.391,62.07,-2.22);
 art.plate(opening,5.128,y+3.361,.072,3.752,.666,'教学实验楼','TEACHING BUILDING',true,456,88);
 for(let x of [43,50,66,74]){
   k.beam('backing',[x,court-2,3.064],[x,y,3.064],.298,0xdddedd,1,16)
 }
 const north=oriented(k,W);
 plane(north,41.49,-3.759,62.16,.759,y-.42,y,0xe4e3df,'pave');
 plane(k,-6.12,-56.764,6.23,-48.721,y-.452,y,0xe8e7e3,'pave');
 const strips=[[-26.25,-6.15],[-53.83,-6.19],[-60.2,-1.466],[-60.2,1.423],[-54.82,1.397],[-27.41,1.21]];
 slab(k,[...strips].reverse(),y,[],{h:.353,tint:0xd8ddda,id:'pave'});
 for(let [a,b]of [[[ -27.98,-6.15],[-53.83,-6.19]],[[-53.83,-6.19],[-60.2,-1.466]],[[-60.2,1.422],[-27.89,1.17]]])glassRail(k,a,b,y);
 for(let x of [-39.3,-51.7]){
   k.beam('backing',[x,court,-1.56],[x,y,-1.56],.322,0xd2d4d5,1,14);
   k.out.colliders.push({center:k.world(x,y*.5,-1.56),cylinder:[y,.34]})
 }
 // Both deck edges and handrails share this miter at the change in direction.
 const joint=[[-84.22147,6.982,-4.21759],[-85.73853,6.982,-1.46041]];
 incline(k,[-60.106,-.03],[-84.98,-2.839],2.91,y,6.982,{height:.32,id:'pave',landing:joint});
 // Join the eastern verge of path 1281253370 along its slope. A square end
 // would put the inside handrail across the walking line for several metres.
 const landing=[[-103.08879,-27.00384],[-100.39455,-19.54556]].map(([x,z])=>[x,k.Y(x,z)+.113,z]);
 const h=(landing[0][1]+landing[1][1])*.5;
 incline(k,[-84.98,-2.839],[-104.41,-27.83],2.89,6.982,h,{height:.32,id:'pave',start:joint,landing});
 k.spawn('医学院 · 林间步桥',[-53.81,y+1.65,-1.416],[-71.492,y+2.124,-.371],'架空步桥越过楼西侧的道路，通往山坡步道。','连廊')
}
