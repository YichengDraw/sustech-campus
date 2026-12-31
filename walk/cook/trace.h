#pragma once
#include <embree3/rtcore.h>
#include "campus.h"
struct Trace{
 RTCDevice dev; RTCScene scene;
 struct FaceIndex{U a,b,c;};
 Trace(Data& source){
  dev=rtcNewDevice(("threads="+to_string(omp_get_max_threads())).c_str());
  if(!dev)throw runtime_error("Embree not available");
  scene=rtcNewScene(dev);
  rtcSetSceneBuildQuality(scene,RTC_BUILD_QUALITY_MEDIUM);
  vector<FaceIndex> index;
  for(U i=0;i<source.n;i++){
   auto &t=source.f[i];auto &s=source.m[t.material];
   if(source.skip.data[t.object]||s.kind==PLANT||s.kind==SIGN||s.kind==WATER||s.alpha)continue;
   if(t.N().len2()>.017f*.017f*4||s.ground()||t.span2()>.45f*.45f)
    index.push_back({i*3,i*3+1,i*3+2});
  }
  step("casters "+to_string(index.size()));
  RTCGeometry mesh=rtcNewGeometry(dev,RTC_GEOMETRY_TYPE_TRIANGLE);
  V *v=(V*)rtcSetNewGeometryBuffer(mesh,RTC_BUFFER_TYPE_VERTEX,0,RTC_FORMAT_FLOAT3,sizeof(V),source.n*3);
  for(U i=0;i<source.n;i++){
   auto &t=source.f[i];v[3*i]=t.a.pos;v[3*i+1]=t.b.pos;v[3*i+2]=t.c.pos;
  }
  auto f=rtcSetNewGeometryBuffer(mesh,RTC_BUFFER_TYPE_INDEX,0,RTC_FORMAT_UINT3,sizeof(FaceIndex),index.size());
  memcpy(f,index.data(),index.size()*sizeof(FaceIndex));index.clear();index.shrink_to_fit();
  rtcCommitGeometry(mesh);rtcAttachGeometry(scene,mesh); rtcReleaseGeometry(mesh);
  rtcCommitScene(scene); step("visibility structure ready");
 }
 inline bool blocked(V p,V dir,float dist,float near=.005f)const{
  RTCRay ray{p.x,p.y,p.z,near,dir.x,dir.y,dir.z,0,dist,0xffffffffu,0,0};
  RTCIntersectContext ctx; rtcInitIntersectContext(&ctx);rtcOccluded1(scene,&ctx,&ray);return ray.tfar<0;
 }
 ~Trace(){rtcReleaseScene(scene); rtcReleaseDevice(dev);}
};
// This grid uses the same connected pedestrian surface and ground levels as the player.
struct Footpaths{
 Mapped cost{"bake/cost.raw"},cm{"bake/cm.raw"};
 int nx=2912,nz=3952;
 float at(float x,float z)const{
  int i=int(round((x+585)/.64)),j=int(round((z+1400.6)/.64));
  if(i<0||j<0||i>=nx||j>=nz||!cost.data[j*nx+i])return -1;
  return ((int16_t*)cm.data)[j*nx+i]*.01f;
 }
};
