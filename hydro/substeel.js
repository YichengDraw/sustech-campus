// One datum for the six rails in apron.js and their refracted silhouettes.
// The virtual camera can look through the water at a rung that lies beyond
// the real camera frustum. Only test where a refracted ray can reach one.
export const poolStairs=[-23.942,-.175,23.693];
export const underwaterSteps=`
float ladderOrigin(float x){
 return x< -12.?${poolStairs[0]}:x<12.?${poolStairs[1]}:${poolStairs[2]};
}
bool onLadder(vec2 uv){
 return abs(uv.x-ladderOrigin(uv.x))<.357&&abs(uv.y)>halfBasin.y-.448;
}
// In local coordinates +z points from the inside rail to its anchor bolts.
void ladderTube(vec3 o,vec3 d,float height,float r,float aa,inout float t,inout vec3 n,inout float visible){
 float a=max(1e-7,dot(d.xz,d.xz));
 float b=dot(o.xz,d.xz);
 float closest=clamp(-b/a,0.,t);
 vec2 q=o.xz+closest*d.xz;
 float y=o.y+closest*d.y;
 float w=1.-smoothstep(r-aa,r+aa,length(q));
 if(w<.001||y< -height-r||y>(height<.5?.005:.115))return;
 float disc=max(.0,b*b-a*(dot(o.xz,o.xz)-r*r));
 float u=max(.00012,(-b-sqrt(disc))/a);
 if(u>=t||o.y+u*d.y< -height-aa||(height<.5&&o.y+u*d.y>aa))return;
 vec2 radial=o.xz+u*d.xz;
 n=vec3(radial.x,0.,radial.y)*inversesqrt(max(.000001,dot(radial,radial)));
 visible=w;t=u;
}
// A rectangular tread hides the steel under the black anti-slip insert.
void ladderTread(vec3 o,vec3 d,float aa,inout float t,inout vec3 n,inout float visible,inout float rubber){
 float u0=-o.y/d.y;
 if(u0<-.03||u0>t+.04)return;
 vec3 inv=(step(vec3(0.),d)*2.-1.)/max(abs(d),vec3(1e-6));
 vec3 q=-o*inv,s=abs(inv)*vec3(.312,.021,.078);
 vec3 a=q-s,b=q+s;
 float enter=max(max(a.x,a.y),a.z);
 float leave=min(min(b.x,b.y),b.z);
 if(enter>=t||enter<.0||leave<enter)return;
 n=enter==a.x?vec3(-sign(d.x),0.,0.):enter==a.y?vec3(0.,1.,0.):vec3(0.,0.,-sign(d.z));
 t=enter;visible=1.;
 vec2 hit=abs(o.xz+t*d.xz);
 float inset=min(.278-hit.x,.057-hit.y);
 rubber=n.y*(1.-smoothstep(-aa,aa,-inset));
}
vec4 ladderHit(vec2 p,vec3 P,vec3 ray,float path,float size,float air,float key,vec3 sigma,vec3 inscatter){
 float side=sign(p.y);
 vec3 origin=vec3(p.x-ladderOrigin(p.x),P.y-34.64,abs(p.y)-halfBasin.y);
 if(abs(origin.x)>1.93||origin.z< -1.901)return vec4(0.);
 vec2 v=poolAxes*ray.xz;
 vec3 d=vec3(v.x,ray.y,v.y*side);
 float aa=clamp(.32*size,.0013,.024);
 float t=path,vis=0.,rubber=0.;
 vec3 n=vec3(0.,1.,0.);
 for(int i=0;i<2;i++){
  vec3 c=origin-vec3(i==0?-.307:.307,0.,-.334);
  ladderTube(c,d,1.077,.0226,aa,t,n,vis);
  vec3 end=c.xzy+vec3(0.,0.,1.056);
  float t0=t;vec3 m;
  // Short horizontal return into the pool wall.
  end.y=-end.y-.011;
  ladderTube(end,d.xzy*vec3(1.,-1.,1.),.351,.022,aa,t,m,vis);
  if(t<t0)n=m.xzy;
 }
 for(int j=0;j<4;j++){
  vec3 o=origin+vec3(0.,.105+.267*float(j),.33);
  ladderTread(o,d,aa,t,n,vis,rubber);
 }
 if(vis<.001)return vec4(0.);
 vec3 position=P+ray*t;
 vec3 h=(viewMatrix*vec4(position,1.)).xyz;
 vec2 uv=targetUv(h);
 float ok=rim(uv)*(1.-smoothstep(.013,.044,abs(depthAt(uv)+h.z)));
 vec3 seen=texture2D(coastColor,uv).rgb;
 vec2 world=transpose(poolAxes)*vec2(n.x,n.z*side);
 vec3 normal=vec3(world.x,n.y,world.y);
 vec3 R=reflect(ray,normal);
 vec3 light=-refract(-sunDir,vec3(0.,1.,0.),.75018755);
 float bright=pow(clamp(dot(R,light),.0,1.),94.)*key;
 float env=mix(.098,.63,smoothstep(.221,.851,R.y))+.061*smoothstep(-.93,-.31,R.y);
 vec3 steel=vec3(.829,.932,1.)*(env+bright*1.427)*(.094+.906*air);
 steel+=poolFlood(poolSpace(position.xz),max(.0,34.64-position.y),night)*.19;
 steel*=mix(1.,.196,rubber);
 vec3 source=mix(steel,seen,ok*.819);
 vec3 tr=exp(-sigma*t);
 return vec4(mix(inscatter,source,tr),vis);
}
`;

