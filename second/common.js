import {P,linen,straw,ledge,slate,ink,al} from './frame.js';
import {lerp} from './fabric.js';
export const turn=(k,x,z,a=0)=>k.axis(x,z,x+Math.cos(a),z-Math.sin(a));
export function spots(k,x,z,X,Z,y,count,r=.108){
 for(let j=0;j<count;j++){
  let a=lerp(x,X,(j+.5)/count),c=lerp(z,Z,(j+.5)/count);
  k.beam('edge',[a,y-.028,c],[a,y+.008,c],r,0x3b3633,1,10);
  k.beam('glow',[a,y-.031,c],[a,y-.024,c],r*.73,0xf8eddd,1,10)
 }
}
export function extinguisher(k,a,u,y,dir=1){
 const d=dir*.178;
 a.box('edge',u,y+1.257,d,.722,1.076,.242,0x842523);
 a.box('edge',u,y+1.257,d+dir*.133,.674,1.018,.036,0xb9372a);
 a.box('edge',u+dir*.261,y+1.27,d+dir*.169,.041,.177,.042,al);
 k.print(a,u,y+1.412,d+.157*dir,.453,.23,'消火栓','FIRE HYDRANT','red',dir);
 for(let e of [-1,1]){
  a.box('edge',u+.162*e,y+.277,d,.244,.536,.25,0xa73323);
  a.box('edge',u+.162*e,y+.586,d,.101,.119,.094,slate);
  a.box('edge',u+.18*e,y+.659,d,.181,.035,.041,ink)
 }
 a.box('edge',u,y+.166,d+.148*dir,.707,.311,.042,0x91251c);
 k.print(a,u,y+.166,d+.172*dir,.633,.193,'灭火器','','red',dir)
}
export function louverFace(k,a,l,r,y,h,d,vert,c,pitch,size,depth){
 k.shade(a,l,r,y,h,d,pitch,vert,c,depth,size);
 const n=Math.ceil((r-l)/3.928),rear=d-depth*.471;
 if(vert){
  for(let j=0;j<=3;j++)a.box('metal',(r+l)*.5,lerp(y+.168,h-.168,j/3),rear,r-l,.087,.123,0x332f2e)
 }else{
  for(let j=0;j<=n;j++){
   const x=lerp(l+.052,r-.052,j/n);
   a.box('metal',x,(h+y)*.5,rear,.132,h-y,.153,0x352c29);
   a.box('edge',x,(h+y)*.5,rear+.095,.048,h-y,.05,0x70615a)
  }
 }
 a.box('edge',(r+l)*.5,y-.037,d,r-l,.076,depth+.019,0x3d3633)
}
export function plantRoom(k,x,z,y,w,d,offset=0){
 k.box('stone',x,y+.154,z,w+.145,.308,d+.116,0xa39c85);
 k.box('panel',x,y+.779,z,w,.954,d,0xc4c0af);
 for(let j of [-1,1]){
  k.box('edge',x,y+.73,z+j*(d*.5+.017),w*.89,.638,.03,slate);
  for(let a=0;a<5;a++)k.box('edge',x,y+.463+a*.134,z+j*(d*.5+.053),w*.923,.052,.078,ledge)
 }
 const u=[x,y+1.257,z],v=[x,y+1.302,z],r=Math.min(w,d)*.421;
 k.beam('dark',u,v,r,0x3c4341,1,14);
 for(let l=0;l<4;l++)k.box('metal',x,y+1.314,z,r*2.04,.021,.033,0x707170,offset+l*P*.25)
}
function basin(k,f,y,w,n=2){
 f.box('stone',0,y+.807,.325,w,.101,.587,0xd4d1c5,true);
 f.box('dark',0,y+.749,.543,w-.041,.075,.084,0x888779);
 f.box('edge',0,y+1.582,.101,w-.041,1.104,.047,0x555b59);
 f.box('opaque',0,y+1.582,.128,w-.086,1.059,.018,0x96aaa6);
 f.box('glow',0,y+2.166,.168,w-.044,.031,.091,0xefe9da);
 for(let i=0;i<n;i++){
  let q=w*((i+.5)/n-.5);
  k.shape('paint','cushion',f.at(q,y+.871,.369),[.593,.082,.421],0xf6f5ed,f.a);
  k.shape('paint','cushion',f.at(q,y+.885,.369),[.491,.061,.326],0xbfc3bd,f.a);
  k.beam('metal',f.at(q,y+.856,.181),f.at(q,y+1.109,.181),.022,al);
  k.beam('metal',f.at(q,y+1.098,.181),f.at(q,y+1.098,.338),.018,al);
  f.box('metal',q,y+1.084,.327,.038,.054,.041,al);
  f.box('metal',q,y+.921,.319,.055,.006,.055,slate);
  k.beam('metal',f.at(q,y+.332,.34),f.at(q,y+.77,.34),.028,al);
  k.beam('metal',f.at(q,y+.342,.34),f.at(q,y+.342,.019),.028,al)
 }
 f.box('edge',w*.46,y+1.424,.214,.126,.285,.153,0xd4d2c1);
 f.box('edge',w*.46,y+1.401,.302,.063,.095,.035,0xb0c4be)
}
function ceramic(k,f,y,access=false){
 const pale=0xecebe5;
 f.box('paint',0,y+.581,.145,.436,.586,.194,pale);
 f.box('edge',0,y+.884,.141,.461,.042,.219,0xd0d2cd);
 f.box('metal',.083,y+.91,.141,.091,.012,.054,slate);
 f.box('paint',0,y+.183,.319,.262,.34,.351,0xdeddd5);
 k.shape('paint','cushion',f.at(0,y+.326,.385),[.383,.179,.532],pale,f.a);
 k.shape('paint','cushion',f.at(0,y+.436,.408),[.404,.061,.536],0xd6dcd6,f.a);
 k.shape('paint','cushion',f.at(0,y+.451,.408),[.279,.048,.398],0x747f80,f.a);
 f.solid(0,y+.281,.328,.415,.552,.617);
 if(access){
  for(let s of [-1,1]){
   const a=f.at(.41*s,y+.725,.078),b=f.at(.41*s,y+.725,.795),c=f.at(.41*s,y+.049,.795);
   k.beam('metal',a,b,.024,al);k.beam('metal',b,c,.024,al)
  }
 }
}
export function service(k,x,z,X,Z,y,dir=1,n=3){
 const {rect,box,wall,lamp}=k,top=y+(y<.5?2.567:3.121);
 rect('panel',x-.122,z-.073,X+.046,Z+.081,top+.083,0xd6d3c9,false,.111);
 const w=(X-x-2.147)/n,a=dir===1?z:Z,b=a+dir*1.642,span=n*w;
 let line=k.axis(x,b,x+span,b);
 const width=Math.min(1.018,w-.108),clr=0x9caeab;
 for(let i=0;i<n;i++){
  const l=x+i*w,q=l+w*.5;
  wall(l,a,l,b,y+.102,y+2.119,clr,.042,'edge',true);
  box('edge',l,y+1.082,b,w-width+.016,2.094,.058,clr);
  k.opening(line,(i+.5)*w,width,y,'第'+(i+1)+'隔间',{dir,tall:2.036,color:0x9caeab,thin:true,tag:false});
  ceramic(k,turn(k,q,a,dir===1?0:P),y);
  box('edge',l+.108,y+.836,a+dir*.75,.166,.184,.264,0xecebe4)
 }
 wall(x+span,a,x+span,b,y+.104,y+2.118,clr,.044,'edge',true);
 box('edge',x+span,y+1.079,b,w-width+.009,2.097,.059,clr);
 box('metal',x+span*.5,y+2.121,b,span+.051,.04,.076,al);
 // Keep the approach from the gallery free. In the teaching hall the two entrances are on the east.
 if(x<10)basin(k,turn(k,X-1.016,z-.111),y,1.873);
 else basin(k,turn(k,X+.021,(z+Z)*.5,-P/2),y,3.64,3);
 lamp(x+1.716,(Z+z)/2,top-.052,1.173,.331);
 lamp(X-1.584,(Z+z)/2,top-.052,1.173,.331)
}
export function serviceEast(k,y){
 ceramic(k,turn(k,.576,25.146,P*.5),y,true);
 basin(k,turn(k,5.299,24.425),y,1.225,1);
 shelving(k,2.316,26.495,y,3.11,2.115,.446,0,{boxes:true,coat:0x9ea59b,m:4});
 const x=6.527;
 k.beam('paint',[x,y+.024,26.589],[x,y+.355,26.589],.146,0x7f9996,1.163,10);
 k.beam('edge',[x,y+.077,26.589],[x-.279,y+1.472,26.435],.019,al);
 k.box('edge',x-.581,y+.588,26.417,.42,1.125,.434,0xa2aaa8,0,true)
}
// Desk front is -Z in local furniture space. Rotate a complete group about its centre.
export function desk(k,x,z,y,w=1.453,d=.758,a=0,tint=0xc4a27a,opt={}){
 const f=turn(k,x,z,a),h=opt.height||.749,c=opt.frame||0x5e6264;
 f.box(opt.mat||'honey',0,y+h-.024,0,w,.054,d,tint);
 f.box('edge',0,y+h-.082,0,w-.129,.072,d-.157,c);
 if(opt.solid!==false)f.solid(0,y+h*.5,0,w,h,d);
 if(opt.modesty)f.box('edge',0,y+h-.247,-d*.33,w-.172,.355,.028,opt.modesty);
 for(let side of [-1,1]){
  let q=(w*.5-.117)*side;
  if(opt.block){f.box('edge',q,y+(h-.103)*.5,0,.156,h-.103,d-.084,c);continue}
  if(opt.school){
   f.box('edge',q,y+h*.435,0,.049,h-.1,.067,c);
   f.box('edge',q,y+.054,0,.046,.064,d-.065,c)
  }else for(let s of [-1,1]){
   f.box('edge',q,y+(h-.103)*.5,(d*.5-.115)*s,.046,h-.103,.046,c)
  }
 }
 k.shadow(x,z,y,w*1.32,d*1.84,a);
 return f
}
export function chair(k,x,z,y,a=0,opts={}){
 const f=turn(k,x,z,a);
 const c=opts.color||0x343b3c,F=opts.frame||0x4f5353,w=opts.w||.491,h=opts.h||.451,d=.456;
 const body=(u,cy,t,dd,dy,dz,q=c,p=0)=>k.shape(opts.soft?'fabric':'inside','cushion',f.at(u,y+cy,t),[dd,dy,dz],q,a,p);
 body(0,h-.037,0,w,.079,d);
 if(opts.roller){
  k.beam('metal',f.at(0,y+.09),f.at(0,y+h-.052),.043,F);
  for(let j=0;j<5;j++){
   const r=j*P*.4,X=Math.sin(r)*.247,Z=Math.cos(r)*.247;
   k.beam('edge',f.at(0,y+.115),f.at(X,y+.081,Z),.023,F,1,5);
   k.shape('dark','box',f.at(X,y+.04,Z),[.041,.076,.063],ink,a+r)
  }
  for(let s of [-1,1]){
   f.box('edge',w*s*.49,y+.494,.036,.035,.322,.03,F);
   f.box('edge',w*s*.49,y+.66,.036,.064,.042,.282,c)
  }
 }else if(!opts.simple){
  for(let i of [-1,1])for(let j of [-1,1])f.box('edge',w*.384*i,y+h*.47,j*d*.358,.031,h*.933,.034,F)
 }else for(let i of [-1,1])f.box('edge',w*.389*i,y+h*.471,.039,.043,h*.937,.118,F);
 for(let s of [-1,1])f.box('edge',w*s*.363,y+h+.123,d*.442,.036,.384,.044,F);
 if(opts.perf&&opts.roller){
  const p=(i,j)=>{
   let s=i/4-.5,t=j/4;
   return f.at((w-.022)*s*(.976+.043*Math.sin(t*P)),y+h+.101+t*.481,
     .233+.083*t-.057*s*s*4-.029*Math.sin(t*P))
  };
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   k.face('net',p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),c,k.uv(.548,.684));
   if(!i||i===3)k.beam('edge',p(i?4:0,j),p(i?4:0,j+1),.015,F,1,5);
   if(!j||j===3)k.beam('edge',p(i,j?4:0),p(i+1,j?4:0),.016,F,1,5)
  }
  for(let s of [-1,1])k.beam('edge',f.at(0,y+h-.075,.181),f.at(s*w*.409,y+h+.181,.213),.027,F,1,5);
  for(let i=0;i<4;i++)k.beam('edge',p(i,1),p(i+1,1),.014,F,1,5)
 }else{
  body(0,h+(opts.roller?.36:.293),.224,w-.017,opts.roller?.493:.312,.072,c,.118);
  if(opts.perf)for(let j=0;j<4;j++)f.box('edge',0,y+h+.213+j*.055,.264+j*.006,w*.72,.021,.01,0x747975)
 }
 if(opts.solid)f.solid(0,y+.36,.066,w-.019,.751,.44);
 if(opts.seat!==false)k.seat(x,y+h,z,-a,opts.label||'坐下');
 if(!opts.simple)k.shadow(x,z,y,.824,.746,a);
 return f
}
export function shelving(k,x,z,y,l,h=2.04,d=.411,a=0,opt={}){
 const f=turn(k,x,z,a),n=Math.max(1,Math.round(l/.852)),m=opt.m||5,pitch=l/n,th=h/m,c=opt.coat||0xccb891;
 for(let i=0;i<=n;i++)f.box('honey',-l*.5+pitch*i,y+h*.5,0,.035,h,d,c);
 for(let j=0;j<=m;j++)f.box('honey',0,y+th*j,0,l,.042,d,c);
 f.box('edge',0,y+h*.5,-d*.47,l,h,.034,0x786757);
 f.solid(0,y+h*.5,0,l,h,d);
 const palette=opt.palette||[0xe5dfcf,0xb49f7e,0x7e4235,0x303e44,0x9eaa99,0xbac3ba,0xb1a99c];
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
  let q=-l*.5+pitch*i;
  if(k.rnd()<.26)continue;
  if(k.rnd()<.385||opt.boxes){
   let L=pitch*.751,H=th*.639,U=q+pitch*.506;
   f.box('edge',U,y+j*th+.03+H*.5,.019,L,H,d*.762,k.pick(palette));
   f.box('edge',U,y+j*th+.027+H,.016,L+.011,.036,d*.795,0xd6d0be);
   f.box('edge',U,y+j*th+.03+H*.5,d*.431,L*.289,H*.309,.009,0xeee8dd)
  }else{
   for(let u=q+.058;u<q+pitch*.827;){
    let w=.053+k.rnd()*.08,H=th*(.581+k.rnd()*.31);
    f.box('edge',u+w*.5,y+th*j+.024+H*.5,.019,w,H,d*.731,k.pick(palette));u+=w+.012
   }
  }
 }
}
export function notes(k,x,y,z,a=0,n=3){
 const f=turn(k,x,z,a);
 for(let i=0;i<n;i++){
  f.box('edge',i*.017,y+.009+i*.013,0,.238,.012,.311,i===n-1?0xeeeae0:0xafa8a4)
 }
 for(let j=0;j<6;j++)f.box('dark',-.041+k.rnd()*.032,y+.003+n*.013,-.119+j*.024,.12+k.rnd()*.056,.002,.004,0x939587);
 f.box('edge',.114,y+.006+n*.013,-.022,.011,.011,.154,0x4b6a7d)
}
export function projector(k,x,z,y,h,a=0){
 const f=turn(k,x,z,a);
 f.box('edge',0,y+h*.5,0,.053,h,.053,0x939995);
 f.box('edge',0,y+h-.02,0,.244,.044,.176,0x9b9e95);
 f.box('edge',0,y-.043,0,.471,.153,.359,straw);
 f.box('dark',-.098,y-.052,.186,.167,.124,.031,0x373b3c);
 f.box('strip',-.098,y-.052,.205,.089,.078,.017,0xc2cbce);
 for(let l=0;l<6;l++)f.box('dark',.029+l*.031,y-.047,.185,.012,.079,.015,slate)
}
export function board(k,x,z,y,a,w,h=1.476,c=0x285248){
 const f=turn(k,x,z,a);
 f.box('edge',0,y,0,w+.078,h+.092,.093,0xa2aba8);
 f.box('inside',0,y,.052,w,h,.019,c);
 f.box('edge',0,y-h*.5-.065,.074,w,.024,.172,al);
 for(let i=0;i<3;i++)f.box('edge',-.215+.093*i,y-h*.5-.043,.132,.067,.015,.015,i===2?0xebc491:straw);
 return f
}

