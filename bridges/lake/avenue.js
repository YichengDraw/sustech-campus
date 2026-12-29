// Lixin Road. The left edge carries the footpath and flowers. The shorter
// railing opposite backs onto the planted shore, before the path junction.
import {D,H,T,PI,TAU,point,lerp,smooth,rng,lightDot,addBox,spawn,standard} from '../../src/base.js';
import {Soup,CN,paintTexture,sign} from '../../src/geom.js';
import {axis,mesh,tactile,tiles,tint} from './kit.js';
import {rails,deck,headPlate} from './rail.js';
import {garden} from './garden.js';
import {chaseShade} from './chase.js';
const yellow=0xe5ae4b;
function lampSign(){
  const key='lake-speed';
  const map=paintTexture(key,280,472,(c,w,h)=>{
    c.fillStyle='#eeeee8';c.fillRect(0,0,w,h);
    function circle(y,color){
      c.fillStyle=color;c.strokeStyle='#ce3127';c.lineWidth=13;
      c.beginPath();c.arc(140,y,83,0,TAU);c.fill();c.stroke();
    }
    circle(104,'#15467c');circle(291,'#f6f6ef');
    for(let k of [-1,1]){
      c.beginPath();c.moveTo(140+57*k,47);c.lineTo(140-57*k,161);c.stroke();
    }
    c.fillStyle='#222522';c.textAlign='center';c.textBaseline='middle';
    c.font='700 104px Arial';c.fillText('30',140,297);
    c.font='600 45px '+CN;c.fillText('全路段',140,422);
    c.strokeStyle='#999a97';c.lineWidth=3;c.strokeRect(3,3,w-6,h-6);
  });
  return standard(key,0xffffff,.65,.03,{map});
}
function lamps(b,path,W,u,kind){
  const v=-W(u)-.322,a=path.at(u).a;
  const [x,y,z]=path.p(u,v),fac=a+PI*.5;
  const l=(s,t,h)=>{const [X,Z]=point(x,z,a,s,t);return [X,y+h,Z]};
  b.disk('steel',x,y+.247,z,.114,.50,0,0x9a9b93,10,true,.79);
  b.disk('tint',x,y+3.36,z,.077,6.725,0,0x545f61,12,true,.68);
  addBox(x,y+1.6,z,.166,3.2,.166,0,{group:'lamp'});
  for(let [k,h,leng] of [[1,6.23,1.62],[-1,4.62,.99]]){
    b.rod('tint',l(0,0,h-.14),l(0,k*.19,h+.029),.046,0x545e62);
    b.rod('tint',l(0,k*.18,h+.028),l(0,k*leng,h+.19),.047,0x606a70);
    b.box('darkMetal',...l(0,k*leng,h+.187),.24,.094,.691,[k*.102,a,0]);
    b.box('lamp',...l(0,k*leng,h+.137),.202,.022,.619,[k*.102,a,0],0xfff2d3,false,false);
    lightDot(...l(0,k*leng,h+.034),k===1?37:18,k===1?13:9);
  }
  if(kind==='speed'){
    b.box('tint',...l(.136,0,2.96),.817,1.383,.05,fac,0xe1e1d9);
    b.label(lampSign(),...l(.164,0,2.96),.802,1.352,fac);
    for(let h of [2.57,3.36]){
      b.box('steel',...l(.092,0,h),.674,.037,.044,fac,0xa9a69d);
      b.disk('aluminium',...l(0,0,h),.084,.047,0,0xd3cbc1);
    }
  }
  if(kind==='cctv'){
    b.rod('aluminium',l(0,0,4.22),l(0,.875,4.22),.036);
    b.disk('aluminium',...l(0,.83,4.13),.133,.174,0,0xffffff,9);
    b.oval('darkMetal',...l(0,.83,4.024),.103,.12,.103);
    b.box('white',...l(-.175,0,2.8),.226,.483,.307,a,0xd1cbc1);
  }
}
function roadside(b,path,W,u){
  const [x,y,z]=path.p(u,W(u)+1.096),a=path.at(u).a;
  b.disk('tint',x,y+.324,z,.113,.64,0,0xaf3431,10);
  b.disk('tint',x,y+.64,z,.138,.079,0,0xbc3831,10);
  b.oval('tint',x,y+.69,z,.118,.079,.118,0,0xd9482e);
  for(let s of [-1,1]){
    const [X,Z]=point(x,z,a,.154*s,0);
    b.rod('tint',[x,y+.496,z],[X,y+.496,Z],.065,0xe04835,8);
  }
  b.disk('tint',x,y+.045,z,.15,.081,0,0x902622,9);
  addBox(x,y+.335,z,.205,.7,.205,a);
  for(let at of [u-11.72,u+10.49]){
    const [X,Y,Z]=path.p(at,W(at)+.57),ang=path.at(at).a-PI*.5;
    b.box('white',X,Y+1.136,Z,.213,2.27,.055,ang,0xf5f1d7);
    for(let j=0;j<5;j++){
      let [x,z]=point(X,Z,ang,0,.032);
      b.box('white',x,Y+.278+j*.427,z,.151,.307,.009,[0,ang,.322],0xb63627,false,false);
    }
  }
}
function markings(b,s,path,W,park,entry){
  const roadEnd=path.length;
  for(let [key,atStart] of [['639323924',true],['580326324',false]]){
    const spur=D.g.roads.find(t=>t.k===key);
    if(!spur)continue;
    // Only move the tip at the road. The segment through the hillside
    // preserves the same side, guide width and terminal offset.
    const q=axis(spur.pts),v=-.31*spur.w;
    q.ribbon(s,atStart?4.48:.7,q.length-(atStart?.7:4.27),v-.105,v+.105,.034,0xd7b466,2,1.68);
  }
  const line=(start,end,v,w,c,h=.014)=>path.ribbon(s,start,end,u=>v(u)-w/2,u=>v(u)+w/2,h,c,2);
  const side=(from,to,d)=>line(from,to,u=>d*(W(u)-.174),.124,yellow);
  const edges=[[0,entry-6.15],[entry+6.15,roadEnd]];
  for(let [a,z] of edges)side(a,z,-1);
  side(.025,roadEnd-.041,1);
  for(let [a,z] of [[.142,park-2.16],[park+2.075,entry-2.17],[entry+2.165,roadEnd-.155]]){
    const n=Math.max(1,Math.round((z-a)/5.88)),d=(z-a)/n;
    for(let j=0;j<n;j++)line(a+(.22+j)*d,a+(.74+j)*d,()=>0,.135,0xf3eee0);
  }
  for(let side of [-1,1]){
    // Lowered kerb at the side-road entrance and the park crossing.
    const ranges=side===-1?edges:[[0,roadEnd]];
    for(let [a,z] of ranges)path.parts(a,z,.925,(i,j)=>{
      const Y=u=>.015+.054*smooth(1.99,2.87,Math.abs(u-park))*
        (side>0?1:smooth(6.17,7.1,Math.abs(u-entry)));
      b.beam('white',path.p(i+.003,side*W(i),Y(i)),path.p(j-.003,side*W(j),Y(j)),.091,.161,0xcfccc2);
    });
  }
  for(let u of [park-7.85,park+8.07]){
    const w=W(u)-.23,a=path.at(u).a,n=Math.round(2*w/.46);
    for(let i=0;i<n;i++){
      const v=-w+2*w*(i+.5)/n;
      b.box('white',...path.p(u,v,.017),.351,.038,2*w/n-.006,a,i%2?0xe1a330:0x3a3933,false,false);
    }
  }
  crossLettering(b);
  const mark=sign('慢','',{ratio:1,pixels:182,color:'#e7ad42',tracking:0});
  for(let d of [-1,1]){
    const u=park-11.47*d,a=path.at(u).a-d*PI/2;
    b.label(mark,...path.p(u,W(u)*.48*d,.026),1.28,2.358,[-PI/2,a,0]);
  }
  // Long grates sit flush with the asphalt, just inside the kerb line.
  for(let u of [6.39,19.29,32.84,54.44,63.24]){
    const v=-W(u)+.254,a=path.at(u).a;
    b.box('tint',...path.p(u,v,.019),.591,.012,.294,a,0x535849,false,false);
    for(let j=-5;j<=5;j++)b.box('white',...path.p(u+j*.048,v,.026),.022,.006,.216,a,0x30302b,false,false);
  }
}
export function avenue(b,s,road1,road2){
  const path=axis([...road1.pts,...road2.pts.slice(1)]);
  const park=path.stations[road1.pts.length-1],entry=path.stations.at(-2);
  const W=u=>lerp(road1.w*.5,road2.w*.5,smooth(park-5.61,park+2.09,u));
  const west=u=>-W(u)-road1.side+.017;
  const full=u=>W(u)+road1.side-.017;
  const east=u=>W(u)+.185;
  const end=entry-6.153;
  const g=garden(b,[28,-349],600,91,217);
  // Preserve both 6.153 m setbacks on either side of the Jiuhua entrance.
  // The northern sidewalk continues through the trees beyond the rail.
  deck(b,path,.21,end,west,full,'drive');
  rails(b,path,.34,end,west,-1,'drive',g);
  rails(b,path,2.68,26.85,east,1,'drive',g);
  headPlate(b,path,2.68,east(2.68),'追光桥',1.189);
  const turf=new Soup();
  path.ribbon(turf,2.68,26.85,u=>east(u)+.123,full,.091,0x547132,1);
  for(const [a,z] of [[.04,end],[entry+6.153,path.length]]){
    const height=u=>.027+.034*smooth(2.13,3,Math.abs(u-park))*smooth(6.215,7.33,Math.abs(u-entry));
    tiles(b,path,a,z,west,u=>-W(u)-.062,height,'road','立心路西侧砖道');
    tactile(b,path,a,z,u=>-W(u)-.99,u=>height(u)+.013);
  }
  let r=rng(651);
  for(let j=0;j<45;j++){
    let u=3.14+j*.518;
    g.mound(path.p(u,W(u)+1.114+r()*.329,.194),.422,r()*.26+.234,.461,path.at(u).a,
      tint(0x66883f,.79+.49*r()),6,j%6?0:0xd94245,true);
  }
  mesh(b,turf,standard('lake-turf',0xffffff,.936,0,{vertexColors:true,map:D.tex.meadow}),'立心路花带',false);
  for(let j=0;j<5;j++){
    const u=1.226*j+.469;
    g.reeds(path.p(u,W(u)+2.608),.71,.522,j<3?3.25:2.83,11,0x668041);
    for(let k of [-.31,.31])g.mound(path.p(u+k,W(u)+1.47,.278),.512,.48,.552,path.at(u).a,0x8a9a3f,12,0,true);
  }
  g.finish();
  chaseShade(b);
  markings(b,s,path,W,park,entry);
  lamps(b,path,W,29.693,'speed');
  lamps(b,path,W,59.1,'cctv');
  roadside(b,path,W,park-3.505);
  spawn('追光桥 · 立心路',...path.p(14,-W(14)-.962,1.688),...path.p(39,-3.25,1.26),'地标',
    {desc:'顺着红砖步道前行，过湖畔公园岔路便到九华苑入口。'});
}

