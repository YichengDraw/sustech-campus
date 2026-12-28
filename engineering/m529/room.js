// The camera fit uses the centre of the teaching screen as x=0.
// Engineering wing origins and the location within the fifth floor are estimates.
import {axes} from '../../academic/frame.js';
import {level} from '../frame.js';
export const X=5.093,Z=51.984,Y=level(5)+.014;
export const L=4.52,R=4.622,D=13.755,W=L+R,ext=10.5-X;
export const H=Y+3.361,U=H+.164;
export const screen={x:0,z:.141,y:Y+2.081,w:4.331,h:2.504};
export const desk={x:-.115,z:2.226,end:8.927,w:2.344,y:Y+.739,first:2.663,step:.773};
export const podium={x:-2.699,z:1.458,w:.963,h:1.182};
export const room=axes('m529','工学院北楼 529 会议室',X,Z,0,0,W,D);
export const bounds=[X-L-.194,Z-.161,10.58,Z+D+.162];
export const doors=[52.98-Z,64.72-Z];
export const palette={ivory:0xd8d4ca,warm:0xb5a692,cold:0xbec2c3,black:0x22262c,dark:0x353943,chrome:0xc5c8cb,red:0x5d322d};
export const circuit={key:'mee529',name:'529 会议室',space:room,range:[-L-.15,-.13,R+.071,D+.13,Y-.021,U+.072],
 beam:H-.685,display:[0,screen.y,screen.z,screen.w,'meeScreen'],buttons:[[R-.054,Y+1.413,2.132,-Math.PI/2],[R-.054,Y+1.413,11.607,-Math.PI/2]]};
