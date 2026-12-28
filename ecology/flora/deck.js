import {D,point,rng,col,TAU,smooth} from '../../src/base.js';
import {Soup} from '../../src/geom.js';
import marks from '../../src/letters.json';
import {landing as platform,grove,basin} from './pond.js';
import {buildCypress} from './cypress.js';

function tint(hex,v){return col(hex).multiplyScalar(v)}
function woodwork(plate,trim,hardware,y){
  const {x,z,r,angle}=platform,rand=rng(2148);
  const world=(u,v,h=0)=>{
    const [X,Z]=point(x,z,angle,u,v);return [X,y+h,Z];
  };
  // Planks terminate inside the light stone ring. Individual seams expose a
  // recessed backing instead of a gap through which the water could be seen.
  const n=76,q=r-.151;
  const cut=v=>Math.sqrt(Math.max(.0001,q*q-v*v));
  for(let i=0;i<n;i++){
    const a=(i/n*2-1)*q+.0028,b=((i+1)/n*2-1)*q-.0028;
    const l=cut(a),h=cut(b),u=Math.min(l,h);
    const joints=[];
    for(let t=-u+.3+rand()*2.1;t<u-.24;t+=2.2+1.1*rand())joints.push(t);
    const count=joints.length+1;
    for(let j=0;j<count;j++){
      const left=j?joints[j-1]+.0026:null,right=j+1<count?joints[j]-.0026:null;
      const c=col(0xffffff).setRGB(3.9,5.18,6.12).multiplyScalar(.79+.46*rand());
      const aa=left??-l,bb=right??l,cc=right??h,dd=left??-h;
      plate.quad(world(aa,a),world(dd,b),world(cc,b),world(bb,a),c,.14,(bb-aa)*.267,i*.139,.5*rand());
      if(j){
        for(let e of [-.031,.031])for(let d of [.034,.099]){
          const X=aa+e,Z=a+d;
          const p=.0051;
          hardware.quad(world(X-p,Z-p,.001),world(X-p,Z+p,.001),
            world(X+p,Z+p,.001),world(X+p,Z-p,.001),0x4b382e);
        }
      }
    }
  }
  const sector=112;
  const W=(a,r,h)=>world(r*Math.cos(a),r*Math.sin(a),h);
  for(let i=0;i<sector;i++){
    const a=TAU*i/sector,b=TAU*(i+1)/sector;
    const C=tint(0xe1ccb2,1.58+rand()*.17);
    trim.quad(W(a,r,.006),W(a,q-.044,.006),W(b,q-.044,.006),W(b,r,.006),C,.15,.16,a,.24);
    trim.quad(W(a,r,.006),W(b,r,.006),W(b,r,-.143),W(a,r,-.143),C,.42,.19,a,.33);
    trim.quad(W(a,r,-.143),W(b,r,-.143),W(b,r,-.43),W(a,r,-.43),0x77654f,.46,.23,a,.61);
    hardware.tri([x,y-.009,z],W(b,q,-.009),W(a,q,-.009),0x35261f);
    if(i%4===0)hardware.quad(W(a-.0007,r,.007),W(a-.0007,q,.007),
      W(a+.0007,q,.007),W(a+.0007,r,.007),0x988671);
  }
}

