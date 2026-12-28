// Static exhibit inferred from the background of the department visit photo.
// The enclosure and painted forms describe the visible surfaces only.
import {G} from './frame.js';
import {cutwall,section,ivory,steel} from './common.js';
import {PI,TAU,rand} from '../science/kit.js';
import {seat,pad} from './furnishings.js';

const Y=G+.02,white=0xf0f0ec,black=0x1a1c20;
const aluminium=0xb9b7b0;
function backdrop(k,f){
 const {T,mat}=k;
 const s=document.createElement('canvas');s.width=512;s.height=444;
 const c=s.getContext('2d'),r=rand(74812);
 c.fillStyle='#181818';c.fillRect(0,0,512,444);
 for(let j=0;j<13;j++)for(let i=-1;i<9;i++){
    const x=(i+(j%2)/2)*64,y=j*37;
    const base=44+Math.ceil(r()*16);
    c.fillStyle='rgb('+base+','+(base+1)+','+(base+2)+')';
    c.strokeStyle='#54575a';c.lineWidth=6;
    c.beginPath();
    for(let m=0;m<6;m++){
      let a=(m+.5)*TAU/6;c.lineTo(x+35*Math.cos(a),y+35*Math.sin(a))
    }
    c.closePath();c.fill();c.stroke();
    c.strokeStyle='#151619';c.lineWidth=4;c.beginPath();
    c.moveTo(x-31,y+15);c.lineTo(x-31,y-15);c.lineTo(x,y-34);c.lineTo(x+31,y-15);c.stroke()
 }
 const tex=new T.CanvasTexture(s);tex.colorSpace=T.SRGBColorSpace;
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4;
 const m=mat.displayCells=mat.inside.clone();
 m.name='力航 · 展架背板';m.map=tex;m.onBeforeCompile=mat.inside.onBeforeCompile;
 m.customProgramCacheKey=()=> 'northDisplayBacking';
 const dispose=k.materials.dispose;
 k.materials.dispose=()=>{tex.dispose();dispose()};
 f.box('seatBase',2,Y+1.34,-.318,2.407,2.338,.437,0x1a1e21);
 f.side('displayCells',.808,3.192,Y+.141,Y+2.531,-.087,0xffffff,[0,0,5.51,0,5.51,6.349,0,6.349]);
 f.solid(2,Y+1.246,-.201,2.548,2.469,.684);
 for(let u of [.774,3.226]){
    f.box('trim',u,Y+1.369,-.063,.065,2.5,.129,aluminium);
    f.box('rail',u+.014,Y+1.365,.007,.012,2.503,.008,steel);
    for(let h of [.183,.295,2.454,2.51])k.beam('seatBase',f.at(u,Y+h,.014),f.at(u,Y+h,.022),.0091,black);
    f.box('trim',u,Y+.129,-.23,.129,.057,1.019,aluminium);
    for(let v of [-.683,.182]){
      k.beam('seatBase',f.at(u-.036,Y+.059,v),f.at(u+.036,Y+.059,v),.054,0x343233,1,11);
      k.beam('trim',f.at(u,Y+.069,v),f.at(u,Y+.118,v),.014,steel)
    }
 }
 for(let h of [.14,2.581]){
   f.box('rail',2,Y+h,-.064,2.518,.066,.131,aluminium);
   f.box('inside',2,Y+h+.023,.003,2.505,.013,.007,white)
 }
}
// Sculpted shells with separate painted and unpainted sections.
function sculpture(k,f){
 const {face,beam,shape}=k;
 const p=(u,h,d=.991)=>f.at(2+u,Y+h,d);
 const rings=[[.545,.014],[.614,.039],[.749,.089],[.903,.145],[1.011,.177],[1.142,.19],
   [1.284,.194],[1.412,.181],[1.552,.158],[1.682,.124],[1.803,.094],[1.897,.069],[1.957,.038],[1.981,.014]];
 const point=([y,r],j)=>p(r*Math.cos(TAU*j/32),y,.991+r*.712*Math.sin(TAU*j/32));
 for(let i=1;i<rings.length;i++)for(let j=0;j<32;j++){
    const a=rings[i-1],b=rings[i],t=i===9?0xe5e3dc:i===6?0xe9e8e1:white;
    face('inside',point(a,j),point(b,j),point(b,j+1),point(a,j+1),t)
 }
 const belly=(u,h)=>p(u,h,1.115-.024*((h-1.179)/.294)**2-.026*(u/.119)**2);
 for(let i=0;i<7;i++)for(let j=0;j<10;j++){
    const q=(i,j)=>belly((i-3.5)*.034,.941+j*.054);
    face('inside',q(i,j),q(i+1,j),q(i+1,j+1),q(i,j+1),0xf7f6ed)
 }
 // Thin seam and an external mounting yoke are visible in front of the screen.
 for(let s of [-1,1]){
    const outline=[[.03,.451],[.053,.512],[.395,.223],[.459,.076],[.338,.073],[.04,.355]];
    for(let v of [.976,1.006]){
      const loop=outline.map(([x,h])=>p(x*s,h,v));
      if(s*(v-.99)>0)loop.reverse();
      for(let i=1;i<loop.length-1;i++)face('seatBase',loop[0],loop[i],loop[i+1],loop[i+1],black)
    }
    for(let i=0;i<outline.length;i++){
       const [x,h]=outline[i],[X,H]=outline[(i+1)%outline.length];
       face('seatBase',p(x*s,h,.976),p(x*s,h,1.006),p(X*s,H,1.006),p(X*s,H,.976),0x303034)
    }
    const verts=[[.105,1.334],[1.179,1.272],[1.205,1.222],[1.178,1.014],[.123,.999]];
    for(let d of [.963,1.018]){
       const path=verts.map(([x,y])=>p(x*s,y,d));
       if(s*(d-.991)>0)path.reverse();
       for(let j=1;j<path.length-1;j++)face('inside',path[0],path[j],path[j+1],path[j+1],white)
    }
    for(let j=0;j<verts.length;j++){
       const [u,h]=verts[j],[U,H]=verts[(j+1)%verts.length];
       face('inside',p(s*u,h,.963),p(s*u,h,1.018),p(s*U,H,1.018),p(s*U,H,.963),0xe2e2df)
    }
    f.box('inside',2+s*.692,Y+1.052,1.019,.673,.009,.004,0xbbbebc);
    f.box('seatBase',2+s*.711,Y+1.256,.974,.087,.315,.113,0x2a2a27);
    f.box('inside',2+s*.711,Y+1.118,.981,.079,.334,.108,white);
    beam('seatBase',p(s*.711,1.381,.975),p(s*.711,1.531,.975),.041,0x282927,1,12);
    beam('trim',p(s*.711,1.506,.975),p(s*.711,1.557,.975),.023,0xababab,1,12);
    const x=s<0?1.673:2.377;
    f.box('inside',x,Y+1.168,1.022,.269,.073,.004,0xe7e6e2)
 }
 beam('seatBase',p(0,.077),p(0,.61),.034,0x191e25,1,12);
 for(const h of [.437,.534])beam('trim',p(0,h-.026),p(0,h+.024),.05,0x252927,1,16);
 for(let d of [-1,1])f.box('seatBase',2+d*.393,Y+.061,.928,.132,.049,.314,0x222124);
 for(let x of [1.731,2.264,2.948]){
    const p=f.at(x,Y+.049,.299);
    k.shape('honey','box',p,[.213,.091,.122],0xbe905f,f.a)
 }
 f.solid(2,Y+.919,.976,.387,1.87,.289);f.solid(2,Y+1.165,.99,2.328,.335,.154);
 f.solid(2,Y+.234,.987,.848,.468,.297);
 k.floor('shadow',46.193,2.133,48.516,6.363,Y+.004,0x201e1c,2.323,4.23,0,0);
 // Small suspended model, kept static with fine hanging threads.
 const M=(x,y,d)=>f.at(1.854+.958*x+.286*d,Y+2.146+y-.193*x,.721-.286*x+.958*d);
 const line=(a,b,r,c)=>beam('inside',M(...a),M(...b),r,c,1,10);
 line([0,0,-.59],[0,0,.376],.042,white);line([0,0,.376],[0,0,.513],.029,0xe3e3dc);
 line([-.527,0,.128],[.527,0,.128],.041,white);line([-.198,.039,-.496],[.198,.039,-.496],.029,white);
 line([0,.015,-.51],[0,.134,-.563],.027,white);
 for(let x of [-.32,.32])beam('rail',M(x,0,.121),M(x,2.385,.121),.0015,0x777571);
 const band=0x222526;
 for(let i=0;i<4;i++){
   const x0=45.433,z0=2.67,X=48.262,Z=5.889;
   const px=[x0,X,X,x0],pz=[z0,z0,Z,Z];
   const t=(i+1)%4,a=k.axis(px[i],pz[i],px[t],pz[t]);
   for(let j=0;j<a.L-.023;j+=.074){
      const l=Math.min(a.L-j,.074);a.box('inside',j+.5*l,Y+.002,.015,l,.003,.038,Math.round(j/.074)%2?band:0xe4be5d)
   }
 }
}
export function exhibit(k,art,doors,P){
 const {box,block,axis}=k;
 const f=axis(43.649,10.902,54.722,10.902),d=8.73;
 cutwall(k,f,G,5.741,[[d-1.041,d+1.041,2.579]],0xe6e3dc,.157);
 doors.pair(f,d,2.082,'力航实物展示区',true,G);
 art.place(f,d,2.99,1.889,.431,'力航实物展示','AIRCRAFT MODELS',0,.097);
 section(k,'力航教学区 · 模型展示',[43.67,.28,54.68,10.865],Y,5.81,30.19,()=>{
   k.floor('maeStone',43.685,.252,54.635,10.886,Y,0xf3f3ef,.978,.978);
   k.collision(49.14,Y-.015,5.575,10.905,.03,10.619);
   block('hall',43.703,.264,54.642,10.827,5.669,5.793,0x34353a);
   for(let j=0;j<4;j++){
      const x=45.077+j*2.686;
      box('seatBase',x,4.373,5.471,.322,.225,10.277,0x404147);
      for(let d of [1.314,3.873,6.442,8.988]){
         box('trim',x,5.02,d,.021,1.349,.032,0x676972);
         box('trim',x,4.062,d,.011,.59,.011,0x777a76);
         box('seatBase',x,3.841,d,.252,.145,1.717,black);
         box('glow',x,3.757,d,.214,.04,1.696,0xfff7dd)
      }
   }
   for(let v of [2.15,5.54,8.91])box('seatBase',49.133,5.244,v,10.891,.604,.414,0x444449);
   box('inside',43.789,2.306,4.317,.14,4.421,5.133,0x222425);
   const o=axis(46.167,6.278,46.167,2.278);
   backdrop(k,o);sculpture(k,o);
   for(let j=0;j<5;j++){
      const x=44.94+j*.933;
      box('inside',x,Y+1.071,10.484,.911,2.108,.546,0xbabbb6,0,true);
      for(let d of [-1,1]){
        box('inside',x+.227*d,Y+1.099,10.194,.447,2.022,.034,0xd8d8d3);
        box('rail',x+d*.061,Y+1.083,10.153,.018,.161,.055,steel);
        for(let u=0;u<3;u++)box('inside',x+.229*d,Y+.234+u*.034,10.173,.239,.007,.009,0x8e8e88)
      }
   }
   box('honey',54.194,Y+.755,4.112,.811,.063,6.193,0xd6ba91);
   k.collision(54.194,Y+.385,4.112,.801,.774,6.191);
   for(let z of [1.153,3.217,5.012,7.04]){
      box('inside',54.187,Y+.348,z,.706,.706,.062,0xc2c2c1)
   }
   for(let z of [2.115,5.98]){
      seat(k,53.348,Y,z,PI*.5,'mesh','模型展示桌座位');
      const s=k.out.seating.at(-1);
      s.hallCrowd=()=>false;
      s.posture={floorY:k.elevation+Y,deskY:k.elevation+Y+.787,kneeY:k.elevation+Y+.723,deskEdge:.441};
      k.collision(53.348,Y+.314,z,.522,.628,.484);
      pad(k,54.018,Y+.787,z,0x3d565c,.658)
   }
   box('inside',47.266,3.996,.466,6.312,.163,.177,0xe8e7dc);
   box('fabric',47.266,3.805,.482,6.296,.257,.045,0xd8d3c7);
   art.place(axis(43.734,9.714,43.734,6.714),1.4,1.677,1.139,.268,'智能无人机实验室','AIRCRAFT EXHIBIT',1,.011);
   art.place(axis(54.63,1.767,54.63,5.639),2.016,1.82,1.387,.324,'航空教学模型','AEROSPACE ENGINEERING',1,.02)
 });
 k.spawn('力航 · 模型展示区',[51.848,Y+1.659,5.618],[46.821,Y+1.198,4.291],
   '静态样机和背板按校方参观照重建，所在开间、周边桌柜和陈列位置为推断。','室内')
}
