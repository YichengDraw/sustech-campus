// Layout of the irradiance volumes used by walking, seated and standing occupants.
// Coordinates are in lattice units; vertical slices outside each packed region
// are excluded even when the same 3D texture continues in the next room.
export function roomGrid(key,grids){
 if(key==='scProbe')return (x,y,z,d)=>{
   if(d>516&&y>7.971&&y<16.386&&x>89.476&&x<113.528&&z>57.411&&z<142.187)
     return [(z-54.92)/.298,(y-7.64)/.286,516+(115.91-x)/.268,516,d,0,0,-1];
   return [(x+3.2)/.4,(y+.78)/.3,(z+3.2)/.4,0,516,0]
 };
 if(key==='engProbe')return (x,y,z,d)=>{
   if(x>29.8&&z>128.9&&z<164.98)return [(z-128.9)/.41,(x-26.5)/.719,380+(y+.8)/.36,380,425,1];
   if(d>=660&&y>14.945&&y<19.016&&x>.016&&x<10.728&&z>175.44&&z<192.856)return [(x+.146)/.126,(z-175.19)/.13,636+(y-14.76)/.19,636,660,2];
   if(d>=636&&y>19.452&&y<23.558&&x>.016&&x<10.728&&z>50.352&&z<67.789)return [(x+.146)/.126,(z-50.11)/.13,612+(y-19.26)/.19,612,636,2];
   if(d>=612&&y>32.982&&y<36.993&&x>-.036&&x<12.076&&z>49.317&&z<72.684)return [(x+.345)/.146,(z-49.08)/.173,588+(y-32.717)/.186,588,612,2];
   if(d>=588&&y>41.8&&x<13.4&&z<39.99&&z>12.38)return [(x+.34)/.16,(z-12.2)/.205,568+(y-41.61)/.217,568,588,2];
   if(d>=568&&x>43.514&&x<124.34&&z<21.114&&y<6.284){
     const start=x>86.61?540:512;
     return [(z+1.67)/.269,(x-(x>86.61?86.61:42.45))/.32,start+(y+.71)/.26,start,start+28,1]
   }
   if(z<26.58)return [(z+5.1)/.36,(x-6)/.36,425+(y+.8)/.36,425,467,1];
   if(z>211)return [(z-211)/.36,(x-14.8)/.36,467+(y+.8)/.36,467,512,1];
   return [(x+3.2)/.405,(y+.8)/.36,(z-32)/.44,0,380,0]
 };
 if(!grids)return;
 const wing=key==='westLight'?
    (x,z)=>z>236.61+.072*(x+464)?3:z>164.56+.238*(x+449)?2:z>105.36+.521*(x+392)?1:0:
    key==='facultyTint'||key==='facultyLight1'?
    (x,z)=>{
      const u=(x-279.43)*.9563048-(z+335.01)*.2923717,v=(x-279.43)*.2923717+(z+335.01)*.9563048;
      return v>133?(u< -33?7:8):v>83?(u< -34?5:6):v>33?(u< -45.53?2:u> -20.77?3:4):u> -31?1:0
    }:
    key==='acadProbe'?
    (x,z)=>z< -36.32?3:x>45.73?2:x< -3.145?1:0:
    (x,z)=>z< -127.004?3:(z< -4.202&&x>= -1.197)||x>69.364?2:z< -4.202&&x< -1.197?1:0;
 return (x,y,z)=>{
    const g=grids[wing(x,z)],u=x-g.x,v=z-g.z;
    return [(u*g.c-v*g.s-g.bx)/g.dx,(y-g.by)/g.dy,g.start+(u*g.s+v*g.c-g.bz)/g.dz,g.start,g.start+g.nz,0,g.c,g.s]
 }
}
