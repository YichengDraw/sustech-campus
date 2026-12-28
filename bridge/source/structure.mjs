import * as T from 'three';
import {mat,mesh} from './parts.mjs';

// Positions, indices, normals, RGB values and collision boxes all come from
// the exact same build() call. This shader only changes surface response.
export function structure(scene,data,grain,toward){
  const bytes=Uint8Array.from(atob(data.bytes),s=>s.charCodeAt(0));
  const elements=new Uint16Array(bytes.buffer,data.verts*28,3*data.triangles);
  const p=new Float32Array(data.verts*3),n=new Float32Array(p.length),c=new Float32Array(p.length);
  const fields=new Float32Array(bytes.buffer,0,7*data.verts);
  const packed=new Uint32Array(bytes.buffer,0,fields.length);
  const color=new T.Color();
  for(let i=0;i<data.verts;i++){
    for(let j=0;j<3;j++){
      p[3*i+j]=fields[7*i+j];
      n[3*i+j]=fields[7*i+j+3];
    }
    color.setHex(packed[7*i+6]).toArray(c,i*3);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(p,3));
  g.setAttribute('normal',new T.BufferAttribute(n,3));
  g.setAttribute('color',new T.BufferAttribute(c,3));
  g.setIndex(new T.BufferAttribute(elements,1));
  g.computeBoundingSphere();
  const m=mat(0xffffff,.462,.13,{vertexColors:true});
  const uniforms={
    uGrain:{value:grain},uCar:{value:new T.Vector4()},uMood:{value:0},
    uTraffic:{value:new T.Vector2()},uSunVec:{value:toward}
  };
  m.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,uniforms);
    shader.vertexShader='varying vec3 vPt,vDir;\n'+shader.vertexShader
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        vPt=position; vDir=normal;`);
    shader.fragmentShader=`
      varying vec3 vPt,vDir;
      uniform sampler2D uGrain;
      uniform vec4 uCar;
      uniform float uMood;
      uniform vec2 uTraffic;
      uniform vec3 uSunVec;
      float bxDist(vec2 pt,vec2 ext){
        vec2 q=abs(pt)-ext;
        return length(max(q,0.))+min(max(q.x,q.y),0.);
      }
      float seam(float x,float per,float thickness){
        float w=max(.001,fwidth(x)*.78);
        float edge=abs(fract(x/per+.5)-.5)*per;
        return (1.-smoothstep(thickness,thickness+w,edge))*min(1.,thickness/w);
      }
    `+shader.fragmentShader;
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <color_fragment>',`
        #include <color_fragment>
        vec3 N=vDir;
        vec2 coord=vPt.xy;
        vec2 pos=abs(coord);
        float z=vPt.z;
        vec2 dv=coord-uCar.xy;
        vec2 vehicle=vec2(dot(dv,vec2(uCar.w,-uCar.z)),dot(dv,uCar.zw));
        bool asphalt=N.z>.905&&abs(z)<.0006;
        bool deck=N.z>.85&&abs(z-.162)<.0015;
        bool painted=N.z>.81&&z>.001&&z<.025;
        float rough=.495,metal=.071;
        vec3 noiseCol=texture2D(uGrain,coord*.374).rgb-.5;
        float micro=texture2D(uGrain,coord*.093).r-.5;
        float ambient=1.;
        if(asphalt||painted){
          vec3 field=texture2D(uGrain,coord*vec2(.0141,.00213)).rgb-.5;
          float batch=texture2D(uGrain,coord*.0014).b-.5;
          float fleck=noiseCol.x*.914+noiseCol.y*.365+micro*.216+field.y*.117+batch*.087;
          diffuseColor.rgb*=asphalt?(.861+fleck):(.962+fleck*.42);
          float kerb=bxDist(vec2(pos.x-8.55,pos.y),vec2(2.03,33.305));
          float fence=bxDist(vec2(pos.x-10.14,pos.y),vec2(.28,56.));
          float end=55.275-pos.y;
          float d=max(.0,min(kerb,min(fence,end)));
          ambient*=1.-.474*exp(-8.1*d)-.16*exp(-2.*d);
          rough=(asphalt?.731:.569)+field.x*.088+noiseCol.g*.103;
          metal=.024;
          if(asphalt)diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.15,1.14,1.09),exp(-2.7*d));
        }else if(deck){
          float line=max(seam(coord.y,1.85,.007),seam(coord.x-6.621,.606,.005));
          float tactile=step(8.451,pos.x)*step(pos.x,8.754);
          float strips=seam(pos.x-8.46,.053,.006);
          diffuseColor.rgb*=.983+noiseCol.x*.251+micro*.173-line*.21-strips*tactile*.316;
          ambient*=1.-.23*exp(-3.7*abs(pos.x-7.05))-.173*exp(-5.1*abs(pos.x-10.17));
          rough=.674;
        }else if(z>.06){
          vec2 q=vPt.xy+vPt.z*vec2(.122,.813);
          float mottled=texture2D(uGrain,q*.0249).r-.5;
          float soiled=texture2D(uGrain,q*vec2(.045,.00136)).b-.5;
          float light=smoothstep(.47,2.,z);
          diffuseColor.rgb*=1.+(.061*mottled+.037*soiled+noiseCol.x*.042)*(1.-.631*light);
          rough=mix(.462,.257,light)+.034*soiled;
          metal=mix(.157,.298,light);
          ambient*=mix(.608,1.,smoothstep(.0,.736,z));
          if(z>1.62)ambient*=1.-.076*max(0.,-N.z);
        }else{
          float damp=smoothstep(-4.879,-4.123,z);
          float grime=texture2D(uGrain,vPt.xy*.0217+vPt.z*.0135).r-.5;
          diffuseColor.rgb*=mix(.37,.977,damp)+grime*.16+micro*.11;
          rough=.769;
        }
        if(z<.044&&N.z>.91){
          float belly=bxDist(vehicle,vec2(.785,1.824));
          float tyre=length(abs(vehicle)-vec2(.819,1.37));
          ambient*=1.-.73*exp(-4.8*max(belly,-.0));
          ambient*=1.-.754*exp(-9.41*tyre);
        }
        diffuseColor.rgb*=ambient;
      `)
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=rough;')
      .replace('#include <metalnessmap_fragment>','float metalnessFactor=metal;')
      .replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        if(asphalt||painted||deck){
          normal=normalize(normal+(viewMatrix*vec4(noiseCol.xy,0.,0.)).xyz*(asphalt?.32:.107));
        }`)
      .replace('#include <opaque_fragment>',`
        if(z<.043&&N.z>.92){
          vec2 dr=abs(vehicle)-vec2(.814,1.37);
          float stopShadow=length(dr*vec2(.83,1.303));
          outgoingLight*=1.-.691*exp(-8.557*stopShadow);
        }
        if(z<2.5&&uMood>.08){
          float x=abs(vehicle.x),y=vehicle.y;
          float rim=max(0.,.82-abs(z-.58));
          float beam=smoothstep(2.184,3.124,y)*(1.-smoothstep(6.,22.,y));
          float spread=.318+.251*max(y,0.);
          float a=(x-.619)/spread;
          float base=beam*exp(-1.52*a*a)*exp(-.049*y)*rim;
          float red=exp(-1.22*abs(y+2.441)-2.33*abs(x-.671))*smoothstep(2.16,2.45,-y);
          outgoingLight+=uMood*(vec3(.84,.936,1.054)*base*.68+
            red*mix(vec3(.517,.018,.004)*(.346+uTraffic.x),vec3(.219,.249,.28),uTraffic.y));
        }
        #include <opaque_fragment>
      `);
  };
  const bridge=mesh(scene,m,g);
  return {
    bridge,
    update(s,mood){
      uniforms.uCar.value.set(s.x,s.y,Math.sin(s.a),Math.cos(s.a));
      uniforms.uMood.value=mood;
      uniforms.uTraffic.value.set(+s.braking,+(s.dir<0));
    }
  };
}

