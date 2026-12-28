import {D} from '../../src/base.js';
import {plantGeometry} from './botany.js';
import {shoreMaterial} from './material.js';
import {floatingLeaves} from './float.js';
import {grow} from './shore.js';
import {softenBanks} from './margins.js';
import {buildPond} from './deck.js';

const groups={
  pad:['睡莲叶',6.7,29,109],fading:['老叶',7,24,74],bloom:['白睡莲',7.65,34,97],
  litter:['落叶',5,16,27],thalia:['再力花',12,44,132],sedge:['穗草',9,27,76],
  umbrella:['风车草',13,46,137],cattail:['香蒲',13,45,112],
  canna:['美人蕉',13,46,139],penny:['铜钱草',7,22,61],pickerel:['梭鱼草',11,40,122],
  bank:['岸缘垂草',8.5,28,84]
};
function visit(H){
  const spawns=[],interact=[];
  function point(name,x,z,target,label,desc,answer){
    spawns.push({name,pos:[x,H(x,z)+1.65,z],target,kind:'风景',desc,aliases:[label]});
    interact.push({pos:target,label:'辨认'+label,reach:4.7,action:()=>answer});
  }
  point('景溪 · 白睡莲',-246.2,236.2,[-242.717,21.54,238.10],'睡莲',
    '检测中心旁的景溪里，睡莲沿着浅水成片生长。',
    '睡莲 ｜ 叶缘有一道深缺口。把时间调到傍晚，可以看到花瓣合拢。');
  point('镜湖 · 梭鱼草',79.01,-364.58,[78.34,34.64,-362.73],'梭鱼草',
    '立心路以东的湖岸，蓝紫色花穗从绿叶间伸出来。',
    '梭鱼草 ｜ 蓝紫色的花穗由许多小花组成，花瓣上有黄色斑点。');
  point('阅湖 · 美人蕉',-60.15,-230.3,[-61.88,34.94,-232.03],'美人蕉',
    '从阅湖东岸望向湖畔宿舍，脚边是成片美人蕉。',
    '美人蕉 ｜ 细密的叶脉从中脉向两边舒展，花朵聚在茎顶。');
  return {spawns,interact};
}
// Repack only when the viewer moves. Flower animation runs on the GPU.
// Each species costs one instanced call per live distance range, not one per bed.
function population(T,group,kind,sites,mat,floaters){
  const [label,d1,d2,d3]=groups[kind];
  const copies=[0,1,2].map(level=>{
    const mesh=new T.InstancedMesh(plantGeometry(T,kind,level),mat,sites.length);
    mesh.name=label+' · '+['近','中','远'][level];
    mesh.frustumCulled=false;mesh.count=0;mesh.visible=false;
    mesh.receiveShadow=level!==2;
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(sites.length*3),3).setUsage(T.DynamicDrawUsage);
    group.add(mesh);return mesh;
  });
  const fixed=floaters.reeds.add(kind,copies[0]);
  const orbit=copies.map((mesh,i)=>floaters.add(kind,mesh,i));
  return function update(x,y,z,q,fx,fz,gate){
    for(const m of copies)m.count=0;
    const A=(d1*q)**2,B=(d2*q)**2,C=(d3*q)**2;
    for(const p of sites){
      const dx=p[0]-x,dz=p[2]-z,d=dx*dx+(p[1]-y)**2+dz*dz;
      if(d>C)continue;
      if(gate>0){const along=dx*fx+dz*fz+2.42;if(along<0||along*along<gate*(dx*dx+dz*dz))continue}
      const level=d>A?d>B?2:1:0,mesh=copies[level];
      const n=mesh.count++, matrix=mesh.instanceMatrix.array,k=n*16;
      if(!level&&fixed)fixed[n]=p;
      if(orbit[level]){
        orbit[level][n]=d<210.25?[p,d]:null;
        matrix[k+1]=matrix[k+4]=matrix[k+6]=matrix[k+9]=0;
      }
      matrix[k]=p[6]*p[3];matrix[k+2]=-p[7]*p[3];matrix[k+5]=p[4];
      matrix[k+8]=p[7]*p[5];matrix[k+10]=p[6]*p[5];
      matrix[k+12]=p[0];matrix[k+13]=p[1];matrix[k+14]=p[2];matrix[k+15]=1;
      const t=mesh.instanceColor.array;
      t[n*3]=p[8]*(.97+.052*p[7]);t[n*3+1]=p[8];t[n*3+2]=p[8]*(.97+.094*p[6]);
    }
    for(const mesh of copies){
      mesh.visible=mesh.count!==0;
      if(!mesh.visible)continue;
      for(const attr of [mesh.instanceMatrix,mesh.instanceColor]){
        attr.clearUpdateRanges();attr.addUpdateRange(0,mesh.count*attr.itemSize);attr.needsUpdate=true;
      }
    }
  };
}
export function buildFlora({THREE:T,H,climate}) {
  const start=performance.now(),group=new T.Group();
  group.name='镜湖、阅湖、心湖与景溪 · 水岸植物';
  const {mat}=shoreMaterial(T);
  const sites=grow(D.g.water,D.surface,H);
  const margins=softenBanks(T,group,H,sites);
  const pond=buildPond(T,group,H,sites);
  const floaters=D.floraFloat=floatingLeaves(T,D,sites);
  const updateSets=Object.entries(sites).map(([kind,data])=>population(T,group,kind,data,mat,floaters));
  const prev=new T.Vector3(1e8,0,0),dir=new T.Vector3(),last=new T.Vector3();let quality=-1,aperture=0;
  const update=(dt,t,camera)=>{
    const p=camera.position;
    camera.getWorldDirection(dir);
    const width=(camera.aspect||1)*(camera.fov||65);
    if(quality===climate?.quality&&p.distanceToSquared(prev)<.36&&last.dot(dir)>.994&&Math.abs(width-aperture)<8)return;
    quality=climate?.quality;prev.copy(p);last.copy(dir);aperture=width;
    margins.update(p,quality);
    // A conservative horizontal view cone also admits the mirror camera below
    // the water. Disable it looking steeply up or down, including aerial mode.
    const len=Math.max(.001,Math.hypot(dir.x,dir.z));
    const diagonal=Math.atan(Math.tan((camera.fov||65)*Math.PI/360)*Math.hypot(1,camera.aspect||1));
    const sinHalf=Math.sin(diagonal+.12)/len;
    const gate=sinHalf>=.99||diagonal>1.36?0:1-sinHalf*sinHalf;
    pond.update(p,quality,dir.x/len,dir.z/len,gate);
    for(const refresh of updateSets)refresh(p.x,p.y,p.z,quality===0?.61:1,dir.x/len,dir.z/len,gate);
  };
  if(typeof __DEV__!=='undefined'&&__DEV__){
    group.userData.counts=Object.fromEntries(Object.entries(sites).map(([k,v])=>[k,v.length]));
    group.userData.ms=performance.now()-start;
  }
  function dispose(){
    for(const mesh of group.children){mesh.geometry.dispose();mesh.dispose?.()}
    if(D.floraFloat===floaters)delete D.floraFloat;
    margins.dispose();pond.dispose();mat.map.dispose();mat.dispose();
  }
  const {spawns,interact}=visit(H);
  return {group,update,dispose,pathHints:pond.pathHints,colliders:pond.colliders,lights:pond.lights,
    spawns:[...spawns,...pond.spawns],interact:[...interact,...pond.interact]};
}
