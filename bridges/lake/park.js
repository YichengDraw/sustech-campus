// Southern entrance to Lakeside Park, based on 202204 nodes 543/544
// and the earlier 202106 node 192 view toward the timber bridge.
import {D,H,T,PI,TAU,rng,point,standard,addBox,spawn} from '../../src/base.js';
import {CN,Soup,sign,paintTexture} from '../../src/geom.js';
import {axis,tiles,mesh,tint,masonry} from './kit.js';
import {deck,rails} from './rail.js';
import {garden} from './garden.js';
import {perennialBed} from './riparian.js';

function anniversary(b){
  const x=107.91,z=-333.278,y=H(x,z)+.039;
  const length=4.582;
  b.box('white',x+length/2,y+.237,z,length,.501,.594,0,0xd95b19,true);
  b.box('tint',x+length/2,y+.498,z,length+.017,.026,.609,0,0xe48651);
  b.contact(x+length/2,y,z,length*1.77,1.69);
  b.box('tint',x+length/2,y+.015,z,length-.058,.042,.591,0,0x70371c);
  for(let dx of [.042,1.477,3.101,4.541]){
    for(let dz of [-.298,.298]){
      b.oval('steel',x+dx,y+.443,z+dz,.0067,.0067,.0031,0,0xe1b689,7,false);
    }
  }
  function add(shapes,color,dx,depth,name){
    const geo=new T.ExtrudeGeometry(shapes,{depth,curveSegments:17,bevelEnabled:true,bevelThickness:.008,bevelSize:.0065,bevelSegments:3});
    const m=b.mesh(geo,standard('park-'+color,color,.423,.119));
    m.position.set(x+dx,y+.52,z-depth/2);
    m.name=name;
    if(shapes.length>2)m.scale.set(.978,.961,1.);
  }
  const digit=new T.Shape();
  digit.absarc(.842,.604,.599,0,TAU,false);
  const heart=new T.Path();
  heart.moveTo(.838,.193);
  heart.bezierCurveTo(.013,.744,.518,1.132,.838,.889);
  heart.bezierCurveTo(1.142,1.138,1.676,.736,.838,.193);
  digit.holes.push(heart);
  const one=new T.Shape();
  one.moveTo(0,0);one.lineTo(0,.984);one.lineTo(.243,.984);one.lineTo(.243,0);one.closePath();
  add([one,digit],0xb60f1b,.096,.185,'十周年红色心形数字');
  const letters=[];
  function glyph(start,commands){
    const path=new T.Shape();
    for(let [i,c] of commands.entries()){
      if(!i)path.moveTo(start+c[0],c[1]);
      else if(c.length===2)path.lineTo(start+c[0],c[1]);
      else path.bezierCurveTo(start+c[0],c[1],start+c[2],c[3],start+c[4],c[5]);
    }
    path.closePath();letters.push(path);return path;
  }
  function S(p){
    glyph(p,[[.412,.574],[.358,.609,.286,.641,.202,.641],
      [-.046,.642,-.058,.373,.134,.305],[.352,.234,.364,.111,.207,.109],
      [.124,.106,.062,.132,.013,.171],[.002,.056],
      [.049,.017,.117,0,.217,0],[.478,0,.516,.271,.307,.346],
      [.112,.416,.077,.527,.218,.534],[.285,.538,.347,.504,.4,.476]]);
  }
  S(0);
  glyph(.466,[[0,.628],[.118,.628],[.118,.235],[.118,.067,.367,.061,.367,.24],
    [.367,.628],[.49,.628],[.49,.24],[.49,-.083,0,-.073,0,.234]]);
  S(1.004);
  glyph(1.449,[[0,.625],[.505,.625],[.505,.512],[.311,.512],[.311,.014],[.187,.014],[.187,.512],[0,.512]]);
  const e=glyph(1.875,[[.395,.203],[.399,.529,-.025,.524,0,.205],
    [.012,-.016,.232,-.038,.368,.036],[.357,.125],[.232,.072,.12,.086,.112,.185],[.395,.185]]);
  const hole=new T.Path();hole.moveTo(1.989,.266);hole.bezierCurveTo(1.997,.388,2.157,.394,2.164,.266);hole.closePath();e.holes.push(hole);
  glyph(2.324,[[.344,.407],[.169,.503,0,.384,0,.22],
    [0,.031,.157,-.053,.35,.031],[.341,.135],[.227,.056,.112,.111,.112,.226],
    [.112,.348,.234,.381,.337,.309]]);
  glyph(2.736,[[0,.655],[.111,.655],[.111,.397],[.214,.491,.4,.443,.4,.287],
    [.4,.016],[.29,.016],[.29,.246],[.29,.376,.111,.354,.111,.241],[.111,.016],[0,.016]]);
  add(letters,0xf9f6e8,1.377,.214,'SUSTech 立体字');
  addBox(x+.861,y+1.069,z,1.447,1.229,.242);
  addBox(x+3.017,y+.841,z,2.911,.65,.19);
}
function mapBoard(){
  const key='lakepark-map';
  const tex=paintTexture(key,650,754,(c,w,h)=>{
    const r=rng(543);
    c.fillStyle='#cf6a2c';c.fillRect(0,0,w,h);
    c.save();
    c.beginPath();c.rect(24,32,510,337);c.clip();
    c.fillStyle='#e9ebdf';c.fillRect(24,32,510,337);
    const xy=([x,z])=>[284+(x-88)*2.48,222+(z+364)*2.48];
    const line=points=>points.forEach((p,i)=>i?c.lineTo(...xy(p)):c.moveTo(...xy(p)));
    for(let w of D.g.water){
      if(!['7659064','642817497'].includes(w.k))continue;
      c.fillStyle='#b8d2cc';c.beginPath();
      for(let perimeter of w.rings){line(perimeter);c.closePath()}
      c.fill('evenodd');
    }
    c.strokeStyle='#8a9b85';c.lineJoin='round';
    for(let road of D.g.roads){
      if(!road.pts.some(([x,z])=>x>-44&&x<212&&z<-273&&z>-490))continue;
      c.lineWidth=road.mode==='drive'?4.1:1.94;c.beginPath();line(road.pts);c.stroke();
    }
    c.fillStyle='#485b56';c.font='18px '+CN;
    for(let [name,x,z] of [['湖畔公园',57,-370],['立心路',132,-316],['九华苑',-1,-355]])c.fillText(name,...xy([x,z]));
    const [x,z]=xy([104,-334]);c.fillStyle='#c3432c';c.beginPath();c.arc(x,z,6,0,TAU);c.fill();
    c.font='bold 17px '+CN;c.fillText('您在此处',x+9,z+6);
    c.fillStyle='#475e55';c.font='bold 24px Arial';c.fillText('N',489,73);
    c.beginPath();c.moveTo(496,82);c.lineTo(489,112);c.lineTo(496,105);c.lineTo(503,112);c.fill();
    c.restore();
    c.fillStyle='#fff4df';c.font='bold 24px Arial';c.fillText('SUSTech',410,418);
    c.font='bold 96px Arial';c.fillText('MAP',41,522);
    c.font='700 40px '+CN;c.fillText('湖畔公园导览图',46,577);
    c.font='500 24px Arial';c.fillText('LAKESIDE PARK',47,616);
    c.fillStyle='#873b22';
    for(let i=0;i<29;i++)for(let j=0;j<4;j++){
      if(r()<.43)continue;
      c.beginPath();c.ellipse(564+j*19,18+i*25,8+r()*6,2+r()*4,r()*2.3-1.15,0,TAU);c.fill();
    }
  });
  return standard(key,0xffffff,.83,.055,{map:tex});
}
function furniture(b){
  const x=104.976,z=-334.651,y=H(x,z);
  b.box('tint',x,y+1.166,z,1.805,2.167,.139,0,0xcd602e,true);
  b.label(mapBoard(),x,y+1.165,z+.071,1.805,2.166);
  b.box('white',x-.906,y+1.167,z,.043,2.178,.196,0,0xc6331d);
  b.box('white',x+.909,y+1.167,z,.037,2.178,.196,0,0xa74316);
  for(const u of [-.685,.685])b.box('darkMetal',x+u,y+.115,z,.093,.24,.068);
  D.sensors.push({pos:[x,y+1.255,z+.17],label:'查看湖畔公园导览图',reach:2.96,
    action:()=> '沿左边木栈桥入园。在湖岸岔路向西，可走到立心路与九华苑。'});
  const px=x+1.878;
  b.disk('darkMetal',px,y+.613,z-.059,.036,1.226);
  b.box('tint',px,y+1.344,z,.473,.728,.044,0,0xd76c34);
  b.label(sign('爱护花草','KEEP OFF THE GRASS',{pixels:244,ratio:2.21}),px,y+1.479,z+.025,.42,.194);
  const sprout=paintTexture('lake-sprout',168,136,(c,w,h)=>{
    c.fillStyle='#fff5d7';c.strokeStyle='#fff5d7';c.lineWidth=6;
    c.beginPath();c.moveTo(83,124);c.lineTo(83,68);c.stroke();
    c.beginPath();c.moveTo(83,91);c.bezierCurveTo(42,88,34,84,18,38);
    c.bezierCurveTo(67,42,83,55,83,91);c.fill();
    c.beginPath();c.moveTo(83,83);c.bezierCurveTo(85,26,122,27,155,14);
    c.bezierCurveTo(145,76,114,77,83,83);c.fill();
    c.beginPath();c.moveTo(17,124);c.quadraticCurveTo(74,111,150,124);c.stroke();
  });
  b.label(standard('park-sprout',0xffffff,.73,.02,{map:sprout,alphaTest:.33}),px,y+1.153,z+.025,.29,.22);
  for(let i=0;i<2;i++){
    const ux=99.86-.54*i,uy=H(ux,-334.32),uz=-334.32,c=i?0x185985:0x414541;
    b.box('tint',ux,uy+.441,uz,.48,.807,.494,0,c,true);
    b.box('tint',ux,uy+.869,uz,.514,.105,.537,0,c);
    b.box('ink',ux,uy+.916,uz,.348,.034,.32);
    b.box('tint',ux,uy+.964,uz-.029,.515,.053,.522,[-.098,0,0],c);
    for(let dx of [-.184,.184])b.disk('darkMetal',ux+dx,uy+.072,uz-.176,.078,.061,[0,0,PI/2]);
    b.label(sign(i?'可回收物':'其他垃圾',i?'RECYCLABLE':'RESIDUAL',{ratio:2.018,pixels:186}),ux,uy+.543,uz+.252,.321,.167);
  }
}
function plaza(b) {
  const s=new Soup();
  for(let k=0;k<10;k++){
    for(let j=0;j<16;j++){
      const p=(i,t)=>{
        const x=98.422+j+i+.065*(k+t-4),z=-335.223+.935*(k+t)-.061*(j+i-3.65);
        return [x,H(x,z)+.031,z];
      };
      s.quad(p(0,0),p(0,1),p(1,1),p(1,0),0xffffff,1/4,.935/4,j/4,k*.935/4);
      // Stone stretcher bond has its long axis parallel to the road.
      s.uv.splice(-8,8,j/4,k*.935/4,j/4,(k+1)*.935/4,(j+1)/4,(k+1)*.935/4,(j+1)/4,k*.935/4);
    }
  }
  mesh(b,s,masonry('park'),'湖畔公园入口石铺地',false);
  const g=garden(b,[105,-334],543,62,137),r=rng(644);
  const hedge=perennialBed(b,[106,-335],54312,129);
  hedge.trim([103.858,-334.038],[107.638,-334.038],.723,.535,0x526c23,.173);
  hedge.trim([107.362,-334.511],[114.565,-334.511],1.116,.796,0x526c21,.192);
  hedge.trim([93.154,-333.699],[98.729,-333.699],.625,.616,0x557325,.196);
  hedge.trim([114.598,-334.482],[119.846,-334.482],.856,.557,0x526a26,.192);
  hedge.tree(108.619,-336.874,4.697,2.238,0x6a8525,{limbs:19,clear:.367,lean:.292,rot:-.437});
  hedge.tree(114.496,-335.716,5.22,2.418,0x466928,{limbs:19,clear:.338,lean:.293,rot:1.221});
  hedge.tree(115.338,-337.061,4.953,2.211,0x568132,{limbs:14,clear:.362});
  hedge.meadow([[103.762,-336.141],[109.45,-337.54],[112.315,-338.21]],1.224,.821,0x65872d,.279);
  hedge.close('湖畔公园 · 台篱');
  for(let j=0;j<27;j++){
    const x=103.921+j*.395,z=-334.22-.115*r();
    for(let i=0;i<2;i++){
      let Z=z-i*.45;
      g.mound([x,H(x,Z)+.165,Z],.397,.209+r()*.073,.393,0,tint(0x517327,.71+r()*.47),9,0,true);
    }
    if(x>108)g.mound([x,H(x,z)+.518,z-.856],.34,r()*.35+.241,.425,0,0x578333,8,j%2?0xc5373a:0,true);
  }
  for(let i=0;i<12;i++){
    let x=98.48-.351*i,z=-334.7+.50*i;
    g.mound([x,H(x,z)+.217,z],.57,.35,.63,0,0x5b782c,9,0,true);
  }
  for(let [x,z,h,n] of [[99.36,-335.438,3.517,24],[98.14,-335.17,2.419,15],[100.06,-335.37,2.99,17],[99.632,-335.112,2.926,14]]){
    g.reeds([x,H(x,z),z],.54,.38,h,n,0x788342);
  }
  for(let i=0;i<5;i++){
   const x=108.425+i*.538,z=-336.426-.205*i;
   g.reeds([x,H(x,z),z],.246,.266,1.006+.491*r(),6,0x547838);
  }
  g.finish();
  parkTrees();
  furniture(b);anniversary(b);
  spawn('湖畔公园',103.48,H(103.48,-326.778)+1.69,-326.778,105.9,35.868,-335.9,'地标',
    {desc:'橙色导览牌左边是木栈桥，右边是南科大十周年纪念装置。'});
}
export function park(b,road){
  const path=axis(road.pts),w=road.w/2+road.side-.014;
  const left=()=>-w,right=()=>w;
  deck(b,path,0,path.length,left,right,'park');
  tiles(b,path,0,path.length,left,right,.025,'deck','木纹栈道',3.97);
  for(let side of [-1,1])rails(b,path,.062,path.length-.053,()=>w*side,side,'park');
  plaza(b);
}

// The photographed bank carries a row of young trees. Retain existing tall
// trees outside the lawn and keep the path and the bridge landing open.
function parkTrees(){
  const trail=D.g.roads.find(o=>o.k==='639323924');
  if(!trail)return;
  const shore=axis(trail.pts);
  for(let [u,h] of [[35.9,3.8],[43.4,3.27],[52.8,3.54],[61.8,3.12],[69.7,3.48],[77.71,3.72],[97.55,3.49],[106.88,3.25],[116.17,3.96],[123.55,3.32]]){
    const [x,z]=shore.xy(u,2.56);
    if(D.surface(x,z,2)||D.g.trees.some(([X,Z])=>Math.hypot(x-X,z-Z)<3.6))continue;
    (D.extraTrees??=[]).push([x,z,1,h,.695]);
  }
}
