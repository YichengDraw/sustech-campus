// From eye level, trace sightlines to the true water triangles. The resulting
// 16-direction mask avoids a mirror pass behind railings, embankments and rooms.
#include "trace.h"
#include <zlib.h>
constexpr int nx=608,nz=800;
constexpr float x0=-600,z0=-1416,dx=3.2f;
constexpr int reach=20;
constexpr int bins=16;
struct SurfacePoint{float x,y,z;};
static int cell(int x,int z){return x+z*nx;}
static int tile(float x,float z){return cell(int(floor((x-x0)/dx)),int(floor((z-z0)/dx)));}
int main(){
 Data world; Trace tracer(world);Footpaths floor;
 vector<V> bath(nx*nz);
 int samples=0;
 float eyeHeight=1.74;
 for(size_t i=0;i<world.n;i++){
  auto &t=world.f[i];
  if(world.m[t.material].kind!=WATER)continue;
  auto a=t.a.pos, b=t.b.pos,c=t.c.pos;
  int n=clamp(int(ceilf(sqrtf(t.span2())/1.68f)),1,195);
  for(int j=0;j<n;j++)for(int k=0;k+j<n;k++){
    auto p=a+(b-a)*((j+.33f)/n)+(c-a)*((k+.33f)/n);
    auto code=tile(p.x,p.z);
    if(code<0||code>=nx*nz)continue;
    if(!bath[code].y)samples++;
    bath[code]=p;
  }
 }
 step("water samples "+to_string(samples));
 vector<H> dirs(nx*nz);
 #pragma omp parallel for schedule(dynamic,3)
 for(int z=0;z<nz;z++)for(int x=0;x<nx;x++){
  const auto i=cell(x,z);
  V eye={x0+dx*(x+.5f),0,z0+dx*(z+.5f)};
  float y=floor.at(eye.x,eye.z);
  if(y<0){
    for(int u=-1;u<=1;u++)for(int v=-1;v<=1;v++)
      y=max(y,floor.at(eye.x+u*1.18f,eye.z+v*1.18f));
    if(y<0)continue;
  }
  eye.y=y+eyeHeight;
  H mask=0;
  for(int k=max(0,z-reach);k<=min(z+reach,nz-1);k++){
   for(int j=max(0,x-reach);j<=min(x+reach,nx-1);j++){
    if((z-k)*(z-k)+(x-j)*(x-j)>reach*reach)continue;
    auto p=bath[cell(j,k)];
    if(p.y==0||p.y>=eye.y-.2f||p.y<eye.y-17.f)continue;
    p.y+=.016f;
    auto d=p-eye;float r=d.len();
    auto bit=1u<<(int(32.5f+atan2f(-d.x,-d.z)*(bins/6.2831853f))&15);
    if(mask&bit)continue;
    if(r<7.4f||!tracer.blocked(eye,d*(1.f/r),r-.084f))mask|=bit;
   }
  }
  dirs[i]=mask;
 }
 // Dilate by one grid cell for third-person shoulder views.
 vector<H> visible(nx*nz);
 int n=0;
 for(int z=1;z<nz-1;z++)for(int x=1;x<nx-1;x++){
  auto i=cell(x,z);
  for(int u=-1;u<=1;u++)for(int v=-1;v<=1;v++)visible[i]|=dirs[cell(x+u,z+v)];
  n+=(visible[i]!=0);
 }
 gzFile stream=gzopen("docs/walk/world/waters.bin","wb9");
 if(!stream||gzwrite(stream,visible.data(),visible.size()*2)!=int(visible.size()*2))return 1;
 gzclose(stream);
 step("near water "+to_string(n)+" / "+to_string(nx*nz)+" home "+to_string(visible[tile(spawn.x,spawn.z)]));
}
