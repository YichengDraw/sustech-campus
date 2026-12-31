// Find real pedestrian viewpoints from which each surface is visible.
// Record the closest distance and front-facing direction, independent of the streaming layout.
#include "trace.h"
const float radii[]={0,1.25f,2.75f,5.75f,11,21,44,86};
static V dirs[8][12];
struct Sighting{int16_t d; B sky,light;};
static Sighting check(Tri &t, Surface &mat,Trace& scene,Footpaths& nav){
 V p=t.p();
 if(mat.ground()||mat.kind==WATER)return {1,1,1};
 V n=t.N().unit();
 float area=.5f*t.N().len(),span=t.span2();
 bool strip=span>2.25f,large=area>.10f||span>5;
 int rings=large?8:strip||area>.028f?6:area>.002f||span>.13f?5:4;
 float closest=1e6;
 for(int ring=0;ring<rings;ring++){
  if(radii[ring]>=fabs(closest))break;
  for(int j=0;j<(ring==0?1:ring==1?6:10);j++){
   V target=p+dirs[ring][j];
   auto y=nav.at(target.x,target.z);
   if(y<0)continue;
   target.y=y+1.68f;
   V d=target-p;
   float d2=d.len2();
   if(d2>=closest*closest||d2<.001f)continue;
   float dist=sqrtf(d2);
   V dir=d*(1/dist);
   float angle=dir.dot(n);
   if(fabsf(angle)<.013f)continue;
   if(!scene.blocked(p+n*(angle>0?.003f:-.003f),dir,dist-.045f,.002f))closest=angle<0?-dist:dist;
  }
 }
 int16_t dist=closest==1e6?0:clamp(int(round(closest*100)),-32500,32500);
 if(!dist&&!large&&mat.kind!=SIGN)return {};
 if(!dist){
   // A parapet, tall tower, or a narrow side of a beam can be visible from a viewpoint
   // outside the sampling rings. Keep surfaces with a clear path to the upper hemisphere.
   bool found=false;
   for(int i=0;i<9&&!found;i++){
    V dir=i<8?(dirs[1][i]+up*(i%2?.68f:.17f)).unit():up;
    auto side=dir.dot(n);
    if(fabsf(side)<.01f)continue;
    if(!scene.blocked(p+n*(side>0?.006f:-.006f),dir,56.f)){
      dist=side>0?32760:-32760;found=true;
    }
   }
   if(!found)return {};
 }
 return {dist,B(128),B(128)};
}
int main(){
 for(int i=0;i<8;i++)for(int j=0;j<12;j++){
    double a=j*6.28318530718/(i==1?6:10)+i*.53746;
    dirs[i][j]={(float)cos(a)*radii[i],0,(float)sin(a)*radii[i]};
 }
 Mapped carved("bake/carved.raw");
 Data all;Trace scene(all);Footpaths nav;
 vector<Sighting> result(all.n);
 #pragma omp parallel for schedule(dynamic,2048)
 for(size_t i=0;i<all.n;i++){
   Tri& t=all.f[i];
   if(!all.skip.data[t.object]){
     result[i]=check(t,all.m[t.material],scene,nav);
     if(carved.data[t.object])result[i]={int16_t(result[i].d<0?-100:100),254,128};
   }
 }
 save("bake/sight.raw",result);step("saved");
 U cells[8][8]={},sums[8]={};
 for(size_t i=0;i<all.n;i++){
  auto &t=all.f[i];
  auto d=abs(result[i].d);
  U bin=d==0?0:d<400?1:d<900?2:d<1800?3:d<3500?4:d<7000?5:d<32760?6:7;
  cells[levelOf(t.N().len()*.5f)][bin]++;sums[bin]++;
 }
 for(auto& r:cells){for(auto n:r)cerr<<n<<" ";cerr<<endl;}for(auto n:sums)cerr<<n<<" ";cerr<<endl;
}
