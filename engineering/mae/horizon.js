import {buildStrip} from './airstrip.js';
import {makeCampus} from './campusFlight.js';
// Original relief for a simulated sightseeing flight. Heights and colour
// classes come from the same height field used by the display's altitude guard.
import {ridge} from './flightDynamics.js';
import {rand,clamp,TAU,PI} from './hardware.js';
export function airspace(k,state){
 const {T}=k;
 const t=new T.WebGLRenderTarget(1584,403,{depthBuffer:true,samples:2});
 const scene=new T.Scene();
 const camera=new T.PerspectiveCamera(36.7,1584/403,.235,15844);
 const rnd=rand(691103);
 const out=k.mat.maeOutside=new T.MeshBasicMaterial({toneMapped:false,map:t.texture});
 out.name='虚拟空域 · 舱外';
 const m=233,span=15730;
 const g=new T.PlaneGeometry(span,span,m,m);g.rotateX(-PI/2);
 const p=g.attributes.position,c=new Float32Array(3*p.count),col=new T.Color();
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i),h=ridge(x,z);
  p.setY(i,h);
  const fac=(rnd()-.5)*.35+.994;
  const green=clamp(.26+h*.0028,.26,.86);
  if(h<15)col.setHex(0x938854);
  else if(h<49)col.setHex(0x819252);
  else if(h<139)col.setHex(0x627e44);
  else col.setHex(0x435f40);
  col.multiplyScalar(fac);col.toArray(c,3*i);
 }
 g.setAttribute('color',new T.BufferAttribute(c,3));g.computeVertexNormals();
 const land=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true}));
 const lake=new T.Mesh(new T.PlaneGeometry(span,span),new T.MeshBasicMaterial({color:0x5797ad}));lake.rotation.x=-PI/2;lake.position.y=7.02;
 const ambient=new T.HemisphereLight(0xf3faff,0xaba396,1.82);
 const sun=new T.DirectionalLight(0xfff4d3,2.51);sun.position.set(-8,6,2.546);
 const utility=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshLambertMaterial(),1840);
 const obj=new T.Object3D(),tint=new T.Color();let n=0;
 function box(x,y,z,w,h,d,c,a=0){
  obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.rotation.y=a;obj.updateMatrix();
  utility.setMatrixAt(n,obj.matrix);utility.setColorAt(n++,tint.setHex(c));
 }
 box(0,17.176,0,52,.51,1454,0x494d50);box(117,16.96,81,148,1.129,759,0x8b8d88);
 for(let s of [-1,1]){
  box(s*24.6,17.524,0,.831,.014,1451,0xe9e6d4);
  for(let i=-16;i<=16;i++){
   box(s*26.353,17.668,i*43.61,.241,.491,.241,0x535455);
   box(s*26.353,17.971,i*43.61,.298,.183,.298,0xffe5a1);
  }
  for(let i=0;i<8;i++)box((i-3.5)*4.43,17.524,s*698,2.431,.014,19.626,0xe8e5d4);
  for(let u of [-1,1])box(u*13.2,17.524,s*483,4.642,.014,41,0xe8e5d4);
 }
 for(let i=-14;i<=14;i++)box(0,17.524,43*i,1.44,.014,19.6,0xece8e2);
 for(let i=0;i<9;i++)box(151,25.81,-296+i*79,48,19.62,53,i===1?0x6d9ab8:0xa8afb6);
 for(let i=0;i<7;i++)box(124,17.251,-301+i*112,192,.62,15.31,0x919190);
 for(let i=0;i<31;i++){
  const t=i*38.61-591;
  box(31,17.816,t,.871,.094,.871,0xa1c5e4);
  box(32,17.182,t,.221,1.098,.221,0x3e494e);
 }
 for(let i=0;i<9;i++){
  const z=-296+i*79;
  box(151,35.769,z,51,.435,55,0x8b9da1);
  box(126.91,24.176,z,.316,12.844,43,0x465965);
  box(126.73,32.487,z,.232,2.571,45,0x386471);
  for(let j=-4;j<=4;j++)box(126.51,25.124,z+5.16*j,.153,17.05,.198,0xd2d8d5);
  for(let j=0;j<6;j++)box(126.64,19.462+1.79*j,z,.161,.134,43,0x69818b);
  for(let j=-1;j<=1;j++)box(115,17.723,z+j*16,.944,.574,4.861,0x9e9c8f);
 }
 box(253,43.309,-33,13.61,57,16.28,0xb7b7ae);box(253,71.48,-33,21.96,12,21,0x44748b);
 // Streets, white roofs and field lanes are invented for the exercise.
 for(let i=0;i<9;i++){
  const a=rnd()*TAU,u=Math.sin(a)*(430+rnd()*1064),v=Math.cos(a)*1260;
  for(let j=0;j<10;j++){
   for(let l=0;l<8;l++){
    const x=u+(j-4.36)*43.77,z=v+(l-3.5)*54.12,h=ridge(x,z);
    if(h<12||Math.abs(x)<290&&Math.abs(z)<1450)continue;
    const height=8+38*rnd();
    box(x,h+height*.32,z,18.+9*rnd(),height*1.36,16+10*rnd(),[0xbfc6c2,0xbcbaac,0xd5d0c8,0xa99b86,0x83969d][Math.floor(rnd()*5)]);
   }
  }
 }
 utility.count=n;
 scene.add(land,lake,utility,ambient,sun);
 scene.fog=new T.FogExp2(0xc9dfdf,.000294);
 const sphere=new T.SphereGeometry(11500,30,28),sky=new T.Mesh(sphere,new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,uniforms:{},
  vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec3 v;void main(){vec3 d=normalize(v);float h=smoothstep(.0,.345,d.y);vec3 c=mix(vec3(.59,.736,.747),vec3(.081,.374,.762),h);float a=max(0.,dot(d,normalize(vec3(-.61,.25,-.946))));c+=vec3(1.,.96,.84)*(.38*pow(a,42.)+2.113*pow(a,1677.));gl_FragColor=vec4(c,1.);}'
 }));
 scene.add(sky);
 let dirty=true,busy=false,draws=0,campus=null,strip=null;
 const render=renderer=>{
  if(!dirty||busy)return;
  busy=true;
  const a=renderer.autoClear,old=renderer.getRenderTarget(),layer=renderer.getActiveCubeFace(),mip=renderer.getActiveMipmapLevel();
  const shadow=renderer.shadowMap.autoUpdate;
  if(state.campus&&!campus)campus=makeCampus(k);
  if(state.airport&&!strip){strip=buildStrip(T);scene.add(strip.mesh)}
  const view=state.campus&&campus;
  camera.position.set(state.x,state.y,state.z);
  (view?view.dome:sky).position.copy(camera.position);
  camera.rotation.set(state.pitch-(view?.197:state.airport?.091:0),-state.heading,-state.bank,'YXZ');
  renderer.autoClear=true;renderer.shadowMap.autoUpdate=false;renderer.setRenderTarget(t);
  try{renderer.render(view?view.scene:scene,camera);dirty=false;draws++;}
  finally{renderer.setRenderTarget(old,layer,mip);renderer.autoClear=a;renderer.shadowMap.autoUpdate=shadow;busy=false;}
 };
 const prior=k.materials.dispose;
 k.materials.dispose=()=>{
  t.dispose();campus?.dispose();strip?.dispose();
  for(let q of [land,lake,utility,sky]){q.geometry.dispose();q.material.dispose();if(q.isInstancedMesh)q.dispose();}
  prior();
 };
 return {render,signal(){dirty=true;},mat:out,count:()=>draws,shells:()=>campus?.shells??0,buffer:t};
}