// Separate the university's existing bilingual vector mark at the baseline.
// Chinese and torch are free-standing, English follows the sloping plinth.
function motto(T,front,ceramic,cast,y){
  const {x,z,angle:a}=platform;
  const [X,Z]=point(x,z,a,0,.38);
  function w(u,h,d){const [A,B]=point(X,Z,a,u,d);return[A,y+h,B]}
  const ring=(w0,h,d)=>[w(-w0,h,d),w(w0,h,d),w(w0,h,-d),w(-w0,h,-d)];
  const lower=ring(1.653,.004,.314), upper=ring(1.484,.307,.172);
  for(let i=0;i<4;i++){
    const j=(i+1)%4;
    ceramic.quad(lower[i],lower[j],upper[j],upper[i],0xfffcf4);
  }
  ceramic.quad(...upper,0xfffaf2);
  // Thin pins hold the isolated flame and strokes above the back edge of
  // the plinth. Keep the school outlines and their counters intact.
  for(const [u,b,t] of [[.03,.412,.674],[-1.379,.303,.366],[-1.101,.319,.577],
    [-.783,.405,.568],[-.414,.409,.541],[.37,.305,.341],[.625,.314,.46],
    [.994,.307,.36],[1.23,.307,.392]]){
    const r=.0064;
    ceramic.quad(w(u-r,b,-.052),w(u+r,b,-.052),w(u+r,t,-.052),w(u-r,t,-.052),0xaa461e);
    ceramic.quad(w(u,b,-.064),w(u,b,-.046),w(u,t,-.046),w(u,t,-.064),0xb35633);
  }
  for(const english of [false,true]){
    const outlines=[];
    for(const [loop,...holes] of marks.motto.shapes){
      if((loop[0][1]<.056)!==english)continue;
      const path=(shape,pts)=>{
        for(let i=0;i<pts.length;i++){
          const [u,v]=pts[i];
          shape[i?'lineTo':'moveTo'](u*2.872,english?v*4.54:(v-.082)*2.995);
        }
        shape.closePath();return shape;
      };
      const s=path(new T.Shape(),loop);
      for(const hole of holes)s.holes.push(path(new T.Path(),hole));
      outlines.push(s);
    }
    const g=new T.ExtrudeGeometry(outlines,{depth:english?.017:.107,steps:1,
      bevelEnabled:false,curveSegments:1});
    if(english)g.rotateX(-Math.atan2(.142,.303));
    g.rotateY(a);g.translate(...(english?w(0,.074,.282):w(0,.307,-.052)));
    const m=new T.Mesh(g,front);
    m.name=english?'VIRTUE ｜ TRUTH ｜ ADVANCE':'明德求是  日新自强';
    m.castShadow=m.receiveShadow=true;cast.push(m);
  }
  return [X,y+.436,Z];
}

