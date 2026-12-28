// Reflections of the actual ceiling fittings on the public marble floors.
// The environment capture holds the room envelope. This second, higher-
// resolution projection retains the thin luminous strips and downlight rims.
export const scienceFloors=[
 // x0, z0, x1, z1, floor, soffit, include emitters within +/- tolerance
 [35.88,92.52,42.379,100.317,.098,3.811,.122],
 [42.346,64.246,45.47,128.807,.098,3.827,.157],
 [45.43,88.479,59.521,101.429,.098,3.811,.143],
 [45.414,88.519,55.09,101.42,.098,2.336,.103],
 [55.159,84.216,94.429,88.439,.098,3.831,.148],
 [59.52,88.34,94.48,101.501,.098,7.464,.366],
 [55.15,84.237,94.47,88.445,4.32,7.763,.147],
 [55.16,88.416,59.587,101.453,4.32,7.754,.151],
 [90.437,69.557,97.283,84.31,.098,3.815,.154],
 [90.437,69.557,97.283,84.31,4.32,7.753,.14],
 [90.438,101.418,97.574,141.947,.098,3.807,.129],
 [97.56,132.843,112.724,141.941,.098,3.808,.113]
];
export const engineeringFloors=[
 [97.97,133.4,113.75,153.88,.084,4.376,.149],
 [6.59,136.49,23.5,154.95,.078,4.53,.132],
 [-.01,154.61,23.46,168.92,.078,4.35,.163],
 [0,81.51,23.43,105.73,.078,4.35,.174],
 [23.429,147.5,98.051,153.69,.078,3.283,.316],
 [23.429,147.5,98.051,153.69,6.078,9.287,.315],
 [15.441,136.699,23.49,191.997,33.078,36.898,.392]
];
export function recordCeilings(k){
 k.mat.glow.userData.fittings=[]
}
const width=2048,padding=14;
function sheet(T,emitters,slabs,pixelSize){
 const placements=slabs.map(row=>({row,w:Math.ceil((row[2]-row[0])*pixelSize),h:Math.ceil((row[3]-row[1])*pixelSize)}));
 let x=padding,y=padding,line=0;
 for(let o of [...placements].sort((a,b)=>b.h-a.h)){
   if(x+o.w+padding>width){x=padding;y+=line+2*padding;line=0}
   o.x=x;o.y=y;
   x+=o.w+2*padding;line=Math.max(line,o.h)
 }
 const image=document.createElement('canvas');image.width=width;image.height=y+line+padding;
 const ctx=image.getContext('2d',{alpha:false,willReadFrequently:true});
 ctx.fillStyle='#000';ctx.fillRect(0,0,image.width,image.height);ctx.fillStyle='#fff';ctx.strokeStyle='#fff';
 const rects=[],planes=[],axes=[];
 let total=0;
 for(const o of placements){
   const [l,b,r,t,Y,H,d,ox=0,oz=0,angle=0]=o.row;
   const c=Math.cos(angle),s=Math.sin(angle);
   let count=0;
   ctx.save();
   ctx.beginPath();ctx.rect(o.x,o.y,o.w,o.h);ctx.clip();
   ctx.translate(o.x,o.y);ctx.scale(pixelSize,pixelSize);ctx.translate(-l,-b);
   for(const [x,h,z,W,D,theta,type] of emitters){
     const u=(x-ox)*c-(z-oz)*s,v=(x-ox)*s+(z-oz)*c;
     if(Math.abs(h-H)>d||u<l-.15||u>r+.15||v<b-.15||v>t+.15)continue;
     count++;
     if(type<1){
       ctx.save();ctx.translate(u,v);ctx.rotate(angle-theta);ctx.fillRect(-W*.5,-D*.5,W,D);ctx.restore()
     }else{
       ctx.beginPath();ctx.arc(u,v,W,0,Math.PI*2);
       if(type===2){ctx.lineWidth=D;ctx.stroke()}else ctx.fill()
     }
   }
   ctx.restore();
   if(!count)continue;
   total+=count;
   rects.push(new T.Vector4(l,b,r,t));
   axes.push(new T.Vector4(ox,oz,c,s));
   planes.push(new T.Vector4(o.x,o.y,Y,H))
 }
 let channel=new Uint8Array(width*image.height);
 const bytes=ctx.getImageData(0,0,width,image.height).data;
 for(let i=0;i<channel.length;i++)channel[i]=bytes[4*i];
 const texture=new T.DataTexture(channel,width,image.height,T.RedFormat);
 texture.name='灯具反射遮罩';texture.magFilter=T.LinearFilter;
 texture.minFilter=T.LinearMipMapLinearFilter;texture.generateMipmaps=true;texture.needsUpdate=true;
 return {texture,rects,planes,axes,size:new T.Vector2(width,image.height),total}
}
const shader=`
 {
    vec3 roomNormal=scLocalOf(inverseTransformDirection(normal,viewMatrix));
    if(roomNormal.y>.812){
      vec3 ray=reflect(normalize(sciP-scLocalOf(cameraPosition-scRoot)),roomNormal);
      if(ray.y>.156){
        for(int i=0;i<SC_ROOM_PLANES;i++){
          vec4 plane=scFixturePlane[i];
          if(abs(plane.z-sciP.y)>.111)continue;
          vec4 r=scFixtureRect[i];
          float t=(plane.w-sciP.y)/ray.y;
          vec4 frame=scFixtureAxis[i];
          mat2 toRoom=mat2(frame.z,frame.w,-frame.w,frame.z);
          vec2 start=toRoom*(sciP.xz-frame.xy);
          vec2 p=start+t*(toRoom*ray.xz);
          vec2 side=min(p-r.xy,r.zw-p);
          if(min(side.x,side.y)<0.)continue;
          vec2 outside=max(max(r.xy-start,start-r.zw),vec2(0.));
          if(max(outside.x,outside.y)>max(3.75,t*.638))continue;
          vec2 uv=(plane.xy+(p-r.xy)*SC_FIXTURE_SCALE)/scFixtureSize;
          float blur=clamp(log2(.72+.221*t+1.68*(1.-ray.y)),.49,3.725);
          float line=textureLod(scFixtureImage,uv,blur).r;
          float halo=textureLod(scFixtureImage,uv,min(3.825,blur+1.207)).r;
          float grazing=1.-clamp(ray.y,0.,1.);
          float fresnel=.196+.684*grazing*grazing;
          float falloff=smoothstep(.156,.351,ray.y)*(1.-smoothstep(12.,24.,t));
          float reflectance=falloff*fresnel*(1.92*line+.29*halo);
          outgoingLight+=vec3(1.,.973,.885)*reflectance*scPower;
          if(line>.001||halo>.007)break;
        }
      }
    }
 }
`;
export function fitReflections(k,slabs,pixelSize=23.5,{id='marble',retain=false,scatter=0,gain=1}={}){
 const {T,mat,materials}=k,emitters=mat.glow.userData.fittings,m=mat[id];
 if(!retain)delete mat.glow.userData.fittings;
 if(!emitters?.length||!m)return;
 const {texture,rects,planes,axes,size,total}=sheet(T,emitters,slabs,pixelSize);
 if(!total){texture.dispose();return}
 const previous=m.onBeforeCompile,cache=m.customProgramCacheKey();
 const pass=id==='marble'?shader:shader
   .replace('>.111','>.039')
   .replace('max(3.75,t*.638)','.16')
   .replace(',.49,3.725)', '+'+scatter.toFixed(3)+',.49,3.725)')
   .replace('reflectance*scPower','reflectance*scPower*'+gain.toFixed(4));
 const head=`
 #define SC_ROOM_PLANES ${planes.length}
 #define SC_FIXTURE_SCALE ${pixelSize}
 uniform sampler2D scFixtureImage;
 uniform vec2 scFixtureSize;
 uniform vec4 scFixtureRect[SC_ROOM_PLANES],scFixturePlane[SC_ROOM_PLANES],scFixtureAxis[SC_ROOM_PLANES];
 `;
 m.onBeforeCompile=(s,r)=>{
   previous.call(m,s,r);
   if(!s.fragmentShader.includes('scLocalOf'))return;
   Object.assign(s.uniforms,{scFixtureImage:{value:texture},scFixtureSize:{value:size},
     scFixtureRect:{value:rects},scFixturePlane:{value:planes},scFixtureAxis:{value:axes}});
   s.fragmentShader=head+s.fragmentShader.replace('#include <opaque_fragment>',pass+'\n#include <opaque_fragment>')
 };
 m.customProgramCacheKey=()=>cache+'_emitters'+planes.length+'_'+pixelSize+'_'+id+'_'+gain+'_'+scatter;
 k.out[id==='marble'?'reflectorStats':'tableReflections']={planes:planes.length,sources:total,width:size.x,height:size.y};
 const free=materials.dispose;
 materials.dispose=()=>{texture.dispose();free()}
}
