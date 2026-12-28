import {T,D,V} from './base.js';

// Only shorten the visibility frustum of a parked indoor camera after the
// depth buffer has proved that *all* of its pixels end on nearer geometry.
// Camera optics, atmospheric depth, daylight and secondary rays stay intact.
export function roomView(r,camera,scene){
 const gl=r.getContext();
 const stats=D.roomView={tested:0,enclosed:0,enabled:true,reach:0};
 if(!gl.createQuery)return ()=>{};
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));
 const boxes=D.landmarks.map(o=>o.result?.cullInterior).filter(Boolean);
 let stamp=0;
 const probes=[29,86].map((z,j)=>{
  const mat=new T.ShaderMaterial({uniforms:{rangeZ:{value:z}},depthWrite:false,colorWrite:false,depthTest:true,
   transparent:true,blending:T.NoBlending,toneMapped:false,vertexShader:`
    uniform float rangeZ;
    void main(){
     vec4 depth=projectionMatrix*vec4(0.,0.,-rangeZ,1.);
     gl_Position=vec4(position.xy,depth.z/depth.w,1.);
    }`,fragmentShader:'void main(){gl_FragColor=vec4(0.);}'});
  // Render after opaque floors, walls, windowsills and open doors.
  const obj=new T.Mesh(geo,mat);
  obj.name='室内视距检查';obj.visible=false;obj.renderOrder=11948+j;
  obj.frustumCulled=false;scene.add(obj);
  const test=gl.createQuery();
  const e={obj,test,z,p:V(),rot:new T.Quaternion(),pending:false,asked:-40,result:-40,clear:false};
  obj.onBeforeRender=(r,s,c)=>{
   if(c!==camera||e.pending||!test)return;
   e.p.copy(c.position);e.rot.copy(c.quaternion);e.f=c.fov;e.ratio=c.aspect;e.asked=stamp;
   gl.beginQuery(gl.ANY_SAMPLES_PASSED_CONSERVATIVE,test);e.active=true;stats.tested++
  };
  obj.onAfterRender=()=>{
   if(!e.active)return;
   gl.endQuery(gl.ANY_SAMPLES_PASSED_CONSERVATIVE);
   e.active=false;e.pending=true
  };
  return e
 });
 function same(e){
  return e.f===camera.fov&&e.ratio===camera.aspect&&e.p.distanceToSquared(camera.position)<.000016&&Math.abs(e.rot.dot(camera.quaternion))>.99999999
 }
 const old=V(1e6,0,0),q=new T.Quaternion();
 return function update(){
  stamp++;stats.reach=0;camera.indoorFar=0;
  let p=camera.position;
  const stable=old.distanceToSquared(p)<.000016&&Math.abs(q.dot(camera.quaternion))>.99999999;
  old.copy(p);q.copy(camera.quaternion);
  let active=stats.enabled&&!D.filmTake&&stable&&(
   D.meter?.cover.value>.52 || (p.z>250&&boxes.some(query=>query(p.x,p.y,p.z)))
  );
  for(let e of probes){
   e.obj.visible=false;
   if(!active){e.clear=false;continue}
   if(e.pending&&gl.getQueryParameter(e.test,gl.QUERY_RESULT_AVAILABLE)){
    e.pending=false;e.clear=!gl.getQueryParameter(e.test,gl.QUERY_RESULT);
    e.result=e.asked;
   }
   let fixed=same(e);if(!fixed)e.clear=false;
   if(e.clear&&fixed&&stamp-e.result<11&&!stats.reach){stats.reach=e.z*1.42;stats.enclosed++}
   e.obj.visible=!e.pending&&(!fixed||stamp-e.asked>=(e.clear?3:11));
  }
  camera.indoorFar=stats.reach;
 }
}
