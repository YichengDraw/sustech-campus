import {Y,X,Z,W,ext,alcove,steel} from './space.js';
// Overhead hydraulic closer. One arm is fixed to the jamb, the other
// pivots with the hinged leaf. Solve their shared elbow every time it moves.
function hydraulic(K,parent,pivot,a,s,body,top,actions){
 const {T}=K;
 const h=new T.Group();
 h.position.copy(pivot.position);h.position.y=Y+top-.048;h.rotation.y=a;
 parent.add(h);
 const link=()=>{
    const g=new T.Group();h.add(g);
    K.under(g,()=>K.box('trim',.5,0,0,1,.019,.025,0xa2a09b));
    return (x,z,u,v)=>{
       g.position.set(x,0,z);
       g.scale.x=Math.hypot(u-x,v-z);g.rotation.y=-Math.atan2(v-z,u-x)
    }
 };
 const A=link(),B=link();
 const joint=new T.Group();h.add(joint);
 K.under(joint,()=>K.shape('seatBase','cyl1',[0,0,0],[.018,.039,.018],0x525154));
 const c=-s*.324,b=-.126,u=-s*.519,v=-.127,L=.356,M=.357;
 K.under(h,()=>K.box('trim',u,.032,v,.081,.085,.052,steel));
 let cache=null;
 function tick(){
   const yaw=pivot.rotation.y-a;
   if(cache===yaw)return;
   cache=yaw;
   const x=Math.cos(yaw)*c+Math.sin(yaw)*b,z=-Math.sin(yaw)*c+Math.cos(yaw)*b;
   const d=Math.hypot(u-x,v-z),dx=(u-x)/d,dz=(v-z)/d;
   const p=.5*(L*L-M*M+d*d)/d,r=Math.sqrt(Math.max(0,L*L-p*p));
   const i=x+dx*p-s*dz*r,j=z+dz*p+s*dx*r;
   joint.position.set(i,0,j);A(x,z,i,j);B(i,j,u,v)
 }
 tick();actions.push(tick)
}
function woodDoors(K,f,name,w,top,metal,actions,motion){
 const wood=metal?0xb48345:0x93816f,inset=metal?0xd6ac63:0x9f8e7b;
 const middle=f.L*.5;
 for(const a of [-1,1])f.box('honey',middle+a*(w*.5-.025),Y+top*.5,0,.086,top+.042,.206,wood);
 f.box('honey',middle,Y+top+.021,0,w+.025,.083,.206,wood);
 f.box('trim',middle,Y+.008,0,w-.027,.014,.183,0xaaa59f);
 const pivotDistance=w*.5-.062,width=(w-.13)/(metal?2:1);
 for(const sign of (metal?[-1,1]:[-1])){
   const pivot=new K.T.Group();pivot.name=name+(metal?(sign===1?'右扇':'左扇'):'门');
   pivot.position.fromArray(f.at(middle+sign*pivotDistance,Y+.013,0));
   pivot.rotation.y=f.a;K.group.add(pivot);
   const mid=-sign*width*.5,a=-sign*(width-.093),height=top-.029;
   K.under(pivot,()=>{
      K.box('honey',mid,height*.5,0,width-.002,height,.074,inset);
      for(const side of [-1,1]){
         K.box('inside',mid,height*.5,.039*side,width-.046,height-.061,.005,metal?0xdfae4f:0xc2a384);
         K.box('trim',a,1.026,side*.05,.058,.139,.016,0x807d74);
         K.beam('trim',[a,1.05,side*.05],[a,1.05,side*.112],.018,0xbcbab4,1,12);
         K.beam('trim',[a,1.05,side*.112],[a+sign*.144,1.05,side*.114],.016,0xbebcb5,1,10);
         K.beam('seatBase',[a,.979,side*.058],[a,.979,side*.061],.012,0x554d44);
         for(const y of [.249,.996,height-.216])
          K.beam('trim',[-sign*.006,y-.062,side*.042],[-sign*.006,y+.062,side*.042],.011,steel)
      }
      if(metal){
         K.box('trim',-sign*.314,top-.139,-.097,.232,.07,.099,0xa5a19a);
         K.box('seatBase',-sign*.324,top-.091,-.126,.039,.071,.035,0x555352)
      }
   });
   if(metal)hydraulic(K,motion,pivot,f.a,sign,width,top,actions);
   K.out.doors.push({pivot,angle:sign*1.542,size:[width,height,.104],offset:[mid,height*.5,0],label:name})
 }
}
export function entries(K,k,notice,actions){
 const links=new K.T.Group();links.name='804 · 门顶连杆';K.group.add(links);
 const side=(x,z)=>k.axis(x,z+1.4,x,z-1.4);
 const small=side(ext,2.475),outer=side(ext,-2.223),inner=side(alcove+.084,-1.465);
 woodDoors(K,small,'804 会议室侧门',1.068,2.109,false,actions,links);
 woodDoors(K,outer,'804 会议室前室',2.012,2.408,true,actions,links);
 woodDoors(K,inner,'804 会议室双扇门',1.981,2.406,true,actions,links);
 notice.place(small,1.4,Y+2.426,1.084,.249,'804  会议室','MEETING ROOM',4);
 notice.place(outer,1.4,Y+2.682,1.313,.276,'804  环境科学与工程学院','ENVIRONMENTAL SCIENCE AND ENGINEERING',0);
 notice.place(k.axis(alcove+.084,-2.865,alcove+.084,-.065),1.4,Y+2.622,.43,.133,'安全出口','EXIT',4,.126);
 return links
}
