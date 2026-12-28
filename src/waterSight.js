import {T,D,V} from './base.js';

// An unobstructed mirror matters from a low path and through a window.
// Occlusion is measured on the real, displaced water fragments after
// opaque geometry, so a bridge, wall or ridge can hide the whole river.
export function waterSight(renderer,camera,group,layers){
 const gl=renderer.getContext();
 const enabled=gl.createQuery&&!(__DEV__&&location.search.includes('waterQuery=0'));
 let counter=0;
 const api={skips:0,queries:0,passed:0,rendered:0,last:'',active:0};
 D.waterSight=api;
 if(!enabled)return ()=>true;
 group.renderOrder=6;
 for(let a of layers){
   const o=a.surface;
   a.query={pending:false,x:V(),rot:new T.Quaternion(),last:-20,had:true,focus:-10};
   const before=o.onBeforeRender,after=o.onAfterRender;
   o.onBeforeRender=function(r,s,c,...rest){
     before?.call(this,r,s,c,...rest);
     const q=a.query;
     if(!q.interested||q.pending||c!==camera||q.next>counter)return;
     if(!q.test)q.test=gl.createQuery();
     if(!q.test)return;
     q.fov=c.fov;q.x.copy(c.position);q.rot.copy(c.quaternion);q.serial=counter;
     gl.beginQuery(gl.ANY_SAMPLES_PASSED,q.test);q.active=true;api.queries++
   };
   o.onAfterRender=function(...args){
     const q=a.query;
     if(q.active){gl.endQuery(gl.ANY_SAMPLES_PASSED);q.active=false;q.pending=true}
     after?.apply(this,args)
   }
 }
 const frame=api.begin=()=>{
   counter++;api.active=0;
   for(const a of layers){
     let q=a.query;q.interested=false;
     if(!q.pending||!gl.getQueryParameter(q.test,gl.QUERY_RESULT_AVAILABLE))continue;
     q.had=!!gl.getQueryParameter(q.test,gl.QUERY_RESULT);q.last=q.serial;
     q.focus=q.fov;
     (q.readPosition??=V()).copy(q.x);
     (q.readRot??=new T.Quaternion()).copy(q.rot);
     q.pending=false;q.next=counter+(q.had?4:0);
     if(q.had)api.passed++
   }
 };
 return (a,dist)=>{
   const q=a.query;
   q.interested=true;
   if((D.filmTake)||q.had||dist<1.25||counter-q.last>5||Math.abs(q.focus-camera.fov)>.2||q.readPosition.distanceToSquared(camera.position)>.84**2||Math.abs(q.readRot.dot(camera.quaternion))<.9986){
     api.active++;
     return true
   }
   api.skips++;return false
 }
}
