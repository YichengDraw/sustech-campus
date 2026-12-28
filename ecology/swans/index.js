import {D} from '../../src/base.js';
import {observation} from '../watch.js';
import {plumage} from './sculpt.js';
import {swanParts,swanRig} from './rig.js';
import {mallardRig} from './mallard.js';
import {buildBulbul} from './bulbul.js';
import {flock} from './motion.js';

const HEART='642817497',YUE='7659064';
const heartRoute=[
  [-11.62,-422.29],[-10.26,-421.26],[-7.45,-421.82],[-4.49,-425.59],
  [-2.84,-431.29],[-3.37,-436.21],[-8.67,-440.26],[-14.92,-441.66],
  [-19.46,-438.04],[-18.71,-433.42],[-13.48,-429.39],[-11.71,-425.36]
];
const mallardRoute=[
  [-89.6,-245.7],[-88.28,-243.64],[-84.52,-243.33],[-81.38,-247.42],
  [-78.12,-251.58],[-74.11,-256.32],[-76.96,-260.67],[-82.52,-261.83],
  [-87.23,-257.37],[-88.97,-251.72]
];
export function buildSwans({THREE:T,H}){
  const water=(key,h)=>D.g?.water?.find(o=>o.k===key)?.y??h;
  const group=new T.Group(),m=plumage(),parts=swanParts(),y=water(HEART,34.70),z=water(YUE,33.98);
  group.name='水禽和林鸟';
  const swans=flock({key:HEART,route:heartRoute,area:[-11,-431,91],level:y,
    spec:[
      {rig:swanRig(parts,m,1),scale:1,delay:0,offset:0,phase:0},
      {rig:swanRig(parts,m,.93),scale:.93,delay:1.97,offset:1.28,phase:9.304}
    ]});
  const ducks=flock({key:YUE,route:mallardRoute,area:[-82,-252,72],level:z,
    kind:'绿头鸭',speed:.242,scale:.48,
    spec:[
      {rig:mallardRig(m,true),scale:.48,delay:0,offset:0,phase:9.82},
      {rig:mallardRig(m,false),scale:.45,delay:1.14,offset:.72,phase:1.12}
    ]});
  const bulbul=buildBulbul(m,H);
  group.add(swans.group,ducks.group,bulbul.group);
  const at=(x,z)=>[x,H(x,z)+1.65,z];
  const spawns=[{name:'心湖 · 黑天鹅',kind:'风景',
    pos:at(-11.51,-417.87),target:[-10.91,y+.26,-423.05],
    aliases:['天鹅','观鸟','心湖南岸'],
    desc:'沿心湖南岸看黑天鹅游过睡莲。它们靠近时，面向水面观察红喙和卷起的翼羽。'},
    {name:'阅湖 · 绿头鸭',kind:'风景',pos:at(-93.23,-245.13),target:[-89.21,z+.11,-246.07],
    aliases:['湖畔观鸟','鸭子','小鸭'],desc:'在阅湖西岸看绿头鸭结伴游动。留意雄鸟的白色颈环和雌鸟的眼纹。'}];
  spawns.push(bulbul.spawn);
  const lookout=(name,spot,birds,zoom)=>{
    const [x,y,z]=spot.pos;
    const [a,b]=birds.wakes;
    const aim=spot.target;
    const angle=Math.atan2(spot.target[0]-x,z-spot.target[2]);
    const lens=observation({name,point:aim,zoom,range:2.32,
      pos:[x+.51*Math.sin(angle),y-.28,z-.51*Math.cos(angle)],
      hint:'移动视线跟随'+name+'，按 E 收起望远镜',
      onUse(p){
        const dist=q=>Math.hypot(q.x-p.feet.x,q.z-p.feet.z);
        if(Math.min(dist(a),dist(b))<6.2)birds.interact[dist(a)<dist(b)?0:1].action(p)
      }
    });
    // The map keeps a reference to this target. Visiting the same lookout
    // again points the camera at the pair even halfway around the lake.
    return {sensor:lens.sensor,reset:lens.reset,update(dt){
      aim[0]=(a.x+b.x)*.5;aim[2]=(a.z+b.z)*.5;
      lens.update(dt)
    }}
  };
  const forSwans=lookout('黑天鹅',spawns[0],swans,2.69);
  const forDucks=lookout('绿头鸭',spawns[1],ducks,3.08);
  return {group,materials:m,spawns,interact:[forSwans.sensor,forDucks.sensor,...swans.interact,...ducks.interact,bulbul.sensor],
    wakes:[...swans.wakes,...ducks.wakes],events:[...swans.events,...ducks.events],
    update(dt,t,camera,night){
      swans.update(dt,t,camera,night);ducks.update(dt,t,camera,night);
      bulbul.update(dt,t,camera,night);
      forSwans.update(dt);forDucks.update(dt)
    },
    dispose(){
      forSwans.reset();forDucks.reset();bulbul.reset();
      const freed=new Set();
      function release(o){if(o&&!freed.has(o)){freed.add(o);o.dispose()}}
      group.traverse(node=>{
        if(!node.isMesh)return;
        release(node.geometry);release(node.material?.map);release(node.material);
        if(node.isInstancedMesh)release(node)
      })
    }}
}
