// Shared indoor fittings and movable objects for the site exhibition.
import {PI,TAU,rand} from '../science/kit.js';
import {seat} from '../engineering/furnishings.js';
import {amber,white,teal,ink,railGrey,hazard} from './frame.js';
import {stripLight} from './shellkit.js';
const dark=0x303737;
export function shadow(k,x,y,z,w,d,c=0x251f16){
 k.floor('shadow',x-w/2,z-d/2,x+w/2,z+d/2,y+.008,c,w,d,0,0)
}
export function near(k,name,rect,lo,hi,reach,fn){
 const [x,z,X,Z]=rect;
 const g=k.zone(name,(x+X)/2,(z+Z)/2,Math.hypot(X-x,Z-z)*.51+reach+6,fn);
 k.display.push({g,x,z,X,Z,lo,hi,reach});
 return g
}
export function addDetails(k){
 k.display=[];
 k.out.tick=(dt,t,u,h,v,n)=>{
   for(let q of k.display){
     let dx=Math.max(q.x-u,u-q.X,0),dz=Math.max(q.z-v,v-q.Z,0);
     let outside=dx+dz>1.91;
     let near=dx*dx+dz*dz<q.reach*q.reach;
     let eye=h>q.lo-.43&&h<q.hi+.44;
     q.g.visible=q.g.visible&&near&&(eye||outside&&h>q.lo-4.89&&h<q.hi+4.86)
   }
   // Window lines close to the viewer see upper soffits. Skip small objects
   // below the adjacent sill while keeping the real ceiling and light geometry.
   for(const q of k.display){
     if(!q.g.visible)continue;
     if(q.g.name.includes('导向照明')&&h<q.lo-.92){q.g.visible=false;continue}
     const overhead=q.lo>h+1.098&&h>.07;
     if(q.g.name.startsWith('南翼')||q.g.name==='医院附楼 · 样板段'){
       const overheadDetails=overhead&&u>1&&u<35;
       for(const mesh of q.g.children)if(mesh.isMesh){
         let m=mesh.material;
         if(m===k.mat.trim||m===k.mat.window||m===k.mat.glow||m===k.mat.plaster||m===k.mat.lintel||m===k.mat.raw)continue;
         mesh.visible=!overheadDetails
       }
     }
   }
   if(k.roofDetail)k.roofDetail.visible=k.roofDetail.visible&&(h>7.369||v<3.19);
   for(let p of k.out.doors){
     const {x,y,z}=p.pivot.position;
     p.pivot.visible=p.pivot.visible&&Math.hypot(x-u,z-v)<48&&Math.abs(h-y-1.38)<8.22
   }
   k.models?.(dt,t,u,h,v,n);
 }
}
export function furniture(k){
 const {box,shape,beam,collision,interact,axis}=k;
 function chair(x,y,z,a,label='靠背椅',variant='mesh'){
   seat(k,x,y,z,a,variant,label);
   collision(x,y+.224,z,.457,.453,.443,-a);
   collision(x-Math.sin(a)*.239,y+.699,z+Math.cos(a)*.239,.463,.462,.057,-a)
 }
 function table(x,y,z,w,d,m='woodBoard',color=0xb79569,clear=false){
   box(m,x,y+.743,z,w,.057,d,color,0,true);
   box('inside',x,y+.693,z,w-.068,.049,d-.054,0x5c5e5a);
   for(let a of [-1,1]){
      let u=x+a*(w/2-.153);
      box('trim',u,y+.054,z,.111,.052,d-.098,0x989e9f);
      box('trim',u,y+.661,z,.081,.05,d-.098,0x758080);
      for(let s of [-1,1]){
        let v=z+s*(d/2-.108);
        box('trim',u,y+.361,v,.061,.695,.061,0x485353);
        box('seatBase',u,y+.021,v,.079,.039,.081,0x323638)
      }
      collision(u,y+.34,z,.084,.661,d-.099);
   }
   if(clear)box('inside',x,y+.514,z-.114,w-.367,.241,.032,0xb4b8b7);
   shadow(k,x,y,z,w+.528,d+.673);return y+.7715
 }
 function paperwork(x,y,z,a=0,color=0x2f6263){
   box('inside',x,y+.009,z,.256,.018,.32,color,a);
   box('inside',x,y+.022,z,.225,.009,.303,0xf0e9dd,a);
   const c=Math.cos(a),s=Math.sin(a);
   const pad=(dx,dz,w,d,q)=>box('inside',x+c*dx+s*dz,y+.027,z-s*dx+c*dz,w,.002,d,q,a);
   pad(-.032,-.119,.122,.013,0x6e7973);
   for(let j=0;j<8;j++)pad(0,-.076+j*.018,.173,.003,0xa7aca7);
   pad(.054,.101,.041,.009,0xa8463e);
   for(let i=0;i<2;i++)pad(-.088,.093+i*.012,.008,.006,0x484e4b);
 }
 function monitor(x,y,z,a=0){
   const c=Math.cos(a),s=Math.sin(a);
   const block=(m,u,v,d,w,h,t,col)=>box(m,x+c*u+s*d,y+v,z-s*u+c*d,w,h,t,col,a);
   block('inside',0,.014,0,.314,.028,.191,0x485457);
   block('inside',0,.204,-.019,.06,.41,.061,0x343f44);
   block('inside',0,.358,0,.58,.344,.051,0x435055);
   block('inside',0,.363,.028,.554,.307,.011,0x152b38);
   block('inside',0,.35,.036,.44,.23,.006,0xcdcfca);
   block('inside',-.149,.351,.04,.094,.218,.005,0x285567);
   for(let j=0;j<5;j++)block('inside',.041,.279+.038*j,.041,.248,.014,.006,j===0?0xc99348:0x748388);
   block('beacon',.24,.198,.032,.009,.006,.004,0x8ff794);
   block('inside',0,.023,.218,.436,.026,.154,0x343939);
   for(let t=0;t<4;t++)block('inside',-.011,.038,.166+.034*t,.393,.006,.021,0x64716d);
   block('inside',.333,.021,.21,.216,.005,.179,0x2c3739);
   k.shape('seatBase','cushion',[x+c*.332+s*.212,y+.034,z-s*.332+c*.212],[.072,.034,.098],0x626560,a)
 }
 function shelves(x,y,z,n=3,a=0){
   const c=Math.cos(a),s=Math.sin(a),l=n*.889;
   const b=(m,u,v,d,w,h,t,col)=>box(m,x+c*u+s*d,y+v,z-s*u+c*d,w,h,t,col,a);
   b('inside',0,1.16,-.2,l,2.314,.04,0x9c9a88);
   b('inside',0,.086,0,l,.155,.448,0x636967);
   for(let j=0;j<=n;j++)b('trim',j*.889-l/2,1.196,0,.032,2.272,.451,0xb5b7b2);
   for(let j=0;j<=5;j++)b('trim',0,.161+.431*j,0,l+.038,.031,.452,0xc2c4bf);
   for(let j=0;j<5;j++)for(let i=0;i<n;i++){
     const q=.179+.431*j;
     let at=i*.889-l/2+.036;
     const amount=3+Math.floor(k.rnd()*7.62);
     for(let t=0;t<amount;t++){
       let w=.043+.031*k.rnd(),h=.279+.091*k.rnd(),u=at+w*.5,pos=.011+k.rnd()*.044;
       if(at+w>i*.889-l/2+.835)break;
       let col=k.pick([0x2d4f64,0x315766,0x707f82,0x596980,0x6c7563,0xb4ae99,0x914c37]);
       b('inside',u,q+h/2,pos,w,h,.277,col);
       b('inside',u,q+h*.68,pos+.142,w*.72,.089,.007,0xe3dfce);
       b('inside',u,q+h*.188,pos+.142,w*.55,.031,.006,0x2c4047);
       at+=w+.009
     }
     if(amount<7){
       const u=i*.889-l/2+.681;
       for(let t=0;t<3;t++)b('inside',u,q+.022+t*.047,.031,.29,.042,.294,0xc6ac83+(t*0x080a09))
     }
   }
   collision(x,y+1.17,z,l,2.349,.446,a);
 }
 function lights(x,z,X,Z,y,n,m,trim=false){
   for(let i=0;i<n;i++)for(let j=0;j<m;j++){
      const u=x+(X-x)*(i+.5)/n,v=z+(Z-z)*(j+.5)/m;
      stripLight(k,u,y,v,1.167,trim?PI/2:0);
      if((j+i)%3===0){
        beam('inside',[u+.68,y+.044,v],[u+.68,y-.016,v],.099,0xddd9ce);
        beam('beacon',[u+.68,y-.019,v],[u+.68,y-.029,v],.01,0x92aa64)
      }
   }
 }
 return {chair,table,paperwork,monitor,shelves,lights}
}
export function looseItems(k){
 const {T,out,world,worldYaw,box,under,face,beam}=k;
 const loose=out.loose=new T.Group();loose.name='施工展示 · 可拾取物';out.toys=[];
 const retire=k.materials.dispose;
 k.materials.dispose=()=>{
   const geos=new Set();
   loose.traverse(m=>{if(m.isInstancedMesh)m.dispose();if(m.geometry)geos.add(m.geometry)});
   for(let g of geos)g.dispose();
   retire()
 };
 function movable(name,x,y,z,a,size,props,render){
   const pos=world(x,y+.003+size[1]/2,z),yaw=worldYaw(a);
   const mesh=new T.Group();mesh.name=name;mesh.position.fromArray(pos);mesh.rotation.y=yaw;
   loose.add(mesh);under(mesh,render);
   out.toys.push({name,label:'拿起'+name,mesh,pos,yaw,size,mass:.342,drag:.185,friction:.73,bounce:.078,...props})
 }
 function binder(x,y,z,a,title,col='#25656b'){
   const w=.234,h=.036,d=.306;
   const cover=k.materials.sticker('annex/report/'+title,196,248,(c,u,v)=>{
     c.fillStyle=col;c.fillRect(0,0,u,v);c.fillStyle='#dbc27f';c.fillRect(13,45,u-26,3);
     k.art.text(c,'南方科技大学',13,25,16,'#f5f1df',169);
     k.art.text(c,title,13,82,23,'#f5f1df',169);
     k.art.text(c,'施工展示资料',13,111,14,'#cfddd5',169);
     c.lineWidth=2;c.strokeStyle='rgba(255,250,228,.45)';
     for(let j=0;j<8;j++)c.strokeRect(15+j*6,164-j*4,129,45)
   });
   movable('《'+title+'》',x,y,z,a,[w,h,d],{radius:.12,mass:.489},()=>{
     const tint=parseInt(col.slice(1),16);
     box('inside',0,0,0,w-.013,h-.006,d-.01,0xece6db);
     box('inside',0,-h/2+.002,0,w,.004,d,tint);
     box('inside',-.113,0,0,.009,h,d,tint);
     const b=h/2;
     face('sign',[-w/2,b,d/2],[w/2,b,d/2],[w/2,b,-d/2],[-w/2,b,-d/2],0xffffff,cover)
   })
 }
 function hat(x,y,z,a=0,col=0xe3ad32){
   const h=.157,r=.138;
   const shell=[];
   for(let [height,width,front,back] of [[-.0785,.138,.185,.137],[-.062,.138,.181,.137],[-.024,.117,.122,.121],
      [.026,.1,.104,.097],[.058,.068,.073,.061],[.081,.022,.049,.035]]){
      for(let i=0;i<12;i++){
        let t=i*TAU/12,u=Math.sin(t);
        shell.push(Math.cos(t)*width,height,u*(u<0?front:back))
      }
   }
   movable('安全帽',x,y,z,a,[r*2,h,r*2],{radius:r,hull:new Float32Array(shell),mass:.344,cylinder:[h,r],friction:.609,bounce:.173,drag:.176,
     moved(){
       // The visor and moulded ribs interrupt rolling when the shell falls on its edge.
       // Keep air drag low in free flight. Rapier's cylindrical proxy otherwise rolls too long.
       const q=this.body.rotation(),v=this.body.linvel();
       const edge=Math.abs(1-2*(q.x*q.x+q.z*q.z))<.246&&Math.abs(v.y)<.06;
       if(edge!==this.onEdge){this.onEdge=edge;this.body.setAngularDamping(edge?3.64:.46)}
     }},()=>{
     const half=h/2;
     beam('inside',[0,-half,0],[0,-half+.016,0],r,col,.958,24);
     let rb=.119;
     for(let i=0;i<7;i++){
        const y=-half+.013+i*.02,t=(i+1)/7,q=Math.max(.018,.118*Math.sqrt(1.-t*t));
        beam('inside',[0,y,0],[0,y+.02,0],rb,col,q/rb,24);
        rb=q
     }
     box('inside',0,.067,0,.039,.024,.113,col);
     box('inside',0,-.069,-.112,.172,.016,.073,col);
     box('inside',0,-.018,-.114,.068,.029,.006,0xf5f2db)
   })
 }
 return {binder,hat}
}
