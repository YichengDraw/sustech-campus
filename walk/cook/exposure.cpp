// Fixed soft daylight for occluded shafts and arcades. Keep shading and reflectance
// separate so the real-time renderer can still light glass, water and rough surfaces.
#include "trace.h"
#include "selection.h"
static const int nSamples=12;
static V directions[nSamples];
static Lighting irradiance(Trace& s,V p,V n,bool both,int minrays){
 V point=p+n*.009f;
 int light=0,blocked=0,total=0;
 if(n.dot(sun)>.01f||both){
  const float w=n.dot(sun)>0?1.f:-1.f;
  light=s.blocked(p+n*(.012f*w),sun,300.f,.005f)?0:255;
 }
 for(int k=0;k<nSamples;k++){
  V dir=directions[k];
  if(n.dot(dir)>.03f){
   blocked+=s.blocked(point,dir,4.8f,.009f);
   if(++total>=minrays)break;
  }
 }
 if(total==0){
  for(int k=0;k<4;k++){total++;blocked+=s.blocked(point,-directions[k],4.f);}
 }
 float exposure=1.f-blocked/float(total);
 return {B(light),B(32*roundf(7*exposure)+31)};
}
int main(){
 for(int k=0;k<nSamples;k++){
  float x=k*2.399963f;
  float y=.1f+.827f*(k+.5f)/nSamples;
  directions[k]={cosf(x)*sqrtf(1-y*y),y,sinf(x)*sqrtf(1-y*y)};
 }
 Data d;Mapped input("bake/sight.raw");auto *s=(Sighting*)input.data;
 Trace scene(d);
 vector<Shading> out(d.n);
 #pragma omp parallel for schedule(dynamic,512)
 for(U i=0;i<d.n;i++){
  auto &t=d.f[i]; auto &m=d.m[t.material];auto v=s[i];
  if(!v.d)continue;
  V n=t.N().unit()*(v.d<0?-1.f:1.f);
  if(m.ground()&&n.y<0)n=-n;
  if(m.kind==WATER)n=up;
  float extent=t.span2();
  auto &a=out[i];
  if(!m.ground()&&extent<.032f){
    if(extent<.011f){a.v[0]=a.v[1]=a.v[2]=Lighting{255,194};continue;}
    a.v[0]=a.v[1]=a.v[2]=irradiance(scene,t.p(),n,true,3);continue;
  }
  if(selectTier(t,m,v)<0)continue;
  if(extent<.95f){
    a.v[0]=a.v[1]=a.v[2]=irradiance(scene,t.p(),n,true,5); continue;
  }
  auto l=[&](V p){
    V offset=t.p()-p;
    float len=offset.len();
    return irradiance(scene,p+offset*min(.22f,.08f/(len+.0001f)),n,true,10);
  };
  a.v[0]=l(t.a.pos);a.v[1]=l(t.b.pos);a.v[2]=l(t.c.pos);
 }
 save("bake/light.raw",out);step("exposure saved");
}
