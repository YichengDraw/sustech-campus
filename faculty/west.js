// Curved timber, upholstered shell, and tableware in the western dining room.
// Dimensions are fitted to the existing chairs and place settings, in metres.
const tau=Math.PI*2;
function piece(T){
 const P=[],U=[],I=[],C=[];
 function vertex(x,y,z,u,v,l){
   P.push(x,y,z);U.push(u,v);
   if(Array.isArray(l))C.push(...l);else C.push(l,l,l)
 }
 function finish(){
   const g=new T.BufferGeometry();
   for(const [attr,data,size] of [['position',P,3],['uv',U,2],['color',C,3]])
     g.setAttribute(attr,new T.Float32BufferAttribute(data,size));
   g.setIndex(I);g.computeVertexNormals();return g
 }
 function sweep(path,n=6){
   // Sections normal to each rail. X is the wide axis across the chair.
   const base=P.length/3;
   for(let j=0;j<path.length;j++){
     const [x,y,z,w,h,tint]=path[j],src=path[j?j-1:0],dst=path[Math.min(j+1,path.length-1)];
     const t=new T.Vector3(dst[0]-src[0],dst[1]-src[1],dst[2]-src[2]).normalize();
     const b=new T.Vector3(0,t.z,-t.y).normalize(),a=b.clone().cross(t);
     for(let k=0;k<n;k++){
       let s=Math.sin(k*tau/n),c=Math.cos(k*tau/n),u=c*w,v=s*h;
       vertex(x+a.x*u,y+a.y*u+b.y*v,z+a.z*u+b.z*v,j/(path.length-1),k/n,tint*(.91+.09*b.y*s));
       if(j){
         const i=base+(j-1)*n+k,m=base+(j-1)*n+(k+1)%n;
         I.push(i,m,m+n,i,m+n,i+n)
       }
     }
   }
   const end=base+(path.length-1)*n;
   for(let j=1;j<n-1;j++)I.push(base,base+j+1,base+j,end,end+j,end+j+1)
 }
 return {vertex,sweep,finish,I,P}
}
function walnut(T){
 const {sweep,finish}=piece(T);
 for(const sign of [-1,1]){
  // One uninterrupted member from front foot, round the nose to the back.
  const bent=[
   [.25,.006,-.202,.012,.013,.58],[.245,.35,-.181,.016,.017,.8],
   [.257,.433,-.184,.017,.018,.81],[.268,.612,-.202,.015,.017,.99],
   [.269,.639,-.201,.016,.016,1],[.27,.65,-.194,.017,.015,1],
   [.27,.655,-.181,.018,.013,1],[.27,.655,-.156,.018,.013,1],
   [.271,.65,-.122,.018,.012,.99],[.271,.634,-.067,.019,.011,.98],
   [.272,.607,-.001,.023,.012,.98],[.273,.592,.043,.024,.013,.97],
   [.273,.586,.076,.024,.014,.965],[.273,.587,.101,.023,.015,.964],
   [.273,.596,.125,.021,.015,.955],[.272,.616,.146,.019,.016,.94],
   [.271,.649,.164,.016,.016,.929],[.27,.692,.177,.013,.017,.92],
   [.268,.763,.195,.012,.017,.9],[.263,.877,.216,.011,.017,.89],
   [.262,.899,.22,.011,.015,.88],[.262,.905,.221,.009,.012,.92]
  ];
  const leg=[
   [.247,.006,.213,.013,.014,.54],[.245,.362,.162,.015,.016,.79],
   [.261,.428,.154,.015,.017,.79],[.273,.562,.112,.011,.014,.92],
   [.273,.578,.101,.013,.014,.97],[.273,.589,.092,.017,.013,.95]
  ];
  sweep(leg.map(([x,...q])=>[x*sign,...q]),5);
  sweep(bent.map(([x,...q])=>[x*sign,...q]))
 }
 return finish()
}
function upholstery(T){
 const {vertex,I,finish}=piece(T);
 // A recessed cord runs over the crown. The sides wrap toward the elbows.
 const xs=[-.5,-.478,-.388,-.093,0,.093,.388,.478,.5];
 const profile=[[-.428,-.433,.67],[-.5,-.2,.53],[-.5,.24,.54],[-.402,.452,.74],
  [.336,.454,.94],[.451,.358,1],[.489,.198,.98],[.478,.118,.61],
  [.497,.066,1],[.489,-.242,1],[.423,-.429,.91],[.252,-.535,.91],[.179,-.536,.92],[.118,-.543,.879],[.062,-.526,.88],[-.188,-.528,.83]];
 const n=profile.length;
 for(const [j,x] of xs.entries()){
  const a=Math.abs(2*x),corner=a**9,curve=.58*a*a;
  for(const [k,[h,d,l]] of profile.entries()){
    const tuck=(x===0&&h===.118&&d<0),crown=1-.091*corner,curveDepth=d*(1-.651*corner)-curve+(tuck?.139:0);
    vertex(x*(1-.047*h),h*crown,curveDepth,x+.5,h+.5,l*(tuck?.57:1-.056*corner-.053*a**4));
    if(j){
     const A=(j-1)*n+k,B=(j-1)*n+(k+1)%n;
     I.push(A,A+n,B+n,A,B+n,B)
    }
  }
 }
 const last=(xs.length-1)*n;
 for(let j=1;j<n-1;j++)I.push(0,j,j+1,last,last+j+1,last+j);
 return finish()
}
function flatware(T){
 const {vertex,P,I,finish}=piece(T);
 // A gently convex spine catches the light along each handle.
 function strip(x,levels){
  const edges=[[-1,0,.69],[0,1,1],[1,0,.77],[0,-1,.51]],start=P.length/3;
  for(const [j,[z,w,y,h,u=0]] of levels.entries()){
   for(let k=0;k<edges.length;k++){
    const [d,e,t]=edges[k];
    vertex(x+(d*w+u)*.001,(y+e*h)*.001,z*.001,k/4,j/levels.length,t);
    if(j){
     let a=start+(j-1)*4+k,b=start+(j-1)*4+(k+1)%4;
     I.push(a,b,b+4,a,b+4,a+4)
    }
   }
  }
  const end=P.length/3-4;
  I.push(start,start+2,start+1,start,start+3,start+2,end,end+1,end+2,end,end+2,end+3)
 }
 // Table knife on the mat; the fork rests on folded linen.
 strip(.166,[[104,3,5,1],[101,8,6,2.8],[65,8,6,3],[7,6,5,2.5],[1,6,5.5,2.4],[-3,10,4.7,1.6,-3],[-77,9,4.5,1.35,-4],[-97,6,4.45,1.3,-1],[-102,2,4.6,.7,2]]);
 strip(-.12,[[94,2,9,1],[91,7.6,10,2.4],[67,7.4,10,2.5],[5,4.3,9,1.8],[-22,3.8,9,1.6],[-39,5,11,1.2],[-51,11,9,1.15],[-61,11,8,.96]]);
 for(let j=0;j<4;j++)strip(-.12+(j-1.5)*.00555,[[-60,1.86,8,1],[-74,1.69,8.8,.86],[-94,1.04,13,.61]]);
 return finish()
}
function condiments(T){
 const {vertex,P,I,finish}=piece(T),col=new T.Color();
 // Small sauce bottles, shoulders, paper bands and coloured caps.
 function bottle(x,z,size,tint,label,cap){
  const bands=[[0,16,tint,.53],[3,19,tint,.79],[17,19,tint,.88],[18,19,label,.99],
   [55,19,label,1],[56,19,tint,.92],[68,18.7,tint,1],[77,14,tint,1],[83,7,tint,.97],
   [101,6,tint,.86],[102,8,cap,.83],[116,8,cap,1],[118,.05,cap,1]];
  let start=P.length/3;
  for(const [j,[h,r,c,v]] of bands.entries()){
   col.set(c);
   for(let t=0;t<8;t++){
    let a=t/8*tau,d=r*.001*size,m=v*(t%3===1?.94:1);
    vertex(x+d*Math.sin(a),h*size*.001,z+d*Math.cos(a),t/8,h/118,[col.r*m,col.g*m,col.b*m]);
    if(j){
     let A=start+(j-1)*8+t,B=start+(j-1)*8+(t+1)%8;
     I.push(A,B,B+8,A,B+8,A+8)
    }
   }
  }
 }
 bottle(-.093,.027,1.10,0xa53916,0xebc574,0xd83425);
 bottle(-.041,.025,1.28,0x482717,0xe1bd8d,0xf4c834);
 bottle(.103,-.026,.99,0xb96623,0xeace72,0xba2920);
 bottle(.102,.024,.81,0xd7c492,0xffefd1,0x44713a);
 return finish()
}
function shelfLight(T){
 // Vertex colours stand in for the hidden shelf lights and the falloff
 // along the sides of each softly backlit panel.
 const {vertex,I,finish}=piece(T);
 const u=[-.5,-.388,.274,.474,.5],v=[-.5,-.411,.182,.423,.5];
 for(let j=0;j<v.length;j++)for(let k=0;k<u.length;k++){
  let l=[.48,.86,1.04,.84,.53][k]*[.49,.71,.998,1.32,.73][j];
  vertex(u[k],v[j],0,u[k]+.5,v[j]+.5,[1.67*l,1.29*l,.881*l]);
  if(j&&k){let i=j*u.length+k;I.push(i-6,i-5,i,i-6,i,i-1)}
 }
 return finish()
}
const turned={
 westGlass:[13,[[.419,0],[.49,.27],[.501,.47],[.438,.717],[.269,.912],[.046,.998]]],
 westStem:[10,[[.008,-.061],[.006,-.056],[.0023,-.048],[.0023,.009],[.038,.014],[.037,.019],[0,.019]]],
 westRim:[13,[[.417,0],[.434,.004],[.422,.015],[.414,.004]]],
 westPlate:[11,[[.244,.001],[.399,.192],[.5,.94],[.489,1],[.379,.376],[0,.368]]],
 westCup:[11,[[.5,.01],[.462,.646],[.385,.979],[.221,.991],[0,.979]]]
};
export function westShape(T,key){
 if(key==='westPanel')return shelfLight(T);
 if(turned[key]){
   const [n,profile]=turned[key];
   return new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),n)
 }
 if(key==='westFlatware')return flatware(T);
 if(key==='westSauces')return condiments(T);
 if(key==='westTimber')return walnut(T);
 if(key==='westLinen')return upholstery(T);
}
