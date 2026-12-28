// E3153. The panel pitch and centre lines are fitted to camp3 and talk6.
// The smaller front riser and two side banks follow talk3.
import {PI,rand} from '../kit.js';
import {Y} from './frame.js';
const pitch=1.153,step=.556,w=4.749,rise=.138;
const banks=[[-4.176,-3.064,2],[-2.224,2.224,8],[3.064,4.176,2]];
const isles=[[-3.064,-2.224],[2.224,3.064]];
const rows=Array.from({length:8},(_,i)=>({z:4.538+i*pitch-(i?.151:0),y:Y+.012+Math.max(0,i-1)*rise+(i?.023:0)}));
const shell=0x303439;
function rake(k){
 const {block,collision,box,ramp}=k;
 const front=rows[0],last=rows.at(-1),tail=last.z+pitch*.52;
 block('essLaminate',-w,.078,w,tail,Y-.002,front.y,0xf8ce98,true);
 block('essLaminate',-w,tail,w,15.791,Y-.003,last.y,0xefc390,true);
 for(let i=0;i<23;i++)box('inside',0,front.y+.001,.487+i*.197,2*w,.002,.003,0xba8c58);
 for(const [l,r]of isles){
   const x=(l+r)*.5;
   for(let j=1;j<rows.length;j++){
      const a=rows[j-1],b=rows[j];
      ramp(x,a.z,x,b.z,r-l+.004,a.y+.016,b.y+.016)
   }
   collision(x,(last.y+Y)*.5,(tail+last.z)*.5,r-l,last.y-Y,tail-last.z+.006)
 }
 for(let [i,{z,y}]of rows.entries()){
   const a=z-pitch*.48,b=z+pitch*.52;
   if(i){
     block('essLaminate',-w,a,w,b,Y-.002,y,0xf1c795);
     for(let [l,r] of banks){
         if(l<-4)l=-w;if(r>4)r=w;
         collision((l+r)*.5,(y+Y)*.5,(a+b)*.5,r-l,y-Y,b-a+.002)
     }
     box('trim',0,y+.001,a+.019,2*w-.016,.004,.036,0xa48965);
     for(let [l,r]of isles){
        box('seatBase',(l+r)*.5,y+.003,a+.058,r-l,.004,.023,0x735840);
        if(i>1){
          box('seatBase',l+.154,y-.073,a-.003,.151,.036,.011,0x634735);
          box('beacon',l+.154,y-.073,a-.011,.115,.015,.007,0xffd99e)
        }
     }
   }
   for(const [l,r]of banks){
      const mid=(l+r)/2;
      collision(mid,y+.293,z-.009,r-l-.015,.563,.438);
      collision(mid,y+.764,z+.223,r-l-.015,.727,.171);
      k.floor('shadow',l-.23,z-.581,r+.23,z+.579,y+.005,0x201914,r-l+.46,1.16,0,0)
   }
 }
}
function leg(k,x,y,z,side,oak){
 const {shape,beam,box}=k;
 shape('seatBase','cube',[x,y+.026,z+.039],[.103,.038,.369],0x282927);
 shape('seatBase','cube',[x,y+.289,z+.047],[.061,.545,.092],0x414341,0,.177);
 shape('seatBase','cushion',[x,y+.534,z-.001],[.066,.218,.403],0x282b2b);
 shape('essLacquer','cushion',[x,y+.657,z-.006],[.073,.038,.402],oak);
 if(side){
   const a=x+side*.037;
   shape('essVelvet','cushion',[a,y+.435,z+.019],[.035,.298,.348],0x3f8988);
   box('honey',a+side*.021,y+.443,z+.023,.015,.334,.366,0xc4794f);
   for(let t of [-1,1])for(let i of [-1,1])
     beam('trim',[a+side*.029,y+.438+t*.142,z+.021+i*.157],[a+side*.032,y+.438+t*.142,z+.021+i*.157],.007,0x949492,1,6)
 }
 beam('trim',[x,y+.647,z-.204],[x,y+.647,z-.213],.03,0x6d726b,1,9);
 beam('seatBase',[x,y+.647,z-.214],[x,y+.647,z-.218],.018,0x273037,1,9)
}
export function rakedSeats(k,atlas){
 rake(k);
 const {shape,face,box,beam}=k;
 const randc=rand(19224),a=.108,sa=Math.sin(a),ca=Math.cos(a);
 let n=0;
 for(let [i,{z,y}] of rows.entries()){
   let serial=0;
   for(const [l,r,count]of banks){
     const bank={row:i,name:'E3153'};
     for(let j=0;j<=count;j++)leg(k,l+j*step,y,z,j===0?-1:j===count?1:0,k.tint(0xe29b5e,.932+randc()*.122));
     for(let j=0;j<count;j++){
        const x=l+(j+.5)*step,cloth=k.tint(0x449dae,.894+.155*randc());
        const oak=k.tint(0xb56431,.871+.127*randc());
        shape('seatBase','cube',[x,y+.35,z],[.432,.065,.371],shell);
        shape('seatBase','cube',[x,y+.336,z+.193],[.447,.211,.064],shell);
        shape('essVelvet','cushion',[x,y+.433,z-.018],[.488,.161,.469],cloth);
        shape('essVelvet','cushion',[x,y+.736,z+.233],[.487,.154,.754],cloth,0,PI*.5+a);
        shape('essLacquer','cushion',[x,y+.724,z+.309],[.464,.046,.685],oak,0,PI*.5+a);
        for(let j of [-1,1]){
           // The slightly pronounced side rolls and short welt line read
           // from the side aisle, where the real covers bend around the shell.
           const px=x+j*.184;
           shape('essVelvet','cushion',[px,y+.761,z+.169],[.096,.067,.659],cloth,0,PI*.5+a);
           beam('essVelvet',[px-j*.046,y+.554,z+.128],[px-j*.046,y+1.045,z+.181],.0026,k.tint(cloth,.748),1,5)
        }
        for(let h of [.071,.133])beam('essVelvet',[x-.136,y+.759+h,z+.154+sa*h],[x+.136,y+.759+h,z+.154+sa*h],.0027,k.tint(cloth,.699),1,5);
        const p=(u,h)=>[x+u,y+.724+h*ca-.026*sa,z+.309+h*sa+.026*ca];
        face('essBadge',p(-.047,.148),p(.047,.148),p(.047,.188),p(-.047,.188),0xffffff,atlas.serial[n]);
        const tablet=i>0&&((n*47+19)%13===1||(i===2&&j===0&&count===8));
        if(tablet){
           shape('seatBase','cushion',[x+.035,y+.745,z-.326],[.362,.027,.267],0x383e43);
           shape('seatBase','cube',[x+.229,y+.718,z-.238],[.037,.068,.121],0x222629);
           beam('trim',[x+.251,y+.655,z-.178],[x+.23,y+.717,z-.231],.019,0x737775,1,10);
           if(n%2===1)face('essBadge',[x-.058,y+.76,z-.211],[x+.126,y+.76,z-.211],[x+.126,y+.76,z-.432],[x-.058,y+.76,z-.432],0xffffff,atlas.writing)
        }
        k.seat(x,y+.499,z,0,'E3153 报告厅第'+(i+1)+'排 '+(++serial)+' 座');
        const seat=k.out.seating.at(-1);
        seat.rowBank=bank;seat.rowIndex=j;
        seat.posture={floorY:k.elevation+y};
        if(tablet){
           seat.essStationery=n%2===1;
           Object.assign(seat.posture,{kneeY:k.elevation+y+.7315,deskY:k.elevation+y+.7585,deskEdge:.1925});
           seat.desktop={top:.2595,reach:.326}
        }
        seat.essWeight=i===7?0:(i===0?.66:1.23)*(j===0||j===count-1?.84:1);
        n++
     }
   }
 }
}
