// Running bond and two short paired courses of red pavers at the south
// entrance. Coordinates are shared with the curved ramp and the lawns.
// This extends the campus paving material after the central plaza.
export const lynnApron = `
    {
      vec2 lp=worldP.xz-vec2(-166.69,228.262);
      // Light grey, flamed granite to the north, with two pale
      // diagonal ribbons crossing the junction next to the bicycle bays.
      if(lp.y> -77.9&&lp.y< -36.74&&lp.x> -42.86&&lp.x<16.06){
        vec2 q=worldP.xz-vec2(-179.93,169.83);
        vec2 P=mat2(.696,.718,-.718,.696)*q;
        float outer=clamp(min(min((lp.y+77.9)*.322,(-36.74-lp.y)*.554),min((lp.x+42.86)*.275,(16.06-lp.x)*.242)),0.,1.);
        float feather=max(.006,fwidth(P.y)*.512);
        float seam=abs(mod(P.y+1.092+2.958,5.916)-2.958);
        float line=1.-smoothstep(.192-feather,.192+feather,seam);
        vec2 pitches=vec2(.785,.391);
        vec2 pt=P/pitches;
        pt.x+=.5*mod(floor(pt.y),2.);
        vec2 dd=max(vec2(.0001),fwidth(P)/pitches);
        vec2 dstCell=abs(fract(pt+.5)-.5);
        vec2 joins=1.-smoothstep(vec2(.0003)/pitches,vec2(.0021)/pitches+.617*dd,dstCell);
        float joint=max(joins.x,joins.y)*(1.-smoothstep(.25,.73,max(dd.x,dd.y)));
        vec2 id=fract(floor(pt)*vec2(.9268,.7132));
        float stone=fract(dot(id,id.yx+vec2(31.137,13.883)));
        vec3 sand=texture2D(sandStone,mat2(.8,-.6,.6,.8)*q*1.81).rgb;
        vec3 gross=texture2D(sandStone,q*.096).rgb;
        vec3 rock=mix(vec3(.381,.412,.439),vec3(.522,.558,.572),line);
        float body=.872+.108*stone+.093*groundNoise-.382*joint;
        rock*=body*(.833+.276*sand.g+.188*gross.g);
        diffuseColor.rgb*=mix(vec3(1.),rock/max(albedo,.003)/vec3(2.35,2.5,2.62),outer);
        ppSurface=max(ppSurface,outer*.865);
      }
      if(lp.x> -55.4 && lp.x<42.7 && lp.y>26. && lp.y<52.35){
        float du=lp.x+14.;
        float slope=du<0.?.153:.16697;
        float v=(lp.y-37.60-slope*du)*inversesqrt(1.+slope*slope);
        float u=du*sqrt(1.+slope*slope)+v*slope;
        float side=v;
        float edge=abs(v)-3.263;
        bool foot=false;
        // The service-path spur meets the water on an oblique joint.
        if(v< -3.25 && du>36.5 && du<45.){
          vec2 q=lp-vec2(25.494,38.211);
          float b=dot(q,vec2(.736,.677));
          float c=dot(q,vec2(.677,-.736));
          if(c < 4.062 && c>-.41 && abs(b)<1.137 && side< -6.611){
            u=c; v=b; edge=abs(b)-1.051; foot=true;
          }
        }
        if(foot || (side> -8.35 && side<6.88 && lp.y>31.+.115*lp.x)){
          // The outside rim of the electric shuttle bay follows the grass,
          // with a continuous flush line over the ramp to the footbridge.
          float apronV=side+6.614-.0303*clamp(lp.x-27.96,0.,9.);
          float apronX=abs(lp.x-29.46);
          float apronB=lp.x-5.384;
          bool lipB=abs(apronB)<8.59;
          bool rim=apronX<8.79&&abs(apronV)<.067||lipB&&abs(apronV)<.071;
          rim=rim||(abs(abs(apronB)-8.566)<.061||abs(lp.x-20.676)<.066)&&side< -3.234&&side> -6.678;
          bool curb=abs(edge)<.073||rim;
          bool shoulder=edge>.073;
          vec2 pitch=curb?vec2(.633,.146):vec2(.099,.198);
          vec2 p=vec2(u+.192,v+(curb?-sign(v)*(foot?1.051:3.263)+.073:3.22));
          if(rim)p=vec2(u,apronV+.068);
          vec2 st=p/pitch;
          float row=floor(st.x);
          float band=floor(st.y/5.);
          vec2 mask=vec2(mod(row+1.,9.),mod(band,2.));
          float red=step(mask.x,1.01)*step(abs(mask.y),.25)
                   +step(abs(mask.x-5.5),.51)*step(.75,mask.y);
          float group=mod(row,9.);
          red=clamp(red+step(.78,fract(band*.526+row*.023))*step(abs(group-3.5),.51),0.,1.);
          // A cut stone edge and the lighter strip alongside the crossing.
          vec3 base=mix(vec3(.116,.121,.117),vec3(.251,.103,.086),red*(shoulder?mix(.423,.907,smoothstep(16.,23.,lp.x)):1.));
          if(curb)base=vec3(.402,.394,.364);
          else if(shoulder)base=mix(base,side>0.?vec3(.299,.116,.072):vec3(.163,.140,.133),side>0.?.781:.313);
          vec2 part=abs(fract(st+.5)-.5);
          vec2 fw=max(fwidth(vec2(u,v))/pitch,.0001);
          float close=1.-smoothstep(.18,.57,max(fw.x,fw.y));
          vec2 joints=1.-smoothstep(vec2(.0004)/pitch,.0044/pitch+.72*fw,part);
          float joint=min(1.,joints.x+joints.y)*close;
          vec2 h=fract(floor(st)*vec2(.1691969,.278471));
          float brick=fract(dot(h,h.yx+vec2(16.321,32.174)));
          vec2 grain=texture2D(sandStone,lp*vec2(2.4311,-3.136)).rg;
          float splash=texture2D(sandStone,lp*vec2(.1453,.18275)).g;
          float polished=.87+.26*brick;
          float worn=clamp(.553+.82*grain.g+.36*grain.x+2.*splash,.73,1.26);
          vec3 rock=base*(polished-.456*joint)*worn;
          if(!curb)rock+=vec3(.019,.016,.014)*(.39+.61*grain.x);
          diffuseColor.rgb*=rock/max(albedo,.003)/vec3(2.35,2.5,2.62);
          ppSurface=.72;
        }
      }
    }
`;
