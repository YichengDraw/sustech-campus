#include <embree3/rtcore.h>
#include <algorithm>
#include <cstdlib>
#include <cmath>
#include <iostream>
#include <cstdint>
#include <fstream>
#include <string>
#include <vector>
#include <omp.h>
using namespace std;
struct V {
 float x,y,z;
 V operator*(float w)const{return{x*w,y*w,z*w};}
 V operator+(V u)const{return{x+u.x,y+u.y,z+u.z};}
 V operator-(V u)const{return{x-u.x,y-u.y,z-u.z};}
 float dot(V u)const{return x*u.x+y*u.y+z*u.z;}
 V cross(V u)const{return{y*u.z-z*u.y,z*u.x-x*u.z,x*u.y-y*u.x};}
 V norm()const{return *this*(1.f/sqrtf(max(1e-20f,dot(*this))));}
};
struct Details{float u,v,e,t;};
struct Tri{unsigned a,b,c;};
struct Mesh{
 vector<V> pos,norm;
 vector<Details> details;
 vector<Tri> faces;
 Mesh(istream& f){
  unsigned n,m;
  f.read((char*)&n,4);f.read((char*)&m,4);
  pos.resize(n);norm.resize(n);
  details.resize(n);faces.resize(m);
  f.read((char*)pos.data(),n*sizeof(V));f.read((char*)details.data(),n*sizeof(Details));f.read((char*)faces.data(),m*sizeof(Tri));
  for(auto [a,b,c]:faces){
   auto N=(pos[b]-pos[a]).cross(pos[c]-pos[a]).norm();
   for(unsigned j:{a,b,c})norm[j]=norm[j]+N;
  }
  for(auto &v:norm)v=v.norm();
 }
};
unsigned char tex[688][688];
static void leafOpacity(const RTCFilterFunctionNArguments* args){
 auto m=(Mesh*)args->geometryUserPtr;
 for(unsigned k=0;k<args->N;k++){
  if(!args->valid[k]) continue;
  auto [ia,ib,ic]=m->faces[RTCHitN_primID(args->hit,args->N,k)];
  auto a=m->details[ia],b=m->details[ib],c=m->details[ic];
  float u=RTCHitN_u(args->hit,args->N,k),v=RTCHitN_v(args->hit,args->N,k),w=1-u-v;
  float s=a.u*w+b.u*u+c.u*v,t=a.v*w+b.v*u+c.v*v;
  if(tex[687-min(687,int(t*688))][min(687,int(s*688))]<103)args->valid[k]=0;
 }
}
struct Canopy{
 RTCScene scene;
 void add(RTCDevice dev,Mesh& m,bool leaves){
  RTCGeometry g=rtcNewGeometry(dev,RTC_GEOMETRY_TYPE_TRIANGLE);
  rtcSetSharedGeometryBuffer(g,RTC_BUFFER_TYPE_VERTEX,0,RTC_FORMAT_FLOAT3,m.pos.data(),0,12,m.pos.size());
  rtcSetSharedGeometryBuffer(g,RTC_BUFFER_TYPE_INDEX,0,RTC_FORMAT_UINT3,m.faces.data(),0,12,m.faces.size());
  if(leaves){rtcSetGeometryUserData(g,&m);rtcSetGeometryIntersectFilterFunction(g,leafOpacity);}
  rtcCommitGeometry(g);
  rtcAttachGeometry(scene,g);rtcReleaseGeometry(g);
 }
 Canopy(RTCDevice dev,Mesh& wood,Mesh& leaves){
  scene=rtcNewScene(dev);add(dev,wood,false);add(dev,leaves,true);
  rtcCommitScene(scene);
 }
 ~Canopy(){rtcReleaseScene(scene);}
 float trace(V o,V d,float distance,bool direct)const{
  RTCRayHit hit;
  hit.ray={o.x,o.y,o.z,.009f,d.x,d.y,d.z,0,distance,0xffffffffu,0,0};
  hit.hit.geomID=RTC_INVALID_GEOMETRY_ID;
  RTCIntersectContext ctx;rtcInitIntersectContext(&ctx);
  rtcIntersect1(scene,&ctx,&hit);
  if(hit.hit.geomID==RTC_INVALID_GEOMETRY_ID)return 1;
  if(direct)return hit.hit.geomID==1?.033f:0.f;
  float t=hit.ray.tfar;
  float air=t/(t+2.45f);
  return hit.hit.geomID==1?.104f+.79f*air:.84f*air;
 }
};
unsigned hash32(unsigned x){
 x=(x^0x3d20adea)*0xd168aaad;
 x=(x^x>>15)*0xaf723597;return x^x>>16;
}
void light(Mesh& m,const Canopy& scene,vector<uint8_t>& out,float extent,int count,bool leaves){
 int start=out.size(),size=m.pos.size();out.resize(start+size);
 V sun=V{.42,.804,.42}.norm(),up={0,1,0};
 #pragma omp parallel for schedule(dynamic,256)
 for(int i=0;i<size;i++){
  V n=m.norm[i],p=m.pos[i],o=leaves?p:p+n*.008f;
  float phase=(hash32(i*3)>>8)*3.74507e-7f;
  float ambient=0,total=0,direct=0;
  int N=count;
  for(int j=0;j<N;j++){
   float y=2.f*(j+.5f)/N-1,phi=2.399963f*j+phase,r=sqrtf(max(0.f,1-y*y));
   auto d=V{r*cosf(phi),y,r*sinf(phi)};
   float mu=n.dot(d);
   if(!leaves&&mu<=0)continue;
   float weight=leaves?.578f+.422f*abs(mu):mu;
   float sky=y>=0?.66f+.34f*y:.352f+.156f*y;
   if(o.y<.45f&&y<0)sky*=max(.05f,o.y/.45f);
   ambient+=weight*sky*scene.trace(o,d,extent,false);
   total+=weight;
  }
  int M=max(8,N/5);
  if(leaves||n.dot(sun)>0){
   for(int j=0;j<M;j++){
    float phi=j*2.399963f+phase,r=sqrtf((j+.5f)/M)*(leaves?.078f:.091f);
    V d=(sun+V{r*cosf(phi),0,r*sinf(phi)}).norm();
    direct+=scene.trace(o,d,extent*2,true);
   }
  }
  ambient/=max(.0001f,total);direct/=M;
  float factor;
  if(leaves)factor=.368f+.925f*ambient+1.267f*direct;
  else{
   float lambert=max(0.f,n.dot(sun));
   float floor=.052f+.042f*min(1.f,max(0.f,p.y*1.705f));
   factor=floor+1.125f*ambient+.842f*direct*lambert;
  }
  float q=sqrtf(max(0.f,min(1.f,factor*.42735f)));
  out[start+i]=roundf(255*q);
 }
}
int solve(const char*input,const char*output){
 const int samples=80;
 auto dev=rtcNewDevice(("threads="+to_string(omp_get_max_threads())).c_str());
 if(!dev)return 2;
 ifstream alpha("alpha.raw",ios::binary);alpha.read((char*)tex,sizeof(tex));if(!alpha.good())return 4;
 ifstream f(input,ios::binary);
 if(!f.good())return 5;
 vector<uint8_t> result;
 double t=omp_get_wtime();
 for(int k=0;k<11;k++){
  Mesh wood(f),leaves(f);
  if(!f.good())return 6;
  Canopy canopy(dev,wood,leaves);
  int count=k==0?samples:48;
  light(wood,canopy,result,17,count,false);
  light(leaves,canopy,result,17,count,true);
  if(k==0)cout<<"hero "<<result.size()<<" "<<omp_get_wtime()-t<<"s"<<endl;
 }
 ofstream out(output,ios::binary);out.write((char*)result.data(),result.size());out.close();
 rtcReleaseDevice(dev);
 cout<<"total "<<result.size()<<" "<<omp_get_wtime()-t<<"s"<<endl;
 return 0;
}
void contact(){
 const int side=336, rays=80;
 auto dev=rtcNewDevice("threads=4");
 ifstream f("mesh1.raw",ios::binary);
 Mesh bark(f),leaves(f);
 vector<unsigned char> shade(side*side);
 {
  Canopy canopy(dev,bark,leaves);
  #pragma omp parallel for schedule(dynamic,128)
  for(int i=0;i<side*side;i++){
   float x=((i%side)+.5f)/24.f-7,z=((i/side)+.5f)/24.f-7;
   float phase=(hash32((unsigned)i)>>8)*3.74507e-7f;
   float d=sqrt(x*x+z*z);
   if(d>6.98f)continue;
   float contact=0;
   for(int j=0;j<rays;j++){
    float t=(j+.5f)/rays,phi=2.3999632f*j+phase;
    float r=sqrtf(t),h=sqrtf(1-t);
    auto l=V{r*cosf(phi),h,r*sinf(phi)};
    RTCRayHit hit;
    hit.ray={x,.032f,z,.004f,l.x,l.y,l.z,0,.97f,0xffffffffu,0,0};
    hit.hit.geomID=RTC_INVALID_GEOMETRY_ID;
    RTCIntersectContext ctx;rtcInitIntersectContext(&ctx);
    rtcIntersect1(canopy.scene,&ctx,&hit);
    if(hit.hit.geomID==0){
      float q=1-hit.ray.tfar/.97f;
      contact+=q*(.52f+.48f*q);
    }
   }
   float q=contact/rays*1.97f+.193f*expf(-.103f*d*d);
   shade[i]=roundf(255.f*min(1.f,max(0.f,q)));
  }
 }
 ofstream o("contact.raw",ios::binary);o.write((char*)shade.data(),shade.size());o.close();rtcReleaseDevice(dev);
}
int transmission(){
 // Integrate the transmittance of larger coalesced leaf clusters on a
 // sunlight-aligned grid over the trunk. A visible leaf represents a
 // blade, with small gaps and transmitted light at subpixel scale.
 const int side=576;
 auto dev=rtcNewDevice("threads=5");
 ifstream f("mesh1.raw",ios::binary);
 Mesh bark(f),leaves(f);
 vector<unsigned char> sun(side*side);
 ifstream alpha("alpha.raw",ios::binary);alpha.read((char*)tex,sizeof(tex));
 const auto d=V{.42,.804,.42}.norm();
 {
  Canopy canopy(dev,bark,leaves);
  #pragma omp parallel for schedule(dynamic,64)
  for(int i=0;i<side*side;i++){
   float x=((i%side)+.5f)/24.f-12,z=((i/side)+.5f)/24.f-12;
   float trans=0;
   for(int j=0;j<4;j++){
    float u=x+((j&1)-.5f)/48.f,v=z+((j>>1)-.5f)/48.f;
    RTCRayHit hit;
    hit.ray={u,0,v,3.1f,d.x,d.y,d.z,0,27.f,0xffffffffu,0,0};
    RTCIntersectContext ctx;rtcInitIntersectContext(&ctx);
    float flux=1.f;
    for(int h=0;h<48&&flux>.012;h++){
     hit.hit.geomID=RTC_INVALID_GEOMETRY_ID;
     rtcIntersect1(canopy.scene,&ctx,&hit);
     if(hit.hit.geomID==RTC_INVALID_GEOMETRY_ID)break;
     if(hit.hit.geomID==1)flux*=.523f;
     hit.ray.tnear=hit.ray.tfar+.002f;
     hit.ray.tfar=27.f;
    }
    trans+=flux;
   }
   sun[i]=roundf(255.f*sqrtf(trans*.25f));
  }
 }
 ofstream o("flux.raw",ios::binary);o.write((char*)sun.data(),sun.size());o.close();
 rtcReleaseDevice(dev);
 return 0;
}


int main(){
 if(solve("mesh0.raw","exposure0.raw")||solve("mesh1.raw","exposure1.raw"))return 1;
 contact();
 return transmission();
}
