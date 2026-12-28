// Paving and fixtures visible from the road, 2022 panoramas 451 to 456.
// Public reference measures are approximate. The arrow artwork is re-drawn
// for the simulation, with a small plan of the actual two building groups.
import {PI,TAU,rand} from '../science/kit.js';
import {Y0,Y1,D} from './officeData.js';
import {mid,textureSheet,plane} from './fabric.js';
import {tufts,grass,tree} from './landscape.js';
import {west,east,center,admin} from './frame.js';
export function stonework(k,spawn,noise,standard){
 const rnd=rand(4358);
 const albedo=spawn(1024,(p,n)=>{
   p.fillStyle='#787875';p.fillRect(0,0,n,n);
   for(let j=0;j<16;j++){
      const y=j*64,offset=j%2===1?-64:0;
      for(let i=-1;i<9;i++){
         const x=offset+i*128;
         let gray=Math.floor((j%4===0?175:j%4===1?190:199)+(rnd()-.53)*23);
         p.fillStyle='rgb('+(gray+1)+','+gray+','+(gray-6)+')';p.fillRect(x+.642,y+.672,127.21,63.14);
         p.fillStyle='rgba(255,255,246,.51)';p.fillRect(x+.637,y+.654,127.25,.886);
         p.fillStyle='rgba(77,75,69,.313)';p.fillRect(x+127.042,y+1.06,.839,62.63)
      }
   }
   noise(p,n,37);
   for(let i=0;i<23000;i++){
      const s=rnd();p.fillStyle=s<.55?'rgba(64,57,51,.38)':'rgba(249,246,235,.59)';
      p.fillRect(n*rnd(),n*rnd(),.753+rnd()*1.57,.558+rnd()*1.31)
   }
 });
 const relief=spawn(512,(p,n)=>{
   p.fillStyle='#686868';p.fillRect(0,0,n,n);
   for(let j=0;j<16;j++)for(let i=-1;i<9;i++){
      const x=i*64-(j%2)*32,y=j*32,w=189+Math.floor(rnd()*8);
      p.fillStyle='rgb('+w+','+w+','+w+')';p.fillRect(x+.694,y+.667,63.278,31.244)
   }
   noise(p,n,14)
 },false);
 const t=standard('forecourt','立信路交错浅灰石板',{map:albedo,bumpMap:relief,bumpScale:.0092,roughness:.716,metalness:.026},[5.248,5.248],false);
 const wet={get value(){return k.climate?.wet||0}};
 t.onBeforeCompile=s=>{
    s.uniforms.asDamp=wet;
    s.fragmentShader='uniform float asDamp;\n'+s.fragmentShader
      .replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      float film=asDamp*(.878+.122*sin(vMapUv.x*4.16+.89*cos(vMapUv.y*8.23)));
      roughnessFactor=mix(roughnessFactor,.154,min(1.,film*1.312));
      diffuseColor.rgb*=1.-.386*film;`)
 };
 t.customProgramCacheKey=()=> 'rain-slab-AS';
}
function plateMap(k,art,f,w,y,d){
 const tx=k.materials.sticker('office-2022-site',327,341,(p,W,H)=>{
   p.fillStyle='#e1e8d5';p.fillRect(0,0,W,H);
   const rng=rand(572);
   for(let i=0;i<311;i++){
     const x=W*rng(),z=H*rng();
     p.fillStyle=['#bdd1a3','#b9c7a1','#aabf8c','#c4d6b0'][i%4];
     p.beginPath();p.arc(x,z,2+rng()*12,0,TAU);p.fill()
   }
   p.save();p.translate(139,261);p.scale(1.974,1.974);
   const line=(pts,tint,size)=>{
     p.beginPath();for(const [x,z] of pts)p.lineTo(x,z);
     p.lineJoin='round';p.strokeStyle=tint;p.lineWidth=size;p.stroke()
   };
   const road=[[-81,-14],[-46,-28],[-21,-43],[23,-66],[37,-57],[52,-24],[77,-13],[99,15]];
   line(road,'#97a984',10.21);line(road,'#f0f1d6',8.47);
   for(let wing of [west,center,east,admin]){
      const gx=wing.w,gz=wing.d;
      const b=wing.p;
      for(let [x,z,u,v] of wing!==admin?[[0,0,gx,gz],[0,-21.3,gx,-13.4]]:[[0,0,35,18],[43,0,gx,18],[0,29,18,47],[26,29,gx,47]]){
         line([b(x,z),b(u,z),b(u,v),b(x,v),b(x,z)],'#697354',.75);
         p.fillStyle=wing===admin?'#c9894d':'#849783';p.fill()
      }
   }
   const [x,y]=admin.p(38,62);p.beginPath();p.arc(x,y,3.827,0,TAU);p.fillStyle='#bc4337';p.fill();p.restore();
   art.letters(p,'办公楼',125,105,18,63,undefined,'#39413f');
   art.letters(p,'人文社会科学学院',185,262,15,125,undefined,'#283a28');
   art.letters(p,'立 信 路',115,181,16,63,undefined,'#37423a');
 });
 f.side('sign',.048,w-.048,y,y+w*1.027,d,0xffffff,tx)
}
function waymark(k,art,x,z,angle,y){
 const w=.685,co=Math.cos(angle),si=Math.sin(angle),u=co*w/2,v=si*w/2;
 const f=k.axis(x-u,z-v,x+u,z+v);
 f.box('steel',w/2,y+1.107,0,w+.036,2.217,.158,0x565c61,true);
 f.box('trim',w/2,y+1.116,.081,w,2.213,.032,0xc5c7c4);
 f.box('trim',w/2,y+.285,.098,w,.519,.023,0xd5762c);
 const tx=k.materials.sticker('office-2022-sign',288,455,(p,W,H)=>{
   p.fillStyle='#f3f5f2';p.fillRect(0,0,W,H);
   art.letters(p,'SUSTech',W*.503,37,44,239,undefined,'#435055');
   p.fillStyle='#293940';p.fillRect(14,69,260,H-81);
   for(const [i,t,u]of [[0,'办公楼','ADMINISTRATION'],[1,'会议室','MEETING ROOMS'],[2,'人文社会科学学院','HUMANITIES AND SOCIAL SCIENCES'],[3,'立信路','LIXIN ROAD']]){
      const Y=105+85*i;
      art.letters(p,i<2?'↑':'↓',37,Y+7,29,32,undefined,'#eeeeea');
      art.letters(p,t,153,Y,24,192,undefined,'#fbfcf5');
      art.letters(p,u,153,Y+27,13,193,undefined,'#d4dddb',440)
   }
 });
 f.side('sign',0,w,y+1.177,y+2.219,.101,0xffffff,tx);
 plateMap(k,art,f,w,y+.483,.105);
 const P=f.at(.345,y+1.4,.168);
 (k.root||k).interact(P,'查看立信路导览',()=> '沿台阶进入办公楼，绕镜池右侧过桥可到 101 会议室。对面是人文社会科学学院。',2.864)
}
function hydrant(k,x,z){
 const y=k.Y(x,z)+.04;
 const post=(b,h,r,c)=>k.beam('steel',[x,y+b,z],[x,y+h,z],r,c,1,16);
 post(0,.063,.142,0x88271e);post(.023,.764,.085,0xb13527);post(.555,.605,.127,0xa72e25);
 post(.751,.823,.149,0xab3024);post(.819,.903,.054,0x8e2820);
 k.shape('steel','sphere',[x,y+.796,z],[.269,.126,.267],0xba382a);
 for(let s of [1,-1]){
   k.beam('steel',[x+.059*s,y+.463,z],[x+.184*s,y+.463,z],.062,0xad3123,1,13);
   k.beam('steel',[x+.143*s,y+.463,z],[x+.178*s,y+.463,z],.083,0x7c261e,1,13);
 }
 k.collision(x,y+.435,z,.216,.87,.187)
}
function curb(k,points,h,t=.14){
 for(let i=0;i<points.length;i++){
    const a=points[i],b=points[(i+1)%points.length],f=k.axis(...a,...b);
    f.box('stone',f.L/2,h+t*.5,0,f.L+.037,t,.13,0xb5afa3);
    f.box('trim',f.L/2,h+t+.009,0,f.L+.045,.022,.131,0xbcb7ae);
 }
}
function guardrail(k,art,x,z,direction,y){
 const g=k.axis(x,z,x+direction,z);
 g.box('stone',.012,y+.033,0,.552,.104,.863,0xaf9480,true);
 g.box('trim',.012,y+.622,0,.356,1.148,.314,0xbd9b6c,true);
 g.box('trim',.011,y+1.215,0,.394,.064,.348,0x5a524c);
 g.box('steel',.203,y+.644,.019,.116,1.077,.419,0x393b3d);
 g.box('beacon',.263,y+.823,.044,.018,.126,.123,0x7db592);
 // The arm's local hinge points across the lane. The parent rotates
 // that axis horizontally, so the shared door motor raises it vertically.
 const arm=k.root,len=3.758,anchor=new k.T.Group(),pivot=new k.T.Group();
 const mount=x+direction*.226,level=y+.967,lane=z+.099;
 anchor.position.fromArray(k.t.v(mount,level,lane));
 anchor.rotation.set(-PI*.5,k.t.a,0,'YXZ');
 anchor.add(pivot);arm.group.add(anchor);pivot.name=direction>0?'左侧栏杆':'右侧栏杆';
 arm.under(pivot,()=>{
    arm.box('steel',direction*len*.5,0,0,len,.083,.099,0xe2e5df);
    for(let i=0;i<4;i++)arm.box('trim',direction*(.411+i*.966),0,0,.287,.092,.105,0xb95446);
    arm.box('steel',direction*.043,0,0,.151,.131,.165,0x727774)
 });
 const gate={pivot,arm:true,angle:-direction*1.491,size:[len,.107,.106],
    offset:[direction*len/2,0,0],label:'车库前栏杆',anchor};
 const P=k.world(mount,level,lane),Q=k.world(mount+direction,level,lane);
 const dx=Q[0]-P[0],dz=Q[2]-P[2];
 gate.guard=(p,height,radius)=>{
    const x=(p.x-P[0])*dx+(p.z-P[2])*dz;
    const z=Math.abs((p.z-P[2])*dx-(p.x-P[0])*dz)-.054;
    const R=radius+.018;
    if(z>R||x< -R-.051||x>len+R+.052)return false;
    const y=p.y-P[1],lo=y-height*.5+radius,hi=y+height*.5-radius;
    const angle=Math.abs(pivot.rotation.y),c=Math.cos(angle),s=Math.sin(angle);
    const clamp=t=>Math.max(0,Math.min(len,t));
    const delta=t=>Math.hypot(x-t*c,Math.max(0,lo-t*s,t*s-hi));
    let planar=Math.min(delta(clamp(x/c)),delta(clamp(x*c+lo*s)),delta(clamp(x*c+hi*s)));
    const stop=Math.hypot(Math.max(0,planar-.053),Math.max(0,z))<R;
    if(stop&&!gate.open&&gate.mate)gate.mate.open=true;
    return stop
 };
 arm.out.doors.push(gate);return gate
}
function ledge(k,x,z,h,s){
 const f=k.axis(x-.6,z,x+.6,z);
 f.box('trim',.6,h+.002,0,1.246,.021,.413,0x686962);
 f.box('steel',.6,h+.016,0,1.135,.017,.359,0x2a302e);
 for(let i=0;i<19;i++)f.box('steel',.051+i*.061,h+.032,0,.023,.024,.375,0x696f6b);
 for(let j=-1;j<=1;j++)f.box('steel',.6,h+.033,j*.139,1.133,.013,.019,0x737572)
}
export function garden(k,art,h){
 const edge=[[54.101,49.049],[56.742,49.051],[57.719,50.142],[59.769,53.772],[59.782,62.004],[59.381,61.914],[55.669,57.383],[54.212,54.916],[54.044,53.717]];
 textureSheet(k,'办公楼东侧沿阶花池',edge,h-.086,h+.119,0x778841,'shrub',1.984,true);
 curb(k,edge,h);
 for(let j=0;j<18;j++){
    const z=49.64+j*.638;
    const left=54.561+Math.max(0,z-54.47)*.737;
    const right=Math.min(59.575,56.835+.459*(z-49));
    for(let i=0;i<4;i++){
       const u=left+(right-left)*(i+.51)/4;
       if(right>left+.045){
         tufts(k,u,h+.134,z,.763,.326+.18*k.rnd(),.849,j%3===0?0x709036:0x608237,2);
         if(i===0||j%3===0)grass(k,u,h+.137,z,4,0x6e993e)
       }
    }
 }
 for(let [x,z] of [[56.72,51.29],[55.709,53.672],[58.707,59.233]]){
    for(let i=0;i<6;i++){
       const point=[x+(k.rnd()-.5)*.42,h+.487+k.rnd()*.121,z+(k.rnd()-.5)*.366];
       k.beam('bark',[x,h+.173,z],point,.007,0x60823f,.67,4);
       k.shape('bloom','shrub',point,[.075,.058,.068],0xe6714b)
    }
 }
 // The support slab and pasting at the staff stair are separate from the west flowerbed.
 plane(k,17.532,47.25,21.323,61.637,h-.267,h+.012,0xc5c2b6,'forecourt',true,5.248);
 const back=k.axis(17.879,D+.032,21.897,D+.032);
 back.box('soffit',2.009,2.182,.017,3.954,2.169,.055,0x282a2c);
 back.box('steel',2.009,2.101,.082,2.012,2.011,.082,0x333636);
 for(let u of [1.011,1.998,2.997])back.box('trim',u,2.107,.136,.029,2.034,.054,0x777978);
 for(let u of [1.881,2.117])back.box('steel',u,2.11,.21,.026,.434,.028,0x878b8e);
 back.box('steel',2.012,3.229,.662,4.016,.117,1.306,0x54585a);
 for(let i=0;i<3;i++)back.box('strip',.773+1.217*i,3.167,.772,.584,.025,.079,0xcdd6cf);
 // Guidance post and the low, sloped directory.
 waymark(k,art,17.147,60.211,.327,h+.14);
 waymark(k,art,57.431,56.329,.69,h+.153);
 const map=k.axis(57.69,57.64,58.718,58.063);
 map.box('trim',.541,h+.438,.04,1.071,.611,.415,0xb75829,true);
 map.box('steel',.541,h+.792,.036,1.171,.087,.576,0x6b6a5f);
 const mapTop=k.materials.sticker('forecourt-plan',300,180,(p,W,H)=>{
   p.fillStyle='#628365';p.fillRect(0,0,W,H);
   p.fillStyle='#d5debf';p.fillRect(5,4,W-10,H-9);
   p.strokeStyle='#638355';p.lineWidth=4;p.beginPath();
   for(let i=0;i<52;i++)p.lineTo(5.55*i+5,57+21*Math.cos(.19*i));p.stroke();
   p.fillStyle='#d39457';for(let i=0;i<5;i++)p.fillRect(17+27*i,18,22,15);
   p.fillStyle='#7da5ae';p.fillRect(166,103,89,14);
   art.letters(p,'立信路',W*.42,H*.79,23,W*.328,undefined,'#303836')
 });
 (k.root||k).face('sign',map.at(.012,h+.8359,.281),map.at(1.073,h+.8359,.281),map.at(1.073,h+.8359,-.218),map.at(.012,h+.8359,-.218),0xffffff,mapTop);
 const q=k.materials.sticker('forecourt-guide',280,90,(p,W,H)=>{
    p.fillStyle='#be692b';p.fillRect(0,0,W,H);
    art.letters(p,'校园导览',W/2,H/2,39,234,undefined,'#efdcb4')
 });
 map.side('sign',.047,1.03,h+.364,h+.675,.254,0xffffff,q);
 const westArm=guardrail(k,art,60.207,60.47,1,h+.062);
 const eastArm=guardrail(k,art,68.228,60.47,-1,h+.062);
 westArm.mate=eastArm;eastArm.mate=westArm;
 hydrant(k,13.151,61.976);hydrant(k,73.454,67.029);
 for(let [x,z] of [[24.442,59.295],[51.875,59.296],[45.571,66.822]])ledge(k,x,z,h+.017);
}

// Align the eastern apron with both sides of the retained asphalt carriageway.
// The west edge meets the four plaza steps. The east edge falls continuously.
export function driveway(k,h){
 const edgeY=(x,z,a)=>Math.max(k.Y(x,z)+.072,h+.011-a);
 const X=59.154;
 const sections=[
    [X,47.224,h+.013,68.607,47.224,h+.012],
    [X,60.617,h+.013,68.607,60.617,h+.012],
    [X,65.264,h+.012,68.607,65.264,edgeY(68.607,65.264,.293)],
    [X,68.609,h+.012,68.689,68.346,edgeY(68.689,68.346,.565)],
    [X,70.222,.699,68.817,70.263,edgeY(68.817,70.263,.815)],
    [X,73.849,k.Y(X,73.849)+.073,69.063,72.474,k.Y(69.063,72.474)+.164],
    [60.449,75.394,0,69.341,73.994,0],
    [62.471,76.841,0,69.457,74.943,0],
    [65.879,79.317,0,69.577,75.411,0]
 ];
 const part=(a,b,r)=>a+(b-a)*r;
 const flat=(x,z)=>k.Y(x,z)+.057;
 const pick=(q,r)=>{
    const x=part(q[0],q[3],r),z=part(q[1],q[4],r);
    const c=flat(x,z);
    return [x,z,q[2]===0?c:Math.max(c,part(q[2],q[5],r))]
 };
 const fill=(a,b,c,d,id='forecourt',color=0xe9e6e1,collision=true)=>{
    const Q=[a,b,c,d];
    textureSheet(k,'立信路东侧路口',Q.map(([x,z])=>[x,z]),(x,z)=>k.Y(x,z)-.071,
       (x,z)=>Q.find(p=>p[0]===x&&p[1]===z)[2],color,id,id==='forecourt'?5.248:2.186,collision)
 };
 const last=[];
 for(let i=1;i<sections.length;i++){
    const a=sections[i-1],b=sections[i];
    const N=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/1.63));
    for(let j=0;j<N;j++){
       const A=a.map((v,l)=>part(v,b[l],j/N));
       const B=a.map((v,l)=>part(v,b[l],(j+1)/N));
       for(let t=0;t<4;t++)fill(pick(A,t/4),pick(A,(t+1)/4),pick(B,(t+1)/4),pick(B,t/4));
       last.push(pick(A,1));
    }
 }
 last.push(pick(sections.at(-1),1));
 let prior=null;
 for(let i=0;i<last.length;i++){
    const a=last[Math.max(0,i-1)],b=last[Math.min(last.length-1,i+1)];
    const [x,z,y]=last[i],u=b[0]-a[0],v=b[1]-a[1],d=Math.hypot(u,v);
    const l=i<last.length-4?1.823:1.707;
    const C=[x,z,y+.093],D=[x+l*v/d,z-l*u/d,flat(x+l*v/d,z-l*u/d)+.092];
    if(prior){
       fill(...prior,D,C,'cobble',0xb5a791);
       const [a,b,h]=prior[0];
       k.beam('stone',[a,h,b],[x,y+.093,z],.068,0xc8c4b5,1,8)
    }
    prior=[C,D]
 }
 for(let j=0;j<46;j++){
    const u=(j+.5)/46,v=Math.sin(u*10.724),x=71.521+u*1.029+.35*v,z=47.413+u*19.931;
    const y=k.Y(x,z)-.031;
    tufts(k,x,y,z,.742,.325+.197*k.rnd(),.769,0x7c9747,2);
    if(j%2===0)grass(k,x+.27,y,z,5)
 }
 for(let [x,z]of [[72.79,52.924],[72.64,58.15],[72.319,62.102]])tree(k,x,z,5.566+k.rnd()*.917,2,.84,k.Y(x,z)-.044,true);
}
