// A second, low-resolution camera inside a physical three-monitor simulator.
// Static geometry, elevation and tree atlases are shared with the main campus.
// Rebuilding a draw list never moves, hides or re-parents a world object.
import {T,D,flatMesh,ground,clamp,lerp,smooth} from '../../src/base.js';
import {rand,PI,TAU} from './hardware.js';

const sun='vec3(-.452,.812,.369)';
const light = [
 'varying vec3 at;',
 'uniform sampler2D cover;',
 'const vec3 sun='+sun+';',
 'float hash(vec2 x){vec3 t=fract(vec3(x.xyx)*.1031);t+=dot(t,t.yzx+33.33);return fract((t.x+t.y)*t.z);}',
 'float noise(vec2 p){vec2 b=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(b),hash(b+vec2(1.,0.)),f.x),mix(hash(b+vec2(0.,1.)),hash(b+1.),f.x),f.y);}',
 'vec3 normalW(){return normalize(cross(dFdx(at),dFdy(at)));}',
 'vec3 air(vec3 light){',
 '  vec3 ray=at-cameraPosition;float d=length(ray);',
 '  float fog=1.-exp(-.000000112*d*d-.000084*d);',
 '  return mix(light,vec3(.67,.789,.844),fog);',
 '}',
 'vec3 surface(vec3 tint,vec3 n,float occlusion){',
 '  float incidence=dot(sun,n);',
 '  return air(tint*((.49+.23*n.y)*vec3(.91,.987,1.09)+(.96*max(0.,incidence)*occlusion)*vec3(1.,.932,.854)));',
 '}',
 'vec2 visibility(vec3 p){',
 '  vec2 coord=(p.xz-vec2(-1108.,-1748.))/vec2(2696.,2808.);',
 '  if(min(min(coord.x,coord.y),min(1.-coord.x,1.-coord.y))<.0)return vec2(1.);',
 '  float ambient=texture2D(cover,coord).r;',
 '  float castShade=0.,d=2.1;',
 '  for(int i=0;i<11;i++){',
 '   vec2 st=coord+d*sun.xz/vec2(2696.,2808.);',
 '   float h=texture2D(cover,st).g*164.516-p.y;',
 '   castShade=max(castShade,smoothstep(.69,2.7+.073*d,h-d*sun.y)*(1.-.0028*d));',
 '   d=1.38*d+.583;',
 '  }',
 '  return vec2(.46+.54*ambient,1.-.89*castShade);',
 '}'
].join('\n');
const sceneVertex = [
 'varying vec3 at;',
 'void main(){',
 ' at=(modelMatrix*vec4(position,1.)).xyz;',
 ' gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);',
 '}'
].join('\n');
function effect(options={}){
 const {prefix='',vertex='',body,extra={},two=true}=options;
 const mat=new T.ShaderMaterial({
   vertexShader:prefix+sceneVertex.replace(' at=',' '+vertex+'\n at='),
   fragmentShader:light+'\n'+body,
   uniforms:{cover:{value:D.tex.skyCover},...extra},side:two?T.DoubleSide:T.FrontSide
 });
 return mat;
}
function skyDome(){
 return new T.Mesh(new T.SphereGeometry(9430,32,18),effect({body:[
  'void main(){',
  ' vec3 dir=normalize(at-cameraPosition);',
  ' vec3 col=mix(vec3(.67,.789,.844),vec3(.083,.32,.72),sqrt(max(.0,dir.y)));',
  ' if(dir.y>.006){',
  '  vec2 st=1.526*dir.xz/max(.06,dir.y);',
  '  float thick=.57*noise(st)+.29*noise(st*2.19)+.14*noise(st*5.71);',
  '  float cloud=smoothstep(.506,.726,thick)*smoothstep(.036,.257,dir.y);',
  '  col=mix(col,vec3(.813,.857,.877)+.22*(thick-.42),cloud);',
  ' }',
  ' float a=max(0.,dot(sun,dir));',
  ' gl_FragColor=vec4(col+vec3(.88,.804,.701)*(.473*pow(a,38.)+2.273*pow(a,1053.)),1.);',
  '}'
 ].join('\n')}));
}
function campusTerrain(){
 const g=new T.BufferGeometry(),parent=D.land.terrain.geometry;
 // Positions belong to the immutable full campus. The walking renderer
 // changes its own index every time the player turns around.
 g.setAttribute('position',parent.attributes.position);
 g.setAttribute('color',parent.attributes.color);
 g.setIndex(new T.BufferAttribute(D.land.indices,1));
 let start=0;const colors=[],groups=D.g.terrain.groups;
 const base={grass:0x789558,lawn:0x8db36c,forest:0x517740,pave:0xcbc3b6,bricks:0xd9c9b9,parking:0x9a9a98,
  asphalt:0x676969,path:0xc2b5a5,cycle:0xb98869,terrace:0xc88866,court:0x439088,tennis:0x398584,
  basecourt:0x4b8c8c,turf:0x65aa5a,track:0xba4836,bank:0xa7a494};
 const body=[
  'varying float ao;',
  'uniform vec3 pigment;',
  'void main(){',
  ' vec2 st=at.xz;',
  ' vec2 v=visibility(at);',
  ' float g=.866+.186*noise(st*.415)+.075*noise(st*2.673);',
  ' vec3 tint=pigment*g*(.57+.43*min(1.,ao))*v.x;',
  ' vec3 n=normalW();if(n.y<0.)n=-n;',
  ' gl_FragColor=vec4(surface(tint,n,v.y),1.);',
  '}'
 ].join('\n');
 for(const [type,n]of Object.entries(groups)){
   if(type==='void'||!n)continue;
   const color=new T.Color(base[type]??0xb1afa4);
   g.addGroup(start,n*3,colors.length);start+=n*3;
   colors.push(effect({body,extra:{pigment:{value:color}},prefix:'attribute vec3 color; varying float ao;\n',vertex:'ao=color.r;'}));
 }
 return new T.Mesh(g,colors);
}
function ridgeSkin(){
 return new T.Mesh(D.hills,effect({
  extra:{country:{value:D.tex.district},mask:{value:D.tex.landclass}},
  body:[
   'uniform sampler2D country,mask;',
   'void main(){',
   ' vec2 p=clamp(at.xz/16960.+.5,.001,.999);',
   ' vec3 c=texture2D(country,vec2(p.x,1.-p.y)).rgb;',
   ' vec4 d=texture2D(mask,p);',
   ' c=mix(c,vec3(.056,.069,.071),d.r*.59);c=mix(c,vec3(.026,.065,.072),d.b*.7);',
   ' vec3 n=normalW();if(n.y<0.)n=-n;',
   ' gl_FragColor=vec4(surface(c*(1.19+.46*d.g),n,1.),1.);',
   '}'
  ].join('\n')}));
}
function skyline(){
 return new T.Mesh(D.district,effect({
  prefix:'attribute vec3 aParcel; varying vec3 parcel;\n',vertex:'parcel=aParcel;',
  body:[
   'varying vec3 parcel;',
   'void main(){',
   ' vec3 n=normalW(); float h=step(.72,abs(n.y));',
   ' vec3 c=mix(vec3(.39,.36,.328),vec3(.52,.535,.537),fract(parcel.z*19.38));',
   ' float detail=1.-smoothstep(.355,.765,max(fwidth(parcel.x),fwidth(parcel.y)));',
   ' vec2 d=fract(parcel.xy);d=min(d,1.-d);float pane=smoothstep(.096,.148,min(d.x,d.y));',
   ' c=mix(c,vec3(.085,.142,.193),mix(.515,pane,detail)*(1.-h));',
   ' gl_FragColor=vec4(surface(c,n,1.),1.);',
   '}'
  ].join('\n')}));
}
function exteriorSkin(){
 return effect({
  prefix:'attribute vec3 color;attribute vec4 lot;attribute vec2 lamp;varying vec3 tint;varying vec2 coverId;\n',
  vertex:'tint=color*color;coverId=vec2(lot.w*255.,lamp.x);',
  body:[
   'varying vec3 tint;varying vec2 coverId;',
   'void main(){',
   ' int id=int(coverId.x+.5);vec3 n=normalW();',
   ' vec3 c=tint*(.84+.32*coverId.y);',
   ' if((id&7)==1||id==4){',
   '  vec3 reflected=reflect(normalize(at-cameraPosition),n);',
   '  c=mix(vec3(.029,.079,.111),vec3(.112,.223,.297),smoothstep(-.4,.68,reflected.y));',
   ' }',
   ' gl_FragColor=vec4(surface(c,n,visibility(at+n*.364).y),1.);',
   '}'
  ].join('\n')});
}


