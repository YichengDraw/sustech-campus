// A room may have several two-way control plates. The fixed light map separates
// daylight from ceiling fixtures. Its reflected light fades with those fixtures.
// Circuits preserve low stair markers, projection screens and exit luminaires.
const levels=[1,.203,0],modes=['全场照明','投影照明','关闭顶灯'];
const code=`
 uniform float scDimming;
 uniform vec4 scSwitchAxes[SC_ROOMS];
 uniform vec4 scSwitchLimits[SC_ROOMS];
 uniform vec3 scSwitchLevels[SC_ROOMS];
 uniform vec4 scDisplays[SC_ROOMS];
 uniform vec3 scDisplayRGB[SC_ROOMS];
 float scPowerAt(vec3 p,vec3 normal,float hardware,out vec3 reflected){
   reflected=vec3(0.);
   if(scDimming<.5)return 1.;
   float gain=1.;
   for(int i=0;i<SC_ROOMS;i++){
      vec4 frame=scSwitchAxes[i],limit=scSwitchLimits[i];
      vec3 mode=scSwitchLevels[i];
      if(mode.x>.999||p.y<limit.z-.105||p.y>limit.w+.103)continue;
      if(hardware>.5&&p.y<mode.z)continue;
      vec2 d=p.xz-frame.xy;
      float u=d.x*frame.z-d.y*frame.w,v=d.x*frame.w+d.y*frame.z;
      float edge=max(max(-v,v-limit.y),abs(u)-(limit.x+mode.y*v));
      edge=max(edge,max(limit.z-p.y,p.y-limit.w));
      float aperture=1.-smoothstep(.012,.103,edge);
      gain=min(gain,mix(1.,mode.x,aperture));
      if(hardware<.5&&aperture>.01){
         // Diffuse reflection of the projection screen, evaluated as a rectangular
         // area source with the measured mean colour of the displayed slide.
         vec4 panel=scDisplays[i];
         if(abs(panel.w)>.01){
            vec3 toScreen=panel.xyz-p;
            float side=-dot(toScreen.xz,frame.wz)*sign(panel.w);
            float w2=panel.w*panel.w;
            float range=dot(toScreen,toScreen);
            float light=.532*w2/(.584*w2+range);
            float cosine=dot(toScreen,normal)*inversesqrt(range+.1);
            float direct=.017+.983*max(.0,cosine)*smoothstep(.0,.68,side);
            reflected+=scDisplayRGB[i]*(light*direct*aperture*(1.-mode.x));
         }
      }
   }
   return gain;
 }
`;
function plate(k,control,point,angle){
 const [x,y,z]=point,c=Math.cos(angle),s=Math.sin(angle);
 const f=k.axis(x-c*.15,z+s*.15,x+c*.15,z-s*.15);
 const sensors=k.out.interact;
 const label=()=>control.name+' · '+modes[(control.mode+1)%levels.length];
 k.zone(control.name+' · 灯控面板',x,z,Math.hypot(control.name.startsWith('1142')?27.9:/^(C1038|P1078|M1001)/.test(control.name)?18.6:control.name.startsWith('E31')?17.7:12,Math.max(0,y-18)),zone=>{
   if(control.name.startsWith('1142')&&y>1.5){
     f.box('seatBase',.15,y,.004,.257,.169,.022,0x111824);
     f.box('trim',.15,y,.013,.251,.163,.008,0x3a3b3f);
     const label=k.materials.sticker('1142灯光',256,154,(c,w,h)=>{
       c.fillStyle='#101821';c.fillRect(0,0,w,h);
       c.fillStyle='#24426c';c.fillRect(13,13,w-26,h-26);
       c.fillStyle='#f4f1e7';c.font='bold 18px sans-serif';
       c.fillText('1142     灯光控制',32,42);
       for(let j=0;j<3;j++){
         c.fillStyle='#325385';c.fillRect(28+68*j,54,61,55);
         c.fillStyle='#c9dcff';c.textAlign='center';c.fillText(['全场','投影','关闭'][j],59+68*j,88);
       }
     });
     f.side('sign',.038,.262,y-.067,y+.067,.0174,0xffffff,label);
     const led=new k.T.Group();
     zone.add(led);k.under(led,()=>f.box('beacon',.15,y-.035,.0184,.048,.0038,.0024,0x8ffbdc));
     control.onMode.push(i=>led.position.set((i-1)*.0595*c,0,-(i-1)*.0595*s));
     control.onMode.at(-1)(0);
     return
   }
   f.box('trim',.15,y,.001,.197,.126,.018,0x75797a);
   f.box('inside',.15,y,.013,.191,.122,.012,0xe8e8e5);
   f.box('inside',.15,y,.022,.166,.091,.008,0x34393c);
   for(let i=0;i<3;i++){
     const u=.15+(i-1)*.055;
     f.box('inside',u,y,.028,.052,.087,.008,0xdcdbd6);
     f.box('inside',u,y-.029,.033,.018+(2-i)*.008,.0016,.0024,0x888882)
   }
   const indicator=new k.T.Group();
   zone.add(indicator);
   k.under(indicator,()=>f.box('beacon',.15,y+.021,.033,.017,.004,.0024,0x80c6df));
   control.onMode.push(index=>indicator.position.set((index-1)*.055*c,0,-(index-1)*.055*s));
   control.onMode.at(-1)(0)
 });
 const button=f.at(.15,y,.048);
 k.interact(button,label,control.toggle,2.174);
 const item=sensors[sensors.length-1];
 control.buttons.push({pos:item.pos,normal:k.worldYaw(angle)})
}
export function switches(k,rooms){
 const {T}=k,axes=[],limits=[],states=[],displays=[],tints=[];
 const orientation={p:(x,z)=>[x,z],a:0};
 const controls=rooms.map(({name,range,space=orientation,buttons,slope=0,beam,display})=>{
   const [x0,z0,x1,z1,y,h]=range;
   const control={name,mode:0,power:1,buttons:[],onMode:[],version:-1};
   const led=new T.Vector4(0,0,0,0);
   if(display){
      const [u,y,v,width,texture='projector']=display;
      const [x,z]=space.p(u,v);
      led.set(x,y,z,width);control.screen=k.mat[texture]?.map
   }
   displays.push(led);tints.push(new T.Vector3(.115,.161,.183));
   control.toggle=()=>{
      control.mode=(control.mode+1)%levels.length;
      for(const fn of control.onMode)fn(control.mode);
      return name+' · '+modes[control.mode]
   };
   const a=space.a;
   axes.push(new T.Vector4(...space.p((x0+x1)*.5,z0),Math.cos(a),Math.sin(a)));
   limits.push(new T.Vector4((x1-x0)*.5,z1-z0,y,h));
   states.push(new T.Vector3(1,slope,beam??(y+Math.max(1.961,(h-y)*.633))));
   for(let [x,y,z,turn=0]of buttons){
     const [u,v]=space.p(x,z);
     plate(k,control,[u,y,v],a+turn)
   }
   return control
 });
 const dim={value:0};
 let sampler;
 function sample(tex,rgb){
    if(!sampler){
       const sheet=document.createElement('canvas');
       sheet.width=24;sheet.height=14;
       sampler=sheet.getContext('2d',{willReadFrequently:true})
    }
    // Only read the local presentation canvas when a slide changes.
    sampler.drawImage(tex.image,0,0,24,14);
    const c=sampler.getImageData(0,0,24,14).data;
    const sum=[0,0,0];
    for(let i=0;i<c.length;i+=4)for(let j=0;j<3;j++)sum[j]+=(c[i+j]/255)**2.2;
    const colour=sum.map(x=>x/336);
    const gain=.461/(.276+Math.max(...colour));
    rgb.set(...colour.map(v=>.011+gain*v))
 }
 // The four direct points in the medical auditoria used to stand in for the
 // entire room. Keep their real luminaires in the separated indoor bake.
 const group=k.group;
 group.updateMatrixWorld(true);
 const inverse=group.matrixWorld.clone().invert();
 for(const light of k.out.lights||[]){
    const p=new T.Vector3(light.x,light.y,light.z).applyMatrix4(inverse);
    for(let i=0;i<axes.length;i++){
       const a=axes[i],r=limits[i],dx=p.x-a.x,dz=p.z-a.y;
       const x=dx*a.z-dz*a.w,z=dx*a.w+dz*a.z;
       if(z>=0&&z<=r.y&&p.y>r.z&&p.y<r.w&&Math.abs(x)<=r.x+states[i].y*z)light.baked=true
    }
 }
 k.out.lightingGroups=controls;
 k.circuit={
   code:'#define SC_ROOMS '+rooms.length+'\n'+code,
   uniforms:{scDimming:dim,scSwitchAxes:{value:axes},scSwitchLimits:{value:limits},scSwitchLevels:{value:states},scDisplays:{value:displays},scDisplayRGB:{value:tints}},
   update(dt){
      const t=1-Math.exp(-17.8*dt);
      dim.value=0;let changed=false;
      for(let i=0;i<controls.length;i++){
         const control=controls[i];
         const target=levels[control.mode],value=control.power+(target-control.power)*t;
         if(value!==control.power)changed=true;
         states[i].x=control.power=Math.abs(value-target)<.0005?target:value;
         if(control.power<.999){
           dim.value=1;
           if(control.screen&&control.screen.version!==control.version){
             sample(control.screen,tints[i]);
             control.version=control.screen.version
           }
         }
      }
      if(changed)k.circuit.invalidate?.()
   }
 };
 // The kit is captured by value in oriented room wrappers. Install this hook on
 // the shared output, so every wrapper and both entry doors see the same state.
 k.out.updateLighting=k.circuit.update
}
