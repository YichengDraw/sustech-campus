// Glass stays part of the existing building. Register only the exposed
// window lights and keep local millimetre-scale water inside its glazing bars.
import {createPaneWater} from '../library/beads.js';
import {signal} from '../src/base.js';

function boundsOf(r){
 if(r.length<5)return r;
 // Medicine stores each box relative to a rotated local capture.
 const [p,a,b,c,s]=r;
 const lo=[Infinity,p[1]+a[1],Infinity],hi=[-Infinity,p[1]+b[1],-Infinity];
 for(let x of [a[0],b[0]])for(let z of [a[2],b[2]]){
    const u=p[0]+c*x+s*z,v=p[2]-s*x+c*z;
    lo[0]=Math.min(u,lo[0]);lo[2]=Math.min(v,lo[2]);
    hi[0]=Math.max(u,hi[0]);hi[2]=Math.max(v,hi[2])
 }
 return [p,lo,hi]
}
export function collectWindows(k,image,rooms,columns,label){
 if(!image)return out=>out;
 const T=k.T,group=k.group;
 // A 3.5 m tall medical-school pane can be larger than the whole visible
 // area in an eye-level view. Give the near-field solver narrow, contiguous
 // vertical catchments. Only the actual glazing bars interrupt downward flow.
 const tall=label==='医学院',maxArea=tall?5.43:5.627;
 const rain=createPaneWater({maxArea,focus:tall?.897:0,T,group,mirrorAtlas:image,probeRooms:rooms.map(boundsOf),columns,label,decodeLog:true});
 k.pane=(f,a,b,y,h,d,opts={})=>{
    if(h-y<.09||b-a<.103)return;
    const shift=d+.0012*(opts.face??1);
    const [x,,z]=f.at(a,0,shift),[u,,v]=f.at(b,0,shift);
    if(tall&&h-y>2.71){
       const n=opts.bays??1,stile=opts.stile??.052,w=(b-a)/n-stile;
       if(w>1.063){
          const r=Math.ceil(w/.423);
          for(let i=0;i<n;i++){
             const left=a+(b-a)*i/n+stile*.5;
             const [x1,,z1]=f.at(left,0,shift),[x2,,z2]=f.at(left+w,0,shift);
             rain.wall([x1,z1],[x2,z2],y,h,{...opts,bays:r,stile:0})
          }
          return
       }
    }
    rain.wall([x,z],[u,v],y,h,opts)
 };
 const local=new T.Vector3();
 return out=>{
    const update=out.update,dispose=out.dispose;
    out.windowRain=rain;
    out.update=(dt,t,cam,night)=>{
       update(dt,t,cam,night);
       if(!group.visible||(!signal.rainRate.value&&!rain.visible.length&&!rain.instances))return;
       local.copy(cam.position).sub(group.position);
       const a=group.rotation.y,c=Math.cos(a),s=Math.sin(a);
       const x=local.x*c-local.z*s,z=local.x*s+local.z*c;
       rain.update(dt,t,cam,x,local.y,z)
    };
    out.dispose=()=>{
       // kit.finish() owns all group geometry. The rain material is
       // lazily allocated, separate from the regular surface palette.
       for(const m of group.children)if(m.material?.name===label+' · 窗面雨滴')m.material.dispose();
       dispose()
    };
    return out
 }
}

