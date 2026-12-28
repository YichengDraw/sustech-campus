// Local X spans the viewing window, Y is height above soil, and Z approaches
// the footpath. Real tree and park stay part of the campus vegetation layer.
import * as T from 'three';
import {rng,TAU} from '../../src/base.js';
import {Sculpt,solid,tone} from './sculpt.js';
const c=Math.cos,s=Math.sin,vec=(x,y,z)=>new T.Vector3(x,y,z);

// Radius may be different on every ring. Transport the transverse vector
// from the previous section so the bark keeps its orientation around bends.
export function twig(a,n,points,hue,texture=1){
  let d=vec(0,0,0),ex=vec(0,0,0),ey=vec(0,0,0);
  a.patch(points.length-1,n,(u,v,i,j)=>{
    const [x,y,z,r]=points[i];
    if(!j){
      const p=points[Math.max(0,i-1)],q=points[Math.min(points.length-1,i+1)];
      d.set(q[0]-p[0],q[1]-p[1],q[2]-p[2]).normalize();
      if(!i){if(Math.abs(d.y)>.85)ex.set(0,0,1);else ex.set(0,1,0)}
      ex.addScaledVector(d,-ex.dot(d)).normalize();
      ey.crossVectors(d,ex)
    }
    const b=TAU*v,U=r*c(b),V=r*s(b);
    const value=tone(hue,.92+.117*c(3*b+u*7)+.08*s(5*b-u*4));
    a.point(x+U*ex.x+V*ey.x,y+U*ex.y+V*ey.y,z+U*ex.z+V*ey.z,value,texture*u,v);
  },false,true)
}

