import {tendrils} from './floraVine.js';
// South door of Lecture Hall 2 and the western roadside planting at
// Mingde Road. Measurements refer to the same local axes as second/frame.
// Sources: campus panoramas 117, 126, 912 through 916, and 2021 #257.
import {D,T,H} from './base.js';
const A=-.079,C=Math.cos(A),S=Math.sin(A);
const edge=v=>48.339-7.165/42*v+.109;
const world=(u,v)=>[-342.35+C*u+S*v,249.36-S*u+C*v];
export const secondTree=world(44.916,27.994);
export const mingde=[
 // Regraded south stair and the three survey points around the return
 // wall. They move onto the planted terrace only with the new mesh.
 [281.04,-405.07,916,1,7.038,.863,292.07,-411.92],
 [285.18,-398.04,916,0,7.542,1.016,286.78,-395.37],
 [279.13,-411.28,916,0,7.491,.953,297.13,-414.16],
 [260.46,-446.43,915,10,5.773,.799],
 [259.68,-454.54,914,10,4.872,.805],
 [258.89,-462.66,-257,10,4.674,.841],
 [258.11,-470.77,-257,10,3.026,.737,258.11,-470.235],
 [258.46,-480.11,914,10,4.761,.795],
 [259.30,-488.22,913,10,5.644,.848],
 [260.14,-496.33,913,10,4.646,.795],
 [260.97,-504.43,913,10,5.207,.777],
 [261.81,-512.54,912,10,5.743,.886],
 [262.65,-520.65,912,10,5.998,.935],
 [263.67,-528.89,912,10,5.148,.872],
 [264.71,-536.97,912,10,6.272,.936],
 [265.30,-417.15,916,10,6.656,.965],
 [263.82,-425.16,915,10,5.987,.925],
 [262.33,-433.18,915,10,5.327,.892]
];

// State 0: unchanged, 1: a raised strip of turf, -1: stop at the cycle rack.
export function southPatch(x,z){
 const dx=x+342.35,dz=z-249.36,u=C*dx-S*dz,v=S*dx+C*dz;
 if(u>45.768&&u<52.71&&v>27.244&&v<29.973)return -1;
 if(v<21.237||v>29.746||u<edge(v)+.057)return 0;
 return (u<(v<27.189?47.137:45.696))?1:0
}

export function southGarden(group,b,push){
 const material=D.land?.terrain.material.find(m=>m.name==='地表 / grass');
 if(!material)return;
 // Match the outer face of the angled wall, the end of the tactile tiles
 // and the sloping bike roof. Only the real exposed triangle is replanted.
 const verts=[],uv=[],tones=[],idx=[];
 function panel(v0,v1,far,round=false){
   const n=7,m=18;
   for(let i=0;i<=m;i++){
     const v=v0+(v1-v0)*i/m,base=edge(v),end=round?far+.2*((v1-v)/(v1-v0)):far;
     for(let j=0;j<=n;j++){
       const u=base+j/n*(end-base),[x,z]=world(u,v),i0=verts.length/3;
       const y=H(x,z)+.046+.005*Math.sin(1.23*u+6.1*v);
       const tone=.941+.13*Math.sin(u*.79+v*2.31)-.091*Math.cos(v*5.34-.33*u);
       verts.push(x,y,z);tones.push(tone,tone,tone);uv.push(x,-z);
       if(i&&j)idx.push(i0-n-2,i0-1,i0,i0-n-2,i0,i0-n-1)
     }
   }
 }
 panel(21.17,27.246,47.27,true);panel(27.246,29.844,45.781);
 const graph=new T.BufferGeometry();
 for(let [key,values,stride] of [['position',verts,3],['uv',uv,2],['color',tones,3]])
   graph.setAttribute(key,new T.Float32BufferAttribute(values,stride));
 graph.setIndex(idx);graph.computeVertexNormals();
 const lawn=new T.Mesh(graph,material);
 lawn.receiveShadow=true;lawn.name='第二教学楼 · 东南门绿地';
 group.add(lawn);
 function kerb(u,v,U,V){
   const [x,z]=world(u,v),[X,Z]=world(U,V);
   const L=Math.hypot(X-x,Z-z),N=Math.ceil(L/.874);
   const angle=Math.atan2(z-Z,X-x);
   const tint=[0xb2aea3,0xa7a79f,0xa8a398,0xb7b5ac,0xbab8b1];
   for(let j=0;j<N;j++){
      const t=(j+.5)/N,a=x+(X-x)*t,d=z+(Z-z)*t;
      b.box('white',a,H(a,d)+.034,d,L/N-.005,.105,.106,angle,tint[j%tint.length])
   }
 }
 kerb(edge(29.797),29.797,45.795,29.797);
 kerb(45.774,29.744,45.774,27.242);
 kerb(45.719,27.243,47.29,27.243);
 for(const [u,v,h,w]of [[43.829,29.055,1.393,.938],[45.02,29.126,1.512,.913],
    [44.257,27.126,1.322,.978],[45.786,26.455,1.235,1.149]]){
    const [x,z]=world(u,v);
    push(x,z,5,h,w,H(x,z)-.007,false)
 }
}


// The public view from the bottom of the CORE LABS steps (126) shows
// mature, tall evergreen foliage above the return rail. The second row
// trails forward towards the stair. Use the roots already modelled on the
// terrace by second/labShell.js, without shifting the edge of the stair.
export function eastReturns(x,z,y,h,w){
 if(x< -290||x> -279||z<192||z>205||y<25.205||y>25.512)return;
 const dx=x+342.35,dz=z-249.36,u=C*dx-S*dz,v=S*dx+C*dz;
 if(u<52.018||u>57.25||v< -60.13||v> -51.375)return;
 const rail=(v+59.97)*.862-(u-56.82)*.506;
 const phase=.58+.372*Math.sin(1.317*rail+.844)+.171*Math.cos(3.79*rail);
 if(y>25.394){
   const size=Math.min(3.71,h*1.342+.441*phase+.081*(rail<1.94));
   return [size,.668+.113*phase,y]
 }
 return [h*1.574+.17*phase,1.148,y-.119]
}

// SUSTech CORE LABS. The spreading clumps follow the planters on the
// upper landing, with pendant young stems rooted over the rail.
export function upperVines(parent,push){
 const rand=(i)=>.5+.5*Math.sin(91.88*i+4.11*Math.sin(56.17*i));
 const A=world(56.82,-59.97),B=world(52.22,-52.14);
 const dx=B[0]-A[0],dz=B[1]-A[1],L=Math.hypot(dx,dz);
 const group=new T.Group();parent.add(group);
 group.name='检测中心东梯 · 扶栏垂枝';
 const position=(s,y,h)=>[A[0]+(s*dx+h*dz)/L,y,A[1]+(s*dz-h*dx)/L];
 const plant=tendrils({trim:{group}},position,125.873,L);
 for(let i=0;i<=77;i++){
    const u=(i+.7)*L/79,roots=25.901+.384*rand(i+17);
    const length=.519+.364*rand(i)+.217*Math.cos(3.22*u)+.631*rand(i*1.97)**4;
    plant.spray(u,roots,u+.071*Math.cos(4.59*i),.721+.087*rand(-i),length,.264,.146,.827+.216*rand(117+i))
 }
 plant.finish();
 for(const u of [.0,1.582,4.412,6.352,8.688]){
   const [x,y,z]=position(u,25.497,0);
   push(x,z,u<2.?1:0,(u<2.?4.385:3.25)+.419*rand(u+21),u<2.?.918:.924,y,false)
 }
}
