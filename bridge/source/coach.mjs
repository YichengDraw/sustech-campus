import * as T from 'three';
import {pi,group,mesh,box,tube,patch,mat,profile,sample,point,clamp,mix,smooth,batch} from './parts.mjs';
import {wheels} from './wheels.mjs';
import {dashboard} from './dashboard.mjs';

// Original two-seat fastback. Body stations describe real sections,
// ordered from tail to nose: half beam, shoulder, deck at the centre, and sill.
const stern=-2.264, bow=2.262;
const shell=profile([
  [stern,.774,.743,.856,.241],[-2.236,.832,.77,.877,.219],[-2.182,.873,.804,.884,.194],
  [-2.082,.912,.84,.881,.158],[-1.817,.947,.879,.899,.152],
  [-1.37,.966,.916,.923,.15],[-1.064,.958,.902,.901,.146],
  [-.739,.925,.856,.891,.138],[-.188,.906,.824,.882,.136],[.36,.91,.812,.864,.136],
  [.918,.94,.832,.845,.143],[1.372,.959,.837,.774,.158],
  [1.774,.941,.769,.713,.177],[2.057,.893,.689,.687,.19],[2.19,.811,.637,.658,.205],
  [2.236,.738,.621,.634,.22],[bow,.62,.597,.608,.236]
]);
const rawCanopy=profile([
  [-1.713,.808,.893,.915,.724,.904],[-1.6,.826,.901,.966,.718,.929],
  [-1.369,.831,.912,1.063,.692,1.002],[-.999,.82,.895,1.231,.671,1.156],
  [-.629,.808,.871,1.348,.659,1.275],[-.375,.804,.858,1.375,.65,1.31],
  [-.108,.809,.856,1.376,.654,1.312],[.213,.811,.848,1.344,.667,1.268],
  [.379,.819,.84,1.277,.69,1.208],[.713,.831,.835,1.087,.731,1.041],
  [.969,.84,.837,.922,.768,.893],[1.065,.841,.838,.848,.798,.845]
]);
// Each windshield has a single continuous curvature from one trim rail to
// the next. This prevents reflected cross-beams doubling back on themselves.
const panes=[[-1.597,-.715,.033],[.18,1.043,.026]].map(([a,b,r])=>
  ({a,b,r,A:rawCanopy(a),B:rawCanopy(b)}));
function canopy(y){
  const row=rawCanopy(y);
  for(const {a,b,r,A,B} of panes){
    if(y<a||y>b)continue;
    const t=(y-a)/(b-a),arc=4*t*(1-t);
    row[2]=mix(A[2],B[2],t)+r*arc;
    row[3]=mix(A[3],B[3],t)+.006*arc;
    row[4]=mix(A[4],B[4],t)+r*.847*arc;
  }
  return row;
}
const maxY=1.065,minY=-1.713;
function lower(y){
  const d=Math.abs(Math.abs(y)-1.37);
  if(d<.404) return .343+Math.sqrt(Math.max(0,.404*.404-d*d));
  return shell(y)[3]+smooth(.453,.404,d)*(.343-shell(y)[3]);
}
function belt(y){
  if(y>maxY||y<minY){
    const front=y>maxY, [w,h,z]=shell(y);
    const at=front?maxY:minY, f=smooth(at,front?1.865:-2.1,y);
    const [x0,z0]=canopy(at);
    return [mix(x0,w*.71,f),mix(z0,h*.54+z*.46+.013,f)];
  }
  return canopy(y);
}
function flank(y,i){
  const [w,h]=shell(y),[bx,bz]=belt(y),l=lower(y);
  const curve=smooth(.67,.337,Math.abs(Math.abs(y)-1.37));
  const taper=1-curve;
  return [
    [w-.103-.028*taper,y,l+.018],[w-.047-.039*taper,y,l+.001],
    [w-.014-.046*taper,y,l+(h-l)*.05],[w-.004-.037*taper,y,l+(h-l)*.204],
    [w-.019*taper,y,l+(h-l)*.609],[w-.006,y,l+(h-l)*.845],
    [w-.01,y,h-.018],[w-.028,y,h],[mix(w-.024,bx,.478),y,mix(h,bz,.449)+.006],
    [bx,y,bz]
  ][i];
}
function upper(y,s){
  const [bx,bz]=belt(y),[,h,z]=shell(y);
  const t=Math.abs(s);
  const rib=Math.exp(-Math.pow((t-.744)/.07,2))*.009;
  return [s*bx,y,mix(z,bz,t*t)+rib*smooth(1.1,1.44,y)+.004*Math.sin(t*pi)];
}
function glass(y,s){
  const [,,z,r,h]=canopy(y);
  return [s*r,y,mix(z,h,s*s)];
}
function sideWindow(y,t,sign){
  const [x,z,,r,h]=canopy(y);
  return [sign*(mix(x,r,t)+.018*Math.sin(pi*t)),y,mix(z,h,t)];
}
function edge(sign,y,i=7,expand=0){
  const p=flank(y,i);p[0]=sign*(p[0]+expand);return p;
}
function archLine(sign,center,off){
  return sample(36,t=>{
    const phi=(1.07-t*1.14)*pi;
    const y=center+(.405+off)*Math.cos(phi),z=.344+(.405+off)*Math.sin(phi);
    const w=shell(y)[0];
    return [sign*(w-.013),y,z];
  });
}

