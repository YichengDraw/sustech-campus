import {T,D,H,V,point,relative,PI,TAU,edges,inside,clamp,rng,col,addBox,configureTexture,standard,landmarkGroup,lightDot,spawn,signal as U} from './base.js';
import {Batch,Soup,paintTexture,sign,place} from './geom.js';
import {local,handrail,bench} from './streets.js';
import {unitMaterials} from './architecture.js';
import {islandPath} from './jiuhuaPath.js';

const shade=0x3a3836,cap=0xb8b5ab,frame=0x47413d,straw=[0x825132,0x633921,0x6b3d2b,0x854629,0x613a2a],pad=36.29;
function roughBrick(name,w,h,c,size){
 let r=rng(8347+size[1]*74),map=paintTexture(name,w,h,(g,w,h)=>{
   g.fillStyle='#343331';g.fillRect(0,0,w,h);
   let width=w/size[0],height=h/size[1],small=size[1]>8;
   for(let j=0;j<size[1];j++){
    let dw=j%2*.5;
    for(let i=-1;i<size[0];i++){
     let x=(i+dw)*width,z=j*height;
     let shade=(r()-.575)*45;
     let W=width-1.6,H=height-1.5;
     let u=shade+c;
     g.fillStyle='rgb('+[u+1.5,u,u-3.5].join(',')+')';g.fillRect(x+.8,z+.5,W,H);
     g.fillStyle='rgba(255,249,228,.155)';g.fillRect(x+.5,z+1.011,W,1.29);
     g.fillStyle='rgba(20,17,15,.255)';g.fillRect(x+.72,z+H-1.2,W,.58);
     for(let k=0;k<(small?43:244);k++){
      let x0=x+r()*W,z0=z+r()*H;
      let p=r()>.54?'255,239,217':'12,22,21';
      g.fillStyle='rgba('+p+','+(r()*.1)+')';g.fillRect(x0,z0,(.55+r()*r()*5.454),.45+r()*1.179)
     }
    }
   }
   let im=g.getImageData(0,0,w,h),d=im.data;
   for(let i=0;i<d.length;i+=4){
    let q=(r()-.5)*26;d[i]+=q;d[i+1]+=q;d[i+2]+=q
   }
   g.putImageData(im,0,0)
 });
 configureTexture(map);
 return standard(name,0xffffff,.84,.02,{map,bumpMap:map,bumpScale:.0034,vertexColors:true,side:T.DoubleSide})
}

