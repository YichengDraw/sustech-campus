import {PI} from '../../center/kit.js';
import {child,group,ivory,steel,ash,iron,ink,pane,fins,deck,windowWall,route,spot} from './model.js';
const grey=[0xb6b8b7,0xc7c7c4,0xadadad,0xb6b7b6,0xa4a5a5,0xbcbcba,0xcbcbc8];
export const faceGrey=0xbabbb9;
// The teaching buildings have the same shallow rectangular roof frame as
// Lychee Hills 6. Each facade has an independent window rhythm.
export function trellis(f,w,d,y,n=14){
 const {k}=f;
 const c=0xe1e0db;
 f.ctr(0,y+.015,0,w-.174,.051,d-.115,0xbab8ad,'stone');
 for(let s of [-1,1]){
  f.ctr(0,y+.318,s*(d/2-.107),w+.02,.659,.219,0xd0ceca,'stucco',0,true);
  f.ctr(0,y+2.004,s*(d/2-.142),w-.037,.358,.325,c,'stucco',0,true);
  f.ctr(s*(w/2-.12),y+.318,0,.256,.659,d,0xc0bfbb,'stucco',0,true);
  f.ctr(s*(w/2-.151),y+2.003,0,.301,.351,d,c,'stucco',0,true);
  for(let i=0;i<=n;i+=2){
   const x=(i/n-.5)*(w-.346);
   f.ctr(x,y+1.151,s*(d/2-.146),.348,2.107,.316,c,'stucco',0,true);
   f.ctr(x,y+1.987,s*(d/2-2.325),.198,.239,4.36,c,'solid',0,true);
  }
  f.ctr(0,y+1.898,s*(d/2-4.443),w-.146,.283,.234,c,'solid',0,true);
  for(const z of [-d*.29,0,d*.29])f.ctr(s*(w/2-.152),y+1.159,z,.321,2.043,.351,c,'stucco',0,true);
 }
 f.ctr(-w*.321,y+1.141,d*.153,5.841,2.227,5.566,0xd1d1ce,'stucco',0,true,true);
 f.ctr(-w*.321,y+2.267,d*.153,6.014,.136,5.735,0x969999,'stone');
 for(let i=0;i<3;i++){
  const x=w*.19+2.669*i;
  f.ctr(x,y+.493,-1.538,2.266,.871,3.056,0xa4a7a4,'solid',0,true);
  for(const v of [-1,1])k.cyl(f.p(x,-1.537+.731*v),y+.956,.547,.065,0x717e7f,'alum');
 }
}
export function greyRow(f,length,y,h,count,j,detail,blank=[],open=false){
 const {k}=f,step=(length-.749)/count;
 for(let i=0;i<count;i++){
  const x=(i-(count-1)/2)*step,isSolid=blank.includes(i),w=Math.min(step-.478,step*((i%4===0)?.546:.666)),c=grey[(i*4+j*5+Math.floor((i+2)/3))%grey.length];
  const jamb=step-w,H=2.104,base=y+.763;
  if(isSolid){
   f.ctr(x,y+h*.5,.084,step+.003,h,.204,c,'stucco',0,true,open);
   continue;
  }
  if(open){
   f.ctr(x,y+.377,.056,step+.003,.758,.277,c,'stucco',0,true,true);
   f.ctr(x,y+h-(h-.763-H)*.5,.056,step+.003,h-.763-H,.277,c,'stucco',0,true,true);
   for(let s of [-1,1])f.ctr(x+s*(step+w)*.25,base+H/2,.056,jamb*.5+.005,H+.009,.277,c,'stucco',0,true,true);
   f.gate(x-w/2,.037,x+w/2,.037,base,1.821,{pitch:w*.5,sill:.022,framing:0x646d70,split:1.819});
   f.ctr(x,base+1.921,.039,w,.338,.121,iron,'solid');
  }else{
   f.ctr(x,y+h*.5,.034,step+.003,h,.108,c,'stucco');
   const sky=detail==='LCanteenTrim'&&Math.cos(f.a)<-.92;
   const coat=k.blend(sky?0x74a0b5:0x5b717a,.377);
   if(sky)coat.multiplyScalar(1.817+.519*Math.sin(i*2.29+j*.784));
   f.ctr(x,base+H/2,.127,w,H,.069,coat,k.rand()>.735?'duskSash':'sash');
  }
  group(k,detail,()=>{
   f.ctr(x,base+.925,.161,.052,1.891,.059,0x768284,'alum');
   for(let s of [-1,1]){
    f.ctr(x+s*w*.5,base+.997,.17,.057,2.059,.097,0x777d7e,'alum');
    f.ctr(x,base+.906+s*.919,.174,w+.038,.057,.121,0x606769,'alum');
   }
   fins(f,x,base+1.949,.203,w,.327,0x858989,.551);
   f.ctr(x,base-.04,.157,w+.137,.075,.235,0xaeadaa,'stone');
   if(!open&&k.rand()>.722)f.ctr(x+w*.236,base+.936,.17,w*.459,1.719,.027,k.blend(0x80969d,.313),'alum');
   if((i+j)%3===1)f.ctr(x-step/2+.012,y+h*.5,.102,.02,h,.052,0xa6a7a3,'solid');
  });
 }
 if(open)for(let s of [-1,1])f.ctr(s*(length/2-.191),y+h*.5,.052,.384,h,.284,faceGrey,'stucco',0,true,true);
}
export function greyTop(f,w,d,base,levels,detail,opts={}){
 const {k}=f,h=opts.h??3.616,n=opts.n??14,m=opts.m??6;
 const top=base+h*levels;
 if(opts.lobby){
  f.block(-w/2,-d/2,w/2,d/2,base+h,top,faceGrey,'stucco',true);
  f.block(-w/2,-d/2,w/2,.7,base,base+h,faceGrey,'stucco',true);
  f.block(-w*.5+11.81,.7,w*.5,d*.5,base,base+h,faceGrey,'stucco',true);
 }else f.block(-w/2,-d/2,w/2,d/2,base,top,faceGrey,'stucco',true);
 for(let j=0;j<levels;j++){
  for(let s of [-1,1]){
   greyRow(child(f,0,s*d/2,s>0?0:PI),w,base+j*h,h,n,j,detail,s>0?(opts.front||[]):(opts.back||[]),opts.lobby&&j===0&&s>0);
   greyRow(child(f,s*w/2,0,s*PI/2),d,base+j*h,h,m,j+1,detail,opts.ends||[],opts.lobby&&j===0&&s<0);
  }
 }
 trellis(f,w,d,top,n);
 return top;
}
// Repeated two-flight exterior escape stair. The first flight begins at
// local (2.16,2.99) and the return flight reaches (2.16,1.08).
export function stairTower(q,levels,trim,{fullScreen=true,start=0,end=levels.length-1}={}){
 const {k}=q,ironGrey=0x465562,w=1.773,r=2.162,z=2.993,Z=1.078,a=4.316,b=.164;
 const y=levels[0],Y=levels[end];
 const base=levels[start];
 const path=[];
 for(let i=start;i<end;i++){
  const h=levels[i],H=levels[i+1],mid=(h+H)*.5;
  const n=Math.ceil((mid-h)/.17);
  q.stairs(r,z,-r,z,w,h,mid,{edge:true,count:n,stone:0xb3b8b8,side:ironGrey});
  q.stairs(-r,Z,r,Z,w,mid,H,{edge:true,count:n,stone:0xb3b8b8,side:ironGrey});
  q.block(-a,b,-r,3.914,mid-.197,mid,0xb2b6b4,'stone',true);
  q.block(r,b,a,3.914,H-.197,H,0xb2b6b4,'stone',true);
  for(let t of [-1,1]){
   const x=t*a;
   const y=t<0?mid:H;
   q.rail(x,b,x,3.883,y,1.112,{color:steel,dense:true});
   q.rail(t*r,3.873,x,3.873,y,1.112,{color:steel,dense:true});
   if(t<0)q.rail(-r,b,-a,b,y,1.112,{color:steel});
   q.ctr(t*3.214,y-.179,3.921,2.264,.241,.136,ironGrey,'alum');
   q.ctr(t*4.282,y-.179,2.017,.129,.241,3.764,ironGrey,'alum');
  }
  if(i===end-1)q.rail(r,2.014,r,3.928,H,1.112,{color:steel,dense:true});
  path.push([r,z],[-r,z],[-3.218,z],[-3.218,Z],[r,Z],[3.209,Z]);
  if(i<end-1)path.push([3.204,z]);
 }
 for(const x of [-a,-r,r,a]){
  q.ctr(x,(Y+base)/2-.03,3.857,.132,Y-base+.108,.141,ironGrey,'alum',0,true,true);
 }
 if(fullScreen){
  const x0=-3.782,x1=.304;
  // The blue-grey screen is open between the vertical fins (GAO p.16).
  // Keep the solid waist guard, leaving the flight visible from the lawn.
  q.ctr((x0+x1)*.5,base+1.211,4.043,x1-x0,2.358,.041,0x324d5b,'glaze');
  q.ctr(x1+.109,(Y+y+3.486)/2,4.071,.179,Y-y+3.519,.324,0xd8d8cf,'stucco',0,true,true);
  q.ctr(x0-.093,(Y+y+3.486)/2,4.071,.16,Y-y+3.519,.324,0xbdc2be,'stucco',0,true,true);
  k.solidBox(q.p((x0+x1)/2,4.082),base+1.386,x1-x0,2.771,.261,q.a);
  group(k,trim,()=>{
   for(let i=0;i<=38;i++){
    const x=x0+i/38*(x1-x0);
    q.ctr(x,(Y+y+3.377)/2,4.11,.027,Y-y+3.34,.097,i%2?0x507787:0x44677b,'alum',.293,true);
   }
   for(let h of levels)q.ctr((x0+x1)/2,h+.06,4.027,x1-x0,.138,.154,0x475e67,'alum');
  });
 }
 q.ctr(0,Y+3.31,2.097,8.874,.083,4.413,0x98a5ac,'glaze');
 for(let i=0;i<=6;i++)q.ctr((i-3)*1.428,Y+3.254,2.09,.062,.139,4.298,0x727a7a,'alum');
 for(let s of [-1,1])q.ctr(0,Y+3.254,2.091+s*2.131,8.672,.137,.068,0x727a7a,'alum');
 return path;
}