function shellPanels(body,glassGroup,p){
  const {paint,dark,black,chrome,tint}=p;
  let ys=sample(96,t=>mix(stern,bow,t));
  for(const j of [-1,1]){
    for(const s of [-1,1]){
      for(const d of [.453,.427,.410,.405,.404,.403,.4,.393,.384])
        ys.push(j*1.37+s*d);
    }
    ys.push(...sample(24,t=>j*1.37+.404*Math.cos(pi*t)));
  }
  ys=Array.from(new Set(ys.map(y=>+y.toFixed(6)))).sort((a,b)=>a-b);
  for(const sign of [-1,1]){
    patch(body,paint,9,ys.length-1,(u,v)=>edge(sign,ys[Math.round(v*(ys.length-1))],Math.round(9*u)),-sign);
    for(const j of [-1,1]){
      const center=j*1.37;
      // Shadowed wheel wells are open at the bottom. The lip follows the arch.
      patch(body,black,1,40,(u,v)=>{
        const phi=(1.125-1.25*v)*pi,y=center+.401*Math.cos(phi);
        return [sign*mix(.617,shell(y)[0]-.043,u),y,.344+.4*Math.sin(phi)];
      },-sign).material.side=T.DoubleSide;
      tube(body,dark,archLine(sign,center,-.006),.007,5,38);
      tube(body,paint,archLine(sign,center,.006),.008,6,38);
    }
    if(sign<0){
      const lid=sample(24,t=>{
        const y=-1.107+.077*Math.cos(t*2*pi);
        const z=.779+.061*Math.sin(t*2*pi);
        let i=0;
        while(i<6&&flank(y,i+1)[2]<z)i++;
        const a=flank(y,i),b=flank(y,i+1);
        const x=mix(a[0],b[0],clamp((z-a[2])/(b[2]-a[2])));
        return [-(x+.0015),y,z];
      });
      tube(body,dark,lid,.0026,5,29);
    }
    box(body,dark,.872*sign,0,.149,.143,1.836,.065,.027,1).rotation.y=.036*sign;
    tube(body,chrome,[[sign*.925,-.91,.165],[sign*.936,-.808,.142],
      [sign*.931,.531,.139],[sign*.935,.898,.182]],.004);
    // Rear haunch, B-pillar, glass and A-pillar.
    for(const [a,b,m] of [[minY,-.951,paint],[-.951,-.611,tint],[-.611,-.545,dark],
         [-.545,.931,tint],[.931,maxY,paint]]){
      patch(m===tint?glassGroup:body,m,6,12,(u,v)=>sideWindow(mix(a,b,v),u,sign),-sign);
    }
    for(const [level,r,m] of [[0,.017,dark],[.012,.006,chrome],[1,.021,dark]]){
      tube(body,m,sample(26,t=>sideWindow(mix(-.966,.978,t),level,sign)),r,6,36);
    }
    tube(body,paint,sample(22,t=>sideWindow(mix(-1.342,1.023,t),1,sign)),.032,7,30);
    tube(body,paint,sample(12,t=>glass(mix(.194,maxY,t),sign*.991)),.036,7);
    tube(body,black,sample(12,t=>glass(mix(.174,maxY,t),sign*.924)),.018,7);
    // Shut lines taper into the rocker panel. Handles sit flush with the flank.
    const seam=[];
    for(const i of [9,8,7,6,5,4,3])seam.push(edge(sign,-.59-(9-i)*.032,i,.002));
    for(const y of [-.717,-.463,.2,.59,.727])seam.push(edge(sign,y,3,.003));
    for(const i of [4,5,6,7,8,9])seam.push(edge(sign,.776+(i-4)*.023,i,.002));
    tube(body,dark,seam,.0034,5,43);
    box(body,black,sign*.907,-.436,.77,.021,.166,.027,.012,1).rotation.z=sign*.042;
    box(body,chrome,sign*.916,-.438,.772,.009,.131,.009,.004,1).rotation.z=sign*.042;
    // Mirrors.
    tube(body,dark,[[.802*sign,.69,.87],[.87*sign,.667,.915],[.932*sign,.618,.934]],.024,8,7);
    const housing=box(body,dark,.966*sign,.604,.969,.206,.118,.105,.048,3);
    housing.rotation.z=.14*sign;
    box(body,paint,.968*sign,.613,.99,.199,.109,.072,.035,2).rotation.z=.14*sign;
    box(body,p.mirror,.963*sign,.549,.967,.154,.014,.062,.006,2).rotation.z=.14*sign;
    box(body,p.drl,sign*1.025,.662,.975,.076,.01,.007,.002,1).rotation.z=.14*sign;
  }
  for(const [a,b] of [[stern,minY],[maxY,bow]]){
    patch(body,paint,28,22,(u,v)=>upper(mix(a,b,v),u*2-1));
    for(const s of [-1,1]){
      tube(body,dark,sample(18,t=>upper(mix(a,b,t),s*mix(.826,.664,t))),.0028,4,20);
    }
  }
  for(const [a,b,m] of [[minY,-1.597,paint],[-1.597,-.715,tint],[-.715,-.642,paint],
      [-.642,.117,paint],[.117,.18,black],[.18,1.043,tint],[1.043,maxY,black]]){
    patch(m===tint?glassGroup:body,m,18,14,(u,v)=>glass(mix(a,b,v),u*2-1));
  }
  for(const s of [-1,1]){
    tube(body,black,sample(18,t=>glass(mix(-1.592,-.725,t),s*.979)),.016);
    tube(body,paint,sample(18,t=>glass(mix(-1.632,-.642,t),s*.998)),.025);
    tube(body,black,sample(12,t=>glass(mix(-.638,.112,t),s*.892)),.005);
  }
  // Narrow roof-top radio fairing, closed at the base by the roof skin.
  patch(body,paint,12,16,(u,v)=>{
    const y=mix(-.597,-.393,v);
    const a=2*pi*u, width=.031*Math.pow(Math.sin(v*pi),.54)+.001;
    return [width*Math.cos(a),y,glass(y,0)[2]+Math.sin(v*pi)*.041*(1.56-v)+width*Math.sin(a)-.008];
  },-1);
  // Roof liner and the inside of both A-pillars, visible from the driver's seat.
  patch(body,black,14,16,(u,v)=>{
    const [x,y,z]=glass(mix(-.711,.185,v),2*u-1);
    return [x,y,z-.027];
  },-1);
  for(const sign of [-1,1]){
    patch(body,dark,7,29,(u,v)=>{
      const y=mix(.179,1.066,v),[x,,z]=glass(y,sign*mix(.891,1.026,u));
      return [x,y-.014,z-.025-.014*Math.sin(pi*u)];
    },-sign);
    tube(body,black,sample(44,t=>{
      const [x,y,z]=glass(mix(-.776,maxY,t),sign*.974);
      return [x-sign*.036,y-.035,z-.035];
    }),.037,12,63);
    patch(body,black,5,24,(u,v)=>{
      const [x,y,z]=glass(mix(-.72,maxY,v),sign*.973);
      return [x-sign*(.101-u*.125),y-.046,z-.032-Math.sin(u*pi)*.013];
    },-sign);
    tube(body,black,sample(13,t=>{
      const [x,y,z]=sideWindow(mix(-.63,1.053,t),0,sign);
      return [x-sign*.047,y,z-.014];
    }),.053,9);
  }
  // Split front and rear panels form a complete shell across each bumper.
  for(const end of [-1,1]){
    const y=end<0?stern:bow;
    for(const sign of [-1,1]){
      patch(body,paint,12,9,(u,v)=>{
        const i=Math.round(v*9),P=edge(sign,y,i),k=upper(y,sign*u);
        const z=mix(P[2],k[2],v*v*v*v*(1-u*.01));
        return [P[0]*u,y,z];
      },-sign*end);
    }
  }
  box(body,black,0,0,.199,1.41,4.153,.131,.047,1);
  box(body,black,0,0,.386,1.285,3.791,.427,.11,1);
  patch(body,black,18,3,(u,v)=>{
    const a=upper(maxY,2*u-1);
    return [a[0],a[1]-.021-v*.176,a[2]-.007-.043*v];
  });
  tube(body,dark,sample(21,t=>{
    const [x,y,z]=upper(maxY,t*2-1);
    return [x,y-.028,z-.015];
  }),.031,7);
}


