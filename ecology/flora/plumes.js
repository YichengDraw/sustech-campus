// White, arching fountain grass in the 2021 view across the Dasha River.
// The first five seed heads and fifteen leaves stay in place across both LODs.
import {rng,signal} from '../../src/base.js';

const {sin,cos,PI}=Math;

export function foxtail(T,near){
  const p=[],n=[],c=[],uv=[],indices=[],random=rng(53681);
  const palette=[0x8c9946,0x667531,0x97a451,0x96ab4a,0x6a862c,0x879f40,0x728439,0x9ca261];
  // A rib is a tapered strip. 'tilt' rotates it about the axis of the culm.
  function rib(a,tilt,steps,kind,colour,curve){
    const x=cos(a),z=sin(a),off=p.length/3;
    const [u,w]=kind===2?[.752,.244]:kind===1?[.313,.028]:[.242,.215];
    for(let i=0;i<=steps;i++){
      const t=i/steps,[r,y,angle,radius,light]=curve(t);
      const b=tilt+(kind===0?t*.8:.0);
      const ox=sin(b)*cos(angle),oy=-sin(b)*sin(angle),oz=cos(b);
      const dx=ox*x-oz*z,dz=ox*z+oz*x;
      for(let side of [-1,1]){
        p.push(x*r+side*radius*dx,y+side*radius*oy,z*r+side*radius*dz);
        const k=kind===2?.47:.29;
        const nx=x*.32+side*k*dx,nz=z*.32+side*k*dz,ny=.9+side*k*oy;
        const m=1/Math.hypot(nx,ny,nz);
        n.push(nx*m,ny*m,nz*m);
        const shade=light*(1+side*(kind===0?.115:.035));
        c.push(colour.r*shade,colour.g*shade,colour.b*shade);
        uv.push(u+side*w,.014+.972*t);
      }
      const j=off+2*i;
      if(i)indices.push(j-2,j-1,j,j,j-1,j+1);
    }
  }

  // Basal leaves fold under their own weight, lower and longer at the rim.
  for(let i=0;i<(near?28:15);i++){
    const a=i*2.399963+random()*.49;
    const rim=Math.sqrt(random()),radius=.015+.158*rim;
    const spread=(.106+.255*rim)*(.765+.26*random());
    const shank=.18+.32*(1-rim)+random()*.18;
    const lean=.067+.115*rim;
    const turn=.59+1.68*rim**1.8+.33*random();
    const arc=(spread-shank*sin(lean))/(cos(lean)-cos(lean+turn));
    const width=(near?.0087:.018)*(.7+.67*random());
    const colour=new T.Color(palette[Math.floor(random()*palette.length)]);
    rib(a,random()*1.69-.945,near?5:2,0,colour,t=>{
      const angle=lean+turn*Math.max(0,1.25*t-.25);
      const r=radius+(t?shank*sin(lean):0)+arc*(cos(lean)-cos(angle));
      const y=-.033+(t?shank*cos(lean):0)+arc*(sin(angle)-sin(lean));
      const w=width*(.69+.78*t)*(.024+.976*(1-t)**.66);
      return [r,y,angle,w,.28+1.45*t**.68];
    });
  }

  // Azimuth, root radius, head insertion height, reach, droop, spike length,
  // change in tangent along the spike and nominal half width of the bristles.
  const stems=[
    [2.23,.026,.896,.079,.126,.208,.36,.024],
    [3.49,.094,.736,.228,.343,.205,.87,.024],
    [ .32,.073,.646,.212,.316,.236,.89,.027],
    [4.94,.046,.787,.169,.213,.182,.56,.022],
    [1.40,.129,.521,.215,.278,.178,.92,.022],
    [5.81,.082,.574,.187,.313,.191,.81,.026]
  ];
  for(const [i,[a,root,height,reach,sag,len,turn,w]] of stems.entries()){
    if(!near&&i>=5)break;
    // Reserve one straight segment inside the tuft and spend the remaining
    // vertices on the visible bend. Its circular arc ends tangent to the head.
    const bend=Math.atan2(reach*2.82,height+.033-2*sag);
    const R=reach/(1-cos(bend)),heel=height-R*sin(bend);
    const stem=t=>{
      const b=bend*Math.max(0,1.2*t-.2);
      return [root+R*(1-cos(b)),t?heel+R*sin(b):-.033,b,
        (near?.0033:.0073)*(1-.34*t),.51+.97*t];
    };
    const [r,y,angle]=stem(1);
    const spike=t=>{
      const theta=angle+t*turn,arc=len/turn;
      return [r+arc*(cos(angle)-cos(theta)),y+arc*(sin(theta)-sin(angle)),theta,
        w*(near?.93:1.08)*(.19+.81*sin(PI*t)**.29)*(1.05-.18*t),.51+.48*t];
    };
    const stalk=new T.Color(i%3?0x9d9f5e:0x86904d);
    const plume=new T.Color([0xf8eed0,0xe9d497,0xe8daba][i%3]);
    for(let j=0;j<2;j++){
      const tilt=.31*sin(13*a)+j*PI*.5;
      if(near||!j)rib(a,tilt,near?6:2,1,stalk,stem);
      rib(a,tilt,near?4:2,2,plume,spike);
    }
  }
  const g=new T.BufferGeometry();
  for(const [key,attr,k] of [['position',p,3],['normal',n,3],['uv',uv,2],['color',c,3]])
    g.setAttribute(key,new T.Float32BufferAttribute(attr,k));
  g.setIndex(indices);
  return g;
}

