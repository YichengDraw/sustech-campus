// World coordinates aligned with the line of the new teaching wings.
// Anti-aliased saw cuts stay visible at walking height and disappear in the distance.
export const plazaStone = `
    vec2 axial=mat2(.783821666,.620985987,.620985987,-.783821666)*(worldP.xz-vec2(-48.861,124.45));
    float ut=axial.x, vt=axial.y;
    float center=68.41+1.78*clamp((-vt-78.6)/5.,0.,1.);
    float av=abs(ut-center);
    bool square=ut>-75.1 && ut<164.9 && vt>=-85.1 && vt<2.5;
    bool corridor=vt>=2.5 && vt<93.74 && ut>=55.6 && ut<81.2;
    if (square || corridor) {
      vec2 st=axial+vec2(-center,8.99);
      vec3 base=vec3(.42,.416,.394);
      vec2 pitch=vec2(.9,.45);
      bool strip=vt>=-79.05 && vt< -8.94 && av<2.075;
      float edge=av;
      if(strip){
        pitch=vec2(.718,.718);
        base=vec3(.59,.583,.56); 
        edge=av-.529;
        if(edge<0.){base=vec3(.361,.207,.163);pitch=vec2(.1764,.367);st.y+=.19*step(.04,abs(st.x));}
        st.x=edge;
      }else if(vt>=-2.12 && av<2.427){
        base=vec3(.407,.198,.129);
        pitch=vec2(.255,.51);
        if(av>.417 && av<1.688){base=vec3(.713,.484,.213);pitch=vec2(.252,.252);}
      }else if(vt<-8.94){
        pitch=vec2(.585,1.17);
      }
      st/=pitch;
      vec2 fw=max(fwidth(st),.002);
      vec2 g=abs(fract(st+.5)-.5);
      vec2 edgeAA=1.-smoothstep(vec2(.0),.0050/pitch+.67*fw,g);
      float joint=min(1.,edgeAA.x+edgeAA.y)*(1.-smoothstep(.085,.39,max(fw.x,fw.y)));
      vec2 seed=fract(floor(st)*vec2(.18680352,.19417167));
      float variation=fract(dot(seed,seed.yx+vec2(11.91,13.23)));
      vec3 m=texture2D(sandStone,axial*vec2(1.174,.68)).rgb;
      vec3 fine=texture2D(sandStone,axial*vec2(-5.68,5.681)).rgb;
      vec3 slab=base*(.923+.132*variation-.343*joint)*(.44+2.2*m.g+1.98*fine.g);
      diffuseColor.rgb*=mix(vec3(1.),slab/max(albedo,.002)/vec3(2.14,2.18,1.997),.999);
      ppSurface=1.;
    }
`;

// The lower court is laid on the axis of the shop frontage. A second,
// darker grid lies on the stairs' axes and a third below the canteen bridge.
// The coordinates and joint widths are in metres up to the texture reads.
export const collegeStone=`
  float courtCut=0.,courtSeed=.5,courtMineral=.5;
  if(worldP.x> -138. && worldP.x< -18. && worldP.z< -437. && worldP.z> -555.) {
   vec2 front=mat2(.945187,-.326535,.326535,.945187)*(worldP.xz+vec2(47.63,490.77));
   vec2 arm=mat2(.980311,.197462,-.197462,.980311)*(worldP.xz+vec2(79.46,553.46));
   vec2 door=mat2(.981402,.191963,-.191963,.981402)*(worldP.xz+vec2(155.93,516.63));
   bool south=front.y>8.4&&front.y<40.1&&front.x>-28.3&&front.x<24.6;
   bool west=arm.y>31.&&arm.y<51.5&&arm.x>-32.2&&arm.x<13.6;
   bool east=door.y>-15.1&&door.y<3.&&door.x>30.9&&door.x<42.7;
   if(south||west||east){
    vec2 st=south?front-vec2(1.83,13.74):(east?door.yx-vec2(-9.98,30.48):arm-vec2(-16.87,33.14));
    vec2 pitch=south?vec2(.327,.241):vec2(.6,.305);
    vec2 grid=st/pitch;
    vec2 f=max(fwidth(grid),vec2(.0003));
    vec2 edge=abs(fract(grid+.5)-.5)*pitch;
    vec2 joint=1.-smoothstep(vec2(.0007),.0031+.49*f*pitch,edge);
    courtCut=max(joint.x,joint.y)*(1.-smoothstep(.15,.87,max(f.x,f.y)));
    float border=abs(mod(st.x+3.84,7.68)-3.84);
    if(south)border=abs(mod(front.x-front.y*.109+3.955,7.425)-3.7125);
    float trim=1.-smoothstep(.224,.235+max(f.x,f.y)*.16,border);
    if(!east)trim=max(trim,.84*(1.-smoothstep(.111,.139+f.y*.122,abs(st.y-.599))));
    vec2 seed=fract(floor(grid)*vec2(.281524,.392183));
    courtSeed=fract(dot(seed,seed.yx+vec2(19.71,13.21)));
    vec3 m=texture2D(sandStone,st*vec2(.432,.569)).rgb;
    float ripple=texture2D(sandStone,vec2(st.y,st.x)*vec2(.229,.115)).g;
    float fleck=texture2D(sandStone,st*vec2(6.23,5.496)).r;
    courtMineral=clamp(.23+.86*m.g+.86*ripple+.62*fleck,.0,1.);
    vec3 mixStone=mix(south?vec3(.519,.532,.527):(west?vec3(.396,.405,.4):vec3(.373,.371,.359)),vec3(.154,.156,.169),trim);
    float grit=clamp(.929+.145*courtSeed-.29*courtCut+.67*(courtMineral-.577),.545,1.216);
    diffuseColor.rgb*=mixStone*grit/(max(albedo,vec3(.002))*vec3(2.149,2.211,2.027));
    ppSurface=1.;
   }
  }`


