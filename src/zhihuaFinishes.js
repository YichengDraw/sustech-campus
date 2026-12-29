// A matched set of finishes for the teaching hall. The surface normal,
// window transfer and direct components stay live with the room controls.
// All coordinates are in the room basis, not the camera or the screen.
export const measuredFinish=`
 if(zxTrait.y>1.5){
  float across=abs(zxP.x);
  float dimmer=zxLight.x*zxLight.w;
  bool front=zxDepth<.32;
  if(zxMaterial==1){
   if(front&&across>1.866&&across<5.562&&zxP.y>1.44&&zxP.y<3.46&&zxR.z>.89){
    // Recessed projection on the outer sliding panels. The green enamel
    // shows through the icon-free indigo field as the lamps dim.
    float x=abs(across-3.713);
    float border=1.-.075*smoothstep(1.57,1.78,x);
    float intensity=border*(1.+.041*zxLarge.g+.044*zxFine.b);
    vec3 coating=vec3(.027,.091,.134);
    vec3 spill=vec3(.032,.071,.385)*intensity*(.86+.14*min(1.,dimmer));
    diffuseColor.rgb=coating+spill;
    roughnessFactor=.423+zxRough*.28;metalnessFactor=.009;
   }else if(!front&&zxDepth>2.129&&zxP.y<2.24){
    // Fine satin without the broad cloudy stain of a plaster finish.
    vec3 coat=mix(diffuseColor.rgb,vec3(.332,.273,.303),.815*smoothstep(.83,.98,zxR.y));
    diffuseColor.rgb=coat*vec3(.96,1.,1.);
    roughnessFactor=.402+zxRough*.638;
    metalnessFactor=.014;
   }
  }
  if(zxMaterial==2){
   float maple=texture2D(zxPattern,zxPlane*vec2(1.849,.073)).b-.5;
   bool apron=zxDepth>2.1&&zxP.y<2.31;
   bool end=zxSide<.24;
   if(front){
    // The stage rear is laid horizontally, the desk panels vertically.
    float grain=texture2D(zxPattern,zxPlane.yx*vec2(1.86,.223)).b-.5;
    diffuseColor.rgb=vec3(.995,.618,.377)*(1.+grain*.139+zxLarge.g*.064);
   }else if(apron){
    float trim=smoothstep(.67,.914,zxR.y);
    float lightness=smoothstep(.271,.481,diffuseColor.r);
    vec3 tone=mix(vec3(.535,.32,.159),vec3(.923,.686,.355),lightness);
    diffuseColor.rgb=mix(tone,vec3(1.0,.78,.434),trim)*(1.+.277*maple+.048*zxLarge.g);
   }else if(end)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.721,.422,.184)*(1.+maple*.236),.811);
   else diffuseColor.rgb*=vec3(1.059,1.074,1.103);
   roughnessFactor=.436+zxRough*.7+maple*.072;
  }
  if(zxMaterial==3){
   vec2 u=zxP.xy;
   // Faint broad swipes from a used felt eraser, with chalk settled at
   // the horizontal tray. The playable chalk film is a separate canvas.
   float y=u.y+.021*sin(u.x*1.31+1.21)+.016*u.x*u.x*.25;
   float swipe=texture2D(zxPattern,vec2(y*1.772,u.x*.081)).b-.5;
   float faded=texture2D(zxPattern,vec2(y*.851,u.x*.14)).g-.5;
   float powder=.018+.022*swipe+.026*faded+.006*zxFine.r;
   powder+=.019*zxScore(u.y-1.156,.022);
   diffuseColor.rgb=vec3(.071,.173,.164)*(1.+faded*.299)+powder;
   roughnessFactor=.485+zxRough*.52+swipe*.051;
  }
  if(zxMaterial==4){
   float y=zxP.y;
   vec2 metre=vec2(zxP.x,zxDepth);
   vec2 tile=floor(2.*metre);vec2 local=fract(2.*metre);
   vec2 v=mod(tile.x+tile.y,2.)<.5?metre:metre.yx;
   float seam=min(min(local.x,1.-local.x),min(local.y,1.-local.y));
   float tuft=texture2D(zxPattern,v*vec2(.763,.106)).b-.5;
   float warp=texture2D(zxPattern,v*vec2(.258,.327)).g-.5;
   float variations=sin(dot(tile,vec2(6.675,1.827)));
   vec3 frontCarpet=vec3(.137,.15,.289)*(1.+1.243*warp+.988*tuft);
   vec3 stepped=vec3(.148,.145,.154)*(1.+1.73*tuft+.652*warp+.113*variations);
   float transition=1.-smoothstep(.025,.026,y);
   diffuseColor.rgb=mix(stepped,frontCarpet,transition)*(1.-.168*zxScore(seam,.016));
   diffuseColor.rgb*=1.+.424*zxFine.r+.376*zxFine.a;
   roughnessFactor=.871+.045*zxRough;
  }
  if(zxMaterial==6&&zxDepth>.592&&zxDepth<1.526&&across<.891&&zxP.y<1.32){
   // The lectern top is a powder-coated sheet. Its clear coat captures
   // the diffuse image of a lamp rather than a bare-metal flare.
   roughnessFactor=.442+zxRough*.377;
   metalnessFactor=.103;
  }
  if(zxMaterial==5||zxMaterial==9){
   diffuseColor.rgb*=vec3(.98,.964,1.09);
   float hard=smoothstep(.303,.451,diffuseColor.r);
   roughnessFactor=zxMaterial==9?.761:mix(.693,.385,hard)+zxRough*.32;
   metalnessFactor=.039;
  }
  if(zxMaterial==8&&zxTop<.172&&zxR.y<-.91){
   if(zxDepth<3.277)diffuseColor.rgb=vec3(.972,.714,.419)*(1.+.015*zxFine.r);
   else diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.771,.719,.728),.899)*(1.+.012*zxFine.r);
   roughnessFactor=.71+.192*zxRough;
  }
 }`;

