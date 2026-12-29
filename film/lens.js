// Physical sensor 36×20.25 mm, focal lengths recovered from vertical angle.
// Integrate HDR samples before tone mapping. Spatial, temporal and aperture
// strata are different permutations so the shutter does not pull focus.
const PI=Math.PI, TAU=PI*2;
const params=value=>({value});
const grade=`
varying vec2 vUv;
uniform highp sampler2D rawFrame,lettering;
uniform vec2 pitch;
uniform vec3 balance;
uniform float inverseCount,printGain,contrast,silver,grit,stamp,overlay,fade,seed;
float Y(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
float hash(vec2 p){
 vec3 a=fract(p.xyx*vec3(.1031,.11369,.13787)); a+=dot(a,a.yzx+19.19);return fract((a.x+a.y)*a.z);
}
vec3 filmAt(vec2 st){
 vec3 c=max(texture2D(rawFrame,st).rgb*inverseCount,vec3(0.));
 return c;
}
// A physical radius on the 36 mm sensor subtends the same fraction of
// the frame when we print at 2K or 4K. A dilute warm lobe broadens only
// intense specular edges. The two lobes use the final integrated negative.
vec3 diffusion(vec2 st,float r){
 float lod=max(0.,log2(r/pitch.x));
 vec2 u=vec2(1.,pitch.y/pitch.x)*r;
 vec3 c=textureLod(rawFrame,st,lod).rgb*.292;
 const vec2 a=vec2(.597,.195),b=vec2(-.195,.597);
 c+=.177*(textureLod(rawFrame,st+u*a,lod).rgb+textureLod(rawFrame,st-u*a,lod).rgb+
        textureLod(rawFrame,st+u*b,lod).rgb+textureLod(rawFrame,st-u*b,lod).rgb);
 return max(c*inverseCount,vec3(0.));
}
void main(){
 vec2 st=vUv;
 vec3 a=filmAt(st);
 vec3 b=filmAt(st+vec2(pitch.x,0.))+filmAt(st-vec2(pitch.x,0.))+filmAt(st+vec2(0.,pitch.y))+filmAt(st-vec2(0.,pitch.y));
 float y=Y(a);
 // Small-radius acutance, compressed where the negative turns bright.
 vec3 sharpen=clamp(a-b*.25, -min(.16*a,vec3(.12)),min(.18*a,vec3(.12)));
 a+=sharpen*mix(.58,.43,silver);
 vec3 soft=diffusion(st,.00165), surround=diffusion(st,.0114);
 vec3 spill=max(soft-a,vec3(0.));
 float gleam=smoothstep(.14,1.63,Y(soft));
 vec3 edge=spill*vec3(.042,.022,.012)*gleam;
 float veil=smoothstep(.412,2.1,Y(surround));
 a+=silver*(edge+.0112*veil*(surround-a)+.0094*(soft-a));
 a*=balance*printGain;
 float sat=smoothstep(.24,2.,Y(a));
 a=mix(vec3(Y(a)),a,1.047-.065*sat);
 vec3 cool=vec3(.944,.997,1.023),hot=vec3(1.036,1.007,.954);
 float l=Y(a);
 float ground=smoothstep(.0,.29,l);
 float warm=smoothstep(.192,.96,l);
 // Warm high values, neutral plaster and cooler open shade. Retain a
 // narrow shoulder on cream, metal, window glass and clouds.
 vec3 adj=mix(mix(cool,vec3(1.),ground),hot,warm);
 float chroma=length(a-l)/(l+.153);
 float crush=mix(.925,1.036,smoothstep(.021,.394,l));
 vec3 print=mix(vec3(l),a,1.-.114*smoothstep(.415,1.251,chroma)-.078*sat)*adj*crush;
 a=mix(a,print,silver);
 gl_FragColor=vec4(max(a,vec3(0.)),1.);
 #include <tonemapping_fragment>
 vec3 c=gl_FragColor.rgb;
 float middle=smoothstep(.015,.69,Y(c));
 c=mix(c,c*(.934+.102*middle),contrast);
 c+=vec3(.0014,.00235,.003)*(1.-smoothstep(.0,.11,Y(c)));
 c*=mix(vec3(.99,.999,1.012),vec3(1.012,1.,.984),smoothstep(.03,.68,Y(c)));
 vec2 xy=(st-.5)*vec2(1.,.5625);
 float rim=dot(xy,xy);
 c*=1.-silver*.217*rim*rim;
 vec3 t=mix(c,vec3(Y(c)),.039*silver*smoothstep(.28,1.,Y(c)));
 gl_FragColor=vec4(t*fade,1.);
 #include <colorspace_fragment>
 if(overlay>0.){
  vec4 ink=texture2D(lettering,st);
  gl_FragColor.rgb=mix(gl_FragColor.rgb,ink.rgb,ink.a*overlay);
 }
 float d=(hash(gl_FragCoord.xy+seed)+hash(-gl_FragCoord.yx+vec2(8.1,17.)+seed)-1.);
 gl_FragColor.rgb=clamp(gl_FragColor.rgb+grit*d*(.58+.42*sin(min(1.,Y(gl_FragColor.rgb))*3.141593))*fade,0.,1.);
}`;
export function plates(site){
 const {r,THREE:T,post}=site,gl=r.getContext();
 if(!post?.enabled||!gl.getExtension("EXT_color_buffer_float"))throw Error("Missing HDR");
 let negative,plate,develop,shutter,letter;
 const sz=r.getDrawingBufferSize(new T.Vector2()),pitch=new T.Vector2(1/sz.x,1/sz.y);
 function setup(fuse){
  // Full precision for long film exposures. The interactive camera keeps
  // the smaller target so a 4K photograph still fits on mobile devices.
  const wide=site.D?.filmTake&&gl.getExtension('EXT_float_blend')&&gl.getExtension('OES_texture_float_linear');
  negative=new T.WebGLRenderTarget(sz.x,sz.y,{type:wide?T.FloatType:T.HalfFloatType,depthBuffer:false,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:true});
  let k=fuse.fragmentShader.indexOf('#include <tonemapping_fragment>');
  if(k<0)throw Error("Missing scene linear output");
  const base={vertexShader:fuse.vertexShader,depthWrite:false,depthTest:false};
  // Keep the sun and its reflections in range before additive blending
  // and mip filtering. The reciprocal scale is applied in linear light.
  plate=new T.ShaderMaterial({...base,toneMapped:false,uniforms:fuse.uniforms,fragmentShader:fuse.fragmentShader.slice(0,k)+'gl_FragColor.rgb*=.015625;}',blending:T.AdditiveBlending,transparent:true});
  develop=new T.ShaderMaterial({...base,toneMapped:true,fragmentShader:grade,uniforms:{
    rawFrame:params(negative.texture),pitch:params(pitch),inverseCount:params(1),balance:params(new T.Vector3(1,1,1)),
    printGain:params(1),contrast:params(1),silver:params(1),lettering:params(null),overlay:params(0),fade:params(1),grit:params(.009),seed:params(0)
  }});
 }
 post.studio=(fuse,screen)=>{
  if(!shutter){screen(fuse,null);return}
  if(!negative)setup(fuse);
  let {j,n,exposure=0,white=[1,1,1],grit=.009,contrast=1,fade=1,overlay=0,seed=0}=shutter;
  const auto=r.autoClear;
  negative.texture.generateMipmaps=j===n-1||!!shutter.proof;
  r.autoClear=j===0;screen(plate,negative);r.autoClear=auto;
  if(j!==n-1&&!shutter.proof)return;
  const u=develop.uniforms;
  u.balance.value.fromArray(white);u.inverseCount.value=64/(j+1);
  u.printGain.value=Math.pow(2,exposure);u.contrast.value=contrast;
  u.silver.value=shutter.silver??1.;
  u.seed.value=seed;u.fade.value=fade;u.grit.value=grit;u.overlay.value=overlay;u.lettering.value=letter||null;
  screen(develop,null)
 };
 return {
  letter(canvas){
   if(letter)letter.dispose();letter=new T.CanvasTexture(canvas);letter.minFilter=T.LinearFilter;
   letter.generateMipmaps=false;letter.colorSpace=T.NoColorSpace
  },
  sample(x){shutter=x;if(site.climate)site.climate.disc=x},stop(){shutter=null;if(site.climate)site.climate.disc=null},
  dispose(){shutter=null;if(site.climate)site.climate.disc=null;post.studio=null;plate?.dispose();develop?.dispose();negative?.dispose();letter?.dispose()}
 }
}
function frac(n){return n-Math.floor(n)}
const dist=(x,y)=>Math.hypot(...x.map((v,i)=>v-y[i]));
// Deterministic sample layout. Time remains in chronological order; pixel
// coordinates and aperture area each visit every stratum exactly once.
const apertureLayouts=new Map();
function layout(n){
 if(apertureLayouts.has(n))return apertureLayouts.get(n);
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const golden=.381966011250105;
 const phi=n*golden;
 const steps=[];
 for(let i=1;i<=n/2;i++)if(gcd(i,n)===1)steps.push(i);
 // Avoid visible bands in the projections onto a pixel axis and onto
 // the circular stop. Reject low-order harmonics of the other axes.
 const axes=[1,phi];
 function stride(){
  let choice=1,best=-1;
  for(const a of steps){
   let q=Number.MAX_VALUE;
   for(const b of axes)for(let u=1;u<=8;u++)for(let v=-7;v<=7;v++){
     const t=a*u+b*v;
     const beat=Math.abs(t-n*Math.round(t/n));
     q=Math.min(q,(beat+.019)*Math.hypot(u,v));
   }
   if(q>best){best=q;choice=a}
  }
  axes.push(choice);return choice
 }
 const t=stride(),x=stride(),y=stride(),out=[];
 // At 12 samples there are only two useful coprime steps. Rank the
 // independent rotations for the live preview to keep its x/y jitter 2D.
 function axis(step,rotation){
   const rank=Array.from({length:n},(_,k)=>k*step%n);
   if(x!==y)return rank;
   const order=Array.from({length:n},(_,k)=>k);
   order.sort((a,b)=>frac(a*rotation+.5)-frac(b*rotation+.5));
   order.forEach((k,i)=>{rank[k]=i});
   return rank
 }
 const px=axis(x,.22178),py=axis(y,.85714),time=axis(t,n<8?.334:.12487);
 for(let k=0;k<n;k++){
    const j=time[k];
    out[j]=[(px[k]+.5)/n-.5,(py[k]+.5)/n-.5,k*golden,Math.sqrt((k+.5)/n)];
 }
 apertureLayouts.set(n,out);
 return out
}
export function expose(site,move,j,n,idx){
 const {camera:c,r}=site,{eye,at,fov,focus=0,stop=5.6,roll=0}=move;
 const W=r.domElement.width,H=r.domElement.height;
 c.fov=fov;c.clearViewOffset();c.position.fromArray(eye);c.lookAt(...at);
 c.rotateZ(roll*PI/180);
 if(n>1){
  const sensorHeight=.036*H/W,f=.5*sensorHeight/Math.tan(fov*PI/360);
  const [sx,sy,angle,radius]=layout(n)[j];
  const phi=TAU*frac(angle+idx*.112701665);
  const pupil=f/(stop*2)*radius;
  const dx=pupil*Math.cos(phi),dy=pupil*Math.sin(phi);
  const hz=Math.max(focus||dist(eye,at),f+.025);
  const shift=H*f/(sensorHeight*hz);
  c.translateX(dx);c.translateY(dy);
  c.setViewOffset(W,H,sx-dx*shift,sy+dy*shift,W,H)
 }
 if(move.axis){
  const view=c.view,sx=view?.enabled?view.offsetX:0,sy=view?.enabled?view.offsetY:0;
  c.setViewOffset(W,H,sx-W*move.axis[0],sy-H*move.axis[1],W,H)
 }
 c.updateMatrixWorld(true)
}