function house(b,d,wall,roof,opaque,near,glass,rand){
 let r=d.rings[0],name=d.k.slice(-2),w=near,short=name==='33'||name==='34'||name==='35';
 let x0=Math.min(...r.map(p=>p[0])),x1=Math.max(...r.map(p=>p[0])),z0=Math.min(...r.map(p=>p[1])),z1=Math.max(...r.map(p=>p[1]));
 let cx=(x1+x0)*.5,cz=(z1+z0)*.5;
 const roofH=pad+7.392,topY=pad+6.985;
 roof.slab([r],roofH,0x68665f,1.92);
 // The two upper wings frame an open, three-metre-wide lightwell.
 let center=short?[x0+1.62,cz]:+name<33?[x1-2.44,cz]:[cx,z0+2.01];
 b.box('white',center[0],roofH+.213,center[1],1.95,.394,1.422,0,0xb8b6ad);
 b.box('tint',center[0],roofH+.425,center[1],1.798,.076,1.319,0,0x64655d);
 for(let j=-2;j<=2;j++)w.box('aluminium',center[0]+j*.329,roofH+.478,center[1],.046,.056,1.353,0,0xbbc1b8);
 for(let e of edges(r)){
   let {a,l:L,i}=e;
   const m=local(a,e.x,e.z,pad);
   const block=(b,mat,q,o,h,W,D,H,c,hit=false,cast=true)=>b.box(mat,...m(q,o,h),W,H,D,a,c,hit,cast);
   const box=(...args)=>block(b,...args),fine=(...args)=>block(w,...args);
   const face=(s,u0,u1,v,h0,h1,c,R=1.67)=>s.quad(m(u0,v,h0),m(u1,v,h0),m(u1,v,h1),m(u0,v,h1),c,(u1-u0)/R,(h1-h0)/R);
   // Ring order is clockwise from above. The positive local normal faces out.
   const north=Math.cos(a)<-.78,west=Math.sin(a)<-.78,east=Math.sin(a)>.78,south=Math.cos(a)>.78;
   const ivyWall=north&&!short||west&&short||east&&+name<33;
   const wing=short?east: +name<33?west:south,full=L>11.192;
   let half=L*.5,lo=-half,hi=half;
   addBox(...m(0,-.198,3.501),L+.069,7.119,.392,a);
   box('white',0,-.013,.197,L+.132,.273,.458,0xc0beb7);
   box('white',0,-.061,3.568,L+.381,.506,.219,0xb8b8b2);
   box('white',0,-.008,7.125,L+.449,.572,.433,cap);
   box('tint',0,-.186,7.422,L+.317,.329,.15,0xd8d8d5);
   box('white',0,.115,6.874,L+.402,.285,.073,0x524d42);
   w.contact(...m(0,.039,.018),L*1.273,3.16,a);
   if(ivyWall&&!wing||L<3.22){
    face(wall,lo,hi,.078,.327,6.943,0xd9d9d9,3.263);
    box('white',0,-.129,3.62,L,.366,6.575,shade,false,false);
    let slots=Math.max(1,Math.round(L/4.72));
    for(let j=0;j<slots;j++){
     let q=-half+(j+.61)*L/slots;
     for(let k=0;k<2;k++){
      box('tint',q,.096,1.993+k*3.287,.681,.072,1.732,0x86837d);
      box('smoked',q,.144,1.993+k*3.287,.543,.057,1.623,0xd9d6cf);
      fine('aluminium',q,.186,2.332+k*3.287,.573,.082,.044,0x777673)
     }
    }
    if(ivyWall&&full){
     let q=half*.133;
     let side=3.598;
     box('tint',q,.139,1.725,side,.152,2.95,0x313333);
     for(let k=0;k<9;k++){
      fine('white',q,.249,.581+k*.297,side,.164,.134,0x9c9a91);
      for(let j=0;j<11;j++)fine('white',q-1.57+j*.303+(k%2)*.151,.227,.729+k*.297,.112,.161,.179,0x8f9185)
     }
     if(north&&(+name===31||+name===38)){
      const title=name==='31'?'8':'7';
      const u=-half+.961;
      b.label(sign(title,'',{ratio:.793,weight:700,color:'#ffffff',pixels:155}),...m(u,.143,6.287),.569,.728,a)
     }
    }
   }else{
    for(let j=0;j<2;j++){
     const floor=.414+j*3.261,h=3.169;
     const balcony=wing&&L>4.037;
     const inset=balcony?.946:.368;
     face(opaque,lo,hi,-inset-.235,floor-.076,floor+h,rand()>.471?0x403f3c:0x736c5d);
     box('tint',0,-inset-.158,floor+h*.5,L,.052,h+.164,0x33302d,false,false);
     let count=Math.max(2,Math.round(L/1.25)),span=L/count;
     for(let k=0;k<count;k++){
      let q=lo+(k+.5)*span;
      let curtain=rand()>.431;
      if(curtain){
       let wide=span*(.475+rand()*.486);
       box('white',q+(span-wide)*.333,-inset-.105,floor+h*.48,wide,.04,h-.069,rand()<.6?0x99938b:0x746f63,false,false);
       for(let y=0;y<7;y++)fine('tint',q+(span-wide)*.333+wide*(y-3)/7,-inset-.066,floor+h*.48,.038,.038,h-.051,0x938c83,false,false)
      }
      box('tint',q-.5*span,-inset+.049,floor+h*.47,.07,.109,h+.176,frame);
     }
     face(glass,lo,hi,-inset+.064,floor,floor+h,0xd9d6d4);
     for(let h0 of [.15,2.54,3.115])box('tint',0,-inset+.078,floor+h0,L,.137,.067,frame);
     for(let side of [-1,1])box('white',(half-.101)*side,-inset*.5,floor+h*.46,.251,inset+.263,h+.197,0xbbb9b2);
     if(balcony){
      box('white',0,-.341,floor-.038,L+.131,1.731,.182,0xc3bfb3);
      face(glass,lo+.161,hi-.161,.224,floor+.093,floor+1.087,0x9daca9);
      fine('aluminium',0,.224,floor+1.092,L-.157,.069,.046,0x635a4f);
      for(let q=-half+.182;q<half-.071;q+=1.24)fine('steel',q,.226,floor+.54,.035,.056,1.023,0x9f9a91)
     }
     let start=lo+.364,step=(L-.648)/Math.max(1,Math.round((L-.648)/(balcony?1.498:.658)));
     for(let q=start;q<hi-.211;q+=step){
      if(balcony&&j===0&&Math.abs(q)<1.403)continue;
      let wood=straw[Math.floor(rand()*straw.length)];
      const width=.141+rand()*.133;
      box('veneer',q,.073,floor+1.519,width,.469,h+.072,wood);
      fine('tint',q,.317,floor+1.519,.014,.018,h+.064,0x362a21,false,false);
      fine('white',q,.041,floor+.104,width+.021,.512,.046,0x766851,false,false)
     }
     box('white',0,-.369,floor+h-.121,L+.062,1.169,.224,0xaaa99f)
    }
   }
 }
 // Closed villas have a solid footing. Their private layouts are not modelled.
 let cover=(A,B,C,E)=>addBox((A+C)/2,pad+3.691,(B+E)/2,C-A,7.433,E-B,0);
 if(+name<33){
   cover(x0,z0,x1,z0+4.871);cover(x0+.166,z1-6.031,x1,z1);cover(x1-4.891,z0+4.838,x1,z1-6.009)
 }else if(short){
   cover(x0,z0,x1,z0+5.165);cover(x0,z1-5.117,x1,z1);cover(x0,z0+5.131,x0+2.958,z1-5.065)
 }else{
   cover(x0,z0,x1,z0+4.323);cover(x0,z0+4.244,x0+5.083,z1);cover(x1-5.217,z0+4.244,x1,z1)
 }
 D.landmarkIDs.add(d.k)
}


