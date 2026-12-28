// Independent light transmittance of the three roller shades. Only daylight
// and the window reflection are attenuated. The screen and fixtures keep
// independent dimming from the room's switch circuit.
const daylight=`
 if(sciP.x>.24&&sciP.x<10.535&&sciP.y>15.063&&sciP.y<18.486&&sciP.z>180.129&&sciP.z<186.227){
     float x=sciP.x;
     float reach=.395+.281*x;
     float t0=smoothstep(182.59-reach,182.59+reach,sciP.z);
     float t1=smoothstep(184.501-reach,184.501+reach,sciP.z);
     float loss=mix(mix(cseCover.x,cseCover.y,t0),cseCover.z,t1);
     float shade=loss*(.625+.234*(1.-smoothstep(.71,9.86,x)));
     reflectedLight.directDiffuse*=1.-shade;
     reflectedLight.directSpecular*=1.-shade;
     reflectedLight.indirectDiffuse*=1.-.487*shade;
     reflectedLight.indirectSpecular*=1.-.563*shade;
 }
`;
const mirror=`
 {
    vec3 eye=scLocalOf(cameraPosition-scRoot);
    vec3 n=scLocalOf(inverseTransformDirection(normal,viewMatrix));
    vec3 d=reflect(normalize(sciP-eye),n);
    float fres=pow(1.-clamp(dot(d,n),0.,1.),4.);
    if(d.x>.075&&n.y>.87){
       vec2 hit=sciP.zy+(10.255-sciP.x)*d.zy/d.x;
       vec2 uv=.5+(hit-vec2(183.496,17.112))/vec2(2.887,2.199);
       vec2 inside=1.-smoothstep(vec2(.41),vec2(.622),abs(uv-.5));
       if(inside.x*inside.y>.002){
          vec3 slide=textureLod(cseSlide,clamp(uv,.013,.987),5.23+1.22*fres).rgb;
          outgoingLight+=inside.x*inside.y*vec3(1.,.948,.924)*slide*(.041+.367*fres);
       }
    }
    if(d.x<-.072&&n.y>.869){
       vec2 hit=sciP.zy+(.225-sciP.x)*d.zy/d.x;
       vec2 windowDistance=abs(hit-vec2(183.3085,17.144))-vec2(2.09,1.014);
       float area=1.-smoothstep(-.14,.418,max(windowDistance.x,windowDistance.y));
       float close=mix(mix(cseCover.x,cseCover.y,smoothstep(182.27,182.92,hit.x)),cseCover.z,smoothstep(184.21,184.862,hit.x));
       float through=smoothstep(17.841-2.12*close,18.097-2.12*close,hit.y);
       float glass=(1.-sciNight)*(1.-through*.611)*area;
       outgoingLight+=glass*(.027+.33*fres)*vec3(.771,.857,1.);
    }
 }
`;
const fixtures=`
 {
    vec3 eye=scLocalOf(cameraPosition-scRoot);
    vec3 n=scLocalOf(inverseTransformDirection(normal,viewMatrix));
    vec3 d=reflect(normalize(sciP-eye),n);
    float grazing=1.-abs(dot(d,n));
    if(d.y>.043){
      vec2 hit=sciP.xz+d.xz*(18.353-sciP.y)/d.y;
      float center=min(min(abs(hit.x-9.532),abs(hit.x-6.558)),min(abs(hit.x-4.179),abs(hit.x-1.203)));
      float edge=max(abs(abs(hit.y-183.164)-1.2)-.578,center-.268);
      float light=1.-smoothstep(.015,.176+.211*grazing,edge);
      outgoingLight+=scPower*light*vec3(1.,.987,.961)*specularFactor;
    }
 }
`;
export function finishCse(k){
 if(!k.cseClosure)return;
 for(const key of ['cseOak','cseMetal','cseLeather','cseCarpet','csePrint','inside','trim','plaster','hall','fabric','seatBase']){
    const m=k.mat[key],old=m.onBeforeCompile,prior=m.customProgramCacheKey();
    const spec=['cseOak','cseMetal','cseLeather'].includes(key);
    const factor=key==='cseOak'?'(.034+.195*grazing*grazing)':key==='cseMetal'?'(.406+.388*grazing)':'(.018+.055*grazing)';
    m.onBeforeCompile=function(s,r){
       old.call(this,s,r);
       if(!s.fragmentShader.includes('varying vec3 sciP'))return;
       const head='#include <aomap_fragment>',end='#include <opaque_fragment>';
       s.uniforms.cseCover=k.cseClosure;
       s.fragmentShader='uniform vec3 cseCover;\n'+s.fragmentShader.replace(head,daylight+'\n'+head);
       if(spec)s.fragmentShader=s.fragmentShader.replace(end,fixtures.replace('specularFactor',factor)+'\n'+end);
       if(key==='cseOak'){
         s.uniforms.cseSlide={value:k.mat.cseScreen.map};
         s.fragmentShader='uniform sampler2D cseSlide;\n'+s.fragmentShader.replace(end,mirror+'\n'+end)
       }
    };
    m.customProgramCacheKey=()=>prior+'-cse-shade'+(spec?key:'')
 }
}

