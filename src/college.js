import {T,D,V,col,H,PI,TAU,point,relative,rng,clamp,dst,addBox,addSeat,spawn,standard,signal as U,lerp,lightDot,edges,landmarkGroup} from './base.js';
import {Batch,Soup,sign,block,place,paintTexture,CN} from './geom.js';
import {kit,line} from './architecture.js';
import {furnishings} from './interior.js';
import {classroom,teachingNames,sheets} from './classrooms.js';
import {integrate} from './locations.js';
import {local,bench,bin} from './streets.js';

export const estate=[-48.861,124.45],plane=-.67;
export const campusXY=(u,v)=>point(...estate,plane,u,-v);
const grey=0x3e4140,white=0xf7f7f4,edge=0x373b3f,glass=0x456266;
export const levels=[.061,4.921,9.508,13.941,18.331,22.751];
export function collegeKit(label,kid,options={}){
 const school=options.school||'sj',data=D.g.buildings.find(o=>o.k===kid),k=options.k||kit(label,data.y,data.c,{insideRange:184,detailRange:132,seed:+kid}),f=furnishings(k);
 const {b,trim,inside,doors,r,ground,shaft,wall,box,steps,panel,rail,slash,planter,spot,floor,pos}=k;
 const a=options.angle??plane,P=options.P||campusXY,F=options.levels||levels,para=(u,t,h=0)=>pos(P(u,t),h),poly=list=>list.map(v=>P(...v));
 const rect=(x,v,X,V)=>poly([[x,v],[x,V],[X,V],[X,v]]);
 const angle=(u,v,dx,dt)=>line(P(u,v),P(u+dx,v+dt)).a;
 const holes=options.holes||[],lifts=options.lifts||[];
 function elevator(u,t,width,depth,name,high=5,o={}){
   let C=P(u,t),ang=angle(u,t,1,0)+(o.delta||0),s=width/2,d=depth/2;
   let rect=[[-s,-d],[s,-d],[s,d],[-s,d]].map(q=>point(...C,ang,...q));
   holes.push({rect,from:1,to:high-1});
   lifts.push({x:C[0],z:C[1],yaw:ang,width,depth,levels:F.slice(0,high).map(y=>ground+y),label:label+' · '+name});
   return C
 }
 function stair(u,t,width,length,until=5,o={}){
  const s=width*.5,w=s-.07,len=length-1.571,from=o.from??0;
  let points0=[u,t],points1=[u+width,t+length];
  holes.push({rect:rect(...points0,...points1),from:from+1,to:until-1});
  for(let i=from;i<until-1;i++){
   let low=F[i],high=F[i+1],half=(low+high)*.5,n=Math.ceil((high-low)/.338);
   let start=point(...P(u+w*.5+.036,t),angle(u,t,1,0),0,.042);
   steps(start,P(u+s*.5,t+len),low,half,w,{n,edge:0x485351,rails:false,riser:0x9c9d9c});
   steps(P(u+s*1.5,t+len),P(u+s*1.5,t-.03),half,high,w,{n,edge:0x485351,rails:false,riser:0x9c9d9c});
   floor([rect(u,t+len-.02,u+width,t+length)],half,'indoorFloor',{depth:.169});
   rail(P(u+s-.061,t),P(u+s-.061,t+len),low,1.028,0x3c484d,{to:half,pitch:.15});
   rail(P(u+s+.03,t+len),P(u+s+.03,t),half,1.028,0x3c484d,{to:high,pitch:.15});
   f.ceiling(P(u+s,t+len+.672),half+2.79,a,1.674,.278);
  }
  wall(P(u,t),P(u,t+length),F[from],F[until]-.259,'white',0xebeeed,.098);
  wall(P(u+width,t+length),P(u+width,t),F[from],F[until]-.259,'white',0xf2f1eb,.098);
  shaft(P(u,t+length),P(u+width,t+length),F[from],F[until]-.213,{material:'tintedGlass',bars:F.slice(from,until).map(y=>y+1.067)});
  rail(P(u,t),P(u+s,t),F[until-1],1.12,0x394347);
  for(let i=from;i<until;i++){
   let A=P(u,t),B=P(u+width,t);
   const base=F[i],hi=F[i+1]-.271;
   wall(A,B,base+2.47,hi,'white');
   panel('楼梯　'+(i+1)+'F','STAIR',point(...P(u+s,t),a,0,.098),base+2.787,1.23,.364,a,{bg:'#27524b',color:'#f2f3ed',pixels:384});
  }
 }
 function deck(rings,j,mat='indoorFloor',opts={}){
   let cuts=holes.filter(h=>h.from<=j&&h.to>=j).map(o=>o.rect);
   floor([...rings,...cuts],F[j],mat,opts)
 }
 // Axis-aligned room extents are directly read in adjacent room order from
 // the university floor plans. Orientation is towards the access corridor.
 function room(code,u,t,U,T,front,o={}){
  const j=Number(String(code)[0])-1,d=U-u,l=T-t,ax=(u+U)*.5,az=(t+T)*.5;
  let [x,z,w,h,bearing,du,dt]=({
    west:[u,az,l,d,PI/2,0,1],east:[U,az,l,d,-PI/2,0,-1],
    north:[ax,T,d,l,0,1,0],south:[ax,t,d,l,PI,-1,0]
  })[front];
  let A=P(x-du*w/2,z-dt*w/2),B=P(x+du*w/2,z+dt*w/2);
  let ang=angle(x,z,1,0)+bearing;
  let center=P(x,z),scale=dst(A,B)/w;
  if(options.flex&&front!=='north'&&front!=='south'){
    ang=line(A,B).a;
  }
  return classroom(k,school,code,center,ang,w*scale-.084,h-.085,F[j],F[j+1]-.29,o)
 }
 function facade(p,q,base,top,style,opts={}){
   const {L,a,at}=line(p,q);
   if(L<.19||top-base<.3)return;
   const glass=style==='dark'||style==='ribbon',dark=style==='dark',loggia=style==='open',low=style==='store',steel=style==='steel';
   let h=top-base,n=opts.n||Math.max(1,Math.round(L/(opts.pitch||1.658))),s=L/n;
   let skin=opts.mat||(dark||steel?'veil':'white');
   let c=opts.c??(glass?0x364149:0xf2f1ef);
   let depth=opts.depth??(glass?.614:.427),mullion=opts.w??(glass?.106:s*.536);
   let start=base+(opts.sill??(glass?.191:.571)),end=top-(opts.head??(glass?.173:.412));
   if(loggia){
    for(let i=0;i<=n;i++)b.disk('white',...pos(at(i*s),base+h*.5),.272,h,a,0xf2f0ea,14,true);
    return
   }
   if(low){
     shaft(p,q,base,top,{pitch:1.379,material:opts.mat||'tintedGlass',bars:[base+2.924],...opts});return
   }
   if(style==='solid'){
     wall(p,q,base,top,skin,c,depth);
     for(let i=0;i<=n;i++)box('tint',at(i*s,depth*.51),.014,.016,base,top,0xb4b6b5,a,false,trim,false);
     return
   }
   // Black aluminium shadow gaps, recessed glass, and the projecting blade edge
   // are independent surfaces. The viewing angle changes the glazing fraction.
   const rear=opts.recess??-.037;
   wall(at(0,rear),at(L,rear),start,end,glass?'tintedGlass':'bentGlass',0xdddddd,.043,opts.solid!==false,b,false);
   let edgeglass=glass?'tint':'white';
   wall(p,q,base,Math.max(base+.007,start),edgeglass,c,glass?.264:depth,true);
   wall(p,q,end,top,edgeglass,c,glass?.262:depth,true);
   if(glass){
    wall(at(0,depth*.51),at(L,depth*.51),base,base+.264,'tint',c,.122,false);
    wall(at(0,depth*.39),at(L,depth*.39),top-.111,top,'tint',0x263336,.171,false)
   }
   for(let j=0;j<n;j++){
    let x=(j+.5)*s;
    if(!glass){
     box('white',at(x,depth*.16),mullion,depth,start,end,c,a,true,b,true);
     box('tint',at(x,.043),mullion+.089,.165,start,end,0x415052,a,false,inside,false);
     if(j%3===0)box('tint',at(x,depth*.67),.014,.018,base,top,0xd5d4d0,a,false,trim,false);
    }else{
     box('tint',at(x,-.046),.077,.145,start,end,0x252f32,a,false,b,false);
     // Slightly angled anodized fins sit outboard of the curtain wall.
     box('tint',at(x,depth*.338),mullion,depth,start-.01,end+.037,opts.aluminum??(dark?0x586368:0x788083),a+(opts.twist??-.17),false,b);
     box('alloy',at(x-.048,depth*.826),.044,.045,start,end,0xd6d2c5,a,false,b,false)
    }
    for(let v of (opts.divides||(glass?[.86,2.994]:[1.08]))){
      if(v>h-.428)continue;
      box('tint',at(x,rear+.034),s+.001,.062,base+v,base+v+.053,0x485054,a,false,inside,false)
    }
   }
   if(!glass)wall(at(0,depth*.511),at(L,depth*.511),top-.042,top-.014,'tint',0xcacbca,.027,false,trim,false);
 }
 function front(p,q,j,type,opts={}){
  facade(P(...p),P(...q),F[j],F[j+1],type,opts)
 }
 function floorTag(u,t,j,places){
   let c=F[j],p=P(u,t);
   panel((j+1)+'F',label,point(...p,a,0,.011),c+2.19,.797,.71,a,{color:'#214641',pixels:192});
   panel(places,'',point(...p,a,0,.021),c+1.61,1.112,.183,a,{color:'#374039',pixels:256})
 }
 function planterLine(X,T,count,spacing,angle=0,scale=1){
   for(let i=0;i<count;i++){
    let [x,z]=P(X+Math.cos(angle)*spacing*i,T+Math.sin(angle)*spacing*i);
    let y=H(x,z);k.planter([x,z],y-ground+.008,1.27,1.27,a,'shrub',{h:.126});
    D.extraTrees.push([x,z,1,(5.14+r()*2.16)*scale,.711,y+.085])
   }
 }
 function finish(parent,climate,extra=[],dist=865){
   let g=k.finish();g.lifts=lifts;
   integrate(school,g,[data,...extra.map(k=>D.g.buildings.find(d=>d.k===k))],parent,climate,dist);return g
 }
 return {...k,k,label,f,data,school,P,F,a,para,poly,rect,angle,holes,lifts,elevator,stair,deck,room,facade,front,floorTag,planterLine,finish}
}

