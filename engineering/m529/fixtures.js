import {Y,H,R,room,palette as c} from './room.js';
import {TAU,PI} from '../../science/kit.js';
function clock(k,group,atlas,actions){
 const K=k.root,{T}=K;
 const x=3.038,y=Y+2.476;
 k.beam('trim',[x,y,.009],[x,y,.067],.151,0xdddbd5,1,40);
 k.beam('inside',[x,y,.067],[x,y,.071],.142,0xf1f0e7,1,40);
 const r=.135,z=.0715;
 k.face('meePrint',[x-r,y-r,z],[x+r,y-r,z],[x+r,y+r,z],[x-r,y+r,z],0xffffff,atlas.time);
 const hands=[];
 for(const [length,w,color]of [[.073,.006,0x202226],[.102,.0036,0x151b22],[.119,.0015,0xa52721]]){
    const o=new T.Group();o.position.fromArray(room.v(x,y,.075+.002*hands.length));
    group.add(o);hands.push(o);
    K.under(o,()=>K.box('inside',0,length*.44,0,w,length*1.12,.001,color))
 }
 k.beam('inside',[x,y,.078],[x,y,.083],.005,0x9e5958,1,12);
 let last=-1;
 const update=()=>{
    const hour=k.climate?.hour??12,second=Math.floor(3600*hour);
    if(last===second)return;last=second;
    const f=second/43200;
    hands[0].rotation.z=-TAU*f;
    hands[1].rotation.z=-TAU*((f*12)%1);
    hands[2].rotation.z=-TAU*((f*720)%1)
 };
 update();actions.push(update)
}
function wallCamera(k,u){
 const y=Y+2.497;
 k.box('seatBase',u,y-.102,.145,.219,.022,.237,0x25283b);
 k.box('seatBase',u,y-.076,.074,.131,.101,.023,c.black);
 k.beam('inside',[u,y-.094,.191],[u,y-.061,.191],.089,c.black,1,12);
 k.beam('meeChrome',[u,y-.061,.191],[u,y-.055,.191],.08,0x878889,1,12);
 k.beam('seatBase',[u,y,.146],[u,y,.239],.064,c.dark,1,18);
 k.beam('inside',[u,y,.239],[u,y,.263],.058,0x10151b,1,18);
 k.beam('seatBase',[u,y,.263],[u,y,.272],.039,0x153049,1,18);
 for(let s of [-1,1])k.box('trim',u+s*.066,y-.012,.182,.022,.087,.1,0x404249);
 const cable=[[u-.034,y-.086,.164],[u-.111,y-.166,.114],[u-.081,y-.19,.087],[u-.052,y-.154,.036]];
 for(let j=1;j<cable.length;j++)k.beam('inside',cable[j-1],cable[j],.004,0x212127,1,6)
}
function speaker(k,x){
 const h=Y+3.129;
 k.box('seatBase',x,h,.075,.081,.122,.094,0x282a32);
 k.shape('inside','box',[x,h,.164],[.189,.248,.134],c.black,0,.198);
 k.shape('seatBase','box',[x,h-.015,.227],[.164,.219,.014],0x101316,0,.198);
 k.shape('forumNet','box',[x,h-.015,.236],[.151,.214,.009],0x8f9194,0,.198);
 k.box('trim',x,h-.106,.22,.025,.008,.008,0xb6bfc1)
}
export function fittings(k,root,atlas,actions){
 clock(k,root,atlas,actions);
 for(let x of [-2.468,2.468])wallCamera(k,x);
 for(let x of [-3.381,4.377])speaker(k,x);
 const wall=k.axis(R,0,R,12);
 wall.side('meePrint',3.303,7.826,Y+2.128,Y+3.074,.018,0xffffff,atlas.identity);
 for(let u of [1.912,3.807])for(let j=-1;j<=1;j++){
    const x=u+j*.087;
    k.box('inside',x,Y+.262,.031,.082,.084,.052,0xdddcd4);
    for(let r of [-1,1])k.box('inside',x+r*.014,Y+.26,.06,.006,.014,.005,0x333334)
 }
 for(let j=0;j<3;j++){
    const z=3.783+3.044*j;
    wall.box('trim',z,Y+.255,.008,.224,.076,.014,0xe9e4de)
 }
}
