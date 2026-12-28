// Pack the west cores, east gallery and both open entrance tunnels into a single light grid.
// In the three shallower volumes world x advances along the atlas' vertical axis.
export const fieldCoords=`
 vec3 localSample=sciP+scN*.233+vec3(0.,.064*(1.-abs(scN.y)),0.);
 vec3 scUVW=(localSample-scBase)*scInv;
 scUVW.z*=660./380.;
 vec3 scIn=vec3(scUVW.xy,clamp(scUVW.z,.002,.998)*380./660.);
 if(sciP.y>14.945&&sciP.y<19.016&&sciP.x>.016&&sciP.x<10.728&&sciP.z>175.44&&sciP.z<192.856){
    scUVW=(localSample-vec3(-.146,14.76,175.19))/vec3(11.088,4.56,17.94);
    scIn=vec3(scUVW.x,scUVW.z,(636.+24.*clamp(scUVW.y,.021,.979))/660.);
 }else if(sciP.y>19.452&&sciP.y<23.558&&sciP.x>.016&&sciP.x<10.728&&sciP.z>50.352&&sciP.z<67.789){
    scUVW=(localSample-vec3(-.146,19.26,50.11))/vec3(11.088,4.56,17.94);
    scIn=vec3(scUVW.x,scUVW.z,(612.+24.*clamp(scUVW.y,.021,.979))/660.);
 }else if(sciP.y>32.982&&sciP.y<36.993&&sciP.x>-.036&&sciP.x<12.076&&sciP.z>49.317&&sciP.z<72.684){
    scUVW=(localSample-vec3(-.345,32.717,49.08))/vec3(12.848,4.464,23.874);
    scIn=vec3(scUVW.x,scUVW.z,(588.+24.*clamp(scUVW.y,.021,.979))/660.);
 }else if(sciP.x>29.8&&sciP.z>128.9&&sciP.z<164.98){
    scUVW=(localSample-vec3(26.5,-.8,128.9))/vec3(99.222,16.2,36.08);
    scIn=vec3(scUVW.z,scUVW.x,(380.+clamp(scUVW.y,.012,.987)*45.)/660.);
 }else if(sciP.y>41.8&&sciP.x<13.4&&sciP.z<39.99&&sciP.z>12.38){
    scUVW=(localSample-vec3(-.34,41.61,12.2))/vec3(14.08,4.34,28.29);
    scIn=vec3(scUVW.x,scUVW.z,(568.+20.*clamp(scUVW.y,.025,.975))/660.);
 }else if(sciP.x>43.514&&sciP.x<124.34&&sciP.z<21.114&&sciP.y<6.284){
    // The field boundary lies in the partition between the west teaching
    // classroom and the north hall. Constrain trilinear filtering to its slab.
    scUVW=(localSample-vec3(42.45,-.71,-1.67))/vec3(88.32,7.28,23.672);
    float east=step(86.61,sciP.x);
    scIn=vec3(scUVW.z,clamp(scUVW.x*2.-east,.004,.996),(512.+28.*(east+clamp(scUVW.y,.018,.982)))/660.);
 }else if(sciP.z<26.58){
    scUVW=(localSample-vec3(6.,-.8,-5.1))/vec3(49.68,15.12,31.68);
    scIn=vec3(scUVW.z,scUVW.x,(425.+clamp(scUVW.y,.013,.987)*42.)/660.);
 }else if(sciP.z>211.){
    scUVW=(localSample-vec3(14.8,-.8,211.))/vec3(49.68,16.2,31.68);
    scIn=vec3(scUVW.z,scUVW.x,(467.+clamp(scUVW.y,.012,.987)*45.)/660.);
 }
 vec3 ipLight=texture(scGI,clamp(scIn,vec3(.002),vec3(.998))).rgb;
`;
