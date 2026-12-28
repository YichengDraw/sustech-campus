// Parked mopeds seen behind the cycle markings in 174 and under the recess in 175.
// The playable bicycles occupy the inner row. Leave the door axis and the posts clear.
import {G} from './frame.js';
import {rand} from '../science/kit.js';
export function scooters(J){
 const r=rand(175371);
 const enamel=[0x612e2d,0x1f2629,0x202e39,0x2f3233,0x363331,0x292625,0x646c66,0x772926,0x322c39];
 const tyre=0x19191a,vinyl=0x272526,alloy=0x8c9394,iron=0x45494a;
 const make=(x,z,h,a,tint,k)=>{
   const s=Math.sin(a),c=Math.cos(a),pos=(u,y,v=0)=>[x+u*c+v*s,h+y,z-u*s+v*c];
   const tube=(p,q,w,col=iron,id='trim',n=6)=>J.beam(id,pos(...p),pos(...q),w,col,1,n);
   const plate=(id,p,w,d,l,col)=>J.box(id,...pos(...p),w,d,l,col,a);
   const ellipsoid=(p,w,d,l,col,roll=0)=>J.shape('seal','sphere',pos(...p),[w,d,l],col,a,0,roll);
   const R=k%3?.198:.222,front=-.577,rear=.518;
   for(const u of [front,rear]){
     const disc=(radius,thick,tone,id='trim')=>tube([u,R,-thick*.5],[u,R,thick*.5],radius,tone,id,14);
     disc(R,.098,tyre,'seal');disc(R*.779,.108,0x505252);disc(R*.675,.113,0x303136,'seal');disc(.061,.134,alloy);
     for(const side of [-1,1]){
       const e=side*.062;
       for(let i=0;i<5;i++){
         const angle=1.256637*i;
         tube([u,R,e],[u+R*.661*Math.cos(angle),R+R*.661*Math.sin(angle),e],.007,alloy)
       }
       const low=[u,R,side*.081];
       if(u===front)tube(low,[-.429,.711,side*.069],.021,alloy);
       else{
         tube(low,[.047,.248,side*.098],.026,0x414445);
         tube(low,[.352,.536,side*.14],.025,alloy)
       }
     }
     for(let j=0;j<6;j++){
       const p=i=>[u+(R+.036)*Math.cos(.346+i*.396),R+(R+.036)*Math.sin(.346+i*.396),0];
       tube(p(j),p(j+1),.044,tint,'seal')
     }
   }
   plate('seal',[-.087,.24],.713,.127,.318,vinyl);
   plate('trim',[-.161,.311],.458,.034,.306,0x555251);
   tube([-.392,.26],[-.467,.808],.049,iron);
   ellipsoid([-.455,.596],.179,.591,.346,tint,.175);
   ellipsoid([.283,.489],.773,.341,.394,tint,-.052);
   ellipsoid([.295,.672],.723,.129,.384,vinyl,.053);
   tube([.078,.241,-.121],[.134,.014,-.212],.013,0x4b4c4c);
   tube([-.46,.756],[-.399,.949],.03,alloy);
   ellipsoid([-.446,.929],.228,.168,.339,tint);
   ellipsoid([-.547,.939],.065,.118,.201,0xc2c3b6);
   for(const d of [-1,1]){
     tube([-.429,.956],[-.36,.981,d*.232],.019,iron);
     tube([-.36,.981,d*.218],[-.316,.981,d*.314],.024,tyre);
     if(k%4!==d+1){
       const reach=.263+.057*r(),top=1.158+.085*r();
       tube([-.401,.982,d*.167],[-.431,top,d*reach],.007,alloy);
       ellipsoid([-.433,top,d*reach],.038,.082,.127,0x222323);
       ellipsoid([-.419,top+.005,d*reach],.028,.071,.108,0x9ba7a6)
     }
     tube([.443,.575,d*.175],[.707,.717,d*.145],.011,alloy);
   }
   if(k%3===0){
     plate('seal',[.647,.779],.277,.216,.35,0x333234);
     ellipsoid([.649,.893],.302,.083,.367,iron);
     plate('trim',[.792,.801],.011,.041,.271,0xab3725)
   }
   plate('seal',[.672,.537],.061,.098,.223,0x7e1e1c);
   plate('trim',[.725,.445],.028,.089,.159,k%3?0xb2aaa0:0x92836b);
   plate('seal',[.71,.35],.025,.109,.113,tyre);
   J.collision(...pos(-.014,.427),1.458,.824,.423,a);
   J.floor('shadow',x-1.053,z-.433,x+1.053,z+.433,h+.011,0x211c19,2.106,.866,0,0)
 };
 J.zone('第二科研楼 · 两轮车停放区',80.12,22.665,56,()=>{
   let i=0;
   for(const [x,start,count,delta,up] of [[81.351,30.717,7,.817,0],[81.326,23.764,7,.783,0],[80.206,9.807,4,.704,.185],[81.269,3.311,4,.859,0]]){
     for(let j=0;j<count;j++){
       const z=start+j*delta+(r()-.5)*.103,a=(r()-.5)*.267+.05;
       make(x+.099*(r()-.5),z,G+up+.008,a,enamel[i%enamel.length],i++)
     }
   }
 })
}
