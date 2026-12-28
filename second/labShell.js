import {D} from '../src/base.js';
import {P,cx as X,cz as Z,base as b,main as a,third as t,roof as r,labEast as E,ink,linen,straw,soffit,ledge,slate,al,green,brick,ochre} from './frame.js';
import {northEdge as N,southEdge as S} from './lab.js';
import {turn,louverFace,spots,plantRoom} from './common.js';
import {lerp} from './fabric.js';
const half=P*.5,W=4.102,v=47.843,C=4.474,B=6.307,upper=t-.289,H=r+1.257,L=0xe8e5da;
export const portalZ=Z-.768;
export const edge=(k)=>turn(k,E(portalZ),portalZ,Math.atan2(1,.223));
// Local (outside, inside, low, high). The two runs and their landing share
// the same guard sections with the finish geometry in labAccent.js.
// The stairs are oblique to the fascia. Rectification of the Underhill
// panorama gives 12 risers per flight, with the 1.95 m landing between.
export const stairEdge=k=>turn(k,58.108,-50.156,2.60976);
export const entryFlights=[[8.574,4.174,.074,1.586],[2.224,-2.05,1.586,a]];
export const entrySteps=12;
export const entryLanding=[4.174,2.224,1.586];
export function porchColumns(k){
 const e=edge(k),s=stairEdge(k);
 return [...[-19.392,-13.065,-6.78].map(u=>e.at(u,0,-2.638)),
   [53.918,0,-45.114],s.at(7.28,0,2.113),s.at(8.04,0,7.35)];
}
export const entryRails=[.016,5.202];
export function labShell(k){
 const {T,out,axis,box,block,wall,sill,partition,rect,poly,windows,shape,rail,beam,tree,plant,face,zone2,lamp,print,logo,spawn}=k;
 // North and south curtain walls step back at the second-storey portico.
 let n1=axis(28.833,N(28.833),W,N(W)),n2=axis(v,N(v),28.833,N(28.833)),s=axis(W,S(W),v,S(v));
 const segment=(side,l,h,co=linen,bar=true)=>{
  let y0=l===b?l+1.297:l===t?l+1.413:l+2.317, y1=y0+(l===b?.908:l===t?1.808:1.821);
  const len=side.L;
  if(!bar){sill(side,0,len,l,h,0,co,.208,'lime');return}
  sill(side,0,len,l,y0,0,co,.204,'lime');
  const groups=Math.ceil(len/(side===s?9.42:7.48));
  for(let i=0;i<groups;i++){
    const L=len*i/groups,R=len*(i+1)/groups,p=.731;
    sill(side,L,L+p,y0,y1,0,co,.204,'lime');
    windows(side,L+p,R-.715,y0,y1,-.045,1.294,.054,'glass',0x394746,l===b?[]:[y1-.689],true,0x6a878e,
     {face:1,lip:l===a?.33:.165,efficiency:.65,outer:side.c>.98?20:side.c<-.88?22:17,cover:side.c<.2&&side.c>-.18&&l<t?6.75:0});
    sill(side,R-.715,R,y0,y1,0,co,.204,'lime');
    side.box('edge',(L+R)*.5,y0-.023,.086,R-L-1.252,.069,.203,0x969f9b)
  }
  sill(side,0,len,y1,h,0,co,.204,'lime');
  if(l===a)for(let o of [a+1.046,t-.358])side.box('edge',len*.5,o,.131,len,.066,.268,0xc6c3b8)
 };
 for(let [y,h] of [[b,a-.254],[a,t-.289],[t,r-.27]]){
  segment(n1,y,h,L,true);segment(n2,y,h,L,true);segment(s,y,h,L,y!==b);
  if(y===t){
   let q=axis(61.862,N(61.862),v,N(v)),q2=axis(v,S(v),52.112,S(52.112));
   segment(q,y,h,L,true);segment(q2,y,h,L,false)
  }else{
   const e1=axis(v,Z-B,v,N(v)),e2=axis(v,S(v),v,Z+B);
   segment(e1,y,h,L,true);segment(e2,y,h,L,true)
  }
  for(let j of [-1,1]){
   const z=Z+j*B;
   if(y===t)partition(v,z,E(z),z,t,r-.265,[[1.204,1.414,j<0?'交流区':'办公室',{dir:-j,glass:true}],[3.869,2.827,'',{pane:'clear',y:.458,h:2.672}]],linen);
   else wall(W,z,X,z,y,h,linen,.211);
   if(y===a)wall(X,z,X,Z+j*C,y,h,linen,.173)
  }
 }
 // Western service portal. Above the entrance a long horizontal ventilation strip faces the meadow.
 const west=axis(W,N(W),W,S(W)),g0=Z-B-N(W),g1=Z+B-N(W);
 sill(west,0,g0,-.086,t+.764,0,linen,.261,'lime');
 sill(west,g1,west.L,-.086,t+.764,0,linen,.269,'lime');
 sill(west,g0,g1,8.566,t+.764,0,linen,.275,'lime');
 sill(west,0,west.L,t+.764,H,0,linen,.221,'lime');
 const head=axis(W,Z-B,W,Z+B);
 logo(head,head.L*.516,9.287,.152,9.681,.71,'检测中心','SUSTech CORE LABS');
 for(let [l,q,h] of [[.781,24.767,1.615],[42.737,46.262,3.491]]){
  sill(west,l,q,t+.667,t+.667+h,.127,0x242e31,.067,'dark',false);
  louverFace(k,west,l,q,t+.667,t+.667+h,.217,false,0x646464,.133,.062,.121);
  for(let x=l;x<q;x+=2.262)west.box('edge',x,t+.667+h*.5,.318,.043,h,.039,0x6c6e6e)
 }
 for(let y of [2.784,5.638,8.549,11.413,14.299]){
  if(y<8.566)for(let [x,o]of [[0,g0],[g1,west.L]])west.box('edge',(o+x)*.5,y,.137,o-x,.017,.01,0xc3c1b8);
  else west.box('edge',west.L*.5,y,.137,west.L,.017,.01,0xc3c1b8)
 }
 rect('lime',W,Z-B,X,Z+B,8.833,0xe5e1dc,true,.274);
 const axle=axis(4.292,Z+B,10.832,Z+B);
 for(let j=0;j<2;j++)spots(k,5.616+j*2.829,Z-5.773,5.616+j*2.829,Z+5.779,8.55,4,.138);
 beam('metal',[4.106,3.677,Z+6.102],[10.765,3.677,Z+6.102],.051,0xa43826);
 for(let x of [4.131,7.218,10.761])beam('metal',[x,3.67,Z+6.102],[x,3.671,Z+6.292],.029,slate);
 // East façade and the high structural beam. Preserve the notched portion at the centre.
 const f=edge(k),left=(S(52.11)-portalZ)/f.s,right=(N(61.83)-portalZ)/f.s;
 sill(f,left,right,upper-.89,t+1.394,-.073,linen,.291,'lime');
 const lo=t+1.389,hi=t+3.279;
 for(let [l,q]of [[left,left+3.78],[right-.426,right]])sill(f,l,q,lo,hi,-.076,linen,.298,'lime');
 windows(f,left+3.784,right-.427,lo,hi,-.098,1.379,.056,'glass',0x47585d,[lo+.527,lo+1.195],true,0x77a2ac,{face:1,lip:.269,efficiency:.74,outer:21});
 sill(f,left,right,hi,H,-.079,linen,.29,'lime');
 f.box('edge',(left+right)*.5,upper-.887,.09,right-left,.091,.07,0xbebbb5);
 f.box('edge',(left+right)*.5,lo-.013,.083,right-left,.074,.118,0xa5a5a1);
 f.box('edge',(left+right)*.5,H,.006,right-left,.058,.319,0xaba99c);
 // Cantilever over the east office corridor and information signs in the terminal beam.
 f.box('lime',4.557,(H+lo)*.5+.142,.427,4.726,H-lo+.835,1.241,straw);
 f.box('metal',4.557,lo-.283,.465,4.741,.074,1.194,0x3c4545);
 f.box('lime',4.557,H+.512,.262,4.873,1.336,1.375,linen);
 for(let x=left+3.31;x<right;x+=3.52)f.box('edge',x,(hi+H)*.5,.081,.012,H-hi,.014,0xc0bfb8);
 logo(f,.178,t+.136,.099,17.514,1.318,'检测中心','SUSTech CORE LABS');
 // The north end of the terrace wraps around the sloping stair. Its
 // right-hand return is behind the guard, outside the clear stair width.
 const stair=stairEdge(k),zH=N(v)+.132,zL=S(v)-.136,under=a-.322;
 const xy=(u,d)=>{const [x,,z]=stair.at(u,0,d);return [x,z]};
 const outline=[[v,zH],[57.215,zH],xy(5.615,8.574),xy(5.615,-2.045),
   xy(-5.615,-2.045),[59.53,-40.778],[58.424,-34.318],
   [55.943,-23.372],[E(zL),zL],[v,zL]];
 poly('tile',outline,under,a,0xdcd7cd);
 for(let i=0;i+1<outline.length;i++){
  const f=axis(...outline[i],...outline[i+1]);
  f.box('stone',f.L*.5,(under-.18)*.5,.086,f.L+.014,under+.188,.192,0xc8c4ba,true);
  if(i===3)continue; // clear upper threshold
  const L=f.at(.001,0,.087),R=f.at(f.L-.001,0,.087);
  rail(L[0],L[2],R[0],R[2],a,a,1.091,0x323c3f);
  if(i!==2&&(i<4||i>7))continue;
  const start=i===4?2.74:.205,length=f.L-start-.205,centre=start+length/2;
  f.box('stone',centre,a+.156,.622,length,.39,1.011,0xc3bcae,true);
  f.box('lawn',centre,a+.366,.622,length-.117,.034,.916,0x738552);
  const count=Math.max(1,Math.floor(length/1.13));
  for(let j=0;j<count;j++){
    const offset=start+(j+.5)*length/count;
    const [x,,z]=f.at(offset,0,i===2?.47:.622);
    if(i===2){
      // Street 126: taller evergreen clumps trail down to the outer guard.
      tree(x,z,5,1.58+k.rnd()*.793,1.248,a+.232,false);
      const [xx,,zz]=f.at(offset+.282,0,.043);
      tree(xx,zz,5,.858+.244*Math.sin(2.681*j),1.448,a+.107,false);
    }else tree(x,z,5,1.101+k.rnd()*.423,1.094,a+.302,false);
  }
 }
 for(const [x,,z] of porchColumns(k)){
   k.pillar(x,z,a,upper,.548,0xebe7dd,26);
   shadowCap(k,x,z,upper,.699)
 }
 const g=f.at(0,upper,-4.231);
 k.halo(g[0],g[2],upper,2.388);
 entryStepsAndWalls(k,stair);
 // Perimeter roof plates and plant enclosures are matched to the aerial reference.
 const cover=pts=>poly('stone',pts,r-.267,r,0xc0bda9);
 cover([[W,N(W)],[28.835,N(28.835)],[61.861,N(61.861)],[E(Z-C),Z-C],[W,Z-C]]);
 cover([[W,Z+C],[E(Z+C),Z+C],[52.099,S(52.099)],[W,S(W)]]);
 rect('stone',W,Z-C,24.683,Z+C,r,0xbcb5a5,true,.267);
 cover([[39.038,Z-C],[E(Z-C),Z-C],[E(Z+C),Z+C],[39.038,Z+C]]);
 const ring=[[W,N(W)],[28.835,N(28.835)],[61.864,N(61.864)],[52.101,S(52.101)],[W,S(W)]];
 for(let i=0;i<ring.length;i++){
  const q=axis(...ring[i],...ring[(i+1)%ring.length]);
  sill(q,0,q.L,r-.312,H,-.074,linen,.228,'lime',false);
  q.box('edge',q.L*.5,H+.022,0,q.L+.057,.053,.322,0xaba99e)
 }
 courtToplight(k);
 wall(24.632,Z-C,24.632,Z+C,r-.519,r+1.046,0xc46642,.286,'lime',false);
 rect('stone',10.86,Z-C,24.623,Z+C,r+1.013,0xb4ab97,false,.953);
 wall(39.053,Z-C,39.053,Z+C,r-.263,r+.437,linen,.241,'lime',false);
 zone2('检测中心 · 屋面设备',30.139,Z,172,()=>{
   const stone=0xc0bcab;
   for(let [x,z,X,q]of [[6.321,-59.349,21.034,-45.342],[6.235,-33.612,20.626,-19.916],[24.127,-31.935,48.239,-19.861],[50.676,-58.032,57.839,-47.531]]){
    for(const [s,v,S,V]of [[x,z,X,z],[X,z,X,q],[X,q,x,q],[x,q,x,z]])wall(s,v,S,V,r,r+.692,stone,.164,'stone',false);
    for(let i=x+1.533;i<X-.83;i+=2.56)for(let j=z+1.684;j<q-.898;j+=3.112)if(i<24||i>49||k.rnd()<.22)plantRoom(k,i,j,r,1.432,1.527,k.rnd()*.42)
   }
   for(let t0=0;t0<3;t0++){
    let z=-22.155-t0*3.11;
    box('panel',37.389,r+.661,z,21.279,.721,.716,0xbbc1c0);
    for(let l=0;l<12;l++)box('metal',27.968+l*1.749,r+.676,z,.068,.848,.844,0x7e8886)
   }
   for(let x=21.101;x<42.412;x+=4.569)box('panel',x,r+.747,-26.519,.584,.697,10.986,0xbdc1bc);
   for(let group of [[52.351,-52.672],[48.537,-27.788]]){
    const [x,z]=group;
    rect('panel',x-2.042,z-1.713,x+2.038,z+1.713,r+1.963,0x428892,false,.213);
    for(let s1 of [-1,1])for(let j of [-1,1])box('metal',x+1.899*s1,r+.868,z+1.583*j,.114,1.836,.117,0x7f8382)
   }
   for(let z of [-57.912,-30.041])for(let x of [8.511,12.126,16.477])beam('rail',[x,r+.232,z],[x,r+1.81,z],.138,slate,1,12);
   for(let j=0;j<8;j++)box('metal',22.007,r+1.29,Z-3.772+1.069*j,3.614,.446,.638,0x545859)
 },r-6);
}
function shadowCap(k,x,z,y,r){k.beam('edge',[x,y-.095,z],[x,y-.015,z],r,0x8e8b80,1,20)}