// Yellow text between two zebra stripes, aligned with the existing main
// crossing on Lixin Road. The white crosswalk itself stays in streets.js.
function crossLettering(b){
  const key='lake-look-left';
  const map=paintTexture(key,1024,100,(c,w,h)=>{
    c.fillStyle='#e1b66d';c.textBaseline='middle';c.textAlign='left';
    c.font='700 96px '+CN;
    for(let i=0;i<3;i++)c.fillText('向左望'[i],i*113,48);
    c.font='700 95px Arial';c.fillText('LOOK LEFT',366,53,637);
  });
  const mark=standard(key,0xffffff,.85,0,{map,alphaTest:.32,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  const a=-.888;
  function p(u,v,h){
    const [x,z]=point(16.077,-360.41,a,u,v);
    return [x,H(x,z)+h,z];
  }
  for(let d of [-1,1]){
    b.label(mark,...p(0,d*7.563*3.5/9,.032),3.191,.327,[-PI/2,d===1?a:a+PI,0]);
    for(let u of [-2.048,2.048])for(let v of [.832,2.512,3.368]){
      b.box('tint',...p(u,d*v,.017),.111,.026,.096,a,0xd2cfbf,false,false);
      b.box('white',...p(u,d*v,.035),.051,.012,.078,a,0xe7a049,false,false);
    }
  }
}
