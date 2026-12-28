import {P,linen,soffit,ledge,slate,ink,al,straw,ochre} from './frame.js';
export const lerp=(a,b,t)=>a+(b-a)*t;
export function fabric(k,args){
 const {T,world,axis,out,block,box,beam,collision,face,uv,floor,ramp,shape}=k;
 const fx=[],track=[],lift=[],things=[],plants=[],signs=k.materials.label;
 out.lifts=lift;out.extraTrees=plants;out.toys=things;
 out.loose=new T.Group();out.loose.name='第二教学楼 · 可移动物品';
 const grade=(x,z)=>{let p=world(x,0,z);return (args.H?.(p[0],p[2])??k.elevation)-k.elevation};
 const tree=(x,z,t,h,s=1,y=grade(x,z)-.067,solid=true)=>{
  const [u,yy,v]=world(x,y,z);plants.push([u,v,t,h,s,yy,solid])
 };
 // Linear frame along an arbitrary façade. d is perpendicular to its axis.
 function wall(x,z,X,Z,lo,hi,c=linen,t=.185,id='lime',solid=true){
  const a=axis(x,z,X,Z);
  if(a.L<.002||hi-lo<.002)return;
  a.box(id,a.L*.5,(hi+lo)*.5,0,a.L+.002,hi-lo,t,c,solid);
  return a
 }
 function print(a,u,y,d,w,h,name,eng='',mode='name',front=1,key='print'){
  const [x0,y0,x1,y1]=signs(name,eng,mode,w/h);
  const x=u-front*w*.5,X=u+front*w*.5;
  face(key,a.at(x,y-h*.5,d),a.at(X,y-h*.5,d),a.at(X,y+h*.5,d),a.at(x,y+h*.5,d),0xffffff,[x0,y0,x1,y0,x1,y1,x0,y1])
 }
 function logo(a,u,y,d,w,h,name,eng){
  for(let j=0;j<5;j++)print(a,u-.004*(4-j),y-.007*(4-j),d+.012+j*.014,w,h,name,eng,j===4?'title':'titleBack',1,j===4?'brand':'print')
 }
 function rect(id,x,z,X,Z,y,c=linen,solid=true,th=.22){
  block(id,x,z,X,Z,y-th,y,c,solid)
 }
 function poly(id,coords,low,top,c=linen,solid=true,scl=null){
  const {mat}=k;
  let q=coords.map(a=>new T.Vector2(...a)),ids=T.ShapeUtils.triangulateShape(q,[]);
  const [du,dv]=scl||mat[id].userData.units||[2.6,2.6];
  // Keep triangles indexed in the physical proxy; use a coincident final corner for the batched top.
  const P=[],I=[];let centre=coords.reduce((sum,v)=>sum+v[0],0)/coords.length;
  for(const [x,z]of coords)P.push(x,top,z);
  for(let [a,b,e] of ids){
   let v=[a,b,e];let [A,B,E]=v.map(i=>coords[i]);
   if((B[0]-A[0])*(E[1]-A[1])-(B[1]-A[1])*(E[0]-A[0])>0)v=[a,e,b];
   I.push(...v);
   for(const sign of [1,-1]){
    let [d,f,g]=(sign>0?v:[...v].reverse()).map(i=>coords[i]),L=sign>0?top:low;
    const vertices=[d,f,g,g];
    face(id,...vertices.map(([x,z])=>[x,L,z]),sign>0?c:soffit,vertices.flatMap(([x,z])=>[x/du,-z/dv]))
   }
  }
  let area=0;for(let i=0;i<coords.length;i++){let [x,z]=coords[i],[X,Z]=coords[(i+1)%coords.length];area+=x*Z-X*z}
  for(let j=0;j<coords.length;j++){
   const pair=[coords[j],coords[(j+1)%coords.length]];if(area>0)pair.reverse();
   let a=axis(...pair[0],...pair[1]);if(a.L>.002)a.side(id,0,a.L,low,top,0,c,uv(a.L/du,(top-low)/dv))
  }
  if(solid){
   const n=coords.length;
   for(const [x,z]of coords)P.push(x,low,z);
   const m=I.length;for(let i=0;i<m;i+=3)I.push(I[i]+n,I[i+2]+n,I[i+1]+n);
   for(let i=0;i<n;i++){let j=(i+1)%n;
    if(area>0)I.push(j,i,i+n,j,i+n,j+n);else I.push(i,j,j+n,i,j+n,i+n)
   }
   proxy(P,I)
  }
 }
 function proxy(p,idx){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(idx);
  const o=new T.Mesh(g);o.visible=false;k.group.add(o);out.colliders.push({mesh:o})
 }
 function shadow(x,z,y,w,d,a=0){
   const f=axis(x,z,x+Math.cos(a),z-Math.sin(a));face('shadow',f.at(-w/2,y+.009,d/2),f.at(w/2,y+.009,d/2),f.at(w/2,y+.009,-d/2),f.at(-w/2,y+.009,-d/2))
 }
 function pillar(x,z,y,h,r=.338,c=linen,n=18){
  beam('lime',[x,y,z],[x,h,z],r,c,1,n);out.colliders.push({center:world(x,(y+h)/2,z),cylinder:[h-y,r]});
  beam('edge',[x,y,z],[x,y+.115,z],r+.018,0x9e9f97,1,n);shadow(x,z,y,r*5.8,r*5.8);
  beam('edge',[x,h-.084,z],[x,h,z],r+.10,0x696964,1,n);
 }
 function rail(x,z,X,Z,y,t=y,h=1.072,color=0x394348,open=false,solid=true){
  const a=axis(x,z,X,Z);if(a.L<.03)return;
  let n=Math.max(1,Math.ceil(a.L/(open?1.56:1.85)));
  for(let i=0;i<=n;i++){
    const u=a.L*i/n,l=lerp(y,t,i/n);a.box('metal',u,l+.5*h,0,.043,h,.053,color);
    a.box('rail',u,l+.025,0,.119,.064,.116,0x617179);
    if(i&&solid)a.solid((i-.5)*a.L/n,lerp(y,t,(i-.5)/n)+h*.5,0,a.L/n+.012,h+Math.abs(t-y)/n,.059);
  }
  for(let f of (open?[.49,h]:[.105,h])){
    beam('metal',a.at(0,y+f),a.at(a.L,t+f),f>.7?.035:.019,color,1,8)
  }
  if(!open){let m=Math.ceil(a.L/.137);for(let i=1;i<m;i++){
   const u=i*a.L/m;a.box('rail',u,lerp(y,t,i/m)+h*.5+.045,0,.018,h-.114,.032,color)
  }}
 }
 function flight(x,z,X,Z,w,lo,hi,n,opt={}){
  const a=axis(x,z,X,Z),step=a.L/n,dh=(hi-lo)/n,c=opt.c||0xccc8bf;
  if(opt.proxy!==false)ramp(x,z,X,Z,w,lo,hi);
  for(let i=0;i<n;i++){
   let y=lo+dh*(i+1);
   a.box(opt.id||'stone',step*(i+.5),y-dh*.5-.087,0,step+.001,dh+.174,w,c);
   if(!opt.smooth)a.box('edge',step*i+.034,y+.003,0,.049,.007,w-.06,opt.tread||0x84827b);
   if(opt.base!==undefined)a.box('paint',step*(i+.5),(y+opt.base)*.5-.028,0,step,y-opt.base-.058,w-.048,c)
  }
  const add=(d)=>{const q=a.at(0,lo,d),b=a.at(a.L,hi,d);rail(q[0],q[2],b[0],b[2],lo,hi,opt.h||1.011,opt.rail||ink,!!opt.open)};
  if(opt.both){add(-w*.5+.044);add(w*.5-.044)}
  for(let v of opt.rails||[])add(v);
  if(opt.base===undefined){
   let L=Math.hypot(a.L,hi-lo);shape('lime','beam',a.at(a.L/2,(lo+hi)*.5-.196),[L,.204,w+.014],c,a.a,0,Math.atan2(hi-lo,a.L))
  }
 }
 function incline(x,z,X,Z,w,y,t,id='deck',c=0xa77460,solid=true){
  const a=axis(x,z,X,Z),m=k.mat[id].userData.units||[1,1];
  face(id,a.at(0,y,w*.5),a.at(a.L,t,w*.5),a.at(a.L,t,-w*.5),a.at(0,y,-w*.5),c,uv(a.L/m[0],w/m[1]));
  if(solid)ramp(x,z,X,Z,w,y,t);
  for(let e of [-1,1]){
   let d=e*w*.5,q=e<0?a.L:0,b=e>0?a.L:0,u=e<0?t:y,v=e>0?t:y;
   face('stone',a.at(q,u-.257,d),a.at(b,v-.257,d),a.at(b,v,d),a.at(q,u,d),ledge)
  }
 }
 function shade(a,x,X,y,top,d=0,spacing=.24,vert=false,c=0x5d4744,th=.18,sz=.08){
  const n=Math.max(1,Math.round((vert?X-x:top-y)/spacing));
  for(let i=0;i<n;i++){
   const t=(i+.5)/n;
   a.box('metal',vert?lerp(x,X,t):(x+X)*.5,vert?(y+top)*.5:lerp(y,top,t),d,vert?sz:X-x,vert?top-y:sz,th,c)
  }
 }
 function windows(a,l,r,lo,hi,d,pitch=1.4,bar=.046,material='glass',c=0x3c4d50,rows=[],solid=true,col=0x699198,rain=null){
  if(r-l<.01||hi-lo<.01)return;
  const n=Math.max(1,Math.round((r-l)/pitch));
  if(rain)k.weatherPane?.(a,l,r,lo,hi,d,n,bar,rows,rain);
  if(solid)a.solid((r+l)*.5,(lo+hi)*.5,d,r-l,hi-lo,.06);
  a.side(material,l,r,lo,hi,d,col,uv((r-l)/1.45,(hi-lo)/1.5));
  for(let i=0;i<=n;i++){
   const x=lerp(l,r,i/n);
   a.box('metal',x,(lo+hi)*.5,d,bar,hi-lo,.107,c);
   if(i>0&&i<n)a.box('edge',x-.007,(lo+hi)*.5,d+.057,.015,hi-lo,.01,0x718385)
  }
  for(let h of [lo,hi,...rows]){
   a.box('metal',(l+r)*.5,h,d,r-l+.044,bar,.111,c)
  }
 }
 function opening(a,u,w,b,label,opts={}){
  const {tall:h=2.39,dir=1,glass=false,color=0x9a6645,single=w<1.51,thin=false}=opts;
  const aw=w*.5,leaf=single?w-.087:aw-.049;
  for(let side of [-1,1])a.box('metal',u+side*(aw-.027),b+h/2,0,.078,h+.041,.22,0x485151);
  a.box('metal',u,b+h+.032,0,w+.025,.093,.217,0x485151);
  a.box('edge',u,b+.013,0,w,.021,.22,0x9f9d92);
  if(label&&opts.tag!==false){
   const name=opts.sign||label;
   a.box('edge',u,b+h+.241,dir*.136,Math.min(1.53,w+.13),.288,.052,slate);
   print(a,u,b+h+.241,dir*.164,Math.min(1.49,w+.086),.253,name,opts.sub||'','name',dir)
  }
  for(let side of (single?[opts.side||-1]:[-1,1])){
   const pivot=new T.Group();pivot.name=/门$/.test(label)?label:label+'门';pivot.rotation.y=a.a;
   pivot.position.fromArray(a.at(u+side*(aw-.042),b+.017));k.group.add(pivot);
   const mid=-side*leaf*.5;
   k.under(pivot,()=>{
    if(glass){
     const h0=.084,h1=h-.075;
     face('clear',[mid-leaf*.5,h0,0],[mid+leaf*.5,h0,0],[mid+leaf*.5,h1,0],[mid-leaf*.5,h1,0],0xa0bbb9);
     for(let t of [-1,1]){
      box('edge',mid+t*(leaf*.5-.021),h*.5,0,.044,h-.018,.062,slate);
      box('edge',mid,t<0?.063:h-.053,0,leaf,.102,.067,slate);
      box('edge',-side*(leaf-.133),1.122,t*.076,.035,.645,.042,al)
     }
     box('edge',mid,1.185,0,leaf,.042,.021,0x6d8e86);
    }else{
     box('edge',mid,h*.5,0,leaf-.009,h-.025,.066,color);
     for(let t of [-1,1]){
      box('edge',mid,.076,.036*t,leaf-.035,.118,.014,0x8b8881);
      if(!thin){
       box('edge',mid,1.695,.036*t,Math.min(.31,leaf*.48),.59,.013,0x373f40);
       box('edge',mid,1.695,.046*t,Math.min(.265,leaf*.44),.549,.012,0x718782)
      }
      box('edge',-side*(leaf-.123),1.05,.049*t,.077,.255,.045,0x66716e);
      box('edge',-side*(leaf-.175),1.093,.09*t,.155,.031,.052,al);
      for(let s of [.257,1.098,h-.286])box('edge',-side*.024,s,.039*t,.044,.106,.017,al)
     }
    }
   });
   out.doors.push({pivot,label:pivot.name,offset:[mid,h*.5,0],size:[leaf,h-.02,.075],angle:(opts.swing??dir)*-side*1.561})
  }
 }
 function partition(x,z,X,Z,lo,hi,slots=[],color=linen,id='lime',d=.181){
  const a=axis(x,z,X,Z),s=[...slots].sort((p,q)=>p[0]-q[0]);
  const skin=(l,r,y,t)=>{
   if(r-l<.006||t-y<.007)return;
   a.box(id,(l+r)/2,(t+y)/2,0,r-l,t-y,d,color,true);
   if(y===lo)a.box('edge',(l+r)/2,lo+.069,0,r-l,.139,d+.017,0x938f85)
  };
  let left=0;
  for(const [u,w,label,opt={}] of s){
   const l=u-w*.5,r=u+w*.5;
   skin(left,l,lo,hi);left=r;
   if(opt.pane){
    const a0=lo+(opt.y||1.025),a1=a0+(opt.h||1.77);
    skin(l,r,lo,a0);skin(l,r,a1,hi);
    windows(a,l,r,a0,a1,0,opt.pitch||1.32,.048,opt.pane===true?'glass':opt.pane,opt.frame||ink,opt.rows||[]);
    a.box('edge',u,a0-.027,0,w+.107,.057,d+.116,0x7a807e)
   }else if(!opt.clear){
    opening(a,u,w,lo,label,opt);skin(l,r,lo+(opt.tall||2.39)+.055,hi)
   }else if(opt.tall)skin(l,r,lo+opt.tall,hi)
  }
  skin(left,a.L,lo,hi);return a
 }
 function lamp(x,z,y,w=1.25,d=.298,mat='glow'){
  box('edge',x,y-.024,z,w+.072,.058,d+.072,0xc3c6c4);
  box(mat,x,y-.059,z,w,.023,d,0xf7f0dd)
 }
 function halo(x,z,y,R=1.3){
  const n=48;
  beam('paint',[x,y-.037,z],[x,y-.012,z],R,0xb7afa0,1,n);
  for(let j=0;j<n;j++){
   let a=j*P*2/n,dx=Math.cos(a),dz=Math.sin(a),r=R*.927,d=P*2*R/n;
   box('paint',x+r*dx,y-.124,z+r*dz,d,.222,R*.146,0xeae6dd,-P/2-a);
   box('glow',x+r*.91*dx,y-.156,z+r*.91*dz,d*.87,.022,.039,0xf9eada,-P/2-a)
  }
  for(let a of [-.32,.32])lamp(x,z+a*R,y-.042,R*.96,.22)
 }
 function lampRows(x,z,X,Z,y,n=4,m=2,d=.35){
  for(let i=0;i<n;i++)for(let j=0;j<m;j++)lamp(lerp(x,X,(i+.5)/n),lerp(z,Z,(j+.5)/m),y,1.254,d)
 }
 function sill(a,l,r,y,h,d,c,th=.16,id='paint',solid=true){a.box(id,(l+r)*.5,(y+h)*.5,d,r-l,h-y,th,c,solid)}
 function plant(x,z,y,size=1,tone=0x558045){
  // Elliptic ficus leaves alternate on three bent branches. Vertex colours
  // follow the midrib and curl, sharing the same small sheet across the room.
  const radius=.164*size,phase=x*78.1+z*16.3,at=(a,b,c)=>[x+size*a,y+size*b,z+size*c];
  let N=18;
  const loop=(i,r,h)=>at(Math.cos(P*2*i/N)*r,h,Math.sin(P*2*i/N)*r);
  for(let i=0;i<N;i++){
    for(let [r0,h0,r1,h1,t]of [[.133,.003,.143,.038,0xb2aa98],[.143,.038,.185,.348,0xd1cabe],[.185,.348,.189,.375,0xaea693],[.189,.375,.165,.375,0xddd7ce],[.165,.375,.163,.343,0xa09686]]){
     face('stone',loop(i+1,r0,h0),loop(i,r0,h0),loop(i,r1,h1),loop(i+1,r1,h1),t,uv(.07,.23))
    }
    face('stone',loop(i+1,.166,.345),loop(i,.166,.345),loop(i,.003,.345),loop(i+1,.003,.345),0x48382a,uv(.072,.163))
  }
  out.colliders.push({center:world(x,y+.193*size,z),cylinder:[.37*size,radius]});
  shadow(x,z,y,.789*size,.789*size);
  const cool=k.color(tone),warm=k.color(0x82ae4e),rim=k.color(0x95b255);
  for(let i=0;i<3;i++){
   let theta=phase+P*2/3*i,dx=Math.cos(theta),dz=Math.sin(theta);
   const end=[.127,.084,.054][i],len=[.37,.498,.593][i];
   let last=at(.042*dx,.34,.042*dz);
   for(let j=1;j<=7;j++){
    const t=j/7,a=theta+2.396*j+.14*Math.sin(j*2+phase);
    const X=dx*(.064+end*t)+.013*Math.cos(a*.634),Y=.344+len*t,Z=dz*(.064+end*t)+.013*Math.sin(a*.634);
    const p=at(X,Y,Z);beam('edge',last,p,(.009-.0035*t)*size,0x6e673d,1,5);last=p;
    const c=Math.cos(a),s=Math.sin(a),w=.043+.023*(1+.79*Math.sin(phase+4*i-3*j));
    const l=.17+w*.99+.043*Math.sin(phase+2*t+j),lift=.061+.146*t+.045*Math.sin(phase*.9+i*t);
    const pt=(q,f)=>{
     let breadth=w*f*Math.pow(Math.sin(P*(q*.977+.012)),.788);
     let rise=q*lift+.043*Math.sin(q*P)-q*q*.15*(1-t*.357)+Math.abs(breadth)*.251;
     return at(X+c*q*l-s*breadth,Y+rise,Z+s*q*l+c*breadth)
    };
    const green=cool.clone().lerp(warm,t*t*.552);
    for(let j=0;j<5;j++)for(let l of [-1,1]){
     let a=j/5,b=(j+1)/5;
     let top=green.clone().multiplyScalar(l<0?.869:1.017);
     const rib=top.clone().lerp(rim,.289);
     let tex=[a,.5,b,.5,b,.5+l*.5,a,.5+l*.5];
     face('foliage',pt(a,0),pt(b,0),pt(b,l),pt(a,l),[rib,rib,top,top],tex)
    }
   }
  }
 }
 function toy(x,z,y,w,h,d,c,name,ang=0,up=0){
  const g=new T.Group();g.name=name;
  const geom=new T.BoxGeometry(w,h,d),mat=new T.MeshStandardMaterial({color:c,roughness:.61});
  const o=new T.Mesh(geom,mat);o.castShadow=o.receiveShadow=true;g.add(o);
  if(up){
   const cover=new T.Mesh(new T.BoxGeometry(w+.006,.005,d+.006),new T.MeshStandardMaterial({color:up,roughness:.66}));
   cover.position.y=h*.5;g.add(cover);let bottom=cover.clone();bottom.position.y=-h*.5;g.add(bottom);
   let spine=new T.Mesh(new T.BoxGeometry(.014,h,d+.006),cover.material);spine.position.x=-w*.5;g.add(spine)
  }
  out.loose.add(g);const pos=world(x,y+h*.5+.014,z);
  g.position.fromArray(pos);g.rotation.y=k.worldYaw(ang);
  things.push({pos,mesh:g,size:[w,h,d],yaw:k.worldYaw(ang),mass:Math.min(.96,w*h*d*478),name,label:'拿起'+name,bounce:.112})
 }
 function zone(name,x,z,r,fn,y0=-100,y1=100){
  const g=k.zone(name,x,z,r,fn);track.push({g,y0,y1});return g
 }
 out.tick=(dt,t,x,y,z,n)=>{
  for(let s of track)if(s.g.visible)s.g.visible=y>=s.y0&&y<s.y1;
  for(let f of fx)f(dt,t,x,y,z,n)
 };
 Object.assign(k,{wall,print,logo,rect,poly,shadow,pillar,rail,flight,incline,windows,opening,partition,shade,lamp,halo,lampRows,sill,plant,tree,toy,grade,zone2:zone,fx});
 return k
}

