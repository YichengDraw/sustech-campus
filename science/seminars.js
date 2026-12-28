import {PI,rand} from './kit.js';
import {Ground,Deck} from './campus.js';
import {axes,oriented} from '../academic/frame.js';
import {clock,wallDrapes} from '../academic/av.js';
import {lectureChairs,lectern,exitMark,aisleLights} from './lectureKit.js';
import {blackboard} from './blackboard.js';

// The registration in tools/first_floor.py uses the two long eaves, the
// diagonal bridge and the central entrance. Room dimensions below are clear spans.
export const sideHalls=[
 {id:'P1078',name:'物理系报告厅',en:'DEPARTMENT OF PHYSICS',width:9.52,depth:12.75,count:[5,5],pitch:1.087,step:.575,rise:.086,rows:8,
   aisles:1.225,first:3.579,tone:0x526f87,back:0x9a613f,side:-1,origin:[50.24,81.321,0]},
 {id:'C1038',name:'化学系报告厅',en:'DEPARTMENT OF CHEMISTRY',width:9.52,depth:13.638,count:[5,5],pitch:1.089,step:.575,rise:.083,rows:9,
   aisles:1.225,first:3.546,tone:0x396864,back:0x996443,side:1,origin:[50.24,105.038,180]},
 {id:'M1001',name:'数学系报告厅',en:'DEPARTMENT OF MATHEMATICS',width:9.809,depth:14.882,count:[6,6],pitch:1.086,step:.575,rise:.083,rows:10,
   aisles:1.24,first:3.68,tone:0x428687,back:0x693c2e,side:0,origin:[97.614,106.724,90]}
];
const timber=0xca905d,cream=0xf3ecde,black=0x2c3030,metal=0x777772;
function ceiling(k,e){
 const {width,depth,id}=e;
 const half=width*.5,h=3.802;
 k.block('hall',-half,-depth,half,.021,h,Deck+.004,cream,true);
 const runs=id==='M1001'?[-3.764,-2.635,2.64,3.74]:[-3.437,-1.574,1.574,3.437];
 for(let x of runs){
   k.box('inside',x,h-.013,-depth*.5,.092,.051,depth-.512,0xb7a484);
   k.box('glow',x,h-.039,-depth*.5,.067,.022,depth-.581,0xffe9c6);
 }
 for(let z=-1;z>-depth+.4;z-=1.91){
   for(let x of [-4.156,-2.03,-.878,.884,2.03,4.15])aisleLights(k,x,h,z,.054);
   for(let x of [-1.438,1.438]){
     k.box('trim',x,h-.009,z-.33,.142,.021,.662,0xc3bdb4);
     for(let j=-2;j<=2;j++)k.box('inside',x+j*.022,h-.022,z-.33,.012,.005,.589,0x77736b)
   }
 }
 for(let d=2.32;d<depth-.42;d+=3.35)k.beam('trim',[0,h,-d],[0,h-.048,-d],.078,0xd5d2c6,1,12);
 // Suspended projector with its lens aimed at the front projection surface.
 const z=-depth*.573,y=h-.326;
 k.beam('seatBase',[0,y,z],[0,h,z],.032,black);
 k.box('inside',0,y,z,.539,.159,.396,0x303238);
 k.box('inside',0,y+.088,z,.336,.024,.303,0x242731);
 for(let i=0;i<9;i++)k.box('trim',.053+i*.022,y,z+.201,.011,.083,.012,0x575655);
 k.beam('seatBase',[-.088,y,z+.161],[-.088,y,z+.231],.072,black,1,14);
 if(!k.mat.lens)k.mat.lens=new k.T.MeshStandardMaterial({name:'投影镜片',color:0x55728d,vertexColors:true,
    emissive:0xcadaff,emissiveIntensity:4.15,roughness:.146,metalness:.343});
 k.beam('trim',[-.088,y,z+.231],[-.088,y,z+.237],.062,0x455464,1,16);
 k.beam('lens',[-.088,y,z+.238],[-.088,y,z+.244],.047,0xcde3fc,1,16);
 k.beam('seatBase',[0,h-.019,z],[0,h,z],.108,0x2c313a,1,14);
 k.beam('seatBase',[.191,y+.081,z-.145],[.151,h-.093,z-.128],.006,0x282527);
 k.beam('seatBase',[.151,h-.093,z-.128],[.071,h,z-.019],.006,0x282527);
 k.box('beacon',.193,y-.084,z+.099,.017,.005,.007,0x38753c);
 for(let s of [-1,1]){
   k.box('trim',s*.268,y,z-.027,.005,.098,.204,0x50545a);
   for(let j=0;j<11;j++)k.box('inside',s*.271,y,z-.114+.017*j,.008,.078,.009,0x20232d)
 }

 for(let s of [-1,1]){
   k.box('seatBase',s*(half-.339),3.156,-.376,.273,.421,.284,black);
   for(let j=0;j<7;j++)k.box('inside',s*(half-.339),3.032+j*.043,-.529,.211,.012,.018,0x4d4d4e)
 }
}
function woodFace(k,f,a,b,height=3.812,base=Ground){
 if(b-a<.022)return;
 const n=Math.ceil((b-a)/.977),step=(b-a)/n;
 f.box('plaster',(a+b)*.5,(base+height)*.5,.001,b-a,height-base,.202,cream,true);
 for(let j=0;j<n;j++){
   const x=a+(j+.5)*step;
   f.box('auburn',x,(base+height)*.5,-.114,step-.007,height-base,.049,k.tint(timber,.92+.091*k.rnd()))
 }
 if(base<.2)f.box('honey',(a+b)*.5,.162,-.14,b-a,.163,.055,0x986238)
}
function frontDesk(k,e){
 const w=3.393;
 for(let s of [-1,1]){
   const x=2.345*s,z=-2.989;
   k.box('panel',x,.815,z,w,.074,.406,0x563730,0,true);
   k.box('honey',x,.552,z+.176,w-.049,.482,.052,0x5c382c,0,true);
   for(let j of [-1,0,1]){
     k.box('seatBase',x+j*(w*.5-.093),.465,z,.066,.731,.345,0x312e2e);
     k.box('trim',x+j*(w*.5-.093),.857,z,.15,.01,.091,0x959594)
   }
 }
}
function confidence(k,e,deck){
 // The mobile confidence display sits beside the chalkboards. The free right-hand aisle
 // continues behind its frame to the foyer doors, as in the 2025 department photograph.
 const x=-3.033,z=-1.704;
 const frame=k.axis(x+.882,z-.136,x-.882,z+.136);
 frame.box('seatBase',frame.L*.5,1.644,0,frame.L,1.023,.089,black);
 frame.side(deck.id,.038,frame.L-.038,1.176,2.111,.046);
 frame.box('beacon',.058,1.152,.047,.017,.007,.006,0x58f2c5);
 frame.solid(frame.L*.5,1.121,0,frame.L,2.073,.197);
 for(let a of [.47,1.309]){
  frame.box('seatBase',a,.748,-.068,.067,1.073,.071,0x454344);
  frame.box('seatBase',a,.237,-.039,.067,.071,.601,0x353432);
  for(let v of [-.302,.223])k.root.beam('seatBase',frame.at(a-.026,.153,v),frame.at(a+.026,.153,v),.055,0x303336,1,12)
 }
 frame.box('inside',frame.L*.5,.832,-.021,1.232,.037,.31,0x41403c)
}
function sideWindows(k,e){
 const {side,width,depth}=e;
 const s=-side,x=s*width*.5;
 // The courtyard face retains the vertical stone fins visible outside the building.
 const f=s>0?k.axis(x,0,x,-depth):k.axis(x,-depth,x,0);
 const spans=4,step=depth/spans;
 f.solid(depth*.5,1.944,0,depth,3.798,.219);
 for(let i=0;i<spans;i++){
   const a=i*step,b=a+step,u=a+.471,v=b-.771;
   for(let [l,r]of [[a,u],[v,b]]){
     f.box('pier',(l+r)/2,1.936,.12,r-l,3.887,.361,0xe1dbca);
     f.box('panel',(l+r)/2,1.956,-.112,r-l,3.779,.125,timber)
   }
   f.box('honey',(u+v)/2,.546,-.069,v-u,1.092,.194,0xbc8355);
   f.box('pier',(u+v)/2,.551,.134,v-u,1.102,.231,0xede2c9);
   f.side('window',u,v,1.073,3.898,.061,0x8ba3aa);
   for(let t of [u,(u+v)*.5,v])f.box('steel',t,2.461,.058,.049,2.791,.171,0x374444);
   for(let y of [1.061,2.543,3.771])f.box('steel',(u+v)*.5,y,.059,v-u,.073,.171,0x374344);
   f.box('marble',(u+v)*.5,1.086,-.089,v-u+.06,.053,.298,0xdfd2bf);
   f.box('inside',(u+v)*.5,3.706,-.179,v-u+.45,.088,.137,0x9c9388);
   const inner=side<0?k.axis(x,-depth,x,0):k.axis(x,0,x,-depth);
   const l=depth-v,r=depth-u,shade=e.id==='P1078'?.533:.672;
   wallDrapes(k,inner,l-.053,l+(r-l)*shade,1.069,2.614,1,0xb8afa0,.278);
   wallDrapes(k,inner,r-.237,r+.16,1.056,2.608,1,0xd1c4af,.285)
 }
}
function compact(k,e,art,tools,ink,actions){
 const {side,width,depth,id,name,en}=e;
 const math=id==='M1001',half=width*.5,screen=ink[id],sw=4.931,cy=2.178;
 const front=k.axis(-half,0,half,0);
 let display=[0,cy,-.338,-sw,screen.id],buttons;
 function entrance(f,u,w,lo,hi){
   woodFace(k,f,lo,u-w*.5);
   woodFace(k,f,u+w*.5,hi);
   const h=tools.pair(f,u,w,id+' 报告厅门',true,Ground,-1);
   woodFace(k,f,u-w*.5,u+w*.5,3.837,h);
   ink.sign(f,u,3.01,.161,2.117,id+'   '+name,en,0);
   exitMark(k.root,u,2.839,-.141,f)
 }
 if(math){
   entrance(front,half-3.941,1.497,0,width);
   const board=blackboard(k,ink);
   actions.push(board.follow);
   display=[0,board.height,-.509,-board.width,screen.id];
   buttons=[[4.212,1.395,-.163,PI]];
   const inner=k.axis(half,0,half,-depth);
   const outer=k.axis(-half,-depth,-half,0);
   woodFace(k,inner,0,depth);
   woodFace(k,outer,0,depth);
   // The rear wall has glazed bays looking across the campus roads.
   const f=k.axis(-half,-depth,half,-depth);
   f.box('honey',f.L*.5,.63,.09,f.L,1.256,.145,0xca945b);
   f.box('trim',f.L*.5,1.272,.121,f.L,.063,.22,0xe5ddc9);
   f.box('panel',f.L*.5,3.707,.088,f.L,.215,.17,0xc48b5e);
   for(let [l,r]of [[0,.71],[4.927,7.056],[8.62,f.L]])f.box('panel',(l+r)/2,2.42,.058,r-l,2.42,.124,0xc38c60);
   wallDrapes(k,f,.068,1.463,1.176,2.48,1,0xc6ae92,.284);
   wallDrapes(k,f,8.66,9.683,1.176,2.48,1,0xbdae94,.293);
   frontDesk(k,e);
   confidence(k,e,screen)
 }else{
   woodFace(k,front,0,width);
   const x=side*half,f=side<0?k.axis(x,-depth,x,0):k.axis(x,0,x,-depth);
   entrance(f,side>0?1.541:depth-1.541,1.691,0,depth);
   const rear=k.axis(half,-depth,-half,-depth);
   woodFace(k,rear,0,width);
   clock(k,k.axis(-half,-depth,half,-depth),half,3.039,.412,.255);
   buttons=[[side*(half-.143),1.428,-2.816,side>0?-PI/2:PI/2]];
   sideWindows(k,e);
   const fscreen=k.axis(half,-.292,-half,-.292);
   fscreen.box('inside',half,cy,-.052,sw+.168,sw*9/16+.135,.167,black);
   fscreen.side(screen.id,half-sw*.5,half+sw*.5,cy-sw*9/32,cy+sw*9/32,.046);
   fscreen.box('plaster',half,3.655,-.021,sw+.371,.129,.20,0xe4e1d8);
   for(let s of [-1,1]){
      k.box('inside',s*2.974,.479,-.16,.235,.117,.032,0xe8dbc8);
      k.box('carpet',s*3.681,2.095,-.188,.524,1.86,.084,0xaa8463);
      for(let i=0;i<6;i++)k.box('honey',s*3.681+.091*i-.219,2.103,-.241,.038,1.799,.035,0xd9af7b)
   }
 }
 ceiling(k,e);
 lectureChairs(k,e);
 k.zone(id+' · 讲台',0,-3.115,26,()=>lectern(k,art,ink,e,math?.687:1.28,-1.54,screen.id,screen.change));
 return {name:id+' '+name,space:k.t,range:[-half,-depth,half,0,.088,3.877],display,buttons}
}

export function seminars(K,art,tools,ink,actions){
 const circuits=[];
 for(let e of sideHalls){
   const space=axes(e.id,e.name,...e.origin,0,e.width,e.depth);
   const k=oriented(K,space);
   circuits.push(compact(k,e,art,tools,ink,actions));
   const label='理学院 · '+e.id+' '+e.name;
   const description=e.id==='M1001'?'进门沿侧边走向讲台，升起幕布可切换左右两组书写板。':'沿中间台阶入座。门侧可调灯光，讲台可切换投影。';
   k.spawn(label,[0,1.735+e.rise*(e.rows-1),-e.depth+.758],[.118,2.149,-.39],description,'室内')
 }
 return circuits
}
