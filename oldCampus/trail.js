import {T,D,V,col,PI,TAU,rng,landmarkGroup,signal as U} from '../src/base.js';
import {Soup,paintTexture,SERIF} from '../src/geom.js';
import {leaves,crownCard} from '../src/vegetation.js';
import {markerSites,hills,labelFor} from './markers.js';
import {markerGarden} from './markerGarden.js';
import {boardHeight} from './boardwalk.js';
import {mat,frame} from './site.js';

const SW=768,SH=488,gw=.597,th=.078,foot=.524,top=foot+.76;
// Two generations of inscriptions share a mask texture. A narrow dark edge around the gold follows the engraved strokes.
function stelae(){
 const titles=['屋背岭遗址','屋背岭遗址（无名岭遗址）','屋背岭遗址（麻坑窝遗址）','','屋背岭遗址（上面光村东遗址）','屋背岭遗址（杨屋村后山遗址）','屋背岭遗址（公婆岭遗址）'];
 const caption=['','Wumingling','Makengwo','','East Shangmianguang Village','the Rear Hill of Yangwu Village','Gongpoling'];
 const atlas=paintTexture('sustech-stones-june-2025',SW*4,SH*4,(ctx,w,h)=>{
  ctx.fillStyle='#202020';ctx.fillRect(0,0,w,h);
  const rand=rng(200606),typeset='"STKaiti","Kaiti SC","KaiTi",'+SERIF;
  for(let index=0;index<15;index++){
   const key=index===6?4:index%8;
   if(index===7||index===11)continue;
   ctx.save();ctx.translate(index%4*SW,(index/4|0)*SH);ctx.beginPath();ctx.rect(0,0,SW,SH);ctx.clip();
   // Mineral deposits and short, tapering trails from the top edge of polished granite.
   for(let j=0;j<28;j++){
    let x=rand()*SW,u=2+rand()*10,d=Math.min(SH*.616,6+SH*rand()**4);
    let gradient=ctx.createLinearGradient(x,0,x+rand()*3,d);
    gradient.addColorStop(0,'rgba(128,128,128,'+(.028+rand()*.16)+')');
    gradient.addColorStop(1,'rgba(95,104,90,0)');
    ctx.fillStyle=gradient;ctx.fillRect(x,0,u,d)
   }
   function carve(text,left,y,length,sz,weight=500,span=1,font=SERIF){
    const chars=Array.from(text),p=length/chars.length;
    ctx.save();ctx.translate(left,y);ctx.scale(1,span);ctx.font=weight+' '+sz+'px '+font;
    ctx.textAlign='center';ctx.textBaseline='middle';
    for(let k=0;k<chars.length;k++){
     const x=p*(k+.5),s=chars[k];
     ctx.fillStyle='#000000';ctx.fillText(s,x-.91,1.61,p);
     ctx.fillStyle='#797979';ctx.fillText(s,x+.81,-.61,p);
     ctx.fillStyle='#fafafa';ctx.fillText(s,x,0,p);
    }
    ctx.restore()
   }
   if(index<8){
    const university=index===6;
    carve(university?'大学城遗址文物保护点':'南山区商周时期墓葬遗址文物保护点',38,71,university?367:490,26,500);
    const name=hills[key]+'商周时期墓葬遗址',fs=Math.floor(661/name.length);
    carve(name,54,249,660,fs,670,key===4?1.249:.947,typeset);
    carve('南山区人民政府',497,407,181,23);
    carve('二〇〇六年六月',497,444,181,23);
   }else{
    carve('广东省文物保护单位',190,81,390,40,600);
    ctx.fillStyle='#dedede';ctx.font='bold 11px Georgia';ctx.textBaseline='middle';ctx.textAlign='center';
    ctx.fillText('Historical and Cultural Site Protected at the Guangdong Provincial Level',385,117,403);
    const name=titles[key];
    const w=key===0?261:Math.min(687,name.length*51);
    carve(name,(SW-w)/2,229,w,Math.min(52,w/name.length),700,.84,typeset);
    ctx.font='bold '+(key===0?28:21)+'px Georgia';
    ctx.fillStyle='#fafafa';ctx.fillText('Ruins of Wubeiling'+(key?' (Ruins of '+caption[key]+')':''),384,289,679);
    carve('广东省人民政府',272,392,222,29,600);
    carve('二〇二二年七月二十三日公布',195,442,378,26,500);
    // Gilded roundel in the upper-left corner of the pale stone.
    ctx.translate(94,87);ctx.strokeStyle='#18e915';
    for(let d of [35,40,53,57]){ctx.lineWidth=d===40?3.5:2.4;ctx.beginPath();ctx.arc(0,0,d,0,TAU);ctx.stroke()}
    for(let j=0;j<24;j++){ctx.rotate(PI/12);ctx.beginPath();ctx.moveTo(18,28);ctx.bezierCurveTo(8,32,3,37,-8,31);ctx.stroke()}
    ctx.lineWidth=1.71;
    for(let j=0;j<35;j++){ctx.rotate(TAU/35);ctx.strokeRect(-1.55,42.7,4.1,5.29)}
   }
   ctx.restore()
  }
 },true);
 const m=mat('六月界碑 · 鎏金刻字',0xffffff,{map:atlas,vertexColors:true,roughness:.474,metalness:.152});
 m.onBeforeCompile=s=>{
   s.uniforms.markerRain=U.wet;s.uniforms.siltMap={value:D.tex.plaster};s.uniforms.markerDetail={value:D.tex.concrete};
   s.fragmentShader='uniform float markerRain; uniform sampler2D siltMap; uniform sampler2D markerDetail;\n'+s.fragmentShader;
   s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','').replace('#include <map_fragment>',`
    #include <color_fragment>
    vec3 marks=texture2D(map,vMapUv).rgb;
    bool isIvory=diffuseColor.r>.496;
    float sealInk=max(marks.g-marks.r,0.);
    float written=max(marks.r,sealInk);
    vec2 grainUV=vMapUv*vec2(3.,2.);
    vec3 grit=texture2D(siltMap,grainUV*1.57).rgb;
    float gold=smoothstep(.225,.635,written);
    float grit2=texture2D(markerDetail,grainUV*3.74).r;
    vec3 lettering=mix(vec3(.435,.259,.068),vec3(1.,.846,.451),.47+1.164*(grit.r-.134));
    if(isIvory)lettering=mix(vec3(.296,.018,.055),vec3(.78,.55,.139),smoothstep(.0,.412,sealInk));
    vec3 face=diffuseColor.rgb*(.678+grit.r*.743+grit2*1.06)*clamp(.55+3.5*written,.45,1.237);
    diffuseColor.rgb=mix(face*(1.-.24*markerRain),lettering,gold);
   `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(.456+.19*grit2-.164*gold-.216*markerRain,.105,.81);')
    .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=mix(.044,isIvory?.164:.375,gold);')
    .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=(isIvory?.027:.114)*gold*lettering;');
 };
 m.customProgramCacheKey=()=> 'heritage-engraving-2';return m;
}
function pedestal(S,F,site,mats){
 const {group,base,face}=mats,mask=new Soup(),body=new Soup();
 const p=F.at,key=site.hill,r=rng(9888+Math.round(site.x*19));
 const index=site.province?8+key:site.id==='school'?6:key;
 const slate=site.province?0xeee8e2:site.id==='north'?0x54433e:[0x42484b,0x383d3c,0x393d3e,0x3d4646,0x675550,0x4b4440,0x4f545a][key];
 const cap=site.id==='police'?0xb0afa0:0xd7d2be;
 // Each row is an actual ledge with a chamfer, including both reveals under the top course.
 const courses=[[-.72,.706,.239,0x807970],[.022,.706,.239,0x8b8374],[.047,.682,.216,0xa79d85],[.054,.654,.183,0x8a806e],[.072,.642,.163,0xafa990],[.326,.642,.163,0xcac5b5],[.368,.642,.163,0x908e79],[.382,.658,.181,0x8e8775],[.397,.689,.204,0x77715d],[.411,.713,.23,0x959080],[.426,.718,.234,0xb4b0a2],[.508,.718,.234,cap],[.524,.703,.217,cap],[.524,.597,.078,cap],
  [top-.008,gw,th,slate],[top,gw-.008,th-.008,0x737370],[top,.0002,.0002,0x606366]];
 const edges=(w,d,y)=>[[-w,d],[w,d],[w,-d],[-w,-d]].map(([x,z])=>p(x,z,y));
 for(let j=1;j<courses.length;j++){
  const [y,w,d,c]=courses[j],[ly,lw,ld]=courses[j-1],u=edges(lw,ld,ly),v=edges(w,d,y);
  for(let k=0;k<4;k++){
   const t=(k+1)%4;
   if(j===14&&k===0){
    mask.quad(u[k],u[t],v[t],v[k],slate,.24911,.2482,(index%4+.002)/4,1-((index/4|0)+.998)/4);
   }else{
    let l=(k%2?d:w)*2,b=Math.hypot(y-ly,w-lw,d-ld);
    body.quad(u[k],u[t],v[t],v[k],col(c).multiplyScalar(1.07-.128*r()),l/.854,b/.854,.151*k,ly/.854)
   }
  }
 }
 const mesh=body.toMesh(base,true,true);mesh.name='麻石底座 · '+hills[key];group.add(mesh,mask.toMesh(face,false,true));
 S.solid(F,0,0,foot*.5-.271,1.426,.457,foot+.542);
 S.solid(F,0,0,foot+.38,1.196,.166,.76);
}
// Short irregular groundcover. The large fronds stop below the lettering.
function edgePlant(S,root,site,items,seed){
 const r=rng(seed),spray=new Soup(),blooms=new Soup(),mats=leaves('oak');
 const at=(x,z,h=0)=>{let [u,v]=xy(x,z);return V(u,S.H(u,v)+h,v)};
 const xy=(u,v)=>{let c=Math.cos(site.yaw),s=Math.sin(site.yaw);return [site.x+c*u+s*v,site.z+c*v-s*u]};
 for(let [u,v,d,h,hue,flowers=0] of items){
  const middle=at(u,v,h*.34);
  for(let j=0;j<Math.max(54,Math.floor(d*142));j++){
   let a=j*2.399963,dd=d*Math.sqrt(r()),x=Math.cos(a)*dd,z=Math.sin(a)*dd,y=h*Math.sqrt(1-dd*dd/(d*d));
   let p=at(u+x,v+z,y*(.06+.58*r())-.064),tip=at(u+x*1.255,v+z*1.255,y*(.78+.47*r())+.037);
   let shade=col(hue).multiplyScalar(2.081+2.324*r()+y*.95);
   shade.r*=1.457;shade.b*=2.483;
   crownCard(spray,p,tip,.293+r()*.237,(r()-.5)*4.85,shade,middle);
   if(flowers&&r()<.312){
    for(let k=0;k<4;k++){
     let t=tip.clone().add(V(.112*(r()-.5),.074*r(),.11*(r()-.5))),b=t.clone().add(V(.018,.009,0)),l=t.clone().add(V(.006,.028,.004));
     blooms.tri(t.toArray(),b.toArray(),l.toArray(),col(flowers).multiplyScalar(.706+r()*.276))
    }
   }
  }
 }
 if(spray.i.length)root.add(spray.toMesh(mats,true,true));
 if(blooms.i.length){
  const petals=mat('散花 · 石碑前',0xffffff,{vertexColors:true,side:T.DoubleSide});
  root.add(blooms.toMesh(petals,false,true));
 }
}
function atFeet(S,root,s,mats){
 const {x,z,yaw,id}=s,a=frame(x,z,yaw,S.H(x,z));
 const shade=new Soup();
 const size=s.pair?1.892:1.093;
 const surface=(u,v)=>{let [xx,zz]=a.xy(u,v);return [xx,S.H(xx,zz)+.017,zz]};
 for(let j=0;j<4;j++)for(let k=0;k<3;k++){
   const u=size*(.5*j-1),v=.458*k-.687;
   shade.quad(surface(u,v+.458),surface(u+.5*size,v+.458),surface(u+.5*size,v),surface(u,v),0xffffff,.25,1/3,.25*j,(2-k)/3);
 }
 root.add(shade.toMesh(mats.shadow,false,false));
 const pine=0x57804a,grid=0x73954b,moss=0x446738,dark=0x405d2f,bright=0xb3bd36;
 const near=[[.89,-.293,.38,.43,pine],[-.787,-.145,.301,.432,grid]];
 switch(id){
 case 'banyan':near.push([-.68,.746,.37,.413,bright],[-.362,.865,.377,.378,dark],[.212,.982,.432,.335,bright],[.75,.617,.541,.547,pine,0xef3376],[1.32,.774,.637,.424,moss],[1.723,.375,.527,.483,pine],[-1.315,1.118,.691,.38,pine,0xee768b],[-1.628,-1.116,.842,.831,grid]);break;
 case 'police': case 'slope':case 'school': near.length=0;break;
 case 'north':near.length=0;near.push([-1.68,-.04,.648,.761,dark],[1.73,-.33,.542,1.24,pine],[1.64,.62,.716,.313,grid,0xf4ac20],[.19,.904,.671,.397,pine],[-.789,.891,.679,.425,pine],[.893,.84,.702,.341,moss]);break;
 case 'gongpo':near.push([.187,.622,.658,.429,moss],[-.577,.671,.703,.328,pine],[-.919,-.879,.944,.914,grid]);break;
 case 'palms':near.length=0;break;
 case 'west': near.push([-.886,.381,.486,.39,grid,0xf27c7d],[-1.113,-.707,.5,.543,moss,0xf7565e]);break;
 case 'court':near.length=0;break;
 case 'diamond':near.push([.869,.158,.424,.563,0x985968],[1.356,-.31,.461,.496,bright],[-.553,.46,.482,.262,grid],[-1.146,.117,.616,.476,dark]);break;
 case 'business':near.push([1.251,.051,.619,.617,moss],[-1.262,.086,.443,.573,grid]);break;
 default:near.push([-.53,.254,.379,.48,pine],[.699,.127,.539,.642,moss],[1.113,-.964,.745,1.331,dark],[-.903,-.711,.613,.987,grid]);
 }
 if(!markerGarden(S,root,s,a)&&near.length)edgePlant(S,root,s,near,Math.round(16*x+82*z));
}
export function heritage(siteRoot){
 const loose=new T.Group();
 loose.name='九山 · 文保碑';siteRoot.loose.add(loose);
 const base=mat('浅灰花岗石 · 雨痕',0xffffff,{map:D.tex.plaster,normalMap:D.tex.plasterN,normalScale:new T.Vector2(.44,.44),vertexColors:true,side:T.DoubleSide});
 base.color.setRGB(3.19,3.29,3.376);
 const face=stelae(),shadow=D.mats.contact;
 for(let site of markerSites){
  const S=site.id==='west'?{...siteRoot,H:(x,z)=>siteRoot.H(x,z)+boardHeight(x,z)}:siteRoot;
  const {x,z,yaw}=site,footing=S.H(x,z),F=frame(x,z,yaw,footing-(site.sink||0));
  const group=new T.Group(),border=new T.Group();group.name=labelFor(site);loose.add(group);group.add(border);
  landmarkGroup(group,x,z,173);landmarkGroup(border,x,z,62);
  const mats={group,base,face,shadow};
  if(site.pair){
   const u=.756*site.pair;
   pedestal(S,F.move(u,0,.074),{...site,province:true},mats);
   pedestal(S,F.move(-u,0,-site.oldInset),site,mats);
  }else pedestal(S,F,site,mats);
  atFeet(S,border,site,mats);
  const rabbits=site.id==='banyan',look=rabbits?F.at(-.212,.54,.485):F.at(0,.079,foot+(site.pair?.283:.374)),[sx,sz]=rabbits?F.xy(-.46,4.53):site.id==='east'?F.xy(.553,2.134):F.xy(site.pair?-.137:-.207,site.pair?3.18:site.id==='police'||site.id==='palms'?1.814:2.534);
  const source=site.source==='约址'?'依据旧照与地图推测碑位。':'';
  S.spawn(labelFor(site),[sx,S.H(sx,sz)+1.65,sz],look,source+site.note,'风景');
  S.interact.push({pos:look,reach:rabbits?5.17:3.667,label:'读碑 · '+hills[site.hill],action:()=>site.note});
 }
}