// Visible bridge ribs in the clearcoat, drawn by intersecting each reflected
// ray with the two arch planes and the overhead brace plane. This runs in
// car fragments only and tracks the car continuously through the span.
export function reflectArches(material,strength,grain){
  const tint={value:new T.Color()};
  const glazing=material.transparent;
  material.onBeforeCompile=shader=>{
    shader.uniforms.mirrorMix={value:strength};
    shader.uniforms.reflectedTint=tint;
    shader.uniforms.bodyGrain={value:grain};
    shader.vertexShader='varying vec3 coachPt;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      coachPt=position;`);
    shader.fragmentShader=`
      uniform float mirrorMix;
      uniform vec3 reflectedTint;
      uniform sampler2D bodyGrain;
      varying vec3 coachPt;
    `+shader.fragmentShader;
    if(glazing){
      shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        if(coachPt.y<-.737&&coachPt.z>.957&&abs(coachPt.x)<.616){
          float row=(coachPt.y+.012*coachPt.x*coachPt.x)*13.38;
          float wire=abs(fract(row)-.5);
          float width=max(.001,fwidth(row));
          float amount=(1.-smoothstep(.007,.007+width,wire))*min(.635,.018/width);
          diffuseColor.rgb+=amount*vec3(.306,.134,.047);
        }`);
    }else{
      shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        vec3 fleck=texture2D(bodyGrain,(coachPt.xy+vec2(.379,.803)*coachPt.z)*.674).rgb-.5;
        float sill=mix(.696,1.,smoothstep(.116,.779,coachPt.z));
        float rim=abs(length(vec2(abs(coachPt.y)-1.37,coachPt.z-.344))-.403);
        diffuseColor.rgb*=sill*(1.+.088*fleck.g)*(1.-.137*exp(-89.*rim));`)
        .replace('#include <roughnessmap_fragment>',`
          #include <roughnessmap_fragment>
          roughnessFactor+=.058*fleck.y;`);
    }
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 dir=normalize(vViewPosition);
      vec3 eye=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
      vec3 R=inverseTransformDirection(reflect(-dir,normal),viewMatrix);
      float tx=(sign(R.x)*6.71-eye.x)/(R.x+1.e-6);
      vec3 wall=eye+R*tx;
      float t=(wall.y+30.98)/63.346;
      float h=.057+44.04*t*(1.-t);
      float r=abs(wall.z-h);
      float width=.135+min(.79,fwidth(r));
      float arch=(1.-smoothstep(.18,.445+width,r))*step(.0,tx)*step(0.,t)*step(t,1.);
      float rod=abs(fract(t*12.+.5)-.5)*5.28;
      arch=max(arch,.38*(1.-smoothstep(.0,.127+min(fwidth(rod),.288),rod))*step(.0,wall.z)*step(wall.z,h)*step(.0,tx));
      vec3 roof=eye+R*((11.426-eye.z)/(abs(R.z)+1.e-6));
      float beam=abs(fract((roof.y-.693)/4.897+.5)-.5)*4.897;
      float edge=clamp(.72*fwidth(beam),.048,.591);
      float bright=(1.-smoothstep(.154-edge,.154+edge,beam))*min(1.,.27/edge);
      arch=max(arch,bright*step(abs(roof.y),15.73)*step(abs(roof.x),6.73)*step(.0,R.z));
      float F=.199+.743*pow(1.-max(0.,dot(normal,dir)),3.);
      outgoingLight+=reflectedTint*(arch*mirrorMix*F);
      #include <opaque_fragment>`);
  };
  return index=>tint.value.set([0xe4e8eb,0xf9d9bc,0x846f83][index]);
}
