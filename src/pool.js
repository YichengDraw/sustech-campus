import {T,D,V,H,PI,TAU,point,relative,standard,addBox,spawn,clamp,rng,lerp,signal as U} from './base.js';
import {Batch,Soup,sign} from './geom.js';
import {frame,pitchFrame} from './sportsKit.js';
import {glazedEdge} from '../hydro/coping.js';
import {poolDeck,steelLadders} from '../hydro/apron.js';
import {lanes,pitch,centre} from '../hydro/racing.js';
import {laneLines} from './lanesWater.js';
import {pennants} from '../hydro/markers.js';
import {clubCorner} from '../hydro/coach.js';
import {training} from './training.js';

export function swimmingPool(ctx){
 const {k,ground}=ctx,{b,inside,trim,ground:g}=k;
 let data=D.g.water.find(q=>q.k==='533170987'),ring=data.rings[0],c=[0,0];
 for(let p of ring){c[0]+=p[0]/4;c[1]+=p[1]/4}
 let spec=pitchFrame({c,ring,y:data.y,name:'游泳池',k:data.k});
 const f=frame(spec,new T.Group()),{x,z,y,l,P,a,L,W}=f,half=L*.5,R=W*.5,top=.243;
 D.pool={...f,top};training(k.all,f,top);
 const pl=(u,v,h)=>l(u,v,h),box=(u,v,h,w,d,t,c,hit=false,bat=b,m='white',shadow=true)=>bat.box(m,...pl(u,v,h),w,t,d,a,c,hit,shadow);
 D.pool.laneSpacing=pitch;D.pool.laneCount=lanes;
 const grate=poolDeck(k,f,top);steelLadders(k,f,top);glazedEdge(k,f,top);
 for(let s of [-1,1]){
  // Overflow gutter extends around all four sides.
  box(0,s*(R+.282),top+.012,L+.377,.228,.018,0xffffff,false,b,grate,false);
  box(s*(half+.264),0,top+.012,.245,W+.22,.018,0xffffff,false,b,grate,false);
  for(let j of [-1,1]){
   box(0,s*(R+.301)+j*.091,top+.022,L+.777,.007,.013,0x788283,false,b,'white',false);
   box(s*(half+.265)+j*.091,0,top+.023,.007,W+.73,.013,0x788283,false,b,'white',false)
  }
  for(let i=0;i<lanes;i++){
   let v=centre(i),u=s*(half+.513);
   box(u,v,top+.248,.391,.41,.483,0xe6e7e2,true);
   box(u-.076*s,v,top+.519,.696,.711,.085,0xf8f5ef,true);
   box(u-.081*s,v,top+.571,.651,.65,.021,0x287cb4,false,b,'white',false);
   (D.jumpLinks??=[]).push([pl(u+.92*s,v,top+.005),pl(u-.077*s,v,top+.562)]);
   let face=sign(String(i+1),'',{ratio:.79,color:'#194072',pixels:128});
   for(let j of [-1,1])trim.label(face,...pl(u+.201*j,v,top+.263),.209,.284,a+PI/2*j)
  }
 }
 laneLines(k.trim.group,f,data);
 pennants(f,k,top);clubCorner(k,f,top,ctx.climate);
 spawn('风雨操场 · 露天游泳池',...pl(-half-2.172,.064,top+1.676),...pl(18.512,0,-1.287),'运动',{aliases:['游泳馆','游泳池'],desc:'从池边下水后可自由游泳，靠近池边按 E 上岸。'});
 spawn('游泳池 · 出发台',...pl(-half-.391,0,top+2.259),...pl(8.59,0,-.883),'运动')
}
export const poolFragment=`
 if(poolMode>.5){
  // The refracted ray can hit the floor or any of the four end faces.
  // Resolve this even when a point is outside the camera or behind the deck.
  vec3 down=refract(-e,N,.75018755);
  vec2 p=poolSpace(x),dir=poolAxes*down.xz/max(.31,-down.y);
  vec2 clip=(halfBasin-p*sign(dir))/max(abs(dir),vec2(.0001));
  float drop=clamp(1.55+vWorld.y-34.64,1.447,1.661);
  float depth=max(.003,min(drop,min(clip.x,clip.y)));
  vec2 uv=p+dir*depth;
  float floorZone=step(drop-.002,depth);
  bool endFace=clip.x<clip.y;
  float height=depth+34.64-vWorld.y;
  vec2 px=fwidth(mix(vec2(endFace?uv.y:uv.x,height),uv,floorZone));
  float size=max(px.x,px.y);
  vec3 tileCol=poolGlaze(uv,height,floorZone,endFace,px);
  vec3 sun=refract(-sunDir,vec3(0.,1.,0.),.75018755);
  float beam=depth/max(.31,-sun.y),path=depth/max(.31,-down.y);
  vec2 entry=uv-poolAxes*sun.xz*beam;
  float shadow=ropeIrradiance(entry,depth,size);
  float flux=solarFocus(uv);
  vec3 sigma=vec3(1.63,.268,.206),column=vec3(.0012,.061,.121);
  float cloud=wetness*.84;
  float openSky=1.;
  #ifdef RESOLVED_WATER
   cloud=overcast;
   sigma=aquaSigma;column=aquaDeep;
   openSky=dryLight(vec3(poolWorld(entry).x,34.667,poolWorld(entry).y));
  #endif
  float air=(1.-night);
  float sat=clamp(sunDir.y,0.,1.);
  float key=air*(1.-.954*cloud)*smoothstep(-.02,.418,sat);
  float sky=(.126+.874*air)*(.637+.15*sqrt(sat))*(1.-cloud*.277);
  float caustic=mix(1.,flux,.28+.72*floorZone);
 if(floorZone<.5&&basinWalls>.5){
  float transmission=onWall(uv,endFace,-height,sunDir)*5.55556;
  caustic=.11+1.045*transmission;
 }
  vec3 sourceTint=mix(vec3(1.,.758,.52),vec3(1.,.987,.947),smoothstep(.07,.54,sat));
  vec3 ground=tileCol*exp(-beam*sigma*.762);
  vec3 diffuse=sky*vec3(.76,.918,1.12)*(.804+.196*openSky);
  // Focusing redistributes the direct part, never the sky term.
  diffuse+=sourceTint*(.887*key*openSky*shadow*caustic);
  vec3 flood=poolFlood(uv,height,night)*exp(-height*sigma*.976);
  // Large, overlapping lamp heads leave a soft, nearly shadowless pool.
  vec3 artificial=flood*tileCol*mix(.87,1.,floorZone);
  vec3 trans=exp(-path*sigma);
  vec3 inscatter=column*(.137+.86*air)*(.823+.174*openSky);
  water=(ground*diffuse+artificial)*trans+inscatter*(1.-trans);
  #ifdef RESOLVED_WATER
   if(coastActive>.5&&dis<34.){
    // Replace the reconstructed floor only where the opaque depth shows a
    // nearer immersed object e.g. the ladder rails, a kickboard or a ball.
    vec2 src=gl_FragCoord.xy*coastTexel;
    float z=depthAt(src);
    float h=depthBelow(src,z,vWorld.y);
    if(h>-.006&&h<depth-.027){
     vec3 entryView=(viewMatrix*vec4(vWorld,1.)).xyz;
     vec3 d=mat3(viewMatrix)*down;
     float s=max(.002,h)/max(.31,-down.y);
     vec2 loc=targetUv(entryView+d*s);
     float d1=depthAt(loc);
     float wet=depthBelow(loc,d1,vWorld.y);
     float visibility=rim(loc)*(1.-smoothstep(.018,.092,abs(h-wet)))*smoothstep(-.006,.013,wet);
     vec3 elem=texture2D(coastColor,loc).rgb;
     vec3 dr=vec3((2.*src-1.+coastShift)/lens,-1.)*mat3(viewMatrix);
     if(onLadder(poolSpace(cameraPosition.xz+dr.xz*z)))visibility=0.;
     water=mix(water,mix(inscatter,elem,exp(-sigma*s)),visibility);
    }
    if(abs(p.y)>halfBasin.y-1.92&&abs(p.x-ladderOrigin(p.x))<1.96){
     vec4 rail=ladderHit(p,vWorld,down,path,size,air,key*openSky,sigma,inscatter);
     water=mix(water,rail.rgb,rail.a*(1.-smoothstep(23.,34.,dis)));
    }
   }
  #else
   f=.057+.887*pow(1.-cosT,4.6);
  #endif
 }
`;
