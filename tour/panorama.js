/**
 * On-demand cubemap reader for the public SUSTech Online panorama images.
 * Uses only cross-origin requests the image host accepts. No proxy or offline copies.
 */
import * as T from 'three';

const RAD = Math.PI/180;
const SIZE = 1520, TILE = 510;
const V = (x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const faces = [
  (u,v)=>[u,v,-1], (u,v)=>[1,v,u], (u,v)=>[-u,v,1], (u,v)=>[-1,v,-u],
  (u,v)=>[u,1,v], (u,v)=>[u,-1,-v]
];
function tileGeometry(face,x,y,base=false) {
  // One texel of photographic overlap is supplied on each edge of every tile.
  const edge=base?380:SIZE, left=base?0:x*TILE, top=base?0:y*TILE,
    w=Math.min(TILE,edge-left), h=Math.min(TILE,edge-top);
  const positions=[],uv=[];
  for (let j=0;j<=1;j++) for (let i=0;i<=1;i++) {
    positions.push(...faces[face](2*(left+w*i)/edge-1,1-2*(top+h*j)/edge));
    uv.push((w*i+1)/(w+2),(h*j+1)/(h+2));
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex([0,2,1,1,2,3]);
  g.computeBoundingSphere();g.computeBoundingBox();
  return g;
}
async function loadImage(url,signal,timeout=11000) {
  const controller=new AbortController();
  const stop=()=>controller.abort();
  signal.addEventListener('abort',stop,{once:true});
  const timer=setTimeout(stop,timeout);
  try {
    if(signal.aborted)throw new DOMException('aborted','AbortError');
    const res=await fetch(url,{credentials:'omit',mode:'cors',signal:controller.signal});
    if(!res.ok||!/^image\//i.test(res.headers.get('content-type')||''))throw Error('HTTP '+res.status);
    const blob=await res.blob();
    if(typeof createImageBitmap==='function')return await createImageBitmap(blob);
    const image=new Image(),src=URL.createObjectURL(blob);
    try {image.src=src;await image.decode();return image;} finally {URL.revokeObjectURL(src);}
  } finally {clearTimeout(timer);signal.removeEventListener('abort',stop);}
}
function imageMesh(geometry,bitmap,order) {
  const map=new T.Texture(bitmap);
  map.flipY=false;
  map.colorSpace=T.SRGBColorSpace;
  map.generateMipmaps=false;
  map.minFilter=map.magFilter=T.LinearFilter;
  map.needsUpdate=true;
  const material=new T.MeshBasicMaterial({map,side:T.DoubleSide,depthWrite:false,depthTest:false,toneMapped:false});
  const mesh=new T.Mesh(geometry,material);
  mesh.renderOrder=order;
  return mesh;
}
function release(set) {
  if(!set)return;
  set.controller.abort();
  set.group.traverse(obj=>{
    if(!obj.isMesh)return;
    const tex=obj.material.map;
    tex?.image?.close?.();tex?.dispose();obj.material.dispose();
    if(obj.geometry.userData.aerial)obj.geometry.dispose();
  });
  set.group.removeFromParent();
  set.group.clear();
}
export function createPanorama(canvas,{onStatus, onRender}) {
  const renderer=new T.WebGLRenderer({
    canvas, antialias:false, alpha:false, preserveDrawingBuffer:false
  });
  renderer.autoClear=true;
  renderer.setClearColor(0x0b1815);
  renderer.outputColorSpace=T.SRGBColorSpace;
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(65,1,.01,20);
  const frustum=new T.Frustum(), matrix=new T.Matrix4();
  const forward=V();
  const descriptors=[];
  for(let face=0; face<6; face++){
    descriptors.push({face,base:true,g:tileGeometry(face,0,0,true),path:'cf_'+face+'/l_0/c_0/tile_0.jpg'});
    for(let y=0;y<3;y++)for(let x=0;x<3;x++){
      descriptors.push({face,base:false,g:tileGeometry(face,x,y),path:'cf_'+face+'/l_2/c_'+x+'/tile_'+y+'.jpg'});
    }
  }
  const base=descriptors.filter(t=>t.base), tiles=descriptors.filter(t=>!t.base);
  let active=null,pending=null,w=1,h=1,raf=0,focusTimer=0;
  let heading=0,pitch=0,fov=64;
  function pose(){
    camera.aspect=w/h;camera.fov=fov;
    camera.rotation.set(pitch*RAD,-heading*RAD,0,'YXZ');
    camera.updateProjectionMatrix();camera.updateMatrixWorld();
  }
  function render(){
    raf=0;
    if(!active)return;
    pose();
    renderer.render(scene,camera);
    onRender(camera,w,h);
  }
  function draw(){
    if(!raf)raf=requestAnimationFrame(render);
  }
  function resize(){
    const box=canvas.getBoundingClientRect();
    w=Math.max(1,Math.round(box.width));h=Math.max(1,Math.round(box.height));
    const scale=Math.min(window.devicePixelRatio||1,2,Math.sqrt(4900000/(w*h)));
    renderer.setPixelRatio(scale);renderer.setSize(w,h,false);
    pose();draw();updateQueue();
  }
  function view(b,p,z) {
    heading=b;pitch=p;fov=z;
    pose();draw();
    if(active&&!active.aerial){
      clearTimeout(focusTimer);
      focusTimer=setTimeout(updateQueue,95);
    }
  }
  function priority(item) {
    return item.g.boundingSphere.center.clone().normalize().dot(forward);
  }
  function updateQueue(){
    // Only fetch high-resolution cells intersecting the user's current view.
    if(!active||active.aerial||pending||active.controller.signal.aborted)return;
    const set=active;
    matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    matrix.multiply(set.group.matrixWorld);
    frustum.setFromProjectionMatrix(matrix);
    camera.getWorldDirection(forward);forward.applyQuaternion(set.group.quaternion.clone().invert());
    set.queue=tiles.filter(t=>!set.started.has(t.path)&&frustum.intersectsBox(t.g.boundingBox));
    set.queue.sort((a,b)=>priority(b)-priority(a));
    pump(set);
  }
  function pump(set){
    if(active!==set||pending||set.controller.signal.aborted)return;
    while(set.running<4 && set.queue.length){
      const item=set.queue.shift();
      if(set.started.has(item.path))continue;
      set.started.add(item.path);set.running++;
      loadImage(set.path+item.path,set.controller.signal).then(img=>{
        if(active!==set){img.close?.();return;}
        set.group.add(imageMesh(item.g,img,1));draw();
      }).catch(()=>{
        if(active===set&&!set.controller.signal.aborted){set.failed++;if(set.failed===1)onStatus('partial');}
      }).finally(()=>{set.running--;pump(set);});
    }
  }
  async function open(point) {
    release(pending);pending=null;
    if(active){active.queue=[];active.controller.abort();}
    clearTimeout(focusTimer);
    const set={
      controller:new AbortController(),group:new T.Group(),aerial:!!point.aerial,
      started:new Set(),running:0,failed:0,queue:[],path:point.path,point,
    };
    pending=set;
    onStatus('loading');
    try {
      if(point.aerial) {
        const img=await loadImage(point.path,set.controller.signal,22000);
        if(pending!==set){img.close?.();return false;}
        // Panorama textures are equirectangular. Keep image top at sphere north.
        const g=new T.SphereGeometry(2,128,80);
        g.scale(-1,1,1);
        const uv=g.attributes.uv;
        for(let i=0;i<uv.count;i++)uv.setY(i,1-uv.getY(i));
        g.userData.aerial=true;
        const mesh=imageMesh(g,img,0);
        mesh.rotation.y=-Math.PI/2;
        set.group.add(mesh);
      } else {
        set.group.rotation.set((point.levelPitch||0)*RAD,-point.heading*RAD,(point.levelRoll||0)*RAD,'YXZ');
        set.group.updateMatrixWorld(true);
        await Promise.all(base.map(async t=>{
          const img=await loadImage(point.path+t.path,set.controller.signal);
          if(pending!==set){img.close?.();return;}
          set.group.add(imageMesh(t.g,img,0));
        }));
      }
      if(pending!==set)return false;
      release(active);active=set;pending=null;
      scene.add(set.group);
      set.group.updateMatrixWorld(true);
      onStatus('ready');
      draw();updateQueue();
      return true;
    } catch (e) {
      if(pending!==set)return false;
      release(pending);pending=null;onStatus('error',e);
      return false;
    }
  }
  function clear(){
    cancelAnimationFrame(raf);raf=0;clearTimeout(focusTimer);
    release(pending);release(active);active=null;pending=null;
    renderer.clear();
  }
  const restore=()=>{if(active)resize();};
  canvas.addEventListener('webglcontextrestored',restore);
  function dispose() {
    canvas.removeEventListener('webglcontextrestored',restore);
    clear();
    descriptors.forEach(t=>t.g.dispose());
    renderer.dispose();renderer.forceContextLoss();
  }
  return {open,resize,view,clear,dispose,get camera(){return camera;}};
}
