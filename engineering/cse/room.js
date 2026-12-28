// 443B has a west-facing return in this reconstruction. The room number and 
// furniture come from department photographs. The aperture match is an estimate.
import {axes} from '../../academic/frame.js';
import {level} from '../frame.js';
export const X=10.424,Z=183.164,Y=level(4)+.013;
export const W=6.004,R=W*.5,D=10.112,H=Y+3.294;
export const room=axes('cse','工学院南楼 443B 会议室',X,Z,90,0,W,D);
export const bounds=[.226,179.825,10.682,189.93];
export const win={x:183.3085-Z,width:4.18};
export const doors=[{z:2.034,w:1.518,h:2.386},{z:9.288,w:1.089,h:2.321}];
export const screen={x:.332,y:Y+2.021,z:.169,w:2.887,h:2.199};
export const table={x:.041,z:2.965,end:8.365,w:1.981,y:Y+.742};
export const lectern={x:-1.761,z:1.946,h:1.083};
export const circuit={key:'cse443',name:'443B 会议室',space:room,
 range:[-R-.046,-.031,R+.013,D+.05,Y-.017,H+.011],beam:H-.583,
 display:[screen.x,screen.y,screen.z,screen.w,'cseScreen'],
 buttons:[[R-.017,Y+1.352,3.113,-Math.PI/2],[R-.017,Y+1.352,8.377,-Math.PI/2]]};
export const colors={wall:0xf4f0e8,charcoal:0x292b31,ink:0x22252b,oak:0xe5c599,
  maple:0xe9d1aa,silver:0xc7c9ce,iron:0x9fa19f,tan:0xc0b293,mat:0x474544};

