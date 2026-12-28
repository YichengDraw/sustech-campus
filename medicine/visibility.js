import {A,B,W,D,FL,platform,skyCourt,court,life} from './frame.js';
import {auditorium,halfw,length} from './hall.js';
import {lecture} from './teaching.js';
const distance=(x,z,u,v,r,t)=>Math.hypot(Math.max(0,u-x,x-r),Math.max(0,v-z,z-t));
const roles=[
  ['楼梯',39,18,13],['报告厅和',49,23,18],['阅览中庭',91,54,34],['图书馆',44,35,22],
  ['门厅和环廊',47,25,18],['下沉大厅',38,18,13],['北翼阶梯教室',38,17,12],
  ['北翼教室和研讨间',39,30,21],['教学楼阶梯中庭',49,31,18],['人体博物馆',24,23,13],
  ['餐厅装饰',43,37,19],['架空层',52,41,21]
];
export function partition(k){
 const ranges=[];
 function area(name,box,radius,fn){
   const high=new k.T.Group(),low=new k.T.Group(),far=k.far;
   high.name='医学院 · '+name;low.name=high.name+'远景';
   k.group.add(high);far.add(low);
   k.far=low;k.under(high,fn);k.far=far;
   ranges.push({name,box,high,low,radius})
 }
 return {ranges,area}
}
export function visibility(k,ranges){
 const {mat}=k;
 const fine=new Set(['rail','steel','seatBase','clock','sign','beacon','bark','soil','book','leaf','bloom','shadow','screen','projector','strip','gravel'].map(a=>mat[a]));
 const landscape=new Set(['seatBase','clock','beacon','bark','soil','leaf','bloom','shadow','sign','gravel','strip'].map(a=>mat[a]));
 const coreNeeded=new Set([mat.marble,mat.plaster,mat.backing,mat.roof]);
 const enclosed=k.out.doors.filter(d=>d.label.includes('阶梯教室')||d.label.includes('报告厅'));
 const fitness=[...new Set((k.out.kinematics||[]).map(d=>d.pivot.parent))];
 for(const b of ranges){
    b.low.traverse(m=>{if(m.isMesh)m.castShadow=false});
    b.copy=b.low.clone();b.copy.visible=false;
    k.group.add(b.copy);
    b.small=[];b.spare=[];
    const detail=b.high.children.filter(g=>g.isGroup);
    for(let g of detail)for(let m of g.children){
       if(!m.isMesh)continue;
       if(landscape.has(m.material))b.small.push(m);
       else if(!coreNeeded.has(m.material))b.spare.push(m)
    }
 }
 for(let a of k.internal){
    const name=a.g.name;
    const role=roles.find(q=>name.includes(q[0]));
    a.key=role?.[0]||'层';
    a.pad=role?.[1]??(a.lo<13?24:13);
    a.limit=role?.[2]??(a.lo<13?19.4:10.77);
    a.detail=role?.[3]??10.31;
    a.fine=a.g.children.filter(m=>m.isMesh&&fine.has(m.material));
    a.outside=name.includes('中庭')||name.includes('餐厅')||name.includes('架空层');
    if(a.key==='阅览中庭')a.hi=Math.max(a.hi,49);
    if(a.key==='门厅和环廊')a.hi=skyCourt+1.333;
    if(a.key==='报告厅和'||a.key==='北翼阶梯教室')a.hi=platform+.071
 }
 return (x,y,z)=>{
    const teaching=y>FL+.021&&y<platform-.063;
    let only='';
    const [au,av]=auditorium.q(x,z);
    k.hallFurniture.visible=enclosed.some(d=>d.label.includes('报告厅')&&d.phase>.001)||teaching&&av>-.13&&av<length+.13&&Math.abs(au)<halfw(av)+.21;

    if(teaching){
      if(x>-10.31&&x<10.31&&z>23.86&&z<38.44){
        const [u,v]=auditorium.q(x,z);
        if(v>.228&&v<length-.241&&Math.abs(u)<halfw(v)-.202&&!enclosed.some(d=>d.label.includes('报告厅')&&d.phase>.001))only='报告厅和'
      }else if(z<-36.9){
        const [u,v]=lecture.q(x,z);
        if(v>.218&&v<lecture.d-.221&&Math.abs(u)<lecture.w*.5-.214&&!enclosed.some(d=>d.label.includes('阶梯教室')&&d.phase>.001))only='北翼阶梯教室'
      }
    }
    const lowHall=teaching&&z>22&&z<52.412&&Math.abs(x)<12.256;
    k.patioDetail.visible=!only&&Math.hypot(x,z)<(y>platform?56:32.5);
    for(let q of k.internal){
      const [a,b]=q.t?q.t.q(x,z):[x,z],p=q.pad;
      const dst=distance(a,b,q.x+p,q.z+p,q.u-p,q.v-p);
      let visible=(!only||only===q.key)&&y>=q.lo&&y<=q.hi&&dst<=q.limit;
      if(visible&&q.key==='下沉大厅'&&y>FL&&Math.hypot(x,z)>20)visible=false;
      if(visible&&q.key==='北翼阶梯教室'&&y<FL-.14)visible=false;
      if(visible){
        let draw=dst<=q.detail;
        if(q.key==='阅览中庭'&&y>30)draw=false;
        if(q.key==='层'&&q.t===W&&a<54&&b>44)visible=false;
        if(q.key==='层'&&q.t===D&&a<14&&b>-26)visible=false;
        for(let m of q.fine)m.visible=draw
      }
      q.g.visible=visible
    }
    for(const b of ranges){
      const dst=Math.hypot(distance(x,z,...b.box),Math.max(0,y-32));
      const on=!only||b.name==='教学区';
      b.high.visible=on&&dst<b.radius;b.copy.visible=on&&!b.high.visible;
      if(!b.high.visible)continue;
      for(const m of b.small)m.visible=!only&&dst<89&&!(b.name==='南门'&&lowHall&&z<31);
      for(const m of b.spare)m.visible=!only
    }
    for(const {g,home}of k.doorMeshes)g.visible=home?z<-89&&!only:z>-179;
    for(const m of fitness)m.visible=!only&&Math.hypot(m.position.x-x,m.position.y-y,m.position.z-z)<84;
 }
}
