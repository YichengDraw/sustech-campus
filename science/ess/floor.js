import {Y,H,W,E,board,hall,small,shafts,shaftX,opening,upperFlight,tiledBlock,grey,metal,ink} from './frame.js';
import {wingSection} from './irradiance.js';
import {textile,duct,vent,ceiling} from './fittings.js';
import {exhibition} from './exhibit.js';
import {lectureHall} from './theatre.js';
import {seminarRooms} from './meetings.js';
import {badges} from './desks.js';
import {PI} from '../kit.js';
const top=H+.012;
function panelRun(k,f,pitch,col=0xd1a270){
 const bays=Math.max(1,Math.round(f.L/pitch));
 for(let i=0;i<bays;i++){
    const x=(i+.5)*f.L/bays;
    f.box('panel',x,Y+1.154,.067,1.097,2.317,.087,col);
    f.box('trim',x+.426,Y+1.023,.142,.061,.162,.069,0xb9b9ae);
    f.box('trim',x+.364,Y+1.061,.185,.179,.031,.03,metal);
    f.box('trim',x+.78,Y+1.498,.056,.28,.105,.036,0x626e70);
    f.box('trim',x,Y+.119,.122,1.063,.174,.025,0x999388)
 }
}
function court(K,x,z,u,v,step=1.58,height=top){
 const f=K.axis(x,z,u,v),n=Math.round(f.L/step),d=f.L/n;
 K.pane?.(f,0,f.L,Y+.087,height,.026,{face:-1,bays:n,stile:.067,bar:.068,bars:[Y+1.05,Y+2.45],
    cover:.73,lip:.184,efficiency:x===W?.446:.591});
 f.side('window',0,f.L,Y+.087,height,.026,0x9ea9aa);
 f.solid(f.L*.5,(Y+height)/2,0,f.L,height-Y,.073);
 for(let i=0;i<=n;i++){
    f.box('steel',i*d,(Y+height)/2,0,.063,height-Y,.151,0x404d4d);
    if(i%5===0&&i>0&&i<n-1)f.box('plaster',i*d,(Y+height)/2,-.023,.449,height-Y,.438,0xebebe4)
 }
 for(let h of [.094,1.05,2.45])f.box('steel',f.L/2,Y+h,.03,f.L,.064,.119,0x495758);
 f.box('trim',f.L/2,Y+1.17,.112,f.L,.03,.072,metal)
}
function perimeter(K,tools,atlas){
 const {box,block,axis}=K;
 tiledBlock(K,'inside',[W-.172,60.64,E+.011,132.62],[opening,...shafts],Y-.014,Y-.002,0xeceae4,false,'essTile');
 const wall=(x,z,u,v)=>block('plaster',x,z,u,v,Y-.012,top+.296,grey,true);
 function ceilingTile(x,z,u,v,h=top){block('plaster',x,z,u,v,h,h+.202,0xefece7,true)}
 // Atrium and gallery. Openable doors connect to the three documented public rooms.
 wall(W-.151,60.518,E+.124,61.418);wall(W-.156,132.271,E+.12,132.703);
 court(K,W,132.285,W,60.951,1.474);
 ceilingTile(W,61.339,100.36,84.212);
 ceilingTile(100.34,67.692,E,70.734);
 ceilingTile(100.34,77.89,E,84.202);
 ceilingTile(W,84.302,96.128,100.342);
 ceilingTile(105.76,84.3,E,100.342);
 ceilingTile(W,100.311,E,132.416);
 // Riser storage and service doors behind the lecture theatre, plus the
 // passenger lift shown in the ground-floor Grubbs event diagram.
 wall(105.805,84.418,E+.093,100.348);
 wall(97.348,104.311,E+.114,119.728);
 wall(97.348,125.043,E+.114,132.607);
 wall(100.028,119.706,E+.136,125.063);
 wall(97.354,shafts[0][3],100.028,shafts[1][1]);
 panelRun(K,axis(97.348,104.47,97.348,119.271),3.45);
 panelRun(K,axis(97.348,125.178,97.348,132.231),3.6);
 panelRun(K,axis(112.542,104.311,97.706,104.311),4.6);
 court(K,E,67.743,E,70.616,1.43);
 court(K,E,77.895,E,84.418,1.594);
 court(K,E,100.319,E,104.313,1.991);
 // Overlap the two end walls with the reveal so that adjacent screen casings
 // remain concealed from the public side.
 wall(100.26,61.416,100.441,67.744);
 wall(100.285,70.664,100.419,77.945);
 for(let [a,b] of [[61.4,67.739],[70.66,77.903]])for(let s of [a,b]){
    box('trim',100.28,Y+.111,s,.046,.222,.097,0x918f83)
 }
 // Long silver skirting interrupted by room thresholds and lift leaves.
 for(let [x,z,u,v]of [[97.317,104.37,97.317,119.669],[97.317,125.05,97.317,132.244],[W+.167,132.239,97.317,132.239],[W+.036,61.429,100.282,61.429],
    [100.237,61.446,100.237,67.646],[100.261,70.681,100.261,77.943],[96.116,84.456,96.116,100.197]]){
    const t=axis(x,z,u,v);t.box('trim',t.L*.5,Y+.086,0,t.L,.172,.031,0x948f84)
 }
 // A column line coincident with the existing façade bays.
 for(let [x,z] of [[96.175,64.137],[96.177,75.175],[96.11,92.747],[96.082,100.18],[96.261,111.615],[96.281,128.545]]){
    box('plaster',x,Y+1.82,z,.487,3.694,.473,grey,0,true);
    box('trim',x,Y+.092,z,.508,.174,.493,0x908f87)
 }
 for(let [z,xs]of [[63.74,[92.3,98.685]],[66.337,[92.3,98.685]],[69.193,[92.3,96.392,101.443,104.201,107.384,110.372]],
    [72.34,[92.3,95.373,98.697]],[75.07,[92.27,94.783,98.665]],[78.28,[92.26,95.173,98.643]],
    [79.303,[102.646,106.034,109.689]],[82.587,[92.293,95.297,98.692,102.631,106.074,109.72]],
    [101.33,[91.907,94.638,98.364,102.695,106.651,110.229]],[103.515,[98.367,102.689,106.69,110.246]]]){
    for(let x of xs)ceiling(K,x,top,z,.07)
 }
 for(let x of [91.72,94.784])for(let z=85.861;z<131.28;z+=2.882)if(z<99.8||z>102.3)ceiling(K,x,top,z,.066);
 for(let z of [65.586,81.182,89.587,96.173,109.944,118.955,128.044]){
    duct(K,93.25,top,z,.112,3.687);
    vent(K,95.231,top,z+.658,.551,.421)
 }
 // The official forum photographs show a dropped cove and flush downlights.
 for(let [a,b] of [[62.149,67.115],[84.675,100.136],[104.34,131.79]]){
    box('plaster',W+.533,top-.216,(a+b)/2,1.041,.433,b-a,grey);
    box('trim',W+1.055,top-.282,(a+b)/2,.052,.198,b-a,0xc9c5b9);
    box('glow',W+1.093,top-.162,(a+b)/2,.062,.04,b-a-.13,0xffede1)
 }
 for(let [x,z,height] of [[91.432,62.39,1.814],[91.266,94.298,1.67],[91.581,130.713,1.858],[111.541,103.287,1.75],[111.679,78.876,1.494]])tools.consolePlant(x,z,height,Y,1.086);
 atlas.sign(axis(97.258,119.113,97.258,125.404),3.222,Y+3.226,.067,2.482,'理学院    3F','EARTH AND SPACE SCIENCES');
 atlas.sign(axis(97.294,110.872,97.294,115.871),2.229,Y+1.836,.082,1.932,'↑  E3153  ·  E3152','AUDITORIUM   /   MEETING ROOM');
 atlas.sign(axis(96.109,94.258,96.109,98.872),1.714,Y+2.287,.036,2.091,'↑  地空系学术论坛','LECTURES   /   POSTERS');
 atlas.sign(axis(100.213,72.903,100.213,77.912),3.866,Y+2.309,.062,1.869,'←  E3147  ·  E3152','MEETING ROOMS');
 atlas.sign(axis(100.2,61.868,100.2,67.792),3.844,Y+1.812,.062,2.198,'地球与空间科学系','EARTH AND SPACE SCIENCES');
 atlas.sign(axis(99.955,80.745,99.955,84.093),1.505,6.154,.016,1.705,'↑    3F   地空系','EARTH AND SPACE SCIENCES');
 atlas.sign(axis(90.657,61.403,97.009,61.403),3.489,Y+2.113,.04,2.712,'南方科技大学 理学院','COLLEGE OF SCIENCE');
}
export function earthWing(K,art,tools,ink,actions){
 const atlas=textile(K);atlas.print=badges(K);
 upperFlight(K,tools);
 // Stacked areas use real ground position and landing height. Inactive seats
 // remain in physics, with their drawing cost limited to the room level.
 wingSection(K,'地空系 · 三层外廊',[W,60.51,E,132.78],Y-.365,H+.32,41,()=>{
    perimeter(K,tools,atlas);
    exhibition(K)
 });
 const roomCircuits=[...lectureHall(K,tools,atlas,actions),...seminarRooms(K,tools,atlas,actions)];
 K.spawn('理学院 · 地空系墙报展廊',[91.822,Y+1.642,93.501],[93.663,Y+1.484,89.762],
   '位于理学院三层。走近墙报可读图解，往北转入报告厅，乘南侧电梯可到一楼。','室内');
 return roomCircuits
}
