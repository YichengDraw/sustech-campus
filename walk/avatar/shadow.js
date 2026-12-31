// One bounded draw for a continuous articulated silhouette and contacts.
// Project onto the local ground tangent without a shadow map or an extra pass.
const vertexShader=`
uniform vec2 slope;
uniform vec4 bounds;
varying vec2 at;
void main() {
  at=bounds.xy+position.xy*bounds.zw;
  vec3 point=vec3(at.x,dot(slope,at)+.02,at.y);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.);
}
`
const fragmentShader=`
varying vec2 at;
uniform vec4 edge[14];
uniform vec4 ground;
uniform float sun, bike;
uniform vec2 light;

float stroke(vec4 seg, float radius, float feather) {
  vec2 a=at-seg.xy, b=seg.zw;
  vec2 p=a-b*clamp(dot(a,b)/max(.00001,dot(b,b)),0.,1.);
  float r=radius+feather;
  return 1.-smoothstep(radius*radius,r*r,dot(p,p));
}
float wheel(float z) {
  vec2 p = at - vec2(0., z) - light*.335;
  float a=p.x*sign(light.x)/max(.084,abs(light.x));
  float d=length(vec2(a,p.y-light.y*a));
  return 1.-smoothstep(.014,.105,abs(.335-d));
}
void main() {
  float shade=0.;
  if (sun>.01) {
    shade=stroke(edge[0],.116,.109);
    shade=max(shade,stroke(edge[1],.073,.105));
    shade=max(shade,stroke(edge[2],.051,.084));
    shade=max(shade,stroke(edge[3],.041,.057));
    shade=max(shade,stroke(edge[4],.051,.084));
    shade=max(shade,stroke(edge[5],.041,.057));
    shade=max(shade,stroke(edge[6],.031,.088));
    shade=max(shade,stroke(edge[7],.031,.088));
    #ifdef FULL
      shade=max(shade,stroke(edge[8],.022,.068));
      shade=max(shade,stroke(edge[9],.022,.068));
      shade=max(shade,stroke(edge[10],.089,.105));
    #endif
    if(bike>.5) {
      shade=max(shade,.76*max(wheel(.534),wheel(-.534)));
      shade=max(shade,stroke(edge[11],.039,.093));
    }
  }
  float soft=1.-smoothstep(.0,.255,dot(at,at));
  float contactStrength=max(ground.x*stroke(edge[12],.026,ground.z),
                  ground.y*stroke(edge[13],.026,ground.w));
  float alpha=min(.712,contactStrength*.47+soft*.129+shade*sun*.378);
  gl_FragColor=vec4(.014,.019,.026,alpha);
  #include <colorspace_fragment>
}
`

export function footprint(T,root,level) {
  const edge=Array.from({length:14},()=>new T.Vector4())
  const ground=new T.Vector4(),bounds=new T.Vector4()
  const slope=new T.Vector2(),light=new T.Vector2()
  const uniforms={
    slope:{value:slope},bounds:{value:bounds},edge:{value:edge},
    ground:{value:ground},light:{value:light},sun:{value:1},bike:{value:0}
  }
  const geom=new T.PlaneGeometry(1,1)
  const mat=new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
    uniforms,vertexShader,fragmentShader,defines:level?{FULL:1}:{}
  })
  const mesh=new T.Mesh(geom,mat)
  mesh.frustumCulled=false
  root.add(mesh)
  const xs=new Float32Array(19),zs=new Float32Array(19)
  let left,right,front,rear
  function limb(slot,i,j) {
    edge[slot].set(xs[i],zs[i],xs[j]-xs[i],zs[j]-zs[i])
  }
  function update(p,bike,dx,dz,sun,grounded,yaw) {
    mesh.visible=grounded
    if(!grounded) return
    slope.set(dx,dz)
    uniforms.sun.value=sun
    uniforms.bike.value=+bike
    left=-.5
    right=.5
    front=bike?1:.5
    rear=-front
    if(sun>.01) {
      const c=Math.cos(yaw),s=Math.sin(yaw)
      const a=(c-s)*.52239,b=(c+s)*.52239
      const factor=1/Math.max(.64,1+dx*a+dz*b)
      light.set(a*factor,b*factor)
      for(let i=0;i<18;i++) {
        const v=p[i], height=v.y+(i===4?.114:0)-v.x*dx-v.z*dz
        const x=v.x+height*light.x,z=v.z+height*light.y
        xs[i]=x
        zs[i]=z
        left=Math.min(left,x-.23)
        right=Math.max(right,x+.23)
        rear=Math.min(rear,z-.23)
        front=Math.max(front,z+.23)
      }
      limb(0,0,3)
      limb(1,3,4)
      limb(2,11,12)
      limb(3,12,13)
      limb(4,14,15)
      limb(5,15,16)
      limb(6,5,level?6:7)
      limb(7,8,level?9:10)
      limb(8,6,7)
      limb(9,9,10)
      limb(10,5,8)
      if(bike) {
        edge[11].set(.335*light.x,-.534+.335*light.y,.34*light.x,1.067+.34*light.y)
        rear=Math.min(rear,-1+light.y*.43)
        front=Math.max(front,1+light.y*.43)
      }
    }
    if(bike) {
      edge[12].set(0,.462,.0,.144)
      edge[13].set(0,-.606,.0,.144)
      ground.set(1,1,.063,.063)
    } else {
      for(let j=0;j<2;j++) {
        const f=p[13+3*j]
        const y=Math.max(.0,f.y-(f.x*dx+f.z*dz)-.087)
        edge[j+12].set(f.x,f.z-.043,0,.187)
        ground.setComponent(j,1/(1+y*19))
        ground.setComponent(j+2,.096+y*.46)
        rear=Math.min(rear,f.z-.21)
        front=Math.max(front,f.z+.313)
      }
    }
    bounds.set((left+right)*.5,(rear+front)*.5,right-left,front-rear)
  }
  return {update,dispose(){
    mesh.removeFromParent()
    mat.dispose()
    geom.dispose()
  }}
}
