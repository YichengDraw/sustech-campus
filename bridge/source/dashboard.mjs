import * as T from 'three';
import {pi,group,mesh,box,tube,mat,batch} from './parts.mjs';

function binnacle(parent,x,y,z,tilt){
  const canvas=document.createElement('canvas');
  canvas.width=768;canvas.height=252;
  const ctx=canvas.getContext('2d');
  const texture=new T.CanvasTexture(canvas);
  texture.colorSpace=T.SRGBColorSpace;
  texture.minFilter=T.LinearFilter;
  texture.generateMipmaps=false;
  const panel=mesh(parent,new T.MeshBasicMaterial({map:texture,toneMapped:false}),new T.PlaneGeometry(.432,.135),x,y,z);
  panel.rotation.x=pi/2-tilt;
  let last='';
  return s=>{
    const speed=Math.round(Math.abs(s.speed)*3.6),gear=s.dir>0?(s.slow?'L':'D'):'R';
    const id=gear+speed+' '+s.cruise;
    if(id===last)return;
    last=id;
    const c=ctx;
    c.fillStyle='#10161b';c.fillRect(0,0,768,252);
    c.textBaseline='middle';c.textAlign='center';
    c.fillStyle='#f3f7f5';c.font='600 108px Arial,sans-serif';c.fillText(String(speed),384,114);
    c.fillStyle='#7f9199';c.font='500 27px Arial,sans-serif';c.fillText('km/h',386,189);
    c.fillStyle=gear==='R'?'#fa7439':'#d6e7e0';c.font='600 62px Arial,sans-serif';c.fillText(gear,149,116);
    c.fillStyle=s.cruise?'#78ead4':'#dbd9cf';c.font='700 29px Arial,sans-serif';c.fillText(s.cruise?'AUTO':'DRIVE',620,126);
    c.strokeStyle='#384850';c.lineWidth=9;
    c.beginPath();c.moveTo(84,231);c.lineTo(687,231);c.stroke();
    c.strokeStyle='#f58241';
    c.beginPath();c.moveTo(84,231);c.lineTo(84+603*speed/60,231);c.stroke();
    texture.needsUpdate=true;
  };
}

function routeMap(g){
  const canvas=document.createElement('canvas');
  canvas.width=600;canvas.height=240;
  const c=canvas.getContext('2d'),map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  map.minFilter=T.LinearFilter;
  map.generateMipmaps=false;
  const face=mesh(g,new T.MeshBasicMaterial({map,toneMapped:false}),new T.PlaneGeometry(.343,.137),
    .058,.453,.86);
  face.rotation.x=pi/2-.187;
  let state='';
  return car=>{
    const code=Math.round(car.distance*3)+'/'+car.dir;
    if(code===state)return;
    state=code;
    c.fillStyle='#121c23';c.fillRect(0,0,600,240);
    c.font='600 21px Arial,sans-serif';c.fillStyle='#bac7ca';c.textAlign='left';
    c.fillText('BRIDGE  04',28,38);
    c.textAlign='right';c.fillStyle='#fff0d9';c.fillText((car.distance/1000).toFixed(2)+'  km',566,38);
    c.fillStyle='#263743';c.fillRect(31,73,538,98);
    c.fillStyle='#4d5c60';c.fillRect(140,79,321,86);
    c.strokeStyle='#8aa3a8';c.setLineDash([9,8]);c.lineWidth=2.8;
    c.beginPath();c.moveTo(105,122);c.lineTo(493,122);c.stroke();
    c.setLineDash([]);c.strokeStyle='#89e4d1';c.lineWidth=4.2;c.beginPath();
    c.arc(506,122,23,-Math.PI/2,Math.PI/2);
    c.arc(94,122,23,Math.PI/2,Math.PI*1.5);
    c.closePath();c.stroke();
    c.save();
    c.translate(300+4.8*car.y,122+4.8*car.x);c.rotate(car.a);
    c.beginPath();c.moveTo(19,0);c.lineTo(-13,11);c.lineTo(-7,0);c.lineTo(-13,-11);c.closePath();
    c.fillStyle='#ff883f';c.fill();c.restore();
    c.font='600 17px Arial,sans-serif';c.fillStyle='#8ca1ac';c.fillText('N',564,213);c.fillText('S',42,213);
    c.fillRect(251,215,98,3);
    map.needsUpdate=true;
  };
}

