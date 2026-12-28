// The roof planes follow the 2022 public aerial shot taken from Baoneng City.
// Camera fitting and two independent homographies live in tools/fit_roof.py
// and tools/roof_plane.py. Widths of the framing and plant are estimates.
import {rand} from './kit.js';
const ivory=0xe7e2d5,zinc=0x8c9498,blue=0x1f5794,ice=0x95a9b6;
const inner=0x32404d,inlet=0x1e2b37,drip=0x873c37,galv=0xc3c7c8;
function tiledRoof(k){
 for(const [key,src,label] of [['capMetal','trim','屋顶设备面板'],['capSteel','steel','机组格栅和支架']]){
   const part=k.mat[key]=k.mat[src].clone();part.name=label;part.userData.cast=true
 }
 const m=k.mat.roofTile=k.mat.roof.clone();
 m.name='灰白屋面砖与分格带';
 m.onBeforeCompile=s=>{
   s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
    vec2 cell=fract(vMapUv),delta=abs(cell-.5);
    vec2 pixel=max(vec2(.0009),fwidth(vMapUv));
    vec2 dense=clamp((vec2(.067)-(.5-delta))/pixel+.5,0.,1.);
    float seam=max(dense.x,dense.y)*smoothstep(.0,.13,cell.x+cell.y+.032);
    vec2 slab=floor(vMapUv);
    float marker=fract(2.39*fract(slab.x*.718+slab.y*.9173)+slab.y*.153);
    vec2 joint=abs(fract(vMapUv*3.)-.5);
    vec2 cut=clamp((joint-.4975)/(pixel*3.)+.5,0.,1.);
    float caulk=max(cut.x,cut.y)*(1.-smoothstep(.031,.087,length(pixel)));
    vec3 grit=texture2D(map,.75*vMapUv).rgb;
    vec3 stone=vec3(.719,.789,.871)*(.939+.103*marker);
    stone*=clamp(1.+(grit-.269)*1.47,.694,1.33);
    diffuseColor.rgb*=mix(stone,vec3(.156,.213,.29),seam*.87)*(1.-.25*caulk);
   `)
 };
 m.customProgramCacheKey=()=> 'science-roof-joints';
}
function rotorBlades(k,centres){
 const {T,zone,box}=k,positions=[],colors=[],indices=[];
 const n=9,angle=2*Math.PI/n;
 for(let i=0;i<n;i++){
   let a=i*angle,j=positions.length/3;
   for(let q=0;q<=5;q++){
     let r=.167+.233*q,p=a+.018*q*q;
     for(let side of [-1,1]){
       let b=p+side*(.211-.015*q);
       positions.push(Math.cos(b)*r,.055*side*(1.06-q*.086),Math.sin(b)*r);
       colors.push(.325+.12*side,.362+.119*side,.409+.14*side)
     }
     if(q){let w=j+2*q;indices.push(w-2,w,w+1,w-2,w+1,w-1)}
   }
 }
 const shape=new T.BufferGeometry();
 shape.setAttribute('position',new T.Float32BufferAttribute(positions,3));
 shape.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 shape.setIndex(indices);shape.computeVertexNormals();shape.computeBoundingSphere();
 const mat=k.mat.rotor=k.mat.trim.clone();mat.name='机组叶片';mat.side=T.DoubleSide;mat.metalness=.36;
 const mesh=new T.InstancedMesh(shape,mat,centres.length);mesh.name='理学院 · 屋顶旋翼';mesh.receiveShadow=true;
 const flange=k.zone('理学院 · 设备近景',100,119,213,g=>g.add(mesh));
 const M=new T.Matrix4();
 function spin(t){
   for(let i=0;i<centres.length;i++){
     const p=centres[i],a=t*(1.595+.344*Math.cos(i*1.901))+i;
     M.makeRotationY(a);M.setPosition(p[0],p[1],p[2]);mesh.setMatrixAt(i,M)
   }
   mesh.instanceMatrix.needsUpdate=true
 }
 spin(0);mesh.computeBoundingSphere();const step=k.materials.update;
 k.materials.update=(n,t)=>{step(n,t);if(flange.visible)spin(t)};
 k.out.fans=mesh;
 zone('理学院 · 机组护网',100,119,128,()=>{
   for(let [x,y,z] of centres){
     for(let j=-6;j<=6;j++){
       const offset=j*.238,span=2*Math.sqrt(1.58**2-offset**2);
       box('capSteel',x,y+.19,z+offset,span,.029,.028,0x404c57);
       if(j%2===0)box('capSteel',x+offset,y+.192,z,.027,.028,span,0x39444c)
     }
     for(let j=0;j<7;j++){
       const angle=j*2*Math.PI/7;
       k.shape('capMetal','cyl1_12',[x+Math.cos(angle)*1.71,y-.16,z+Math.sin(angle)*1.71],[.053,.042,.053],0x788a97)
     }
   }
 })
}
export function roofTerraces(k,Roof,Tower,wings){
 const {box,block,shape,beam,axis,floor,zone,mat}=k;
 const rnd=rand(71488),centres=[];
 const Y=Roof+.132,high=Tower+.136;
 tiledRoof(k);
 function drum(x,y,z,r,h,c,sideCount=12,id='capMetal'){
   shape(id,'cyl1_'+sideCount,[x,y,z],[r,h,r],c)
 }
 function fence(a,b,w=.061,h=1.089,tone=zinc){
   const [x,y,z]=a,[u,v]=b,f=axis(x,z,u,v);
   let n=Math.ceil(f.L/1.71);
   for(let i=0;i<=n;i++)f.box('capMetal',f.L*i/n,y+h*.5,0,w,h,w,tone);
   for(let dy of [.157,.589,h])f.box('capMetal',f.L*.5,y+dy,0,f.L+.02,w,w,tone)
 }
 function pipe(points,r,c=drip){
   let last;
   for(let p of points){
     if(last)beam('capMetal',last,p,r,c,1,10);
     if(last&&p!==points.at(-1))shape('capMetal','sphere',p,[2.31*r,2.31*r,2.31*r],c);
     last=p
   }
 }
 function topHut(x,z,w,d,h,y=Y){
   block('matt',x,z,x+w,z+d,y,y+h,0x657283,true);
   block('roof',x+.24,z+.24,x+w-.24,z+d-.24,y+h,y+h+.08,0xc5c4c2);
   for(let i of [0,w])box('capMetal',x+i,y+h+.089,z+d*.5,.14,.185,d+.13,inner);
   for(let i of [0,d])box('capMetal',x+.5*w,y+h+.089,z+i,w+.15,.185,.14,inner);
   for(let f of [axis(x,z+d,x+w,z+d),axis(x+w,z,x,z)]){
     const H=Math.min(1.24,h*.61),L=f.L*.715;
     f.box('capSteel',f.L*.5,y+h*.617,.04,L,H,.089,inlet);
     for(let i=0;i<9;i++)f.box('capMetal',f.L*.5,y+h*.617-H*.47+H*i/8,.12,L,.065,.079,0x7d8994);
     for(let u of [-.341,0,.341])f.box('capMetal',f.L*.5+u*L,y+h*.617,.134,.046,H,.061,0xb7bac0)
   }
   const outer=axis(x+w,z+d,x+w,z),cx=d*.413;
   outer.box('capMetal',cx,y+1.063,.097,1.721,2.131,.228,0x9aa1a1);
   outer.box('capSteel',cx,y+1.063,.213,.025,2.09,.01,inner);
   outer.box('capSteel',cx-.115,y+1.02,.238,.054,.218,.048,0xd6dadc);
   outer.box('capMetal',cx,y+2.39,.486,2.24,.135,1.045,0xb4b8bb)
 }
 function trellis(x,z,w,d,h,stride=.845,cross=false){
   const f=cross?axis(x+w,z+d,x+w,z):axis(x,z,x+w,z),L=f.L,D=cross?w:d;
   const rows=Math.max(1,Math.round(D/6.42)),n=Math.round(L/stride);
   const y=Y+h,dx=L/n;
   for(let i=0;i<=rows;i++){
     const v=D*i/rows;
     f.box('capMetal',L*.5,y,v,L+.24,.174,.188,ivory);
     for(let u of [0,L]){
       f.box('capMetal',u,Y+.5*h,v,.189,h,.187,galv);
       f.box('capSteel',u,Y+.132,v,.395,.264,.417,zinc)
     }
   }
   for(let j=0;j<=n;j++){
     const lg=j===0||j===n;
     f.box('capMetal',j*dx,y+.145,D*.5,lg?.26:.158,lg?.23:.128,D+.238,lg?ivory:0xcbd1d4)
   }
 }
 function vent(x,z,h,w=1.08,y=Y){
   box('capSteel',x,y+.216,z,w+.295,.432,w+.293,zinc);
   box('capMetal',x,y+h/2,z,w,h,w,0xadb5b9);
   box('capSteel',x,y+h+.037,z,w*.821,.09,w*.82,inner);
   for(let i of [-.293,0,.293])box('capMetal',x+i*w,y+h+.177,z,w*.062,.251,w*.93,0xd7dade)
 }
 function bundle(stations,cross,run,w=.38){
   let pos=stations[0];
   for(let q of stations.slice(1)){
     let p=pos,crossRun=cross?[p,run]:[run,p],end=cross?[q,run]:[run,q];
     let f=axis(...crossRun,...end),y=Y+.577;
     f.box('capSteel',f.L*.5,y,0,f.L,.29,w,0x5b6672);
     f.box('capMetal',f.L*.5,y+.181,0,f.L,.097,w+.07,ice);
     for(let j=0;j<f.L;j+=3.41){
       f.box('capMetal',j,y,0,.105,.39,w+.095,zinc);
       f.box('matt',j,Y+.214,0,.33,.423,w+.135,0x939799)
     }
     pos=q
   }
 }
 function condenser(v){
   const x0=89.974,x1=112.58,span=7.924,Y=high-.27;
   block('matt',x0,v,x1,v+span,Y,Y+.515,0x49535e,true);
   block('capSteel',x0+.18,v+.183,x1-.19,v+span-.17,Y+.515,Y+1.537,0x314866);
   for(let x of [x0+.22,x1-.236])box('capMetal',x,Y+1.161,v+span*.5,.236,1.531,span,0x265d83);
   const zn=v+span*.5;
   for(let x of [x0+.1,x1-.14]){
     for(let j=0;j<8;j++){
       box('capSteel',x,Y+.718+.176*j,zn,.41,.091,span-.95,0x294256)
     }
   }
   for(let j=0;j<4;j++){
      const x=x0+2.353+j*4.957;
      box('capMetal',x,Y+1.472,zn,4.622,.947,span-.414,0x506881);
      box('capSteel',x,Y+1.945,zn,4.453,.055,5.33,0x212c35);
      drum(x,Y+2.095,zn,1.786,.283,0x76818c,24);
      drum(x,Y+2.253,zn,1.606,.073,inlet,24);
      drum(x,Y+2.378,zn,.188,.247,0x989d9e,12);
      drum(x,Y+2.514,zn,.112,.087,0x424d5e,12);
      centres.push([x,Y+2.396,zn]);
      for(let u of [-2.24,2.24]){
        box('capMetal',x+u,Y+1.584,zn,.2,2.11,span-.32,blue);
        for(let z of [zn-2.75,zn+2.75])box('capMetal',x+u,Y+2.486,z,.232,.242,1.629,0xc77c36)
      }
      for(let z of [zn-3.24,zn+3.24]){
        box('capMetal',x,Y+2.064,z,3.56,.193,.612,0x26569a);
        box('capMetal',x,Y+2.187,z,1.468,.118,.544,0xb57827);
      }
      for(let s=0;s<4;s++){
        let a=s*Math.PI/4;
        box('capSteel',x,Y+2.529,zn,3.35,.046,.046,0x5c6264,a)
      }
   }
   for(let z of [v+.373,v+span-.34]){
      pipe([[90.38,Y+2.52,z],[111.84,Y+2.52,z]],.184,blue);
      box('capMetal',100.99,Y+1.737,z,22.13,.418,.451,0x224473)
   }
   box('capMetal',111.02,Y+1.973,zn,1.97,.129,span-.415,zinc);
   for(let v of [-1,0,1])box('capMetal',111.02,Y+2.048,zn+v*2.193,.71,.12,.49,0xb45b33)
 }
 zone('理学院 · 屋面和风机组',63,92,1453,()=>{
   for(let [x,z,u,v] of wings)
      floor('roofTile',x+.344,z+.355,u-.337,v-.355,Y,0xb6bfcb,3.169,3.169,0,0);
   for(let v of [91.572,118.592])floor('roofTile',89.32,v,113.28,v+(v<100?20.17:24.03),high,0x788797,2.171,2.171,0,0);
   for(let [x,z,w,d,h] of [
     [30.62,16.4,9.1,8.9,3.08],[93.3,14.2,10.1,9.7,3.14],
     [96.1,67.89,8.16,4.78,3.01],[40,81.1,5.2,4.1,1.69],[36.4,145,6,4.64,1.832],
     [28.71,183.6,8.2,6.15,2.41],[64.1,181.91,6.66,7.43,2.621]
   ])topHut(x,z,w,d,h);
   for(const [x,z] of [[17.42,10.22],[20.34,178.05]]){
     block('capSteel',x,z,x+10.24,z+8.73,Y,Y+.85,0x48586a,true);
     block('capMetal',x+.17,z+.19,x+10.06,z+8.49,Y+.85,Y+1.11,0x396b87);
     for(let j=0;j<=7;j++)box('capMetal',x+j*1.45,Y+1.136,z+4.26,.056,.081,8.51,0x9bafb8);
     for(let j=0;j<=4;j++)box('capMetal',x+5.11,Y+1.136,z+j*2.1,10.23,.074,.061,0x98a7b5)
   }
   for(let [v,d] of [[31.43,53.15],[102.99,67.4]]){
     for(let [x,w] of [[29.42,11.2],[42.46,11.21]]){
       block('capSteel',x+.24,v,x+w-.21,v+d,Y+.012,Y+.155,0x586573);
       trellis(x,v,w,d,1.729,.866);
       for(let i=0;i<d;i+=6.669)vent(x+.537*w,v+i+1.5,2.771,.584)
     }
     bundle([v+.13,v+d],false,41.588,.984)
   }
   trellis(51.99,2.4,22.26,10.15,1.59,.971,true);
   trellis(43.66,17.84,10.21,10.96,1.763,.964);
   trellis(90.42,31.82,3.49,33.9,1.522,.781,true);
   trellis(35.48,171.12,22.07,11.02,1.543,.938);
   for(let v of [92.16,134.41])condenser(v);
   topHut(96.1,102.28,10.43,29.99,2.531,high);
   for(let x of [89.05,113.56])box('matt',x,high+.307,116.992,.25,.621,51.62,ivory);
   for(let z of [91.53,142.97])box('matt',101.34,high+.307,z,24.68,.626,.246,ivory);
   for(let i=0;i<15;i++){
     let z=100.92+2.211*i;
     box('capMetal',92.18,high+.67,z,4.5,1.36,1.9,0x355264);
     for(let x of [91.31,93.16]){
       box('capSteel',x,high+1.383,z,1.385,.073,1.686,0x213844);
       box('capMetal',x,high+1.427,z,.086,.119,1.719,0x93999c)
     }
   }
   for(let v of [107.052,127.21]){
     vent(99.1,v,1.359,1.06,high+2.61);
     vent(101.18,v,1.133,1.02,high+2.61)
   }
   fence([95.3,high+2.055,100.13],[95.3,134.41],.075,1.17,galv);
 });
 zone('理学院 · 细格栅和设备支架',62,88,426,()=>{
   for(let i=0;i<8;i++){
     const v=36.51+4.238*i;
     vent(95.947,v,2.92,.848);
     box('capMetal',96.91,Y+1.024,v,2.066,.71,.745,0xb7c0c7)
   }
   bundle([19.05,30.51,39.45,68.33],false,98.273,1.025);
   bundle([14.1,51.27,76.11,92.79],true,12.09,.62);
   for(let i of [10,27.6,45.1,72.21,83.12])vent(i,12.101,2.06,1.344);
   for(let m=0;m<3;m++){
     let x=108.973+m*.782;
     for(let z of [97.14,132.68])pipe([[x,high+.73,z],[x,high+2.714,z],[x-2.392,high+2.714,z]],.207,blue);
   }
   for(let x of [96.83,101.38,105.93])pipe([[x,high+2.647,112.575],[x,high+3.61,112.575],[x,high+3.61,117.85],[x-2.08,high+3.61,120.32],[x-2.08,high+2.7,120.32]],.323,galv);
   pipe([[9,Y+.352,18],[9,Y+.352,10.12],[87.12,Y+.352,10.12],[110.37,Y+.352,10.12],[110.37,Y+.352,82.8],[99.64,Y+.352,82.8],[99.64,Y+.352,73.3]],.106);
   for(let i=0;i<32;i++){
     const p=12.19+i*2.911;
     box('matt',p,Y+.112,10.12,.217,.239,.701,0x848990);
     if(p<83)box('matt',110.37,Y+.112,p,.69,.239,.217,0x85888a)
   }
   for(const [x,z] of [[12.11,17.81],[12.3,5.59],[30.07,6.08],[81.471,14.33],[84.461,14.33],[104.84,16.94]]){
     box('capSteel',x,Y+.181,z,1.214,.362,2.065,0x586678);
     box('capMetal',x,Y+.922,z,1.079,1.423,1.908,0xdee0df);
     for(let side of [-1,1])drum(x,Y+1.655,z+side*.456,.374,.11,0x526168)
   }
 });
 rotorBlades(k,centres)
}