export function jiuhua(root){
 unitMaterials();
 const d=D.g.buildings.filter(b=>+b.k>=533171031&&+b.k<=533171038);
 const main=new T.Group(),near=new T.Group(),b=new Batch('九华苑 · 八座院落',main),w=new Batch('九华苑 · 细部',near);
 const wall=new Soup(),glass=new Soup(),opaque=new Soup(),roof=new Soup(),rand=rng(31244);
 let tile=roughBrick('青灰条砖',1024,1024,92,[10,36]),base=roughBrick('粗凿石',1024,1024,128,[4,8]);
 for(let o of d)house(b,o,wall,roof,opaque,w,glass,rand);
 main.add(wall.toMesh(tile),opaque.toMesh('white',false),glass.toMesh('tintedGlass',false),roof.toMesh('inStone',false));
 const rim=D.g.water.find(o=>o.k==='7659064').rings[1].slice().reverse();
 function tree(x,z,t=5,h=1.21,width=1.43,solid=false){
   (D.extraTrees??=[]).push([x,z,t,h,width,pad-.115,solid])
 }
 const shore=new Soup(),hedges=new Soup();
 for(let e of edges(rim)){
  const q=relative(1.655,-378.3,-.918,e.x,e.z);
  if(Math.abs(q[0])<6.18&&q[1]<30.17)continue;
  const m=local(e.a,e.x,e.z,pad);
  let h=e.l/2,baseY=-2.972;
  // The inner ring runs counter-clockwise, so the normal points inland.
  shore.quad(m(-h,-.045,baseY),m(h,-.045,baseY),m(h,-.045,.037),m(-h,-.045,.037),0xd9d8c8,e.l/3.456,.864);
  b.box('white',...m(0,-.079,.027),e.l+.079,.173,.308,e.a,0x989e8e);
  if(e.z< -354&&e.x< -12)continue;
  const gap=e.x< -23&&e.z> -297;
  let count=Math.ceil(e.l/2.073);
  const mat=0x303e39;
  for(let j=0;j<count;j++){
   let t=e.l*j/count-h,T=e.l*(j+1)/count-h;
   if(!gap){
    let y=.843+rand()*.247;
    hedges.quad(m(t,.093,-.011),m(T,.093,-.011),m(T,.093,y),m(t,.093,y),0xa5c09b,(T-t)/2.472,y/2.514);
    b.box('white',...m((t+T)/2,.43,y*.494),T-t+.099,y,.644,e.a,0x38482a,false,false);
    tree(...point(e.x,e.z,e.a,(t+T)/2,.484),5,1.069+rand()*.578,1.738);
    for(let z=0;z<5;z++){
      let c=t+z*(T-t)*.2;
      w.oval('leaf',...m(c,.413,y+.038),.364,.185+rand()*.135,.372,e.a,rand()>.47?0xb8d86e:0xb1d086,9)
    }
   }else{
    for(let i=0;i<=14;i++)w.box('tint',...m(t+(T-t)*i/14,.146,.433),.027,.78,.033,e.a,mat,false,false)
   }
   b.disk('tint',...m(t,.143,.487),.041,.986,0,mat);
   b.rod('tint',m(t,.143,.966),m(T,.143,.966),.034,mat,6)
  }
  addBox(...m(0,.296,.454),e.l,.951,.384,e.a)
 }
 main.add(shore.toMesh(base,false));
 if(D.mats.ivy)main.add(hedges.toMesh('ivy',false));
 const plants=[
   [-52,-356.8,4,6.8],[-40.84,-360.84,2,7.17],[-36,-360.1,3,7.41],[-8.85,-353.93,4,8.8],[.15,-354.19,3,6.3],
   [8.331,-348.1,4,8.23],[9.13,-342.313,4,7.8],[12.477,-335.15,0,5.68],[16.493,-326.28,4,9.41],[15.381,-317.31,4,7.618],
   [12.644,-310.13,1,6.7],[11.627,-307.32,3,5.67],[3.22,-299.51,2,5.96],[-5.66,-298.26,4,7.218],
   [-13.715,-297.252,3,8.28],[-22.79,-291.47,0,6.45],[-27.295,-289.05,3,4.7],[-42.487,-283.392,4,8.98],
   [-45.17,-297.814,1,7.16],[-47.67,-304.616,4,7.566],[-52.38,-318.746,3,5.464],[-54.88,-324.176,2,6.49],[-60.14,-340.754,4,8.992],[-63.07,-346.873,1,5.734],
   [-15.103,-347.86,4,8.6],[-18.3,-344.53,4,8.622],[-14.6,-328.4,1,6.094],[-22.27,-327.36,2,4.294]
 ];
 for(let [x,z,t,h] of plants){
   tree(x,z,t,h,.925,true);
   b.contact(x,pad,z,3.47,3.47);
   for(let i=0;i<4;i++){
    let phi=PI*i*.5+rand()*.6;
    tree(x+1.041*Math.cos(phi),z+1.041*Math.sin(phi),5,.526+rand()*.461,1.683)
   }
 }
 for(let [x,z,r] of [[-47,-297,.896],[-56,-327,1.11],[11.59,-321.21,.952],[12.65,-338.151,1.46],[-7.147,-298.141,.792],[-17.189,-328.9,1.25],[-18.41,-340.78,1.599]]){
  for(let i=0;i<24;i++){
   let g=rand()*TAU,b=.13+r*rand()*.688,q=x+Math.cos(g)*b,v=z+Math.sin(g)*b;
   let c=rand()<.4?0x74341b:0x8d4c24;
   w.oval('white',q,pad+.741+rand()*.538,v,.431,.784+rand()*.504,.343,g,c,8,true)
  }
 }
 // A circular planted feature and illuminated low retaining wall are visible from the public aerial survey.
 let u=-16.11,v=-334.654;
 b.disk('white',u,pad+.202,v,2.724,.42,0,0xa69c8d,64);
 b.disk('tint',u,pad+.418,v,2.435,.061,0,0x38422f,64);
 D.colliders.push({center:[u,pad+.254,v],cylinder:[.511,2.698]});
 tree(u,v,0,6.294,.946);
 for(let i=0;i<16;i++){
  let angle=TAU*i/16;
  tree(u+Math.cos(angle)*1.874,v+Math.sin(angle)*1.873,5,1.226,1.659)
 }
 for(let [X,Z,a] of [[-20.886,-337.192,PI/2],[-11.254,-327.456,-PI/2],[-18.82,-323.51,0],[-40.18,-283.225,PI]]){
   bench(b,X,pad+.017,Z,a,'庭院坐下')
 }
 for(let [x,z] of [[-22.314,-328.45],[-11.9,-336.743],[-23.38,-347.151],[-42.125,-336.34],[-54.26,-332.195],[-42.381,-314.1],[-34.79,-294.55],[-6.102,-303.32],[7.266,-316.23],[7.52,-331.92],[7.604,-348.06]]){
   b.box('tint',x,pad+.381,z,.196,.774,.196,0,0x333b36,true);
   b.box('lamp',x,pad+.718,z,.198,.152,.198);
   lightDot(x,pad+1.212,z,5.813,5.54)
 }
 islandPath(b,w);
 b.flush();w.flush();root.add(landmarkGroup(main,-24,-332,879),landmarkGroup(near,-24,-332,182))
}

