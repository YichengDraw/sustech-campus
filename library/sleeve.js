// Local cuff for a close-up reaching arm. The first-person arm is an open
// mesh that normally terminates off screen. During a reach the upper arm moves
// into view. Its three rigid upper-ring vertices define the biceps axis.
export function tailor({T,canvas,map,standard,loose}){
 const vec=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),turns=64;
 const cotton=canvas(384,288);
 if(cotton){
  const d=cotton.createImageData(384,288);
  let state=1914767;
  const random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)>>>16)/65536;
  for(let j=0;j<288;j++)for(let k=0;k<384;k++){
   const i=(j*384+k)*4;
   const twist=.75*Math.sin(Math.PI*(j%6)/3);
   const grain=Math.sin(Math.PI*(k+twist)*.666667)+.63*Math.cos((j+k)*Math.PI*.5);
   const tint=223+10*grain+32*(random()-.5);
   d.data[i]=tint-3;d.data[i+1]=tint-1;d.data[i+2]=tint;d.data[i+3]=255;
  }
  cotton.putImageData(d,0,0);
 }
 const weave=map(cotton,.378,.451);
 const material=standard('cotton',{map:weave,vertexColors:true,color:0xffffff,bumpMap:weave,bumpScale:.00022,roughness:.846,side:T.DoubleSide},.177,.296);
 const hem='#263c4d',face='#405a6b',dark='#172e3d',trim='#afbdbb';
 const rows=[
   [.081,.037,dark],[.069,.047,dark],[.068,.062,hem],[.069,.0645,face],
   [.071,.0651,face],[.073,.065,hem],[.074,.0653,trim],[.075,.0652,trim],[.0756,.065,hem],
   [.078,.065,face],[.081,.0651,face],[.083,.0646,hem],[.0845,.0639,dark],
   [.086,.0642,face],[.091,.066,face],[.099,.069,face],[.118,.068,face],[.134,.070,face],
   [.148,.074,face],[.166,.078,face],[.179,.081,face],[.197,.080,face],[.219,.0785,face],
   [.245,.077,face],[.273,.08,face],[.302,.082,face],[.343,.094,face],[.402,.105,hem]
 ];
 const N=turns+1,n=rows.length*N;
 const shape=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array(n*3),3).setUsage(T.DynamicDrawUsage);
 const color=new T.BufferAttribute(new Float32Array(n*3),3),uv=new T.BufferAttribute(new Float32Array(n*2),2);
 const ix=[],phase=[];
 for(let i=0;i<N;i++){
  const a=i*Math.PI*2/turns;
  phase.push([Math.sin(a),Math.cos(a),Math.sin(3*a),Math.cos(5*a),Math.sin(7*a+.41),Math.cos(13*a-.64)]);
  for(let j=0;j<rows.length;j++){
   const [l,r,paint]=rows[j],k=i+j*N,c=new T.Color(paint);
   const wear=(i%turns===0?.79:1)*(j===5||j===10?(i%2?.813:1.18):1);
   color.setXYZ(k,c.r*wear,c.g*wear,c.b*wear);
   uv.setXY(k,i/turns,(l-.069)*3.61);
   if(j>0&&i>0)ix.push(k-N-1,k-N,k,k-N-1,k,k-1);
  }
 }
 shape.setAttribute('position',p);shape.setAttribute('uv',uv);shape.setAttribute('color',color);shape.setIndex(ix);
 const cuff=new T.Mesh(shape,material);
 cuff.name='贴身 · 斜纹短袖';cuff.castShadow=true;cuff.receiveShadow=true;
 cuff.frustumCulled=false;cuff.visible=false;loose.add(cuff);
 const zero=vec(),ray=vec(),edge=vec(),up=vec(),a0=vec(),b0=vec(),centre=vec();
 function fitArm(palm,S,side){
  if(!palm?.visible)return;
  palm.updateWorldMatrix(true,false);
  const attr=palm.geometry.getAttribute('position'),matrix=palm.matrixWorld;
  if(attr.count<15)return;
  zero.fromBufferAttribute(attr,0).applyMatrix4(matrix);
  edge.fromBufferAttribute(attr,2).applyMatrix4(matrix).sub(zero);
  up.fromBufferAttribute(attr,14).applyMatrix4(matrix).sub(zero);
  ray.crossVectors(edge,up).normalize();
  if(zero.sub(S).dot(ray)>0)ray.negate();
  a0.copy(edge).normalize();b0.crossVectors(ray,a0).normalize();
  const delta=this.shoulder;
  for(let j=0;j<rows.length;j++){
   const [l,r]=rows[j],fold=Math.min(1,Math.max(0,(l-.075)*15.4));
   const back=Math.min(1,Math.max(0,(l-.206)/.179));
   centre.copy(S).addScaledVector(ray,l-.278).addScaledVector(delta,-back*back*(3-2*back));
   centre.y-=.089*back*back;
   for(let i=0;i<N;i++){
    const [s,c,d,e,g,h]=phase[i],k=i+j*N;
    const ripple=fold*(.0022*Math.sin(43*l+e*2.7)+.0023*Math.sin(77*l+5*d)+.0011*h);
    const R=r+.0023*d+.0021*e+.0011*g+ripple;
    const A=c*R,B=s*(R+.0037*fold),L=-.0017*d+.00066*g+.003*fold*e;
    p.setXYZ(k,centre.x+A*a0.x+B*b0.x+L*ray.x,centre.y+A*a0.y+B*b0.y+L*ray.y,centre.z+A*a0.z+B*b0.z+L*ray.z);
   }
  }
  p.needsUpdate=true;shape.computeVertexNormals();
  const normals=shape.getAttribute('normal');
  for(let j=0;j<rows.length;j++){
   const i=j*N;zero.fromBufferAttribute(normals,i);centre.fromBufferAttribute(normals,i+turns);
   zero.add(centre).normalize();normals.setXYZ(i,zero.x,zero.y,zero.z);normals.setXYZ(i+turns,zero.x,zero.y,zero.z);
  }
  cuff.visible=true;
 }
 return {bind(guide){guide.fitArm=fitArm},clear(){cuff.visible=false}};
}