function namePlate(g,m,front=false){
  const canvas=document.createElement('canvas');
  canvas.width=512;canvas.height=128;
  const c=canvas.getContext('2d');
  c.fillStyle='#10151a';c.fillRect(0,0,512,128);
  c.strokeStyle='#7c807e';c.lineWidth=3;c.strokeRect(7,7,498,114);
  c.fillStyle='#f2eee3';c.font='700 76px Arial, sans-serif';c.textAlign='center';
  c.textBaseline='middle';c.fillText('S  •  0 0 4',256,69);
  c.fillStyle='#f5a54c';c.fillRect(44,38,11,54);
  const tex=new T.CanvasTexture(canvas);
  tex.anisotropy=4;
  tex.colorSpace=T.SRGBColorSpace;
  const y=front?2.286:-2.284,z=front?.389:.452;
  box(g,m,0,y,z,.517,.035,.15,.012,1);
  const label=mesh(g,mat(0xffffff,.37,.02,{map:tex}),new T.PlaneGeometry(.491,.122),0,y+(front?.018:-.018),z);
  label.rotation.order='ZXY';
  label.rotation.x=pi/2;
  if(front)label.rotation.z=pi;
}
function fascia(body,p){
  const {black,dark,brake,stop,reverse,drl,paint,chrome,tail}=p;
  // Three-dimensional continuous lamp recess and a narrow rear lip.
  const sweep=(m,sides,range,center,depth,r,segments=36)=>{
    for(const sign of sides){
      const p=sample(14,t=>{
        const x=mix(range[0],range[1],t),[y,z]=center(x,t);
        return [sign*x,y,z];
      });
      tube(body,m,p,r,depth,segments);
    }
  };
  const sides=[-1,1];
  const back=x=>-2.281+.122*smooth(.727,.936,x);
  const led=x=>.707+.036*Math.pow(x/.9,3);
  patch(body,dark,32,6,(u,v)=>{
    const x=(u*2-1)*.889,r=Math.abs(x),h=(.076-.024*smooth(.72,.919,r));
    return [x,back(r)-.016*Math.sin(v*pi),led(r)+h*(v*2-1)];
  });
  sweep(tail,sides,[0,.893],x=>[back(x)-.018,led(x)+.027],6,.011);
  sweep(brake,sides,[.316,.898],x=>[back(x)-.021,led(x)+.027],8,.0127);
  sweep(brake,sides,[.481,.88],x=>[back(x)-.017,led(x)-.028],7,.0072);
  sweep(reverse,sides,[.313,.463],x=>[back(x)-.017,led(x)-.028],6,.007);
  sweep(dark,sides,[0,.885],x=>[back(x)+.019+.042*smooth(.795,.885,x),.852+.025*smooth(.331,.798,x)-.047*smooth(.803,.885,x)],8,.021);
  sweep(paint,sides,[0,.891],x=>[back(x)+.015+.041*smooth(.795,.891,x),.866+.018*smooth(.331,.798,x)-.043*smooth(.803,.891,x)],9,.015);
  sweep(stop,sides,[0,.273],x=>[-1.375,1.066-.038*x],6,.0082);
  for(const s of sides){
    for(let j=0;j<9;j++){
      const x=.514+j*.035;
      tube(body,brake,[[s*x,back(x)-.019,led(x)-.025],[s*(x+.027),back(x+.027)-.02,led(x)+.014]],.0043,5,2);
    }
    // A swept J-shaped light signature follows the crest of each front fender.
    const lamp=[[.408,2.27,.558],[.564,2.268,.577],[.695,2.243,.582],[.803,2.195,.601],[.859,2.116,.644],[.886,2.027,.662]];
    const line=(m,offset,r)=>tube(body,m,lamp.map(([x,y,z])=>[x*s,y+offset,z]),r,8,23);
    line(black,-.024,.047);
    line(drl,.021,.014);
    const inner=lamp.slice(0,4).map(([x,y,z])=>[x*s,y+.019,z-.024]);
    tube(body,drl,inner,.004,5,12);
    box(body,dark,s*.708,2.2,.358,.283,.102,.23,.049,3).rotation.y=-.117*s;
    for(let j=0;j<4;j++)box(body,black,s*.719,2.243,.286+j*.044,.221,.028,.016,.005,1);
    box(body,dark,s*.7,-2.226,.424,.256,.101,.133,.041,2).rotation.y=-.127*s;
    box(body,tail,s*.722,-2.278,.442,.149,.006,.015,.002,1).rotation.y=-.13*s;
    for(let j=0;j<3;j++)box(body,black,s*(.247+.145*j),-2.127,.191,.026,.372,.135,.012,1).rotation.x=.149;
    box(body,chrome,s*.66,-2.221,.271,.171,.093,.074,.027,2);
    box(body,black,s*.66,-2.272,.271,.151,.023,.058,.009,2);
    tube(body,dark,[[0,.0+2.277,.207],[.542*s,2.276,.21],[.819*s,2.201,.214],[.9*s,1.957,.185],[.884*s,1.859,.172],[.823*s,1.822,.201]],.031,8,28);
    tube(body,black,[[0,-2.276,.236],[s*.542,-2.275,.217],[s*.841,-2.189,.221],[s*.89,-1.972,.178],[s*.882,-1.888,.17],[s*.826,-1.825,.219]],.038,8,28);
    tube(body,chrome,[[0,-2.311,.722],[.043*s,-2.312,.71],[0,-2.311,.689]],.005,6,6);
  }
  // Flush parking sensors and a small break between the lower bumper and diffuser.
  for(const s of sides){
    for(const x of [.343,.778]){
      const loc=back(x)+.013;
      mesh(body,dark,new T.CylinderGeometry(.017,.017,.007,12),x*s,loc,.424);
      mesh(body,paint,new T.CylinderGeometry(.013,.013,.008,12),x*s,loc-.001,.424);
    }
    tube(body,dark,[[s*.523,-2.26,.282],[s*.671,-2.259,.294],[s*.783,-2.247,.296],[s*.864,-2.173,.299]],.0032,4,15);
  }
  box(body,black,0,2.246,.389,1.06,.067,.217,.032,3);
  for(let j=0;j<4;j++)box(body,dark,0,2.283,.306+.042*j,1.019,.021,.017,.006,1);
  box(body,black,0,-2.233,.243,1.616,.111,.123,.049,2);
  box(body,black,0,-1.641,.661,1.62,.173,.457,.046,2);
  namePlate(body,dark);
  namePlate(body,dark,true);
}
export function coach(scene,car){
  const chassis=group(scene),body=group(chassis),windows=group(body);
  const lamp=(color,intensity)=>mat(color,.2,.03,{emissive:color,emissiveIntensity:intensity});
  const paint=new T.MeshPhysicalMaterial({
    color:0xe94b0a,metalness:.498,roughness:.218,clearcoat:1,clearcoatRoughness:.092,
    envMapIntensity:1.04
  });
  const p={
    paint,
    black:mat(0x0e1013,.594,.036), dark:mat(0x212429,.286,.461),
    chrome:mat(0xa7a9aa,.22,.839), mirror:mat(0xb5c3cb,.103,.919),
    tint:mat(0x182532,.113,.41,{transparent:true,opacity:.746,depthWrite:false,envMapIntensity:1.31}),
    drl:lamp(0xe2f4ff,2.225), brake:lamp(0xff0d02,1.32),
    stop:lamp(0x740a07,0),tail:lamp(0xff1906,.74),reverse:lamp(0xb4b9be,0)
  };
  shellPanels(body,windows,p);
  fascia(body,p);
  const wheelMotion=wheels(chassis,car);
  const dash=dashboard(body,p);
  batch(body);
  return {
    chassis,body,windows,paint,glass:p.tint,
    update(state,cockpit,dusk){
      chassis.position.set(state.x,state.y,0);
      chassis.rotation.z=-state.a;
      body.rotation.x=state.accel*.00235;
      body.rotation.y=-state.lateral*.0038;
      windows.visible=!cockpit;
      p.brake.emissiveIntensity=state.braking?6.03:.934;
      p.stop.emissiveIntensity=state.braking?12.2:0;
      p.reverse.emissiveIntensity=state.dir<0?3.8:0;
      p.drl.emissiveIntensity=2.4+dusk*4.5;
      wheelMotion(state);
      dash(state,cockpit);
      chassis.updateMatrixWorld(true);
    }
  };
}