export function dashboard(body,p){
  const cabin=group(body), {black,dark,chrome}=p;
  const leather=mat(0x3f4147,.695,.067),inlay=mat(0x996847,.568,.08);
  for(const side of [-1,1]){
    const x=.417*side;
    box(cabin,black,x,-.344,.579,.529,.621,.164,.067);
    box(cabin,leather,x,-.613,.853,.475,.187,.559,.077).rotation.x=.172;
    box(cabin,inlay,x,-.668,1.097,.303,.159,.208,.072).rotation.x=.141;
    for(const s of [-1,1]){
      box(cabin,black,x+s*.207,-.521,.876,.095,.191,.467,.046).rotation.x=.166;
      tube(cabin,inlay,[[x+s*.181,-.416,.672],[x+s*.181,-.428,.875],[x+s*.174,-.489,1.066]],.004,4,14);
    }
    box(cabin,dark,.787*side,-.066,.68,.113,1.388,.32,.055);
    tube(cabin,inlay,[[.756*side,-.49,.748],[.734*side,.236,.739],[.713*side,.689,.724]],.015,7,16);
    box(cabin,chrome,.743*side,.177,.762,.012,.154,.025,.005);
  }
  box(cabin,black,0,.709,.482,1.663,.349,.582,.087,2);
  box(cabin,black,0,.736,.716,1.615,.565,.214,.097,3);
  box(cabin,leather,0,.669,.755,1.585,.426,.123,.056,2);
  tube(cabin,inlay,[[-.761,.499,.748],[-.209,.472,.741],[.314,.471,.735],[.735,.497,.741]],.019,6,14);
  for(let j=0;j<6;j++){
    const x=.314+j*.066;
    box(cabin,black,x,.465,.771,.062,.029,.047,.012,1);
    box(cabin,chrome,x,.449,.77,.052,.009,.003);
  }
  box(cabin,black,0,.09,.656,.353,.921,.201,.064);
  box(cabin,chrome,0,.216,.762,.242,.21,.015,.006);
  box(cabin,dark,0,.214,.777,.222,.198,.035,.015);
  box(cabin,black,.058,.483,.86,.37,.051,.167,.017,2).rotation.x=-.187;
  const route=routeMap(cabin);
  for(const x of [-.062,.062]){
    const dial=mesh(cabin,black,new T.CylinderGeometry(.036,.035,.042,28),x,.201,.796);
    dial.rotation.z=.041;
    mesh(cabin,chrome,new T.CylinderGeometry(.032,.032,.046,28),x,.201,.796);
    mesh(cabin,dark,new T.CylinderGeometry(.027,.027,.049,28),x,.201,.796);
  }
  box(cabin,black,0,.936,.747,1.584,.311,.134,.061,2);
  const cx=-.405;
  box(cabin,dark,cx,.699,.852,.548,.22,.195,.055,3).rotation.x=-.258;
  box(cabin,black,cx,.576,.865,.469,.031,.158,.013,2).rotation.x=-.258;
  const gauge=binnacle(cabin,cx,.555,.866,.258);
  const shaft=group(cabin,cx,.32,.738);
  shaft.rotation.x=pi/2+.324;
  const steering=group(shaft);
  mesh(steering,black,new T.TorusGeometry(.176,.0172,10,58));
  mesh(steering,inlay,new T.TorusGeometry(.175,.0182,10,6,.105)).rotation.z=pi*.5-.052;
  box(steering,leather,0,0,.004,.154,.11,.058,.026,3);
  box(steering,dark,0,-.107,-.009,.047,.139,.027,.011);
  for(const side of [-1,1]){
    box(steering,dark,side*.119,-.008,-.004,.106,.063,.037,.014,2).rotation.z=side*.141;
    box(steering,chrome,side*.117,-.028,.015,.089,.005,.008,.002).rotation.z=side*.141;
    for(const y of [-.012,.001,.014]){
      box(steering,black,side*.111,y,.015,.03,.008,.01,.003,1);
    }
    tube(steering,chrome,[[0,.018,.034],[.029*side,.009,.034],[0,-.009,.034]],.0024,5,6);
  }
  for(const sign of [-1,1]){
    box(cabin,black,sign*.729,-.072,.451,.172,1.604,.42,.045);
    box(cabin,leather,sign*.798,.136,.651,.115,.825,.214,.027,2);
  }
  for(let j=0;j<9;j++){
    const x=(j-4)*.039;
    box(cabin,black,x,.926,.826,.029,.074,.004);
  }
  batch(steering);
  batch(cabin);
  return (s,show)=>{
    steering.rotation.z=-s.steer*10.41;
    if(show){gauge(s);route(s)}
  };
}
