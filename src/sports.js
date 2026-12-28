import {practiceFields} from './practiceFields.js';
import {running} from './track.js';
import {football} from './football.js';
import {T,D,PI,H,point,spawn,landmarkGroup,addBox,lightDot} from './base.js';
import {Batch,Soup} from './geom.js';
import {local,bench,bin} from './streets.js';
import {outdoorCourts,netCourt} from './tennis.js';
import {pitchFrame,frame,ink,fence} from './sportsKit.js';
import {equipHoops,outdoorBasket} from './hoops.js';
export function sports(root){
 let pitches=new Map();D.sports={pitches};
 for(let o of D.g.pitches){
   let spec=pitchFrame(o),k=o.k;
   pitches.set(k,spec);
   if(o.s==='running')running(root,spec,k==='7723515');
   if(o.s==='soccer')football(root,spec);
   if(o.s==='tennis'&&k!=='533170988'){
    const lake=o.c[1]>-600;
    spec.name=lake?'湖畔网球场':'欣园网球场';spec.width=10.97;spec.length=23.77;
    const add=k==='533171005'||k==='755562212';
    netCourt(root,spec,add?spec.name:null,{l:lake?16.93:16.71,w:lake?8.684:8.253});
   }
   if(o.s==='basketball'){
    const lake=o.c[1]>-600;
    spec.name=lake?'湖畔篮球场':'欣园篮球场';
    spec.width=15;spec.length=28;
    let spot=k==='533171003'||k==='755562221'?spec.name:null;
    outdoorBasket(root,spec,spot,lake?'lake':'north')
   }
 }
 outdoorCourts(root,pitches);practiceFields(root,pitches);
 for(let k of D.basketball)equipHoops(root,k);
 const cover=D.landmarks.find(a=>a.name==='gym')?.result?.lightPlayingBall;
 if(cover)for(const ball of D.toys)if(ball.game&&ball.mesh?.material?.name?.startsWith('ball-'))cover(ball.mesh.material)
}
