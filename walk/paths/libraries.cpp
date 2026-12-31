#include "../cook/selection.h"

constexpr int W = 416, Ht = 1796;
constexpr float S = .16f, X = -218.76f, Z = -39.96f;

static float gap(V a, V b) {
  float dx = b.x-a.x, dz = b.z-a.z;
  float d = dx*dx + dz*dz;
  float t = d < 1e-8f ? 0 : cap(-(a.x*dx+a.z*dz)/d);
  float x = a.x+t*dx, z = a.z+t*dz;
  return x*x + z*z;
}

// Clip a standing person's height against the triangle before projecting.
static int clip(const V* ring, int n, V* out, float y, float sign) {
  int count = 0;
  if (!n) return 0;
  V a = ring[n-1];
  for (int i=0; i<n; i++) {
    V b = ring[i];
    if ((a.y < y) != (b.y < y)) out[count++] = a + (b-a)*((y-a.y)/(b.y-a.y));
    if ((b.y-y)*sign >= 0) out[count++] = b;
    a = b;
  }
  return count;
}

// The entrances are animated separately. For each lobby examine the full
// first-storey scene, including faces not visible from the exterior streets.
struct Library {
  float x1,z1,x2,z2,y;
  struct Cell {float surface = 0, gap = 2; int near = -1, floor = -1;};
  map<int,Cell> cells;
};
static bool containsOrigin(V a, V b, V c) {
  const auto cross = [](V p,V q){return p.x*q.z-p.z*q.x;};
  float l=cross(a,b),m=cross(b,c),n=cross(c,a);
  return (l>=0&&m>=0&&n>=0)||(l<=0&&m<=0&&n<=0);
}

int main(int argc, char** argv) {
  if (argc<3) return 1;
  Data scene;
  set<int> doors;
  for(int i=2;i<argc;i++) doors.insert(stoi(argv[i]));
  Library lib[] = {{-218.5f,-39.45f,-170.85f,-9.36f,23.46f},{-179.3f,209.35f,-153.35f,241.65f,22.65f}};
  constexpr float pad = .90f;
  for(size_t k=0;k<scene.n;k++) {
    Tri& t=scene.f[k];
    V a=t.a.pos,b=t.b.pos,c=t.c.pos;
    float l=min({a.x,b.x,c.x}),r=max({a.x,b.x,c.x});
    if(l>-151||r< -220)continue;
    float f=min({a.z,b.z,c.z}),u=max({a.z,b.z,c.z});
    if(f>243||u< -41||(f> -8&&u<208))continue;
    const auto& s=scene.m[t.material];
    if(scene.skip.data[t.object]||s.ground()||s.kind==WATER||s.kind==SIGN||s.kind==EMISSIVE||doors.count(t.object))continue;
    float low=min({a.y,b.y,c.y}),high=max({a.y,b.y,c.y});
    V n=(b-a).cross(c-a);
    if(n.len2()<1e-10f)continue;
    for(auto& g:lib){
      if(l>g.x2+pad||r<g.x1-pad||f>g.z2+pad||u<g.z1-pad||low>g.y+1.77f||high<g.y-.06f)continue;
      bool flat=n.y*n.y>n.len2()*.98f, floor=flat&&low<g.y+.16f&&n.y>0;
      bool hit=high>=g.y+.22f&&low<=g.y+1.77f;
      if(!floor&&!hit)continue;
      int j0=int(ceilf((max(f-pad,g.z1)-Z)/S)),j1=int(floorf((min(u+pad,g.z2)-Z)/S));
      int i0=int(ceilf((max(l-pad,g.x1)-X)/S)),i1=int(floorf((min(r+pad,g.x2)-X)/S));
      for(int j=j0;j<=j1;j++)for(int i=i0;i<=i1;i++){
        V o{X+i*S,g.y,Z+j*S};
        auto& datum=g.cells[j*W+i];
        if(floor&&containsOrigin(a-o,b-o,c-o)){
          float h=n.dot(a-o)/n.y;
          if(h>-.06f&&h<.16f&&g.y+h>datum.surface){datum.surface=g.y+h;datum.floor=t.object;}
        }
        if(hit){
          V ring[10]={a-o,b-o,c-o},clipped[10];
          int count=clip(ring,3,clipped,.22f,1);
          count=clip(clipped,count,ring,1.77f,-1);
          float d=2;
          if(flat&&count==3&&containsOrigin(ring[0],ring[1],ring[2]))d=0;
          for(int e=0;e<count;e++)d=min(d,gap(ring[e],ring[(e+1)%count]));
          if(d<datum.gap){datum.gap=d;datum.near=t.object;}
        }
      }
    }
  }
  ofstream out(argv[1]);
  for(auto& g:lib)for(const auto& [id,c]:g.cells)
    out<<id<<" "<<int(round(100*c.surface))<<" "<<int(round(1000*sqrt(c.gap)))<<" "<<c.near<<" "<<c.floor<<"\n";
}