// A live twig of roughly one centimetre diameter. Feet follow its pitch.
export function perch(x){
  const k=x+.36;
  return [x,1.772+.048*k+.006*s(18*k)+.0027*s(29*k),1.944+.096*k+.009*s(22*k)]
}
export function lychee(m){
  const frame=new T.Group(),a=new Sculpt(),berry=new Sculpt(),rnd=rng(59371);
  const stem=0x755238,dry=0x736149,wood=0x725540;
  function branch(n,path,hue,t){
    const curve=new T.CatmullRomCurve3(path.map(([x,y,z])=>vec(x,y,z)));
    const rings=curve.getPoints((path.length-1)*4).map((point,i)=>{
      const j=Math.min(i>>2,path.length-2),u=i*.25-j;
      const radius=(path[j][3]*(1-u)+path[j+1][3]*u)*(1+.071*c(i*2.441));
      return [point.x,point.y,point.z,radius]
    });
    twig(a,n,rings,hue,t)
  }
  // Begin inside the campus tree trunk. Contact with the rail and forks
  // uses the same centre-line points as the dropped fruit and leaf shoots.
  branch(11,[[0,1.397,0,.077],[-.14,1.563,.312,.062],[-.225,1.593,.628,.054],
    [-.407,1.683,.96,.043],[-.532,1.63,1.272,.034],[-.666,1.682,1.523,.023],
    [-.699,1.746,1.76,.017],[...perch(-.7),.011]],wood,7);
  branch(9,[[...perch(-.725),.012],[...perch(-.622),.009],[...perch(-.56),.0063],
    [...perch(-.43),.0059],[...perch(-.32),.0058],[...perch(-.206),.0053],
    [...perch(-.083),.0049],[...perch(.034),.0037],[.132,1.83,1.976,.002]],dry,5);
  const forks=[
    [[-.225,1.593,.628,.036],[.158,1.688,.82,.027],[.317,1.83,1.148,.018],[.259,1.945,1.361,.012],[.165,1.94,1.624,.008],[.067,2.02,1.844,.005]],
    [[-.407,1.683,.96,.025],[-.558,1.858,1.092,.019],[-.846,1.9,1.148,.016],[-1.028,1.874,1.317,.006]],
    [[-.666,1.682,1.523,.016],[-.927,1.76,1.718,.011],[-1.05,1.818,1.91,.007]],
    [[-.699,1.746,1.76,.012],[-.637,1.905,1.822,.007],[-.66,2.052,1.946,.004]],
    [[.317,1.83,1.148,.011],[.452,1.803,1.399,.008],[.532,1.886,1.659,.004]],
    [[-.532,1.63,1.272,.019],[-.41,1.58,1.46,.011],[-.17,1.549,1.607,.006],[.052,1.677,1.716,.004]]
  ];
  for(const p of forks)branch(7,p,wood,4);
  function leaf(p,t,l,W,fall,hue){
    const X=c(t),Z=s(t);
    const bend=(rnd()-.5)*.39,tilt=(rnd()-.5)*1.68,roll=rnd()*.54-.16;
    a.patch(7,4,(u,v)=>{
      const e=2*v-1,lat=W*e*Math.max(.004,s(Math.PI*u))**.78;
      const q=(tilt+.46*u),f=lat*c(q)+bend*l*u*u;
      const rise=lat*s(q)+.0037*(1-Math.abs(e))*s(Math.PI*u);
      const h=l*(.21*s(u*Math.PI)-fall*u*u+roll*.43*u)+rise;
      const B=(.88+.117*s(TAU*2.8*u+e*2)+.27*u)*(Math.abs(e)<.03?1.42:1);
      a.point(p[0]+X*l*u-Z*f,p[1]+h,p[2]+Z*l*u+X*f,tone(hue,B),u+Math.abs(e)*.07,v*.38)
    });
  }
  function tuft(p,theta,k=1,fall=.04){
    const X=c(theta),Z=s(theta),length=.186*k;
    const at=u=>[p[0]+X*length*u,p[1]+.038*s(Math.PI*u)-u*u*fall,p[2]+Z*length*u];
    twig(a,5,[[...at(0),.003*k],[...at(.5),.0018*k],[...at(1),.0007]],0x7b7c3b);
    const tint=[0x4f792c,0x547a30,0x47732c,0x799235,0x567830,0x74963b];
    for(let i=0;i<4;i++){
      const u=.16+.269*i;
      for(let z of [-1,1]){
        const L=(.083+rnd()*.065)*k;
        leaf(at(u+.025*z),theta+z*(1.16-.201*i+rnd()*.153),L,L*(.111+rnd()*.057),.21+.411*rnd(),tint[Math.floor(rnd()*tint.length)])
      }
    }
  }
  // Alternate side shoots. Keep the bird's entire hopping span clear.
  for(const fork of forks){
    for(let i=1;i<fork.length;i++){
      const p=fork[i];
      const side=p[0]<-.3?-1:1;
      tuft(p,side>0?.6+rnd()*1.4:1.41+rnd()*1.4,1.05+rnd()*.33,.07*rnd());
      if(i===fork.length-1||i%2===0)tuft(p,side>0?-rnd()*.68:Math.PI+.5*rnd(),.85+rnd()*.4,.095*rnd())
    }
  }
  for(let [x,t] of [[-.723,2.45],[-.69,3.53],[-.587,4.09],[-.137,5.31],[.015,.327]]){
    tuft(perch(x),t,.8+rnd()*.15,.092+rnd()*.048)
  }
  twig(a,6,[[...perch(-.111),.0048],[-.079,1.828,1.942,.0037],[-.02,1.886,1.919,.0022]],stem);
  tuft([-.02,1.886,1.919],-.52,.69,.067);
  tuft([-.02,1.886,1.919],.88,.714,.041);
  twig(a,5,[[...perch(-.573),.004],[-.534,1.751,1.96,.002],[-.533,1.678,1.991,.0014]],dry);
  tuft([-.533,1.678,1.991],-2.45,.493,.069);
  tuft([-.532,1.63,1.272],.452,1.17,.116);
  tuft([-.407,1.683,.96],1.011,1.25,.146);
  tuft([-.407,1.683,.96],2.683,1.12,.076);
  tuft([-.66,2.052,1.946],-.26,.89,.036);
  tuft([.067,2.02,1.844],3.35,.87,.02);
  // Short hanging panicles, each with its own slightly asymmetric fruit.
  function fruit(p,n,r){
    for(let i=0;i<n;i++){
      const t=i*2.39+rnd()*.64,off=i===0?.008:.028+.021*rnd();
      const x=p[0]+off*c(t),z=p[2]+off*s(t);
      const y=p[1]-r-(i%3)*.026-rnd()*.021;
      const R=.0148+rnd()*.0047;
      twig(a,5,[[...p,.0018],[(p[0]+x)*.5,p[1]-r*.34,(p[2]+z)*.5,.0012],[x,y+R*.49,z,.00068]],stem);
      const ripeness=rnd(),phase=rnd()*4;
      berry.patch(10,16,(u,v)=>{
        const a=(u-.5)*Math.PI,h=s(a),b=TAU*v;
        const w=R*c(a)*(1-.12*h+.07*s(3*b+a));
        const yy=y+R*(1.14*h+.063*c(2*a+phase));
        const shade=1.04+.099*s(b*4+u*7)+.079*c(7*b+u*18)+.33*rnd();
        const color=h>.64+(ripeness-.55)*.54+.14*c(3*b+phase)||ripeness<.12?0xe6a251:ripeness<.54?0xe06437:0xd34032;
        berry.point(x+w*c(b)+.003*h,yy,z+w*s(b),tone(color,shade),v*5,u*3);
      },true,true)
    }
  }
  fruit(perch(-.587),5,.074);
  fruit(perch(-.12),6,.064);
  fruit([-.637,1.905,1.822],3,.059);
  fruit([.067,2.02,1.844],5,.078);
  fruit([.532,1.886,1.659],6,.108);
  fruit([-.846,1.9,1.148],4,.124);
  // A small periodic height field for the ridged skin. The nearest cell
  // centre gives a raised scale, its distance from the second a narrow seam.
  const N=128,tex=new Uint8Array(4*N*N),nodes=[];
  for(let i=0;i<7;i++)for(let j=0;j<7;j++)nodes.push([i+(.09+rnd()*.82),j+(.09+rnd()*.82)]);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    let a=2,b=2;
    for(let i=0;i<nodes.length;i++){
      let dx=Math.abs(7*x/N-nodes[i][0]),dy=Math.abs(7*y/N-nodes[i][1]);
      if(dx>3.5)dx=7-dx;if(dy>3.5)dy=7-dy;
      const d=dx*dx+dy*dy;
      if(d<a){b=a;a=d}else if(d<b)b=d
    }
    const value=Math.min(1,.36+.21*rnd()+.39*Math.exp(-a*3)+.19*Math.min(1,(b-a)*4));
    const index=4*(x+y*N);
    tex[index]=247*value;tex[index+1]=tex[index+2]=235*value*value+18;tex[index+3]=255
  }
  const rind=new T.DataTexture(tex,N,N,T.RGBAFormat);
  rind.wrapS=rind.wrapT=T.RepeatWrapping;rind.generateMipmaps=true;
  rind.minFilter=T.LinearMipmapLinearFilter;rind.magFilter=T.LinearFilter;rind.needsUpdate=true;
  const surface=m.body.clone();
  surface.name='荔枝 · 果皮';surface.map=surface.bumpMap=rind;surface.bumpScale=.00153;surface.roughness=.58;
  const woodMesh=solid(a.finish(),m.body,'荔枝 · 低枝与复叶');
  const berries=solid(berry.finish(),surface,'荔枝 · 果穗');
  frame.add(woodMesh,berries);
  return frame
}
