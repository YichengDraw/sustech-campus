// Future Plaza elevation. Reference: SUSTech campus gallery 28163332_63343.jpg.
// The two nameplates follow the January 2026 renaming on the original mounts.
import {T,PI,standard,col} from './base.js';
import {Batch} from './geom.js';
import face from './facultyType.json';

export function stamp(content,width,height,depth=.134,vertical=false) {
 const strokes=[],t=.045;
 function path(p,r,x,y) {
   for(let [j,[u,v]] of r.entries())p[j?'lineTo':'moveTo'](u+x,v+y);
   return p.closePath();
 }
 let x=0,y=0;
 for(const ch of content) {
   const [step,outlines]=face[ch];
   for(const [outer,...holes] of outlines) {
     let s=path(new T.Shape(),outer,x,y);
     for(const ring of holes)s.holes.push(path(new T.Path(),ring,x,y));
     strokes.push(s)
   }
   if(vertical)y-=1.147;
   else x+=step+t;
 }
 const shape=new T.ExtrudeGeometry(strokes,{depth,bevelEnabled:false,curveSegments:1,steps:1});
 shape.computeBoundingBox();const size=shape.boundingBox.getSize(new T.Vector3());
 shape.center();shape.scale(width/size.x,height/size.y,1);return shape
}
export function gardenFront(kit,west=true){
 const {a,F,para,P}=kit;
 const bat=new Batch(west?'智华 · 未来广场立面':'商学院 · 未来广场立面');
 const paint=standard('冠名牌 · 搪瓷蓝',0x019ab6,.274,.236,{emissive:0x02465a,emissiveIntensity:.19,envMapIntensity:1.1});
 const cap401=standard('玻璃廊道 · 冷白氟碳铝翼',0xffffff,.387,.232);
 const frame=standard('竖向翼板 · 喷砂铝',0xffffff,.49,.332);
 const ivory=0xe3e6e3,edge=0x3e484c,charcoal=0x263538;
 function box(u,v,h,w,d,y,c=ivory,mat=frame,yaw=a,casting=true){
   bat.box(mat,...para(u,v,h),w,y,d,yaw,c,false,casting)
 }
 function name(content,u,v,h,w,t,depth=.125,yaw=a,asColumn=false,turn=false){
   const shape=stamp(content,w,t,depth,asColumn);
   bat.put(shape,paint,...para(u,v,h),1,1,1,turn?[0,yaw,-PI/2]:yaw)
 }
 const post=(u,v,h,w,d,y,c)=>box(u,v,h,w,d,y,c,'white');
 if(west){
   // Upper screens. From the lawn a narrow top row of openings is visible above the last classroom.
   const top=F[5]+2.846,base=F[5]+.317;
   function clerestory(u,v,n,length,du,dv){
     const pitch=length/n,lintel=.888,reveal=.988;
     const wall=(p,y,w,h,d,c,mat,setback=.0)=>box(u+du*p-dv*setback,v+dv*p+du*setback,y,du?w:d,du?d:w,h,c,mat);
     wall(length/2,top-lintel*.5,length+.106,lintel,.621,0xefeeeb,'white');
     wall(length/2,base-.018,length+.102,.741,.632,0xf4f3f0,'white');
     wall(length/2,top+.024,length+.14,.072,.618,0xc2c6c4);
     for(let i=0;i<n;i++){
       let m=(i+.5)*pitch;
       wall(m,base+.977,pitch-reveal,1.341,.679,0xf0f0ee,'white');
       wall(i*pitch,base+.969,reveal+.061,1.382,.116,0x55636b,'tintedGlass',.275);
       wall(i*pitch,base+.975,reveal+.026,1.295,.037,0x343f41,'tint',.396);
       wall(i*pitch,base+.985,.032,1.326,.089,0x455154,'tint',.137);
       wall(i*pitch,base+.87,reveal+.039,.046,.106,charcoal,'tint',.152)
     }
   }
   clerestory(.0,-.026,28,55.21,1,0);
   clerestory(.013,.116,8,18.76,0,1);
   clerestory(.014,18.598,19,41.817,1,0);
   clerestory(55.188,.016,39,86.421,0,1);
   clerestory(41.94,18.765,30,67.741,0,1);
   clerestory(41.68,86.496,6,13.41,1,0);
   for(let [u,v,h] of [[2.94,5.31,2.424],[9.569,7.44,1.85],[15.643,8.544,2.47],[20.428,8.512,2.026],[46.723,80.664,1.864]]){
    box(u,v,top-1.29+h*.5,.927,1.11,2.58+h,0xc3c7c7);
    for(let k=0;k<13;k++)box(u,v-.566,top+h-.18-k*.117,.827,.056,.049,0x686e72,frame,a,false)
   }
   // West service spine carrying the vertical blue sign.
   post(-.232,8.486,17.595,.493,2.384,16.443,0xf6f6f3);
   for(let i=0;i<7;i++)box(-.485,8.486,11.36+i*1.944,.018,2.351,.014,0xaaaeb1);
   name('智华教学楼',-.607,8.487,21.822,1.477,6.829,.184,a-PI/2,true);
   name('ZHIHUA TEACHING BUILDING',-.586,8.487,14.482,6.674,.616,.131,a-PI/2,false,true);
   // Upper portico. The glass behind the round columns sits well back
   // from the sign, leaving the soffit visible when looking up from the lawn.
   for(let j=0;j<20;j++){
    const u=13.471+j*(41.337/19);
    bat.disk('white',...para(u,-.138,(F[3]+F[4])*.5),.303,F[4]-F[3],0,0xeeeeda,22,true);
    bat.disk(frame,...para(u,-.138,F[3]+.067),.308,.107,0,0x999994,22,false);
   }
   post(34.192,-.417,F[4]-.236,42.01,3.299,.706,0xedece6);
   post(34.33,-.268,F[5]-.051,41.91,.267,.894,0xeeeee9);
   box(13.503,-.429,F[4]-.046,.972,.366,8.75,ivory,'white');
   // The roof of the connecting gallery carries a glass guard above the fins.
   const guard=standard('智华 · 无色夹胶栏板',0xcddcd7,.089,.183,{transparent:true,opacity:.162,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,envMapIntensity:.843});
   box(46.927,-.862,F[3]+.756,67.546,.038,1.173,0xe2ecec,guard);
   for(let i=0;i<=53;i++)box(13.485+1.263*i,-.89,F[3]+.808,.044,.066,1.326,edge);
   box(46.945,-.896,F[3]+1.434,67.482,.09,.072,edge);
   box(55.219,-.441,F[3]+.72,.056,.94,1.336,0xdbdbdf,'tintedGlass');
   // The recessed original corridor lies behind the continuous projecting sunshade.
   box(68.427,1.716,F[3]-.178,26.671,5.218,.351,0x435358);
   box(68.427,1.745,F[2]-.193,26.641,5.237,.329,0x414951);
   post(68.412,1.804,F[2]-.541,26.588,5.088,.084,0xb8b6ab);
   for(let j=0;j<18;j++){
    const u=55.9+j*1.476;
    box(u,1.728,F[2]-.587,.012,5.169,.016,0x373c39,frame,a,false);
    for(let v of [.217,2.573])box(u,v,F[2]-.583,1.463,.018,.01,0x434540,frame,a,false);
   }
   // Thin insulated vision panels. Each louvre is perpendicular to the
   // glass, which leaves the central bays noticeably more transparent.
   for(let v of [F[2]+1.092,F[2]+2.418,F[3]-.354]){
    box(68.427,-.471,v,26.646,.051,.041,0x253536);
    box(68.427,-.504,v+.011,26.646,.017,.017,0x738283);
   }
   const returnGlass=standard('智华 · 连廊外片',0x637e81,.117,.44,{transparent:true,opacity:.423,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,envMapIntensity:1.207});
   box(68.427,-.421,F[2]+2.195,26.62,.031,4.01,0xe1ebe9,returnGlass,a,false);
   // Edge mullion on the diagonal return of the clerestory. The deep
   // canopy abuts it instead of leaving the sky visible around the column.
   post(55.124,.127,F[4]+2.347,.467,.855,5.418,0xedece7);
   box(54.988,.879,F[3]+1.837,.077,1.861,3.373,0x34514e,'tintedGlass');
   box(54.924,1.74,F[3]+1.895,.096,.092,3.669,edge);
   for(const u of [13.33,55.248,81.392])box(u,-.363,F[3]-2.18,.149,1.942,4.48,edge);
   name('智华教学楼',25.412,-1.794,F[2]+2.784,8.76,1.638,.214);
   name('ZHIHUA TEACHING BUILDING',25.414,-1.747,F[2]+1.066,8.83,.731,.119);
   for(let h of [.837,1.294,2.2,2.94,3.33])box(25.41,-1.638,F[2]+h,9.019,.054,.061,charcoal);
 }else{
   name('商学院',98.16,-1.798,F[2]+1.638,5.86,2.042,.202);
   name('SCHOOL OF BUSINESS',107.336,-1.767,F[2]+1.048,11.797,.848,.141);
   for(let h of [.765,1.23])box(104.337,-1.624,F[2]+h,18.156,.057,.059,charcoal);
   box(98.2,-1.618,F[2]+2.221,6.11,.057,.059,charcoal)
 }
 const L=west?13.127:81.683,R=west?81.683:115.41,W=R-L,N=west?45:Math.round(W/.961);
 const floor=F[2],height=F[3]-floor;
 // Alternating silver faces and dark gaps preserve self-shadow when viewed along the lawn.
 for(let j=0;j<N;j++){
   let u=L+(j+.5)*W/N;
   if(west){
    const h=floor+height*.5;
    box(u,-1.003,h,.183,.93,height-.476,u>55?0xe0e5df:0x9babab,u>55?cap401:frame,a);
    box(u,-1.482,h,.179,.028,height-.47,0xf4f4ec,cap401,a);
    box(u,-.535,h,.221,.116,height-.41,0x2b393d);
    for(const y of [floor+.281,F[3]-.255])box(u,-1.006,y,.208,.945,.039,0x566661);
    if(u>55.1&&u<81.49){
      for(const y of [floor+1.078,floor+2.424])box(u,-.695,y,.19,.303,.077,0x536062);
    }
    continue;
   }
   box(u,-1.125,floor+height*.5,.689,.127,height-.498,0xf2f4f1,cap401,a-.708);
   box(u+.152,-1.362,floor+height*.5,.062,.16,height-.485,edge,frame,a-.161);
   box(u-.122,-.764,floor+height*.5,.076,.431,height-.428,0x38484e)
 }
 for(let y of [floor+.087,F[3]-.054]){
  box((L+R)*.5,-.873,y,W+.033,1.34,.37,0x343f45);
  box((L+R)*.5,-1.532,y+.119,W+.048,.096,.134,0x707e82);
  box((L+R)*.5,-1.535,y-.149,W+.035,.023,.052,charcoal)
 }
 let view=bat.flush();kit.k.all.add(view)
}
