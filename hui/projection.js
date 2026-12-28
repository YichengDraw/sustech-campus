// The fabric motor is a short electromechanical sound routed through the
// existing campus output. Reversing the switch interrupts the first run.
import * as T from 'three';
import {D} from '../src/base.js';
export function screenMotor(){
 let active;
 return function wind(travel,lower){
  const {context:c,tap,enabled}=D.sound||{};
  if(!enabled||!tap||!c||c.state!=='running')return;
  const t=c.currentTime;
  if(active){
   active.gain.cancelScheduledValues(t);
   active.gain.setTargetAtTime(0,t,.009);
   active=null;
  }
  const duration=travel/.559;
  if(duration<.015)return;
  const sum=active=c.createGain();
  sum.gain.setValueAtTime(0,t);sum.gain.linearRampToValueAtTime(.0083,t+.039);
  sum.gain.setValueAtTime(.0083,t+duration);sum.gain.linearRampToValueAtTime(0,t+duration+.089);
  sum.connect(tap);
  const root=lower?94:108;
  for(const [order,gain] of [[1,.64],[2,.47],[3.01,.26],[5.989,.19],[13.228,.078]]){
   const a=c.createOscillator(),g=c.createGain();g.gain.value=gain;
   a.connect(g);g.connect(sum);
   a.frequency.setValueAtTime(root*order*.66,t);a.frequency.linearRampToValueAtTime(root*order,t+.081);
   a.frequency.linearRampToValueAtTime(root*order*1.026,t+duration);
   a.frequency.exponentialRampToValueAtTime(root*order*.59,t+duration+.066);
   a.start(t);a.stop(t+duration+.092);
   a.onended=()=>{a.disconnect();g.disconnect();if(order===13.228){sum.disconnect();if(active===sum)active=null;}};
  }
 };
}
// A homogeneous low-density beam. We clip the camera ray against the six
// sides of the rectangular frustum and use the length of that segment.
// The transmittance and light strength are estimates from the room images.
const vertex=`
 uniform mat4 invBeam;
 varying vec3 beamPos;
 varying vec3 beamEye;
 void main(){
  beamPos=position;
  beamEye=(invBeam*vec4(cameraPosition,1.)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`;
const fragment=`
 uniform float light,aspect;
 uniform vec4 slope;
 varying vec3 beamPos;
 varying vec3 beamEye;
 void halfSpace(float atEye,float velocity,inout float t0,inout float t1){
  float t=-atEye/(abs(velocity)<.0000001?.0000001:velocity);
  if(velocity>0.)t0=max(t0,t);
  else t1=min(t1,t);
 }
 void main(){
  vec3 u=beamEye,d=normalize(beamPos-u);
  float t0=0.,t1=48.;
  float w=.034+u.z*slope.x,h=.025+u.z*slope.y;
  vec2 r=u.xy-u.z*slope.zw,s=d.xy-d.z*slope.zw;
  halfSpace(w-r.x,d.z*slope.x-s.x,t0,t1);
  halfSpace(w+r.x,d.z*slope.x+s.x,t0,t1);
  halfSpace(h-r.y,d.z*slope.y-s.y,t0,t1);
  halfSpace(h+r.y,d.z*slope.y+s.y,t0,t1);
  halfSpace(u.z,d.z,t0,t1);
  halfSpace(aspect-u.z,-d.z,t0,t1);
  if(t1<=t0||t0>.0001&&!gl_FrontFacing||t0<=.0001&&gl_FrontFacing)discard;
  float a=max(.0,u.z+t0*d.z),b=max(.0,u.z+t1*d.z);
  float path=(t1-t0)/((.907+a)*(.907+b));
  float phase=.023+.063*pow(max(0.,-d.z),7.);
  gl_FragColor=vec4(vec3(.802,.913,1.)*light*phase*path,1.);
 }`;
export function beam(q,x,y,z){
 if(q.k.rawBake)return;
 const data=q.k.presenters?.[q.type];if(!data)return;
 const {w,h,edge,top}=data;
 const depth=z-edge-.048,dX=-x,dY=top-y-h/2;
 if(depth<1)return;
 const vertices=[];
 for(const f of [0,1])for(const [sx,sy] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
  vertices.push(f*dX+sx*(f?w/2:.034),f*dY+sy*(f?h/2:.025),f*depth);
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
 g.setIndex([0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7]);
 const uniforms={invBeam:{value:new T.Matrix4()},slope:{value:new T.Vector4((w/2-.034)/depth,(h/2-.025)/depth,dX/depth,dY/depth)},aspect:{value:depth},light:{value:1}};
 const m=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,uniforms,blending:T.AdditiveBlending,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true});
 const o=new T.Mesh(g,m);o.name='放映光路';o.renderOrder=4;
 o.position.fromArray(q.pt(x,y,z));o.rotation.y=q.a+Math.PI;
 // The beam's local x axis reverses together with its z axis.
 for(let i=4;i<8;i++)g.attributes.position.setX(i,g.attributes.position.getX(i)+2*x);
 uniforms.slope.value.z=x/depth;
 q.k.getZone().add(o);
 o.onBeforeRender=()=>{uniforms.invBeam.value.copy(o.matrixWorld).invert();};
 q.k.updaters.push(()=>{
  uniforms.light.value=data.power()*(1-.817*(q.intensity??1));
  o.visible=uniforms.light.value>.013;
 });
}
