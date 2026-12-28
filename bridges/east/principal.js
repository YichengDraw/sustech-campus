import {tactile} from './promenade.js';
// The axes change by 0.79 degrees at the bridgehead. Join the gateway approach
// on its own bearing. Keep the main campus shuttle lane open at the other end.
import {D,PI,H,addBox,point,relative} from '../../src/base.js';
import {crystal} from './railing.js';
import {graniteAxis,slab} from './deck.js';
import {goldLight} from './lantern.js';

export function second(f){
 const {a,p,L,xy,width,rail,body,near,detail,steel,spot,plaque,barrier}=f;
 slab(f,'plaza');graniteAxis(f);tactile(f);
 let az=Math.atan2(176.508-110.664,361.211-306.977);
 for(let k of [-1,1]){
  const v=(width-.141)*k;
  const lo=k<0?14.278:13.059,hi=L-1.742;
  crystal(f,k,()=>.069,lo,hi,v,false);
  // Coping strip separated from the pavers by a narrow stainless drainage gap.
  for(let j=0;j<17;j++){
   let s=lo+(hi-lo)*j/17,t=lo+(hi-lo)*(j+1)/17;
   rail.beam('tint',p(s,v,.028),p(t,v,.028),.081,.247,0xd0caba,false);
   near.beam(steel,p(s,v-.127*k,.052),p(t,v-.127*k,.052),.016,.013,0x707576,false);
  }
  for(let j=-3;j<=3;j++){
   let s=4.65+j*10.55,x,y,z;
   if(s<0){
    [x,z]=point(110.664,306.977,az,k*7.89,-s);y=H(x,z)
   }else [x,y,z]=p(s,7.818*k);
   goldLight(rail,x,y+.014,z,s<0?az:a-PI/2);
  }
 }
 spot('二号桥',L-2.155,-.411,-58.88,0,3.065,'沿浅色花岗岩路面，穿过两排金色灯柱，就是主校门。往反方向过马路可到未来广场。',{aliases:['主校门桥','2号桥']});
 plaque(15.177,-7.366,'看桥灯','灯杆顶端向四面展开，灯板嵌在每片弧形金属板下。入夜后，顺着灯光就能找到主校门。',1.287)
}
