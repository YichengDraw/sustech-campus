import {mechanical} from './plantRoof.js';
import {details} from './awning.js';
import {fins,rolledJoint} from './finprofile.js';
import {PI,TAU,clamp} from '../science/kit.js';
import {A,B,W,D,oriented,core,bodies,Y0,H,floor,bandTone,metal,post,ash,plaster,orange,slate,teal} from './frame.js';
import {slabHoles,openings,stairs} from './stacks.js';
import {edge,middle,path,cut,slab,side,around,surface,fillet,rect} from './geometry.js';
const baseShade=0x9ba0a1,shadow=0x777f83,lite=0xf5f6f6,cream=0xe1e1db,deep=0x37484c;
export const wallGlazing=(b,j)=>b.offset[j];
const extent=(b,j)=>Math.max(b.offset[j]??-.6,b.offset[j-1]??-.6);
function shade(b,j){
 const {t,lo,n}=b;
 const apron=j===lo+1;
 if(j===lo)return [.295,.09,.282];
 if(apron&&t!==A)return [.913,.38,.715];
 if(j===n+1)return [1.62,.594,.738];
 return {
  A:[[1.1,.2,.44],[.49,.37,.55],[.97,.712,.82],[.94,.71,.76],[1.064,.814,.72],[.98,.68,.68],[.946,.703,.77]],
  B:[[.973,.37,.58],[1.15,.942,.79],[1.654,1.462,.981],[1.717,1.49,.92],[1.623,1.493,.94],[1.173,.75,.707],[1.146,.794,.68]],
  C:Array.from({length:9},(_,i)=>i===7?[.86,.614,.68]:[1.373,1.107,.92]),
  D:Array.from({length:8},(_,i)=>i===4?[1.215,.95,.92]:[1.252,.836,.84])
 }[t.key][j-1]
}
function belt(k,b,f,j,far){
 const [below,above,reach]=shade(b,j),v=floor(j),u=v-below,h=v+above;
 const x=extent(b,j)+reach,x0=(b.offset[j-1]??b.offset[j])-.141,x1=(b.offset[j]??b.offset[j-1])-.146;
 const gold=j===b.lo+1&&b.t!==A;
 const tint=gold?0xdda06b:bandTone;
 const slots=far?null:f.edges.map(e=>openings(b.t,j,e).map(o=>[o.l-.102,o.r+.102]));
 if(far){
  fillet(k,f,[[x-.04,u,tint],[x-.04,h,tint]],'backing');
  fillet(k,f,[[x0,u,0xcacbc7],[x-.039,u,0xd2d2cf],[x-.039,u+.023,tint]],'backing');
  fillet(k,f,[[x-.039,h,tint],[x1,h,tint]],'backing');
  return
 }
 if(b.t===B&&j>=3&&j<=5){fins(k,f,x,x0,x1,u,h,slots);return}
 if(gold){
  fillet(k,f,[[x0,u+.03,0x9d704d],[x-.098,u,0xad8762],[x,u+.047,0xe8a568],[x,u+.181,0xdba76a]],'goldRib',false,slots);
  fillet(k,f,[[x,u+.181,0xf5bc8b],[x,h-.045,0xf8b571]],'goldRib',false,slots);
  fillet(k,f,[[x,h-.045,0xe4ad76],[x-.021,h,0xdba35a],[x1,h,0xbf8e61]],'goldRib',false,slots)
 }else{
  fillet(k,f,[
   [x0,u+.037,0xa9b0b3],[x-.063,u,0xdedfdc],[x,u+.053,0xf0f2f1],
   [x,Math.max(u+.073,h-.064),lite],[x-.038,h,0xf6f7f4],[x1,h,0xd0d4d4]
  ],'shell',false,slots)
 }
 if(j>b.lo+1&&h-u>1.148){
   // Narrow recessed joints in the underside of the projecting white ribbons.
   const rib=Math.min(.641,Math.max(0,x-x0-.131));
   for(let q=0;q<4;q++){
      const d=x-.094-rib*(q+.5)/4;
      const p=u+(x-.063-d)/(x-.063-x0)*.037-.004;
      fillet(k,f,[[d-.024,p,0x4c5357],[d+.023,p,0x525b5d]],'sealBay',false,slots)
   }
 }
 if(j>b.lo&&h-u>1.62){
  const y=u+(h-u)*.469;
  rolledJoint(k,f,x,y,slots)
 }
}
function shadowGasket(k,f,x,y,tint=0x5a6467,slots=null){
 fillet(k,f,[[x+.014,y-.034,tint],[x+.014,y+.029,tint]],'sealBay',false,slots)
}
function strip(k,f,y,w=.043,d=.043,t=metal){
 const a=f.at(0,y-w*.5,d),b=f.at(f.L,y-w*.5,d),c=f.at(f.L,y+w*.5,d),e=f.at(0,y+w*.5,d);
 (k.root||k).face('sealBay',a,b,c,e,t)
}
export function panes(k,f,lo,hi,opts={}){
 const {open=false,real=false,far=false,cols=false,solid=!far,curved=false,mullions=true,tint,
  spacing=1.665,transom=.72,alpha=.87,frame=post,ledge=.036,interior=true}=opts;
 if(hi-lo<.03||f.L<.005)return;
 const n=curved?1:Math.max(1,Math.round(f.L/spacing)),w=f.L/n,m=middle(lo,hi);
 if(far){
   f.side('glass',0,f.L,lo,hi,0,0x285360,[0,0,n,0,n,1,0,1],[f.c,f.s,.621,.765]);return
 }
 if(real&&opts.catchment){
   const bars=mullions&&hi-lo>1.48&&transom>0?[lo+(hi-lo)*transom]:[];
   k.pane?.(f,0,f.L,lo,hi,0,{bays:n,bars,stile:.066,bar:.071,lip:.112,cover:opts.catchment,efficiency:.651})
 }
 if(real){
   f.side('vision',0,f.L,lo,hi,0,tint||0x7ba9ae);
 }else {
   for(let i=0;i<n;i++){
    const hue=tint||k.pick([0x405f68,0x436570,0x3c636e,0x465f69,0x4e7278,0x425e63,0x56747a,0x2f4d53]);
    f.side('glass',i*w,(i+1)*w,lo,hi,0,k.tint(hue,.79+k.rnd()*.211),[0,0,1,0,1,1,0,1],[f.c,f.s,k.rnd(),alpha])
   }
   if(interior)f.side('drape',0,f.L,lo,hi,-.129,0xb5b6ad)
 }
 if(solid)f.solid(.5*f.L,m,0,f.L+.016,hi-lo+.21,.118);
 if(mullions){
  if(!curved){
   for(let i=0;i<=n;i++){
    let x=i*w;
    if(cols)f.box('sealBay',x,m,0,.065,hi-lo,.114,frame);
    else{
      f.side('sealBay',x-.032,x+.032,lo,hi,.072,frame);
      const root=k.root||k;
      for(let j of [-1,1]){
        const a=x+.032*j;
        root.face('sealBay',f.at(a,lo,-.001),f.at(a,lo,.072),f.at(a,hi,.072),f.at(a,hi,-.001),j>0?0x34424b:metal)
      }
    }
   }
  }else f.side('sealBay',-.025,.025,lo,hi,.028,frame);
  if(hi-lo>1.48&&transom>0)strip(k,f,lo+(hi-lo)*transom,.067,curved?.089:Math.max(.071,ledge),frame)
 }
}
function glazed(k,b,f,j,doors,far){
 const y=floor(j),h=floor(j+1),ofs=wallGlazing(b,j),front=b.t===A||b.t===B;
 const [bLo,bHi]=shade(b,j),[hLo]=shade(b,j+1);
 const y0=y+bHi-.097,y1=h-hLo+.112;
 if(!far){
  const slots=f.edges.map(e=>openings(b.t,j,e).map(o=>[o.l-.063,o.r+.063]));
  shadowGasket(k,f,ofs,y0+.117,undefined,slots);shadowGasket(k,f,ofs,y1-.151);
  fillet(k,f,[[ofs-.14,y-.04,cream],[ofs-.14,y0+.074,cream]],'backing',false,slots);
  fillet(k,f,[[ofs-.14,y1-.071,cream],[ofs-.14,h+.08,cream]],'backing')
 }
 const real=j<=3||j===6||j===7&&b.t===B;
 for(let e of f.edges){
   const slot=far?[]:openings(b.t,j,e);
   const solid=!far;
   const visual=real||slot.length!==0;
   const pass=slot.some(s=>!s.door);
   const ranges=cut(slot.map(p=>[p.l,p.r]),e.start,e.end);
   for(let [a,d]of ranges){
    const face=k.axis(...e.at(d,ofs),...e.at(a,ofs));
    panes(k,face,y0,y1,{catchment:Math.max(.18,.41-ofs),far,real:visual,solid,cols:visual&&j<=2,interior:j>2});
    if(!far)details(k,b,face,j,y0,y1,visual)
   }
   for(let o of slot){
     const p=k.axis(...e.at(o.r,ofs),...e.at(o.l,ofs));
     if(o.door){
       const top=doors.pair(p,o.w*.5,o.w,o.door,false,y,o.open);
       if(top<y1-.01)panes(k,p,top,y1,{real:true,spacing:1.63,transom:-1,solid:false})
     }
     if(!far){
       p.box('sealBay',p.L*.5,y+.014,.011,p.L,.03,.616,ash);
       for(let end of [0,p.L])p.box('sealBay',end,y+.45*H,.11,.106,.9*H,.363,metal)
     }
   }
 }
 for(let arc of f.rounds){
   const f0=arc.arc;
   for(let i=0;i<arc.slices;i++){
    const a=f0[i],d=f0[i+1];
    const face=k.axis(d.x+ofs*d.fx,d.z+ofs*d.fz,a.x+ofs*a.fx,a.z+ofs*a.fz);
    panes(k,face,y0,y1,{catchment:Math.max(.18,.41-ofs),far,real,curved:true,interior:!real,solid:!far,mullions:i%Math.max(1,Math.round(1.185/face.L))===0})
   }
 }
}
function insideYard(k,b,j,far,doors){
 const f=path(b.hole,3.2,far?5:11),p=f.at(0);
 const y=floor(j),h=floor(j+1);
 if(j===b.n+1){
   fillet(k,f,[[0,y-.77,cream],[0,y+.174,plaster]],'backing',true)
 }
 if(j>b.n)return;
 if(j===0){
   if(!far)for(let i=0;i<p.length;i++){
     const u=k.axis(...p[i],...p[(i+1)%p.length]);
     u.box('plaster',u.L*.5,(y+h)*.5,0,u.L+.013,h-y,.15,0xebe9e2,true)
   }
   return
 }
 const yard= !far&&j===1,doorAt=f.edges[3].byZ(23.757),width=2.649,l=doorAt-width*.5,r=doorAt+width*.5;
 const open=floor(j)+.64;
 fillet(k,f,[[-.092,y-.746,bandTone],[-.29,y-.658,lite],[-.29,open-.045,lite],[-.246,open,lite],[0,open,bandTone]],'shell',true,yard?{3:[[l,r]]}:null);
 for(let i=0;i<p.length;i++){
  const a=k.axis(...p[i],...p[(i+1)%p.length]);
  if(yard&&f.perimeter[i].straight?.i===3){
    const edge=f.edges[3],v=k.axis(...edge.at(l),...edge.at(r));
    for(let [a0,b0]of [[edge.start,l],[r,edge.end]]){
        panes(k,k.axis(...edge.at(a0),...edge.at(b0)),open-.04,h-.7,{real:true,cols:true})
    }
    const c=doors.pair(v,width*.5,width,'阅览中庭',false,y,-1);
    panes(k,v,c,h-.7,{real:true,solid:false,cols:true,transom:-1});
    v.box('steel',v.L*.5,y+.01,0,v.L,.022,.638,0x8d9592);
    continue
  }
  panes(k,a,open-.04,h-.7,{real:true,solid:!far,curved:a.L<1.1,far,tint:0x8dacad})
 }
}
function sunDeck(k,b,f,far){
 const top=floor(b.n+1),s=b.t===W?-1.32:b.t===B?-2.040:-1.28;
 const p=f.at(s),r=top+4.935;
 fillet(k,f,[[s+.49,r-1.34,bandTone],[s+.55,r-1.293,lite],[s+.55,r-.055,bandTone],[s+.477,r,bandTone],[s-.52,r,cream],[s-.52,r-1.29,0x9c9c99],[s+.49,r-1.34,0xd7dcdd]],far?'backing':'shell');
 side(k,far?'backing':'slotted',p,top+.191,r-1.052,far?0x5a6571:0x73838d,false,1.995);
 const housings=({
  A:[[5.71,7.25,8.6,5.15,3.89],[32.7,8.36,8.23,5.68,3.29],[6.57,32,4.32,9.5,2.22],[18.7,42.53,8.8,3.67,1.72]],
  B:[[-37.65,9.631,11.87,6.81,3.78],[-47.87,36.202,4.84,16.92,2.44],[-27.82,48.24,11.35,7.47,3.4],[-38.62,58.67,6.14,5.32,2.6]],
  C:[[15.93,11.23,16.11,9.63,2.93],[44.86,8.16,22.39,4.74,1.61],[75.15,45.85,12.1,10.39,3.62],[80.35,18.21,15.47,18.24,2.28],[81.36,61.44,10.03,6.95,2.78]],
  D:[[31.1,-25.45,11.37,9.65,3.71],[23.84,-47.23,9.33,5.46,2.51],[55.26,-61.7,9.84,7.86,2.95],[65,-14,18.65,6.47,3.02]]
 })[b.t.key];
 mechanical(k,b,f,top,s,housings,far);
 if(far)return;
 for(let e of f.edges){
   const span=e.end-e.start,n=Math.ceil(span/4.82),o=s-.082;
   for(let j=0;j<=n;j++)k.box('steel',...e.xyz(e.start+span*j/n,top+2.074,o),.106,4.042,.166,metal,-Math.atan2(e.s,e.c))
 }
 for(let [x,z,w,d,h]of housings){
  k.box('backing',x,top+h/2,z,w,h,d,k.tint(0xd7d9d5,.71+.26*k.rnd()));
  k.box('backing',x,top+h+.068,z,w+.18,.136,d+.18,0xe8e9e8);
  k.box('steel',x,top+.084,z+d*.5+.681,w+.38,.11,1.733,0x747a76);
  for(let j=0;j<2;j++){
    const l=x+(j-.5)*w*.35;
    k.box('steel',l,top+.569,z+d*.5+.565,.996,.907,.841,0x939e9c);
    k.box('backing',l,top+.732,z+d*.5+.991,.755,.414,.038,0x3a4244);
    k.box('slotted',l,top+.732,z+d*.5+1.034,.755,.414,.038,0x95a4a8)
  }
  for(let j=0;j<6;j++)k.box('sealBay',x,top+1.6+j*.121,z-d*.5-.032,w*.725,.113,.121,j%2?0x808c8d:0x647276)
 }
 if(b.t===D)for(let i=0;i<8;i++){
  const x=31+i*4.26,z=-50.07-i*1.913;
  k.beam('backing',[x,top,z],[x,top+3.61,z],1.903,0x65777a,1.23,16);
  k.beam('sealBay',[x,top+3.61,z],[x,top+3.68,z],1.78,0x303e42,1,16);
  k.beam('sealBay',[x,top+3.68,z],[x,top+3.72,z],.764,0x767e7a,1,16)
 }
}
function sign(k,art,b,f){
 const i=b.t===A?1:2,e=f.edges[i],o=extent(b,b.n+1)+shade(b,b.n+1)[2];
 const g=k.axis(...e.at(e.end,o+.055),...e.at(e.start,o+.055));
 const y=floor(b.n+1)-.495;
 const center=b.t===B?g.L*.463:g.L*.584;
 art.text(g,center-6.983,y,.037,7.25,2.18,'医 学 院',0x1486a0,{n:503,m:154,bold:770,depth:.302});
 art.text(g,center+3.776,y-.316,.049,13.575,1.233,'SCHOOL OF MEDICINE',0x1486a0,{n:847,m:77,bold:756,font:'Arial',depth:.288})
}
export function envelope(K,b,doors,art,far=false){
 const k=oriented(K,b.t),f=path(b.p,b.r,far?5:13);
 if(!far)b.path=f;
 for(let j=b.lo;j<=b.n+1;j++){
  const y=floor(j),top=j===b.n+1,bot=j===b.lo;
  belt(k,b,f,j,far);
  if(b.hole)insideYard(k,b,j,far,doors);
  if(!top)glazed(k,b,f,j,doors,far);
  if(!far||top||bot){
   const holes=far?(b.hole?[path(b.hole,3.2,5).at(0)]:[]):slabHoles(b,j);
   const p=f.at(extent(b,j)+.076);
   slab(k,p,y,holes,{h:bot?1.25:.346,tint:top?0xd7d7d2:0xe9e9e6,id:top?'roof':far?'backing':'marble',size:top?4.1:3.6,wall:'backing',ceiling:far?'backing':'plaster',solid:!far&&!top,edges:bot,cover:!far||bot})
  }
 }
 sunDeck(k,b,f,far);
 if(b.t===A||b.t===B)sign(k,art,b,f);
 if(far)return;
 stairs(k,b,art)
}
