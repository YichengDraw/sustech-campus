import {PI,TAU,rand} from '../../science/kit.js';
import {table,Y,colors as c} from './room.js';

function slab(k){
 const {x,w,z,end,y}=table;
 const r=.087,l=x-w/2,h=x+w/2,edge=y-.043;
 const centers=[[l+r,z+r,PI],[h-r,z+r,1.5*PI],[h-r,end-r,0],[l+r,end-r,.5*PI]];
 // The light transverse end leaves and central wire trough have independent grain axes.
 k.box('inside',x,y-.025,(z+end)*.5,w-.2,.026,end-z-.124,c.tan);
 k.collision(x,y-.023,(z+end)*.5,w-.005,.046,end-z);
 for(let i=0;i<4;i++){
    const [u,v,a]=centers[i],[U,V]=centers[(i+1)%4];
    const dir=Math.cos(a),dz=Math.sin(a);
    const point=(b,d,t)=>[u+d*Math.cos(b),y-t,v+d*Math.sin(b)];
    const cap=i!==1&&i!==3;
    for(let j=0;j<8;j++){
       const p=a+j*PI/16,q=p+PI/16;
       k.face('cseOak',[u,y,v],point(q,r-.003,0),point(p,r-.003,0),point(p,r-.003,0),c.maple,[.4,.5,.5,.6,.5,.4,.4,.5]);
       k.face('cseOak',point(q,r,.043),point(p,r,.043),point(p,r,.003),point(q,r,.003),c.oak);
       k.face('cseOak',point(q,r,.003),point(p,r,.003),point(p,r-.003,0),point(q,r-.003,0),c.maple)
    }
    const tx=u-dz*r,tz=v+dir*r;
    const f=k.axis(U-dz*r,V+dir*r,tx,tz);
    f.side('cseOak',0,f.L,edge,y-.003,0,c.oak,k.uv(f.L/.635,.041,.012,.314));
    f.box('cseOak',f.L*.5,y-.0021,-.003,f.L,.004,.007,c.maple)
 }
 // The tenons at the two ends read as one broad strip across the table.
 const face=(a,b,u,v,col,tx=false,offset=0)=>{
    const uv=tx?[offset,0,offset,(u-a)/.761,offset+(v-b)/1.317,(u-a)/.761,offset+(v-b)/1.317,0]:
       k.uv((u-a)/.761,(v-b)/1.317,offset,0);
    k.face('cseOak',[a,y,v],[u,y,v],[u,y,b],[a,y,b],col,uv)
 };
 const t=.758;
 for(const [a,b]of [[z,z+t],[end-t,end]]){
    face(l+r,a+.003,h-r,b-.003,0xe8bd86,true,(a-z)*.007);
    const j=a===z?a+r:a+.003,m=a===z?b-.003:b-r;
    for(const [u,v] of [[l+.003,l+r],[h-r,h-.003,h]])face(u,j,v,m,0xe8bd86,true,.26)
 }
 const a=z+t,b=end-t;
 for(const [u,v,tone,ox]of [[l+.003,x-.258,0xe6b783,.43],[x-.256,x+.256,0xf9e6bf,.91],[x+.258,h-.003,0xe6b987,.73]])face(u,a,v,b,tone,false,ox);
 for(const u of [x-.257,x+.257])k.box('trim',u,y-.003,(a+b)/2,.002,.0057,b-a,0xbda57f);
 for(const v of [a,b])k.box('trim',x,y-.003,v,w-.004,.0059,.006,0xbda57f);
 k.box('inside',x,edge-.062,(z+end)/2,.491,.134,end-z-.568,0xb49671);
 for(const v of [z+.182,(z+end)/2,end-.182]){
    for(const u of [x-.604,x+.604])k.box('trim',u,Y+.362,v,.039,.714,.049,0xd6d5c9);
    k.box('trim',x,Y+.019,v,1.242,.038,.048,0xd0d1cc);
    k.box('trim',x,edge-.021,v,1.242,.041,.054,0xd7d8d5);
    for(const u of [x-.225,x+.225])k.box('trim',u,Y+.364,v,.026,.679,.036,0xccccbf);
    k.box('cseOak',x,Y+.553,v,.469,.253,.046,0xc4a783);
    k.collision(x,Y+.343,v,.489,.686,.052)
 }
 for(const v of [4.166,5.664,7.161]){
    k.box('trim',x,y+.002,v,.19,.004,1.044,0xc6c2b9);
    k.box('inside',x,y+.0047,v,.168,.002,1.016,0x3c3938);
    for(const sign of [-1,1]){
       k.box('trim',x+.051*sign,y+.006,v,.066,.003,1.004,0x9d9b91);
       k.box('cseMetal',x+.085*sign,y+.007,v,.004,.003,1.034,0xd3d2cf)
    }
 }
}
function water(k,x,y,z,atlas){
 k.beam('inside',[x,y,z],[x,y+.012,z],.028,0xb3c3cc,1.172,16);
 k.beam('window',[x,y+.012,z],[x,y+.13,z],.033,0xc8e6ff,1,16);
 k.beam('trim',[x,y+.012,z],[x,y+.124,z],.026,0xc3d3df,1.041,16);
 k.beam('window',[x,y+.13,z],[x,y+.161,z],.033,0xe1e3eb,.483,16);
 k.beam('trim',[x,y+.151,z],[x,y+.179,z],.0147,0xbfcdd2,1,16);
 k.beam('inside',[x,y+.164,z],[x,y+.179,z],.017,0xf8f8f8,1,16);
 for(const h of [.019,.028,.037,.121,.128,.138])k.beam('window',[x,y+h,z],[x,y+h+.003,z],h>.132?.029:.034,0xf6f7f9,1,16);
 const uv=atlas.water;
 for(let j=0;j<18;j++){
    const p=(i,h)=>[x+.0337*Math.sin(i*TAU/18),y+h,z+.0337*Math.cos(i*TAU/18)];
    const u=i=>uv[0]+(uv[2]-uv[0])*i/18,lo=uv[1],up=uv[5];
    k.face('csePrint',p(j,.053),p(j+1,.053),p(j+1,.106),p(j,.106),0xffffff,[u(j),lo,u(j+1),lo,u(j+1),up,u(j),up])
 }
}
function cup(k,x,y,z){
 const blue=0x243f71;
 k.beam('inside',[x,y,z],[x,y+.111,z],.029,blue,1.29,18);
 k.beam('inside',[x,y+.09,z],[x,y+.114,z],.037,0xf0ecdb,1.038,18);
 k.beam('trim',[x,y+.111,z],[x,y+.115,z],.04,0xfdf9ed,1,18);
 k.beam('inside',[x,y+.115,z],[x,y+.123,z],.037,0xf1ebe0,.954,18);
 k.beam('inside',[x,y+.122,z],[x,y+.124,z],.032,0xdbcdb5,1,18);
 k.beam('inside',[x-.029,y+.123,z],[x-.029,y+.126,z],.004,0x554738,1,12)
}
function loose(k,atlas,x,z,a,book){
 const K=k.root,T=k.T,h=book?.021:.179,l=book?.144:.034;
 const pos=k.world(x,table.y+h*.5+.004,z),yaw=k.worldYaw(a),mesh=new T.Group();
 mesh.position.fromArray(pos);mesh.rotation.y=yaw;mesh.name=book?'三座桥 · 最短路径讲义':'会议室饮用水';K.out.loose.add(mesh);
 const o={mesh,pos,yaw,name:mesh.name,label:'拿起'+mesh.name,friction:.541,bounce:.052,drag:.191};
 if(book){
    Object.assign(o,{size:[.194,h,.27],mass:.319,radius:l});
    K.under(mesh,()=>{
       K.box('inside',0,0,0,.19,h-.004,.268,0xf9f6ee);
       for(const d of [-1,1])K.box('inside',0,d*(h*.5-.001),0,.194,.002,.27,0x164656);
       K.box('inside',-.096,0,0,.004,h,.27,0x1d4658);
       const y=h*.5+.00076;K.face('csePrint',[-.096,y,.134],[.096,y,.134],[.096,y,-.134],[-.096,y,-.134],0xffffff,atlas.cover)
    })
 }else{
    const hull=[];
    for(const [y,r] of [[0,.029],[.016,.033],[.129,.033],[h,.016]])for(let j=0;j<14;j++)hull.push(r*Math.sin(TAU*j/14),y-h/2,r*Math.cos(TAU*j/14));
    Object.assign(o,{cylinder:[h,.033],mass:.364,radius:l,hull:new Float32Array(hull)});
    K.under(mesh,()=>water(K,0,-h*.5,0,atlas))
 }
 K.out.toys.push(o)
}
function cluster(k,atlas,x,z,a,i,side,control){
 const T=table.y,cs=Math.cos(a),sn=Math.sin(a);
 const p=(u,h,v)=>[x+cs*u+sn*v,T+h,z-sn*u+cs*v];
 const flat=(u,h,v,w,d,t,uv)=>k.face('csePrint',p(u-w*.5,h,v+d*.5),p(u+w*.5,h,v+d*.5),p(u+w*.5,h,v-d*.5),p(u-w*.5,h,v-d*.5),t,uv);
 const block=(id,u,h,v,w,d,c)=>k.box(id,...p(u,h,v),w,.009,d,c,a);
 const laptop=(side<0&&i===1)||(side>0&&i===5)||(side<0&&i===6);
 if(!laptop){
    const u=.002,v=.012;
    block('inside',u-.004,.005,v+.002,.203,.291,0xfff6e9);
    flat(u,.0107,v,.201,.284,0xffffff,atlas.note);
    k.beam('inside',p(u+.136,.006,v+.065),p(u+.119,.006,v-.073),.0054,0x112532);
    k.beam('cseMetal',p(u+.138,.006,v+.081),p(u+.136,.006,v+.065),.0052,c.silver);
    k.beam('inside',p(u+.115,.011,v-.066),p(u+.121,.011,v-.017),.0019,c.silver)
 }else{
    block('trim',0,.006,.006,.312,.214,0x888a91);
    flat(0,.011,-.021,.298,.136,0xffffff,atlas.keys);
    block('trim',0,.007,.077,.107,.052,0x757a82);
    const edge=(d,h,v=0)=>p(d,h,-.094-.239*h+v);
    k.shape('trim','box',p(0,.117,-.127),[.312,.201,.007],0x5b5d67,a,.233);
    k.face('csePrint',edge(-.151,.022,.002),edge(.151,.022,.002),edge(.151,.208,.002),edge(-.151,.208,.002),0xffffff,atlas.laptop);
    const wire=[[-.146,.014,-.061],[-.197,.037,-.074],[-.201,.004,-.104],[-.178,.005,-.258],[-.058,.004,-.319],[-.062,.014,-.494]];
    for(let j=1;j<wire.length;j++)k.beam('inside',p(...wire[j-1]),p(...wire[j]),.003,c.ink);
    k.interact(p(.001,.043,-.012),'投影翻页',control.next,1.64)
 }
 
 const bottle=p(-.193,.001,-.212);
 water(k,...bottle,atlas);
 if(i%3===1)cup(k,...p(.201,.001,-.153));
 const pos=(u,h,v)=>p(u,h,v-.314);
 if(i%2===(side>0?0:1)){
    for(let d of [-1,1])k.face('csePrint',pos(-d*.116,.003,d*.034),pos(d*.116,.003,d*.034),pos(d*.116,.07,0),pos(-d*.116,.07,0),0xffffff,atlas.name(i))
 }
}
export function conference(k,atlas,ctrl){
 slab(k);
 const rng=rand(443919);
 const {x,z,w,y,end}=table;
 for(let s of [-1,1])for(let j=0;j<8;j++){
    const ax=x+s*(w/2-.237);
    const az=z+(j+.5)*(end-z)/8;
    cluster(k,atlas,ax,az,s*PI/2+.086*(rng()-.5),j,s,ctrl)
 }
 loose(k,atlas,x-.264,z+.143,PI-.031,true);
 loose(k,atlas,x+.295,z+.164,-.431,false);
 water(k,x-.303,y+.002,end-.214,atlas);
 // Low-profile power strip and coiled cable pair on the middle raceway.
 k.box('inside',x,y+.024,4.581,.147,.038,.341,0x30343a);
 for(let j=0;j<3;j++){
    const v=4.528+j*.086;
    k.box('trim',x,y+.046,v,.063,.009,.072,0x171a1f);
    for(let s of [-1,1])k.shape('inside','box',[x+s*.014,y+.051,v],[.005,.004,.015],0x0b1013,-s*.491);
    k.box('inside',x,y+.051,v-.012,.006,.004,.012,0x0b1013)
 }
 const p=(i,r)=>[x-.121+r*Math.cos(i*TAU/20),y+.022+i*.00036,4.857+r*Math.sin(i*TAU/20)];
 for(let j=0;j<42;j++)k.beam('inside',p(j,.093),p(j+1,.093),.0034,c.ink);
 k.beam('inside',p(0,.093),[x,y+.038,4.738],.0039,c.ink)
}

