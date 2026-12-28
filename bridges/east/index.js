import {firstBridge} from '../../src/firstBridge.js';
import {booth} from './booth.js';
import {shadeDeck} from '../river/shade.js';
import {promenades} from './promenade.js';
import {frame,yellow,white} from './frame.js';
import {slab,verge} from './deck.js';
import {comb,vergeLeaves} from './railing.js';
import {second} from './principal.js';
import {fourth} from './arch.js';
const metadata={
 '533170948':['一号桥',[-54.063,481.929],[-72.865,442.989],8.3,1],
 '533170950':['二号桥',[110.664,306.977],[77.604,280.696],8.25,2],
 '542049864':['三号桥',[464.45,-14.353],[433.919,-43.181],5.65,3],
 '755562205':['四号桥',[771,-3.45],[771.1,-70.05],10.45,4]
};
const about={
 1:'往校园走，过桥就是大沙河畔的校道。面向校内，右转可沿河前往主校门，左转可去修远桥。',
 3:'沿三号桥上坡，过明德路路口即可进入校内。从桥边可以看到大沙河和岸上的簕杜鹃。'
};
function legacy(f,id,name){
 const {L,width,p,a,arrow,slow,diamond,bars,joint,stripe,spot,plaque,capRoad}=f;
 slab(f,'vehicle');
 let wide=id===1,curb=wide?6.476:3.752;
 const stone=wide?firstBridge(f):undefined;
 for(let k of [-1,1]){
  let level=verge(f,k*curb,k*width,.181,.129,L-(wide?1.43:.129),stone);
  comb(f,k,name,id,level,about[id]);
  if(!wide)vergeLeaves(f,k,k*(width+.064),2.33,L-2.33);
  else{
   vergeLeaves(f,k,k*(width+.021),2.12,8.44);
   vergeLeaves(f,k,k*(width+.021),L-8.44,L-2.12)
  }
  // Viewed from the entrance, the northbound lane lies to the right.
  const along=u=>k>0?u:L-u;
  const lng=(s,t,v,w=.137,c=white)=>stripe(along(s),v*k,along(t),v*k,w,c);
  lng(.044,L-.044,curb-.202,.131,yellow);
  if(wide){
   lng(.067,L-.067,.146,.121,yellow);
   for(let j=3.818;j<=21;j+=6.89)lng(j,j+2.858,3.271,.135);
   lng(22.136,L-3.559,3.271);
   for(let v of [1.719,4.795]){
    diamond(along(8.182),v*k);
    slow(along(21.227),v*k,k);
    diamond(along(L-13.625),v*k);
    arrow(along(L-8.455),v*k,k,[v<2?-1:1]);
   }
   stripe(along(L-4.224),k*.286,along(L-4.224),k*6.182,.329)
  }else{
   slow(along(11.441),k*1.83,k);arrow(along(L-7.485),k*1.829,k,[-1,1]);
  }
 }
 if(wide){
  for(let t of [1.815,L-1.815])bars(t,-6.18,6.18,17,2.96);
  joint(3.734,curb);joint(L-3.734,curb)
 }else{
  stripe(.017,0,L-.017,0,.132,yellow);capRoad();
  joint(1.058,curb);joint(L-1.058,curb);
  spot('三号桥',3.407,4.596,38.165,.851,1.222,about[id],{rise:.181,aliases:['三号门大桥','3号桥']})
 }
}
export function paints(r){return promenades.includes(r.k)||r.k==='864686952'||!!metadata[r.k]||r.k==='973194542'}
export function east(b,s,r){
 if(!r.campus)return false;
 if(r.k==='973194542')return true;
 let m=metadata[r.k];if(!m)return false;
 const [name,A,B,w,id]=m;
 const f=frame(b,s,name,A,B,w,11423+id*53);
 if(id===4)fourth(f);
 else if(id===2)second(f);
 else legacy(f,id,name);
 if(id===3)booth(f);
 shadeDeck(A,B,2*w,[0,2.42,2.45,9.7,6.45][id]);
 f.finish();return true
}
