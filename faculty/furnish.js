// All outlines are shared unit meshes. The same seat or dish profile is only
// stored once, even when several dining rooms are visible from the courtyard.
import {westShape} from './west.js';
import {PI,TAU} from './frame.js';
function custom(T,P,U,I,C){
 const g=new T.BufferGeometry();
 for(let [k,d,n] of [['position',P,3],['uv',U,2],['color',C,3]])g.setAttribute(k,new T.Float32BufferAttribute(d,n));
 g.setIndex(I);g.computeVertexNormals();return g
}
function loft(T,r=.142,thickness=.073){
 const p=[],u=[],i=[],c=[];
 const arc=3,N=4*(arc+1),rings=[[-.5,thickness,.783],[-.329,.009,.829],[.18,0,.935],[.445,thickness*.501,1],[.5,thickness,1]];
 function vert(x,y,z,l){
   p.push(x,y,z);
   u.push(x+.5,z+.5);c.push(l,l,l)
 }
 for(let [j,[y,e,l]] of rings.entries()){
   for(let q=0;q<4;q++)for(let b=0;b<=arc;b++){
     const t=PI*.5*(q+b/arc),x=(.5-r)*(q<2?1:-1)+Math.sin(t)*(r-e),z=(.5-r)*(q===1||q===2?-1:1)+Math.cos(t)*(r-e);
     const a=q*(arc+1)+b;
     vert(x,y,z,l);
     if(j){
       let k=(j-1)*N+a,v=(j-1)*N+(a+1)%N;
       i.push(k,v,v+N,k,v+N,k+N)
     }
   }
 }
 const end=(rings.length-1)*N;
 for(let j=1;j<N-1;j++){
    i.push(0,j+1,j,end,end+j,end+j+1)
 }
 return custom(T,p,u,i,c)
}
function backrest(T){
 const P=[],U=[],I=[],C=[],n=10;
 const xs=[-.5,-.468,-.384,-.244,0,.244,.384,.468,.5];
 const edge=[[-.433,-.45],[-.5,-.21],[-.5,.25],[-.433,.468],[-.226,.5],[.373,.5],[.5,.25],[.5,-.21],[.433,-.45],[.024,-.5]];
 for(let [j,x] of xs.entries()){
  const yScale=1-.108*Math.pow(2*Math.abs(x),10),zScale=1-.552*Math.pow(2*Math.abs(x),12);
  for(let [k,[h,d]] of edge.entries()){
    P.push(x,h*yScale,d*zScale-1.817*x*x);
    U.push(x+.5,h+.5);
    let v=.95+h*.078;C.push(v,v,v);
    if(j){
       const a=(j-1)*n+k,b=(j-1)*n+(k+1)%n;
       I.push(a,a+n,b+n,a,b+n,b)
    }
  }
 }
 const last=(xs.length-1)*n;
 for(let j=1;j<n-1;j++)I.push(0,j,j+1,last,last+j+1,last+j);
 return custom(T,P,U,I,C)
}
function yoke(T){
 const p=[],u=[],i=[],c=[],n=7;
 const left=[[-.218,.638,-.185,.022,.022],[-.221,.641,-.161,.022,.022],[-.227,.658,.045,.025,.022],[-.216,.694,.149,.021,.028],[-.193,.746,.207,.022,.039],[-.151,.772,.236,.022,.052],[-.071,.786,.252,.022,.05]];
 const spine=[...left,[0,.788,.258,.022,.05],...left.map(([x,...q])=>[-x,...q]).reverse()];
 const vec=a=>new T.Vector3(...a.slice(0,3)),up=new T.Vector3(0,1,0);
 for(let [j,[x,y,z,w,h]] of spine.entries()){
  const t=vec(spine[Math.min(j+1,spine.length-1)]).sub(vec(spine[Math.max(0,j-1)])).normalize();
  const r=up.clone().cross(t).normalize(),b=t.clone().cross(r).normalize();
  const base=new T.Vector3(x,y,z);
  for(let a=0;a<n;a++){
    let ang=TAU*a/n,pt=base.clone().addScaledVector(r,w*Math.cos(ang)).addScaledVector(b,h*Math.sin(ang));
    p.push(pt.x,pt.y,pt.z);u.push(j/(spine.length-1),a/n);
    let v=.91+Math.sin(ang)*.09;c.push(v,v,v);
    if(j){
      let A=(j-1)*n+a,B=(j-1)*n+(a+1)%n;
      i.push(A,B,B+n,A,B+n,A+n)
    }
  }
 }
 const end=(spine.length-1)*n;
 for(let j=1;j<n-1;j++)i.push(0,j+1,j,end,end+j,end+j+1);
 return custom(T,p,u,i,c)
}
function croissant(T){
 const P=[],U=[],I=[],C=[],N=11;
 for(let j=0;j<=36;j++){
  const t=j/18-1,a=t*1.262;
  const c=Math.sin(a),s=Math.cos(a),rib=(1+Math.cos(2*PI*j/4.5))*.5;
  const r=(.16+.83*Math.sqrt(Math.max(0,1-t*t)))*(.829+.168*rib);
  for(let v=0;v<N;v++){
    const angle=TAU*v/N,co=Math.cos(angle),sn=Math.sin(angle);
    P.push((.421+.191*r*co)*c,.533*r*sn,.217-(.478+.183*r*co)*s);
    U.push(.5+.5*t,v/N);
    const shade=(.761+.239*rib)*(.734+.262*sn);
    C.push(shade,shade*(.67+.33*rib),shade*(.41+.59*rib));
    if(j){
      const a=(j-1)*N+v,b=(j-1)*N+(v+1)%N;
      I.push(a,a+N,b+N,a,b+N,b)
    }
  }
 }
 return custom(T,P,U,I,C)
}
const profiles={
 'bun':[[.001,0],[.315,0],[.448,.149],[.502,.333],[.447,.622],[.293,.888],[.091,1],[.001,1]],

 'teacup':[[.001,0],[.328,0],[.382,.061],[.423,.13],[.476,.938],[.478,1],[.432,1.005],[.422,.912],[.354,.188],[.306,.144],[.001,.144]],
 'saucer':[[.001,0],[.291,0],[.291,.121],[.469,.648],[.499,.936],[.481,.991],[.426,.733],[.296,.332],[.001,.29]],
 'bowl':[[.001,.012],[.214,.012],[.226,.165],[.31,.226],[.397,.412],[.461,.659],[.497,.939],[.497,1.013],[.46,1.024],[.43,.772],[.382,.541],[.304,.363],[.174,.253],[.001,.253]],
 'dome':[[.001,0],[.486,0],[.501,.269],[.47,.52],[.411,.706],[.329,.85],[.199,.931],[.001,1]]
};
export function furnishing(T,k){
 if(k.startsWith('west'))return westShape(T,k);
 if(k==='croissant')return croissant(T);
 if(k==='bagel')return new T.TorusGeometry(.329,.151,7,15);
 if(k==='loaf')return loft(T,.116,.071);
 if(k==='cushion')return loft(T,.131,.049);
 if(k==='back')return backrest(T);
 if(k==='table')return loft(T,.017,.008);
 if(k==='yoke')return yoke(T);
 if(profiles[k])return new T.LatheGeometry(profiles[k].map(([r,y])=>new T.Vector2(r,y)),18);
 throw new Error('餐厅家具缺少形状 '+k)
}