// The 200 × 100 mm bond follows the long edge of the lawn. Slim granite
// courses separate it from the drain and the strip along the bus lane.
export const conventionWalk=`
 if(worldP.x<-296.&&worldP.z>423.&&worldP.z<495.){
    vec2 deck=mat2(0.66616277,-0.74580639,0.74580639,0.66616277)*(worldP.xz-vec2(-315.8052,457.1719));
    if(deck.y<.158 && deck.y> -5.38 && deck.x> -39.3 && deck.x<10.31){
     vec2 g=deck/vec2(.206,.101);
     vec2 foot=max(fwidth(g),vec2(.0001));
     g.x+=.5*mod(floor(g.y),2.);
     vec2 edge=abs(fract(g-.5)-.5);
     vec2 wd=vec2(.0091,.0184);
     vec2 bevel=(1.-smoothstep(wd,wd+.537*foot,edge))*wd/(wd+.164*foot);
     float grout=max(bevel.x,bevel.y);
     vec2 seed=fract(floor(g)*vec2(.132511,.115959));
     float brick=fract(dot(seed.xy,seed.yx+vec2(9.751,34.223)));
     float curb=1.-smoothstep(.065,.071,abs(deck.y+2.342));
     float joint=1.-smoothstep(.001,.014,abs(fract(deck.x*1.241+.5)-.5));
     float film=texture2D(sandStone,deck*vec2(.477,.349)).g;
     vec3 floorRock=mix(vec3(.336,.28,.268),vec3(.213,.161,.168),brick*.77)
       *(.836+.36*film)*(.972-.523*grout);
     vec3 stem=mix(floorRock,vec3(.456,.435,.423)*(.91-.32*joint+.46*film),curb);
     float gutter=smoothstep(2.383,2.445,-deck.y);
     vec3 asphalt=mix(vec3(.069,.075,.079),vec3(.12,.126,.125),film);
     float groove=1.-smoothstep(.015,.037,abs(deck.y+2.486));
     stem=mix(stem,asphalt*(1.-.84*groove),gutter);
     diffuseColor.rgb*=stem/(max(albedo,vec3(.002))*vec3(2.149,2.211,2.027));
     ppSurface=1.;
    }
 }
`;

// Pale buff interlocking tiles on the near corner. Street survey 254/255
// also shows a darker narrow strip following the back of the drain.
export const gateApron=`
 if(worldP.x>103.&&worldP.x<172.&&worldP.z>258.&&worldP.z<322.){
  vec2 uv=mat2(.625690,.780072,-.780072,.625690)*(worldP.xz-vec2(141.048,322.626));
  float distanceIn=-uv.y;
  if(distanceIn>3.52&&distanceIn<43.95&&uv.x>14.&&uv.x<41.72){
   float radius=abs(uv.x-(32.38-.024*max(distanceIn-10.2,0.)));
   vec2 st=uv;
   if(distanceIn>9.)st=vec2(-uv.y,uv.x);
   st/=vec2(.398,.196);
   vec2 dx=dFdx(st),dy=dFdy(st),k=max(abs(dx)+abs(dy),vec2(.0001));
   st.x+=.5*mod(floor(st.y),2.);
   vec2 d=.5-abs(fract(st)-.5);
   vec2 c=1.-smoothstep(vec2(.001),vec2(.0078,.0144)+.64*k,d);
   float cut=max(c.x,c.y)*(1.-smoothstep(.035,.276,max(k.x,k.y)));
   vec2 q=fract(floor(st)*vec2(.2134,.37412));
   float seed=fract(dot(q,q.yx+vec2(9.15,18.7)));
   float slope=texture2D(sandStone,uv*vec2(.69,-.57)).g;
   float stone=texture2D(sandStone,uv*vec2(5.43,5.43)).g;
   float drain=1.-smoothstep(.093,.181,abs(distanceIn-4.03));
   vec3 lime=mix(vec3(.558,.456,.332),vec3(.355,.348,.32),drain);
   vec3 colour=lime*(.937+.151*seed-.471*cut)*(.485+1.9*slope+1.72*stone);
   diffuseColor.rgb*=colour/max(albedo,.002)/vec3(2.14,2.18,1.997);
   ppSurface=1.;courtSeed=seed;courtCut=cut;courtMineral=clamp(stone*3.5,0.,1.);
  }
 }
`;
