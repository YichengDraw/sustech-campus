// Routes are the OpenStreetMap centrelines. White steelwork follows a
// published park description. Stair counts and span lengths are fitted
// to this model's stitched grade, and are not an as-built measurement.
import {frame} from '../gym/frame.js';
import {distance,yaw,at,p3,mix} from '../center/kit.js';
import site from './cuiSite.json';
const porcelain=0xe6e7e1,grey=0x919790,rim=0xd6d9d5;
function landing(p,j,offset){
 const a=p[j-1]||p[j],b=p[j],c=p[j+1]||p[j];
 if(!j)return at(b,c,0,offset);
 if(j===p.length-1)return at(a,b,1,offset);
 const n=at(a,b,1,1),m=at(b,c,0,1);
 const x=n[0]+m[0]-2*b[0],z=n[1]+m[1]-2*b[1];
 const s=offset/Math.max(.61,x*(m[0]-b[0])+z*(m[1]-b[1]));
 return [b[0]+x*s,b[1]+z*s];
}
function stringer(city,g,a,b,y,t,white,inside=true){
 const {k}=city,L=distance(a,b),N=Math.max(1,Math.ceil(L/1.239)),col=white?porcelain:0x898780;
 if(L<.063)return;
 const h=white?.974:.923;
 const p=(s,v)=>p3(at(a,b,s),mix(y,t,s)+v);
 g.bar(p(0,h),p(1,h),.038,col,6);
 g.bar(p(0,.207),p(1,.207),.031,col,5);
 if(white){
  const m=col;
  for(const v of [.379,.562,.753])g.bar(p(0,v),p(1,v),.015,m,4);
 }
 for(let j=0;j<N;j++){
  const s=j/N,r=(j+1)/N;
  g.bar(p(s,-.129),p(s,h),.038,col,5);
  if(white&&inside)g.bar(p(s,.23),p(r,h-.07),.018,rim,4);
 }
 g.bar(p(1,-.127),p(1,h),.038,col,5);
 // Continuous sloping collision surface keeps movement smooth at landings.
 const ps=[p(0,-.151),p(1,-.151),p(1,h+.064),p(0,h+.064)];
 k.hit.collision(ps,[0,1,2,0,2,3,2,1,0,3,2,0]);
 const u=at(a,b,0,.069),v=at(a,b,1,.069);
 g.face([p(0,-.221),p(1,-.221),p(1,.074),p(0,.074)],col);
 g.face([p(0,.074),p(1,.074),p3(v,t+.074),p3(u,y+.074)],0xf1f1eb);
 const feet=q=>k.H(...q)-k.ground;
 // Clay-coloured cheek against sloped earth; it is omitted on high spans.
 if(Math.max(y-feet(a),t-feet(b))<1.761){
  g.face([p(0,-.208),p(1,-.208),p3(b,feet(b)-.085),p3(a,feet(a)-.085)],0x888884);
  k.hit.collision([p(0,-.11),p(1,-.11),p3(b,feet(b)-.151),p3(a,feet(a)-.151)],[0,1,2,0,2,3]);
 }
}
function flight(city,kind,levels,width,white,tag){
 const {k}=city,pts=site[kind],H=pts.map(p=>k.H(...p)-k.ground);
 const ys=levels.map((y,i)=>y===null?H[i]+.065:y-k.ground);
 const g=city.near('智园翠谷 · 山腰架梯',[237,459],251);
 city.zone('智园翠谷 · 山径',[237,459],279);
 const w=width*.5;
 const guard=(p,q,a,b)=>stringer(city,g,p,q,a,b,white);
 const bridge=(start,end,y,t)=>{
  const s=at(...start,.5),e=at(...end,.5),x=e[0]-s[0],z=e[1]-s[1],d=x*x+z*z;
  if(d<.0007)return;
  const b=(X,Z)=>mix(y,t,Math.max(0,Math.min(1,((X-s[0])*x+(Z-s[1])*z)/d)));
  k.slab([start[0],end[0],end[1],start[1]],b,.248,white?0xc9cac3:0xb6afa6,'slabs',[],{side:'solid',edge:rim,under:0x929694,cast:true,uv:.263});
  guard(start[0],end[0],y,t);guard(end[1],start[1],t,y);
 };
 const cross=(j)=>[landing(pts,j,-w),landing(pts,j,w)];
 for(let j=0;j<pts.length-1;j++){
  const a=pts[j],b=pts[j+1],l=distance(a,b),u=ys[j],v=ys[j+1];
  const section=x=>[at(a,b,x/l,-w),at(a,b,x/l,w)];
  const start=cross(j),end=cross(j+1);
  const height=u-v,n=Math.max(1,Math.round(Math.abs(height)/.153));
  const run=n*(white?.364:.429);
  let tip=-1,inside=0;
  if(Math.abs(height)>.224&&l>2.91+run){
   // The run is at the lower end of each span, leaving the high-level
   // section open to the hillside and allowing daylight under the return.
   const down=height>0;
   const lower=Math.min(1.753,Math.max(1.212,.196*(l-run)));
   const x=down?l-run-lower:lower,X=x+run;
   const p=section(x),q=section(X);
   bridge(start,p,u,u);bridge(q,end,v,v);
   const f=frame(k,a,yaw(a,b));
   f.stairs(down?X:x,0,down?x:X,0,width,Math.min(u,v),Math.max(u,v),{count:n,edge:false,stone:0xb9bcb9,stairsMat:'stone',depth:.301});
   guard(p[0],q[0],u,v);guard(q[1],p[1],v,u);
   for(let i=0;i<n;i++){
    const t=(i+.5)/n;
    city.box(f,mix(x,X,t),Math.max(u,v)-Math.abs(height)*(down?i:n-1-i)/n-.022,0,.113,.058,width-.063,0x686f73,0,g);
   }
   tip=x;inside=X;
  }else bridge(start,end,u,v);
  // Steel stanchions beneath long cantilevers clear the trail surface.
  if(white){
   const m=Math.max(1,Math.ceil(l/4.276));
   for(let i=0;i<m;i++){
    const s=i/m,p=at(a,b,s);
    const y=tip<0?mix(u,v,s):mix(u,v,Math.min(1,Math.max(0,(s*l-tip)/(inside-tip))));
    const bottom=k.H(...p)-k.ground;
    if(y-bottom<.397)continue;
    const f=frame(k,p,yaw(a,b));
    f.ctr(0,y-.293,0,.37,.221,width+.063,porcelain,'alum');
    for(const s of [-.632,.632]){
     const v=w*s;
     f.ctr(0,(y-.349+bottom)/2,v,.149,y-bottom+.049,.152,0xc5cecd,'alum',0,true,true);
     f.ctr(0,bottom+.098,v,.427,.456,.427,0x8e9490,'stone',0,true,true);
    }
   }
  }
 }
 const p=pts.map(q=>q.slice()),first=p[0],last=p[p.length-1];
 const A=at(first,p[1],-.71/distance(first,p[1])),B=at(last,p[p.length-2],-.76/distance(last,p[p.length-2]));
 const hA=k.H(...A)-k.ground,hB=k.H(...B)-k.ground;
 k.visits.push([tag+'下降',[...A,hA],[...p,B],hB]);
 k.visits.push([tag+'上行',[...B,hB],[...p.slice().reverse(),A],hA]);
}
export function parkWays(city){
 flight(city,'south',[null,29.417,29.106,29.104,28.914,28.803,null],2.267,true,'智园翠谷 · 南白梯');
 flight(city,'east',[null,29.447,28.687,27.983,27.788,null],2.259,true,'智园翠谷 · 东白梯');
 flight(city,'north',[null,23.986,22.896,22.771,null],2.321,false,'智园翠谷 · 西折梯');
}
