import {rng,signal} from '../../src/base.js';

// Four procedural cells for round, pinnate, parallel-veined leaves and petals.
// Geometry supplies the botanical colours. The sheet is generated once, never downloaded.
function veinSheet(T){
  const rnd=rng(8320), cell=384, canvas=document.createElement('canvas');
  canvas.width=canvas.height=cell*2;
  const p=canvas.getContext('2d');
  p.fillStyle='white';p.fillRect(0,0,cell*2,cell*2);
  p.lineCap='round';
  function stroke(x,y,u,v,w,h,colour,weight){
    p.strokeStyle=colour;p.lineWidth=weight;p.beginPath();p.moveTo(x,y);
    p.quadraticCurveTo(u,v,w,h);p.stroke();
  }
  for(let tile=0;tile<4;tile++){
    p.save();p.translate((tile%2)*cell,Math.floor(tile/2)*cell);
    p.beginPath();p.rect(0,0,cell,cell);p.clip();
    p.fillStyle=['#e9e9df','#e6e4d9','#f2f2e6','#fafaf9'][tile];p.fillRect(0,0,cell,cell);
    if(tile===0){
      p.translate(192,192);
      const mottled=p.createRadialGradient(-56,35,22,0,0,181);
      mottled.addColorStop(0,'#f4f2e1');mottled.addColorStop(.74,'#dde2d6');
      mottled.addColorStop(.91,'#e5e4b6');mottled.addColorStop(1,'#b7aa88');
      p.fillStyle=mottled;p.fillRect(-192,-192,384,384);
      // Primary veins fork into bowed, tapering secondaries. Unequal spacing
      // avoids a stamped spoke pattern across the whole bed.
      const veins=rng(41682);
      for(let i=0;i<15;i++){
        p.save();p.rotate((i+.17*veins())*Math.PI*2/15);
        const L=138+35*veins(),skew=veins()*27-13.5;
        const main=v=>skew*v*v-.193*skew*v;
        for(let j=0;j<7;j++){
          const v=.16+.107*j+veins()*.025;
          for(let s of [-1,1]){
            const x=main(v),h=v*L,delta=(.063+.077*veins())*L;
            const edge=x+s*(h*.16+veins()*7),l=h+delta;
            stroke(x,h,x+s*.11*h,h+delta*.69,edge,l,'#68844b36',1.21);
            stroke(x,h-.74,x+s*.11*h,h+delta*.69-.94,edge,l-.76,'#faf6c482',.9);
            let x1=x+(edge-x)*.51,y1=h+delta*.62;
            for(let q=0;q<3;q++){
              const x2=x1+veins()*11-5,y2=y1+3+veins()*6;
              stroke(x1,y1,x1+.7,y1+4,x2,y2,'#f6f1c65e',.68);x1=x2;y1=y2
            }
          }
        }
        stroke(0,0,-.087*skew,L*.5,.807*skew,L,'#748e5742',2.1);
        stroke(.61,0,.62-.087*skew,L*.5,.807*skew+.56,L,'#ffffe3a9',1.32);
        p.restore();
      }
      for(let i=0;i<592;i++){
        const a=rnd()*6.283,r=177*Math.sqrt(rnd());
        p.fillStyle=i<23?'#75451c81':(i%3?'#f5f3bd91':'#60633849');
        p.beginPath();p.arc(r*Math.sin(a),r*Math.cos(a),i<23?rnd()*3.6:rnd()*1.8,0,6.284);p.fill();
      }
    }else if(tile===1){
      for(let s of [-1,1])for(let j=0;j<96;j++){
        const h=j*5.4,delta=112+Math.sin(j*.1)*16;
        stroke(192,h,192+s*98,h-28,192+s*216,h-delta,
          j%3===1?'#ffffdcd1':'#52503025',j%3===1?2.3:1.4);
      }
      stroke(184,416,192,220,192,-10,'#6f764a83',9);
      stroke(190,416,194,210,192,-10,'#ffffcf',5);
    }else {
      for(let i=0;i<118;i++){
        let x=rnd()*382,bend=tile===2?6:42;
        stroke(x,397,x+rnd()*8,182,x+(192-x)*bend*.003,-10,
          i%2?'rgba(255,255,245,.7)':(tile===2?'#3c491e2d':'#b8978114'),rnd()*2+.45);
      }
    }
    p.restore();
  }
  const tex=new T.CanvasTexture(canvas);tex.flipY=false;
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;tex.name='水生植物 · 叶脉与花丝';
  return tex;
}

