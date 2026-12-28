// A dry blade layer, patchy mineral soil, and a surviving green understory
// sampled at several scales. Only applied to the planted ground materials.
export function groundCover(k){
 const forest=k==='forest',mown=k==='lawn';
 return `
   vec2 cutAxis=mat2(.7838217,.620986,.620986,-.7838217)*(worldP.xz-vec2(-48.861,124.45));
   vec2 planEdge=min(cutAxis-vec2(-54.5,-79.67),vec2(154.6,-6.93)-cutAxis);
   float plaza=${mown?'smoothstep(-1.68,6.4,min(planEdge.x,planEdge.y))':'0.'};
   float turn=.221*sin(.211*cutAxis.y+.123*groundNoise);
   vec2 clod=mat2(.933,.36,-.36,.933)*worldP.xz;
   vec3 soilCoarse=texture2D(map,clod*.02591+vec2(.711,.437)).rgb;
   vec3 pieces=texture2D(map,worldP.zx*.08732+vec2(.113,.482)).rgb;
   float season=clamp((soilCoarse.r-soilCoarse.g)*3.37+.197+.113*groundNoise,.021,.974);
   float dryTurf=clamp(.146+.47*season+.206*plaza+.212*(pieces.r-pieces.g)-.253*wetHere,.025,.904);
   ${mown?`
    // Local differences in the density of surface roots and clippings.
    // An independent angular frame on two scales breaks up identical
    // 3.6-metre clumps viewed from down the long side of the square.
    vec2 fibreUV=vec2(cutAxis.x*.179-cutAxis.y*.052,cutAxis.y*.186+cutAxis.x*.071);
    vec2 fold=.177*vec2(sin(fibreUV.x)+.471*cos(fibreUV.y+.79*fibreUV.x),
                        sin(fibreUV.y)+.358*cos(fibreUV.x-fibreUV.y));
    vec2 warp=fibreUV+fold;
    vec3 sod=texture2D(map,warp).rgb;
    vec3 chaff=texture2D(map,mat2(-.674,.673,-.673,-.674)*warp*.624+vec2(.131,.932)).rgb;
    float crossing=clamp(.471+.202*sin(.415*cutAxis.y+.77*turn)+.327*groundNoise,.091,.902);
    vec3 rotated=mix(sod,chaff,crossing);
    vec3 lawnLayer=mix(rotated,macroT.rgb,.186);
    diffuseColor.rgb*=mix(vec3(1.),lawnLayer/max(vec3(.002),albedo),.791);
    float gap=clamp((chaff.r+.117*soilCoarse.r-chaff.g)*3.176+.513*groundNoise+.194,.0,1.);
    float vigor=clamp(1.71*pieces.g+.193-.471*groundNoise-.363*gap,.0,1.);
    dryTurf=clamp(dryTurf+.19*(gap-.51)-.156*(vigor-.50),.017,.925);
    float period=sin(dot(fibreUV,vec2(2.74,.1))+1.15*groundNoise+2.*turn);
    float fineRipples=clamp((sod.g-.152)*4.221,-.537,.552);
    float pale=clamp(.333+.207*period-.51*groundNoise+.134*turn,.0,1.);
    diffuseColor.rgb*=(.964+.079*pale+.113*fineRipples)*(1.-.092*gap+.079*vigor);
    diffuseColor.rgb*=mix(vec3(1.029,.974,1.08),vec3(.938,1.078,.913),vigor);
   `:''}
   float plot=dot(detailTex.rgb-vec3(.285,.201,.076),vec3(.52,.337,.143));
   float span=1.-smoothstep(13.,47.,distToCamera);
   // Keep fine pale fibres at eye level and preserve larger dry patches from
   // the air without tiling a visible square of ground every three metres.
   float flecks=smoothstep(.089,.219,plot+.063*groundNoise)*span;
   vec3 greenTip=${forest?'vec3(1.073,1.241,3.243)':mown?'vec3(1.064,1.154,1.972)':'vec3(1.133,1.179,1.826)'};
   vec3 straw=${forest?'vec3(1.833,1.067,3.691)':mown?'vec3(1.941,1.083,2.513)':'vec3(1.875,1.178,2.349)'};
   vec3 grassMix=mix(greenTip,straw,dryTurf+min(.177*flecks,1.-dryTurf));
   float winterSun=-.01*(1.-dayShade)+.86*dayShade;
   float openLight=mix(.984+.128*dayShade,1.+winterSun,plaza);
   grassMix*=mix(vec3(1.),vec3(.959,1.036,.857),plaza);
   float bright=(1.+.147*clamp((pieces.g-.217)*3.,-.73,.73)+.034*groundNoise)*openLight;
   ${mown?`
     // The edge of a mowing pass alternately leans into and away from the view.
     float cut=1.132*cutAxis.x+.031*cutAxis.y+turn+.184*groundNoise;
     float facet=abs(dot(normalize(cameraPosition-worldP),vec3(.621,0.,-.784)));
     float lines=(.27+.73*facet)*(.031*sin(cut)+.009*sin(3.*cut+.33*groundNoise));
     bright*=1.+lines;
   `:''}
   diffuseColor.rgb*=grassMix*bright;
   ${forest?'':`
     vec2 hallFoot=worldP.xz-vec2(-316.91266,458.484865);
     vec2 nearLogo=mat2(-.686823,.726825,-.726825,-.686823)*hallFoot;
     float verge=length(vec2(max(0.,abs(nearLogo.x)-4.92),nearLogo.y+.071));
     float rollOff=1.-smoothstep(6.731,11.813,verge);
     float wear=1.-smoothstep(.253,1.34+.181*groundNoise,verge-.33*pieces.r);
     vec3 silty=vec3(.237,.162,.084)*(.436+1.38*soilCoarse.g+.621*pieces.r);
     vec3 salt=mix(vec3(1.174,1.24,1.157),vec3(1.416,1.134,.922),dryTurf*.727);
     diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*salt,rollOff);
     diffuseColor.rgb=mix(diffuseColor.rgb,silty*(1.-.358*wetHere),wear*.856);
   `}

 `
}

