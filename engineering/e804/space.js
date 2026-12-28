// The 2022 and 2024 views share a yellow double-leaf door, a shallow
// entrance alcove and a projection wall. All y values are in campus metres
// above the engineering-wing datum. The bay within floor 8 is inferred.
import {level} from '../frame.js';
import {axes} from '../../academic/frame.js';
export const Y=level(8)+.014;
export const W=9.9,D=10.218,H=Y+3.334,plenum=Y+2.909;
export const alcove=5.272,recess=2.544;
export const X=.512,Z=56.375,ext=W+.088;
export const room=axes('ese804','工学院北楼 804 会议室',X,Z,0,0,W,D);
export const stageExtent=[X-.02,Z-3.73,X+W+.143,Z+D+.11];
export const mustard=0xeab752,frame=0x363638,porcelain=0xe8e0d4,steel=0xa4a4a0,brass=0xb09a83;
export const screen={x:7.59,z:.061,bottom:Y+1.338,top:Y+3.223,w:2.751,h:1.885};
export const rowZ=j=>3.268+1.30*j,deskY=Y+.749;
export const contact={key:'ese804',name:'804 会议室',space:room,
 range:[-.128,-2.551,W+.026,D+.017,Y-.012,Y+3.64],beam:Y+2.691,
 display:[screen.x,screen.bottom+.906,screen.z,screen.w,'eseScreen'],
 buttons:[[5.045,Y+1.371,-2.482,0],[W-.094,Y+1.314,3.286,-Math.PI/2]]};
