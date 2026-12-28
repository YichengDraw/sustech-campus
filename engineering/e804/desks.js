import {Y,W,rowZ,deskY} from './space.js';
import {PI,TAU,rand} from '../../science/kit.js';
import {CN} from '../../science/materials.js';
import {laptop} from './computer.js';

const steel=0xa8aaaf,ink=0x202325,trim=0x171a1d,white=0xe6e4de;
const light=0xd9d7cf;
function paper(k){
 const {T}=k,c=document.createElement('canvas');c.width=512;c.height=512;
 const p=c.getContext('2d'),textures=[];
 const material=(key,src,base,title)=>{
    const t=new T.CanvasTexture(src);t.anisotropy=8;t.colorSpace=T.SRGBColorSpace;
    const m=k.mat[key]=k.mat[base].clone();m.name=title;
    m.customProgramCacheKey=()=>key;
    m.map=t;m.onBeforeCompile=k.mat[base].onBeforeCompile;textures.push(t);
    return m
 };
 // The folding desks have a white sheet-metal panel with rows of punched holes.
 const a=document.createElement('canvas');a.width=1024;a.height=256;const g=a.getContext('2d');
 g.fillStyle='#faf9f4';g.fillRect(0,0,1024,256);
 for(let i=0;i<35;i++)for(let j=0;j<8;j++){
    let x=34+28*i,y=31+j*27.1;
    g.beginPath();g.arc(x,y,4.7,0,TAU);g.fillStyle='#989698';g.fill();
    g.globalCompositeOperation='destination-out';g.beginPath();g.arc(x,y,4.16,0,TAU);g.fill();
    g.globalCompositeOperation='source-over'
 }
 const board=material('boardGrid',a,'inside','804 · 白色冲孔板');
 board.side=T.DoubleSide;board.alphaTest=.391;
 p.fillStyle='#fffdf8';p.fillRect(0,0,512,512);
 p.fillStyle='#223834';p.font='600 21px '+CN;p.fillText('环境科学与工程学院',25,41);
 p.fillStyle='#4d817a';p.fillRect(25,52,222,2);
 p.font='600 15px '+CN;p.fillStyle='#324943';p.fillText('校园降雨观察记录',25,84);
 p.font='400 11px '+CN;p.fillText('记录日期                    天气',25,119);
 p.fillText('场地类型                    雨量',25,146);
 p.fillText('比较不同地面上的积水变化',25,226);
 p.strokeStyle='#9fa8a3';p.lineWidth=.77;
 for(let i of [126,154,245,266,287,308,328]){
    p.beginPath();p.moveTo(25,i);p.lineTo(231,i);p.stroke()
 }
 p.fillStyle='#718eab';for(let i=0;i<16;i++)p.fillRect(25+i*13,199,10,-9-29*Math.sin(i*.192)**2);
 p.fillStyle='#467369';p.fillRect(258,0,254,350);
 p.fillStyle='#d9b375';p.fillRect(276,25,48,4);
 p.fillStyle='#f2f3e9';p.font='600 21px '+CN;p.fillText('雨水与校园',276,78);
 p.font='500 13px '+CN;p.fillText('观察笔记',276,111);
 p.strokeStyle='#9bb8a5';
 for(let j=0;j<17;j++){
    p.beginPath();p.moveTo(255,243+4*j);p.bezierCurveTo(337,147+4*j,455,292+4*j,513,174+4*j);p.stroke()
 }
 p.fillStyle='#d6d194';p.fillRect(276,319,211,2);
 p.fillStyle='#4e73ad';p.fillRect(0,352,512,157);
 p.fillStyle='#dcecf4';p.font='600 43px '+CN;
 for(let x of [42,285])p.fillText('饮用水',x,439);
 p.font='400 16px '+CN;for(let x of [54,295])p.fillText('净含量   350 mL',x,472);
 material('esePrint',c,'inside','804 · 课业用纸与水瓶标签');
 const free=k.materials.dispose;
 k.materials.dispose=()=>{textures.forEach(t=>t.dispose());free()};
 return {paper:[.012,.327,.49,.327,.49,.994,.012,.994],cover:[.506,.327,.994,.327,.994,.994,.506,.994]}
}
function chair(k,x,z,yaw){
 const c=Math.cos(yaw),s=Math.sin(yaw);
 const p=(u,y,v)=>[x+c*u-s*v,Y+y,z+s*u+c*v];
 const rod=(a,b,r,col,id='seatBase')=>k.beam(id,p(...a),p(...b),r,col);
 const box=(u,y,z,w,h,d,c,id='seatBase')=>k.shape(id,'box',p(u,y,z),[w,h,d],c,-yaw);
 k.shape('fabric','cushion',p(0,.418,0),[.497,.116,.455],0x28282a,-yaw);
 box(0,.36,.047,.453,.029,.289,ink);
 for(const i of [-1,1]){
   // A curved spring steel cantilever follows the profile visible in the side view.
   const points=[[i*.246,.377,.132],[i*.246,.369,-.185],[i*.247,.357,-.218],
       [i*.248,.323,-.236],[i*.248,.088,-.179],[i*.248,.038,-.159],[i*.248,.021,-.126],
       [i*.248,.021,.244],[i*.218,.021,.289]];
   points.slice(1).forEach((q,j)=>rod(points[j],q,.017,steel,'trim'));
   for(let a of [-.116,.223])box(i*.248,.012,a,.041,.022,.059,0x393533);
   rod([i*.224,.382,.149],[i*.256,.637,.116],.018,ink);
   rod([i*.233,.392,-.109],[i*.251,.633,-.155],.017,ink);
   box(i*.252,.649,-.029,.051,.031,.317,trim);
   rod([i*.232,.393,.161],[i*.221,.509,.209],.022,trim);
   rod([i*.222,.506,.209],[i*.201,.851,.258],.017,trim)
 }
 rod([-.218,.021,.289],[.218,.021,.289],.017,steel,'trim');
 const net=(u,t)=>p(u*(.221+.012*t),.482+.452*t,.176+.096*t+.046*(1-u*u)-.023*Math.sin(Math.PI*t));
 for(let j=0;j<3;j++)for(let i=0;i<5;i++){
    const l=(i-2.5)*.4,r=l+.4,b=j/3,h=b+1/3;
    const A=net(l,b),B=net(r,b),C=net(r,h),E=net(l,h);
    k.face('forumNet',A,B,C,E,0xb6b7c0,[i,j*1.34,i+1,j*1.34,i+1,(j+1)*1.34,i,(j+1)*1.34]);
    if(!i)k.beam('seatBase',A,E,.016,ink);
    if(i===4)k.beam('seatBase',B,C,.016,ink);
    if(!j)k.beam('seatBase',A,B,.018,ink);
    if(j===2)k.beam('seatBase',E,C,.02,ink)
 }
 rod([-.115,.432,.251],[-.12,.628,.265],.011,trim);
 rod([.115,.432,.251],[.12,.628,.265],.011,trim);
 box(0,.626,.258,.249,.076,.036,ink);
 k.collision(x,Y+.225,z,.482,.462,.452,-yaw);
 k.collision(...p(0,.682,.228),.454,.476,.069,-yaw);
 k.floor('shadow',x-.459,z-.419,x+.459,z+.464,Y+.003,0x25231f,.918,.883,0,0);
 k.seat(x,Y+.476,z,yaw,'804 会议室座位');
 return k.out.seating.at(-1)
}
function desk(k,x,z,col){
 const width=1.572,r=width/2;
 k.box('auburn',x,deskY-.019,z,width,.038,.525,col);
 k.box('panel',x,deskY-.036,z,width-.005,.007,.526,0x482619);
 k.collision(x,deskY-.021,z,width,.042,.525);
 k.box('trim',x,deskY-.085,z-.143,width-.125,.039,.063,white);
 k.box('trim',x,Y+.494,z-.196,width-.25,.018,.017,white);
 for(const sign of [-1,1]){
    const dx=sign*(r-.072);
    k.beam('inside',[x+dx,Y+.064,z-.031],[x+dx,Y+.699,z-.002],.027,white,1,10);
    k.beam('inside',[x+dx,Y+.555,z-.011],[x+dx*.844,Y+.663,z-.041],.016,white);
    k.box('trim',x+dx,Y+.672,z-.014,.057,.061,.434,0xd9d9d5);
    k.box('trim',x+dx,Y+.056,z-.013,.052,.045,.432,white);
    for(let j of [-1,1])k.beam('seatBase',[x+dx-.023,Y+.025,z+j*.174],[x+dx+.023,Y+.025,z+j*.174],.025,ink);
    k.collision(x+dx,Y+.336,z-.056,.055,.671,.253);
 }
 const u=r-.141;
 k.face('boardGrid',[x+u,Y+.251,z-.203],[x-u,Y+.251,z-.203],[x-u,Y+.616,z-.203],[x+u,Y+.616,z-.203],light);
 for(let y of [.251,.616])k.box('inside',x,Y+y,z-.202,u*2,.012,.016,white);
 k.collision(x,Y+.434,z-.203,u*2,.365,.017);
 k.floor('shadow',x-.885,z-.464,x+.885,z+.444,Y+.002,0x514433,1.77,.908,0,0)
}
export function printPad(k,x,y,z,uv,a=0){
 const c=Math.cos(a),s=Math.sin(a);
 const p=(u,v,h)=>[x+c*u+s*v,y+h,z-s*u+c*v];
 k.shape('inside','box',p(0,0,.004),[.218,.009,.293],0x465247,a);
 k.shape('inside','box',p(.002,0,.012),[.211,.007,.29],0xf4eee0,a);
 k.face('esePrint',p(-.106,.145,.016),p(.106,.145,.016),p(.106,-.145,.016),p(-.106,-.145,.016),0xffffff,uv);
 k.beam('inside',p(-.087,.057,.022),p(.045,.087,.022),.005,0x343943);
 k.beam('trim',p(-.101,.053,.022),p(-.087,.057,.022),.001,steel,5);
 k.beam('trim',p(.024,.08,.022),p(.04,.084,.022),.0054,0xb5b6bc)
}
function bottle(k,x,y,z){
 const heights=[0,.011,.024,.042,.094,.109,.122,.135,.149,.161,.17,.181,.19],radius=[.028,.031,.03,.031,.031,.0315,.03,.031,.028,.022,.0135,.014,.015];
 for(let i=1;i<heights.length;i++){
    const y1=y+heights[i-1],y2=y+heights[i],r=radius[i-1],R=radius[i];
    if(i===4){
       const p=(a,b,c)=>[x+b*Math.sin(a),c,z+b*Math.cos(a)];
       for(let j=0;j<14;j++){
          const a=TAU*j/14,b=TAU*(j+1)/14;
          k.face('esePrint',p(a,r,y1),p(b,r,y1),p(b,R,y2),p(a,R,y2),0xffffff,[j/14,.01,(j+1)/14,.01,(j+1)/14,.303,j/14,.303])
       }
    }else k.beam('window',[x,y1,z],[x,y2,z],r,0xcae3f5,R/r,12)
 }
 for(const h of [.015,.028,.102,.123,.143])k.beam('window',[x,y+h,z],[x,y+h+.003,z],h>.138?.03:.032,0xd4e2f6,1,12);
 k.beam('inside',[x,y+.174,z],[x,y+.194,z],.017,0x827fc5,1,16);
 k.beam('inside',[x,y+.17,z],[x,y+.173,z],.016,0x999bdb,1,16);
}
function loose(k,x,y,z,book,uv){
 const K=k.root,{T}=K;
 const mesh=new T.Group(),a=book?.176:-.122,h=book?.025:.194;
 const pos=k.world(x,y+h*.5+.003,z),yaw=k.worldYaw(a);
 mesh.name=book?'雨水与校园 · 观察笔记':'瓶装水';
 mesh.position.fromArray(pos);mesh.rotation.y=yaw;
 K.out.loose.add(mesh);
 const toy={mesh,pos,yaw,name:mesh.name,label:'拿起'+mesh.name,friction:.618,bounce:.064,drag:.21};
 if(book){
   const w=.211,d=.284;
   Object.assign(toy,{size:[w,h,d],mass:.377,radius:.128});
   K.under(mesh,()=>{
      K.box('inside',0,.001,0,w-.002,h-.005,d-.001,0xf1ede3);
      for(const sign of [-1,1])K.box('inside',0,sign*(h*.5-.0015),0,w,.003,d,0x38604e);
      K.box('inside',-.104,0,0,.006,h,d,0x365b49);
      K.face('esePrint',[-w/2,h*.5+.0007,d/2],[w/2,h*.5+.0007,d/2],[w/2,h*.5+.0007,-d/2],[-w/2,h*.5+.0007,-d/2],0xffffff,uv)
   })
 }else{
   const hull=[];
   for(const [height,r] of [[0,.028],[.011,.031],[.126,.0315],[.149,.028],[.194,.017]])
    for(let i=0;i<12;i++)hull.push(r*Math.cos(TAU*i/12),height-h*.5,r*Math.sin(TAU*i/12));
   Object.assign(toy,{size:[.064,h,.064],hull:new Float32Array(hull),cylinder:[h,.032],radius:.032,mass:.371});
   K.under(mesh,()=>bottle(K,0,-h*.5,0))
 }
 K.out.toys.push(toy)
}
export function seating(k){
 const uv=paper(k),rng=rand(8046331);
 for(let j=0;j<5;j++)for(let side of [-1,1]){
    const bank={depth:.53},z=rowZ(j)+(side===1?.017:-.027);
    const x0=side===1?5.878:1.439;
    for(let i=0;i<2;i++)desk(k,x0+.79+1.58*i,z,k.tint(0x563a2f,.953+.087*rng()));
    for(let i=0;i<4;i++){
       const x=x0+.395+.79*i;
       const yaw=(.5-rng())*.128-.019*side,delta=.59+(rng()-.5)*.068;
       const s=chair(k,x,z+delta,yaw);
       Object.assign(s,{rowIndex:i,rowBank:bank,survey804:[j,side,i],deskDist:delta});
       if(j===0&&side===-1&&i===3)loose(k,x+.167,deskY,z-.013,true,uv.cover);
       else if(j===1&&side===1&&i===0)loose(k,x-.189,deskY,z+.021,false);
       else{
          if((j*4+i+side)%6===0)laptop(k,x,deskY,z+.012,.036*rng(),j%2!==0);
          else if((j+i*3+side)%5===2)printPad(k,x-.032,deskY+.003,z+.063,uv.paper,.174*(rng()-.5));
          if(rng()>.45)bottle(k,x+.273,deskY+.001,z-.122)
       }
    }
 }
 return uv
}