export const lampReturn=`
 if(zxTrait.y>1.5){
  float lit=zxLight.x*zxLight.w;
  float empty=1.-zxTrait.z*.767;
  if(zxDepth<.32&&abs(zxP.x)<5.5){
   float away=abs(abs(zxP.x)-3.713);
   if(zxMaterial==1&&away<1.8&&zxP.y>1.44&&zxP.y<3.46&&zxN2.z>.74){
     float coneA=zxScore(away,1.767)*zxScore(zxP.y-3.134,1.332);
     vec3 spill=vec3(.014,.029,.316)*(.52+coneA);
     reflectedLight.directSpecular+=spill*empty*(.56+.44*lit);
   }
   if(zxMaterial==3)reflectedLight.indirectDiffuse+=vec3(.012,.041,.057)*lit*empty;
   if(zxMaterial==1&&zxP.y<1.15&&zxN2.z>.74)reflectedLight.indirectDiffuse+=vec3(.812,.783,.835)*lit*empty;
  }
  // Return from the three hidden wall washers and two gold reveals.
  float side=1.-smoothstep(.15,.31,zxSide);
  if(side>.004&&zxDepth>2.043){
   float rail=min(abs(zxDepth-2.28-.348*zxP.y),abs(zxDepth-8.84-.348*zxP.y));
   vec3 tape=vec3(1.,.594,.18)*(.596*zxScore(rail,.074)+.388*zxScore(rail,.022));
   reflectedLight.indirectDiffuse+=tape*lit*side*diffuseColor.rgb;
  }
  if(zxMaterial==8&&zxBack<.271&&abs(zxN2.z)>.78&&zxP.y>1.66&&zxP.y<3.743){
   vec3 day=vec3(.196,.243,.356)*(1.-zxNight);
   vec3 fromRoom=vec3(.082,.072,.107)*lit;
   float uv=zxScore(zxP.y-3.128,.095);
   reflectedLight.indirectDiffuse+=(day+fromRoom)*diffuseColor.rgb;
   reflectedLight.indirectDiffuse*=1.-.17*uv;
  }
  if(zxMaterial==8&&zxDepth<.15&&abs(zxP.x)>6.45&&diffuseColor.r>diffuseColor.b*1.4)
    reflectedLight.indirectDiffuse+=vec3(.922,.729,.781)*lit*diffuseColor.rgb;
  if(zxMaterial==9){
   float field=1.-smoothstep(.26,.78,abs(zxN2.y));
   reflectedLight.indirectDiffuse+=field*vec3(.228,.196,.298)*lit*diffuseColor.rgb;
   reflectedLight.directSpecular+=vec3(.062,.068,.087)*lit*pow(1.-zxNV,3.)*field;
  }
 }`;
