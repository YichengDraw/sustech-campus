// Hemispherical visibility and diffuse transfer from the current HDR image.
// Each half-slice is divided into equal *projected* solid angles. A face
// closes only its estimated angular interval. Further samples can remain
// visible behind an edge, e.g. through a row of thin chair backs.
// Related work: Therrien et al., arXiv 2301.11376.
export const sectorSampling=`
uniform sampler2D sceneFlux;
uniform float projectedLight;
float bitWidth(uint m){
  m-=((m>>1u)&0x55555555u);
  m=(m&0x33333333u)+((m>>2u)&0x33333333u);
  m=((m+(m>>4u))&0x0f0f0f0fu);
  return float((m*0x01010101u)>>24u);
}
// Integral of (nt cos h + nv sin h) cos h dh between two elevations.
// The last cosine is the area of the spherical strip, not BRDF falloff.
float projected(float s,float v,float nt,float nv){
 float r=1./max(.00000001,s*s+v*v);
 return .5*(nt*(atan(v,s)+s*v*r)+nv*v*v*r);
}
uint hitMask(float lo,float hi){
 uint a=uint(clamp(lo,0.,32.)),b=uint(clamp(hi,0.,32.));
 if(a>=b)return 0u;
 return (0xffffffffu<<a)&(0xffffffffu>>(32u-b));
}
vec4 gatherLocal(vec2 uv,float z,vec3 p,vec3 n,float seed){
 vec3 E=-normalize(p);
 float nv=clamp(dot(n,E),.001,1.);
 float metres=2.*z*frustum.y*px.y;
 float rMetres=mix(.932,2.379,smoothstep(.6,9.,z))+4.64*smoothstep(11.,92.,z);
 float rPixel=min(.211/px.y,max(6.,rMetres/metres));
 float thick=.041+.0228*z;
 float occ=0.,mass=0.;
 vec3 transfer=vec3(0.);
 int slices=quality>2.5?5:quality>1.5?4:3;
 int steps=quality>2.5?9:quality>1.5?7:5;
 float sector=3.14159265/float(slices);
 float a=sector*seed;
 mat2 turn=mat2(cos(sector),sin(sector),-sin(sector),cos(sector));
 vec2 ray=vec2(cos(a),sin(a));
 for(int j=0;j<5;j++){
   if(j>=slices)break;
   vec3 B=vec3(ray,0.);
   vec3 T=normalize(B-E*dot(B,E));
   float ns=dot(T,n);
   for(int s=0;s<2;s++){
     float sign0=s==0?1.:-1.;
     vec3 axis=sign0*T;
     float nt=ns*sign0;
     float horizon=projected(nv,-nt,nt,nv);
     float w=.5*(1.57079633*nt+nv)-horizon;
     mass+=w;
     if(w<.003)continue;
     float delta=32./w;
     float jitter=fract(.734+seed*.926+float(j)*.727+float(s)*.387);
     float q=fract(.2361+seed*7.31+float(j)*.312+.813*float(s));
     uint closed=0u;
     for(int i=0;i<9;i++){
       if(i>=steps)break;
       float u=(float(i)+.71+.437*jitter)/float(steps);
       float t=.95+u*u*sqrt(u)*rPixel;
       vec2 loc=uv+floor(ray*(sign0*t)+.5)*px;
       if(min(min(loc.x,1.-loc.x),min(loc.y,1.-loc.y))<.0001)break;
       vec3 offset=vp(loc)-p;
       float r2=dot(offset,offset);
       if(r2>=rMetres*rMetres||r2<.0000001)continue;
       float x=max(.00001,dot(offset,axis)),y=dot(offset,E);
       float bias=.006*metres+.037*sqrt(r2)+.0014;
       if(nt*x+nv*y<=bias)continue;
       y-=bias;
       float other=y-(thick+.161*x);
       float f1=projected(x,y,nt,nv)-horizon;
       if(f1<=0.)continue;
       float f0=nt*x+nv*other<=0.?0.:max(0.,projected(x,other,nt,nv)-horizon);
       uint add=hitMask(delta*f0+q,delta*f1+q)&(~closed);
       if(add==0u)continue;
       closed|=add;
       float visible=w*bitWidth(add)*(1./32.);
       float roll=1.-smoothstep(.036,1.,r2/(rMetres*rMetres));
       occ+=roll*visible;
       vec3 L=max(texture2D(sceneFlux,loc).rgb,vec3(0.));
       float Y=dot(L,vec3(.2126,.7152,.0722));
       // Preserve hue of nearby painted surfaces and limit bright specular
       // outliers. Highly grazing surfaces contribute less reflected flux.
       transfer+=visible*roll*L/(1.+Y*.617)*(.954-.462*min(1.,abs(y)/sqrt(r2)));
       if(closed==0xffffffffu)break;
     }
   }
   ray=turn*ray;
 }
 float weight=(1.-smoothstep(116.,227.,z))/max(.001,mass);
 float c=clamp(occ*weight,0.,.989);
 return vec4(max(.237,1.-1.095*c),transfer*weight);
}
`;
export const filterTransfer=`
uniform sampler2D source;
void main(){
 vec4 mid=texture2D(source,vUv);
 float z=viewDepth(vUv);
 if(z>229.){gl_FragColor=mid;return;}
 float sigma=.021+.021*z;
 vec4 total=vec4(0.);
 float w=0.;
 for(int x=-2;x<=2;x++)for(int y=-2;y<=2;y++){
  vec2 p=vec2(x,y);if(dot(p,p)>5.)continue;
  vec2 site=vUv+p*aoPx;
  vec4 val=texture2D(source,site);
  float dz=(viewDepth(site)-z)/sigma;
  float k=exp2(-dot(p,p)*.29-2.12*dz*dz-.41*abs(mid.x-val.x));
  total+=k*val;w+=k;
 }
 gl_FragColor=total/max(w,.0001);
}
`;
export const resolveTransfer=`
vec4 nearLight(vec2 st,float z){
 if(z>229.)return vec4(1.,0.,0.,0.);
 if(quality>2.5)return texture2D(shadeTex,st);
 vec2 grid=st/aoPx-.5,f=fract(grid),q=(floor(grid)+.5)*aoPx;
 vec2 qb=q+vec2(aoPx.x,0.),qc=q+vec2(0.,aoPx.y),qd=q+aoPx;
 vec4 a=texture2D(shadeTex,q),b=texture2D(shadeTex,qb);
 vec4 c=texture2D(shadeTex,qc),d=texture2D(shadeTex,qd);
 vec4 dd=(vec4(viewDepth(q),viewDepth(qb),viewDepth(qc),viewDepth(qd))-z)/(.017+.019*z);
 vec4 k=1./(1.+dd*dd);
 k*=vec4((1.-f.x)*(1.-f.y),f.x*(1.-f.y),(1.-f.x)*f.y,f.x*f.y);
 return (a*k.x+b*k.y+c*k.z+d*k.w+vec4(.0005,0.,0.,0.))/(dot(k,vec4(1.))+.0005);
}
`;

