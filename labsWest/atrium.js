import {panelPins} from './courtDetail.js';
import {notice} from './wayfinding.js';
import {one,G,landing} from './frame.js';
import {den,mid,red,steel,ink,silver,white,cream,glassBay,wall,strip,pad,vents,stoneStairs,textureSheet,skylight,entry,plane,guard,terrace,lights} from './details.js';
import {settee,chair,bowl,lowDesk} from './furniture.js';

const f2=landing,upper=one[1],vinyl=0x899a9c,stone=0x7d8f92,orange=0xb55b38;
const start=[53.966,20.571],knee=[49.286,32.4],dir=[-.368,.92982794];
const along=L=>[start[0]+dir[0]*L,start[1]+dir[1]*L];
const land1=along(4.5),land2=along(6.114),land3=along(9.714),end=[49.286,37.5];
export const atriumRoute=[[54.412,19.45,G],[...land1,G+2.25],[...land2,G+2.25],[...land3,G+4.05],[...knee,G+4.05],[...end,f2],[49.286,38.622,f2],[43.64,38.622,f2],[38.342,38.622,upper]];
// P-02 calls for PVC over the tread and riser. The metal anti-slip strip sits flush.
function vinylFlight(J,a,b,width,y,h,n,tread=0x9cb0b4){
 const f=J.axis(...a,...b),l=f.L/n,r=(h-y)/n,w=width*.5;
 for(let j=0;j<n;j++){
   let q=y+(j+1)*r,u=j*l;
   f.box('vinyl',u+l*.5,q-r*.5-.016,0,l+.001,r+.026,width,stone);
   // A bevel and a light rear return keep the 150 mm PVC riser legible under the shared contact pass.
   const far=J.tint(tread,width>3?1.366:1.163),nose=J.tint(tread,.795);
   J.root.face('vinyl',f.at(u+.011,q,w),f.at(u+l,q,w),f.at(u+l,q,-w),f.at(u+.011,q,-w),
     [nose,far,far,nose],J.uv(l/2.18,width/2.18,u/2.18,0));
   f.box('vinyl',u+.0055,q-.0092,0,.014,.018,width,0x889ba0);
 }
 for(let s of [-1,1]){
   const p=(u,v)=>f.at(u,y+u/f.L*(h-y)+v,w*s);
   const pts=[p(0,-.318),p(f.L,-.318),p(f.L,0),p(0,0)];
   J.root.face('plaster',...(s>0?pts:pts.reverse()),0xb7bbb4);
 }
 J.root.face('plaster',f.at(0,y-.318,w),f.at(0,y-.318,-w),f.at(f.L,h-.318,-w),f.at(f.L,h-.318,w),0xddd8ce);
 J.ramp(...a,...b,width,y+.045,h+.045)
}
function bar(J,p,q,w,d,color,id='rail'){
 const f=J.root.axis(p[0],p[2],q[0],q[2]),rise=q[1]-p[1];
 J.root.shape(id,'box',f.at(f.L*.5,mid(p[1],q[1])),[Math.hypot(f.L,rise)+.003,w,d],color,f.a,0,Math.atan2(rise,f.L))
}
// Both mitred corners follow the same bisector. A short offset on each wall
// joins the angled landing to the final flight without a protruding end post.
function side(J,a,b,y,h,s){
 const f=J.axis(...a,...b),D=1.972*s,dy=h-y;
 const k=.368/(1+.92982794),m=o=>a===knee?-k*o:0,n=o=>f.L+(b===knee?k*o:0);
 // At the inside mitre the slope meets the flat landing 0.36 m early.
 const turn=i=>s<0?.178*(a===knee?1-i:b===knee?i:0):0;
 const v=(i,off,dh)=>f.at(m(off)*(1-i)+n(off)*i,y+i*dy+dh+turn(i),off);
 const high=s===1&&a!==start,cap=(i,o)=>v(i,o,high?f2-y-i*dy+(b===end?1.097:.937):1.097);
 const p=D-s*.102,q=D+s*.102;
 for(const o of [p,q]){
   let l=v(0,o,-.317),r=v(1,o,-.317),u=cap(0,o),t=cap(1,o);
   const uv=[0,0,f.L,dy,f.L,t[1]-l[1],0,u[1]-l[1]];
   const shade=b===end&&o===p?(s===1?0x9b4f35:J.tint(orange,1.233)):orange;
   J.root.face('terracotta',l,r,t,u,shade,uv);
   J.root.face('terracotta',r,l,u,t,shade,[f.L,0,0,-dy,0,u[1]-r[1],f.L,t[1]-r[1]])
 }
 const top=[cap(0,p),cap(1,p),cap(1,q),cap(0,q)];
 J.root.face('terracotta',...(s===1?top.reverse():top),0xca744c,J.uv(f.L,.204));
 if(a===start||b===end||(a===land1&&s===1)||(b===knee&&s===1)){
   const i=a===start||a===land1?0:1,t=[v(i,p,-.317),v(i,q,-.317),cap(i,q),cap(i,p)];
   J.root.face('terracotta',...t,orange);J.root.face('terracotta',...t.reverse(),orange)
 }
 const off=d=>D-s*d;
 // The luminous skirting on the west wall stops part-way up the last flight in VR21f.
 let a1=0,b1=(b===end&&s===1)?.373:1;
 const lining=(a1,b1,lo,hi,d,id,c)=>{
   const vertices=[v(a1,off(d),lo),v(b1,off(d),lo),v(b1,off(d),hi),v(a1,off(d),hi)];
   J.root.face(id,...(s===1?vertices.reverse():vertices),c,J.uv((b1-a1)*f.L/.914,1))
 };
 lining(0,1,-.136,.182,.111,'vinyl',0x485b60);
 lining(a1,b1,.151,.324,.122,'trim',0xe3e4dc);
 lining(a1,b1,.175,.305,.126,'guide',0xf5f5e9);
 if(dy===0)lining(0,1,-.01,.143,.118,'vinyl',0x55666e);
 // Flat steel handrail on narrow cranked wall shoes, including the inside of the bend.
 const first=a===start?.036:0,last=b===end?(s<0?.996:.97):1;
 const adjust=i=>s<0?-.071*(a===knee||b===end?1:b===knee?i:0):0;
 for(let [dh,d,w,t,c] of [[.874,.213,.059,.071,0x262933],[.838,.207,.014,.054,0x161a1f]]){
   bar(J,v(first,off(d),dh+adjust(first)),v(last,off(d),dh+adjust(last)),w,t,c,'courtCoat')
 }
 const count=Math.max(1,Math.round(f.L/1.127));
 for(let i=0;i<count;i++){
   let t=(i+.5)/count,u=m(D)*(1-t)+n(D)*t,Y=y+t*dy+turn(t)+adjust(t);
   f.box('courtCoat',u,Y+.765,off(.159),.04,.025,.114,0x29343a);
   f.box('courtCoat',u,Y+.796,off(.211),.038,.087,.026,0x23282c);
   f.box('courtCoat',u,Y+.764,off(.113),.086,.11,.018,0x2b2e30);
   for(let l of [-1,1])J.root.beam('trim',f.at(u,Y+.764+.036*l,off(.12)),f.at(u,Y+.764+.036*l,off(.127)),.009,silver,1,6)
 }
 const countC=Math.max(1,Math.ceil(f.L/.776)),step=(n(D)-m(D))/countC;
 for(let i=0;i<countC;i++){
   const base=y+dy*(i+.5)/countC-.309,top=high?f2+1.083:base+1.397;
   f.solid(m(D)+step*(i+.5),mid(base,top),D,step+.012,top-base+dy/countC,.206)
 }
}
function grandStair(J){
 let y=G,width=3.805;
 for(let [a,b,count] of [[start,land1,15],[land1,land2,0],[land2,land3,12],[land3,knee,0],[knee,end,17]]){
   const h=y+count*.15,f=J.axis(...a,...b);
   if(count)vinylFlight(J,a,b,width,y,h,count);
   else {
     f.box('vinyl',f.L*.5,h-.151,0,f.L+.046,.299,width+.079,vinyl,true);
     if(b===knee)textureSheet(J,'转折垫层',[[47.32,31.476],[51.141,32.044],[51.176,32.894],[47.347,32.475]],h-.298,h,vinyl,'vinyl')
   }
   for(let s of [-1,1])side(J,a,b,y,h,s);
   if(h<G+2.3)for(let j=0;j<Math.max(1,count);j++){
      let fill=y-G+j*.15-.034;
      if(fill>.017)f.box('terracotta',f.L*(j+.5)/Math.max(1,count),G+fill*.5,0,f.L/Math.max(1,count)+.003,fill,width-.03,orange)
   }
   y=h
 }
 const f=J.axis(...start,...land3);
 for(let i=0;i<7;i++)f.solid(.357+i*.674,G+.123*i-.014,0,.675,.045+i*.27,width-.005);
 f.solid(5.162,G+.867,0,1.583,1.709,width-.13);
 f.box('plaster',5.341,G+.866,0,1.69,1.718,width-.122,0xc38a5f);
}
function deckBox(J,x,z,u,v,y){
 plane(J,x,z,u,v,y-.271,y,vinyl,'vinyl');
}
function social(J){
 // P02 exchange terrace: +6.600 in front of the tiers. +8.000 at the glass enclosure.
 let x=24.34,r=38.736,t=43.296,l=23.839,v=42.661;
 deckBox(J,x,l,r,40.113,upper);
 deckBox(J,x,40.113,33.114,v,upper);
 deckBox(J,t,37.5,51.260,v,f2);
 deckBox(J,t,32.016,47.298,37.5,f2);
 textureSheet(J,'东侧交流平台',[[t,l],[50.53,l],[47.298,32.016],[t,32.016]],f2-.281,f2,vinyl,'vinyl');
 // Three large alternating seat steps 400 / 500 / 500 mm.
 let breaks=[r,40.179,41.89,t],rise=[upper,f2+.898,f2+.400];
 for(let i=0;i<3;i++){
   let a=breaks[i],b=breaks[i+1],h=rise[i];
   plane(J,a,25.146,b,35.079,f2-.244,h,0x899ba0,'vinyl');
   J.box('inside',b-.038,h+.005,30.112,.054,.012,9.88,0xc6cfd1);
   let pos=[32.537,28.893,33.131][i];
   let pane=J.axis(b-.042,pos+1.41,b-.042,pos-1.41);
   pane.side('window',0,2.82,h+.041,h+.502,0,0x87afb2);
   pane.box('rail',1.41,h+.51,0,2.832,.028,.041,ink);
   for(let q of [.037,.931,1.913,2.788]){
     pane.box('seatBase',q,h+.265,0,.027,.504,.023,ink);
     pane.box('trim',q,h+.072,0,.06,.099,.064,silver)
   }
   panelPins(J,pane,.037,2.788,3,h+.041,h+.502,0,[.037,.931,1.913,2.788]);
   pane.solid(1.41,h+.258,0,2.832,.51,.065);
   settee(J,[mid(a,b),pos+1.56],[mid(a,b),pos-1.56],h,3,'中庭沙发',0x252b30);
   J.shape('honey','cyl1_24',[mid(a,b)+.062,h+.412,pos+(i===0?-1:1)*1.605],[.33,.056,.33],0xb38855);
   J.shape('rail','cyl1_12',[mid(a,b)+.062,h+.215,pos+(i===0?-1:1)*1.605],[.024,.4,.024],ink)
 }
 // The wide south flight has a continuous sloping cheek, not a stepped handrail.
 const lo=35.079,hi=39.34;
 vinylFlight(J,[t,24.49],[r,24.49],1.302,f2,upper,10);
 vinylFlight(J,[t,mid(lo,hi)],[r,mid(lo,hi)],hi-lo,f2,upper,10);
 const a=J.axis(t,hi,r,hi),ramp=(side,h1,h2,off,c,id)=>{
   const pts=[a.at(0,f2+h1,off),a.at(a.L,upper+h1,off),a.at(a.L,upper+h2,off),a.at(0,f2+h2,off)];
   J.root.face(id,...(side>0?pts:pts.reverse()),c,J.uv(a.L/.854,1))
 };
 for(const [s,off] of [[1,.01],[-1,-.782]])ramp(s,-.292,1.11,off,orange,'terracotta');
 J.root.face('terracotta',a.at(0,f2+1.11,.01),a.at(a.L,upper+1.11,.01),a.at(a.L,upper+1.11,-.782),a.at(0,f2+1.11,-.782),0xd88761,J.uv(a.L,.79));
 ramp(1,.125,.326,.019,silver,'trim');ramp(1,.148,.304,.027,0xffffff,'guide');
 for(let j=0;j<10;j++){
   let y=f2+(upper-f2)*(j+.5)/10;
   a.solid(a.L*(j+.5)/10,y+.413,-.379,a.L/10+.005,1.441,.78)
 }
 // Black round rail only on the seat side, visible at the head of the flight.
 bar(J,a.at(0,f2+.942,hi-lo-.043),a.at(a.L,upper+.942,hi-lo-.043),.037,.044,0x1c2426);
 for(let i=0;i<=4;i++){
   let t=i/4;
   a.box('rail',a.L*t,f2+.47+t*1.4,hi-lo-.043,.034,.962,.034,0x1b2326)
 }
 a.solid(a.L/2,f2+1.084,hi-lo-.043,a.L,2.401,.035);
 let guardWall=(a,b,h,H=1.05)=>{
   const f=wall(J,a,b,h,H,.227,orange,'terracotta');
   for(let s of [1,-1])f.box('vinyl',f.L*.5,h+.054,s*.119,f.L,.107,.012,0x63737b)
   return f
 };
 let side=guardWall([51.245,37.478],[51.245,39.521],f2,1.094);
 side.box('trim',.893,f2+.238,.114,1.887,.172,.021,silver);
 side.side('guide',-.049,1.81,f2+.173,f2+.305,.129,0xfffff6,J.uv(1.4,1));
 guardWall([51.245,39.521],[51.245,42.66],f2,1.384);
 guardWall([24.366,23.96],[24.366,42.585],upper);
 guardWall([33.109,40.117],[33.109,42.671],upper);
 guardWall([33.109,40.117],[38.733,40.117],upper);
 guardWall([43.296,40.117],[43.296,42.671],f2,1.492);
 J.box('terracotta',43.296,f2+.56,39.722,.176,1.118,.797,orange,0,true);
 J.box('terracotta',r,upper+.568,39.722,.123,1.138,.788,orange,0,true);
 // P02 demarcates a small existing exchange room. The glass enclosure and desks follow the campus panorama.
 let mx=26.703,mz=24.028,mu=32.774,mv=29.861;
 for(let [a,b] of [[[mx,mz],[mu,mz]],[[mx,mv],[mu,mv]],[[mx,mz],[mx,mv]]])
   glassBay(J,J.axis(...a,...b),0,Math.hypot(a[0]-b[0],a[1]-b[1]),upper,3.26,{weight:.026,pitch:1.64,bar:silver,tint:0x8eafb2});
 entry(J,J.axis(mu,mv,mu,mz),upper,3.233,[[3.56,1.8,'中庭交流室']]);
 for(let X of [mx,mu])for(let Z of [mz,mv])J.box('plaster',X,upper+1.7,Z,.235,3.4,.234,white,0,true);
 J.box('plaster',mid(mx,mu),upper+3.234,mid(mz,mv),mu-mx+.259,.304,mv-mz+.267,white);
 // Retain the P-02 room footprint. The low projecting frame in VR 21
 // sits in front of it, with a covered waiting bay and an open aisle to the stair.
 const south=33.597,left=27.617,span=mu-left;
 for(let x of [left,mu]){
   J.box('plaster',x,upper+1.869,south,.235,3.751,.235,white,0,true);
   J.box('plaster',x,upper+3.574,mid(mv,south),.239,.454,south-mv,white);
   J.box('rail',x,upper+.047,south,.256,.093,.256,silver)
 }
 J.box('plaster',mid(mu,mx),upper+3.733,mid(mz,south),mu-mx+.253,.18,south-mz+.254,white);
 J.box('plaster',mid(mu,left),upper+3.558,south,span+.249,.501,.246,white);
 J.box('plaster',mu,upper+3.575,mid(mz,mv),.243,.464,mv-mz,white);
 J.box('trim',mid(mu,left),upper+3.201,south,span,.032,.078,silver);
 for(let X of [left,mu]){
   const screen=J.axis(X,south,X,south-1.746);
   glassBay(J,screen,0,screen.L,upper,3.236,{weight:.023,pitch:.917,bar:silver,tint:0x7aa1a9})
 }
 glassBay(J,J.axis(left,south,mu,south),0,span,upper,3.236,{weight:.028,pitch:1.791,bar:silver,tint:0x81a5a8});
 settee(J,[28.081,30.628],[31.934,30.628],upper,3,'中庭交流室等候席',0x24282a);
 lowDesk(J,30.412,upper,32.083,1.492,.666);
 strip(J,30.486,upper+3.491,31.761,2.318,.115);
 strip(J,mid(mx,mu),upper+3.047,mid(mz,mv),2.4,.2);
 J.box('honey',29.61,upper+.752,27.022,1.416,.081,3.35,0xbb8453,0,true);
 J.box('inside',29.61,upper+.354,27.022,.859,.699,2.379,ink,0,true);
 for(let s of [1,-1]){
   let f=J.axis(29.61,27.022+1.737*s,29.61,27.022-1.737*s);
   for(let i=0;i<3;i++)chair(J,f,(i+.5)*1.158,upper,-1.174,'交流室座位')
 }
 // VR21f gives the visible fold of the side panel at z≈39.4. The first 
 // landing joins the third-floor west gallery through the oblique return.
 const high=one[2],x0=25.31,z0=30.983,z1=39.346,z2=41.121;
 const axis=J.axis(x0,z0,x0,z1);
 vinylFlight(J,[x0,z0],[x0,z1],1.538,upper,high,27,0x87949a);
 plane(J,23.885,z1,26.085,z2,high-.272,high,cream,'plaster');
 for(let s of [-1,1]){
   let off=s*.84;
   const v=(u,y,d)=>axis.at(axis.L*u,upper+(high-upper)*u+y,d);
   const slab=(l,r,bot,top,d,c,id='terracotta')=>{
     let p=[v(l,bot,d),v(r,bot,d),v(r,top,d),v(l,top,d)];
     J.root.face(id,...p,c,J.uv(axis.L*(r-l),top-bot));
     J.root.face(id,...p.reverse(),c,J.uv(axis.L*(r-l),top-bot));
   };
   slab(0,1,-.511,1.172,off+s*.071,0x77452f);slab(0,1,-.511,1.172,off-s*.07,orange);
   for(let j=0;j<9;j++)slab((j+.007)/9,(j+.993)/9,-.503,1.159,off+s*.093,J.tint(0x955e47,.942+.087*Math.sin(j*7.476)),'blade');
   bar(J,v(0,1.176,off),v(1,1.176,off),.042,.191,0x82543f,'blade');
   bar(J,v(0,.919,s*.656),v(1,.919,s*.656),.049,.063,ink);
   for(let i=0;i<9;i++){
     let t=(i+.5)/9;
     axis.box('rail',axis.L*t,upper+4.5*t+.882,s*.731,.036,.046,.151,ink);
     axis.solid(axis.L*t,upper+4.5*t+.461,off,axis.L/9+.022,1.911,.164);
   }
   axis.box('terracotta',.034,upper+.569,off,.071,1.207,.156,orange)
 }
 // Opaque enclosure below the folded steel plate. On VR21f it meets 
 // the platform, and leaves the 1.36 m route east of the stair open.
 for(let i=0;i<27;i++){
   let hi=4.5*(i+1)/27;
   axis.box('terracotta',axis.L*(i+.5)/27,upper+hi*.5,0,axis.L/27+.002,hi,1.56,0x94462c);
   if(i>1)axis.solid(axis.L*(i+.5)/27,upper+hi*.5-.211,0,axis.L/27+.002,hi-.421,1.493)
 }
 const cut=z=>23.276-(z-23.815)*(23.276-16.808)/(42.664-23.815)-.021;
 textureSheet(J,'三层中庭短桥',[[cut(z1),z1],[23.892,z1],[23.892,z2],[cut(z2),z2]],high-.221,high,cream,'plaster');
 for(let z of [z1,z2])wall(J,[cut(z),z],[z===z1?24.459:26.081,z],high,1.158,.175,orange,'terracotta');
 wall(J,[26.085,z1],[26.085,z2],high,1.158,.175,orange,'terracotta');
 let apron=J.axis(26.084,z2,cut(z2),z2);
 apron.box('terracotta',apron.L*.5,high-.617,0,apron.L,1.246,.214,orange);
 apron.box('blade',apron.L*.5,high-.367,0,apron.L,.448,2.014,0x633929);
 let cheek=J.axis(26.085,z2,26.085,z1);
 for(let i=0;i<2;i++)cheek.box('blade',cheek.L*(i+.5)/2,high+.296,.098,cheek.L/2-.012,1.704,.026,0x9d6247);
 for(let [x,z] of [[32.793,33.612],[27.617,33.912]]){
   J.box('trim',x,upper+2.262,z,.061,4.525,.061,0xbec8ca);
   J.box('trim',x,upper+4.494,z-.358,.069,.066,.751,0x99a7a7);
   J.box('strip',x,upper+4.452,z-.411,.042,.018,.547,white)
 }
}
function gallery(J,f,y,h,n,t,fill=true,exclude=[]){
 // Alternating solid spandrels and unsymmetrically framed overlooks, not a gridded curtain wall.
 pad(J,f,0,f.L,y+h-.96,.96,0,0xeaf4f5,'plaster',.17,false);
 pad(J,f,0,f.L,y-.18,.261,.021,0xfdfdfa,'plaster',.241,false);
 for(let j=0;j<n;j++){
   let x=j*f.L/n,p=(j+1)*f.L/n,b=(n>2?.315:.4)*f.L/n;
   const grid=t%2===0?.217:.806,w=(p-x)*(n===5?.657:n===4?.604:.452);
   let l=x+((p-x)-w)*(j%2?grid:1-grid),r=l+w;
   if(exclude.includes(j)){l=x;r=p}
   for(let [a,q] of [[x,l],[r,p]])if(q-a>.044){
     pad(J,f,a,q,y,h-.956,0,0xe0eced,'plaster',.164);
     if(t===1&&q-a>1.1)vents(J,f,(a+q)*.5,y+h-1.245,.092,Math.min(1.39,(q-a)*.71))
   }
   if(fill&&!exclude.includes(j)){
     f.box('rail',mid(l,r),y+1.091,0,r-l,.046,.058,ink);
     f.side('window',l,r,y+.106,y+1.089,0,0x89b1b5);
     f.solid(mid(l,r),y+.55,0,r-l,1.093,.079);
     for(let i=0;i<Math.ceil((r-l)/1.4);i++)f.box('trim',l+i*(r-l)/Math.ceil((r-l)/1.4),y+.567,0,.033,1.024,.042,steel)
   }
 }
}
// VR 21 looks back at two short openings, the long opaque east return and
// the south access to the terrace. Widths are estimated from the cube faces.
function overlook(J,f,y,h,slots,ventsAt=[]){
 let edge=0;
 pad(J,f,0,f.L,y+h-.855,.856,0,0xdfe9ea,'plaster',.186,false);
 for(let [l,r,walk=false] of [...slots,[f.L,f.L]]){
   if(l-edge>.02)pad(J,f,edge,l,y,h-.852,0,0xe0eced,'plaster',.171);
   if(r-l>.02&&!walk){
     pad(J,f,l,r,y+h-1.137,.283,0,0xc5cacb,'plaster',.194,false);
     f.box('trim',mid(l,r),y+h-1.162,-.009,r-l,.053,.191,0x939b9e);
     for(let x of [l,r])f.box('trim',x,y+(h-1.137)*.5,.006,.039,h-1.137,.182,0xadb2b4);
     pad(J,f,l,r,y,.088,0,white,'plaster',.184,false);
     f.box('rail',mid(l,r),y+1.169,.041,r-l,.036,.053,0x3f494a);
     f.side('window',l,r,y+.089,y+1.167,.043,0x66898d);
     f.solid(mid(l,r),y+.58,0,r-l,1.155,.104);
     const n=Math.ceil((r-l)/1.449);
     panelPins(J,f,l,r,n,y+.089,y+1.167,.043);
     for(let k=0;k<=n;k++){
       let a=l+k*(r-l)/n;
       f.box('trim',a,y+.607,.039,.034,1.082,.034,0x485050);
       f.box('rail',a,y+.161,.034,.065,.143,.059,silver)
     }
   }
   edge=r
 }
 f.box('plaster',f.L*.5,y+h-.02,.019,f.L,.151,.239,0xe7eef0);
 for(let a of ventsAt){
   f.box('inside',a,y+h-.345,.091,1.192,.171,.015,0x707e80);
   for(let i=0;i<27;i++)f.box('trim',a+1.17*((i+.5)/27-.5),y+h-.345,.107,.019,.139,.015,0xa3acaf);
   for(let s of [-1,1])f.box('inside',a,y+h-.345+s*.079,.106,1.181,.013,.031,0xadb7b7)
 }
}
export function atrium(J){
 let y=one[1];
 grandStair(J);social(J);
 const sides=[[23.276,23.815,57.43,23.815,5],[57.43,42.664,23.9,42.664,4],[57.43,23.815,57.43,42.664,3],[16.808,42.664,23.276,23.815,3],[23.9,42.664,16.808,42.664,1]];
 for(let [x,z,u,v,n] of sides){
   let f=J.axis(x,z,u,v);
   // VR21_r places the lower edge of the continuous return at +3.84 m.
   if(Math.max(x,u)>44.83)pad(J,f,Math.max(0,44.83-x),Math.min(f.L,f.L+u-44.83),G+3.829,y-G-3.837,0,0xaeb3b3,'plaster',.201,false);
   for(let i=1;i<5;i++){
     let ii=one[i],H=one[i+1]-ii;
     if(i===1&&z===v&&z>40){
       if(n===1)overlook(J,f,ii,H,[]);
       else {
         // VR21_l: the lower platform ends against a solid wall. The high
         // platform meets the perimeter gallery at the wide SW opening on P-01.
         overlook(J,f,ii,H,[[4.219,7.374],[16.776,24.338],[25.358,32.25,true]],[2.679,8.82,11.69,14.978,25.103]);
         pad(J,f,6.134,14.191,f2,1.384,.118,orange,'terracotta',.101);
         f.box('vinyl',10.163,f2+.059,.177,8.057,.114,.021,0x66757b);
         f.box('trim',13.704,f2+.239,.179,.087,.093,.018,0xd2cec4);
         f.box('inside',13.704,f2+.237,.192,.054,.053,.013,0xcfcbb9);
         pad(J,f,6.151,14.146,f2-.898,.84,0,0xd5d5d0,'plaster',.229,false);
         pad(J,f,12.611,25.248,ii-1.393,1.397,.016,0xb5bcbb,'plaster',.171,false)
       }
     }else if(i===1&&n===3&&x>55){
       overlook(J,f,ii,H,[[2.727,5.491],[11.795,14.882]],[6.847,16.768]);
       // Recessed wall fitting at the turn of the lower flight, visible in face 21_r.
       f.box('trim',10.073,ii-1.89,.118,.194,.227,.091,0x8a8981);
       f.box('inside',10.073,ii-1.893,.173,.113,.106,.037,0xf8e8d9);
       f.box('inside',10.073,ii-1.879,.198,.067,.041,.018,0xa44332)
     }else if(i===1&&n===5){
       overlook(J,f,ii,H,[[16.578,19.425],[28.095,33.845]],[2.561,9.76,13.322,21.848,25.372]);
       pad(J,f,14.947,27.306,f2,1.4,.112,orange,'terracotta',.085,false);
       pad(J,f,20.074,27.306,f2,.695,.112,orange,'terracotta',.085,false);
       let billboard=J.axis(42.218,23.815,49.871,23.815);
       billboard.box('inside',billboard.L*.5,f2+1.713,.164,billboard.L-.281,2.377,.153,ink);
       notice(J,billboard,f2)
     }else if(i===2&&n===3&&x<20){
       overlook(J,f,ii,H,[[1.559,3.557,true],[10.583,14.646],[17.69,f.L-.13]]);
     }else if(i>=3&&n===3&&x<20){
       overlook(J,f,ii,H,i===3?[[.761,3.46],[9.26,12.884],[17.742,f.L-.127]]:[[3.78,5.781],[13.137,16.94],[f.L-.688,f.L-.093]]);
     }else if(i>=2&&n===5){
       const slots=[[[.437,4.521],[7.41,11.262],[16.42,22.286],[30.014,32.443]],[[.31,4.624],[8.739,14.906],[19.074,28.761],[30.43,33.633]],[[.413,5.789],[9.518,15.274],[19.083,25.887],[27.717,33.604]]];
       overlook(J,f,ii,H,slots[i-2]);
     }else if(i===2&&n===3&&x>55){
       overlook(J,f,ii,H,[[1.295,4.457],[7.315,9.92],[12.399,18.433]])
     }else if(i===2&&n===4){
       overlook(J,f,ii,H,[[4.369,10.67],[18.339,23.451],[29.99,32.92]])
     }else gallery(J,f,ii,H,n,i)
   }
 }
 // The brown boxed soffit crosses the upper south wall, as visible in VR21_u.
 let beam=J.axis(16.87,41.834,57.34,41.834);
 beam.box('blade',beam.L*.5,one[4]-.231,0,beam.L,.652,1.557,0x5d3f34);
 for(let i=0;i<26;i++){
   const x=(i+.5)*beam.L/26;
   beam.box('blade',x,one[4]-.232,-.804,beam.L/26-.018,.639,.063,0x764d3c);
   beam.box('blade',x,one[4]-.57,0,beam.L/26-.01,.043,1.584,0x624537)
 }
 skylight(J,16.783,23.795,57.48,42.676,one[5]+.262,2.07,3.39);
 
 J.spawn('一科 · 中庭交流平台',[49.61,f2+1.68,40.217],[29.673,f2+4.16,33.103],'沿橙色阶梯可达一层门厅和高台玻璃交流室。','室内')
}
