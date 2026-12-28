import {clamp} from '../src/base.js';
import {hillProfile} from './knoll.js';
import {courtProfile} from './terrace.js';

// Subsurface boxes stay in Rapier. For the 64 cm routing lattice the top
// of the terrace is the ground. Keep the door jambs, planting and rail clearances.
export function courtHints(S,grid){
 const {west:W,old:F,ground}=S;
 const {field,heights,step,x0,z0,nx,nz}=grid;
 const a=Math.cos(W.a),b=Math.sin(W.a),c=Math.cos(F.a),d=Math.sin(F.a);
 const ix0=Math.ceil((-110-x0)/step),ix1=Math.floor((.54-x0)/step);
 const iz0=Math.ceil((23.24-z0)/step),iz1=Math.floor((127.4-z0)/step);
 for(let j=Math.max(1,iz0);j<=Math.min(nz-2,iz1);j++){
  let z=z0+j*step,ref=nx*j;
  for(let i=Math.max(1,ix0);i<=Math.min(nx-2,ix1);i++){
   const k=ref+i;if(!field[k])continue;
   const x=x0+i*step;
   const u=(x-W.x)*a-(z-W.z)*b,v=-(x-W.x)*b-(z-W.z)*a;
   if(u< -88.5||u>-.08||v< -3.43||v>75.35)continue;
   if(u>=-35.133&&u<=-5.587&&v>=51.42&&v<=75.35){
    const [dist,y]=courtProfile((x-F.x)*c-(z-F.z)*d,(x-F.x)*d+(z-F.z)*c,u,v);
    heights[k]=Math.round(100*(F.y+y));field[k]=dist<.024?10:dist<.3?15:27;
   }else if(v>48.86 && v<=51.42 && Math.abs(u+30.825)<1.53){
    heights[k]=Math.round(100*(ground+.014+(v-48.86)*(F.y-ground-.014)/2.56));field[k]=10
   }else if(u>=-88.49&&u<=-51.54&&v>20.481&&v<51.358){
    const [dist,y]=hillProfile(u,v);
    heights[k]+=Math.round(y*100);
    field[k]=dist<.267?10:dist<.751?13:dist<1.179?18:26
   }else if((u> -81.46&&u< -51.54&&Math.abs(v-17.78)<2.9-1.758*clamp((u+71.17)/19.63,0,1))||
     (u> -51.54&&u< -19.621&&v>16.63&&v<18.94)||
     (u> -39.231&&u< -37.1&&v> -2.46&&v<33.1)||
     (u> -37.101&&u< -19.62&&v> -2.46&&v<.08)||
     (u> -51.54&&v>33.099&&v<43.67)||
     (u> -34.9&&v>43.669&&v<51.42)||
     (u> -19.62&&v<51.42)||
     (u> -5.58&&v<74.1))field[k]=10
  }
 }
}
