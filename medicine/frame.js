import {axes,oriented} from '../academic/frame.js';
export {axes,oriented};
export const frame={x:730.5,z:-206,a:-Math.PI*9.218/180,name:'医学院'};
export const {x:X,z:Z,a:angle}=frame,C=Math.cos(angle),S=Math.sin(angle);
export const project=(u,v)=>[X+C*u+S*v,Z-S*u+C*v];
export const inverse=(x,z)=>[C*(x-X)-S*(z-Z),S*(x-X)+C*(z-Z)];
export const WORLD=28.7, Y0=.172, H=5.15;
export const floor=n=>Y0+n*H;
// The south hall spans two storeys. The circular opening spans 1F–3F.
export const platform=floor(2),skyCourt=floor(3);
export const FL=floor(1);
export const court=floor(0);
export const life=37.5-WORLD+.155;
export const A=axes('A','行政楼',24.4,8.4,21,0,46.2,49.35);
export const B=axes('B','西南实验楼',0,0,0,0,46.3,73);
export const W=axes('C','西北实验楼',-91,-106,21.8,0,95.9,75);
export const D=axes('D','教学实验楼',0,0,0,0,79.6,78.4);
export const core=axes('O','中央花园',0,0,0,0,32,32);
export const asFrame=(key,label,x,z,beta,w,d)=>axes(key,label,...inverse(x,z),beta-9.218,0,w,d);
export const points=(axis,plan)=>plan.map(p=>axis.p(...p));
export const Aplan=[[0,0],[46.2,0],[34.65,49.35],[0,49.35]];
export const Athole=[[10.55,12.65],[28.8,12.65],[28.8,36.3],[10.55,36.3]];
export const Bplan=[[-55,4],[-28.75,2],[-8.7,56],[-55,75]];
export const Wplan=[[0,24.5],[0,0],[95.9,0],[95.9,65],[65.2,75],[65.2,24.5]];
export const Dplan=[[4,-54.7],[59.8,-79.6],[73.4,-50.8],[36.2,-36.9],[40.2,-28.1],[83.2,-30.8],[84.6,-1.2],[25.6,-3.1]];
export const bodies=[
 {t:A,p:Aplan,r:[5,5.4,5.4,4.8],hole:Athole,n:7,lo:0,offset:[-.77,-.44,-.38,-.43,-.32,.26,.23,-.34,-.18]},
 {t:B,p:Bplan,r:[4.3,4.6,5.3,6.8],n:7,lo:0,offset:[-.8,-.3,-.38,1.13,1.13,1.13,-.31,-.26,-.3]},
 {t:W,p:Wplan,r:[2.2,2.2,4.1,4.4,4.2,4.4],n:9,lo:1,offset:[0,-.64,-.26,-.05,.02,.13,.34,.52,.33,.26,-.1]},
 {t:D,p:Dplan,r:[4.6,4.6,4.5,3.7,3.9,3.6,4.7,5.5],n:8,lo:1,offset:[0,-.79,-.36,-.36,-.36,.98,.98,.98,.38,.07]}
];
export const outerWall=(b,i)=>b.offset[i];
export const bandTone=0xf0f2f2,metal=0x586263,post=0x384441,ash=0x969c9d,plaster=0xf5f5f2,orange=0xe99a47,slate=0x435658,teal=0x11647a;
