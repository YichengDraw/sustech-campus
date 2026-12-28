import {point,relative,H} from '../../src/base.js';
// Axis from the south end of the bridge (OSM 533170950) to the change of bearing on 1360544286.
export const az=Math.atan2(176.508-110.664,361.211-306.977);
export const [cx,cz]=point(110.664,306.977,az,0,61.8);
export const xy=(u,v)=>point(cx,cz,az,u,v);
export const uv=(x,z)=>relative(cx,cz,az,x,z);
export const floorPt=(u,v,h=0)=>{let [x,z]=xy(u,v);return [x,H(x,z)+h,z]};
export const plinth=8.11;
