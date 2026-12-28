// Yidan fourth floor, reading hall. Slot centres are offsets in metres
// along the three wall runs, followed by width and [sill, head] pairs.
// The visible groups come from the portal's photo 4, rectified in survey4.py.
// The west and east ends beyond its field of view are extrapolated.
export const slots=[
 [[.704,.385,20.122,21.454,23.009,24.321],[2.081,.371,21.836,23.122],
  [3.119,.316,19.671,21.129],[4.961,.314,22.733,24.041],
  [6.609,.293,20.978,22.019],[7.483,.296,22.497,23.633],
  [8.335,.347,23.918,24.712],[9.241,.328,22.366,23.556],
  [10.129,.328,22.291,23.461,23.839,24.671],
  [11.126,.339,20.673,21.887,22.298,23.554],
  [11.932,.343,22.274,23.451,23.519,24.847],
  [12.561,.346,23.622,25.063],[13.052,.344,20.809,22.286],
  [14.257,.449,23.503,24.548]],
 [[.365,.52,20.913,22.365],[1.706,.529,20.868,22.312,24.41,25.694],
  [2.958,.587,20.789,22.262],[4.255,.546,22.538,23.964,24.208,25.603],
  [5.79,.52,20.74,22.155],[7.125,.571,22.346,23.782,24.142,25.399]],
 [[2.791,.563,20.784,22.081,22.341,23.631,23.967,25.382],
  [4.094,.565,20.634,21.934,22.18,23.49],
  [5.501,.566,20.472,21.768,23.745,24.729],
  [6.857,.517,22.014,23.314],[8.158,.515,21.866,23.117],
  [9.508,.501,23.334,24.119],[11.653,.51,20.139,21.211,21.65,22.797],
  [12.985,.448,22.991,23.274],[13.725,.602,19.997,21.213],
  [15.183,.524,21.462,22.684],[16.126,.394,23.311,24.48]]
];
const spans=[19.25213,9.94606,16.62882],xoffset=[2,429,652],scale=21.965;
// Pack a signed distance to the nearest reveal in the second channel of the
// facade atlas. The actual aperture and its transmitted sun patch then agree.
export function wallDistance(src,W,H){
 const data=new Uint8Array(W*H*2);data.fill(255);
 for(let i=0;i<src.length;i++)data[2*i]=src[i];
 for(let s=0;s<3;s++){
  const lo=xoffset[s],hi=lo+Math.ceil(scale*spans[s]);
  for(const [x,w,...h]of slots[s])for(let j=0;j<h.length;j+=2){
   const left=x-w*.5,right=x+w*.5,top=h[j+1],low=h[j];
   const A=Math.max(lo,Math.floor(lo+(left-1.3)*scale));
   const B=Math.min(hi,Math.ceil(lo+(right+1.3)*scale));
   for(let y=0;y<H;y++){
    const q=18.905+(y+.5)/H*9.132,v=Math.max(q-top,low-q);
    if(v>1.29)continue;
    for(let i=A;i<B;i++){
     const u=(i+.5-lo)/scale,a=Math.max(left-u,u-right);
     const d=(a<.0||v<.0)?Math.max(a,v):Math.sqrt(a*a+v*v);
     const at=2*(y*W+i)+1;
     data[at]=Math.min(data[at],Math.max(0,Math.round((d+.32)*160)));
    }
   }
  }
 }
 return data;
}
export const windowPattern=`
 uniform highp sampler2D ydCutouts;
 float ydSlotGap(int side,float x,float y){
  float start=side==0?2.:(side==1?429.:652.);
  vec2 uv=vec2((start+21.965*x)/1024.,(y-18.905)/9.132);
  return textureLod(ydCutouts,uv,.0).g*1.59375-.32;
 }
 float ydAcoustic(vec3 p,int side,vec2 a,vec2 b,float soft){
  vec2 u=normalize(b-a),n=vec2(-u.y,u.x);
  float t=dot(p.xz-a,n)/max(.05,dot(ydSun.xz,n));
  vec3 q=p-clamp(t,0.,2.)*ydSun;
  float x=dot(q.xz-a,u);
  float lum=ydSlotGap(side,x,q.y);
  return 1.-smoothstep(-soft,soft,lum);
 }
`;

