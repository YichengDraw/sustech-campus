// Reusable parts for the western group. Dimensions in metres relative to the entrance plateau.
import {D as campus} from '../src/base.js';
import {glassBay} from './offices.js';
import {wall,stoneStairs,plane,deck,guard,textureSheet,mid} from '../academic/fabric.js';
import {A,G,shaft} from './frame.js';
export {glassBay,wall,stoneStairs,plane,deck,guard,textureSheet,mid};
export const white=0xf1f0e9,cream=0xedeae2,steel=0x82888a,ink=0x28383c,red=0xa6482e,silver=0xc4cbca,oak=0xcb9c72;
export function den(J,name,bounds,y,top,range,fn){
 const [x,z,u,v]=bounds, g=J.zone(name,mid(x,u),mid(z,v),Math.hypot(u-x,v-z)*.5+range+36,fn);
 J.rooms.push({g,frame:J.t,x:x-range,z:z-range,u:u+range,v:v+range,y,top});return g
}
export function tex(J,txt,sub='',fg='#fcfcf6',bg='#153d44',w=288,h=66){
 return J.materials.sticker([txt,sub,fg,bg,w,h].join('|'),w,h,(a,W,H)=>{
   if(bg){a.fillStyle=bg;a.fillRect(0,0,W,H)}
   a.fillStyle=fg;a.textAlign='center';a.textBaseline='middle';
   a.font='700 '+Math.round(H*(sub?.51:.76))+'px "Noto Sans CJK SC","PingFang SC",sans-serif';
   a.fillText(txt,W/2,H*(sub?.344:.49),W*.93);
   if(sub){a.font='600 '+Math.round(H*.224)+'px Arial,sans-serif';a.fillText(sub,W/2,H*.793,W*.92)}
 })
}
export function label(J,f,s,y,z,w,h,cn,en='',fg,bg){
 const uv=tex(J,cn,en,fg,bg);
 f.box('trim',s,y,z,w+.041,h+.041,.045,0x749092);
 f.side('sign',s-w*.5,s+w*.5,y-h*.5,y+h*.5,z+.024,0xffffff,uv)
}
export function letters(J,f,x,y,depth,w,h,name,fg='#074d50',sub='',illuminated=name.includes('RESEARCH BUILDING')){
 const uv=tex(J,name,sub,fg,null,Math.min(1280,Math.round(88*w/h)),sub?140:90);
 const front=illuminated?'nameLight':'letters';
 for(const gap of [-.056,-.028,0]) f.side(gap?'letters':front,x-w*.5,x+w*.5,y-h*.5,y+h*.5,depth+gap,gap?0x637478:0xffffff,uv)
}
export function post(J,x,z,y,h,w=.835,d=w,base=true,col=white){
 J.box('pier',x,y+h*.5,z,w,h,d,col,0,true);
 if(base)J.box('trim',x,y+.104,z,w+.033,.205,d+.033,steel);
 if(base||Math.abs(y-G)<.025)J.floor('shadow',x-1.376*w,z-1.376*d,x+1.376*w,z+1.376*d,y+.011,0x372c20,w*2.752,d*2.752,0,0)
}
export function terrace(J,f,y,h=1.113){
 guard(J,f,y,h,'glass',0x9ea2a1);
 f.box('rail',f.L*.5,y+h+.021,0,f.L,.061,.085,0x364851)
}
export function pad(J,f,l,r,y,h,d,col=white,id='pier',t=.22,solid=true){
 if(r>l+.004&&h>.003)f.box(id,mid(l,r),y+.5*h,d,r-l,h,t,col,solid)
}
export function inner(J,f,y,h,slots=[],col=0xf4f1e8,style='plaster',th=.15){
 let q=0;
 for(let [p,w,name,wood=true,swing=-1] of [...slots,[f.L,0]]){
   let l=p-w*.5,r=p+w*.5;
   pad(J,f,q,l,y,h,0,col,style,th);
   if(l>q+.08)for(let i of [-1,1])f.box('inside',mid(q,l),y+.064,i*(th*.5),l-q,.13,.025,0x777876);
   if(!w)break;
   if(name){
     let top=J.doors.pair(f,p,w,name,wood,y,swing);
     pad(J,f,l,r,top,h+y-top,0,col,style,th,false);
     if(top+.39<h+y)label(J,f,p,top+.224,th*.5,Math.min(w,1.99),.324,name);
   }q=r
 }
}
export function entry(J,f,y,h,slots=[],opts={}){
 let p=0;
 for(let [x,w=0,door,open=1] of [...slots,[f.L]]){
   let l=x-w*.5,r=x+w*.5;
   if(l>p+.07)glassBay(J,f,p,l,y,h,opts);
   if(w&&door){
     // A wide pair has centres more than 2.5 m apart at full swing.
     // Keep the two leaves linked when either handle closes the entry.
     const queue=J.out.doors,start=queue.length;
     const top=J.doors.pair(f,x,w,door,false,y,open);
     if(queue.length===start+2){
       const a=queue[start],b=queue[start+1];
       a.mate=b;b.mate=a;
     }
     glassBay(J,f,l,r,top,h+y-top,{...opts,pitch:1.81,transom:h,solid:false})
   }
   p=r
 }
}
export function closed(J,f,x,y,w=1.26,d=.106,h=2.31,left=1,col=0x916752){
 f.box('trim',x,y+h*.5,d,w+.14,h+.12,.113,0x454b4b);
 f.box('honey',x,y+h*.5,d+.062,w,h,.055,col);
 f.box('inside',x,y+h*.708,d+.094,w*.48,.45,.02,0x3e525a);
 f.box('rail',x+left*(w*.5-.17),y+1.059,d+.121,.079,.265,.058,silver);
 f.box('rail',x+left*(w*.5-.24),y+1.108,d+.162,.228,.033,.033,silver);
 f.box('trim',x,y+.063,d+.096,w,.12,.015,0x697370)
}
export function strip(J,x,y,z,w=1.48,d=.162,glow=true){
 J.box('inside',x,y,z,w+.078,.052,d+.075,0x939899);
 J.box(glow?'glow':'strip',x,y-.038,z,w,.036,d,0xfff7e2)
}
export function lights(J,x,z,u,v,y,sx=3.9,sz=3.42,len=1.52,depth=.24){
 const nx=Math.max(1,Math.round((u-x)/sx)),nz=Math.max(1,Math.round((v-z)/sz));
 for(let a=0;a<nx;a++)for(let b=0;b<nz;b++)
 strip(J,x+(a+.5)*(u-x)/nx,y,z+(b+.5)*(v-z)/nz,len,depth)
}
export function vents(J,f,x,y,d=0,w=1.5,h=.188){
 f.box('inside',x,y,d,w+.046,h+.038,.052,0x879093);
 f.side('inside',x-w/2,x+w/2,y-h/2,y+h/2,d+.027,0x253236);
 for(let i=1;i<h/.042;i++)f.box('trim',x,y-h*.5+i*.042,d+.037,w,.012,.019,0x848886);
 for(let i=1;i<w/.282;i++)f.box('trim',x-w*.5+i*.282,y,d+.047,.019,h,.019,0x454c4e)
}
export function core(J){
 const {t}=J,[x,z,u,v]=t.stairs,[lx,lz,yaw]=t.lift,levels=t.levels.slice(0,-1);
 for(let [i,offset] of (t.bank||[0]).entries()){
   let [dx,dz]=t.p(lx,lz+offset);
   J.out.lifts.push({x:dx,z:dz,yaw:t.a+yaw,width:2.631,depth:2.631,label:t.label+'客梯'+(t.bank?' '+(i+1):''),interior:0xb4865d,
    levels:levels.map(y=>y+J.elevation)})
 }
 let w=(u-x)*.5-.128,r=1.64,t0=z+r,c=mid(x,u);
 den(J,t.label+'楼梯间',[x,z,u,v],-2,t.levels.at(-1),12,()=>{
  for(let j=0;j<levels.length;j++){
   let y=levels[j],h=t.levels[j+1]-y,b=y+h*.5;
   for(let p of [x-.036,u+.036])J.box('plaster',p,b,mid(z,v),.138,h,v-z+.15,cream,0,true);
   J.box('plaster',c,b,z-.042,u-x,h,.119,white,0,true);
   let s=J.axis(x,v,u,v);
   label(J,s,(u-x)/2,y+2.824,.012,1.53,.424,'楼梯   '+(j+1)+'F','STAIRS');
   pad(J,s,0,s.L,y+2.6,h-2.6,0,white,'plaster',.15,false);
   pad(J,s,0,s.L,y+2.58,.09,0,steel,'trim',.192,false);
   strip(J,c,y+h-.366,v+.134,1.12,.11);
   if(j===levels.length-1){terrace(J,J.axis(x,v,u===x?x:c,v),y);continue}
   let ox=.5*w+.047,n=Math.round(h/.314);
   plane(J,x,z,u,t0,b-.178,b,0xd0cec3);
   label(J,J.axis(x,z,u,z),s.L*.5,b+1.65,.056,.911,.443,'↑  '+(j+2)+'F');
   stoneStairs(J,[c-ox,v],[c-ox,t0],w,y,b,n,{rail:[w*.456],trim:steel,side:white});
   stoneStairs(J,[c+ox,t0],[c+ox,v],w,b,y+h,n,{rail:[w*.456],trim:steel,side:white});
   strip(J,c,b+2.59,z+.192,1.13,.098);
  }
 })
}
export function skylight(J,x,z,u,v,y,rise=1.66,bay=2.23){
 const panes=[];
 let c=mid(z,v),nx=Math.ceil((u-x)/bay),nz=Math.ceil((v-z)/2.43);
 for(let s of [-1,1]){
   let side=s>0?v:z;
   const V=(a,b)=>[a,y+rise*(1-b),c+(side-c)*b];
   let p=V(x,0),q=V(u,0),r=V(u,1),t=V(x,1);
   J.face(J.t===A?'diffuser':'screen',p,q,r,t,0xadc7cb);
   for(const pt of [p,q,r,t])panes.push(...J.world(...pt));
   if(J.t===A){
     for(let i=0;i<nx;i++)for(let t of [1/3,2/3]){
       let X=x+(u-x)*(i+t)/nx;
       J.beam('steel',V(X,0),V(X,1),.027,0x7e898c,1,6)
     }
     for(let i=0;i<nz;i++){
       let [X,Y,Z]=V(x,(i+.5)/nz);
       J.box('trim',mid(x,u),Y,Z,u-x,.046,.035,0x939fa0)
     }
   }
   for(let a=0;a<=nx;a++){
     let X=x+(u-x)*a/nx;
     J.beam('steel',V(X,0),V(X,1),.068,0xd2d9d9,1,6);
     J.box('blade',X,y-.15,mid(side,c),.071,.264,Math.abs(c-side),0xb7c3c4);
     for(let h of [y-.029,y-.265])J.box('steel',X,h,mid(side,c),.249,.035,Math.abs(c-side),0x9faeb3);
     if((a%2)===0){
        const ro=mid(side,c);
        J.box('steel',X,y-.039,ro,.07,.492,.169,0x9facb2);
        J.box('blade',X,y-.291,ro,.291,.066,.444,0x9facb2);
        J.box('steel',X,y+rise*.51-.067,ro,.109,rise*.987+.099,.125,0xbcc5c8);
        J.box('steel',X,y-.217,side,.395,.428,.407,0xa6acb0)
     }
     if(a%2===0)for(let b of [.17,.43,.76])J.beam('steel',V(X,b),[X,y-.119,c+(side-c)*Math.min(1,b+.235)],.052,0xb5bdbd)
   }
   for(let b=0;b<=nz;b++){
     const [X,Y,Z]=V(x,b/nz);J.box('trim',mid(x,u),Y,Z,u-x,.088,.066,0x9da8aa);
   }
   J.box('pier',mid(x,u),y-.252,side,u-x,.541,.345,cream);
 }
 for(let a of [x,u]){
   J.face('screen',[a,y,z],[a,y+rise,c],[a,y,v],[a,y,v],0xc4d4d4);
   J.box('pier',a,y-.254,c,.388,.521,v-z,white)
 }
 // Both sloped skylight panes keep the atrium dry. Ribbing and vertical
 // end caps share other batches, so only register the two actual faces.
 const roof=new J.T.BufferGeometry();
 roof.setAttribute('position',new J.T.Float32BufferAttribute(panes,3));
 roof.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]);
 (campus.rainCovers??=[]).push({mesh:new J.T.Mesh(roof,J.mat.screen)});
 J.dynamic.push(roof);
 J.box('steel',mid(x,u),y+rise,c,u-x+.36,.182,.37,0xb0b8b9)
}
