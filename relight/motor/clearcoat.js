import {T,V,D} from '../../src/base.js';

// The on-board camera already needs a mirror pass. Outside the vehicle
// repurpose that time slice to collect a broad, low-resolution reflection
// of the road and canopy behind the lens, shared by the glass and paint.
// The rest of the hemisphere uses the campus environment as before.
export function rearPlate(api,q,root,glass,paint){
  const {scene,r}=api;
  const view=new T.PerspectiveCamera(94,1.572,.17,71);
  const rt=new T.WebGLRenderTarget(344,219,{type:T.HalfFloatType,generateMipmaps:true,
    minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter});
  rt.texture.name='车窗与清漆 · 环境';
  const projection={value:new T.Matrix4()},amount={value:0},map={value:rt.texture};
  const pos=V(),prior=V(),direction=V(),axis=V(),previous=V();
  const stats={n:0,maxMs:0,draws:0,tris:0,last:0};
  if(__DEV__)q.lustre=stats;
  let before=-20;
  function coat(material,window){
    const original=material.onBeforeCompile,key=material.customProgramCacheKey();
    material.customProgramCacheKey=()=>key+(window?'|carWindow':'|carShell');
    material.onBeforeCompile=function(s,r){
      original.call(this,s,r);
      Object.assign(s.uniforms,{carPlate:map,carLookup:projection,carLevel:amount});
      s.fragmentShader='uniform sampler2D carPlate;\nuniform mat4 carLookup;\nuniform float carLevel;\n'+
        s.fragmentShader.replace('#include <opaque_fragment>',`
        if(carLevel>0.) {
          vec3 observer=normalize(vViewPosition);
          vec3 dir=inverseTransformDirection(reflect(-observer,normal),viewMatrix);
          vec4 sampleRay=carLookup*vec4(dir,0.);
          vec2 local=sampleRay.xy/max(.002,sampleRay.w);
          float weight=carLevel*step(.012,sampleRay.w)*(1.-smoothstep(.73,.986,max(abs(local.x),abs(local.y))));
          float fresnel=pow(1.-saturate(dot(observer,normal)),5.);
          float spread=clamp(roughnessFactor,0.,1.);
          vec3 incoming=textureLod(carPlate,local*.5+.5,spread*6.4).rgb;
          outgoingLight=mix(outgoingLight,incoming,weight*`+(window?'(.249+.49*fresnel)':'(.048+.184*fresnel)')+`);
        }
        #include <opaque_fragment>`)
    }
  }
  coat(glass,true);coat(paint,false);
  function update(t,cam,inside){
    if(inside||api.quality<2||D.photoSize||(__DEV__&&stats.skip)||cam.position.distanceToSquared(q.pos)>400){amount.value=0;return}
    pos.copy(q.pos);pos.y+=.76;
    direction.subVectors(cam.position,pos);direction.y=0;
    if(direction.lengthSq()<.01){amount.value=0;return}
    direction.normalize();direction.y=.405;direction.normalize();
    const recent=t-before,dot=previous.dot(direction);
    const movement=prior.distanceToSquared(pos);
    if(stats.n&&recent>=0&&dot>.905){
      const period=.202;
      if(recent<period||recent<1.27&&dot>.996&&movement<.12){
        amount.value=1;return
      }
    }
    before=t;previous.copy(direction);prior.copy(pos);
    view.position.copy(pos);view.lookAt(axis.copy(pos).add(direction));
    view.updateProjectionMatrix();view.updateMatrixWorld();
    projection.value.multiplyMatrices(view.projectionMatrix,view.matrixWorldInverse);
    const auto=r.shadowMap.autoUpdate,dirty=r.shadowMap.needsUpdate,old=r.getRenderTarget();
    const water=D.waterGroup,visible=water?.visible,car=root.visible;
    const start=performance.now(),calls=r.info.render.calls,tris=r.info.render.triangles;
    root.visible=false;r.shadowMap.autoUpdate=r.shadowMap.needsUpdate=false;
    if(water)water.visible=false;
    try{
      api.drawSurfaces(view);r.setRenderTarget(rt);r.clear();r.render(scene,view);
    }finally{
      if(water)water.visible=visible;
      root.visible=car;
      r.setRenderTarget(old);r.shadowMap.autoUpdate=auto;r.shadowMap.needsUpdate=dirty
    }
    amount.value=1;
    stats.last=performance.now()-start;
    if(stats.n>0)stats.maxMs=Math.max(stats.maxMs,stats.last);
    stats.n++;stats.draws=r.info.render.calls-calls;stats.tris=r.info.render.triangles-tris
  }
  return {update,dispose(){rt.dispose()}}
}

