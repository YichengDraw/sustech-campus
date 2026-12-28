// At hill-to-hill distance each pavilion uses two opaque batches. Keep the
// surveyed roof line and opening, reject small fixtures and hidden sides, and
// avoid re-creating a second set of occluders, emitters and colliders.
export function stationOutlines(k){
 const {T,mat}=k;
 const ids=[['coat',.016,.983],['web',.172,.915],['terracotta',.119,.853],['oak',.193,.728],['upright',.11,.712],
    ['aggregate',.462,.647],['acoustic',.78,.605],['paint',.304,.817]];
 const materials=new Map(ids.map(([key,area,brightness])=>[mat[key],{area,brightness}]));
 const m=k.materials.surface('ridgetop','林间亭阁',.616,.093,[1,1,1],{},[1,1],false);
 const swaps=[];
 for(let [group,station]of k.stationBatches){
    const verts=[],normals=[],tone=[];
    const [cx,,cz]=station.center;
    let a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3();
    for(let item of group.children){
       let style=materials.get(item.material);
       if(!style||!item.isMesh||item.isInstancedMesh)continue;
       let {position,normal,color}=item.geometry.attributes;
       const p=position.array,n=normal.array,l=color.array;
       if(!p||position.count%4)continue;
       for(let j=0;j<p.length;j+=12){
          let x=(p[j]+p[j+6])*.5,z=(p[j+2]+p[j+8])*.5;
          if(Math.abs(x-cx)>26||Math.abs(z-cz)>28)continue;
          a.fromArray(p,j);b.fromArray(p,j+3).sub(a);c.fromArray(p,j+9).sub(a);
          let area=b.cross(c).length();
          if(area<style.area||n[j+1]<-.947)continue;
          // Each colour already includes the unique tint of a fin or board.
          let f=style.brightness;
          for(let v of [0,3,6,0,6,9]){
             let i=j+v;
             verts.push(p[i],p[i+1],p[i+2]);normals.push(n[i],n[i+1],n[i+2]);
             tone.push(f*l[i],f*l[i+1],f*l[i+2])
          }
       }
    }
    if(!verts.length)continue;
    const geom=new T.BufferGeometry();
    for(let [key,d]of [['position',verts],['normal',normals],['color',tone]])geom.setAttribute(key,new T.Float32BufferAttribute(d,3));
    geom.computeBoundingSphere();
    const mesh=new T.Mesh(geom,m);
    mesh.name=station.name+' · 远眺';
    mesh.receiveShadow=true;mesh.castShadow=false;mesh.visible=false;
    k.group.add(mesh);swaps.push([mesh,group])
 }
 k.animate(()=>{for(let [mesh,group] of swaps)mesh.visible=!group.visible})
}
