// 201. Diffuse return from the LED wall, cool window light grazing the aisle,
// and the selective houselight cut synchronized with the short projection.
const returnLight=`
 vec2 hallDelta=vCWorld.xz+vec2(213.09,89.09);
 vec3 hp=vec3(dot(hallDelta,vec2(.74939964928,.66211793938)),vCWorld.y-hallGround,dot(hallDelta,vec2(-.66211793938,.74939964928)));
 vec3 hn=vec3(dot(cN.xz,vec2(.74939964928,.66211793938)),cN.y,dot(cN.xz,vec2(-.66211793938,.74939964928)));
 vec3 ht=vec3(10.548,7.3025,17.684)-hp;
 // Fit a solid-angle ellipse to the near field of a 10.36 x 3.24 m LED wall.
 // The nearest horizontal/vertical spot moves towards the border as it is approached.
 ht.xy-=clamp(ht.xy*.832,vec2(-4.71,-1.29),vec2(4.71,1.29));
 float hd2=dot(ht,ht)+.29;
 float face=dot(ht,hn)*inversesqrt(hd2);
 float hPanel=(.044+.91*max(0.,face))*(.85+.15*max(0.,-ht.z*inversesqrt(hd2)))*9.67/(9.67+hd2);
 float glassAt=hp.z>35.976?23.032+.06191*(hp.z-35.976):11.766+.28522*(hp.z+3.523);
 float dPane=max(glassAt-hp.x,0.);
 float wing=(1.-cNight)*(.41+.49*hemi)*(.3+.7*max(0.,hn.x))*5.6/(5.6+dPane*dPane);
 vec3 due=mix(vec3(.811,.843,.899),vec3(.49,.552,.639),hallShow);
 due=mix(due,vec3(1.),smoothstep(14.,21.,hp.x)*.417);
 totalEmissiveRadiance*=due;
 totalEmissiveRadiance+=diffuseColor.rgb*vis*(vec3(.285,.372,.471)*wing+vec3(.108,.276,.467)*hPanel*(.881+.33*hallShow));
 reflectedLight.indirectDiffuse*=mix(vec3(1.),due,.37);
`;
export function forumLight(k){
 if(k.rawBake||!k.bakedTextures)return;
 const dim=k.north.program.dim={value:0},ground={value:k.ground};
 for(const b of k.batches.values()){
  if(b.zone!=='forum'||b.dynamic)continue;
  const old=k.mm[b.mat];
  if(!old?.isMeshStandardMaterial||old.transparent||['sign','line','lamp','leaf','litbooks','lawn'].includes(b.mat))continue;
  b.mat='forum_'+b.mat;
  if(k.mm[b.mat])continue;
  const m=k.mm[b.mat]=old.clone();
  m.onBeforeCompile=(s,r)=>{
   old.onBeforeCompile(s,r);
   s.uniforms.hallShow=dim;s.uniforms.hallGround=ground;
   s.fragmentShader='uniform float hallShow,hallGround;\n'+s.fragmentShader.replace('vec3 totalDiffuse =',returnLight+'\nvec3 totalDiffuse =');
  };
  m.customProgramCacheKey=()=>old.customProgramCacheKey()+'-201-field';
 }
 k.updaters.push(dt=>{
  const delta=Number(k.north.program.run)-dim.value;
  if(Math.abs(delta)>.0002)dim.value+=delta*(1-Math.exp(-dt*2.84));
 });
}
