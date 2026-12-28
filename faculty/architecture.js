import {PI,TAU,q,I,edge,frame,bySide,seeded} from './frame.js';

export const ivory=0xebe8e1, chalk=0xf5f3ed, grey=0x817f75, graphite=0x434849, chrome=0x929b9b, dark=0x252d2c, ochre=0xd59027, grass=0x67a34a;
export const roof=4.16;

// Rooms use the same local right-handed frame as the building shell.
// +Z faces the visitor. Floor material sits 3 mm above its collision surface.
export function makeFloor(k,b,face=0,opts={}){
 const {base,tag,w,d}=b,f=b.sides[face],span=face%2?d:w,depth=face%2?w:d;
 const l=k.layer(tag+' · 门廊',base,168),p=k.layer(tag+' · 近处',base,52,0,k.group,2.65,base.y+12.5);
 const a=k.layer(tag+' · 室内',base,opts.reach||34,0,k.group,2.8,base.y+8.44);
 const j=k.layer(tag+' · 桌面',base,opts.close||24,0,k.group,3.1,base.y+5.54);
 const r=k.layer(tag+' · 基座中景',base,1e6,168);
 const center=k.scope(l,base),shell=k.scope(l,f),near=k.scope(p,f),inside=k.scope(a,f),close=k.scope(j,f),proxy=k.scope(r,f);
 if(!opts.noFloor)center.box(0,-.235,0,w-.012,.47,d-.012,0xa5a399,'stone',true);
 if(opts.mat)center.box(0,-.044,0,w-.036,.095,d-.036,opts.tint||0xf4f1ef,opts.mat);
 if(!b.club)center.box(0,3.999,0,w-.005,.352,d-.005,ivory,'shell');
 if(b.club)proxy.box(0,2.063,-d/2,w,4.22,d,0x99a3a3,'screen');
 return {b,f,l,p,a,j,s:shell,i:inside,n:near,h:close,cheap:proxy,center,w:span,d:depth};
}
export function wall(s,a,b,z=0,c=ivory,h=3.955,t=.226,y=0,mat='shell',hit=true){
 if(b-a<.003)return;
 s.box((a+b)*.5,y+h*.5,z,(b-a),h,t,c,mat,hit)
}
export function glazing(s,a,b,z=0,opts={}){
 if(b-a<.135)return;
 const {sill=.63,head=3.424,height=3.95,n=Math.ceil((b-a)/1.57),finish=ivory,frame=graphite,cross=2.638,frameW=.059,wallDepth=.21,glass=0x7b999d,opaque=false,hit=true}=opts;
 const w=b-a,x=(a+b)/2;
 if(sill>.001)wall(s,a,b,z,finish,sill,wallDepth,0,'shell',false);
 if(height>head+.003)wall(s,a,b,z,finish,height-head,wallDepth,head,'shell',false);
 s.skin(x,(sill+head)/2,z,w,head-sill,opaque?0x46626e:glass,opaque?'pane':'window');
 for(let j=0;j<=n;j++)s.box(a+w*j/n,(sill+head)/2,z,frameW,head-sill+.064,.1,frame,'trim');
 for(let y of [head,sill+.018,cross])if(y&&y<=head&&y>=sill)s.box(x,y,z,w,frameW,.099,frame,'trim');
 if(hit)s.solid(x,height*.5,z,w,height,.139);
}
export function entrance(k,s,x,z,width,label,opts={}){
 const {frame=graphite,h=2.626,height=3.955,sign='',sub='',white=false,frameless=false}=opts;
 let w=(width-(frameless?.047:.141))*.5;
 s.box(x,h+(frameless?.026:.055),z,width+.052,frameless?.052:.111,frameless?.077:.126,frame,frameless?'steel':'trim');
 for(let d of [-1,1]){
   s.box(x+d*(width-.046)*.5,h*.5,z,frameless?.012:.082,h,frameless?.031:.137,frame,frameless?'steel':'trim',true);
   k.door(s.l,s.f,x-d*w*.5,z,w-.008,h,label,d,-1.506,0,frame,frameless)
 }
 if(height>h+.101){
   s.skin(x,(height+h+.102)*.5,z,width,height-h-.1,0x99a8a9,'window');
   s.box(x,(height+h)*.5,z,frameless?.013:.046,height-h,frameless?.039:.094,frame,'trim');
   s.box(x,height-.038,z,width,.074,.094,frame,'trim');
   s.solid(x,(height+h)*.5,z,width,height-h,.088)
 }
 if(sign){
   const bg=white?0xede9df:0x293c37;
   s.box(x,h+.405,z+.085,width*.932,.471,.079,bg,'trim');
   s.sign(sign,x,h+.403,z+.129,width*.86,.377,{sub,color:white?'#244739':'#ffecc4',weight:600,density:145})
 }
 s.box(x,.009,z,width-.041,.018,.23,0x9f9d91,'trim');
 if(!frameless)s.box(x,.012,z-.824,width+.225,.018,1.245,0x4a5250,'trim')
}
export function alcove(k,s,x,z,width,depth,label,opts={}){
 const {finish=ochre,door=2.13,height=3.94,frame=graphite,head=3.66,open=false}=opts,half=width/2;
 for(let d of [-1,1]){
   s.box(x+d*(half-.079),height/2,z-depth/2,.16,height,depth+.13,finish,'shell',true);
   s.box(x+d*(half-.078),.123,z-depth/2,.181,.244,depth+.13,0x757774,'trim');
 }
 s.box(x,height-.145,z-depth/2,width,.288,depth+.061,finish,'shell');
 if(!open){
  const o={frame,sill:.042,head:head-.016,height:height-.182,finish,cross:2.674,n:2};
  glazing(s,x-half+.086,x-door*.5,z-depth,o);
  glazing(s,x+door*.5,x+half-.086,z-depth,o);
  entrance(k,s,x,z-depth,door,label,{...opts,height:head});
 }
 const soffit=opts.soffit||height-.289;
 s.box(x,soffit-.013,z-depth*.49,1.351,.029,.156,0x656056,'inside');
 s.box(x,soffit-.032,z-depth*.49,1.298,.013,.108,0xfffcf0,'glow');
 s.light(x,soffit-.437,z-depth*.48,6.48,5.81,0xffebcb)
}
// The surrounding D.surface triangulation is sampled for the landing. Collision
// and visible mesh are generated from identical vertices at door thresholds.
export function approach(s,x,z,width,len,c=0xc3bdb1,opts={}){
 let last=null,cols=opts.cols||4,steps=opts.steps||Math.max(1,Math.ceil(len/1.32));
 let index=[],points=[];
 for(let i=0;i<=steps;i++){
  for(let j=0;j<=cols;j++){
   let u=x+(j/cols-.5)*width,v=z+i/steps*len;
   let g=s.point(u,v),y=Math.max(g+.021,(1-i/steps)*.014+(s.point(u,z+len)+.026)*i/steps);
   points.push(s.at(u,y,v));
   const t=points.length-1;
   if(i&&j)index.push(t-cols-2,t-1,t,t-cols-2,t,t-cols-1)
  }
 }
 opts.k.surface(s.l,opts.mat==='brick'?'entryBrick':opts.mat||'paint',points,index,c,null,true)
}
export function roomFloor(s,x,z,w,d,mat='tile',tint=0xefe7d6){
 s.box(x,-.029,z,w,.068,d,tint,mat);
}
export function canopy(s,x,z,w,d,h=3.87,stripe=false,c=ivory){
 for(let i of [-.5,.5]){
   s.box(x+i*w,h,z,.129,.197,d+.08,c,'shell');
   s.box(x,h,z+i*d,w+.031,.23,.112,c,'shell')
 }
 if(stripe){
  // A continuous clear rain panel is assumed over the visible battens.
  s.cover(x,h+.101,z,w,.02,d);
  let num=Math.ceil(w/.186);
  for(let j=0;j<num;j++)s.box(x-w*.5+(j+.5)*w/num,h+.036,z,.057,.11,d,0xd0d2cb,'shell');
 }else s.box(x,h+.014,z,w,.116,d,c,'shell')
}
export function post(s,x,z,w=.585,y=0,h=3.926,c=ivory){
 s.box(x,y+h*.5,z,w,h,w,c,'shell',true);
 s.box(x,y+.153,z,w+.031,.306,w+.033,0xbcb6a9,'trim')
}
export function sketchWindow(s,a,b,z=0,head=3.49,sill=.62,num=2,c=ivory){
 wall(s,a,b,z,c);
 const w=(b-a)/num;
 for(let j=0;j<num;j++){
  let p=a+w*(j+.5);
  s.skin(p,(head+sill)/2,z+.116,w*.727,head-sill,0x456066,'pane');
  s.box(p,sill-.03,z+.131,w*.746,.087,.132,0xb9bbb4,'trim')
 }
}
export function lightgrid(s,x,z,w,d,opt={}){
 const {m=Math.max(1,Math.round(w/4.566)),n=Math.max(1,Math.round(d/4.44)),h=3.537,style=0,live=0}=opt;
 if(style===1){
  s.box(x,h+.07,z,w,.121,d,0xd9d7cf,'wire');
  for(let j=0;j<=m;j++)s.box(x+w*(j/m-.5),h-.031,z,.152,.07,d,0xf9f7ed,'inside');
  for(let j=0;j<=n;j++)s.box(x,h-.031,z+d*(j/n-.5),w,.074,.142,0xf7f4eb,'inside')
 }else if(style===2){
  s.box(x,h+.167,z,w,.18,d,0x33302c,'inside');
  for(let j=0;j<=w/.143;j++)s.box(x-w/2+j*.143,h+.052,z,.071,.151,d,0xad8150,'inside')
 }else s.box(x,h+.105,z,w,.186,d,0xf6f3ec,'inside');
 for(let u=0;u<m;u++)for(let v=0;v<n;v++){
  let X=x+w*((u+.5)/m-.5),Z=z+d*((v+.5)/n-.5);
  if(style===1)for(let r of [-.89,.89])for(let t of [-.99,.99]){
    s.box(X+r,h-.001,Z+t,.259,.024,.142,0xadaea9,'inside');
    s.box(X+r,h-.012,Z+t,.232,.008,.112,0x797771,'inside');
    for(let dx of [-.058,.058])s.pipe(X+r+dx,h-.021,Z+t,.046,.017,0xfff0c8,'glow',9)
  }
  else if(style===3){
   const W=u%2===1?.884:1.512;
   s.box(X,h-.236,Z,W,.431,1.226,0xece8e2,'inside');
   s.box(X,h-.457,Z,W-.058,.038,1.189,0xffefd0,'glow')
  }else for(let a of [-1.04,1.04])s.box(X+a,h-.038,Z,.157,.065,.154,0xfff5e1,'glow');
  if(live&&((u+2*v)%live===0))s.light(X,h-(style===3?.885:.593),Z,8.76,6.42,0xffedd1)
 }
}
export function screen(s,x,y,z,w,label,sub='SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY'){
 const h=w*.5625;
 s.box(x,y,z,w+.081,h+.092,.092,0x242525,'inside');
 s.sign(label,x,y,z+.053,w,h,{style:'screen',sub,density:132});
 s.box(x+w*.412,y-h*.5-.023,z+.052,.009,.008,.004,0x94ffb7,'glow')
}
export function ac(s,x,z){
 s.box(x,1.023,z,.672,2.046,.396,0xe5e3de,'inside',true);
 for(let i=0;i<7;i++)s.box(x,1.642+i*.053,z+.204,.548,.038,.032,0x575650,'inside');
 s.box(x,1.459,z+.206,.327,.065,.024,0x262b2d,'inside');
 s.box(x+.083,1.459,z+.222,.034,.019,.008,0xcce5bb,'glow');
 s.box(x,.274,z+.212,.511,.247,.017,0xd2d1c9,'inside')
}
export function shut(s,x,z,w=1.17,label=''){
 s.box(x,1.108,z,w+.106,2.217,.112,0x5a4a3f,'inside');
 s.box(x,1.061,z+.067,w,2.122,.057,0x98694c,'inside');
 s.box(x+w*.33,1.012,z+.131,.132,.042,.083,chrome,'inside');
 if(label)s.sign(label,x,1.623,z+.101,w*.76,.146,{color:'#fff4d8',density:144})
}
export function fern(s,x,y,z,size=.69,tint=0x4b7339,n=9){
 const b=s.sub(x,y,z);
 for(let j=0;j<n;j++){
  const a=j*2.4,angle=.65+j%4*.139;
  let r=(.141+.061*(j%3))*size;
  b.shape('blade',r*Math.sin(a),size*(.212+j%3*.065),r*Math.cos(a),.271*size,.627*size,.453*size,j%3===2?0x658d4c:tint,'leaf',a,angle)
 }
}
export function fig(s,x,z,h,c,base=.195,branches=4){
 const R=seeded(Math.floor((x*23913+z*6917)*1e3+477382));
 for(let j=0;j<branches;j++){
   const a=TAU*j/branches+.515+R()*.616,t=j/branches;
   const f=s.sub(x,base,z,a),u=h*(.082+.036*t),v=(.038+.104*t)*h,high=(.883-.171*t+.032*R())*h;
   const bark=0x594337;
   f.rod([.012,-.038,0],[u*.478,.42*h,v*.257],.0144*h,bark,'inside',8,.74);
   f.rod([u*.478,.412*h,v*.257],[u,high,v],.0087*h,bark,'inside',8,.471);
   for(let b=0;b<10;b++){
    const off=.367+.635*b/10,aa=b*2.3993+.277*R(),l=.193+.042*R();
    const y=high*off,d=.286+R()*.491+.421*(1-off),tip=f.sub(u*off,y,v*off,aa);
    const out=h*(.026+.5*l*Math.sin(d)),cy=h*(.517*l*Math.cos(d));
    const green=[c,0x3b5d30,0x344d26,0x5c7236,0x426435];
    tip.rod([0,0,0],[0,.034*h,.051*h],.0034*h,0x677738,'inside',7);
    tip.shape('fig',0,cy+.013*h,out,l*.693*h,l*h,l*h,green[b%5],'broad',0,d,.399*(R()-.5))
   }
 }
}
export function potted(s,x,z,h=1.2,c=0xe0ddd3,y=0,hit=true){
 const size=h*.214;
 s.pipe(x,y+size*.689,z,size*.537,size*1.38,c,'inside',16,1.199,hit);
 s.pipe(x,y+size*1.317,z,size*.663,.047,c,'inside',16,1);
 s.pipe(x,y+size*1.378,z,size*.58,.032,0x41352c,'inside',16,1);
 s.contact(x,y+.006,z,size*2.465,size*2.458);
 fig(s,x,z,h*.77,0x456b3c,y+size*1.381,h>1.15?4:3)
}
export function planter(s,x,z,w,d=.476,h=1.146,wooden=false){
 const C=0xc49158;
 s.box(x,h*.5,z,w,h,d,0x976946,'inside',true);
 for(let j=0;j<w/.146;j++){
  const wx=x-w*.5+(j+.5)*.145;
  s.box(wx,h*.5,z,.143,h,d+.052,j%3?0xe9af68:0xf6ce88,wooden?'cedar':'inside')
 }
 s.box(x,h-.026,z,w+.054,.058,d+.078,C,'inside');
 if(wooden){
  const rng=seeded(Math.floor(x*12097));
  for(let i=0;i<w/.112;i++){
    const u=x-w*.5+.087+i*.109+.053*(rng()-.5);
    s.shape('sprig',u,h+.076+rng()*.054,z+.158*rng(),.286+rng()*.106,.261+rng()*.21,.335,rng()>.58?0x74933a:0x59833c,'sprig',rng()*TAU,rng()*.5);
    if(rng()<.338)s.shape('sprig',u,h-rng()*.076,z+.231,.179+rng()*.128,.183+rng()*.219,.288,0x678f35,'sprig',1.49*rng(),PI*.576,.12+rng()*.44)
  }
 }
 for(let i=0;i<w/.28;i++)fern(s,x-w*.5+.123+i*.28,h-.031,z,wooden?.285+.13*Math.sin(i*1.631+x):.472,0x43692d,5)
}
export function bench(s,x,z,w=2.096,r=0,label='长椅'){
 const f=s.sub(x,0,z,r);
 for(let j of [-1,1]){
   f.box(j*(w*.5-.233),.209,0,.097,.418,.459,0x3d4849,'trim');
   f.box(j*(w*.5-.233),.634,.239,.081,.503,.066,0x3d4849,'trim')
 }
 for(let j=-2;j<=2;j++)f.box(0,.419,j*.103,w,.057,.096,0xa67147,'inside');
 for(let j of [.592,.794])f.box(0,j,.234,w,.153,.048,0xb17a4b,'inside');
 f.solid(0,.233,0,w,.466,.495);
 f.solid(0,.662,.232,w,.518,.09);
 f.contact(0,.003,0,w*1.37,1.12);
 let n=Math.floor(w/.597);for(let j=0;j<n;j++)f.seat(w*((j+.5)/n-.5),.451,-.047,0,label)
}
export function planterFlowers(s,x,z,scale=1,c=0xcb3345,petals=15){
 const rand=seeded(Math.abs(x*3791+z*3727)|0);
 for(let j=0;j<petals;j++){
   let a=rand()*TAU,r=Math.sqrt(rand())*scale*.398;
   let u=x+Math.cos(a)*r,v=z+Math.sin(a)*r*.79,ht=scale*(.338+rand()*.256),rot=rand()*TAU;
   s.shape('sprig',u,ht-.088,v,scale*.279,scale*.291,scale*.279,j%2?0x456b38:0x496931,'sprig',a,.473*(rand()-.5));
   s.rod([u-.031,ht-.243,v-.033],[u,ht,v],.0041,0x5a623c,'inside',6);
   for(let k=-1;k<2;k++){
    let b=rot+k*2.094,t=(.068+.042*rand())*scale;
    s.shape('petals',u+.037*Math.sin(b),ht-.025*rand(),v+.041*Math.cos(b),t,t,t,k===0?0xe83c59:j%4?c:0xf5606d,'bloom',b,.48+rand()*.75);
    s.shape('berry',u+.037*Math.sin(b),ht+.009,v+.041*Math.cos(b),.021,.022,.022,0xe68131,'bloom')
   }
 }
}