function canopy(source){
 const geo=source?.geometry;
 if(!geo?.attributes.tree||!D.atlas)return null;
 const m=effect({body:[
  'uniform sampler2D leaves;',
  'varying vec2 tile;',
  'varying float tint;',
  'void main(){',
  ' vec4 tex=texture2D(leaves,tile);',
  ' if(tex.a<.355)discard;',
  ' vec3 green=pow(max(vec3(.001),tex.rgb/max(.417,tex.a)),vec3(2.));',
  ' gl_FragColor=vec4(air(green*tint),1.);',
  '}'
 ].join('\n'),extra:{leaves:{value:D.atlas.texture}}});
 m.vertexShader=[
  'attribute vec4 tree,style;',
  'varying vec3 at; varying vec2 tile; varying float tint;',
  'void main(){',
  ' vec3 centre=tree.xyz+vec3(0.,5.*tree.w,0.);vec3 d=cameraPosition-centre;',
  ' float r=length(d);',
  ' if(r>3240.){gl_Position=vec4(4.,4.,4.,1.);return;}',
  ' vec3 front=normalize(d),span=normalize(vec3(front.z,0.,-front.x)+.00001),rise=normalize(cross(front,span));',
  ' float row=floor(clamp((asin(clamp(front.y,-1.,1.))+.188)*2.094,0.,3.));',
  ' float variant=step(.207,style.z)*step(style.z,.69);',
  ' vec2 uv0=vec2(.5+(style.z<.5?-1.:1.)*position.x,uv.y);',
  ' tile=(uv0*.992+.004+vec2(style.x,row+4.*variant))/vec2(16.,8.);',
  ' tint=style.y*(.67+.62*uv.y+.24*style.z);',
  ' at=centre+(span*position.x*abs(style.w)+rise*position.y)*tree.w*15.8;',
  ' gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);',
  '}'
 ].join('\n');
 const trees=new T.Mesh(geo,m);trees.frustumCulled=false;
 return trees;
}
function axisMap(){
 // Map silhouettes fill isolated facilities that use the near building model
 // at every viewing distance. Openings and courtyards keep their footprint.
 const P=[],I=[],C=[];
 function vertex(p,c){P.push(...p);C.push(...c);}
 function face(p,q,r,s,c){const i=P.length/3;vertex(p,c);vertex(q,c);vertex(r,c);vertex(s,c);I.push(i,i+1,i+2,i,i+2,i+3)}
 function polygon(rings,y,c){
  const map=rings.map(a=>a.slice(0,a[0][0]===a.at(-1)[0]&&a[0][1]===a.at(-1)[1]?-1:undefined).map(v=>new T.Vector2(...v)));
  const a=T.ShapeUtils.triangulateShape(map[0],map.slice(1)),n=P.length/3;
  for(const r of map)for(let p of r)vertex([p.x,y,p.y],c);
  for(let [x,z,w] of a)I.push(n+x,n+w,n+z);
 }
 const open=new Set();
 for(let rec of D.lod){
  if(!rec.obj.userData.spatialShell)continue;
  const id=rec.obj.name.split(' · ').at(-1);
  for(let q of (D.landmarks.find(q=>q.name===id)?.where||[]))open.add(q.k);
 }
 for(let k of D.g.water)polygon(k.rings,k.y,[.036,.173,.169]);
 const rng=rand(54999);
 for(let b of D.g.buildings){
  if(open.has(b.k))continue;
  const top=b.y+b.h+(b.base||0),ground=b.y-4,h=b.h;
  const grey=.38+.24*rng(),pigment=[grey*.94,grey*.96,grey];
  const cap=[grey*.84,grey*.856,grey*.851];
  polygon(b.rings,top,cap);
  for(let ring of b.rings){
   for(let i=0;i<ring.length;i++){
    let [a,c]=ring[i],[u,v]=ring[(i+1)%ring.length];
    face([a,ground,c],[u,ground,v],[u,top,v],[a,top,c],pigment);
    const n=Math.min(53,Math.max(1,b.n||Math.round(h/3.7)));
    if(Math.hypot(u-a,v-c)<1.73)continue;
    for(let j=0;j<Math.min(n,7);j++){
     const y=top-.96-j*h/n;
     const t=.78;
     let dx=(v-c)*.0031,dz=-(u-a)*.0031;
     face([a+dx,y-t,c+dz],[u+dx,y-t,v+dz],[u+dx,y,v+dz],[a+dx,y,c+dz],[.142,.199,.239]);
    }
   }
  }
 }
 for(let r of D.g.roads){
  if(!r.bridge||!r.pts.length||!r.w)continue;
  const w=r.w*.5;
  for(let j=1;j<r.pts.length;j++){
   const [x,z]=r.pts[j-1],[X,Z]=r.pts[j],a=Math.atan2(Z-z,X-x),dx=w*Math.sin(a),dz=w*Math.cos(a);
   const h=Math.max(ground(x,z),ground(X,Z))+.74;
   face([x-dx,h,z+dz],[X-dx,h,Z+dz],[X+dx,h,Z-dz],[x+dx,h,z-dz],[.326,.333,.326]);
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));
 g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);
 return new T.Mesh(g,effect({prefix:'attribute vec3 color;varying vec3 tint;\n',vertex:'tint=color;',body:[
  'varying vec3 tint;',
  'void main(){vec3 n=normalW();gl_FragColor=vec4(surface(tint,n,visibility(at+n*.472).y),1.);}'
 ].join('\n')}));
}
export function makeCampus(k){
 if(!D.land?.indices||!D.g?.terrain||!D.tex.skyCover)return null;
 const scene=new T.Scene(),dome=skyDome(),shell=exteriorSkin();
 const parts=[],materials=new Set([shell]);
 const add=(o,own=false)=>{
  if(!o)return;
  if(own)parts.push(o.geometry);
  for(let m of [o.material].flat())materials.add(m);
  scene.add(o);
 };
 add(dome,true);
 add(campusTerrain(),true);add(axisMap(),true);
 if(D.hills&&D.tex.landclass&&D.tex.district)add(ridgeSkin());
 if(D.district?.attributes.aParcel)add(skyline());
 let root=k.group;
 while(root.parent)root=root.parent;
 add(canopy(root.getObjectByName('远处的山林与行道树')));
 let shells=0;
 for(let {obj}of D.lod){
  if(!obj.userData.spatialShell)continue;
  const mesh=new T.Mesh(obj.geometry,shell);
  mesh.position.copy(obj.position);mesh.scale.copy(obj.scale);mesh.quaternion.copy(obj.quaternion);
  mesh.name=obj.name;add(mesh);shells++;
 }
 return {scene,dome,shells,dispose(){
  for(let m of materials)m.dispose();
  for(let g of parts)g.dispose();
 }};
}


