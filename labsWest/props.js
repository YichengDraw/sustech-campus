import {scooters} from './scooters.js';
import {objects} from '../academic/objects.js';
import {A,B,C,D,G,tiers,oriented} from './frame.js';
const letters=(a,t,x,y,size,w,font,fill,weight)=>{
 a.fillStyle=fill;a.textAlign='center';a.textBaseline='middle';a.font=weight+' '+size+'px '+font;a.fillText(t,x,y,w)
};
export const reading=[
 [A,49.684,44.282,50.32,44.506,-.184,'结构与光','#214f54','中庭笔记'],
 [B,46.313,13.311,45.705,13.118,.118,'科学沟通','#9a573b','交流札记'],
 [C,56.15,26.815,55.998,26.061,.481,'自然札记','#4b674d','校园植物'],
 [D,56.17,26.11,56,26.791,.246,'图论入门','#384e78','数学讲义']
];
export function amenities(K){
 const {book,tumbler}=objects(K,{letters}),h=G+.497;
 K.out.loose.name='科研组团 · 讲义与保温杯';
 for(let [t,x,z,u,v,turn,txt,c,subtitle] of reading){
   let J=oriented(K,t);
   book(J,x,h,z,turn,txt,c,subtitle);
   tumbler(J,u,h,v,t===A?0x9fa89e:0xa2a7ad)
 }
 // Keep the rideable bikes in gaps along the front edge of the parked mopeds.
 // Face the handlebars toward the paving, with two racks alongside the small cart.
 K.out.bikeBays=[];
 const racks=[
   [81.064,2.431,.051,2],[81.164,6.556,-.037,5],[81.25,7.171,.033,1],
   [81.117,8.76,.016,0],[82.683,12.13,-.126,4],[82.655,12.94,.088,6],[82.701,13.83,-.065,2],
   [83.437,21.259,-.19,3],[83.31,22.076,.021,1],
   [83.128,23.441,-.053,6],[83.211,24.184,.111,0],[83.119,28.19,-.114,4],
   [82.783,29.006,.031,3],[82.654,30.174,-.155,1],[82.868,36.296,.034,6],
   [80.162,37.967,-.121,2],[80.119,38.779,.104,0],[79.562,41.697,-.093,4],[79.481,42.539,.09,1]
 ];
 for(const [x,z,a,t] of racks){
   const [X,Z]=B.p(x,z);
   const base=z>B.d?K.Y(X,Z)+.067:x>82?K.Y(X,Z)+.132:G+.014;
   K.out.bikeBays.push({x:X,z:Z,y:K.elevation+base,a:B.a-Math.PI*.5+a,t})
 }
 // Western side of Lecture Hall 1. Keep both open colonnades and the west entrance clear.
 for(let i=0;i<13;i++){
   let z=46.371+i*.963+(i>6?.993:0),u=z<50.86?91.23-(z-27.21)*.01987:90.76+(z-50.86)*.15764;
   let [x,v]=A.p(u-1.613+.086*Math.sin(2.15*i),z);
   K.out.bikeBays.push({x,z:v,y:K.elevation+K.Y(x,v)+.101,a:A.a+Math.PI*.5+.193*Math.cos(i*2.411),t:[0,0,0,1,3,0,0,2,0,0,4,0,0][i]})
 }
 let J=oriented(K,B);
 scooters(J);
 for(let z of [4.712,26.37,32.032]){
    for(let r of [1,-1])J.box('trim',78.525,G+.277,z+r*1.617,.066,.566,.066,0x989a97);
    J.box('trim',78.525,G+.545,z,.062,.067,3.329,0x9ba7a3,0,true)
 }
}
