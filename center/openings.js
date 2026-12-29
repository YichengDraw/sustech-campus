// Yidan fourth floor, reading hall. Slot centres are offsets in metres
// along the three wall runs, followed by width and [sill, head] pairs.
// The visible groups come from the portal's photo 4, reprojected on the back of each reveal.
// The west and east ends beyond its field of view are extrapolated.
export const slots=[
 [[.704,.385,20.122,21.454,23.009,24.321],[2.081,.371,21.836,23.122],
  [3.119,.316,19.671,21.129],[4.787,.465,21.071,22.204],
  [6.739,.367,20.919,22.114],[7.568,.348,22.508,23.718],
  [8.412,.356,24.07,24.828],[9.397,.353,22.322,23.58],
  [10.26,.334,22.28,23.438,23.91,24.845],
  [11.288,.347,20.638,21.826,22.336,23.642],
  [12.086,.332,22.171,23.519,23.643,24.808],
  [12.862,.359,23.595,24.912],[13.224,.362,20.558,22.021],
  [14.495,.376,23.486,24.594]],
 [[.571,.531,20.81,22.246],[1.913,.534,20.75,22.207,24.421,25.733],
  [3.274,.579,20.682,22.143],[4.614,.553,22.439,23.91,24.209,25.618],
  [6.04,.536,20.75,22.18],[7.541,.582,22.352,23.697,24.104,25.443]],
 [[3.343,.594,20.34,21.791,22.095,23.355,23.758,25.137],
  [4.789,.58,20.293,21.653,21.986,23.277],
  [6.18,.595,20.226,21.557,23.451,24.543],
  [7.489,.559,21.706,23.013],[8.811,.551,21.594,22.929],
  [10.182,.543,23.116,23.818],[12.16,.542,19.916,21.142,21.566,22.663],
  [13.544,.472,22.882,23.122],[14.325,.583,19.766,21.024],
  [15.573,.538,21.331,22.576],[16.266,.427,23.248,24.324]]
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