export function corridorFloor(){
 if(!D.height||!D.g?.grid)return null;
 // Use roof elevations from both city layers. Conservative 24 m cells
 // resolve tall buildings without scanning the full scene during a flight.
 const N=640,step=24,cell=x=>Math.floor(x/step)+N/2,map=new Uint16Array(N*N);
 for(const b of D.g.buildings){
  const v=b.rings[0],h=Math.ceil(b.y+b.h+Math.max(0,b.base||0));
  const xa=cell(Math.min(...v.map(a=>a[0]))),xb=cell(Math.max(...v.map(a=>a[0])));
  const za=cell(Math.min(...v.map(a=>a[1]))),zb=cell(Math.max(...v.map(a=>a[1])));
  for(let i=xa;i<=xb;i++)for(let j=za;j<=zb;j++)map[i+j*N]=Math.max(h,map[i+j*N]);
 }
 const towers=D.district?.attributes.position.array;
 if(towers)for(let a=0;a<towers.length;a+=3){
  const i=cell(towers[a]),j=cell(towers[a+2]);
  if(i>=0&&i<N&&j>=0&&j<N)map[i+j*N]=Math.max(map[i+j*N],Math.ceil(towers[a+1]));
 }
 const hills=D.hills?.attributes.position;
 const [u,v,n,m,s]=D.g.grid;
 const ceiling=(x,z)=>{
  let base=1;
  if(hills&&(x<u||z<v||x>u+(n-1)*s||z>v+(m-1)*s)){
   const i=Math.round(x/64)+160,j=Math.round(z/64)+160;
   base=Math.max(1,hills.getY(i+321*j)||0);
  }else base=ground(x,z);
  const d=cell(x)+cell(z)*N;
  for(let j=d-N;j<=d+N;j+=N)base=Math.max(base,map[j-1],map[j],map[j+1]);
  return base;
 };
 return ceiling;
}
