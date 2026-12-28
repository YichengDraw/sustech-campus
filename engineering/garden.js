import {rimWalk} from './rimWalk.js';
import {insideDrumGarden} from './drum.js';
import initial from './groundplan.json';
import northPlan from './courtPlan.json';
import {courtS} from './westCourt.js';
const plan={...initial,...northPlan,courtS};
import {PI,TAU,rand} from '../science/kit.js';
import {G,level} from './frame.js';
import {mid,mix,section,steel,ivory} from './common.js';

const ash=0x292f2e;
function environment(k,args){
 const {T,mat,world,out,elevation}=k;
 out.extraTrees=[];out.lights??=[];
 function Y(x,z){if(!args.H)return 0;let [a,,b]=world(x,0,z);return args.H(a,b)-elevation}
 function planting(x,z,n,h,w=1,y=Y(x,z)-.02,solid=true){
   let [u,v,t]=world(x,y,z);
   out.extraTrees.push([u,t,n,h,w,v,solid])
 }
 function item(x,y,z,power=9.13,radius=6.73,tint=0xffe1c6,live=false){
   const [a,b,c]=world(x,y,z);out.lights.push({x:a,y:b,z:c,intensity:power,radius,c:tint,live})
 }
 Object.assign(k,{Y,planting,item});
 const maps=[];
 function material(base,id,file,normal='',power=.36){
   const m=mat[id]=mat[base].clone();
   if(!args.assets?.[file+'.jpg'])return;
   const loader=new T.TextureLoader();
   const tex=(name,color)=>{
     if(args.textures?.[name])return args.textures[name];
     const t=loader.load(args.assets[name+'.jpg']);
     if(color)t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;
     t.anisotropy=8;maps.push(t);return t
   };
   m.name=id==='gravel'?'卵石边带':id==='sand'?'庭院水洗石':id==='hedge'?'小叶灌木':id==='lawn'?'庭院草坪':'庭院石砖';
   m.map=tex(file,true);
   if(normal&&args.assets[normal+'.jpg']){m.normalMap=tex(normal,false);m.normalScale=new T.Vector2(power,power)}
   m.color.setScalar(file==='concrete'?2.282:file==='slabs'?2.37:file==='grass'?1.62:file==='meadow'?1.12:1.57);
   m.roughness=.778;
 }
 material('pave','sand','concrete','concreteN',.261);
 material('brick','brickRoad','slabs','slabsN',.497);
 material('pave','northFlagstone','concrete','concreteN',.157);
 const granite=mat.northFlagstone;
 granite.name='北楼庭院 · 灰色条石';
 granite.roughness=.703;
 const original=granite.onBeforeCompile;
 granite.onBeforeCompile=function(s,r){
   original.call(this,s,r);
   s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    vec2 st=vMapUv*vec2(2.451,-2.451);
    vec2 laid=mat2(.999616,-.027707,.027707,.999616)*st;
    vec2 pitch=vec2(.294,1.486);
    vec2 uv=laid/pitch;
    uv.y+=.333333*floor(uv.x);
    vec2 foot=max(fwidth(laid),vec2(.00004));
    vec2 stripe=abs(fract(uv+.5)-.5)*pitch;
    vec2 grout=(1.-smoothstep(vec2(.0014),.0039+foot*.49,stripe))*(1.-smoothstep(.042,.298,foot));
    vec2 ij=fract(floor(uv)*vec2(.19114,.11808));
    float hue=fract(dot(ij,ij.yx+vec2(19.873,21.441)));
    float dip=max(grout.x,grout.y);
    diffuseColor.rgb*=vec3(.934+.179*hue,.937+.168*hue,.957+.141*hue)*(1.-dip*.509);
   `).replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     roughnessFactor+=.103*(hue-.51)+.119*dip;
   `);
 };
 granite.customProgramCacheKey=()=> 'NorthWalk031';
 const soft=mat.gardenWalk=granite.clone(),gardenCompile=granite.onBeforeCompile;
 soft.name='南楼庭院 · 拼接浅石';
 soft.onBeforeCompile=function(s,r){
   gardenCompile.call(this,s,r);
   s.fragmentShader=s.fragmentShader
     .replace('vec2(.294,1.486)','vec2(.584,1.164)')
     .replace('1.-dip*.509','1.-dip*.346');
 };
 soft.roughness=.702;
 soft.color.multiply(new T.Color(1.125,1.145,1.17));
 soft.customProgramCacheKey=()=> 'SouthWalk016';
 material('soil','gravel','pebble');
 material('soil','hedge','grass');
 material('soil','lawn','meadow','meadowN',.315);
 const retire=k.materials.dispose;
 k.materials.dispose=()=>{retire();maps.forEach(t=>t.dispose())}
}
function paths(k){
 const {Y,face}=k;
 for(const [key,id,color,d,y] of [
   ['street','brickRoad',0xe99e7c,2.146,.048],
   ['court','sand',0xffeac5,2.731,.052],
   ['courtS','gardenWalk',0xfaf1e5,2.451,.051],
   ['terrace','northFlagstone',0xe4e1dc,2.451,.053]
 ]){
   const [coords,triangles,loops]=plan[key],points=[];
   for(let i=0;i<coords.length;i+=2){
     const x=coords[i],z=coords[i+1];points.push([x,Y(x,z)+y,z])
   }
   for(let i=0;i<triangles.length;i+=3){
      const [a,b,c]=triangles.slice(i,i+3).map(j=>points[j]);
      const uv=[a,b,c,c].flatMap(p=>[p[0]/d,-p[2]/d]);
      if(key==='terrace'){
        const av=(a[0]+b[0]+c[0])/3;
        face(id,a,b,c,c,k.tint(color,Math.cos(av*.721)*.067+.98),uv);
      }else face(id,a,b,c,c,color,uv)
   }
   if(key==='courtS'){
      // The walkway finishes 51 mm above the lawn. Keep feet and wheels
      // against this surface, including the varying slope at the east road.
      const g=new k.T.BufferGeometry();
      g.setAttribute('position',new k.T.Float32BufferAttribute(points.flat(),3));
      g.setIndex(triangles);
      const mesh=new k.T.Mesh(g);
      mesh.visible=false;k.group.add(mesh);k.out.colliders.push({mesh})
   }
   for(let ring of loops)for(let j=1;j<ring.length;j++){
     const [A,B]=[points[ring[j-1]],points[ring[j]]],a=[A[0],A[1]-.099,A[2]],b=[B[0],B[1]-.099,B[2]];
     face('pier',a,b,B,A,0xaca699)
   }
 }
}
function saplings(k){
 const {planting,Y,box,shape,beam}=k;
 const rng=rand(9179);
 // The east photograph shows two open lawns. Preserve the established
 // trees around the rim and the three small groups along the central fork.
 const clear=(x,z,t)=>x<0&&z>136.55&&z<197||
   x>49.8&&x<102&&z>199&&z<262&&!(z>250&&x>87.5)&&!(x<58.1&&z>216)||
   x>107&&x<137.8&&z>181.3&&z<223.5&&!(x>129.7&&z<198.7);
 const immature=(x,z,h)=>x>25&&x<125&&z>21&&z<84&&h>2;
 for(let [x,z,t,h,w] of plan.trees){
    if(clear(x,z,t)||insideDrumGarden(x,z,h))continue;
    const young=immature(x,z,h);
    planting(x,z,t,young?h*.919:h,young?w*.893:w);
 }
 for(const [x,z,t,h,w] of [[-7.82,103.65,2,4.92,1.06],[-8.887,106.283,1,4.067,.957],[-3.863,106.433,2,3.833,.973],[-6.118,106.049,2,3.773,1.071]])planting(x,z,t,h,w);
 // Uneven canopy at the small planted island and two saplings out on
 // the lawn, inferred from the university's eastern aerial.
 for(const [x,z,t,h,w] of [[112.16,228.6,2,4.21,.85],[110.798,230.799,0,3.687,.768],
   [114.67,226.85,1,3.921,.678],[74.662,243.701,3,5.817,.784],[78.24,246.216,1,4.813,.722]]){
    planting(x,z,t,h,w);
    const y=Y(x,z),hh=h*.39;
    for(let j=0;j<3;j++){
      const a=.335+j*2.094;
      beam('bark',[x+.747*Math.cos(a),y-.011,z+.747*Math.sin(a)],[x,y+hh,z],.022,0x977b5b,1,6)
    }
 }
 for(const [x,z] of [[113.277,226.96],[111.914,229.28],[113.642,228.15],[110.903,228.69],[111.588,231.155]]){
    planting(x,z,5,.853,1.53,Y(x,z)-.016,false)
 }
 for(const [name,x,z,X,Z] of [['北院',-18,-18,145,114],['南院',-14,115,173,311]]){
   section(k,name+'新植树支架',[x,z,X,Z],0,3.4,51,()=>{
     for(let [u,v,t,h,w,brace] of plan.trees){
       if(!brace||clear(u,v,t)||insideDrumGarden(u,v,h)||v<z||v>Z)continue;
       const b=Y(u,v),high=Math.min(2.243,h*.424);
       beam('trim',[u,b+.012,v],[u,b+.627,v],.121*h/6.12,0xefece0,.976);
       beam('bark',[u,b+high-.09,v],[u,b+high+.023,v],.142*h/5.71,0x5c503e,1);
       for(let j=0;j<3;j++){
          const a=2*PI*j/3+.876*rng(),c=Math.cos(a),s=Math.sin(a);
          const rx=u+c*.957,rz=v+s*.957,y=Y(rx,rz);
          beam('bark',[rx,y-.029,rz],[u+c*.068,b+high,v+s*.068],.026,0xb29775,.877,6);
          beam('trim',[rx,y+.018,rz],[rx,y+.169,rz],.037,0x887560,1,6)
       }
     }
   })
 }
}
function bench(k,x,z,X,Z,side=1){
 const f=k.axis(x,z,X,Z),y=k.Y(mid(x,X),mid(z,Z))+.056;
 f.box('matt',f.L*.5,y+.166,0,f.L,.334,.487,0xe4dcd0,true);
 f.box('trim',f.L*.5,y+.375,0,f.L+.083,.065,.506,0x806a58);
 const count=Math.round(f.L/1.191);
 for(let i=0;i<count;i++){
   let u=f.L*(i+.5)/count;
   for(let m=-3;m<=3;m++)f.box('wood',u,y+.441,m*.085,f.L/count-.041,.073,.078,0xac693b);
   for(let m of [-1,1]){
     f.box('steel',u+m*.381,y+.597,-side*.258,.041,.314,.067,0x6b5749)
   }
   for(let m of [0,1])f.box('wood',u,y+.634+.108*m,-side*.26,f.L/count-.035,.099,.082,0x9b5a35);
   if(i%2===0||f.L<2.38)k.seat(...f.at(u,y+.481,.037*side),-f.a+(side>0?PI:0),'庭院长椅')
 }
 f.solid(f.L*.5,y+.356,0,f.L,.667,.533);
 f.box('strip',f.L*.5,y+.289,.252*side,f.L,.036,.061,0xffc590)
}
function light(k,x,z,dir=0){
 const {box,Y,beam,shape,item}=k;
 const y=Y(x,z);
 beam('steel',[x,y,z],[x,y+3.722,z],.053,0x344142,.86,12);
 beam('steel',[x,y,z],[x,y+.33,z],.079,0x30393b,1,12);
 const u=x+Math.sin(dir)*.283,v=z-Math.cos(dir)*.283;
 box('steel',u,y+3.27,v,.258,.084,.63,0x2e3534,-dir);
 box('strip',u,y+3.216,v,.201,.028,.497,0xffeee0,-dir);
 k.out.colliders.push({center:k.world(x,y+1.87,z),cylinder:[3.75,.078]});
 item(u,y+3.067,v,19.65,8.923,0xffe9cd);
 Object.assign(k.out.lights.at(-1),{aim:k.world(u,y,v),cone:.32,inner:.79})
}
function beds(k){
 const {box,beam,Y,item,planting,axis,shape}=k;
 const rnd=rand(14763),rim=rand(59625),seeds=[0x59652b,0x6e7f4b,0x304f32];
 // The avenue is almost parallel to local x. Leave breaks for all doors and crosswalks.
 for(let s of [-1,1])for(let [a,b] of [[-8.53,11.49],[22.75,43.89],[46.2,72.811],[75.146,94.49]]){
   const z0=122.928+s*7.649;
   const f=axis(a,z0+.0082*a,b,z0+.0082*b),n=Math.ceil((b-a)/2.43);
   const planters=Math.ceil(f.L/3.6);
   for(let i=0;i<planters;i++){
     const u=f.L*(i+.5)/planters,[x,,z]=f.at(u,0),y=Y(x,z);
     f.box('matt',u,y+.157,0,f.L/planters+.01,.339,1.412,0x484342);
     f.box('hedge',u,y+.326,0,f.L/planters+.015,.309,1.353,0x633b42);
     for(let side of [-1,1])f.box('trim',u,y+.061,side*.712,f.L/planters+.006,.082,.021,0xb0a59d);
     f.solid(u,y+.242,0,f.L/planters,.492,1.423)
   }
   for(let q=0;q<n;q++){
     const u=f.L*(q+.5)/n,[x,,z]=f.at(u,0);
     const ht=.964+rnd()*.106
     // Leave the row of parked bicycles and its front rack accessible.
     if(s>0&&x>46.9&&x<56.83)continue
     planting(x,z,5,ht,1.036,Y(x,z)+.289,false);
     // Clipped privet has a darker core and distinctly separate new growth.
     const cy=Y(x,z)+.877,r=.544+.086*rim(),h=.42+.135*rim();
     shape('hedge','shrub',[x,cy,z],[r*1.87,h*1.86,r*1.77],0x839f40);
     for(let l=0;l<27;l++){
       const t=l*2.399+.098*rim(),a=(l+rim())/27*1.582-.594;
       const dz=Math.sqrt(1-a*a)*r*(.818+.185*rim()),m=.211+.148*rim();
       shape('hedge','shrub',[x+dz*Math.cos(t),cy+a*h,z+dz*Math.sin(t)],[m,.85*m,m*.969],
         a<-.25?0x667b30:rim()<.348?0x99ad40:rim()<.43?0x89a642:0x9dae50)
     }
   }
   for(let u=.22;u<f.L;u+=.577){
     let [x,,z]=f.at(u,0,rnd()-.5);
     shape('hedge','shrub',[x,Y(x,z)+.434,z],[.973,.304,.819],rnd()<.78?0x7d4242:0x553136)
   }
 }
 for(let [x0,z0,x1,z1,h] of [
   [7.4,-1.477,33.74,-1.472,.578],[45.935,-1.492,89.44,-1.504,.624],
   [-1.436,8.384,-1.458,41.225,.672],[-1.43,47.744,-1.479,69.156,.586],
   [-11.02,107.39,-2.877,107.57,.66],[-1.44,102.199,-1.52,92.101,.84],
   [-5.911,136.035,-2.912,135.883,.608],[-1.791,138.4,-1.681,153.016,.84],
   [-1.684,171.89,-1.743,185.46,.774],[-11.663,72.552,-11.63,77.054,.697],
   [25.517,21.312,35.426,21.285,.658],[45.64,21.27,77.88,21.23,.617],
   [90.04,21.208,118.996,21.247,.68],[33.163,83.713,75.966,83.643,.684],
   [76.585,83.82,105.771,83.799,.64],[2.64,106.946,11.757,107.024,.645],
   [22.736,106.883,81.682,106.964,.589],[24.539,134.672,91.48,134.092,.698],
   [30.52,156.731,76.007,155.395,.691],[110.222,164.63,131.971,193.092,.707],
   [29.337,201.814,37.7,212.816,.735],[46.141,224.991,89.071,281.604,.667]
 ]){
   const f=axis(x0,z0,x1,z1);
   const n=Math.ceil(f.L/2.586);
   for(let i=0;i<n;i++){
     let u=(i+.5)*f.L/n,[x,,z]=f.at(u,0),b=Y(x,z);
     f.box('hedge',u,b+h*.459,0,f.L/n+.011,h*.768,1.054,k.pick(seeds));
     f.solid(u,b+h*.412,0,f.L/n,h*.809,.991)
   }
   for(let u=.544;u<f.L;u+=1.466){
      const [x,,z]=f.at(u,0,rnd()*.27-.135);
      planting(x,z,5,h*(.974+rnd()*.205),1.474,Y(x,z)+.126,false)
   }
 }
 section(k,'桥下植栽近景',[-12,100,100,141],0,2.1,14.431,()=>{
   for(let s of [-1,1])for(let [a,b] of [[-8.53,11.49],[22.75,43.89],[46.2,72.811],[75.146,94.49]]){
     const z0=122.928+s*7.649;
     const f=axis(a,z0+.0082*a,b,z0+.0082*b);
     for(let u=.099;u<f.L;u+=.161){
       for(let side of [-1,1]){
         const [x,,z]=f.at(u,0,side*(.612+rnd()*.125)),b=Y(x,z)+.314;
         const a=rnd()*PI,c=.168*Math.cos(a),s=.168*Math.sin(a),d=.184+rnd()*.131;
         k.face('leaf',[x+c,b,z+s],[x-c,b,z-s],[x-c*1.36,b+d,z-s*1.36],[x+c*1.36,b+d,z+s*1.36],k.pick([0x94474c,0x653b3a,0x6e454f,0x67343a]))
       }
     }
   }
 });
}
function siteSigns(k,art){
 const {Y,axis,beam,box}=k;
 for(let [x,z,north,a] of [[-9.095,109.789,true,.017],[-9.46,133.478,false,-.01],[115.419,83.033,true,.97],[105.249,159.51,false,-1.52]]){
   const y=Y(x,z),fx=Math.sin(a),fz=Math.cos(a);
   const f=axis(x+fx*.448,z-fz*.448,x-fx*.448,z+fz*.448);
   f.box('matt',.448,y+.736,0,.896,1.471,.347,0xc7c9b8,true);
   f.box('inside',.448,y+.227,0,.899,.457,.353,0xde622f);
   art.place(f,.448,y+1.151,.812,.289,north?'工学院北楼':'工学院南楼',north?'NORTH':'SOUTH',0,.19);
   f.box('inside',.448,y+1.531,0,.905,.163,.368,0x265c63);
   f.box('strip',.448,y+1.423,.184,.769,.021,.022,0xfff4d9)
 }
 for(let z of [117.12,128.541])for(let x of [-13.955,-12.373]){
   const y=Y(x,z);
   beam('matt',[x,y,z],[x,y+.697,z],.126,0xd5cfc4,.896,12);
   beam('trim',[x,y+.503,z],[x,y+.556,z],.126,0x939e9b,.937,12);
   k.out.colliders.push({center:k.world(x,y+.336,z),cylinder:[.699,.119]})
 }
 // Hydrant at the western end of the southern building in the two public panoramas.
 for(let x of [-5.541,77.416]){
   const z=x<0?133.643:132.994,y=Y(x,z);
   beam('inside',[x,y,z],[x,y+.881,z],.089,0xcd3b24,1,16);
   beam('inside',[x,y+.836,z],[x,y+.976,z],.123,0xd94423,.204,16);
   beam('inside',[x-.226,y+.622,z],[x+.226,y+.622,z],.081,0xd9422c,1,16);
   for(let d of [-1,1])beam('trim',[x+.217*d,y+.622,z],[x+.254*d,y+.622,z],.083,steel,.973,16);
   k.collision(x,y+.491,z,.31,.981,.198)
 }
}
export function garden(k,args,art){
 environment(k,args);paths(k);saplings(k);beds(k);siteSigns(k,art);rimWalk(k);
 for(let [x,z,u,v,d] of [
  [64.814,72.941,64.436,67.01,-1],[65.074,66.89,65.506,61.796,-1],
  [66.163,53.341,71.939,53.159,1],[78.833,74.762,69.799,74.501,-1],
  [48.094,58.59,43.202,63.179,-1],[38.711,67.396,35.754,70.171,1],
  [50.74,30.33,53.603,35.089,-1],[80.991,178.664,85.927,180.708,1],
  [101.546,203.506,103.045,209.451,1],[91.05,192.012,93.225,195.105,1]
 ])bench(k,x,z,u,v,d);
 // Two light-painted openings sit in the clipped beds behind the long seats.
 for(let [x,z,yaw] of [[81.886,45.149,-.016],[54.61,73.485,.149]]){
   const c=Math.cos(yaw),s=Math.sin(yaw),v=k.Y(x,z);
   const rail=(u,h,r,sx,sy,sz,col,solid=false)=>k.box('matt',x+c*u+s*r,v+h,z-s*u+c*r,sx,sy,sz,col,yaw,solid);
   for(let a of [-1,1]){
     rail(.055,.792,a*1.013,1.196,1.633,.315,0xf1efea,true);
     rail(.055,.786,a*1.196,1.262,1.711,.061,0xdbd9ce)
   }
   rail(.048,1.638,0,1.411,.245,2.543,0xe4e6de,true);
   rail(.032,1.758,0,1.502,.065,2.629,0xa3a39e);
   rail(.046,.147,0,1.278,.316,2.38,0xd8dbd9,true);
   for(let t of [-1,1])rail(.636,.822,1.073*t,.061,1.366,.022,0x758281)
 }
 // The concrete channel at the lawn, with an inner aluminium reveal.
 for(let [x,z,u,v] of [[69.32,52.095,81.87,52.73],[81.87,52.73,92.13,53.35]]){
   const f=k.axis(x,z,u,v),y=k.Y(x,z);
   f.box('steel',f.L/2,y+.068,.017,f.L,.023,.104,0x4f5452);
   f.box('matt',f.L/2,y+.087,.095,f.L,.073,.108,0xbebdb3);
   for(let j=0;j<f.L-.12;j+=.419)f.box('seal',j+.07,y+.081,.032,.382,.007,.057,0x313432)
 }
 for(let [x,z,dir] of [[29.10,75.32,1.341],[45.23,60.763,2.02],[55.236,49.263,1.88],[54.147,35.598,-1.353],[64,56.101,0],[72.32,50.44,PI],[88.932,74.625,.1],[110.51,54.31,3.034],[124.428,62.219,-.708],[32.28,169.55,1.245],[52.944,188.461,0],[65.146,190.375,.534],[81.649,189.249,.468],[96.522,177.319,.799],[89.713,183.981,2.319],[103.28,200.77,-1.428],[109.753,223.361,-1.2],[115.86,246.3,-1.381],[130.291,223.826,-2.191],[108.59,262.231,.934],[113.906,275.396,1.411]])light(k,x,z,dir);
 k.spawn('工学院北楼庭院',[104.121,1.669,57.512],[41.517,9.098,50.36],
   '沿浅色步道穿过北庭，两边的树还保留三角支架。','室外');
 k.spawn('工学院南楼草坡',[102.289,1.669,215.458],[68.326,8.88,175.831],
   '随弧形步道绕过草地，可以回到南楼的架空层。','室外')
}
