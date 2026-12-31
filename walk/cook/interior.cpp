// A local visibility and diffuse-light bake for the two ground-floor reading areas.
#include "selection.h"
#include "reading.h"
#include <embree3/rtcore.h>
#include <iomanip>
struct Lamp{V p;float area;};
struct Result{
 U index,room,level;
 V energy[3];
};
struct Bake {
 RTCDevice device;
 RTCScene scene;
 vector<Lamp> lamps[3];
 vector<U> objects;
 vector<V> reflectance;
 V hemisphere[48];
 Bake(Data& d,const B *which,const B *exclude,const B *doors, Swatch* sw){
  device=rtcNewDevice(("threads="+to_string(omp_get_max_threads())).c_str());
  scene=rtcNewScene(device);
  vector<V> vertex;
  vector<U> inds;
  for(U j=0;j<d.n;j++){
    auto &tri=d.f[j];auto& t=d.m[tri.material];
    U o=tri.object;
    if(d.skip.data[o]||doors[o]||exclude[o]==1||t.kind==PLANT||t.kind==SIGN||t.kind==GLASS||t.alpha||t.kind==WATER)continue;
    V p=tri.p();
    if(!((p.x>-240&&p.x<-137&&p.z>-72&&p.z<29)||(p.x>-206&&p.x<-110&&p.z>180&&p.z<274)))continue;
    V n=tri.N();
    float a=.5f*n.len();
    if(a<.00062f)continue;
    U room=which[o];
    if(room&&(tri.material==108||t.kind==EMISSIVE)&&n.y<-.5f*a&&p.y>24.32f&&p.y<30.25f&&a>.0025f){
      lamps[room].push_back({p+V{0,-.036f,0},min(.29f,a)});
    }
    V albedo=(tri.a.color+tri.b.color+tri.c.color)*t.color*(1.f/3);
    if(t.tex>=0)albedo=albedo*sw[t.tex].c;
    reflectance.push_back(albedo);
    for(auto &pt:{tri.a,tri.b,tri.c}){inds.push_back(vertex.size());vertex.push_back(pt.pos);}
    objects.push_back(j);
  }
  auto mesh=rtcNewGeometry(device,RTC_GEOMETRY_TYPE_TRIANGLE);
  void *v=rtcSetNewGeometryBuffer(mesh,RTC_BUFFER_TYPE_VERTEX,0,RTC_FORMAT_FLOAT3,sizeof(V),vertex.size());
  void *ix=rtcSetNewGeometryBuffer(mesh,RTC_BUFFER_TYPE_INDEX,0,RTC_FORMAT_UINT3,3*sizeof(U),objects.size());
  memcpy(v,vertex.data(),vertex.size()*sizeof(V));memcpy(ix,inds.data(),inds.size()*sizeof(U));
  rtcCommitGeometry(mesh);rtcAttachGeometry(scene,mesh);rtcReleaseGeometry(mesh);rtcCommitScene(scene);
  for(int k=0;k<48;k++){
    float a=k*2.3999632f, y=2.f*fmodf(.5f+.3715791f*(k+1),1.f)-1;
    hemisphere[k]=V{cosf(a)*sqrtf(1-y*y),y,sinf(a)*sqrtf(1-y*y)};
  }
  step("casters "+to_string(objects.size())+" area lights "+to_string(lamps[1].size())+" / "+to_string(lamps[2].size()));
 }
 bool blocked(V p,V dir,float r)const{
  RTCRay a{p.x,p.y,p.z,.003f,dir.x,dir.y,dir.z,0,r,0xffffffffu,0,0};
  RTCIntersectContext c;rtcInitIntersectContext(&c); rtcOccluded1(scene,&c,&a);
  return a.tfar<0;
 }
 V bounce(V p,V dir,float& ao,float& openness)const{
  RTCRayHit h{};h.ray={p.x,p.y,p.z,.003f,dir.x,dir.y,dir.z,0,31.f,0xffffffffu,0,0};
  h.hit.geomID=RTC_INVALID_GEOMETRY_ID;
  RTCIntersectContext ctx;rtcInitIntersectContext(&ctx);
  rtcIntersect1(scene,&ctx,&h);
  if(h.hit.geomID==RTC_INVALID_GEOMETRY_ID){
    openness+=1;
    return V{.77f,.865f,1}*(.28f+.34f*max(0.f,dir.y));
  }
  float len=h.ray.tfar;
  ao+=cap((2.3f-len)*.54f)*.72f+.28f*cap((.65f-len)*3);
  auto normal=V{h.hit.Ng_x,h.hit.Ng_y,h.hit.Ng_z}.unit();
  if(normal.dot(dir)>0)normal=-normal;
  float light=.13f;
  if(normal.dot(sun)>.015f&&!blocked(p+dir*len+normal*.008f,sun,90))light+=.65f*normal.dot(sun);
  return reflectance[h.hit.primID]*V{1,.946f,.857f}*light;
 }
 V sample(V p,V normal,int room,int samples)const{
  V n=normal;
  if(blocked(p+n*.005f,n,.068f)&&!blocked(p-n*.005f,-n,.25f))n=-n;
  p=p+n*.005f;
  float weight=0,occlusion=0,openness=0;
  V sum{};
  for(int i=0;i<samples;i++){
   V dir=hemisphere[i];
   if(dir.dot(n)<0)dir=-dir;
   dir=(dir+n*.56f).unit();
   float k=dir.dot(n);
   sum=sum+bounce(p,dir,occlusion,openness)*k;weight+=k;
  }
  sum=sum*(1/max(.0001f,weight));
  float visibility=1-occlusion/samples;
  float sky=openness/samples;
  float door=room==1?max(0.f,1.f-fabsf(p.z+12.16f)*.115f):max(0.f,1.f-fabsf(p.x+175.55f)*.12f);
  V energy=V{.366f,.356f,.338f}*(.39f+.73f*visibility)+sum*.68f;
  energy=energy+V{.142f,.178f,.217f}*(sky+.65f*door)*visibility;
  if(n.dot(sun)>.01&&!blocked(p,sun,174))energy=energy+V{.968f,.834f,.658f}*n.dot(sun);
  float direct=0;
  for(auto &l:lamps[room]){
   V d=l.p-p;
   if(d.y<0||d.len2()>81)continue;
   float r=d.len();
   V dir=d*(1/max(.01f,r));
   float w=dir.dot(n)*dir.y*l.area/(.41f+d.len2());
   if(w>.00011f&&!blocked(p,dir,r-.048f))direct+=w;
  }
  energy=energy+V{1,.888f,.683f}*(.54f*(1-expf(-5.48f*direct)));
  return energy;
 }
 // One orthographic light field per reading floor. Keep small table feet,
 // shelves and overhead luminaires in the ray scene even on the low preset.
 void groundLight(U room)const{
   const int w=room==1?1080:600,h=room==1?600:900;
   const float x0=room==1?-220.f:-177.f,z0=room==1?-41.f:203.f;
   vector<V> data(w*h);
   #pragma omp parallel for schedule(dynamic,6)
   for(int y=0;y<h;y++)for(int x=0;x<w;x++){
     auto p=V{x0+(x+.5f)*.05f,room==1?23.486f:22.667f,z0+(y+.5f)*.05f};
     V energy=sample(p,up,room,48);
     float touch=0;
     for(int j=0;j<24;j++){
       auto v=hemisphere[j];
       v.y=abs(v.y);
       touch+=blocked(p,v,.32f)?1.f:0.f;
     }
     float proximity=touch/24.f;
     float a=room==1?1.41f:1.32f;
     data[x+y*w]=energy*(a*(1-.76f*proximity));
   }
   save("bake/floor"+to_string(room)+".raw",data);
   step("floor "+to_string(room));
 }
 ~Bake(){rtcReleaseScene(scene);rtcReleaseDevice(device);}
};
int main(int argc,char** argv){
 Data d;Mapped wingIds("bake/wings.raw"),mask("bake/focus.flag"),doors("bake/doors.raw"),sight("bake/sight.raw"),palette("bake/swatches.raw");
 auto *s=(Sighting*)sight.data;
 Bake trace(d,wingIds.data,mask.data,doors.data,(Swatch*)palette.data);
 if(argc==1||string(argv[1])=="--floor"){
   trace.groundLight(1);trace.groundLight(2);
   if(argc!=1)return 0;
 }
 vector<Result> records;
 map<tuple<int,int,int>,array<float,3>> charts;
 U sizes[3][2]={};
 for(U i=0;i<d.n;i++){
  auto &t=d.f[i];auto &m=d.m[t.material];U o=t.object;
  if(!wingIds.data[o]||d.skip.data[o]||mask.data[o]||doors.data[o]||m.tex==211||m.tex==122||m.tex==214)continue;
  V p=t.p();
  U room=wing(p,o,wingIds.data);
  if(!room||selectTier(t,m,s[i])>=0)continue;
  float area=t.N().len()*.5f,length=sqrtf(t.span2());
  if(p.y>28.55f&&area<.036f&&length<.74f)continue;
  if(p.y>30.6f&&area<.25f&&length<1.2f)continue;
  if(area<.00051f&&length<.047f)continue;
  unsigned detail=(area<.043&&length<1.04f&&m.kind!=SIGN&&m.kind!=GLASS&&m.kind!=EMISSIVE);
  records.push_back({i,room,detail});
  sizes[room][detail]++;
  if(m.tex>=0&&(!m.repeat||m.tex==16)){
   auto &x=charts[{room,0,m.tex}];x[0]+=area;x[1]=max(x[1],length);x[2]++;
  }
 }
 #pragma omp parallel for schedule(dynamic,256)
 for(size_t i=0;i<records.size();i++){
  auto &v=records[i];auto &t=d.f[v.index];
  V n=t.N().unit();
  float extent=t.span2();
  auto &m=d.m[t.material];
  if(m.kind==EMISSIVE||t.material==108){
    v.energy[0]=v.energy[1]=v.energy[2]=V{1.58f,1.436f,1.217f};continue;
  }
  if(extent<.048f){v.energy[0]=v.energy[1]=v.energy[2]=trace.sample(t.p(),n,v.room,14);continue;}
  V p=t.p();
  for(int j=0;j<3;j++){
    auto pt=j==0?t.a.pos:j==1?t.b.pos:t.c.pos;
    auto to=p-pt;
    v.energy[j]=trace.sample(pt+to*min(.08f,.047f/max(.01f,to.len())),n,v.room,extent>2?48:24);
  }
 }
 for(int r:{1,2})cerr<<r<<" shell "<<sizes[r][0]<<" close "<<sizes[r][1]<<endl;
 save("bake/rooms.raw",records);
 ofstream labels("bake/roomSigns.txt");
 for(auto &[id,q]:charts){
  auto [r,j,t]=id;
  labels<<r<<" 0 "<<t<<' '<<q[0]<<' '<<q[1]<<" 1.4 "<<int(q[2])<<"\n";
 }
 step("rooms");
}
