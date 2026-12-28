import {PI,TAU,rand} from '../../science/kit.js';
import {Y,H,U,L,R,D,W,ext,room,doors,palette as c} from './room.js';
const panel=0xbeb8b3,pale=0xf4f3f0,edge=0x9b958d;

function finish(f,a,b,side=0,depth=.003){
 const count=Math.max(1,Math.round((b-a)/1.109));
 const dy=Y+2.818,step=(b-a)/count;
 for(let j=0;j<count;j++){
   const u=a+(j+.5)*step,col=[0xe7e4df,0xe7e6e2,0xe7e4e1,0xe8e4e0][(j+side)%4];
   for(const [low,high]of [[Y+.105,dy],[dy,H+.014]])
      f.box('meeCloth',u,(low+high)*.5,depth,step-.0034,high-low-.0036,.009,col);
   if(j)f.box('inside',u-step*.5,(Y+H)*.5,depth+.0036,.0034,H-Y,.003,edge)
 }
 f.box('inside',(a+b)*.5,dy,depth+.0036,b-a,.0031,.003,edge);
 f.box('trim',(a+b)*.5,Y+.053,depth+.011,b-a,.105,.016,c.warm)
}
function walls(k){
 // One-metre polished terrazzo modules. The existing structure carries
 // the level below. Only the 14 mm finish layer changes the walking height.
 k.floor('maeStone',-L-.1,-.01,ext+.009,D,Y,0xeae8e3,1.115,1.115,.083,.277);
 k.collision((-L+ext)*.5,Y-.011,D*.5,L+ext,.022,D);
 k.block('plaster',-L-.174,-.149,ext,0,Y,U,edge,true);
 k.block('plaster',-L-.174,D,ext,D+.147,Y,U,edge,true);
 const front=k.axis(-L,0,R,0),back=k.axis(R,D,-L,D);
 finish(front,0,L-2.539);finish(front,L+2.539,W,2);finish(back,0,W,3);
 // A fluted panel runs behind the 4.33 m display, including the toe panel.
 k.box('inside',0,Y+1.68,.021,5.078,3.361,.043,0x887d70);
 for(let i=-85;i<=85;i++){
   let x=i*.0297;
   if(Math.abs(x)>2.17){
     k.box('meeCloth',x,Y+1.733,.05,.0264,3.257,.018,i%3?0xeee7dc:0xf1eae0)
   }else{
     k.box('meeCloth',x,Y+.491,.05,.0264,.79,.018,i%5?0xeee7dc:0xede7df);
     k.box('meeCloth',x,H-.02,.05,.0264,.042,.018,0xccbca7)
   }
 }
 for(const y of [.711,2.811])for(let i of [-1,1]){
    const w=y>1?.371:2.543;
    k.box('inside',i*(2.539-w*.5),Y+y,.06,w,.003,.002,0x847466)
 }
 k.box('trim',0,Y+.055,.047,5.08,.11,.042,c.warm);
 const left=doors[0]+.923,right=doors[1]-.923;
 k.block('plaster',R,left,R+.15,right,Y,U,edge,true);
 finish(k.axis(R,right,R,left),0,right-left,1);
 for(let j=0;j<2;j++){
   const delta=doors[j],min=delta-.923,max=delta+.923;
   k.block('plaster',R,min,ext,max,Y+3.043,U,edge,true);
   k.box('meeCloth',R-.002,Y+3.211,delta,.014,.338,1.846,panel);
   k.box('inside',(R+ext)*.5,Y+3.039,delta,ext-R,.016,1.846,pale);
   for(const [low,high] of [[Math.max(0,min-.17),min],[max,Math.min(D,max+.17)]]){
      k.block('plaster',R,low,ext,high,Y,U,panel,true);
      k.box('trim',(R+ext)*.5,Y+.055,low===max?max-.007:min+.007,ext-R,.11,.014,c.warm)
   }
 }
}
function curtain(k){
 const rng=rand(52961);
 const n=65,step=(D-.06)/n;
 // Each fold has an upper seam and a weighted hem above the skirting.
 let last=null,shade;
 for(let j=0;j<=n*6;j++){
    if(!(j%6))shade=.904+rng()*.093;
    const r=TAU*j/6,v=.026+step*j/6;
    const edge=-L+.076*Math.cos(r);
    const profile=[[edge+.033,Y+.031,v],[edge+.019,Y+.123,v],[edge,Y+2.718,v],[edge-.002,Y+2.731,v],[edge-.012,H-.042,v]];
    if(last)for(let m=0;m<4;m++){
       const col=k.tint(m===2?0x627180:m===0?0x94a1ae:0x94a3b1,shade*(.846+.123*Math.cos(r-.391)));
       k.face('meeCloth',profile[m],last[m],last[m+1],profile[m+1],col,
          [j/6,0,(j-1)/6,0,(j-1)/6,3.3,j/6,3.3])
    }
    last=profile
 }
 k.box('trim',-L,H-.031,D/2,.237,.072,D,0x837e74);
 k.collision(-L-.062,Y+1.643,D/2,.284,3.302,D)
}
function spot(k,x,z,y,r=.071){
 k.beam('trim',[x,y+.007,z],[x,y-.012,z],r+.018,0xc7c5bc,1,16);
 k.beam('inside',[x,y-.012,z],[x,y-.018,z],r+.006,0xa4a39b,1,16);
 k.beam('glow',[x,y-.018,z],[x,y-.022,z],r,0xf6f9ff,1,16)
}
function register(k,x,z,y){
 k.box('inside',x,y-.011,z,.429,.022,.429,0x4d5358);
 for(let j=0;j<5;j++){
    const u=.213-j*.037;
    const h=y-.016+j*.0016;
    for(const s of [-1,1]){
       k.shape('trim','box',[x+s*u,h,z],[.022,.014,u*2],0xc5c8c6,0,0,-s*.556);
       k.shape('trim','box',[x,h,z+s*u],[u*2+.022,.014,.022],0xd8d6d2,0,s*.556)
    }
 }
 k.box('inside',x,y-.014,z,.093,.007,.094,0xe6e7e3)
}
function ceiling(k){
 const m=.635,x=-L+m,u=R-m,z=m,t=D-m;
 const w=u-x,d=t-z;
 k.box('hall',(R-L)*.5,U+.065,D/2,W,.13,D,pale);
 for(const [a,b,c,d]of [[-L+m*.5,D*.5,m,D],[R-m*.5,D*.5,m,D],[(x+u)*.5,m*.5,w,m],[(x+u)*.5,D-m*.5,w,m]])
    k.box('hall',a,H+.052,b,c,.104,d,pale);
 for(const X of [x,u]){
    k.box('inside',X,H+.029,D*.5,.026,.061,d,0xbeb59f);
    k.box('glow',X,H+.116,D*.5,.048,.107,d,0xfcf4d9);
    k.box('inside',X,H+.004,D*.5,.031,.011,d,c.ivory)
 }
 for(const Z of [z,t]){
    k.box('inside',(x+u)*.5,H+.031,Z,w,.059,.026,0xd2cfc4);
    k.box('glow',(x+u)*.5,H+.116,Z,w,.107,.048,0xfcf4d9)
 }
 for(let j=-1.5;j<2;j+=1)for(const v of [.298,D-.295])spot(k,j*1.937,v,H,.061);
 for(let j=0;j<7;j++){
    const v=1.156+j*1.869;
    for(const X of [-L+.268,R-.286])spot(k,X,v,H,.061)
 }
 for(let j=0;j<4;j++){
    const v=1.916+j*3.193;
    for(const X of [-2.993,2.91])spot(k,X,v,U,.065);
    for(const X of [-1.645,1.226])register(k,X,v+.153,U);
    const r=2.172;
    k.box('inside',r,U-.01,v,.205,.021,1.091,0x575961);
    for(let i=-3;i<=3;i++)k.box('trim',r+.028*i,U-.019,v,.012,.016,1.094,0xc9cac5);
    for(let q of [-.547,.547])k.box('trim',r,U-.019,v+q,.212,.016,.014,0xc9cac5);
    for(const q of [-1,0,1])k.box('hall',-.172+q*1.643,U-.004,v+.636,.24,.012,1.916,0xd6d5d1);
    k.beam('inside',[1.176,U+.012,v+1.191],[1.176,U-.037,v+1.191],.096,0xbcbfc0,1,14);
    k.beam('trim',[1.176,U-.037,v+1.191],[1.176,U-.048,v+1.191],.081,0xdbd9d5,1,14)
 }
}
function entrance(K,k,i,notice){
 const z=doors[i],side=k.axis(ext,z+1.33,ext,z-1.33);
 const name='529 会议室'+(i?'后门':'前门'),width=.777,offset=.783;
 for(const dir of [-1,1]){
    const pivot=new K.T.Group();
    pivot.position.fromArray(room.v(ext,Y+.01,z-dir*offset));
    pivot.rotation.y=side.a;pivot.name=name+(dir<0?'左扇':'右扇');
    K.group.add(pivot);
    const mid=-dir*width*.5,plate=-dir*(width-.096);
    K.under(pivot,()=>{
       K.box('panel',mid,1.205,0,width,2.409,.067,0x764a36);
       for(const s of [-1,1]){
          K.box('honey',mid,1.215,s*.034,width-.042,2.366,.008,0xa68060);
          K.box('inside',mid,1.445,s*.041,.187,1.274,.012,0x493830);
          K.box('window',mid,1.445,s*.049,.147,1.249,.009,0x6b797b);
          K.box('trim',plate,1.053,s*.045,.052,.214,.022,0x7d7670);
          K.beam('meeChrome',[plate,1.088,s*.047],[plate,1.088,s*.13],.017,0xb4b6b7,1,12);
          K.beam('meeChrome',[plate,1.088,s*.129],[plate+dir*.139,1.088,s*.129],.016,c.chrome,1,12)
       }
       K.box('trim',-dir*.267,2.341,-.073,.211,.074,.066,0x999a98);
       for(let h of [.147,1.194,2.232])K.beam('meeChrome',[-dir*.004,h,.043],[-dir*.004,h+.118,.043],.009,c.chrome)
    });
    K.out.doors.push({pivot,angle:dir*1.542,size:[width,2.411,.104],offset:[mid,1.205,0],label:name});
    side.box('honey',1.33+dir*.822,Y+1.221,0,.077,2.485,.228,0x956e51)
 }
 side.box('honey',1.33,Y+2.468,0,1.721,.087,.228,0x986c50);
 side.box('trim',1.33,Y+.008,0,1.646,.014,.209,0xa3a199);
 notice.place(side,1.33,Y+2.697,1.352,.267,'529  会议室','MECHANICAL AND ENERGY ENGINEERING',0);
 const lintel=k.axis(ext,z-1.034,ext,z+1.034);
 notice.place(lintel,1.034,Y+2.672,.467,.123,'安全出口','EXIT',4,.142)
}
export function envelope(K,k,n){
 walls(k);curtain(k);ceiling(k);
 for(let i=0;i<2;i++)entrance(K,k,i,n);
 const sign=K.axis(11.973,69.326,15.111,69.326);
 n.place(sign,1.569,Y+2.903,1.99,.307,'↑  529 会议室','MEETING ROOM     /     5F',0,.034);
 for(let q of [-1,1])sign.box('trim',1.569+q*.77,Y+3.383,0,.012,.687,.012,0xa1a3a4)
}
