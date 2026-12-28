import {D,signal,col,rng,TAU,V} from '../../src/base.js';
import {Soup} from '../../src/geom.js';

// A lateral spray of pond-cypress shoots. The needles form small overlapping
// fans, with a bent growing tip. All branches use the same offline atlas.
function sprig(T){
  const c=document.createElement('canvas');c.width=c.height=512;
  const p=c.getContext('2d'),r=rng(1018);p.lineCap='round';
  function curve(a,b,m,n,u,v,w,k){
    p.beginPath();p.moveTo(a,b);p.quadraticCurveTo(m,n,u,v);
    p.strokeStyle=k;p.lineWidth=w;p.stroke();
  }
  const green=['#d3dcae','#e1eda8','#bece95','#9cae72','#d5dea3','#9fba79'];
  curve(255,509,256,292,237,51,4.4,'#938569');
  for(let k=0;k<19;k++){
    const t=k/19,s=k%2?1:-1;
    const ax=255-t*t*18,ay=501-t*412;
    const bx=ax+s*(148+69*r())*(1-.52*t),by=ay-52-r()*62;
    const cx=(bx+ax)*.5,cy=ay-(97+36*r())*(1-.37*t);
    curve(ax,ay,cx,cy,bx,by,2.8,'#b4b97a');
    for(let j=0;j<7;j++){
      const u=(j+.39)/7,v=1-u,X=ax*v*v+2*cx*v*u+bx*u*u,Y=ay*v*v+2*cy*v*u+by*u*u;
      const length=(35+r()*63)*(1-.52*t),tilt=(r()-.23)*.96*s;
      const U=X+length*tilt,W=Y-length*(.85-.59*u);
      curve(X,Y,X+length*.28*tilt,Y-length*.7,U,W,1.8,green[j%6]);
      for(let m=0;m<14;m++){
        let f=m/14,g=1-f,h=(m%2?1:-1)*(3+7*r())*(1-.51*f);
        let x=X+length*tilt*(f*f+.56*f*g),y=g*g*Y+2*g*f*(Y-length*.7)+f*f*W;
        const dv=6+r()*9;
        curve(x,y,x+h*.73,y-dv*.42,x+h+tilt*dv,y-dv,1.37+r()*.84,green[(m+j+k)%6]);
      }
    }
  }
  const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;
  texture.name='池杉 · 螺旋针叶';
  return texture;
}
function foliage(T){
  const mat=new T.MeshLambertMaterial({name:'池杉 · 新梢',map:sprig(T),side:T.DoubleSide,
    alphaTest:.22,vertexColors:true,forceSinglePass:true});
  mat.onBeforeCompile=s=>{
    Object.assign(s.uniforms,{clock:signal.time,wind:signal.wind});
    s.vertexShader='uniform float wind,clock;\n'+s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      float phase=dot(position.xz,vec2(.42,.26));
      float gain=(.042*sin(phase+clock*1.73)+.013*sin(phase*2.3+clock*3.04))*wind;
      transformed.xz+=vec2(1.,.47)*gain*uv.y;
      transformed.y+=.25*gain*uv.y;`);
    s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',`
      #include <normal_fragment_begin>
      if(!gl_FrontFacing)normal=-normal;`);
  };
  mat.customProgramCacheKey=()=> 'pond-cypress';
  return mat;
}

const arr=v=>[v.x,v.y,v.z],Y=V(0,1,0);
function cap(body,p,q,r,R,c,count=5,flute=false){
  const v=q.clone().sub(p),len=v.length();v.normalize();
  const u=V().crossVectors(v,Math.abs(v.y)<.92?Y:V(1,0,0)).normalize(),w=V().crossVectors(v,u);
  let left=null,top=null;
  for(let i=0;i<=count;i++){
    const a=TAU*i/count;
    const d=u.clone().multiplyScalar(Math.cos(a)).addScaledVector(w,Math.sin(a));
    const width=flute?1+.12*Math.sin(5*a)+.053*Math.sin(8*a):1;
    const A=arr(p.clone().addScaledVector(d,r*width)),B=arr(q.clone().addScaledVector(d,R*width));
    if(i){
      body.quad(left,A,B,top,c,.87/count,len*.84,i*.87/count,p.y*.84);
      if(count>8){
        const k=body.n.length-12,prev=a-TAU/count;
        for(let j=0;j<4;j++){
          const b=j===1||j===2?a:prev;
          body.n[k+3*j]=u.x*Math.cos(b)+w.x*Math.sin(b);
          body.n[k+3*j+1]=u.y*Math.cos(b)+w.y*Math.sin(b);
          body.n[k+3*j+2]=u.z*Math.cos(b)+w.z*Math.sin(b);
        }
      }
    }
    left=A;top=B;
  }
}
function spray(leaf,p,q,width,twist,c){
  const d=q.clone().sub(p).normalize();
  const side=V().crossVectors(d,Math.abs(d.y)>.92?V(1,0,0):Y).normalize().applyAxisAngle(d,twist);
  const A=p.clone().addScaledVector(side,-width*.5),B=p.clone().addScaledVector(side,width*.5);
  const C=q.clone().addScaledVector(side,width*.5),E=q.clone().addScaledVector(side,-width*.5);
  leaf.quad(arr(A),arr(B),arr(C),arr(E),c);
  let k=leaf.n.length-12;
  for(const v of [A,B,C,E]){
    const n=v.clone().sub(p);n.y=Math.abs(n.y)*.38+.39;n.normalize();
    leaf.n[k++]=n.x;leaf.n[k++]=n.y;leaf.n[k++]=n.z;
  }
}
function support(struts,r,x,y,z,rad,j){
  const top=1.36+.36*r(),a=TAU*r(),stem=V(x,y+top,z);
  const bands=0x355344;
  cap(struts,V(x,y+top-.08,z),V(x,y+top+.066,z),rad*1.19,rad*1.16,bands,13);
  for(let i=0;i<3;i++){
    const b=a+i*TAU/3,side=V(Math.sin(b),0,Math.cos(b));
    const material=(j+i*2)%5===2?0xc6ab78:0x9aa7ae;
    const A=V(x,y-.27,z).addScaledVector(side,1.04+r()*.46),B=stem.clone().addScaledVector(side,rad+.026);
    const C=A.clone().lerp(B,1.072);
    cap(struts,A,C,.028,.024,material,7);
    cap(struts,B.clone().lerp(A,.052),B.clone().lerp(A,.008),.031,.031,0x576d68,7);
    cap(struts,C.clone().lerp(B,.17),C,.026,.026,0x56655c,7);
    const knot=stem.clone().addScaledVector(side,rad+.054);
    cap(struts,V(knot.x,knot.y-.024,knot.z),V(knot.x,knot.y+.035,knot.z),.014,.013,0xceb992,5);
  }
  for(let t of [-.047,.023]){
    cap(struts,stem.clone().addScaledVector(Y,t),stem.clone().addScaledVector(Y,t+.014),rad+.052,rad+.052,0x657975,14);
  }
}

export function buildCypress(T,group,y,grove,collision){
  const wood=new Soup(),stakes=new Soup(),needles=new Soup(),random=rng(177);
  const canopy=foliage(T);
  for(const [j,[x,z,h]] of grove.entries()){
    const r=random,scale=h/6.66;
    const bark=col(0xe9dbb8).multiplyScalar(.81+random()*.36);
    const lean=V((r()-.5)*.29,0,(r()-.5)*.29);
    const base=V(x,y,z),rad=.085*scale+.013*r();
    function axis(t){return base.clone().addScaledVector(lean,t*t).addScaledVector(Y,h*t)}
    const profile=[[-.13,2.6],[0,2.16],[.054,1.44],[.125,1.09],[.29,.94],[.48,.72],[.74,.45],[.91,.18],[1,.031]];
    for(let i=1;i<profile.length;i++){
      const [f,b]=profile[i-1],[g,t]=profile[i];
      cap(wood,axis(f),axis(g),b*rad,t*rad,bark.clone().multiplyScalar(i<3?.62:1),i<6?14:8,true);
    }
    support(stakes,r,x,y,z,rad,j);
    collision.push({center:[x,y+1.12,z],cylinder:[4.53,rad*1.72],group:'tree'});
    const n=22+Math.floor(7*r()),start=.229+.12*r();
    const hue=col(j%6===0?0xc99a55:j%7===4?0xd89c49:0x92a667);
    const a0=r()*TAU;
    for(let k=0;k<n;k++){
      const t=k/n,a=k*2.399963+a0+r()*.33;
      const R=(.56+.87*r())*scale*(1-.56*t*t);
      const stem=axis(start+t*(.982-start));
      const out=V(Math.cos(a),0,Math.sin(a)),side=V(-out.z,0,out.x);
      const b=stem.clone().addScaledVector(out,.51*R).addScaledVector(Y,.16+.31*r());
      const d=b.clone().addScaledVector(out,.49*R).addScaledVector(side,.34*(r()-.5)).addScaledVector(Y,.31*r()-.16);
      cap(wood,stem,b,.022-.011*t,.008,bark,4);
      cap(wood,b,d,.008,.003,bark,3);
      for(let i=0;i<6;i++){
        const f=(i+.6)/6;
        const p=f>.52?b.clone().lerp(d,(f-.52)*2.08):stem.clone().lerp(b,f*1.93);
        const reach=(.266+.228*r())*(1-.37*t);
        const Q=p.clone().addScaledVector(out,reach*(1+.37*r())).addScaledVector(Y,.135+r()*.23);
        Q.addScaledVector(side,((i%2?1:-1)*.93+r()*.63)*reach);
        const c=hue.clone().multiplyScalar(.86+.59*r()+.33*t);
        spray(needles,p,Q,.37+.219*r(),i%2?-.91+r()*.59:.26+r()*.66,c);
        if(i%2===1){
          const f2=Q.clone().addScaledVector(out,.13).addScaledVector(Y,.04+r()*.18).addScaledVector(side,-.09);
          spray(needles,p.clone().lerp(Q,.18),f2,.23+.22*r(),(r()-.48)*2.66,c.clone().multiplyScalar(1.16));
        }
      }
    }
    for(let k=0;k<9;k++)spray(needles,axis(.9),axis(1).add(V((r()-.5)*.81,.27+r()*.22,(r()-.5)*.81)),
      .51,r()*TAU,hue.clone().multiplyScalar(1.16));
  }
  const bark=new T.MeshLambertMaterial({name:'池杉 · 纵纹树皮',vertexColors:true,map:D.tex.bark,side:T.DoubleSide});
  const pole=new T.MeshStandardMaterial({name:'池杉 · 竹木支架与束带',vertexColors:true,side:T.DoubleSide,roughness:.71,metalness:.11});
  const a=wood.toMesh(bark,true,true),b=stakes.toMesh(pole,false,true),c=needles.toMesh(canopy,false,true);
  a.name='池杉 · 树干和分枝';b.name='池杉 · 支架';c.name='池杉 · 新梢';
  group.add(a,b,c);
  collision.push({mesh:b,group:'tree'});
  return {
    update(p,q,fx,fz,width){
      const dist=(p.x+151)**2+(p.z+137)**2+(p.y-y-3.4)**2;
      const visible=!width||31-(p.x+151)*fx-(p.z+137)*fz>width*Math.hypot(p.x+151,p.z+137);
      const active=visible&&dist<(q===0?117:218)**2;
      a.visible=c.visible=active;b.visible=active&&dist<(q===0?63:103)**2;
      a.castShadow=dist<79**2;
    },
    dispose(){bark.dispose();pole.dispose();canopy.map.dispose();canopy.dispose()}
  };
}