// The guards have continuous physical proxies. The paired posts and
// polished grip use the same stations, in labAccent.js.
function entryStepsAndWalls(k,f){
 const width=10.688,n=entrySteps,[out,inside,height]=entryLanding,
   middle=(out+inside)/2,depth=out-inside;
 for(const [d,D,y,Y]of entryFlights){
  const [x,,z]=f.at(.016,0,d),[X,,q]=f.at(.016,0,D);
  k.flight(x,z,X,q,width,y,Y,n,{c:0xdcd5c8,id:'stone',tread:0xa9a18f,base:-.143});
  for(const side of [-1,1]){
   const u=side*(width*.5+.113),len=Math.hypot(d-D,Y-y);
   k.shape('stone','box',f.at(u,(y+Y)*.5+.636,(d+D)*.5),
    [.363,.128,len+.032],0xd0ccc3,f.a,Math.atan2(Y-y,d-D));
   for(let i=0;i<n;i++){
    const s=(i+.5)/n,c=lerp(y,Y,s)+.648;
    f.box('stone',u,(c-.247)*.5,lerp(d,D,s),.332,c+.104,(d-D)/n+.003,0xc6bfb2,true);
   }
  }
 }
 f.box('tile',.017,height-.154,middle,width,.308,depth+.002,0xdcd6ca,true);
 f.box('stone',.017,.535,middle,width-.021,1.483,depth+.001,0xc9c2b4,true);
 for(const j of [-1,1]){
  const u=j*(width*.5+.113);
  f.box('stone',u,1.059,middle,.324,2.434,depth+.008,0xc8c1b4,true);
  f.box('stone',u,height+.636,middle,.363,.128,depth+.004,0xd0ccc3);
 }
 // VR 16_b/l and 2022 node 127 show one central rail and a right guard.
 for(const u of entryRails){
  f.solid(u,height+.552,middle,.077,1.103,depth+.014);
  for(const [d,D,y,Y] of entryFlights)for(let j=0;j<4;j++){
   const p=(j+.5)/4;
   f.solid(u,lerp(y,Y,p)+.55,lerp(d,D,p),.077,1.102+(Y-y)/4,(d-D)/4+.011)
  }
 }
}

