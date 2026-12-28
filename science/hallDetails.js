import {Ground} from './campus.js';
import {PI} from './kit.js';

// A narrow leaf beside the northern stage pier in the 2024 audience photograph.
// The north stair is the only clear bay behind it on the 2025 venue sheet.
export function stageDoor(k,half){
 const {box,block,root}=k,u=2.17,w=1.001,l=u-w*.5,r=u+w*.5,h=2.211;
 const stop=.037,pivot=new k.T.Group(),leaf=w-2*stop-.007;
 const label='1142 报告厅 · 东翼楼梯';
 pivot.name=label;
 pivot.position.fromArray(k.t.v(-half-.119,Ground+.019,-r+stop));pivot.rotation.y=PI;
 root.group.add(pivot);
 root.under(pivot,()=>{
    root.box('honey',.5*leaf,.5*h,0,leaf,h-.006,.064,0xc38b54);
    for(let s of [-1,1]){
       root.box('honey',.5*leaf,.493*h,.033*s,leaf-.097,h-.146,.011,0xcb925b);
       root.box('trim',.5*leaf,.092,.041*s,leaf-.007,.164,.014,0xa19989);
       root.box('trim',leaf-.113,1.027,.044*s,.075,.216,.017,0xb9b3a8);
       root.beam('trim',[leaf-.113,1.054,.036*s],[leaf-.113,1.054,.079*s],.022,0xb3aba2);
       root.beam('rail',[leaf-.112,1.054,.081*s],[leaf-.269,1.054,.081*s],.016,0xdbdcd2)
    }
    for(let y of [.205,1.068,2.018])root.beam('rail',[.015,y,.03],[.015,y+.11,.03],.015,0x918779)
 });
 root.out.doors.push({pivot,angle:-1.546,size:[leaf,h,.076],offset:[.5*leaf,.5*h,0],label});
 for(let x of [l-.023,r+.023])box('honey',-half-.064,Ground+h*.5,-x,.432,h+.147,.105,0x875232);
 box('honey',-half-.066,Ground+h+.05,-u,.432,.103,w+.169,0x875232);
 box('trim',-half-.087,Ground+.003,-u,.494,.014,w+.125,0x97877a);
 // The latch is inset on the inner face of a 300 mm wall.
 const cap=Ground+h+.079;
 block('plaster',-half-.319,-r,-half+.098,-l,cap,7.95,0xf1e8da,true);
 block('auburn',-half+.082,-r,-half+.123,-l,cap,4.301,0xe5b079);
 const a=94.54+l,b=94.54+r;
 root.block('marble',a,84.176,b,84.521,.025,Ground,0xe7e3d9,true);
 return {l,r}
}

// Individual row badges and the edge of the timber arm cap are visible
// from along the aisle. Keep both in the same batch as the other chair trim.
export function edgeOfRow(k,x,y,z,row,dir,color){
 const x0=x+dir*.031;
 k.shape('seatBase','cube',[x,y+.407,z+.007],[.054,.387,.388],0x252b31);
 k.shape('fabric','cube',[x+dir*.026,y+.406,z+.013],[.011,.319,.341],color);
 k.shape('honey','cube',[x,y+.641,z+.017],[.079,.039,.407],0xc3803e);
 for(let h of [.29,.515]){
   k.beam('trim',[x0,y+h,z-.18],[x0+dir*.006,y+h,z-.18],.008,0xafaa9f,1,8)
 }
 k.shape('trim','cube',[x0+dir*.005,y+.478,z+.093],[.015,.037,.065],0x957442);
 const t=k.materials.sticker('排号 '+row,86,48,(c,w,h)=>{
   c.fillStyle='#332721';c.fillRect(0,0,w,h);
   c.fillStyle='#d7bc80';c.font='bold 39px Arial';c.textAlign='center';c.textBaseline='middle';
   c.fillText((row<10?'0':'')+row,.5*w,.5*h+1)
 });
 const X=x0+dir*.013,z1=z+.093+dir*.03,z2=z+.093-dir*.03;
 k.face('sign',[X,y+.461,z1],[X,y+.461,z2],[X,y+.495,z2],[X,y+.495,z1],0xffebba,t)
}

