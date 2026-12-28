import {section} from '../common.js';
import {Y} from './space.js';
import {CN} from '../../science/materials.js';

// The department photographs show a timber soffit, recessed strip lights,
// round grilles and suspended teal direction signs. Exact bay spacing and
// graphics here are estimated. The teaching poster is original.
function panel(k){
 const {T}=k;
 const board=document.createElement('canvas');board.width=1280;board.height=640;
 const c=board.getContext('2d');
 const rect=(x,y,w,h,q)=>{c.fillStyle=q;c.fillRect(x,y,w,h)};
 const type=(s,x,y,h,q='#fff',w=500)=>{c.font=w+' '+h+'px '+CN;c.fillStyle=q;c.fillText(s,x,y)};
 rect(0,0,1280,640,'#f7f7f0');
 rect(0,0,1280,110,'#12626e');rect(0,109,1280,6,'#bd9151');
 type('环境科学与工程学院',52,69,46,'#f5f1df',600);
 type('SCHOOL OF ENVIRONMENTAL SCIENCE AND ENGINEERING',629,66,19,'#ccedf0');
 type('一场雨过后，水去了哪里？',49,193,45,'#1d544c',650);
 type('804 课堂演示   /   雨量与地表蓄水',52,243,26,'#657e78');
 const title=['接住雨滴','留住一部分水','量一量流出的水'];
 const desc=['1 平方米的地面接住 15 毫米降雨','假设地面能留住 12 升水','其余 3 升水从边缘流走'];
 for(let j=0;j<3;j++){
    let x=50+401*j;
    rect(x,287,371,294,'#e8eeeb');
    type('0'+(j+1),x+16,341,36,'#6e918a',600);
    type(title[j],x+79,338,28,'#225f64',600);
    for(let i=0;i<15;i++){
       const y=381+Math.floor(i/5)*45,u=x+83+(i%5)*52;
       c.fillStyle=!j?'#5a94b1':i<12?'#488c78':j===2?'#3472b1':'#adb9b5';
       c.beginPath();c.moveTo(u,y-15);
       c.bezierCurveTo(u-32,y+21,u+32,y+21,u,y-15);c.fill()
    }
    type(desc[j],x+14,552,21,'#324950')
 }
 const tex=new T.CanvasTexture(board);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 const mat=k.mat.esePoster=k.mat.inside.clone();
 mat.map=tex;mat.name='环境工程 · 课堂导读';mat.onBeforeCompile=k.mat.inside.onBeforeCompile;
 mat.customProgramCacheKey=()=>'804-poster';
 const old=k.materials.dispose;k.materials.dispose=()=>{old();tex.dispose()};
 const wall=k.axis(10.5,58.25,10.5,55.012);
 wall.box('trim',1.64,Y+1.542,.125,2.108,1.087,.07,0x8b9394);
 wall.side('esePoster',.618,2.662,Y+1.033,Y+2.052,.161);
 for(let i of [-1,1])for(let j of [-1,1]){
    const x=1.64+i*.977,y=Y+1.541+j*.464;
    k.beam('trim',wall.at(x,y,.158),wall.at(x,y,.187),.014,0xc8c5b8,1,12)
 }
}
function register(k,x,y,z){
 k.beam('hall',[x,y+.039,z],[x,y,z],.181,0xe2ded7,1,24);
 k.beam('inside',[x,y,z],[x,y-.006,z],.164,0x8d8b87,1,24);
 for(let j=-9;j<=9;j++){
    const dz=j*.0164;
    k.box('trim',x,y-.014,z+dz,2*Math.sqrt(.16*.16-dz*dz),.021,.008,0xdbd9d4)
 }
}
export function corridor(k,notice){
 section(k,'804 公共走廊与导览',[10.44,41.88,16.47,79.69],Y,Y+3.924,13.838,()=>{
    const y=Y+3.622;
    for(let j=0;j<9;j++){
       const z=44.97+j*3.847;
       if(!(j%2))register(k,12.08,y,z);
       k.beam('inside',[15.198,y+.046,z],[15.198,y-.007,z],.073,0xd0cfc7,1,14);
       k.beam('trim',[15.198,y-.007,z],[15.198,y-.032,z],.052,0x9f9d93,1,14);
       k.beam('inside',[15.198,y-.032,z],[15.198,y-.043,z],.044,0xf3f1eb,1,14)
    }
    for(const z of [60.685,72.79]){
       for(let x of [12.839,14.173])k.beam('trim',[x,y+.033,z],[x,Y+2.884,z],.008,0x7b8080);
       const f=k.axis(12.163,z,14.849,z),back=k.axis(14.849,z,12.163,z);
       notice.place(f,1.343,Y+2.732,1.874,.315,'↑  804 会议室','MEETING ROOM   /   8F',0,.023);
       notice.place(back,1.343,Y+2.732,1.874,.315,'↑  电梯   ·   楼梯','ELEVATOR    /    STAIRS',0,.023)
    }
    panel(k)
 })
}