export function shoreMaterial(T) {
  const mat=new T.MeshStandardMaterial({name:'水岸 · 叶、花与茎',side:T.DoubleSide,
    map:veinSheet(T),roughness:.64,metalness:0,vertexColors:true});
  mat.defaultAttributeValues={immersion:[0,0,0,0],tether:[0,0,0,0]};
  mat.onBeforeCompile=s=>{
    Object.assign(s.uniforms,{bankTick:signal.time,bankWind:signal.wind,bankRain:signal.wet,
      bankSun:signal.sun,bankNight:signal.night});
    s.vertexShader=`
      uniform float bankTick,bankWind,bankNight;
      uniform vec3 bankSun;
      attribute vec2 flex;
      attribute vec3 corolla;
      attribute vec4 immersion,tether;
      varying vec4 vLamina;
      varying vec2 vTissue;
      vec3 turnPetal(vec3 p,float angle) {
        vec3 dir=normalize(vec3(corolla.x,0.,corolla.y));
        float u=dot(p,dir),c=cos(angle)-1.,s=sin(angle);
        return p+(u*c-p.y*s)*dir+vec3(0.,u*s+p.y*c,0.);
      }
    `+s.vertexShader;
    s.vertexShader=s.vertexShader.replace('#include <beginnormal_vertex>',`
      #include <beginnormal_vertex>
      float petalAngle=0.;
      // Negative immersion.z is reserved for rooted near-shore stems.
      float stemU=0.;
      if(immersion.z<0.){
        stemU=clamp(-position.y*immersion.z,0.,1.);
        float slope=-1.5*immersion.z*stemU*(2.-stemU);
        objectNormal.y-=slope*dot(objectNormal.xz,immersion.xy);
      }
      if(corolla.z>0.){
        float light=bankSun.y-.08*bankNight+.032*sin(dot(instanceMatrix[3].xz-tether.xz,vec2(2.3,1.4)));
        petalAngle=corolla.z*1.549*(1.-smoothstep(.043,.45,light));
        objectNormal=turnPetal(objectNormal,petalAngle);
      }`);
    s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      if(petalAngle>0.){
        vec3 heel=vec3(corolla.x,1.1,corolla.y)*.01;
        transformed=heel+turnPetal(transformed-heel,petalAngle);
      }
      vec3 base=instanceMatrix[3].xyz-tether.xyz;
      float phase=dot(base.xz, vec2(.77,.49));
      vTissue=vec2(0.,step(.001,corolla.z));vLamina=vec4(0.);
      if(corolla.z<0.){
        float age=step(.76,-corolla.z);
        float rim=smoothstep(.093,.17,length(position.xz));
        float freckle=sin(phase*3.81+position.x*52.+position.z*39.)*
                      sin(position.z*75.+phase*1.03-position.x*34.);
        float scar=smoothstep(.42,.96,freckle);
        transformed.xz*=1.+rim*(.03*freckle-scar*(.053+.19*age));
        transformed.y+=rim*freckle*(.0017+.005*age);
        vec3 radius=mat3(instanceMatrix)*vec3(transformed.x,0.,transformed.z);
        float dy=dot(radius.xz*radius.xz,immersion.xy);
        transformed.y+=clamp(dy,-.0046,.0054)/max(.12,instanceMatrix[1].y);
        vLamina=vec4(phase,1.+age,immersion.z,transformed.y*instanceMatrix[1].y-immersion.w);
        vTissue.x=clamp(.18*rim+.053*freckle+.38*scar+age*(.43+.37*freckle+.24*rim)-.229,0.,1.);
      }
      float breeze=sin(bankTick*1.83+phase)*.71+sin(bankTick*2.46-phase*.7)*.29;
      float gust=.47+breeze*.82;
      // A shared breeze in world space, converted into this plant's local axes.
      vec2 east=normalize(instanceMatrix[0].xz);
      mat2 toLocal=mat2(east.x,-east.y,east.y,east.x);
      vec2 windLocal=toLocal*vec2(gust,.37+sin(bankTick*1.39+phase*.75)*.63)*bankWind;
      transformed.xz+=windLocal*flex.x;
      transformed.y+=.0023*breeze*position.x*flex.y;
      if(immersion.z<0.){
        // Zero deflection and slope at the root. The second-order axial
        // shortening keeps a long stem from visibly stretching under load.
        float shape=.5*stemU*stemU*(3.-stemU);
        transformed.xz+=shape*immersion.xy;
        transformed.y+=shape*stemU*immersion.w;
      }
      if(tether.w!=0. && flex.y==0.){
        // Undo the leaf's heave, horizontal offset and tilt progressively down
        // the petiole. At full depth the original world-space anchor is exact.
        mat3 B=mat3(instanceMatrix);
        vec3 tiltAxis=cross(normalize(B[1]),vec3(0.,1.,0.));
        vec3 turn=cross(tiltAxis,B*transformed);
        vec3 delta=turn+cross(tiltAxis,turn)/(1.+normalize(B[1]).y)-tether.xyz;
        float pin=smoothstep(0.,1.,-position.y*abs(tether.w));
        transformed+=pin*(transpose(B)*delta)/vec3(dot(B[0],B[0]),dot(B[1],B[1]),dot(B[2],B[2]));
        if(tether.w<0.)transformed.xz+=windLocal*.004*(1.-pin);
      }`);
    s.fragmentShader='uniform float bankRain; varying vec2 vTissue; varying vec4 vLamina;\n'+s.fragmentShader;
    s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.31,.117,.026),vTissue.x);
      bool leafBlade=vLamina.y>.5;
      float bankFilm=max(bankRain,vLamina.z),dew=0.,droplet=0.,rimWet=0.;
      if(leafBlade){
        vec2 m=(vMapUv-vec2(.25))*4.41;
        float edge=length(m),freckle=sin(vLamina.x+m.x*14.7)*sin(m.y*12.7-vLamina.x);
        float old=step(1.5,vLamina.y);
        float patina=sin(vLamina.x*.83+m.x*2.4-m.y*3.92);
        float scab=sin(33.*m.x+vLamina.x+sin(35.*m.y))*.274;
        vec2 hole=m-.56*vec2(cos(vLamina.x*2.65),sin(vLamina.x*2.65));
        float bite=length(hole*vec2(1.17,.865))+.019*scab;
        if((old>.5&&edge>.78&&freckle+scab>.885)||
          (patina>.772&&bite<.054+.04*old))discard;
        float edgeTint=smoothstep(.904,.991,edge+.006*freckle);
        vec3 pigment=mix(vec3(.26,.092,.024),vec3(.075,.018,.005),edgeTint);
        float spot=max(.115+.19*patina,.75*old);
        diffuseColor.rgb=mix(diffuseColor.rgb,pigment,
          max(.83*edgeTint,smoothstep(.801,1.016,freckle+scab)*spot+old*.21));
        diffuseColor.rgb*=mix(vec3(.89,.93,.79),vec3(1.03,1.025,1.),.54+.46*patina);
        // Discontinuous wetting leaves tiny convex beads on the wax coating.
        // Their slope is calculated from a cap profile in physical leaf space.
        rimWet=1.-smoothstep(-.00021,.00126,vLamina.w);
        if(bankFilm>.016){
          vec2 cell=m*8.46+vec2(vLamina.x*.793,vLamina.x*.925);
          vec2 p=floor(cell),u=fract(cell)-.5;
          vec3 a=fract(vec3(p.xyx)*vec3(.117,.219,.154));
          a+=dot(a,a.zxy+19.777);
          vec3 rnd=fract((a.xyx+a.yzz)*a.zxy);
          u+=(rnd.xy-.5)*.631;
          float R=.047+.114*pow(rnd.x,2.);
          float cap=max(0.,1.-dot(u,u)/(R*R));
          float chosen=smoothstep(rnd.z,rnd.z+.071,bankFilm*.44);
          droplet=sqrt(cap)*chosen*R*.019;
          dew=chosen*smoothstep(0.,.252,cap);
        }
      }`);
    s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor=mix(leafBlade?.392:.64,.268,bankFilm);
      roughnessFactor=mix(roughnessFactor,.108,max(rimWet,dew));`);
    s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      vec3 bankPX=dFdx(-vViewPosition),bankPY=dFdy(-vViewPosition);
      vec2 bankGrad=vec2(dFdx(droplet),dFdy(droplet));
      if(dew>.0){
        vec3 U=cross(bankPY,normal),V=cross(normal,bankPX);
        float det=dot(bankPX,U);
        normal=normalize(normal*max(.000000001,abs(det))-sign(det)*dew*(bankGrad.x*U+bankGrad.y*V));
      }`);
    s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
      // Thin tissue transmits diffuse sky light along the leaf margin.
      outgoingLight+=reflectedLight.indirectDiffuse*(leafBlade?.117:vMapUv.y<.5?.42:.22);
      outgoingLight+=reflectedLight.indirectDiffuse*(vTissue.y*.147+(vMapUv.y>.5&&vMapUv.x<.5?.18:0.));
      outgoingLight+=reflectedLight.directDiffuse*.036;
      if(leafBlade)outgoingLight*=mix(vec3(.934,.952,.913),vec3(.842,.846,.79),max(rimWet,bankFilm)*.81);
      #include <opaque_fragment>`);
  };
  mat.customProgramCacheKey=()=> 'sustech-plant-tissue-7';
  return {mat};
}
