import {admin,west,east} from './frame.js';
import {R101,R201,R209,Y1,Y2,Y3} from './officeData.js';
const inside=(q,x,z,u,v)=>q[0]>=x&&q[1]>=z&&q[0]<=u&&q[1]<=v;
// Furniture and tiny planting meshes stay on their visible floors. The colliders and
// actuators remain live when the geometry leaves the screen.
export function visibility(k,layers){
 const {mat}=k;
 const detailSet=new Set(['bark','bloom','leaf','shadow','beacon','soil','seatBase','clock','strip','sign','gravel','projector'].map(key=>mat[key]));
 const nearSet=new Set(['honey','rail','matte','panel','carpet','inside','glow'].map(key=>mat[key]));
 const decorSet=new Set(['bark','bloom','leaf','shadow','beacon','soil','rail','seatBase','strip'].map(key=>mat[key]));
 const count=(m)=>m.geometry?.index?.count||m.geometry?.attributes?.position?.count||0;
 const root=k.group;
 const groupPairs=layers.map(({body,reduced,x,z})=>{
   const proxy=reduced.clone();proxy.visible=false;
   root.add(proxy);
   const near=[],tiny=[];
   for(const m of body.children){
     if(!m.isMesh)continue;
     if(detailSet.has(m.material))tiny.push(m);
     else if(nearSet.has(m.material))near.push(m)
   }
   return {body,proxy,x,z,tiny,near}
 });
 const rooms=[R101,R201,R209],floors=[Y1,Y2,Y2];
 for(const g of k.internal){
   g.id=rooms.indexOf(g.t);
   g.sub=g.g.children.filter(m=>m.isMesh&&(decorSet.has(m.material)||m.isInstancedMesh&&count(m)>24&&m.material!==mat.fabric));
   g.stair=g.g.name.includes('楼梯');
   g.falseCeiling=g.g.name.includes('层吊顶');
 }
 return (x,y,z)=>{
   const o=admin.q(x,z),[u,v]=o;
   const office=inside(o,0,0,70.36,47.2)&&y>1&&y<18.7;
   const low=office&&v<34.4&&y<12.261;
   const westWing=x<0&&inside(west.q(x,z),.123,.117,38.341,14.218);
   const eastWing=x>45.13&&inside(east.q(x,z),.123,.117,38.341,14.218);
   const inHuman=(westWing||eastWing||x>0&&x<40.5&&z>.11&&z<14.398)&&y<12.696;
   const hall=x>8.244&&x<24.189&&z>-20.212&&z< -13.788&&y<3.551;
   let meeting=-1;
   if(office){
     for(const [i,t] of rooms.entries())if(y>=floors[i]-.01&&y<=floors[i]+4.358&&inside(t.q(x,z),.05,.07,t.w-.05,t.d-.07)){meeting=i;break}
   }
   for(let q of k.internal){
     const [a,b]=q.t?q.t.q(x,z):[x,z];
     let display=q.g.visible&&a>=q.x&&a<=q.u&&b>=q.z&&b<=q.v&&y>=q.lo&&y<=q.hi;
     if(display&&q.id>=0){
       if(meeting!==-1&&meeting!==q.id||q.id===1&&b< -1.11||q.id===2&&b>q.t.d+2.24)display=false;
       if(y<floors[q.id]-.113||y>floors[q.id]+(q.id===1?5.032:4.226))display=false;
       if(display){
         const show=inside([a,b],-3.148,-3.134,q.t.w+3.157,q.t.d+3.198);
         for(const m of q.sub)m.visible=show
       }
     }
     if(display&&q.stair&&(meeting>=0||hall))display=false;
     if(display&&q.falseCeiling){
       if(meeting>=0||y<q.lo+1.724&&v<34.197)display=false
     }
     if(display&&q.g.name.includes('会议间与候客席')&&(meeting>=0||v>17.011&&y>Y2+.031))display=false;
     q.g.visible=display;
   }
   for(let i=0;i<groupPairs.length;i++){
     const {x:a,z:b,body,proxy,near,tiny}=groupPairs[i];
     const range=Math.hypot(x-a,z-b,Math.max(0,y-14));
     const blocked=i===0?low:inHuman;
     body.visible=range<345&&!blocked;proxy.visible=!body.visible;
     if(!body.visible)continue;
     const micro=range<(i===0?129:153)&&!(i===1&&hall)&&meeting<1;
     for(const m of tiny)m.visible=micro;
     for(const m of near)m.visible=range<163&&!(i===1&&hall)
   }
   for(let {pivot,label,arm,anchor} of k.out.doors){
     if(arm){
       const p=anchor.position;pivot.visible=Math.hypot(x-p.x,y-p.y,z-p.z)<172;
       continue
     }
     const p=pivot.position;
     if(Math.abs(y-p.y)>5.474||Math.hypot(x-p.x,z-p.z)>34.851||
       (meeting>=0&&!label.includes(['101','201','209'][meeting]))||
       (hall&&!label.includes('B101'))||office&&v<22&&y<12.09&&!label.includes('办公楼'))pivot.visible=false
   }
 }
}
