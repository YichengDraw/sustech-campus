// Interior mapping for CLOSED panes. The secondary ray lives in a metre-sized
// room with the facade as its near face. Only the projected rooms rely on this
// material. Open lobbies, public rooms and corridors use their own geometry.
const geometry=`
 attribute vec4 panel;
 attribute vec2 aperture;
 varying vec2 scPane;
 flat out vec2 scMaterial;
 varying vec3 scView;
 varying vec2 scOpening;
`;
const projectRay=`
 #include <begin_vertex>
 vec3 roomEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
 vec3 roomTangent=mat3(modelMatrix)*vec3(panel.x,0.,panel.y);
 scView=vec3(dot(roomEye,roomTangent),roomEye.y,dot(roomEye,cross(roomTangent,vec3(0.,1.,0.))));
 scPane=uv;
 scMaterial=panel.zw;
 scOpening=aperture;
`;
const helpers=`
 varying vec2 scPane;
 flat in vec2 scMaterial;
 varying vec3 scView;
 varying vec2 scOpening;
 uniform float scNight;
 uniform float scOccupancy;
 uniform vec4 scWindowFinish;
 float officeHash(float a){
   float p=fract(a*.1031);p*=p+33.33;p*=p+p;return fract(p);
 }
 float officeMark(vec2 p,vec2 size,float feather){
   float delta=max(abs(p.x)-size.x,abs(p.y)-size.y);
   return 1.-smoothstep(-feather,feather,delta);
 }
 // Intersect a ray with a rectangular piece of furniture. Store the frontmost hit.
 void officeBlock(inout float depth,inout vec3 surface,vec3 eye,vec3 inv,
                  vec3 centre,vec3 halfSize,vec3 color){
   vec3 a=(centre-halfSize-eye)*inv,b=(centre+halfSize-eye)*inv;
   vec3 q=min(a,b),r=max(a,b);
   float t=max(q.z,max(q.x,q.y));
   if(t<depth&&t>0.&&t<min(r.z,min(r.x,r.y))){
     depth=t;
     float top=step(max(q.z,q.x),q.y)*step(inv.y,0.);
     float side=step(max(q.z,q.y),q.x);
     surface=color*(.68+.44*top-.19*side);
   }
 }
 vec3 officeRoom(vec2 uv,vec3 view,vec2 apertureSize,float id,float kind,float pix,float unpack){
   vec3 ray=vec3(-view.xy/max(.061,view.z),1.);
   vec3 inv=mix(vec3(-1.),vec3(1.),step(vec3(0.),ray))/max(vec3(.0001),abs(ray));
   float seed=officeHash(71.11*id+1.62);
   float other=officeHash(124.38*id+.34);
   float focus=1.-smoothstep(.017,.113,pix);
   float glass=clamp(kind,0.,1.);
   float sill=mix(.89,.43,smoothstep(2.62,3.34,apertureSize.y));
   float h=max(3.17,sill+apertureSize.y+.43);
   float w=max(1.85,apertureSize.x*.5+.47);
   float lengthRoom=4.6+2.7*seed;
   vec3 p=vec3((uv.x-.5)*apertureSize.x,uv.y*apertureSize.y+sill,0.);
   vec3 wall=(vec3(mix(-w,w,step(0.,ray.x)),mix(0.,h,step(0.,ray.y)),lengthRoom)-p)*inv;
   float depth=min(wall.x,min(wall.y,wall.z));
   vec3 hit=p+depth*ray;
   float texel=max(.006,pix*(1.+depth/max(view.z,.16)));
   float warmth=officeHash(21.24+id*31.45);
   float on=smoothstep(scOccupancy-.009,scOccupancy+.009,other)*glass;
   vec3 lamp=mix(vec3(1.,.758,.434),vec3(.844,.926,1.),smoothstep(.366,.86,warmth));
   float spark=0.;
   vec3 base=mix(vec3(.521,.466,.406),vec3(.566,.57,.561),warmth);
   float sideEntry=step(.68,seed);
   if(wall.y==depth){
     vec2 ceiling=vec2(hit.x,hit.z);
     if(ray.y>0.){
       vec2 grid=abs(fract(ceiling/.611)-.5);
       float seam=smoothstep(.461,.493,max(grid.x,grid.y))*focus;
       base=vec3(.873,.879,.843)*(.91-.222*seam);
       vec2 q=mod(ceiling+vec2(1.822,0.),vec2(3.644,2.34))-vec2(1.822,1.17);
       // Alternating rows of recessed fluorescent strips and ventilation slots.
       vec2 width=mix(vec2(.734,.068),vec2(1.165,.087),step(.53,seed));
       float bright=officeMark(q,width,min(.157,texel));
       spark=bright;
       float vent=officeMark(q-vec2(-.31,.733),vec2(.67,.128),texel);
       base*=1.-.71*vent*(.91+.07*cos(128.*q.y)*focus);
       base=mix(base,vec3(.99,.953,.898),bright);
     }else{
       base=vec3(.274,.258,.23)*(.73+.15*fract(hit.x*.245));
       float mat=officeMark(ceiling-vec2(0.,3.4),vec2(1.77,1.655),.049);
       base=mix(base,vec3(.131,.165,.175),mat);
     }
   }else{
     bool side=wall.x==depth;
     vec2 q=vec2(side?hit.z-lengthRoom*.5:hit.x,hit.y);
     base*=side?.867:.936;
     float column=1.-smoothstep(.069,.246,side?lengthRoom-hit.z:w-abs(hit.x));
     base*=1.-.23*column;
     float baseboard=step(hit.y,.134);base*=1.-baseboard*.647;
     bool hasDoor=side?hit.x>0.&&sideEntry>.5:sideEntry<.5;
     if(!side||hit.z>1.1){
       float doorX=mix(-1.,1.,step(.5,id))*(w-.733);
       if(side)doorX=lengthRoom*.5-.816;
       float door=officeMark(q-vec2(doorX,1.113),vec2(.487,1.113),texel);
       vec3 doorMat=mix(vec3(.275,.211,.157),vec3(.314,.341,.334),other);
       float doorLite=officeMark(q-vec2(doorX+.165,1.469),vec2(.12,.489),texel);
       if(hasDoor){
          float surround=officeMark(q-vec2(doorX,1.127),vec2(.542,1.14),texel);
          float strike=officeMark(q-vec2(doorX-.309,.979),vec2(.092,.022),texel);
          base*=1.-.67*surround;
          base=mix(base,mix(doorMat,vec3(.064,.083,.083),doorLite),door);
          base+=strike*.55*focus;
       }
       if(!side&&other>.41){
         vec2 e=q-vec2(-doorX*.58,1.166);
         float shelf=officeMark(e,vec2(1.014,1.103),texel);
         vec2 cell=fract((e+vec2(1.014,1.103))*vec2(1.972,2.714));
         float spine=fract(officeHash(floor(q.x*13.8)+37.*floor(q.y*2.714)+id));
         float book=(1.-smoothstep(.48+spine*.33,.55+spine*.33,cell.y))*focus;
         vec3 binder=mix(vec3(.181,.124,.091),vec3(.073,.19,.225),step(.44,spine));
         binder=mix(binder,vec3(.696,.642,.538),step(.76,spine));
         float plank=max(step(.91,cell.y),step(.934,cell.x));
         vec3 display=mix(vec3(.073,.079,.058),binder,book);
         base=mix(base,mix(display,vec3(.456,.358,.241),plank),shelf);
       }else if(!side||((hit.x>0.)==(other>.61))){
         vec2 e=q-vec2(side?-.21:-doorX*.544,side?1.756:1.565);
         float framed=officeMark(e,vec2(.84,.442),texel);
         float inner=officeMark(e,vec2(.801,.41),texel);
         vec3 artwork=vec3(.621,.65,.621);
         if((side&&seed<.77)||other>.58){
            float strip=officeMark(e+vec2(.0,.311),vec2(.74,.037),texel);
            float panel=officeMark(e+vec2(.42,-.027),vec2(.291,.237),texel);
            float line=step(fract((e.y+.5)*12.),.24)*officeMark(e-vec2(.31,.024),vec2(.329,.21),texel);
            artwork=mix(artwork,vec3(.068,.18,.262),strip+panel);
            artwork=mix(artwork,vec3(.245,.255,.261),line*focus);
         }else{
            float mark=officeMark(e-vec2(-.39,.32),vec2(.302,.026),texel);
            float grid=step(fract((e.x+2.)*4.),.025)+step(fract((e.y+1.)*5.),.035);
            artwork*=1.-.39*mark-.272*grid*focus;
         }
         base=mix(base,vec3(.13,.14,.138),framed);
         base=mix(base,artwork,inner);
       }
     }
   }
   if(pix<.115 && abs(ray.x)<4.37 && ray.y<.41 && kind>.37){
      float x=(seed-.5)*1.9;
      float z=1.49+other*1.36;
      vec3 anchor=vec3(x,0.,z),frame=vec3(.098,.105,.111);
      vec3 desk=mix(vec3(.691,.632,.55),vec3(.523,.368,.228),seed);
      officeBlock(depth,base,p,inv,anchor+vec3(0.,.747,0.),vec3(1.134,.037,.419),desk);
      officeBlock(depth,base,p,inv,anchor+vec3(-.89,.365,0.),vec3(.195,.369,.34),vec3(.393,.367,.324));
      officeBlock(depth,base,p,inv,anchor+vec3(.947,.354,0.),vec3(.044,.361,.33),frame);
      officeBlock(depth,base,p,inv,anchor+vec3(.038,1.06,.046),vec3(.034,.31,.034),frame);
      officeBlock(depth,base,p,inv,anchor+vec3(0.,1.163,-.023),vec3(.326,.198,.048),vec3(.06,.071,.079));
      officeBlock(depth,base,p,inv,anchor+vec3(-.099,.743,.847),vec3(.284,.298,.09),vec3(.086,.128,.153));
      if(pix<.058){
        officeBlock(depth,base,p,inv,anchor+vec3(.01,1.15,-.073),vec3(.13,.084,.014),vec3(.032,.037,.042));
        officeBlock(depth,base,p,inv,anchor+vec3(.013,.796,.047),vec3(.176,.021,.126),vec3(.13,.144,.148));
        officeBlock(depth,base,p,inv,anchor+vec3(-.099,.437,.667),vec3(.288,.052,.257),vec3(.125,.157,.177));
        officeBlock(depth,base,p,inv,anchor+vec3(.69,.831,.093),vec3(.231,.052,.16),vec3(.159,.231,.301));
        officeBlock(depth,base,p,inv,anchor+vec3(.715,.906,.083),vec3(.193,.033,.138),vec3(.823,.791,.74));
      }
      if(seed>.55){
        officeBlock(depth,base,p,inv,anchor+vec3(-.677,1.17,-.073),vec3(.321,.19,.039),frame);
        officeBlock(depth,base,p,inv,anchor+vec3(-.669,.925,.045),vec3(.04,.145,.047),frame);
      }else{
        officeBlock(depth,base,p,inv,anchor+vec3(-.695,.899,-.101),vec3(.065,.119,.065),vec3(.712,.319,.116));
        officeBlock(depth,base,p,inv,anchor+vec3(-.676,1.025,-.084),vec3(.024,.055,.015),vec3(.092,.134,.169));
      }
      officeBlock(depth,base,p,inv,vec3(mix(-1.,1.,step(.5,seed))*(w-.357),1.012,lengthRoom-.705),vec3(.354,1.012,.634),vec3(.441,.453,.459));
   }
   // Edge attenuation on the second surface follows the actual ray hit.
   // The two closest room planes determine contact shade on a corner.
   vec3 mark=p+depth*ray;
   float a=w-abs(mark.x),b=min(mark.y,h-mark.y),c=lengthRoom-mark.z;
   float edge=min(max(a,b),min(max(b,c),max(a,c)));
   float ambient=.419+.581*smoothstep(.0,1.085,edge);
   vec2 lampUV=mod(mark.xz+vec2(1.822,0.),vec2(3.644,2.34))-vec2(1.822,1.17);
   vec3 fromLamp=vec3(max(abs(lampUV.x)-.71,.0),h-mark.y,lampUV.y);
   float energy=.301+.924/(1.+dot(fromLamp,fromLamp)*.81);
   float caustic=.178+.668*exp(-.389*depth);
   vec3 day=base*caustic*ambient*vec3(.142,.226,.282);
   vec3 lamps=lamp*(base*(ambient*energy*.648)+spark*2.57)*on;
   vec3 lit=mix(day+lamps*.037,base*.009+lamps,scNight);
   // Recess the blind behind the inner glazing so a short step changes its edge.
   float slide=sill+(1.-.714*seed)*apertureSize.y;
   vec2 blinds=p.xy+.129*ray.xy;
   float rolled=step(.641,id)*smoothstep(slide-pix,slide+pix,blinds.y);
   float weave=cos(blinds.y*182.)*focus*.095;
   vec3 blind=mix(vec3(.152,.196,.208),vec3(.21,.196,.149),warmth);
   vec3 fabric=mix(blind,vec3(.012)+lamp*on*.167,scNight)*(1.+weave);
   lit=mix(lit,fabric,rolled*.87);
   lit*=1.-.43*(1.-smoothstep(.003,.035+pix,abs(blinds.y-slide)))*step(.641,id);
   return lit*unpack;
 }
`;
const paint=`
 #include <color_fragment>
 vec2 scUv=vec2(fract(scPane.x),scPane.y);
 float scId=scMaterial.x,scKind=scMaterial.y;
 vec2 scEnd=min(scUv,1.-scUv)*scOpening;
 float scGap=min(scEnd.x,scEnd.y);
 float scPixel=max(.00031,length(fwidth(scPane.xy)*scOpening));
 float scBorder=smoothstep(-.008,.025+min(.064,scPixel)*.7,scGap);
 float scReveal=.639+.361*smoothstep(.003,.168,min(scEnd.x,scEnd.y));
 float scFront=clamp(normalize(scView).z,0.,1.);
 float scDistance=length(scView);
 vec3 scRooms=vec3(0.);
 float scBlend=1.-smoothstep(88.,171.,scDistance);
 float scOpen=clamp(scKind,0.,1.);
 if(scBlend>.002 && scOpen>.24 && scFront>.08){
    scRooms=officeRoom(scUv,scView,scOpening,scId,scKind,scPixel,scWindowFinish.w);
 }
 vec3 scSkyTint=scWindowFinish.rgb;
 float scOn=smoothstep(scOccupancy-.009,scOccupancy+.009,officeHash(124.38*scId+.34));
 vec3 scDistant=mix(vec3(.027,.047,.061)*(.815+.2*scId),
                     mix(vec3(.003,.007,.011),vec3(.24,.225,.177)*(.812+.231*scId),scOn),scNight);
 scRooms=mix(scDistant,scRooms,scBlend*smoothstep(.08,.21,scFront));
 diffuseColor.rgb*=scReveal*mix(.069,.229,scId)*scSkyTint;
 diffuseColor.rgb=mix(vec3(.004,.008,.011),diffuseColor.rgb,scBorder);
`;
const transmit=`
 #include <emissivemap_fragment>
 totalEmissiveRadiance+=scBorder*scReveal*(
   scOpen*scRooms*mix(.32,.94,scFront)+
   scSkyTint*vec3(.016,.038,.054)*(1.-scNight)*(.37+.7*(1.-scFront)));
`;
export function closedRooms(k,opts={}){
  const {mat,materials,T}=k,glass=mat.glass;
  glass.userData.interiorDepth=true;
  glass.roughness=opts.roughness??.104;
  glass.metalness=opts.metalness??.279;
  glass.envMapIntensity=opts.sky??1.14;
  glass.onBeforeCompile=s=>{
    s.uniforms.scNight=materials.night;
    s.uniforms.scOccupancy={value:1-(opts.occupied??.775)};
    s.uniforms.scWindowFinish={value:new T.Vector4(...(opts.tint??[.739,1.017,1.25]),opts.transmission??1.1)};
    s.vertexShader=geometry+s.vertexShader.replace('#include <begin_vertex>',projectRay);
    s.fragmentShader=helpers+s.fragmentShader.replace('#include <color_fragment>',paint)
      .replace('#include <emissivemap_fragment>',transmit);
  };
  glass.customProgramCacheKey=()=> 'office-closed-v4';
}
