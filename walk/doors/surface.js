// The sign, pull rods and glazing sample one local reflection. The pane is
// genuinely transparent, so people can see the reading room while it opens.
const vertexShader=/*glsl*/`
  uniform vec3 swing;
  #ifdef GLAZING
    uniform vec2 portraitGain;
    varying vec3 image;
  #endif
  attribute vec2 part;
  attribute vec3 albedo;
  varying vec3 p,n,tint;
  varying vec2 st;
  flat varying int style;
  void main(){
    float pivot=swing.x*part.x;
    float s=-swing.y*part.x, c=mix(1.,swing.z,abs(part.x));
    mat2 hinge=mat2(c,s,-s,c);
    #ifdef GLAZING
      float gain=part.x<0.?portraitGain.x:portraitGain.y;
      float centreU=.5+(abs(swing.y)<.0001?0.:.25*part.x);
      float u=.5+position.x*(.5/swing.x);
      image=vec3(gain>0.?centreU*2.-u:u,position.y/2.65,abs(gain));
    #endif
    vec3 here=position;
    here.xz=hinge*(here.xz-vec2(pivot,0.))+vec2(pivot,0.);
    vec4 world=modelMatrix*vec4(here,1.);
    p=world.xyz;
    vec3 dir=normal;
    dir.xz=hinge*dir.xz;
    n=mat3(modelMatrix)*dir;
    st=uv;tint=albedo;style=int(part.y+.5);
    gl_Position=projectionMatrix*viewMatrix*world;
  }
`
const fragmentShader=/*glsl*/`
  uniform sampler2D probe,letters;
  #ifdef GLAZING
    uniform sampler2D portrait;
    varying vec3 image;
  #endif
  uniform vec3 centre,room;
  uniform float ready,signs,activeDoor;
  varying vec3 p,n,tint;
  varying vec2 st;
  flat varying int style;
  vec3 sampleRoom(vec3 ray,float lod){
    vec3 extent=vec3(room.x,ray.y>.0?room.y:1.36,room.z);
    vec3 delta=p-centre;
    vec3 hits=(extent-sign(ray)*delta)/max(abs(ray),vec3(.0001));
    float time=max(.1,min(hits.x,min(hits.y,hits.z)));
    vec3 d=normalize(delta+time*ray);
    vec2 uv=vec2(atan(d.x,d.z)*.159154943+.5,.5-asin(clamp(d.y,-1.,1.))*.318309886);
    vec3 hall=textureLod(probe,uv,lod).rgb;
    vec3 fallback=mix(vec3(.057,.068,.063),vec3(.35,.46,.57),smoothstep(-.14,.48,d.y));
    return mix(fallback,hall,ready);
  }
  void main(){
    vec3 v=normalize(cameraPosition-p);
    vec3 normal=normalize(n)*(gl_FrontFacing?1.:-1.);
    float f=pow(1.-clamp(dot(v,normal),0.,1.),5.);
    vec3 r=reflect(-v,normal);
    float alpha=1.;
    vec3 c;
    #ifdef GLAZING
      float border=min(min(st.x,1.-st.x),min(st.y,1.-st.y)*1.9);
      float edge=1.-smoothstep(.0,.024,border);
      float warp=.002*sin(7.*st.y+2.*st.x)+.004*edge;
      vec3 glow=sampleRoom(normalize(r+vec3(warp*.7,warp,0.)),.65);
      if(image.z>.001){
        vec4 actor=texture2D(portrait,image.xy);
        glow+=image.z*(actor.rgb-actor.a*glow);
      }
      float film=clamp(.115+.69*f+.35*edge,.0,.94);
      alpha=film+.104;
      c=(glow*film+.104*vec3(.058,.114,.13))/alpha;
      c*=vec3(.847,.957,.96);
    #else
      vec3 env=sampleRoom(r,style==1?2.1:3.85);
      vec3 light=mix(vec3(.201,.178,.154),vec3(.47,.51,.56),.5+.5*normal.y);
      c=tint*light;
      if(style<2){
        // Fine circumferential brush marks disappear at a subpixel scale.
        float y=p.y+.0004*sin(11.7*st.x);
        float brush=sin(y*2459.)*(1.-smoothstep(.00045,.00173,fwidth(y)));
        float lobe=pow(max(.0,dot(r,normalize(vec3(.21,.46,.71)))),36.);
        vec3 silver=env*(.72+tint*.72)+vec3(.87,.82,.71)*(.31*lobe);
        c=mix(c,silver,style==1?.71+.23*f:.34+.36*f);
        c*=.976+.052*brush+.023*sin(34.5*p.y);
        c+=vec3(.094,.09,.076)*smoothstep(.32,.98,r.y);
      }else if(style==3){
        c=tint*.81;
      }else if(style==4){
        vec3 paint=texture2D(letters,st).rgb;
        c=mix(c,paint*(.73+.25*env)+env*.063,signs);
      }else if(style==5){
        c=mix(vec3(.32,.57,.50),vec3(.059,.98,.62),activeDoor);
      }
      c=mix(c,vec3(.544,.688,.769),.12*smoothstep(22.,83.,length(cameraPosition-p)));
    #endif
    gl_FragColor=vec4(c,min(1.,alpha));
    #include <colorspace_fragment>
  }
`
export function finish(T,spec,letters,signs){
  const lynn=spec.id==='lynn'
  const uniforms={
    swing:{value:new T.Vector3(spec.half,0,1)},activeDoor:{value:0},
    centre:{value:new T.Vector3(spec.x-(lynn?.354:0),spec.y+1.39,spec.z+(lynn?0:.354))},
    room:{value:lynn?new T.Vector3(12.,2.26,7.41):new T.Vector3(9.71,3.23,13.)},
    portraitGain:{value:new T.Vector2()},portrait:{value:null},
    letters,signs,probe:{value:null},ready:{value:0}
  }
  return {uniforms,materials:[false,true].map(panel=>new T.ShaderMaterial({
    vertexShader,fragmentShader,uniforms,side:T.DoubleSide,transparent:panel,
    depthWrite:!panel,forceSinglePass:true,defines:panel?{GLAZING:1}:{}
  }))}
}