// The rectified Underhill view shows two long strips and a shorter glazed
// return at the stair end. Only the glass areas intercept rain. Keep the
// centre open to the weather and keep this roof out of walking collisions.
function courtToplight(k){
 const {T,box,face,wall,beam}=k,panes=[],outer=4.474,inner=2.723;
 const x0=24.765,x1=39.014,rail=0xe2e2d9,cap=0xf4f4ef;
 function strip(origin,along,across,L,d,n){
  const point=(s,t,h=0)=>[origin[0]+along[0]*s+across[0]*t,
   r+.327-.062*t/d+h,origin[1]+along[1]*s+across[1]*t];
  const corners=(s,q)=>[point(s,0),point(q,0),point(q,d),point(s,d)];
  const [A,B,C,D]=corners(0,L);
  panes.push(...A,...B,...C,...A,...C,...D);
  for(let i=0;i<=n;i++){
   const u=L*i/n;
   if(i<n)face('clear',...corners(u,(i+1)*L/n),0xc3d2cf);
   beam('edge',point(u,0,-.027),point(u,d,-.027),.026,rail,1,4);
   beam('edge',point(u,.023,.006),point(u,d-.012,.006),.016,cap,1,4);
   // Clips beneath each crossbar leave room for the open air shaft.
   box('edge',...point(u,d-.042,-.049),.071,.042,.071,0xc9c8be);
  }
  for(const t of [.015,d-.019]){
   box('edge',...point(L*.5,t,-.038),along[0]?L+.049:.055,.071,along[1]?L+.049:.055,rail);
   box('edge',...point(L*.5,t,.003),along[0]?L+.05:.063,.013,along[1]?L+.05:.063,cap)
  }
 }
 for(const side of [-1,1]){
  const z=Z+side*outer;
  wall(24.622,z,39.062,z,r-.254,r+.491,linen,.159,'lime',false);
  strip([x0,z],[1,0],[0,-side],x1-x0,outer-inner,12)
 }
 strip([x1,Z-inner],[0,1],[-1,0],inner*2,1.156,5);
 const geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute(panes,3));
 const cover=new T.Mesh(geometry,k.mat.clear);
 cover.name='检测中心 · 采光井三面玻璃雨挡';cover.visible=false;k.group.add(cover);
 (D.rainCovers??=[]).push({mesh:cover})
}
