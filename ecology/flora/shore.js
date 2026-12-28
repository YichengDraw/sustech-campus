import {inside,nearestEdge,rng} from '../../src/base.js';
import {heartPatches, yuePatches, creekPatches, shoreBeds} from './plan.js';
import {basin,grove,landing,pondPatches} from './pond.js';
const PI=Math.PI, TAU=PI*2;
const swanLoop=[[-11,-422],[-7,-424],[-2,-435],[-15,-442],[-20,-436],[-11,-422]];

function waterMargin(w) {
  const edges=w.rings.map(r=>[...r,r[0]]);
  return (x,z)=>{
    if(!inside(x,z,w.rings[0])||w.rings.some((r,i)=>i&&inside(x,z,r)))return -1;
    let d=Infinity;
    for(const ring of edges)d=Math.min(d,nearestEdge(x,z,ring).d);
    return d;
  };
}
function clear(k,x,z,r) {
  if(k===basin){
    if(Math.hypot(x-landing.x,z-landing.z)<landing.r+.16+r)return false;
    if(x> -127.2-r&&z> -146.2-r&&z< -137.1+r)return false;
    if(grove.some(([u,v])=>(x-u)**2+(z-v)**2<(1.43+r)**2))return false;
  }
  if(k==='642817497'){
    if(x>-18-r&&x< -7+r&&z> -431-r)return false;
    if(nearestEdge(x,z,swanLoop).d<1.65+r)return false;
  }
  if(k==='7659064'){
    if(x>87-r&&x<95+r&&z> -353-r&&z< -349+r)return false;
    if(Math.hypot(x-110,z+335)<7.35+r || Math.hypot(x+102.8,z+196.93)<7.5+r)return false;
    if(Math.hypot(x-99.6,z+346)<12 && Math.abs(x-99.6-.22*(z+346))<2.48+r)return false;
  }
  return true;
}
// Generate plants once in the shared world frame, then cull compact instance lists at runtime.
export function grow(water,surface,H) {
  const sites={},rand=rng(704215);
  const place=(kind,x,y,z,s,sY=s,stretch=1,tint=1,sheet=null)=>{
    const a=rand()*TAU;
    (sites[kind]??=[]).push([x,y,z,s,sY,stretch*s,Math.cos(a),Math.sin(a),tint,sheet]);
  };
  const mats=[['642817497',heartPatches],['7659064',yuePatches],['536044864',creekPatches],[basin,pondPatches]];
  for(const [id,patches] of mats) {
    const w=water.find(v=>v.k===id);if(!w)continue;
    const lines=w.rings.map(r=>[...r,r[0]]), margin=waterMargin(w);
    const vacant=(x,z,d)=>clear(id,x,z,d)&&margin(x,z)>d&&(!surface||surface(x,z,2));
    const grid=new Map();
    const key=(x,z)=>Math.floor(x*2)+Math.floor(z*2)*65536;
    const spaced=(x,z,d)=>{
      const k=key(x,z);
      for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
        const entries=grid.get(k+i+j*65536);
        if(entries)for(let [a,b,r] of entries)if((x-a)**2+(z-b)**2<.955*(r+d)**2)return false;
      }
      let list=grid.get(k); if(!list)grid.set(k,list=[]);list.push([x,z,d]);return true;
    };
    for(let [cx,cz,r] of patches){
      const density=id===basin?8.32:id==='536044864'?7.45:id==='642817497'?5.72:3.64;
      const n=Math.round(PI*(r-.16)**2*density*(.74+rand()*.46)),angle=rand()*TAU;
      let pads=0;
      for(let attempt=0;attempt<6*n&&pads<n;attempt++){
        const a=angle+2.39996323*attempt, dist=(r-.21)*Math.sqrt(rand())*(.91+.09*Math.sin(a*3+angle));
        const x=cx+Math.cos(a)*dist,z=cz+Math.sin(a)*dist;
        const bud=pads===1||(pads>3&&rand()<.052);
        const rad=bud?.077+rand()*.035:.096+rand()*.121;
        if(!vacant(x,z,rad+.065)||!spaced(x,z,rad))continue;
        let shade=.66+.49*rand();
        if(bud){
          const scale=rad/.085;
          const keep=pads===1||Math.sin(x*16.78+z*34.73)>.1||Math.hypot(x+242.72,z-238.1)<.31;
          const sy=scale*(.82+.39*rand()),luma=.93+.17*rand();
          if(keep){
            place('bloom',x,w.y+.004,z,scale,sy,1,luma,w);
          }else place('pad',x,w.y+.007,z,scale*.48,sy,.91,luma*.91,w);
        }else{
          const size=rad/.168;
          place(rand()<.072?'fading':'pad',x,w.y+.006+.004*rand(),z,size,.79+rand()*.45,.82+.17*rand(),shade,w);
        }
        pads++;
      }
      for(let i=0;i<n*.103;i++){
        const a=rand()*TAU,dist=rand()*r;
        const x=cx+Math.cos(a)*dist,z=cz+Math.sin(a)*dist;
        if(!vacant(x,z,.11)||!spaced(x,z,.058))continue;
        place('litter',x,w.y+.004,z,.69+.72*rand(),.82+rand()*.28,.87+rand()*.28,.57+rand()*.53,w);
      }
    }
    // A few linking runners make the margins of the round colonies irregular.
    const scatter=rng(25041+id.length);
    const bands=id===basin?
      [[-144.1,-124.41,-155.4,-132.53,2.36],[-139.7,-125.22,-134.76,-137.2,.97],
       [-141.62,-136.2,-152.75,-133.68,1.34],[-160,-144,-156.41,-148.45,.79]]:
      id==='536044864'?
      [[-243.57,237.18,-244.92,231.82,1.08],[-251.61,212.06,-249.37,203.52,.58],
       [-257.86,263.1,-270.13,278.67,1.16],[-231.16,180.38,-227.81,165.39,1.7]]:
      id==='642817497'?
      [[-1.36,-417.16,3.54,-431.71,1.72],[3.8,-434.07,6.38,-451.43,1.91],
       [-9.36,-455.21,-20.97,-451.36,1.83],[-20.87,-429.72,-27.33,-441.22,1.21]]:
      [[-90.61,-223.53,-86.36,-238.4,1.43],[-65.51,-244.06,-45.82,-254.38,1.28],
       [-84.59,-358.06,-69.66,-346.38,1.87]];
    for(let [x0,z0,x1,z1,R] of bands){
      const len=Math.hypot(x1-x0,z1-z0);
      for(let i=0;i<len*7.81*R;i++){
        const t=scatter(),r=(scatter()-.5)*2*R;
        const x=x0+t*(x1-x0)+r*(z1-z0)/len,z=z0+t*(z1-z0)-r*(x1-x0)/len;
        const size=.084+scatter()*.102;
        if(!vacant(x,z,size+.059)||!spaced(x,z,size))continue;
        const ang=scatter()*TAU;
        (sites.pad??=[]).push([x,w.y+.007,z,size/.168,.83+scatter()*.36,size/.18,Math.cos(ang),Math.sin(ang),.72+scatter()*.43,w]);
      }
    }
    // A belt of umbrella sedges behind the egrets, mixed with lower emergent
    // pickerelweed. These cover the retaining edge without occupying the raft.
    if(id==='7659064'){
      for(let j=0;j<38;j++){
        const x=85.6+.277*j,z=(x<86.73?-356.68+(x-86.73)*.812:
          x<92?-354.356+(x-92)*.441:-354.356-(x-92)*.309);
        const k=.86+rand()*.38;
        if(vacant(x,z+.24,.076))place(j%6===3?'thalia':'umbrella',x,w.y-.018,z+.24,k,k,.86+.3*rand(),.74+.27*rand());
        if(vacant(x,z+.73,.071))place('penny',x,w.y-.018,z+.73,.9+rand()*.45,1,.97,.74+.29*rand());
        const landZ=z-.31-.55*rand();
        if(H&&surface&&['grass','lawn','forest'].includes(surface(x,landZ,1)))
          place('sedge',x,H(x,landZ)-.022,landZ,1.03,.76+rand()*.44,1.22,.83);
      }
    }
    for(let [cx,cz,len,kind,size] of shoreBeds[id]||[]){
      let nearest=null;
      for(let line of lines){
        const q=nearestEdge(cx,cz,line);
        if(!nearest||q.d<nearest.d)nearest={...q,line};
      }
      const {x:mx,z:mz,line,i}=nearest, [ax,az]=line[i-1],[bx,bz]=line[i];
      const d=Math.hypot(bx-ax,bz-az);if(!d)continue;
      const tx=(bx-ax)/d,tz=(bz-az)/d;
      const sd=margin(mx-tz*.17,mz+tx*.17)>0?1:-1;
      const nx=-tz*sd,nz=tx*sd;
      const tall=kind==='canna'||kind==='thalia'||kind==='umbrella';
      const count=Math.ceil(len*(kind==='penny'?6.87:tall?2.82:4.52));
      for(let j=0;j<count;j++){
        const t=(j+.23+rand()*.54)/count;
        const u=(t-.5)*len, v=.15+(.09+rand()*.54)*Math.sin(PI*t);
        const x=mx+u*tx+nx*v,z=mz+u*tz+nz*v;
        if(!vacant(x,z,.087)||margin(x,z)>.8)continue;
        const scalar=size*(.63+rand()*.53)*(.78+.22*Math.sin(t*PI));
        const species=rand()<.16?'sedge':kind;
        place(species,x,w.y-.032,z,scalar*(.92+.34*rand()),scalar,.84+rand()*.39,.72+.41*rand());
        // The low fringe grows in front of the large leaves and hides their base.
        if(j%3===0&&kind!=='penny'){
          let px=x+.19*nx,pz=z+.19*nz;
          if(!vacant(px,pz,.086)||margin(px,pz)>.8)continue;
          const low=id==='7659064'&&cx>45?'penny':'sedge';
          place(low,px,w.y-.021,pz,.8+.27*rand(),low==='penny'?.89:.31,.85+.21*rand(),.69+rand()*.36);
        }
      }
    }
    if(id==='7659064'){
      // Broad leaves just below the sedges. The opening in front stays clear.
      for(let j=0;j<42;j++){
        const x=84.83+j*.278,z=(x<86.73?-356.68+(x-86.73)*.812:
          x<92?-354.356+(x-92)*.441:-354.356-(x-92)*.309)+.43+scatter()*.51;
        if(!vacant(x,z,.21))continue;
        const a=TAU*scatter(),s=.73+.59*scatter();
        const kind=j%5===0?'pickerel':j%3?'sedge':'thalia';
        const h=kind==='sedge'?1.71:kind==='thalia'?.59:.94;
        (sites[kind]??=[]).push([x,w.y-.047,z,s*1.24,s*h,s*1.15,Math.cos(a),Math.sin(a),.91+.34*scatter()]);
      }
    }
  }
  return sites;
}
