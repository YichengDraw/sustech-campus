// Three concentric shafts. Coordinates and layer separation are metres.
// The clock already in the training room is an interpretation of its fit-out.
const TAU=Math.PI*2;
export function timepiece({T,canvas,map,lightMaterial,mediaMesh,mediaTicks,materials,climate,D,world}){
 const x=-31.414,y=11.746,z=-20.305,R=.216;
 const clock=new T.Group(),pivot=world([x,y,z]);
 const material=(name,color,roughness,metalness,key='inside',extra={})=>{
  const m=new T.MeshStandardMaterial({name,color,roughness,metalness,...extra});
  materials.add(m);lightMaterial(m,key,.314,.328);return m
 }
 // The cream paper is slightly recessed. The outer band has indices
 // for every second and short half-second ticks, with thicker hours.
 const ctx=canvas(1536,1536);
 if(ctx){
   const m=ctx.createRadialGradient(841,662,46,768,768,768);
   m.addColorStop(0,'#fffef7');m.addColorStop(.853,'#f9f7ee');m.addColorStop(.945,'#f6f4ea');m.addColorStop(.986,'#d6d2be');m.addColorStop(1,'#a39d8d');
   ctx.fillStyle=m;ctx.fillRect(0,0,1536,1536);
   ctx.translate(768,768);
   const disc=(r,w,c)=>{ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()};
   disc(703.6,1.8,'#b2aea4');disc(486,1.5,'#e4e0d8');
   for(let j=0;j<120;j++){
     let h=j%10===0,f=j%2===0;
     ctx.save();ctx.rotate(TAU*j/120);
     ctx.fillStyle=h?'#172027':f?'#333637':'#847f75';
     const w=h?19:f?7:3;ctx.fillRect(-w/2,-716,w,h?84:f?46:16);
     ctx.restore()
   }
   ctx.fillStyle='#22292c';ctx.font='500 128px "Liberation Sans","Arial",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
   for(let j=1;j<=12;j++)ctx.fillText(String(j),555*Math.sin(TAU*j/12),-555*Math.cos(TAU*j/12)+4);
   disc(36,1.8,'#989382');
 }
 let faceMat=material('G309 · 乳白烤漆',0xfffefb,.676,.02,'inside',{map:map(ctx)});
 const face=mediaMesh(new T.CircleGeometry(R,156),faceMat,[x,y,z],'G309 · 挂钟');
 face.rotation.y=Math.PI;face.add(clock);
 const handDir={value:[new T.Vector2(),new T.Vector2(),new T.Vector2()]},wrap=faceMat.onBeforeCompile,ck=faceMat.customProgramCacheKey.bind(faceMat)();
 faceMat.customProgramCacheKey=()=>ck+'clock-v2';
 faceMat.onBeforeCompile=function(s,r){
  wrap.call(this,s,r);
  s.uniforms.handDir=handDir;
  s.fragmentShader=`
   uniform vec2 handDir[3];
   float handShadow(vec2 p,vec2 dir,float length1,float width1,float h,float end1){
    vec2 v=dir*clamp(dot(p,dir),-end1,length1);
    float d=length(v-p)-width1;
    float pen=.001+h*.205;
    float low=1.-smoothstep(-pen,pen,d);
    return 1.-(.49/(1.+h*49.))*low;
   }
  `+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
    vec2 tP=(vMapUv-.5)*.432;
    vec2 fall=vec2(.383,.743);
    float ambientArm=handShadow(tP+fall*.005,handDir[0],.119,.0061,.005,.024)*
         handShadow(tP+fall*.009,handDir[1],.176,.0037,.009,.023)*
         handShadow(tP+fall*.013,handDir[2],.197,.0014,.013,.047);
    float innerShadow=smoothstep(.188,.216,length(tP+vec2(.004,-.006)));
    diffuseColor.rgb*=ambientArm*(1.-.363*innerShadow);
  `)
 };
 const rolled=material('G309 · 缎面铝',0xcaccc5,.25,.68,'latch'),
  enamel=material('G309 · 灰蓝表框',0x304044,.337,.383,'latch'),
  carbon=material('G309 · 黑色指针',0x20282d,.391,.24),
  shell=material('G309 · 压边',0x343634,.45,.31),
  orange=material('G309 · 朱红秒针',0xd13416,.329,.219),
  brass=material('G309 · 轴套',0xdcb984,.252,.642,'latch');
 const add=(par,name,geo,m,d=0)=>{
   const g=new T.Mesh(geo,m);g.position.z=d;g.receiveShadow=true;g.name='G309 · '+name;par.add(g);return g
 };
 const turn=(par,name,profile,m,segments=144)=>{
   const coords=profile.map(([r,z])=>new T.Vector2(r,z)),g=new T.LatheGeometry(coords,segments);g.rotateX(Math.PI/2);
   return add(par,name,g,m);
 };
 turn(clock,'外框',[[.213,-.002],[.229,-.044],[.231,-.041],[.233,-.035],[.233,.014],[.232,.022],[.23,.024],[.226,.027],[.222,.027],[.218,.026],[.217,.024],[.217,.016],[.216,-.002],[.213,-.002]],enamel);
 turn(clock,'拉丝铝圈',[[.2288,.025],[.227,.027],[.2263,.0277],[.224,.0277],[.223,.0272],[.222,.026]],rolled);
 turn(clock,'内衬',[[.216,.024],[.215,.024],[.214,.019],[.213,.012],[.213,-.001]],shell);
 turn(clock,'玻璃封边',[[.218,.0245],[.216,.025],[.215,.0248],[.214,.024]],rolled);
 // A shallow meniscus captures the window on the opposing wall at
 // glancing angles. Oblique reflection rises from the glass/air boundary.
 const glass=material('G309 · 表镜',0xf8fcff,.116,.012,'latch',{transparent:true,opacity:.067,depthWrite:false,forceSinglePass:true});
 const gl=glass.onBeforeCompile,gk=glass.customProgramCacheKey();
 glass.customProgramCacheKey=()=>gk+'clock-glass2';
 glass.onBeforeCompile=function(s,r){
   gl.call(this,s,r);
   s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    float mGlass=pow(1.-clamp(dot(normal,normalize(vViewPosition)),.0,1.),5.);
    diffuseColor.a=clamp(.056+.934*mGlass+.123*max(max(outgoingLight.r,outgoingLight.g),outgoingLight.b),.052,.92);
    #include <opaque_fragment>`)
 };
 turn(clock,'弧面玻璃',Array.from({length:18},(_,i)=>{let r=.215*(1-i/17);return [r,.0273-.0083*(r/.215)**2]}),glass);
 function disk(parent,name,m,r,d,w=0.001,off=0){
   const p=new T.CylinderGeometry(r,r,w,48);p.rotateX(Math.PI/2);let a=add(parent,name,p,m,d);a.position.y=off;return a
 }
 const hands=[];
 for(let [index,[radius,width,tail,z0]] of [[.12,.014,.025,.005],[.177,.009,.024,.009],[.198,.00285,.058,.013]].entries()){
   let shaft=new T.Group();clock.add(shaft);shaft.position.z=z0;hands.push(shaft);
   let shape=new T.Shape(),w=width/2;
   shape.moveTo(-w,-tail);shape.lineTo(w,-tail);shape.lineTo(w,radius*.76);shape.lineTo(w*.71,radius);shape.lineTo(-w*.71,radius);shape.lineTo(-w,radius*.76);shape.closePath();
   let g=new T.ExtrudeGeometry(shape,{depth:.00096,bevelSize:.00026,bevelThickness:.00025,bevelSegments:2,steps:1});
   add(shaft,['时针','分针','秒针'][index],g,index===2?orange:carbon);
   disk(shaft,'铆眼',index===2?orange:carbon,.0114-.0012*index,.00024,.0027);
   if(index===2)disk(shaft,'秒针配重',orange,.0065,.0002,.0014,-.05)
 }
 disk(clock,'表芯',brass,.0061,.0165,.0021);disk(clock,'端帽',orange,.0043,.0178,.0011);
 const dial=D.libraryTime={pivot,face,hands,override:null,motions:0};
 let last=-1;
 mediaTicks.push(()=>{
    const now=dial.override??((climate?.hour??14.33)*3600);
    if(last===now)return;last=now;dial.motions++;
    const whole=Math.floor(now),f=now-whole;
    // The seconds train steps on the pulse. A light overshoot settles
    // against the stop in the first fraction of a second.
    const second=f>.245?whole:whole-Math.exp(-f*23.7)*(Math.cos(37*f)+.641*Math.sin(37*f));
    for(let i=0;i<3;i++){
       const a=TAU*(i===2?second:now)/[43200,3600,60][i];
       hands[i].rotation.z=-a;handDir.value[i].set(Math.sin(a),Math.cos(a))
    }
 })
}
