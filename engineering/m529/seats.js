import {PI,TAU,rand} from '../../science/kit.js';
import {desk,Y,palette as c} from './room.js';

const gel=0x212431,leather=0x272930,arm=0x20232c;
function base(k,x,z,a){
 const ca=Math.cos(a),sa=Math.sin(a);
 const p=(u,h,v)=>[x+ca*u-sa*v,Y+h,z+sa*u+ca*v];
 const add=(id,shape,pos,d,col,angle=0,pitch=0,roll=0)=>k.shape(id,shape,p(...pos),d,col,angle-a,pitch,roll);
 const box=(pos,d,col,id='seatBase',pitch=0)=>add(id,'box',pos,d,col,0,pitch);
 const rod=(A,B,r=.012,col=c.chrome,id='meeChrome')=>k.beam(id,p(...A),p(...B),r,col);
 const line=(path,r,col,id)=>{for(let i=1;i<path.length;i++)rod(path[i-1],path[i],r,col,id)};
 const hit=(pos,d)=>k.collision(...p(...pos),...d,-a);
 return {p,add,box,rod,line,hit}
}
function castorSeat(k,x,z,a){
 const {p,add,box,rod,line,hit}=base(k,x,z,a);
 // Five spokes with paired black wheels and a lifting column.
 rod([0,.076,0],[0,.358,0],.035);
 rod([0,.229,0],[0,.374,0],.047,0x303236,'seatBase');
 box([0,.329,.065],[.16,.027,.223],0x202225);
 for(let i=0;i<5;i++){
    const t=i*TAU/5+.0923,s=Math.sin(t),v=Math.cos(t);
    const px=.279*s,pz=.279*v;
    add('meeChrome','box',[px*.53,.102,pz*.53],[.034,.023,.272],c.chrome,t,.094);
    rod([px,.091,pz],[px,.046,pz],.011,0x878b8c);
    const u=t+.436+i*.13;
    const a=.022*Math.cos(u),b=.022*Math.sin(u);
    rod([px-a,.032,pz+b],[px+a,.032,pz-b],.032,0x171923,'seatBase')
 }
 // Curved leather sling, stitched ribs and rolled backrest rails.
 add('seatBase','cushion',[0,.424,.012],[.497,.102,.461],leather);
 box([0,.667,.238],[.468,.046,.449],0x171b24,'seatBase',-1.416);
 for(let i=0;i<7;i++){
    const h=.502+i*.061,v=.204+i*.0096;
    add('seatBase','cushion',[0,h,v],[.479,.057,.067],i%2?gel:leather,0,.08);
    add('seatBase','cushion',[0,h,v+.045],[.475,.056,.047],i%2?leather:gel,0,.08);
    rod([-.238,h-.028,v+.063],[.238,h-.028,v+.063],.002,0x131922,'seatBase')
 }
 for(let i=0;i<5;i++)add('seatBase','cushion',[0,.469,-.169+i*.076],[.459,.03,.08],leather);
 for(let s of [-1,1]){
    const u=s*.249,v=s*.262;
    line([[u,.444,-.195],[u,.372,-.204],[u,.354,-.142],[u,.365,.115],[u,.387,.178],
      [u,.452,.219],[u,.711,.263],[u,.899,.287]],.0127);
    line([[u,.386,.162],[v,.469,.089],[v,.632,-.153],[v,.66,-.164],
      [v,.672,-.121],[v,.672,.197],[u,.687,.249]],.0118);
    rod([v,.67,-.119],[v,.67,.176],.0178,arm,'seatBase');
    rod([s*.239,.421,.201],[s*.269,.421,.201],.015);
    rod([s*.238,.896,.287],[s*.259,.896,.287],.016)
 }
 rod([-.248,.897,.287],[.248,.897,.287],.022,arm,'seatBase');
 hit([0,.371,.009],[.498,.202,.458]);
 hit([0,.679,.248],[.456,.461,.089]);
 k.floor('shadow',x-.459,z-.471,x+.459,z+.471,Y+.0026,0x1d1b1e,.918,.942,0,0)
}
function foldingSeat(k,x,z,a){
 const {p,add,box,rod,line,hit}=base(k,x,z,a);
 add('fabric','cushion',[0,.429,-.002],[.467,.09,.431],0x222426);
 for(let s of [-1,1]){
    const u=.223*s;
    line([[u,.024,.218],[u,.089,.194],[u,.413,-.169],[u,.441,-.178]],.0157,0x939597,'trim');
    line([[u,.019,-.212],[u,.076,-.2],[u,.385,.172],[u,.472,.189],[u,.819,.239]],.0165,0x9b9c9c,'trim');
    for(let d of [-.209,.218])rod([u,.024,d],[u,.018,d],.022,arm,'seatBase');
    line([[u,.424,.116],[u,.64,.061],[u,.652,-.132]],.012,arm,'seatBase');
    box([u,.651,-.047],[.059,.03,.271],0x25262a)
 }
 for(let h of [.496,.821])rod([-.22,h,.181+.14*(h-.496)],[.22,h,.181+.14*(h-.496)],.015,arm,'seatBase');
 const q=(u,t)=>p(.213*u,.499+.317*t,.18+.049*t+.029*(1-u*u));
 for(let i=0;i<5;i++){
    const l=-1+.4*i,r=l+.4;
    k.face('forumNet',q(l,0),q(r,0),q(r,1),q(l,1),0x999e9f,[i,0,i+1,0,i+1,4,i,4])
 }
 box([0,.373,0],[.446,.034,.283],0x313239);
 hit([0,.409,.004],[.445,.119,.407]);
 hit([0,.651,.214],[.437,.352,.061]);
 k.floor('shadow',x-.391,z-.439,x+.391,z+.439,Y+.0026,0x1d1b1e,.782,.878,0,0)
}

export function chairs(k){
 const rng=rand(52917);
 const add=(x,z,a,row,i,bank,isDesk,edge=0)=>{
    if(isDesk)castorSeat(k,x,z,a);else foldingSeat(k,x,z,a);
    k.seat(x,Y+(isDesk?.483:.474),z,a,isDesk?'529 会议席':'529 旁听席');
    const s=k.out.seating.at(-1);
    Object.assign(s,{rowBank:bank,rowIndex:i,seat529:[row,i],edge529:edge})
 };
 const {x,w,first,step}=desk;
 for(const s of [-1,1]){
    const bank={depth:.51};
    for(let j=0;j<8;j++){
       const yaw=-s*(PI/2-.05)+.059*(rng()-.5),d=.346+.033*(rng()-.5);
       add(x+s*(w*.5+d),first+step*j,yaw,s===-1?0:1,s===-1?j:7-j,bank,true,d)
    }
 }
 add(x,desk.z-.362,PI,2,0,{depth:.49},true,.362);
 add(x,desk.end+.374,0,3,0,{depth:.49},true,.374);
 for(const [u,s,n,z0,row] of [[-4.027,-1,10,2.47,4],[-3.156,-1,9,2.778,5],[4.074,1,10,2.476,6]]){
    const bank={depth:.457};
    for(let j=0;j<n;j++){
       const yaw=-s*(PI/2-.113)+.023*(rng()-.5);
       add(u+(rng()-.5)*.031,z0+.701*j,yaw,row,s===-1?j:n-j-1,bank,false)
    }
 }
}
