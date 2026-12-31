#include "selection.h"
struct Label{float area=0,diameter=0,near=1000; U count=0;};
int main(){
 Data d;Mapped input("bake/sight.raw");auto *s=(Sighting*)input.data;
 map<tuple<int,int,int>,Label> labels;
 struct Patch{int x,z,id;float left,top,right,bottom;};
 vector<Patch> cuts;
 for(U i=0;i<d.n;i++){
   Tri &t=d.f[i];auto &m=d.m[t.material];
   if(!s[i].d||m.tex<0||m.repeat||selectTier(t,m,s[i])<0)continue;
   auto p=t.p();int x=floor(p.x/128),z=floor(p.z/128);
  auto &a=labels[{x,z,m.tex}];
  auto u=graphic(t.a.uv,m),v=graphic(t.b.uv,m),w=graphic(t.c.uv,m);
  cuts.push_back({x,z,m.tex,min({u.x,v.x,w.x}),min({u.y,v.y,w.y}),max({u.x,v.x,w.x}),max({u.y,v.y,w.y})});
   a.area+=.5f*t.N().len();a.diameter=max(a.diameter,sqrtf(t.span2()));
   a.near=min(a.near,float(abs(s[i].d)*.01f));a.count++;
 }
 save("bake/cuts.raw",cuts);
 ofstream o("bake/labels.txt");
 for(auto &[k,a]:labels){
  auto [x,z,t]=k;
  o<<x<<' '<<z<<' '<<t<<' '<<a.area<<' '<<a.diameter<<' '<<a.near<<' '<<a.count<<"\n";
 }
}