function entrance(stone,approach,deckY,sites,colliders){
  const rand=rng(2025),{z}=platform;
  const start=-125.02,end=-120.43;
  const top=Math.max(deckY+.53,D.surface(end,z)+.202,D.surface(-121,z-1.8)+.114);
  const count=4,rise=(top-deckY)/count;
  const joint=(x0,x1,w,c,h)=>{
    const base=deckY-.36,a=z-w,b=z+w;
    const A=[x0,h,a],B=[x0,h,b],C=[x1,h,b],E=[x1,h,a];
    stone.quad(A,B,C,E,tint(c,1.63),2*w/1.8,(x1-x0)/1.8,rand(),rand());
    for(const [P,Q] of [[A,B],[B,C],[C,E],[E,A]]){
      stone.quad(Q,P,[P[0],base,P[2]],[Q[0],base,Q[2]],tint(c,1.26),1,.57);
    }
    colliders.push({size:[x1-x0,h-base,w*2],center:[(x0+x1)*.5,(base+h)*.5,z]});
  };
  joint(-125.84,start,1.81,0xddc7ad,deckY-.008);
  for(let i=0;i<count;i++){
    const a=start+(end-start)*i/count,b=start+(end-start)*(i+1)/count;
    const h=deckY+(i+1)*rise;
    joint(a,b,1.8,0xf0dfce,h);
    stone.quad([a,h+.004,z-1.79],[a,h+.004,z+1.79],[a+.056,h+.004,z+1.79],[a+.056,h+.004,z-1.79],0xaf9280);
    for(let d=-.9;d<1.5;d+=.9)stone.quad([a,h+.004,z+d],[a,h+.004,z+d+.008],[b,h+.004,z+d+.008],[b,h+.004,z+d],0xb7a38c);
  }
  // Bend south of the existing tree and meet the public path flush. Keep
  // this strip in the physics mesh as the upper stair is above the bank cap.
  const route=(i,d)=>{
    const t=i/10,f=smooth(0,.48,t),X=end+4.92*t;
    const Z=z+1.061*f+.23*t+d*(1.8-.91*f);
    const h=D.surface(X,Z),s=smooth(0,.37,t);
    return [X,(1-s)*top+s*(h+.025),Z];
  };
  for(let i=0;i<10;i++){
    for(let j=0;j<4;j++){
      const d=j*.5-1;
      const A=route(i,d),B=route(i,d+.5),C=route(i+1,d+.5),E=route(i+1,d);
      approach.quad(A,B,C,E,tint(0xf5e1cb,1.37+.32*rand()),.38,.37,i*.5,j*.148);
    }
    for(const sign of [-1,1]){
      const P=route(i,sign),Q=route(i+1,sign);
      stone.quad(P,Q,[Q[0],Q[1]-.28,Q[2]],[P[0],P[1]-.28,P[2]],0xe4ccbb,.43,.32);
    }
  }
  // Reflected flowerbeds along the flanks of the landing steps.
  for(let sign of [-1,1]){
    const ox=-123.81,oz=z+sign*2.62,rx=2.98,rz=1;
    const edge=(t,h,shrink=0)=>[ox+(rx-shrink)*Math.cos(t),h,oz+(rz-shrink)*Math.sin(t)];
    const h=deckY+.317;
    for(let j=0;j<40;j++){
      const a=j*TAU/40,b=(j+1)*TAU/40;
      stone.quad(edge(a,h),edge(b,h),edge(b,deckY-.37),edge(a,deckY-.37),tint(0xe5e3d8,1.42));
      stone.tri([ox,h-.037,oz],edge(b,h-.037),edge(a,h-.037),0x503f2e);
      stone.quad(edge(a,h),edge(a,h,.12),edge(b,h,.12),edge(b,h),0xf5eddc);
    }
    for(let j=0;j<133;j++){
      const t=j*2.399963,r=Math.sqrt(rand())*.82,x=ox+rx*r*Math.cos(t),Z=oz+rz*r*Math.sin(t);
      const s=.4+.34*rand();
      const species=j%4?'sedge':'canna';
      (sites[species]??=[]).push([x,h-.06,Z,s*(species==='sedge'?1.66:1),s,s,Math.cos(t),Math.sin(t),.89+.29*rand()]);
    }
    colliders.push({size:[5.26,.88,1.74],center:[ox,deckY-.114,oz]});
  }
  // Water below the landing has no walk grid. Rasterize only the boards
  // and their real east stair, leaving room around the rim and flowerbeds.
  return ({x0,z0,nx,step,field,heights,block})=>{
    const {x:cx,r,angle}=platform;
    const X0=Math.ceil((cx-r-x0)/step),X1=Math.floor((end+4.92-x0)/step);
    const Z0=Math.ceil((z-r-z0)/step),Z1=Math.floor((z+r-z0)/step);
    for(let i=X0;i<=X1;i++){
      const x=x0+step*i, t=(x-end)/4.92, [,,pathz]=route(10*t,0);
      const half=1.8-.91*smooth(0,.48,t);
      for(let j=Z0;j<=Z1;j++){
        const Z=z0+step*j,k=i+nx*j;
        let h;
        if(Math.hypot(x-cx,Z-z)<r-.405)h=deckY;
        else if(x>=cx+r-.97&&x<end&&Math.abs(Z-z)<1.19)
          h=x<start?deckY-.008:deckY+rise*(1+Math.floor(count*(x-start)/(end-start)));
        else if(x>=end&&Math.abs(Z-pathz)<half-.38)
          h=route(10*t,(Z-pathz)/half)[1];
        else continue;
        field[k]=10;
        heights[k]=Math.round(h*100);
      }
    }
    const [X,Z]=point(cx,z,angle,0,.38);
    block(X,Z,deckY-.005,deckY+.625,1.56,.265,angle,0,.59);
  };
}

// Small flush lights use the same dusk controller as the rest of the site.
function uplights(T,hardware,y){
  const {x,z,angle}=platform,lamps=new Soup(),lights=[];
  const w=(u,v,h)=>{
    const [X,Z]=point(x,z,angle,u,v);
    return [X,y+h,Z];
  };
  for(let u of [-.88,.88]){
    const [X,Y,Z]=w(u,1.58,.19);
    lights.push({x:X,y:Y,z:Z,c:0xffdaa8,radius:3.97,intensity:.964});
    hardware.quad(w(u-.161,1.53,.003),w(u-.161,1.62,.003),w(u+.161,1.62,.003),w(u+.161,1.53,.003),0x4b4340);
    for(let i=-2;i<=2;i++){
      const s=u+.056*i;
      lamps.quad(w(s-.021,1.55,.005),w(s-.021,1.59,.005),w(s+.021,1.59,.005),w(s+.021,1.55,.005));
    }
  }
  const glow=new T.Mesh(lamps.toGeo(),D.mats.lamp);
  glow.name='校训台 · 嵌入灯';
  return {lights,glow};
}

