import {Y,W,D,H,plenum,alcove,recess,steel,porcelain,brass,frame} from './space.js';
import {cutwall,grille} from '../common.js';
const cove=0xf4f1eb,face=0xb9b6b4,accent=0x857f77;
function plaster(f,l,r,y,to,depth=.005,cuts=true){
 // Lacquered sound panels. Each 1.11 m face is edged by a 2.5 mm joint.
 const n=Math.max(1,Math.round((r-l)/1.114)),d=(r-l)/n;
 for(let j=0;j<n;j++){
   const q=l+d*(j+.5),t=to-y;
   f.box('inside',q,y+t*.5,depth,d-.0032,t-.0032,.008,j%3?face:0xbbb8b4);
   if(cuts&&j<n-1)f.box('inside',q+d*.5,y+t*.5,depth+.003,.0038,t,.003,accent)
 }
}
function panels(f,l=0,r=f.L,offset=.003,high=H,low=Y){
 const z=offset;
 if(r<=l+.01)return;
 const y=Y+2.444;
 if(low<y){
    plaster(f,l,r,low,y,z);
    if(low<=Y+.01)f.box('trim',(l+r)/2,Y+.056,z+.012,r-l,.111,.017,0xc8ad85)
 }
 f.box('inside',(l+r)/2,y,z+.003,r-l,.0034,.004,accent);
 if(y<high){
    const top=Y+3.009;
    if(top<high-.06){
       plaster(f,l,r,y,top,z);plaster(f,l,r,top,high,z);
       f.box('inside',(l+r)/2,top,z+.003,r-l,.0032,.005,0xaba39b)
    }else plaster(f,l,r,y,high,z)
 }
}
function spot(k,x,y,z,shine=true){
 k.beam('trim',[x,y+.006,z],[x,y-.013,z],.089,0xd7d3ce,1,16);
 k.beam('inside',[x,y-.013,z],[x,y-.014,z],.074,0xcdc9c4,1,16);
 k.beam(shine?'glow':'inside',[x,y-.014,z],[x,y-.017,z],.058,shine?0xfff8eb:0xe0d8c9,1,16)
}
function returnAir(k,x,z,a,b,y,along){
 k.box('inside',x,y-.003,z,a,.006,b,0x4b4946);
 const move=(u,d,l,h,col)=>k.box('trim',x+(along?d:u),y-.009,z+(along?u:d),along?h:l,.009,along?l:h,col);
 const width=along?a:b,L=along?b:a;
 for(let i=-2;i<=2;i++)move(0,width*i*.1925,L,.006,0xb6b4b0);
 for(let u=-L*.5+.07;u<L*.5;u+=.527)move(u,0,.009,width,0xb6b4b0)
}
function projector(k,x,z,second=false){
 const y=H-.305,b=second?.251:.497,c=second?.203:.355;
 k.box('inside',x,H+.103,z,.173,.026,.137,0xdedbd6);
 k.beam('trim',[x,H+.104,z],[x,y+.067,z],.023,0xe3e1da,1,12);
 for(const h of [.214,.112])k.beam('inside',[x,y+h,z],[x,y+h-.015,z],.026,0x898783,1,12);
 k.box('inside',x,y,z,b,.146,c,0xf5f2ea);
 k.box('trim',x,y-.067,z,b+.002,.012,c+.002,0xaaa9a7);
 for(let n=-2;n<=2;n++){
    k.box('inside',x+b*.239,y+n*.017,z-.5*c-.004,b*.354,.008,.008,0xa6a1a0);
    k.box('trim',x-.5*b-.003,y+n*.017,z+.008,.008,.008,c*.672,0x7e7c79)
 }
 k.box('beacon',x+.42*b,y-.033,z+c*.5+.003,.015,.008,.007,0x68ada7);
 const h=x-.213*b,r=second?.033:.064;
 for(const [n,m,color,mat] of [[0,r,0x33323a,'seatBase'],[.031,r*.817,0x254755,'inside'],[.038,r*.562,0xe8efce,'beacon']])
   k.beam(mat,[h,y,z-c*.5-n],[h,y,z-c*.5-.034-n],m,color,1,16);
 const p=[x+b*.43,y+.072,z+c*.4],q=[x+.178,y+.161,z+.063];
 k.beam('seatBase',p,q,.006,frame);k.beam('seatBase',q,[x+.017,y+.159,z],.006,frame)
}
function ceiling(k){
 const upper=H+.121;
 const margin=.793,left=margin,right=W-margin,end=D-margin;
 k.box('hall',W/2,upper+.056,D/2,W,.112,D,cove);
 // Lower borders and concealed warm light at the four edges.
 for(const [x,z,w,d]of [[left*.5,D/2,left,D],[W-left*.5,D/2,left,D],[W/2,margin*.5,W-2*left,margin],[W/2,D-margin*.5,W-2*left,margin]])
    k.box('hall',x,H+.041,z,w,.082,d,cove);
 for(const x of [left,right]){
    k.box('inside',x,H+.055,D/2,.028,.115,D-2*margin,0xf2ede5);
    k.box('glow',x,H+.072,D/2,.039,.081,D-2*margin,0xffce8f)
 }
 for(const z of [margin,D-margin]){
    k.box('inside',W/2,H+.055,z,right-left,.116,.028,0xf4efe7);
    k.box('glow',W/2,H+.072,z,right-left,.081,.039,0xffce8f)
 }
 for(let i=0;i<5;i++){
    const z=1.546+i*1.708;
    spot(k,W-.387,H,z);spot(k,.377,H,z)
 }
 for(let i=0;i<3;i++){
    const x=3.706+1.542*i;
    k.box('trim',x,upper-.012,5.538,.314,.026,5.871,0xdedbd4);
    k.box('glow',x,upper-.028,5.538,.269,.012,5.832,0xf7faff)
 }
 returnAir(k,1.833,5.184,.212,7.241,upper,true);
 returnAir(k,W-1.656,5.245,.07,7.202,upper,true);
 for(let i=0;i<3;i++)for(const x of [1.243,W-2.413]){
    const z=1.677+i*3.291;
    k.beam('inside',[x,upper,z],[x,upper-.031,z],.036,0xebe7df,1,10);
    k.beam('trim',[x,upper-.031,z],[x,upper-.055,z],.019,0x9c9a91);
    k.beam('seatBase',[x,upper-.055,z],[x,upper-.062,z],.02,0x655a52)
 }
 for(const [x,z]of [[4.33,2.731],[4.33,7.984]]){
    k.beam('inside',[x,upper,z],[x,upper-.054,z],.109,0xeeeae2,1,14);
    k.beam('trim',[x,upper-.034,z],[x,upper-.039,z],.112,0xafa79e,1,14)
 }
 projector(k,W-2.432,4.744,true);
 k.box('hall',alcove*.5,plenum+.211,-recess*.5,alcove,.422,recess,cove);
 const soffit=k.axis(.019,-.016,alcove,-.016);
 grille(k,soffit,alcove*.504,plenum+.21,.003,4.033,.252,accent);
 for(const x of [.92,2.68,4.487])spot(k,x,plenum,-1.266);
}
function foyer(k,notice){
 const start=alcove+.175,x=(start+W)/2,w=W-start;
 k.block('plaster',start,-3.808,W,-3.647,Y,H,porcelain,true);
 k.box('hall',x,Y+3.08,-1.89,w,.125,3.561,porcelain);
 for(let j=0;j<17;j++)k.box('honey',x,Y+2.977,-.257-j*.2,w,.118,.061,0xc3a474);
 for(const u of [x-1,x+1])k.box('glow',u,Y+2.915,-1.948,1.113,.018,.079,0xfff7e5);
 const f=k.axis(start,-3.647,W,-3.647);
 notice.place(f,2.088,Y+1.671,1.56,.331,'环境科学与工程学院','SCHOOL OF ENVIRONMENTAL SCIENCE AND ENGINEERING',0,.032);
 for(let j=0;j<5;j++)f.box('trim',.352+j*.813,Y+.719,.009,.004,1.271,.011,0xbcb8b1);
 for(let sign of [-1,1])f.box('trim',2.087+sign*.979,Y+1.659,.017,.016,.733,.021,0xbb8142);
}
function curtain(k){
 // Recessed west glazing already belongs to the exterior facade. The light
 // gaps between the blind and the reveal are intentionally kept visible.
 for(let i=0;i<4;i++){
    const z= -2.541+i*3.186;
    k.box('trim',.129,H-.035,z+1.579,.113,.052,3.165,0xd7d1c4);
    let p=[.148,Y+.054,z+.021];
    for(let q=1;q<=96;q++){
       const v=z+.021+q*.03249,r=.15+.037*Math.sin(.785398*q);
       const t=q%7===0?0xb5aca3:0xcabfb2;
       const a=[r,Y+.054,v],top=z< -1?plenum:H;
       k.face('fabric',a,p,[p[0],top-.055,p[2]],[r,top-.055,v],t);
       p=a
    }
 }
 k.collision(.133,Y+1.47,3.81,.16,2.94,12.694);
}
export function shell(k,notice){
 k.floor('maeStone',-.052,-3.647,W+.011,D,Y,0xe8e5dc,2.14,2.14);
 k.collision(W/2,Y-.008,(D-3.673)/2,W,.016,D+3.68);
 k.block('plaster',-.06,D,W,D+.174,Y,H+.144,porcelain,true);
 k.block('plaster',-.066,-recess-.162,alcove+.168,-recess,Y,plenum+.184,porcelain,true);
 k.block('plaster',alcove,-.151,W,0,Y,H+.116,porcelain,true);
 const end=k.axis(alcove+.084,-3.646,alcove+.084,-.009);
 cutwall(k,end,Y,H-Y,[[3.646-1.465-.9905,3.646-1.465+.9905,2.476]],porcelain,.168);
 panels(k.axis(alcove,0,W,0));panels(k.axis(.006,-recess,alcove,-recess),0,alcove-.008,.003,plenum);
 panels(k.axis(W,D,.002,D));
 const right=k.axis(W,D,W,0),a=D-3.009,b=D-1.941;
 panels(right,0,a);panels(right,b,D);panels(right,a,b,.003,H,Y+2.189);
 const corner=k.axis(alcove,-recess,alcove,0);
 panels(corner,.001,.088,.004,plenum);panels(corner,2.0705,recess,.004,plenum);
 const lip=k.axis(alcove,-2.538,alcove,-.003);
 notice.place(lip,2.294,Y+1.585,.195,.143,'804','',1,.012);
 k.box('trim',W-.02,Y+1.65,3.027,.019,3.324,.032,0xf7f2e7);
 const sockets=k.axis(0,-recess,alcove,-recess);
 sockets.box('inside',3.833,Y+1.346,.023,.511,.088,.018,0xf9f7ee);
 for(let i=-1;i<=2;i++){
    const x=3.762+.119*i;
    k.beam('seatBase',[x,Y+1.346,-recess+.034],[x,Y+1.346,-recess+.04],.031,0x373737,1,10)
 }
 k.box('trim',3.951,Y+1.557,-recess+.014,.348,.387,.022,0x169194);
 k.box('inside',3.951,Y+1.541,-recess+.027,.298,.311,.006,0xedebe2);
 for(let j=0;j<8;j++)k.box('inside',3.946,Y+1.646-.027*j,-recess+.031,.207+.032*Math.cos(j),.006,.003,0x867e6b);
 k.box('inside',7.168,Y+.283,.03,.121,.101,.034,0xebe6d9);
 k.box('inside',6.846,Y+.283,.03,.194,.101,.034,0xebe6d9);
 ceiling(k);curtain(k);foyer(k,notice)
}

// Warm concealed light behind the open ceiling edge. The existing common
// material supplies exposure and circuit dimming. Only these four strips
// receive the amber diffuser tint seen in the room photographs.
export function diffuseCove(k){
 const m=k.mat.glow,old=m.onBeforeCompile,code=m.customProgramCacheKey();
 m.onBeforeCompile=function(s,r){
   old.call(this,s,r);
   if(!s.fragmentShader.includes('varying vec3 sciP;'))return;
   s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',`
    #include <emissivemap_fragment>
    if(sciP.y>36.445&&sciP.y<36.542&&sciP.z>57.10&&sciP.z<65.88&&sciP.x>1.26&&sciP.x<9.69){
       vec2 v=abs(abs(sciP.xz-vec2(5.462,61.484))-vec2(4.157,4.316));
       if(min(v.x,v.y)<.028)totalEmissiveRadiance*=vec3(.733,.404,.153);
    }
   `)
 };
 m.customProgramCacheKey=()=>code+'-804-cove'
}
