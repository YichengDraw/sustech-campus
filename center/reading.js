import {ceilingFinish} from './serviceLight.js';
import {groupStudyLight} from './studyLight.js';
import {sampleFinishes,cabinetEdges} from './grain.js';
import {arcadeGlass} from '../library/arcade-glass.js';
import {N as porchPoint} from './northPorch.js';
import {windowMask,apertures} from './clerestory.js';
// Local colour transfer in the lecture room, reading terraces and the
// four-storey light well. Dimensions are in the architectural drawing frame.
import * as T from 'three';
import {signal as U} from '../src/base.js';
import {roomLight} from './surfaceLight.js';
import {coatFloor,polishPlanes} from './polished.js';
import {createRoomReflections} from '../library/reflection-kit/material.js';
import {layout} from './center-probes.js';
import {patches} from './center-floor.js';
const header=`
 uniform float ydDatum,ydTask;
 uniform vec4 ydProj;
 uniform vec4 ydFilm;
 uniform vec3 ydSun;
 uniform float ydCloud;
 ${apertures}
 // Return the distance to the luminous panel in the acoustic wall. The
 // stagger follows upper.js, including rows shortened by the roof slope.
 float ydPanel(vec2 v,vec2 a,vec2 b,float h){
  float L=length(b-a);
  vec2 axis=(b-a)/L,uv=vec2(dot(v-a,axis),dot(v-a,vec2(-axis.y,axis.x)));
  if(abs(uv.y)>1.08||uv.x<-.14||uv.x>L+.14)return 9.;
  int side=a.x< -180.?0:(a.x< -170.?1:2);
  return max(0.,ydSlotGap(side,clamp(uv.x,0.,L),h))+abs(uv.y)*.297;

 }
`;
const local=`
 vec3 ydPos=vCWorld-vec3(0.,ydDatum,0.);
 vec2 ydPlan=ydPos.xz;
 float ydY=ydPos.y;
 float ydDirect=(1.-cNight)*(.98-.967*ydCloud)*smoothstep(.064,.231,ydSun.y);
 float ydDay=(1.-cNight)*(.91+.09*max(ydSun.y,0.)-.19*ydCloud);
 vec3 ydFill=vec3(0.);
 if(ydPlan.x> -205.&&ydPlan.x< -160.&&ydPlan.y> -77.&&ydPlan.y<2.1){
  if(ydPlan.y< -61.264&&ydY>9.835&&ydY<13.409&&ydPlan.x< -175.38){
   vec2 local302=mat2(.885135,-.465324,.465324,.885135)*(ydPlan-vec2(-186.298,-75.368));
   if(local302.x>.083&&local302.x<10.8&&local302.y>.042&&local302.y<8.391){
    vec2 np=mat2(.885135,-.465324,.465324,.885135)*cN.xz;
    float z=local302.y,x=local302.x;
    float win=abs(x-clamp(x,1.288,4.422));
    float bounce=(.317+.554*max(-np.y,0.)+.361*max(cN.y,0.))/(.489+.051*(z*z+win*win));
    float height=ydY-10.;
    vec2 nearest=clamp(round((local302-vec2(1.749,1.366))/vec2(2.286,2.249)),vec2(0.),vec2(3.,2.));
    vec2 lamp=vec2(1.75,1.364)+nearest*vec2(2.286,2.249)-local302;
    lamp.x-=clamp(lamp.x,-.464,.464);
    float dh=3.172-height,d2=.281+dh*dh+dot(lamp,lamp);
    float exposure=clamp((dot(np,lamp)+dh*cN.y)*inversesqrt(d2),0.,1.);
    float spot=clamp(dh*inversesqrt(d2),.0,1.);
    float rows=.196+1.327*spot*exposure/(.81+.584*d2);
    float panel=exp(-.734*abs(x-.641))*(.182+.493*max(.0,np.x))+.134;
    float deskSoft=(1.-smoothstep(.181,.591,abs(height-.743)))*max(.0,cN.y);
    ydFill+=vec3(.992,.934,.901)*(rows+panel*ydDay)+vec3(.934,.964,1.012)*(ydDay*bounce+.151*deskSoft);

    // The white desk and the window return light onto the concave shell.
    if(height<.886){
     // Pale laminates receive the blue cast of the side window.
     if(height>.701&&height<.782&&cN.y>.846&&diffuseColor.r>.624)
      ydFill+=vec3(.242,.317,.621)*ydDay;
     float underside=1.-smoothstep(.434,.681,height);
     if(height>.369&&diffuseColor.b-diffuseColor.r>.22){
      float pan=clamp(.42+.45*cN.y-.398*np.y,.0,1.);
      float shoulder=smoothstep(.436,.872,height);
      vec3 resin=vec3(.811,.903,1.)*(.331+.412*pan+.299*shoulder);
      reflectedLight.indirectDiffuse*=resin;
      reflectedLight.directDiffuse*=resin;
      totalEmissiveRadiance*=resin;
      ydFill=ydFill*resin+vec3(.861,1.029,1.286)*(.035+.514*pan)*(.52+.48*ydDay);
     }
     float base=smoothstep(.094,.217,height)*(1.-smoothstep(.319,.447,height));
     ydFill+=vec3(.816,.866,.92)*base*.381*ydDay;
     // Darker pile at floor level preserves the table and foot shadows.
     if(height<.026&&cN.y>.95){
      vec3 weave=vec3(.819,.699,.801);
      reflectedLight.indirectDiffuse*=weave;
      reflectedLight.directDiffuse*=weave;
      totalEmissiveRadiance*=weave*.91;
      ydFill*=weave*(.786+.038*underside);
     }
    }
    // Diffuse whiteboard return. The surface faces across the classroom,
    // with the brightest margin by the gap between the roller shades.
    float wood302=(1.-smoothstep(.515,.54,x))*max(.0,np.x);
    vec3 toned302=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.299,.587,.114))),.256);
    diffuseColor.rgb=mix(diffuseColor.rgb,toned302*vec3(.878,.926,.954),wood302);
    float projectorWall=smoothstep(.519,.616,x)*(1.-smoothstep(.71,.777,x))*
      smoothstep(.81,.935,height)*(1.-smoothstep(2.448,2.537,height))*
      (1.-smoothstep(1.604,1.856,abs(z-4.426)))*max(.0,np.x);
    float return302=ydDay*(.314+.436*exp(-.322*max(.0,z-.43)));
    ydFill+=vec3(.965,.936,.976)*(0.362*return302*(.189+.496*deskSoft+.213*max(.0,np.x))
      +0.834*projectorWall*(.438+.688*ydDay)*(1.-.768*smoothstep(.182,.813,emissive.r)));
    if(x<.72&&height>1.737&&np.x>.845){
     float soffit=exp(-9.173*abs(3.059-height))*smoothstep(.047,.874,z);
     ydFill+=vec3(.306,.252,.203)*soffit;
    }
   }
  }
  // Curved lecture theatre with three continuous ring fittings and six
  // narrow cones from the smaller reflectors beside the outer ring.
  if(ydY>9.89&&ydY<14.36&&ydPlan.x> -175.22){
   vec2 rel=ydPlan-vec2(-174.682,-58.507);
   float radius=length(rel);
   if(radius<9.252){
    float theta=atan(rel.y,max(.00001,rel.x));
    float arch=clamp(round((theta+1.4119)/.52983),0.,5.);
    float shift=theta+1.4119-arch*.52983;
    float dz=14.194-ydY;
    float xz=abs(radius-8.995);
    float cone=abs(shift)*8.993/(.19+.463*max(dz,0.));
    float g=exp(-1.27*cone*cone-1.9*xz*xz)*smoothstep(.06,.57,dz)*(1.-smoothstep(.84,3.885,dz));
    float cove=exp(-1.4*(abs(14.073-ydY)+max(0.,8.865-radius)));
    ydFill+=vec3(1.,.693,.417)*(1.624*g+.691*cove);
    ydFill+=vec3(.937,.911,.872)*.126*max(cN.y,0.);
    // Light grazing the timber reveals follows the four circular channels.
    if(ydY>13.922&&cN.y<-.69){
     float d=min(min(abs(radius-2.14),abs(radius-4.377)),min(abs(radius-6.53),abs(radius-8.544)));
     float spill=exp(-4.47*max(.0,d-.067));
     ydFill+=vec3(.961,.856,.707)*(.225+.821*spill);
    }
    float screen=ydProj.y*(1.-smoothstep(1.6,5.25,rel.x))*(1.-smoothstep(1.81,3.7,abs(rel.y)));
    ydFill+=vec3(.093,.163,.143)*screen;
    // Grazing reflector spots along the top of the projection surface.
    if(abs(rel.x+.25)<.049&&abs(rel.y)<2.83&&ydY>10.78&&ydY<13.608&&cN.x>.93){
     float horizon301=max(0.,13.969-ydY);
     float offset301=rel.y-round(rel.y/1.071)*1.071;
     float spot301=exp(-pow(abs(offset301)/(.035+.295*horizon301),2.))*exp(-1.06*horizon301);
     ydFill+=vec3(1.008,1.01,1.04)*spot301*(1.34-screen);
    }
   }

   // The centre of each wall light points towards the projection surface.
   // Preserve the darkness of the woven screen between the five scallops.
   if(abs(rel.x+.267)<.028&&abs(rel.y)<2.786&&ydY>10.788&&ydY<13.61&&cN.x>.93){
    float h=13.867-ydY;
    float d=rel.y-round(rel.y/1.071)*1.071;
    float roll=(.069+.268*h);
    float cone=exp(-1.49*d*d/(roll*roll))*exp(-1.436*h);
    totalEmissiveRadiance+=vec3(.189,.182,.177)*cone*(1.-.81*ydProj.y)*0.84;
   }
   if(radius<9.101&&ydY<12.334&&rel.x>-.397){
    // Return from the curved strips on the pale carpet, the steel
    // seat arms and the pale desk on the stage.

    // Polyester has a grazing lobe even on charcoal cloth. The four
    // cylindrical luminaires return tighter strokes on the steel arms.
    if (radius>3.298&&radius<8.426&&abs(rel.y)<1.578*rel.x){
     float row301=clamp(round((radius-3.762)/1.051),0.,4.);
     float seat301=ydY-(10.143+.178*row301);
     if (seat301>.006&&seat301<.963&&abs(radius-(3.762+row301*1.051))<.455){
      vec3 V301=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
      float edge301=1.-clamp(abs(dot(V301,cN)),.0,1.);
      vec3 R301=reflect(-V301,cN);
      float hit301=length(rel+R301.xz*(14.189-ydY)/max(R301.y,.112));
      float tube301=min(min(abs(hit301-2.14),abs(hit301-4.377)),min(abs(hit301-6.53),abs(hit301-8.544)));
      float soft301=smoothstep(.634,.89,roughnessFactor);
      float glint301=smoothstep(.081,.413,R301.y)*exp(-tube301*tube301*mix(6.8,1.14,soft301));
      float cloth301=smoothstep(.31,.603,seat301);
      float rim301=.0016+.0033*max(.0,cN.y)+.021*pow(edge301,3.416)+.005*cloth301;
      float tint301=(1.-smoothstep(.049,.163,dot(diffuseColor.rgb,vec3(.235,.534,.231))))*(.82+.18*max(cN.y,0.));
      float ring301=mix(.044,.006,soft301)*glint301*(.653+.716*edge301);
      reflectedLight.indirectSpecular+=vec3(.98,.956,.907)*(ring301+rim301)*tint301*1.426;
     }
    }
    float shelf=1.-smoothstep(11.053,12.294,ydY);
    float stage=1.-smoothstep(1.87,4.19,radius);
    float floor=.081+.423*max(cN.y,0.)+.167*stage;
    float scatter=1.-.49*smoothstep(7.391,9.065,radius);
    ydFill+=vec3(.912,.884,.833)*shelf*floor*scatter*0.84;
   }
  }
  // North- and south-facing sheets of glass send diffuse daylight into
  // the side of the double-height reading room. Ceiling cutters frame it.
  if(ydY>14.965&&ydY<26.98&&ydPlan.y> -47.&&ydPlan.x> -185.&&ydDirect>.011){
   vec3 shafts=ydApertures(ydPos,cN)*ydDirect;
   // Low-angle rays warm the beech, while higher north glazing brings
   // softer sky light to the window-side workstations.
   float evening=1.-smoothstep(.18,.684,ydSun.y);
   shafts*=mix(vec3(1.18,1.131,1.014),vec3(2.128,1.704,1.093),evening);
   if(ydY>15.018&&ydY<15.698)shafts*=.383;
   else if(ydY<15.018&&ydPlan.y> -14.){
    vec3 h=ydPos+ydSun*((15.758-ydY)/max(.015,ydSun.y));
    float row=clamp(round((h.z+12.182)/2.948),0.,4.);
    float w=(14.-2.*row)*.984;
    vec2 g=abs(h.xz-vec2(-164.712-w*.5,-12.182+row*2.948))-vec2(w*.5,.6555);
    shafts*=.04+.96*smoothstep(-.047,.037,max(g.x,g.y));
   }
   float screen=smoothstep(-185.,-183.,ydPlan.x);
   ydFill+=shafts*screen;
   vec2 ledge=vec2(max(.0,-162.385-ydPlan.x),max(.0,1.423-ydPlan.y));
   float diffuse=.654*exp(-ledge.x*.276)+.695*exp(-ledge.y*.245);
   float bounce=(.87+.69*dot(cN,vec3(.651,.027,.759)))*diffuse;
   float clear=1.-smoothstep(18.44,19.446,ydY);
   ydFill+=vec3(.592,.797,1.)*ydDay*bounce*clear*.431;
   if(cN.y>.4){
    float bank=clamp((ydPlan.x+170.)*.25,0.,1.);
    float blue=.5+.5*sin(ydPlan.y*2.417+ydPlan.x*.963);
    ydFill+=vec3(.169,.217,.25)*smoothstep(.0,1.,blue)*bank*ydDay*clear*diffuse;
   }
  }
  if(ydY>14.98&&ydPlan.y> -18.){
   // The elongated ceiling tracks carry small warm spots next to cooler
   // window light. Include the low-angle reflection from the glazing.
   vec2 roomPillar=ydPlan-vec2(-171.349,-7.738);
   float pillar=1.-smoothstep(.447,.502,length(roomPillar));
   // Diffuse skylight reflected by the open oak desk fronts and the
   // translucent ribbon below the acoustic lining. The back rows blend
   // into the adjacent, lower reading zone.
   float lower=1.-smoothstep(15.32,16.515,ydY);
   float hall=lower*smoothstep(-17.99,-15.11,ydPlan.y)*smoothstep(-183.84,-179.71,ydPlan.x);
   float bounceFloor=.462+.282*max(.0,cN.y)+.253*max(.0,-cN.z);
   ydFill+=vec3(.999,.901,.798)*ydDay*hall*bounceFloor;
   float wrapped=.537+.241*cN.z+.133*cN.x;
   ydFill+=vec3(1.146,1.054,.903)*ydDay*(.284+.873*wrapped)*pillar;
   // The window band ends below the clerestory. Feather this transition
   // up the full-height pier rather than baking a horizontal seam into it.
   if(ydY>21.2&&cN.y<.25){
    float soffitEdge=exp(-.191*abs(ydPlan.x+162.46))+.743*exp(-.206*abs(ydPlan.y-1.137));
    ydFill+=vec3(.182,.218,.256)*ydDay*soffitEdge*max(.13,-cN.y);
   }
   if(ydY<19.562){
    float big=exp(-.332*abs(ydPlan.x+162.671))+exp(-.347*abs(ydPlan.y-1.14));
    float west=abs(dot(ydPlan-vec2(-172.16,1.076),vec2(.79655,-.60455)));
    float fill=(big+exp(-.3*west))*.684;
    vec3 reflected=mix(vec3(.926,.933,.961),vec3(1.,.751,.483),.52*smoothstep(.24,.84,-ydSun.y+.62));
    ydFill+=reflected*ydDay*(.123+fill)*(.328+.31*max(0.,cN.y))*(1.-smoothstep(18.478,19.562,ydY));
   }
   vec2 d=ydPlan-vec2(-171.349,-7.738);
   float illum=exp(-.118*max(.0,-162.122-ydPlan.x))+
               .87*exp(-.126*max(.0,1.426-ydPlan.y));
   float day=ydDay*illum*(.174+.118*cN.y);
   float side=clamp(cN.x*.39+cN.z*.316+.62,.135,1.306);
   ydFill+=vec3(.803,.91,1.)*day*side;
   vec3 spot=ydPos-vec3(-178.114,16.2,-12.425);
   float rim=.39*exp(-7.14*dot(spot.xz,spot.xz));
   ydFill+=ydTask*vec3(1.,.763,.441)*rim*max(0.,cN.y)*smoothstep(.045,.296,-spot.y)*exp(-1.83*abs(spot.y+.442));
   // Two staggered, diffused LED heads per place. Project the nearest
   // rectangle onto hands, paper and the beech top. Adjacent desks share a
   // low-amplitude fill; the two heads clear the central cable trough.
   if(ydY>15.11&&ydY<16.31&&ydPlan.x< -164.58&&ydPlan.y< .3&&ydPlan.y> -13.5){
    float row=clamp(round((ydPlan.y+12.182)/2.948),0.,4.);
    float m=14.-2.*row;
    float col=clamp(floor((-164.712-ydPlan.x)/.984),0.,m-1.);
    vec2 deskOrigin=vec2(-164.712-.984*(col+.5),-12.182+row*2.948);
    vec2 delta=ydPlan-deskOrigin;
    for(int h=0;h<2;h++){
     float side=float(2*h-1);
     vec2 d=delta-side*vec2(.118,.243);
     vec3 dl=vec3(-d.x,16.235-ydY,-d.y);
     vec2 square=max(vec2(0.),abs(d)-vec2(.118,.032));
     float rad2=.044+dot(square,square)+dl.y*dl.y;
     float incidence=clamp(dot(cN,dl)*inversesqrt(rad2),0.,1.);
     float cone=clamp(dl.y*inversesqrt(rad2),0.,1.);
     float radiance=.129*incidence*cone/rad2;
     if(col>12.5&&row<.5)radiance*=ydTask;
     ydFill+=vec3(1.,.879,.691)*radiance*smoothstep(15.705,15.754,ydY);
    }
   }
   if(ydY>18.81&&abs(cN.y)<.6){
    vec2 a=vec2(-183.83,-14.315),b=vec2(-172.189,1.019),c=vec2(-162.265,1.681),d=vec2(-162.511,-14.946);
    vec3 panelGap=vec3(ydPanel(ydPlan,a,b,ydY),ydPanel(ydPlan,b,c,ydY),ydPanel(ydPlan,c,d,ydY));
    float gap=min(panelGap.x,min(panelGap.y,panelGap.z));
    float lip=exp(-gap*10.448)*1.138+exp(-gap*2.616)*.198;
    float dh=26.966+.112*ydPlan.y-ydY;
    float u=mod(ydPlan.x+194.37+1.42,2.84)-1.42;
    float radius=.164+.253*max(dh,0.);
    float pool=exp(-1.29*u*u/(radius*radius))*smoothstep(.07,.661,dh)*(1.-smoothstep(1.263,5.175,dh));
    float wallLight=1.-smoothstep(1.131,3.17,gap);
    // Reduce direct sky at the underside of the continuous roof.
    float ceilingShade=1.-.412*exp(-.95*max(.0,dh))*wallLight;
    reflectedLight.indirectDiffuse*=ceilingShade;
    totalEmissiveRadiance*=ceilingShade;
    ydFill+=vec3(.771,.899,1.)*ydDay*lip+vec3(.978,.614,.366)*pool;
    ydFill+=vec3(.936,.89,.868)*(.195*ydDay+.047)*wallLight;
    // The projection of the face normal along the wall distinguishes a
    // splayed cheek from the surrounding wall, even when a joint falls
    // immediately next to the aperture. The aperture cools one return.
    vec2 along=gap==panelGap.y?normalize(c-b):gap==panelGap.z?normalize(d-c):normalize(b-a);
    float cut=abs(dot(cN.xz,along));
    float fringing=abs(dot(cN.xz,vec2(-along.y,along.x)));
    float soffit=smoothstep(22.53,24.28,ydY)*(1.-smoothstep(24.85,26.373,ydY));
    float accent=exp(-3.36*(ydPlan.x+167.88)*(ydPlan.x+167.88)/(1.116+(ydY-24.747)*(ydY-24.747)));
    ydFill+=vec3(1.808,1.373,.812)*soffit*accent*fringing*(1.-smoothstep(.132,.883,abs(dot(ydPlan-b,vec2(-.06656,.99778)))));
    // A thin line of exposed oak on the window-side lip catches
    // grazing light even at overcast solar angles.
    float reveal=smoothstep(.26,.82,cut)*(1.-smoothstep(.081,1.012,gap));
    reflectedLight.indirectDiffuse*=1.-.404*reveal;
    totalEmissiveRadiance*=1.-.418*reveal;
    ydFill+=vec3(1.012,1.093,1.236)*ydDay*lip*smoothstep(.19,.61,cut)*.783;
    float narrowY=clamp(ydY-20.,0.,5.);
    float crossing=1.-smoothstep(.95,1.685,abs(ydPlan.y+.584));
    float lowBand=exp(-.094*narrowY)*crossing*smoothstep(-166.,-163.,ydPlan.x);
    ydFill+=vec3(.239,.243,.245)*ydDay*lowBand;
   }
  }
  // Four ledges under the east-facing opal wall. The nearest part of a
  // wide diffuser accounts for both long-axis falloff and body shading.
  if(ydY<4.649&&ydPlan.x> -185.31&&ydPlan.x< -171.886&&ydPlan.y> -35.01&&ydPlan.y< -21.696){
    vec3 bay=vec3(ydPlan.x+184.966,ydY-.058,ydPlan.y+34.326);
    vec3 sa=vec3(.234,clamp(bay.y,1.092,3.16),clamp(bay.z,.424,9.422))-bay;
    vec3 sb=vec3(clamp(bay.x,.425,6.481),clamp(bay.y,1.605,3.16),.234)-bay;
    vec3 na=cN;
    float a2=dot(sa,sa)+.232,b2=dot(sb,sb)+.232;
    float glassA=(.323+.542*max(0.,dot(sa,na)*inversesqrt(a2)))/(.798+.096*a2);
    float glassB=(.323+.542*max(0.,dot(sb,na)*inversesqrt(b2)))/(.798+.096*b2);
    float shutter=smoothstep(-.060,.181,min(bay.z,bay.x))*(1.-smoothstep(4.284,4.574,bay.y));
    vec3 panel=vec3(clamp(bay.x,1.39,3.991),4.1,clamp(bay.z,2.612,3.65))-bay;
    float wash=1./(.932+.518*dot(panel,panel))*max(.081,dot(panel,cN)*inversesqrt(.124+dot(panel,panel)));
    ydFill+=(vec3(.726,.774,.87)*(.771*glassA+.753*glassB)+vec3(.863,.735,.521)*wash)*shutter;
    float fall=smoothstep(.164,1.393,bay.x)*smoothstep(.19,1.803,bay.z);
    fall*=(1.-smoothstep(9.011,12.86,bay.x))*(1.-smoothstep(9.526,12.784,bay.z));
    float matte=(.74+.26*max(.0,cN.y))*(.546+.454*ydDay);
    ydFill+=vec3(.318,.457,.614)*matte*fall;
    if(bay.y<.12&&cN.y>.9)ydFill+=vec3(.517,.713,.898)*fall*(.368+.632*ydDay);
    if(min(bay.x,bay.z)<.455&&bay.y>.72&&bay.y<3.459&&bay.x<6.728&&bay.z<9.68){
      float dx=abs(fract((max(bay.x,bay.z)-.356)/1.034)-.5);
      float dy=abs(fract((bay.y-1.511)/.387)-.5);
      ydFill+=vec3(.532,.54,.5)*(.312+.688*(1.-max(dx,dy)))*shutter;
    }
  }
  // Warm display shelf at the foot of the timber terraces. Its irradiance
  // falls off at the ends as well as across the aisle opposite.
  if(ydY<4.86&&ydPlan.y> -34.){
   // The ceiling channels and their return on the warm carpet in
   // the north reading bay. A near-edge fade keeps the next room neutral.
   vec2 wall=min(ydPlan-vec2(-195.5,-22.28),vec2(-167.87,-12.02)-ydPlan);
   float nearBay=smoothstep(-.119,1.414,min(wall.x,wall.y))*(.744+.267*cNight);
   if(nearBay>.0001){
    float line=clamp(round((ydPlan.x+193.90)/2.52),0.,10.);
    vec2 arm=vec2(-193.90+2.52*line-ydPlan.x,4.347-ydY);
    float dy=smoothstep(.021,1.013,arm.y);
    float strip=.205+.348/(.677+.327*arm.x*arm.x+.064*arm.y*arm.y);
    float fall=smoothstep(2.9,4.389,ydY);
    float lift=.129+.358*max(0.,cN.y)+.126*max(0.,-cN.y);
    vec3 ceiling=mix(vec3(1.,.874,.849),vec3(1.098,.831,.936),cNight);
    ydFill+=ceiling*(strip*dy*lift+fall*.169)*nearBay;
    float night=nearBay*cNight;
    vec3 warm=mix(vec3(1.),vec3(.956,.824,.856),night);
    totalEmissiveRadiance*=warm;
    reflectedLight.indirectDiffuse*=warm;
   }
   if(ydPlan.y> -12.266&&ydPlan.y< -11.99&&ydPlan.x< -176.55&&ydPlan.x> -194.8){
    // Painted interior mullions bordering the late-night reading tables.
    float inboard=smoothstep(-.417,.928,-cN.z);
    float band=1.-smoothstep(.073,.087,abs(ydPlan.y+12.14));
    ydFill+=vec3(1.,.878,.909)*(.096+.682*cNight)*inboard*band;
   }
   if(ydY>.706&&ydY<1.341&&ydPlan.x> -191.96&&ydPlan.x< -176.13&&ydPlan.y> -18.16&&ydPlan.y< -13.78){
    vec2 leg=ydPlan-vec2(-190.62+3.298*clamp(round((ydPlan.x+190.62)/3.298),0.,4.),-15.953);
    leg.y-=clamp(leg.y,-1.893,1.893);
    vec3 src=vec3(-leg.x,1.263-ydY,-leg.y);
    float r2=dot(src,src)+.067;
    float br=max(0.,dot(src,cN))*max(0.,src.y)/r2;
    float edge=smoothstep(.006,.12,1.263-ydY);
    float shade=(1.-smoothstep(.252,.619,abs(leg.x))*.245)*(1.-smoothstep(.01,.273,abs(leg.y)));
    ydFill+=vec3(1.,.912,.911)*(.897+.162*cNight)*edge*shade*br/(.152+r2);
   }
   // Cross-light from the two runs of backlit book display.
   vec3 g=ydPos-vec3(-184.966,.058,-34.326);
   vec3 sx=vec3(.184,clamp(g.y,1.33,3.39),clamp(g.z,.392,9.47))-g;
   vec3 sz=vec3(clamp(g.x,.35,6.61),clamp(g.y,1.539,3.39),.187)-g;
   float lx=max(0.,dot(cN,sx))*inversesqrt(dot(sx,sx)+.041);
   float lz=max(0.,dot(cN,sz))*inversesqrt(dot(sz,sz)+.041);
   float skybox=smoothstep(.06,.419,min(g.x,g.z))*(1.-smoothstep(9.83,12.24,max(g.x,g.z)));
   ydFill+=vec3(.814,.934,1.114)*skybox*(
    (.081+.828*lx)/(1.+.108*dot(sx,sx))+(.068+.693*lz)/(1.+.119*dot(sz,sz)));
   vec2 t=ydPlan-vec2(-193.012,-21.184);
   t=mat2(.9694,.24547,-.24547,.9694)*t;
   float d2=dot(vec2(max(0.,abs(t.x)-2.076),t.y),vec2(max(0.,abs(t.x)-2.076),t.y));
   float beam=1./(1.+d2*.919+pow(abs(ydY-1.442),2.)*.472);
   ydFill+=vec3(.57,.496,.363)*beam*smoothstep(-.08,.28,t.y);

  }
  if(ydPlan.x< -179.511&&ydPlan.y< -19.6&&ydPlan.y> -43.92){
   if(ydDirect>.01)ydFill+=vec3(.892,.957,1.)*(.862*ydLantern(ydPos,cN)*ydDirect);
   vec2 gap=max(abs(ydPlan-vec2(-187.649,-30.3))-vec2(3.82,8.92),vec2(0.));
   ydFill+=vec3(.766,.874,1.)*ydDay*exp(-.354*length(gap))*(.124+.213*max(cN.y,0.))*(.428+.53*smoothstep(.0,19.,ydY));
  }
 }
 // At the foot of the east entrance the three trimless fittings align
 // with the wide flight. Use their actual height and cone spread for the
 // illuminated footprints and the weaker bounce from the lit curtain wall.
 if(ydPlan.x> -191.&&ydPlan.x< -155.&&ydPlan.y> -5.&&ydPlan.y<21.&&ydY>-.01&&ydY<9.623){
   vec2 f=ydPlan-vec2(-183.27,10.737);
   f=mat2(.907006,.421126,.421126,-.907006)*f;
   float dy=max(0.,9.54-ydY);
   float near=clamp(round((f.x-2.996)/4.765),0.,2.);
   vec2 d=f-vec2(2.996+4.765*near,2.81);
   float distance2=dot(d,d)+dy*dy;
   vec3 dir=vec3(-d.x*.907006-d.y*.421126,dy,d.y*.907006-d.x*.421126);
   float cone=dy*inversesqrt(.013+distance2);
   float angle=smoothstep(.53,.921,cone);
   float fall=7.88/(6.05+distance2);
   float diffuse=max(0.,dot(cN,dir)*inversesqrt(.013+distance2));
   float wash=angle*fall*diffuse*smoothstep(.031,.431,dy);
   float back=exp(-.401*max(0.,-f.x)-.32*max(0.,f.x-14.12)-.57*abs(f.y-8.67));
   ydFill+=vec3(1.,.889,.719)*wash*(.611+.965*cNight);
   ydFill+=vec3(.822,.939,1.)*back*(.054+.128*ydDay+.129*cNight)*(.66+.32*cN.y-.26*cN.z);
 }
 // The glazed information boards and orange spotlights at each of
 // the seven recessed display cases illuminate the nearby shelf.
 if(ydPlan.y>30.&&ydPlan.y<56.&&ydY>4.996&&ydY<9.535){
  vec2 ds=ydPlan-vec2(-170.46,38.53);
  ds=mat2(-.879059,-.476718,.476718,-.879059)*ds;
  float column=clamp(round((ds.x-10.153)/1.349),0.,6.);
  vec2 gap=ds-vec2(10.153+1.349*column,11.239);
  float down=max(.0,8.013-ydY);
  float radius=.246+.194*down;
  float c=exp(-.756*dot(gap,gap)/(radius*radius))*exp(-.431*down);
  float tint=exp(-1.84*abs(gap.y))*smoothstep(.0,.938,down)*(1.-smoothstep(.64,1.13,abs(gap.x)));
  ydFill+=vec3(1.,.773,.548)*(.371*c+.211*tint);
  vec2 screenGap=max(abs(ds-vec2(14.138,5.455))-vec2(1.641,.2),vec2(.0));
  ydFill+=vec3(.118,.177,.179)*exp(-.851*length(screenGap)-.197*abs(ydY-7.019));
 }
 // Fine square joints between acoustic panels appear only on downward
 // facing ceiling panels. Antialias the gaps as the view becomes oblique.
 if(cN.y<-.996&&ydY>3.92&&ydY<14.557){
  vec3 offset=abs(ydY-vec3(4.379,9.279,14.4));
  if(min(offset.x,min(offset.y,offset.z))<.004){
   vec2 q=ydPlan/vec2(1.26,.635);
   vec2 fw=max(vec2(.0005),fwidth(q));
   vec2 seams=abs(fract(q-.5)-.5);
   vec2 line=(1.-smoothstep(vec2(0.),fw+.0028,seams))*min(vec2(1.),.0072/fw);
   float occl=1.-.238*max(line.x,line.y);
   totalEmissiveRadiance*=occl;
   reflectedLight.indirectDiffuse*=occl;
   reflectedLight.directDiffuse*=occl;
  }
 }
 // The screen is the dominant light source during the screening. Its hue
 // is a slowly filtered sample of the projected picture itself.
 if(ydPlan.x> -203.44&&ydPlan.x< -195.396&&ydY<3.77&&ydY>.056&&ydPlan.y> -30.56&&ydPlan.y< -20.411){
  vec2 p=ydPlan-vec2(-200.159,-30.34);
  float edge101=min(ydPlan.x+203.39,max(0.,-195.403-ydPlan.x));
  edge101=min(edge101,-195.41-ydPlan.x+min(0.,ydPlan.y+25.16)*.37481);
  edge101=min(edge101,ydPlan.x+203.39+min(0.,ydPlan.y+22.67)*.0812);
  edge101=min(edge101,ydPlan.x+203.39-max(0.,ydPlan.y+22.67)*.9822);
  float gain=ydFilm.a*smoothstep(.004,.092,edge101);
  // Project one real ceiling row per wall, selecting the closest
  // downlight. Distance and the receiver's angle shape the scallops.
  float ix=clamp(floor((ydPlan.x+201.75)/2.369+.5),0.,2.);
  float iz=clamp(floor((ydPlan.y+29.912)/2.145+.5),step(1.5,ix),4.);
  vec3 bulb=vec3(-201.749+2.37*ix,3.657,-29.912+2.145*iz)-vec3(ydPlan.x,ydY,ydPlan.y);
  float fall=dot(bulb,bulb)+.003;
  float lampCos=max(bulb.y,0.)*inversesqrt(fall);
  float wallWash=.861*lampCos*lampCos*max(0.,dot(cN,bulb)*inversesqrt(fall))/(.342+fall*.257);
  ydFill+=vec3(1.,.887,.728)*smoothstep(.006,.076,edge101)*(.076+wallWash);
  float house=1.-gain*.856;
  vec3 panel=vec3(-p.x+clamp(p.x,-1.58,1.58),2.032-ydY,-p.y);
  float L2=max(.29,dot(panel,panel));
  float facing=.18+.82*max(0.,dot(panel*inversesqrt(L2),cN));
  totalEmissiveRadiance*=house;
  reflectedLight.indirectDiffuse*=house;
  reflectedLight.directDiffuse*=house;
  reflectedLight.indirectSpecular*=mix(1.,house,.78);
  ydFill=ydFill*house+gain*ydFilm.rgb*(.091+.652*facing/(.591+.045*L2));
 }
 // Service desk on the second floor, behind the west-facing windows.
 if(ydY>4.994&&ydY<9.327&&ydPlan.x< -196.53&&ydPlan.x> -217.47&&ydPlan.y> -26.735){
  vec2 desk=ydPlan-vec2(-203.721,-19.82);
  float r=length(desk);
  float office=(1.-smoothstep(6.5,8.33,r))*smoothstep(-26.735,-24.85,ydPlan.y);
  float wall=mix(.164,.942,smoothstep(5.426,8.91,ydY));
  float north=max(.0,cN.z-.297*cN.x),west=max(.0,-cN.x-.284*cN.z);
  float pane=(.051+.176*west+.124*north+.082*max(.0,cN.y));
  ydFill+=vec3(.794,.964,1.149)*office*ydDay*(.482+wall)*pane;
  float column=(1.-smoothstep(.474,.49,r))*(1.-abs(cN.y));
  if(column>.001){
   float satin=(.091-.024*cN.x+.073*cN.z)*smoothstep(5.06,6.612,ydY);
   ydFill+=vec3(1.,.88,.637)*column*(.007+ydDay*satin);
   reflectedLight.indirectDiffuse*=mix(vec3(1.),vec3(.863,.799,.622),column);
  }
  // Warm light under the overhanging lip falls along the curved ivory inlay.
  if(abs(ydY-5.521)<.241){
   float reach=1.-smoothstep(.033,.127,abs(r-2.636));
   float under=smoothstep(5.266,5.738,ydY)*(1.-smoothstep(5.694,5.752,ydY));
   ydFill+=vec3(1.,.713,.458)*reach*(.113+.281*under);
  }
 }
 totalEmissiveRadiance+=diffuseColor.rgb*ydFill*vis*cEmission;
`;
function highlights(k){
 const mm=k.mm;
 if(mm.wallbox){
  const m=mm.wallbox,old=m.onBeforeCompile,key=m.customProgramCacheKey();
  m.onBeforeCompile=function(s,r){
   old.call(this,s,r);
   if(!s.fragmentShader.includes('vec3 cN='))return;
   s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    // The opal lining has a softer centre between the bottom rail and the
    // ash ledge above it. Only expose the emitter through the front face.
    vec3 panel=vCWorld-vec3(-184.966,bayLevel+.058,-34.326);
    bool side=panel.z<panel.x;
    vec2 pitch=vec2(side?1.04483:1.02456,.387);
    vec2 q=vec2(max(panel.z,panel.x)-.356,panel.y-1.511);
    vec2 edge=abs(fract(q/pitch)-.5)*pitch;
    float fall=smoothstep(.332,.522,edge.x)*.159+smoothstep(.114,.191,edge.y)*.091;
    float scatter=.045*cos(panel.y*2.124+.916*q.x);
    outgoingLight*=vec3(.918,.966,1.032)*(1.+scatter-fall);
    #include <opaque_fragment>
   `);
  };
  m.customProgramCacheKey=()=>key+'-opal-well';
 }
 // Woven microprisms, two staggered diode strips and the darker
 // perimeter of each shade. Integrate the small ribs at long range.
 for(const m of [mm.taskOpal,mm.taskDiffuser]){
  if(!m)continue;
  const orig=m.onBeforeCompile,key=m.customProgramCacheKey();
  m.onBeforeCompile=function(s,r){
   orig.call(this,s,r);
   s.vertexShader='varying vec2 taskUV;\n'+s.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\ntaskUV=position.xz;');
   s.fragmentShader='varying vec2 taskUV;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`
    #include <emissivemap_fragment>
    vec2 lateral=abs(taskUV);
    vec2 dim=1.-smoothstep(vec2(.432,.274),vec2(.502,.509),lateral);
    float lateralMask=(.459+.541*dim.x)*(.668+.332*dim.y);
    vec2 ripple=vec2(96.,29.)*taskUV;
    vec2 localAA=1.-smoothstep(vec2(.15),vec2(.605),fwidth(ripple));
    float groove=dot(localAA*cos(ripple*6.2831853),vec2(.051,.106));
    float diodes=.989+.066*cos(100.53*taskUV.x)*(1.-smoothstep(.012,.038,fwidth(taskUV.x)));
    totalEmissiveRadiance*=vec3(.938,1.,1.093)*(diodes+groove)*lateralMask;
   `);
  };
  m.customProgramCacheKey=()=>key+'-paired-opal';
 }
 mm.lamp.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   totalEmissiveRadiance*=vec3(2.458,2.752,3.283);
  `);
 };
 mm.lamp.customProgramCacheKey=()=>'yd-luminaire';
 if(mm.litbooks&&!k.editions){mm.litbooks.emissive.setHex(0xf0f7ff);mm.litbooks.emissiveIntensity=1.59;}
 if(!k.bakedTextures)return;
 // The polished tube returns reflect the two lightboxes and the ceiling
 // diffuser beside them. The reflection follows the actual cylindrical normal.
 const rails=mm.tubMetal;
 if(rails){
  const compiled=rails.onBeforeCompile,cache=rails.customProgramCacheKey();
  rails.onBeforeCompile=function(s,r){
   compiled.call(this,s,r);
   s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 Rrail=reflect(normalize(vCWorld-cameraPosition),cN);
    vec3 Prail=vCWorld-vec3(-184.966,bayLevel+.058,-34.326);
    vec3 shelfX=Prail+Rrail*((Prail.x-.16)/max(.0001,-Rrail.x));
    vec3 shelfZ=Prail+Rrail*((Prail.z-.16)/max(.0001,-Rrail.z));
    float ax=smoothstep(.052,.15,-Rrail.x)*(1.-smoothstep(4.33,4.79,abs(shelfX.z-4.943)))*
      (1.-smoothstep(1.02,1.31,abs(shelfX.y-2.262)));
    float az=smoothstep(.052,.15,-Rrail.z)*(1.-smoothstep(2.835,3.13,abs(shelfZ.x-3.5)))*
      (1.-smoothstep(.903,1.13,abs(shelfZ.y-2.475)));
    vec3 above=Prail+Rrail*((4.10-Prail.y)/max(.0001,Rrail.y));
    vec2 area=abs(above.xz-vec2(2.663,3.127));
    float softbox=smoothstep(.11,.55,Rrail.y)*(1.-smoothstep(.91,1.46,area.x))*
      (1.-smoothstep(.47,.82,area.y));
    float line=smoothstep(-.21,.41,Rrail.y)*(1.-smoothstep(.412,.89,Rrail.y));
    vec3 gloss=mix(vec3(.021,.024,.031),vec3(.131,.145,.163),.5+.5*Rrail.y);
    gloss+=vec3(.421,.447,.484)*line*(.911-.531*cNight);
    gloss+=vec3(.788,.812,.843)*max(ax,az)+vec3(1.94,1.87,1.82)*softbox;
    outgoingLight=mix(outgoingLight,gloss,.871)+.085*gloss*vis;
    #include <opaque_fragment>
   `);
  };
  rails.customProgramCacheKey=()=>cache+'-steel-reading-gallery';
 }
 if(k.cinemaColour&&mm.filmSpot){
  const m=mm.filmSpot;
  m.onBeforeCompile=s=>{
   s.uniforms.cinemaState=k.cinemaColour;
   s.fragmentShader='uniform vec4 cinemaState;\n'+s.fragmentShader.replace('#include <opaque_fragment>',
    'outgoingLight*=1.-cinemaState.a*.968;\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey=()=>'101-stage-spots';
 }
 const shared={ydFilm:k.cinemaColour??{value:new T.Vector4()},ydCutouts:{value:windowMask(k)},ydDatum:{value:k.ground},ydTask:k.taskLamp??{value:1},ydProj:{value:new T.Vector4()},ydSun:U.sun,ydCloud:U.cloud};
 k.updaters.push(()=>{const o=k.displays||{};shared.ydProj.value.set(o['放映机']?.visible?1:0,o['报告厅投影']?.visible?1:0,0,0);});
 for(const id of ['floor','read','desk','wood','veneer','carpet','solid','seat','textile','filmLeather','stone','acoustic','granite','alum','fieldNotes','jackets','boundCopy','newsprint','aisleLabel','boardScreen']){
  const m=mm[id];if(!m?.isMeshStandardMaterial)continue;
  const old=m.onBeforeCompile,cache=m.customProgramCacheKey();
  m.onBeforeCompile=function(s,r){
   old.call(this,s,r);
   if(!s.fragmentShader.includes('vec3 cN='))return;
   Object.assign(s.uniforms,shared);
   if(m===mm.alum)s.fragmentShader=s.fragmentShader.replace('#include <lights_physical_fragment>',`
    // The four-storey hall's central column has a satin paint finish.
    vec3 pier=vCWorld-vec3(-171.349,ydDatum+15.,-7.738);
    if(pier.y>.179&&pier.y<11.34&&dot(pier.xz,pier.xz)<.212){
     metalnessFactor=.056;
     roughnessFactor=.656;
    }
    #include <lights_physical_fragment>
   `);
   if(m===mm.carpet)s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   // Quarter-turned carpet tiles. The 512 px base repeat spans four tiles.
   // Each tile carries a different dye value and short runs of darker yarn.
   if(vCWorld.x> -217.9&&vCWorld.x< -160.&&vCWorld.z> -76.66&&vCWorld.z< -8.9){
    float deck=vCWorld.y-bayLevel;
    if(deck<10.12){
     vec2 uvCarpet=vCWorld.xz*1.648;
     vec2 tile=floor(uvCarpet);
     float across=mod(tile.x+tile.y,2.);
     vec2 st=mix(uvCarpet.yx,uvCarpet,across);
     vec2 yarn=vec2(51.,4.)*st;
     float fibre=1.-smoothstep(.28,.89,fwidth(yarn.x));
     vec2 d=fract((tile+.5)*vec2(.73149,.44761));
     float dye=fract((d.x+.643)*(d.y+.616)*43.417);
     vec2 n=fract(floor(yarn)*vec2(.33129,.49081));
     float thread=fract((n.x+.117)*(n.y+.401)*31.617);
     float scale=deck<5.1?1.:1.-smoothstep(10.,20.,abs(vCWorld.z+13.36));
     float shade=scale*(.254*(dye-.5)+.227*(thread-.5)*fibre-.063);
     vec3 wool=mix(vec3(.974,.981,1.053),vec3(.948,.919,.944),cNight);
     diffuseColor.rgb*=mix(vec3(1.),wool,scale)*(1.+shade);
    }
   }
   `);
   s.fragmentShader=header+s.fragmentShader.replace('vec3 totalDiffuse =',local+'\nvec3 totalDiffuse =');
   if(m===mm.read)ceilingFinish(s);
  };
  m.customProgramCacheKey=()=>cache+(m===mm.carpet?'-yd-carpet':m===mm.alum?'-yd-satin':'-yd-light9');
 }
}
export function centreLight(k){
 const mm=k.mm;
 roomLight(k,patches,
   [2.343,2.104,2.67,2.168,2.716,3.89,2.236,2.213,1.971,2.875,1.899,2.101,1.598,2.057,2.196,1.89,1.484,1.712],
   [.295,.258,.283,.267,.296,.369,.345,.356,.37,.342,.379,.346,.312,.36,.276,.318,.417,.399]);
 highlights(k);groupStudyLight(mm,sampleFinishes(k),0.701);
 const mirror=createRoomReflections({THREE:T,assets:k.assets,layout});
 const arr=Array.from({length:25},(_,i)=>i);
 const extras=layout.boxes.length>=49,upgrade=layout.boxes.length>=64;
 const upper=upgrade?[49,50,51,52]:[];
 const study=upgrade?[53,54,55,56,57,58]:[9,10,11];
 const court=upgrade?[59,60]:[];
 const lower=upgrade?[61,62,63]:[];
 mirror.apply(mm.studyGlass,{type:'glass',rooms:study,reach:.57,distance:22,strength:.196,grazing:.364,blur:.589});
 mirror.apply(mm.walnut,{type:'wood',rooms:[...study,...upper],reach:.55,distance:18,strength:.036,grazing:.093,blur:2.282});
 const exterior=layout.boxes.map((_,i)=>i).slice(25,36);
 const ssc=extras?[36,37,38]:[],south=extras?[39,40]:[];
 mirror.apply(mm.centrePane,{type:'glass',rooms:extras?[41,42,43,44,45,46,47,48,...lower]:[17,18,19,20,5],reach:.73,distance:71,strength:.396,grazing:.464,blur:.96});
 if(exterior.length)mirror.apply(mm.towerGlass,{type:'glass',rooms:exterior.concat(court,[8,9,10,11,13,14,15,16]),reach:.865,distance:139,strength:.259,grazing:.381,blur:.739});
 const glass=arr.filter(n=>n!==12&&n!==24).concat(ssc,south,upper);
 if(mm.gatePane)mirror.apply(mm.gatePane,{type:'glass',rooms:[0,1,4,5,...lower],reach:1.157,distance:21,strength:.288,grazing:.71,blur:.761});
 mirror.apply(mm.glass,{type:'glass',rooms:glass,reach:1.087,distance:44,strength:.256,grazing:.329,blur:.87});
 mirror.apply(mm.glaze,{type:'glass',rooms:glass,reach:.892,distance:42,strength:.348,grazing:.319,blur:.886});
 mirror.apply(mm.desk,{type:'wood',rooms:arr.concat(upper),reach:.46,distance:22,strength:.044,grazing:.18,blur:2.327});
 mirror.apply(mm.wood,{type:'wood',rooms:[1,2,4,6,10,11,12,13,14,15,16,17,18,19,20,...ssc,...upper],reach:.72,distance:25,strength:.071,grazing:.213,blur:1.964});
 mirror.apply(mm.alum,{type:'metal',rooms:[3,5,6,7,8,10,12,15,16,17,18,...upper],reach:.581,distance:29,strength:.124,grazing:.156,blur:1.986});
 mirror.apply(mm.tile,{type:'floor',rooms:[18,19,20,21,22,...south],reach:1.12,distance:43,strength:.091,grazing:.283,blur:1.369});
 let dynamic;
 if(k.bakedTextures){
  coatFloor(mm.tile,'vCWorld','cN',{f0:.039,sharp:.00183,rough:.0062,contrast:.693});
  dynamic=polishPlanes(k,[[0,0,0,[[-256.61,-170.404,24.198,64.128,.058,3.78],[-277.52,-260.677,-.2,21.33,.058,3.78]]]]);
 }
 let storeRelease;
 if(k.bakedTextures&&!k.rawBake){
  const panes=[mm.studyGlass];
  for(const door of k.doors)if(door.label==='南方科技大学品牌文化店门'){
   door.pivot.traverse(o=>{
    if(o.material?.transparent)panes.push(o.material);
    else if(o.material?.isMeshStandardMaterial){
     o.material.color.setHex(0x3a4347);
     o.material.metalness=.457;o.material.roughness=.277;
    }
   })
  }
  storeRelease=arcadeGlass(panes,porchPoint(0,45.876),porchPoint(0,49.694),k.ground+5,k.ground+9.614,{day:.058,night:.61,power:.199,reach:14});
 }
 k.updaters.push(()=>mirror.setNight(k.night.value));
 return result=>{
  cabinetEdges(k,result);
  const prior=result.dispose;
  result.dispose=()=>{storeRelease?.();dynamic?.dispose();mirror.dispose();prior();};
  return result;
 };
}
