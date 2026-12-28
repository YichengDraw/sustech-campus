// The glass doors and the arrows sit on the short south facade of the west wing.
// The offsets are rectified from public walk-through node1014 (2022), and the
// low band and its lettering are matched to the gallery opening photograph.
import * as T from 'three';
import {PI,TAU,yaw,distance,shift,p3,seedRand} from './kit.js';
import {lower,datum} from './plan.js';
import {curtain,doorPair} from './parts.js';
const A=lower.west[0],B=lower.west[8];
const angle=yaw(A,B),L=distance(A,B);
export const entryPoint=(u,v=0)=>shift(A,angle,u,v);
const paint=0xd5d7d4,iron=0x515354,alum=0xbcc4c4;
export function museumEntry(k,print){
 const old=k.zone;k.zone='shell';const rand=seedRand(150423);
 const A=entryPoint;
 function bar(u,h,d,w,H,D,c,m='alum',cast=false,body=false){
  k.box(A(u,d),h,w,H,D,c,m,angle,cast,body);
 }
 function frame(u,b,h,depth=.13){
  bar(u,b+h*.5,.032,.065,h,depth,0x82412e,'alum',true);
  bar(u+.017,b+h*.5,.093,.018,h,.042,0xab6d51);
 }
 function fins(a,b,n,f,h){
  const step=(b-a)/n;
  for(let i=0;i<n;i++){
   const u=a+(i+.5)*step;
   bar(u,f+h*.5,.149,.075,h,.232,0xa3573d,'clay',true);
   bar(u+.002,f+h*.5,.265,.064,h-.005,.016,0xc77551,'clay');
   for(const y of [.29,h-.235])bar(u,f+y,.002,.037,.075,.182,0x603b2d);
  }
 }
 function ceramic(a,b,f,h){
  bar((a+b)/2,f+h/2,-.031,b-a,h,.126,0x633b2e,'clay',true);
  const rows=9;
  for(let i=0;i<rows;i++){
   const p=new T.Color(0xae593c).multiplyScalar(.912+rand()*.179);
   bar((a+b)/2,f+h*(i+.5)/rows,.071,b-a-.008,h/rows-.012,.098,p,'clay',true);
  }
 }
 function window(a,b,y,h,upper){
  const tint=upper?0x88a1aa:0x9dbdbe;
  k.panel(A(a),A(b),y+.096,y+.096,y+h-.04,y+h-.04,tint,'centrePane');
  bar((a+b)/2,y+.062,.017,b-a,.124,.12,alum);
  bar((a+b)/2,y+h-.049,.017,b-a,.097,.127,iron);
  const dy=upper?2.734:2.783;
  bar((a+b)/2,y+dy,.041,b-a,.069,.137,0x874a34);
  k.barrier(A(a),A(b),y,h,.141);
 }
 for(const upper of [false,true]){
  const f=upper?5.244:datum,h=upper?4.372:4.446;
  for(const [l,r]of [[0,.936],[7.929,9.404],[13.019,13.797],[15.225,L]])ceramic(l,r,f,h);
  const grids=upper?[.936,2.323,3.651,5.122,6.675,7.929]:[.936,2.323,5.122,6.675,7.929];
  for(const spans of [grids,[9.404,10.762,12.224,13.019],[13.797,15.225]]){
   for(const [i,x] of spans.entries()){
    frame(x,f,h);
    if(!i)continue;
    const last=spans[i-1];
    if(!upper&&i===2&&spans===grids){
     const h0=2.793,p=A(last+.046),q=A(x-.046);
     doorPair(k,p,q,f,'文博中心展厅南门',h0-.062,-PI*.506);
     bar((last+x)/2,f+h0,.02,x-last,.096,.143,0x83452b);
     k.panel(A(last),A(x),f+h0+.045,f+h0+.045,f+h,f+h,0x8eb1bc,'centrePane');
     k.barrier(A(last),A(x),f+h0,h-h0);
     frame(3.677,f+h0,h-h0);
     bar((last+x)/2,f+.007,.004,x-last,.014,.284,0xa6a198,'steel');
     for(const side of [last+.102,x-.102]){
      bar(side,f+h0-.105,.173,.136,.122,.184,0x777777);
      bar(side,f+.044,.133,.212,.057,.122,0x8c9088,'steel');
     }
    }else window(last,x,f,h,upper);
   }
  }
  if(upper){
   fins(2.897,4.164,7,f,h);fins(5.42,6.075,4,f,h);fins(9.527,10.588,6,f,h);
  }else{
   fins(.936,1.647,4,f,h);fins(7.138,7.929,5,f,h);fins(12.242,13.019,4,f,h);
  }
 }
 bar(L*.5,4.923,.002,L,.996,.284,paint,'alum',true,true);
 bar(L*.5,4.476,.118,L,.076,.129,0xbabfbd);
 bar(L*.5,5.408,.094,L,.044,.202,0xe3e6e0);
 for(let i=0;i<14;i++)bar((i+.3)*L/14,4.91,.144,.009,.822,.009,0x858989);
 print('lintel',A(4.811),4.937,7.867,.88,angle,.155);
 // Exhibition vinyl and the temporary wayfinding arrow from the opening.
 bar(11.236,2.269,.301,3.632,4.391,.035,0x69a8ad,'alum',false,true);
 print('banner',A(11.236),2.269,3.629,4.391,angle,.321);
 const foot=A(1.234,.457);
 const outline=[[-.632,0],[-.232,0],[.351,.831],[.351,.049],[.589,.049],[.589,1.373],[-.555,1.373],[-.555,1.101],[.171,1.101]];
 const P=(v,d)=>p3(shift(foot,angle,v[0],d),datum+v[1]);
 const ix=T.ShapeUtils.triangulateShape(outline.map(v=>new T.Vector2(...v)),[]);
 for(const tri of ix)for(const sign of [-1,1]){
  const verts=tri.map(i=>P(outline[i],sign*.112));
  k.face(sign===1?verts:verts.reverse(),0xfff0cc,'solid',null,true);
 }
 for(let i=0;i<outline.length;i++){
  const p=outline[i],q=outline[(i+1)%outline.length];
  k.face([P(p,-.112),P(q,-.112),P(q,.112),P(p,.112)],0x9f8864,'alum',null,true);
 }
 k.solidBox(foot,.719,1.214,1.393,.243,angle);k.shadow(foot,.035,1.93,.76,angle);
 const podium=A(5.891,.637),poly=0x909899;
 k.box(podium,.095,.416,.077,.493,poly,'steel',angle);
 k.box(podium,.603,.099,.973,.113,0xbabfbf,'alum',angle);
 k.box(podium,1.29,.513,.652,.037,alum,'alum',angle,false,true);
 print('route0',podium,1.29,.47,.608,angle,.022);
 k.solidBox(podium,.79,.39,1.586,.36,angle);
 k.shadow(podium,.035,.95,.86,angle);
 k.spawn('文博中心展厅南门',A(3.67,3.056),.035,A(3.72,-3),2.935);
 k.zone=old;
}

