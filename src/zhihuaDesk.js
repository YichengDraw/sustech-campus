// Matched to sj/106. Desk numbers run 01–56 through the centre, then
// around the two wings. The printed two-digit labels are recessed from
// the maple rail; the small cylindrical outlet lifts clear of the rail.
import {D,T,standard} from './base.js';
import {paintTexture} from './geom.js';
export function deskNumbers106(){
 const key='智华 · 桌号丝印';
 if(D.mats[key])return D.mats[key];
 const tex=paintTexture(key,1536,1280,(c,w,h)=>{
  c.clearRect(0,0,w,h);c.fillStyle='#fffdfa';c.font='600 62px Arial,sans-serif';
  c.textBaseline='middle';c.textAlign='center';
  for(let i=0;i<157;i++){
    c.fillText(String(i+1).padStart(2,'0'),(i%12+.5)*w/12,(Math.floor(i/12)+.53)*h/16,116)
  }
 });
 tex.anisotropy=16;
 return standard(key,0xfffcf9,.532,.009,{map:tex,side:T.DoubleSide,vertexColors:true,
  emissiveMap:tex,emissive:0xfffbef,emissiveIntensity:.78,
  transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
}
export function outlet106(detail,P,ang,state,w){
 const x=state.last?-.157:w*.5-.146,z=-.16;
 const disk=(m,y,r,h,col,n=24)=>detail.disk(m,...P(x,z,y),r,h,0,col,n,false);
 const plate=state.raised?.086:0;
 disk('satin',.7527,.0503,.0028,0x555151);
 disk('satin',.7545,.049,.0037,0xbebbb9);
 disk('satin',.756,.0453,.0022,0x888380);
 if(plate){
  disk('eduFrame',.7573,.0432,.004,0xfaf8f7);
  disk('tint',.756+plate*.5,.0375,plate,0x222127);
  disk('satin',.759+plate,.0416,.0062,0x434148);
  // One white supply module on the student-facing side.
  detail.box('satin',...P(x,z+.032,.801),.044,.057,.011,ang,0x424247,false,false);
  for(let i of [-1,1]){
   detail.box('satin',...P(x+.007*i,z+.038,.813),.0031,.011,.002,ang,0x111114,false,false);
   detail.box('satin',...P(x+.0084*i,z+.038,.791),.0032,.01,.002,[0,ang,.495*i],0x111114,false,false)
  }
  detail.box('satin',...P(x,z+.038,.8),.0032,.009,.002,ang,0x0a0a0a,false,false)
 }else disk('satin',.7574,.0433,.0028,0x5e595a);
 disk('satin',.7596+plate,.0396,.0038,0xb5b5b9);
 disk('satin',.7615+plate,.0349,.0015,0xcecbd0);
 // Black recesses remain readable at desk height without high contrast rings.
 for(let i of [-1,0,1])detail.box('tint',...P(x+.0104*i,z-.002,.7626+plate),.0039,.001,.012,ang,0x242327,false,false);
}
export function tray106(b,detail,P,ang,state,w,d){
 const box=(m,x,z,y,W,H,L,c)=>b.box(m,...P(x,z,y),W,H,L,ang,c,false,false);
 // Phenolic book shelf, exposed birch ply, compression moulded metal support.
 const width=w-(state.first||state.last?.059:.002);
 box('tint',0,.018,.612,width,.014,d-.038,0x383034);
 box('satin',0,d*.5-.001,.613,width,.011,.004,0x967559);
 box('tint',0,-d*.5+.047,.654,width,.013,.041,0x312e2e);
 if(!state.last){
  box('tint',w*.5-.0023,.031,.66,.006,.092,d-.057,0x444143);
  box('satin',w*.5-.0023,d*.5-.004,.66,.006,.092,.004,0xa38163)
 }
 for(const side of [-1,1]){
  const x=side*(w*.5-.044),end=side<0?state.first:state.last;
  if(end){
   // End panels stop short of the tread and close the hollow return.
   const px=side*(w*.5-.015);
   box('satin',px,.001,.109,.032,.017,d+.001,0xbba478);
   for(let v of [-.126,.146]){
    box('tint',px,v,.055,.03,.088,.042,0x4c474b);
    box('tint',px,v,.02,.041,.019,.047,0x413d3c)
   }
  }else if(side===1||state.first){
   box('tint',x,.011,.041,.053,.048,d-.044,0x363438);
   for(let v of [-.143,.17]){
    box('tint',x,v,.019,.06,.015,.064,0x27252a);
    detail.disk('satin',...P(x,v,.068),.007,.006,0,0x938886,7,false)
   }
   box('tint',x,-.069,.38,.057,.65,.077,0x333237);
   box('satin',x,-.007,.683,.05,.05,d-.04,0x343135)
  }
 }
 if(state.socket)outlet106(detail,P,ang,state,w)
}
