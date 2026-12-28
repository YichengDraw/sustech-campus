// Each shelf face has a cheap flat view and a near view. The same list of
// volumes supplies the printed elevations and the actual jacket geometry.
import * as T from 'three';
import {seedRand,PI,shift} from './kit.js';
import {bindAtlas,tileW,tileH,CW,CH} from './catalogue.js';
const unit=new T.Vector3(0,1,0);
function collection(k,source,lit){
 const r=seedRand(lit?62708:8092),positions=[],colours=[],uvs=[],indices=[];
 const paper=document.createElement('canvas'),W=paper.width=1536,H=paper.height=768;
 const ctx=paper.getContext('2d',{alpha:false}),bw=W/6,bh=H/6;
 const panel=document.createElement('canvas');panel.width=192;panel.height=112;
 const g=panel.getContext('2d',{alpha:false});
 const grad=g.createLinearGradient(0,0,0,112),side=g.createLinearGradient(0,0,192,0);
 const ls=lit?['#dfd5b9','#fffdf0','#fffefb','#fffff9','#e6d4b5']:['#221d1a','#504236','#433731','#41352c','#221c16'];
 for(let j=0;j<5;j++)grad.addColorStop([0,.046,.271,.91,1][j],ls[j]);
 g.fillStyle=grad;g.fillRect(0,0,192,112);
 for(const [i,a]of [[0,.366],[.047,.02],[.51,0],[.95,.02],[1,.312]])side.addColorStop(i,'rgba(72,56,47,'+a+')');
 g.fillStyle=side;g.fillRect(0,0,192,112);
 function add(j,x,y,w,h,depth,slant,front,tone){
  const u=(j%8)*tileW,v=(j>>3)*tileH;
  const cut=Math.min(.00127,w*.156),bev=.015;
  function face(points,U,V,X,Y,luminance){
   const start=positions.length/3;
   for(let i=0;i<4;i++){
    const [tx,ty,tz]=points[i];
    positions.push(x+tx+slant*ty/h-.5,y+ty-.5,front+tz);
    const c=tone*luminance*(ty<h*.2?.716:1);
    colours.push(c,c,c);
    uvs.push((u+((i===0||i===3)?U:X))/CW,1-(v+(i<2?Y:V))/CH);
   }
   indices.push(start,start+1,start+2,start,start+2,start+3);
  }
  const x0=cut,x1=w-cut,g=-depth;
  face([[x0,0,0],[x1,0,0],[x1,h,0],[x0,h,0]],3,5,31,251,1);
  face([[0,0,-bev],[x0,0,0],[x0,h,0],[0,h,-bev]],2,5,6,251,.938);
  face([[x1,0,0],[w,0,-bev],[w,h,-bev],[x1,h,0]],28,5,33,251,.85);
  face([[0,0,g],[0,0,-bev],[0,h,-bev],[0,h,g]],157,7,40,247,.726);
  face([[w,0,-bev],[w,0,g],[w,h,g],[w,h,-bev]],40,6,157,248,.922);
  face([[0,h,-bev],[w,h,-bev],[w,h,g],[0,h,g]],165,6,189,245,.971);
  face([[x0,h,0],[x1,h,0],[w,h,-bev],[0,h,-bev]],2,4,33,7,.926);
  const left=x*W,bottom=H-y*H;
  ctx.save();ctx.translate(left,bottom);ctx.transform(1,0,-slant*W/(h*H),1,0,0);
  ctx.drawImage(source,u+1,v+3,33,250,0,-h*H,w*W,h*H);
  ctx.fillStyle='rgba(26,21,18,'+Math.max(0,.95-tone)+')';ctx.fillRect(0,-h*H,w*W,h*H);
  ctx.restore();
 }
 for(let c=0;c<6;c++)for(let row=0;row<6;row++){
  const y=row/6+.0026,left=c/6+.0051,limit=(c+1)/6-.0051,top=H-(row+1)*bh;
  ctx.drawImage(panel,c*bw,top,bw,bh);
  const free=lit&&r()<.487,empty=lit&&r()<.064;
  let x=left+(free?r()*.059:.001*r()),n=0,base=lit?.087+r()*.016:.109+r()*.013;
  if(!empty)while(x<limit-.004){
   const w=.00317+r()*(lit?.00675:.00558),high=base+(r()-.4)*.029;
   const h=row===5&&lit?Math.min(high,.084):high;
   const slope=r()<.064?.003+r()*.006:0;
   if(x+w+slope>limit)break;
   const j=(Math.floor(r()*4)+c*7+row*21+n*5)%64;
   add(j,x,y,w,h,.755+r()*.175,slope,-.031*r(),.878+r()*.139);
   n++;x+=w+slope+.00022;
   if(lit&&((free&&n>4&&r()<.18)||n>13+r()*4))break;
   if(lit&&r()<.08)x+=.013+r()*.033;
  }
  const shadow=ctx.createLinearGradient(0,top+bh-11,0,top+bh);
  shadow.addColorStop(0,'rgba(25,32,23,0)');shadow.addColorStop(1,'rgba(17,15,14,.29)');
  ctx.fillStyle=shadow;ctx.fillRect(c*bw,top+bh-11,bw,11);
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
 geo.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
 geo.setAttribute('color',new T.Float32BufferAttribute(colours,3));
 geo.setIndex(indices);geo.computeVertexNormals();geo.computeBoundingSphere();
 const tex=new T.CanvasTexture(paper);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
 const far=new T.MeshStandardMaterial({map:tex,roughness:.788,emissiveMap:tex,emissive:lit?0xfffbf0:0xd9cebc,emissiveIntensity:lit?1.102:.068});
 k.mm[lit?'litbooks':'books']=far;
 const panelMap=new T.CanvasTexture(panel);panelMap.colorSpace=T.SRGBColorSpace;panelMap.wrapS=panelMap.wrapT=T.RepeatWrapping;panelMap.repeat.set(6,6);
 const back=new T.MeshStandardMaterial({map:panelMap,roughness:.792,emissiveMap:panelMap,emissive:lit?0xfff9ec:0x1f1f1a,emissiveIntensity:lit?1.778:.138});
 k.mm[lit?'litFrosted':'stackRear']=back;
 return {geo,far,back,faces:[]};
}
export function editions(k){
 if(k.rawBake)return;
 const image=bindAtlas(k);
 const sets=[collection(k,image,false),collection(k,image,true)];
 k.editions=(p,y,angle,w,h,depth,lit,tint)=>{
  const pivot=k.binding?.pivot;
  const q=new T.Quaternion().setFromAxisAngle(unit,angle);
  const zCover=depth*.5-.033,zPanel=.048,zBook=zCover-zPanel;
  const create=(z,d)=>{let a=shift(p,angle,0,z);return new T.Matrix4().compose(new T.Vector3(a[0],y,a[1]),q,new T.Vector3(w,h,d));};
  const far=create(zCover-.019,1),back=create(zPanel,1),near=create(zCover,zBook);
  const record={x:p[0],z:p[1],y,s:Math.sin(angle),c:Math.cos(angle),tint,w,pivot,start:pivot?.position.z,far,back,near};
  sets[Number(lit)].faces.push(record);
 };
 const plane=k.geos.covers;
 k.bindEditions=()=>{
  for(const {geo,far,back,faces}of sets){
   const n=faces.length;
   const cap=16;
   function pool(g,m,size,c){
    const o=new T.InstancedMesh(g,m,size);
    o.name='一丹藏书 · '+c;o.receiveShadow=true;o.frustumCulled=false;
    o.instanceMatrix.setUsage(T.DynamicDrawUsage);
    k.zones.rooms.add(o);return o;
   }
   const solid=pool(geo,k.mm.jackets,Math.min(n,cap),'书脊与扉页');
   const frost=pool(plane,back,Math.min(n,cap),'背板');
   const flat=pool(plane,far,n,'远景');
   const close=[],m=new T.Matrix4();
   k.updaters.push((dt,time,camera)=>{
    if(!camera||!k.zones.rooms.visible)return;
    const {x,y,z}=camera.position;
    let j=0,ii=0;close.length=0;
    const imprint=(t,face)=>{
     t.setMatrixAt(j,m.copy(face.far).setPosition(face.far.elements[12],face.y,face.far.elements[14]+face.dz));
     t.setColorAt(j,face.tint);j++;
    };
    for(const face of faces){
     face.dz=face.pivot?face.pivot.position.z-face.start:0;
     const dx=x-face.x,dz=z-face.z-face.dz,dy=y-k.ground-face.y;
     const dot=dx*face.s+dz*face.c;
     if(dot<.014||Math.abs(dy)>22)continue;
     const span=Math.max(0,Math.abs(dx*face.c-dz*face.s)-face.w*.5);
     const d=dot*dot+span*span+dy*dy*2.25;
     if(d>73*73)continue;
     face.d=d;
     if(d<13*13)close.push(face);else imprint(flat,face);
    }
    if(close.length>cap)close.sort((a,b)=>a.d-b.d);
    for(const face of close){
     if(ii>=cap){imprint(flat,face);continue;}
     for(const [o,src]of [[solid,face.near],[frost,face.back]]){
      m.copy(src);m.elements[14]+=face.dz;
      o.setMatrixAt(ii,m);o.setColorAt(ii,face.tint);
     }
     ii++;
    }
    for(const o of [frost,solid,flat]){
     o.count=o===flat?j:ii;o.visible=!!o.count;
     if(o.visible){o.instanceMatrix.needsUpdate=true;o.instanceColor.needsUpdate=true;}
    }
   });
  }
 };
}