export function buildPond(T,group,H,sites){
  const water=D.g.water.find(w=>w.k===basin);
  if(!water)return {colliders:[],spawns:[],interact:[],update(){},dispose(){}};
  const y=water.y+.21,{x,z,r,angle}=platform;
  const deck=new Soup(),stone=new Soup(),metal=new Soup(),white=new Soup(),approach=new Soup();
  const colliders=[{center:[x,y-.183,z],cylinder:[.369,r]}];
  const signs=[],bodies=[];
  const orange=new T.MeshStandardMaterial({name:'校训 · 橙色烤漆',color:0xeb661d,roughness:.43,metalness:.146});
  woodwork(deck,stone,metal,y);
  const pathHints=entrance(stone,approach,y,sites,colliders);
  const label=motto(T,orange,white,signs,y);
  const {lights,glow}=uplights(T,metal,y);
  colliders.push({center:[label[0],y+.31,label[2]],size:[3.12,.63,.53],yaw:angle});
  const add=(draw,name,map,roughness)=>{
    const mat=new T.MeshStandardMaterial({name,vertexColors:true,side:T.DoubleSide,map,roughness});
    const m=draw.toMesh(mat,false,true);m.name=name;bodies.push(m);return m;
  };
  add(deck,'校训台 · 红褐色木板',D.tex.wood,.68);
  add(stone,'校训台 · 池沿与花池',D.tex.concrete,.78);
  add(metal,'校训台 · 板缝与钉帽',null,.68);
  add(white,'校训台 · 白色斜座',null,.42);
  const entry=add(approach,'校训台 · 东岸小径',D.tex.concrete,.75);
  colliders.push({mesh:entry,group:'path'});
  group.add(...bodies,...signs,glow);
  const trees=buildCypress(T,group,water.y,grove,colliders);
  const [sx,sz]=point(x,z,angle,0,4.47);
  const spawns=[
    {name:'跌水花园 · 校训台',pos:[sx,y+1.65,sz],target:label,kind:'风景',
      desc:'迎新桥南的圆形木台上，橙色校训分列火炬两侧。',aliases:['校训木台','明德求是','日新自强']},
    {name:'跌水花园 · 池杉',pos:[-176.54,H(-176.54,-131.32)+1.65,-131.32],
      target:[-167,water.y+3.75,-152],kind:'风景',
      desc:'从弧形池岸看向浅水里的池杉和三脚支架。',aliases:['池杉']}
  ];
  const interact=[
    {pos:label,reach:4.76,label:'读校训',action:()=>'明德求是  日新自强 ｜ VIRTUE · TRUTH · ADVANCE'},
    {pos:[grove[0][0],water.y+1.27,grove[0][1]],reach:5.12,label:'辨认池杉',
      action:()=>'池杉 ｜ 看水面附近膨大的树干，再抬头看树冠上细短的钻形叶。'}
  ];
  return {spawns,interact,colliders,lights,pathHints,
    update(p,q,fx,fz,gate){
      const d=(x-p.x)**2+(z-p.z)**2+(p.y-y)**2;
      const width=Math.sqrt(gate);
      const visible=gate<=0||((x-p.x)*fx+(z-p.z)*fz+19>width*Math.hypot(x-p.x,z-p.z));
      for(const m of bodies)m.visible=visible&&d<(q===0?118:186)**2;
      for(const m of signs)m.visible=visible&&d<(q===0?76:138)**2;
      glow.visible=visible&&d<44**2;
      trees.update(p,q,fx,fz,width);
    },
    dispose(){for(const m of bodies)m.material.dispose();orange.dispose();trees.dispose()}
  };
}
