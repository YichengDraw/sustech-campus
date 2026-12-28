import {frame} from '../gym/frame.js';
import {base} from './plans.js';
const metal=0x839496,graphite=0x27302f,orange=0xde762d;
export function parking(f,x,z,a,id,n=7,b=base,stands=false){
 const {k}=f,q=frame(k,f.p(x,z),f.a+a);
 k.zone='cycles';
 const x0=-n*.353,dx=.728;
 for(let i=0;i<n;i++){
  const t=x0+i*dx;
  if(stands){
   q.ctr(t,b+.277,-.866,.313,.55,.307,orange,'alum',0,false,true);
   q.ctr(t,b+.507,-.865,.327,.131,.328,0xe88434,'alum');
   q.ctr(t,b+.514,-.862,.122,.028,.217,0xfbe2c5,'read');
   q.ctr(t,b+.317,-.696,.11,.077,.016,0xd6ab6e,'alum');
  }
 }
 q.ctr(x0+n*dx*.5-.317,b+.011,.137,n*dx+.17,.021,2.17,0xa2a396,'solid');
 for(let i=0;i<=n;i++)q.ctr(x0+dx*(i-.5),b+.026,.134,.048,.009,2.129,0xe4d9bb,'read');
}