// Left half of the atlas holds leaf veins, right half the translucent spikelets.
// Bristles emerge in loose groups along the central axis and point to the tip.
function awns(T){
  const canvas=document.createElement('canvas');
  canvas.width=256;canvas.height=512;
  const ctx=canvas.getContext('2d'),r=rng(981);
  ctx.fillStyle='#eeeecf';ctx.fillRect(0,0,128,512);
  ctx.fillStyle='#ffffff0b';ctx.fillRect(128,0,128,512);
  ctx.lineCap='round';
  const line=(x,y,cx,cy,tx,ty,col,w)=>{
    ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(cx,cy,tx,ty);
    ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke();
  };
  for(let i=0;i<95;i++){
    const x=6+r()*111;
    line(x,-2,x+r()*4,216,x,514,i%2?'#ffffffaa':'#73733830',r()*1.5+.65);
  }
  line(61,0,63,252,62,512,'#ffffee',5);
  line(65,0,65,252,65,512,'#716e4237',2);
  line(192,0,192,255,192,506,'#c3a961',7);
  for(let j=0;j<86;j++){
    const y=j*5.78+4*r(),side=j%2?-1:1,skew=12*r()-6;
    const l=8+r()*7;
    line(192,y,192+side*9,y+4,192+side*l,y+15,'#deb86e',4.6);
    for(let k=0;k<9;k++){
      const w=side*(9+51*r()**1.65),dy=8+29*r(),sy=y+skew+6*r();
      line(192,sy,192+w*.72,sy+dy*.27,192+w,sy+dy,
        ['#fff7ce','#fffae2','#fffee9','#fffcf3','#fff9df','#d4b982'][k%6],.63+r()*1.24);
    }
  }
  const t=new T.CanvasTexture(canvas);
  t.flipY=false;t.anisotropy=4;t.colorSpace=T.SRGBColorSpace;
  t.name='大沙河 · 叶脉与白色穗毛';
  return t;
}

export function foxtailMat(T){
  const map=awns(T);
  const mat=new T.MeshLambertMaterial({
    name:'大沙河 · 白穗观赏草',map,vertexColors:true,side:T.DoubleSide,
    alphaTest:.39,alphaToCoverage:true
  });
  mat.onBeforeCompile=s=>{
    Object.assign(s.uniforms,{plumeBreeze:signal.wind,plumeTime:signal.time});
    s.vertexShader='uniform float plumeBreeze,plumeTime;\n'+s.vertexShader
      .replace('#include <color_vertex>',`
        #include <color_vertex>
        #ifdef USE_INSTANCING_COLOR
          if(uv.x>.5)vColor.rgb=mix(vColor.rgb,color.rgb,.86);
        #endif`)
      .replace('#include <begin_vertex>',`
        #include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 root=instanceMatrix[3].xyz;
        #else
          vec3 root=modelMatrix[3].xyz;
        #endif
        float phase=root.x*.72-root.z*.45;
        float free=smoothstep(.08,1.1,position.y)*plumeBreeze;
        transformed.x+=free*(.056*sin(phase+plumeTime*1.392)+.017*sin(plumeTime*3.021-root.z));
        transformed.z+=free*(.065*cos(phase-plumeTime*1.158)+.014*sin(plumeTime*4.3+root.x));`);
    s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',`
       #include <normal_fragment_begin>
       if(!gl_FrontFacing)normal=-normal;`)
      .replace('#include <alphatest_fragment>',`
        float width=clamp(.41*fwidth(diffuseColor.a),.055,.245);
        diffuseColor.a=smoothstep(alphaTest-width,alphaTest+width,diffuseColor.a);
        if(diffuseColor.a<.01)discard;`)
      .replace('#include <opaque_fragment>',`
        outgoingLight+=reflectedLight.indirectDiffuse*(vMapUv.x>.5?.33:.19);
        #include <opaque_fragment>`);
  };
  mat.customProgramCacheKey=()=> 'sustech-foxtail-1';
  mat.addEventListener('dispose',()=>map.dispose());
  return mat;
}
