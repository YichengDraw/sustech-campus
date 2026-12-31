#include "selection.h"
struct Label{float area=0,diameter=0,near=1000; U count=0;};
int main(){
 Data d;Mapped input("bake/sight.raw");auto *s=(Sighting*)input.data;
 map<tuple<int,int,int>,Label> labels;
 for(U i=0;i<d.n;i++){
   Tri &t=d.f[i];auto &m=d.m[t.material];
   if(!s[i].d||m.tex<0||m.repeat||selectTier(t,m,s[i])<0)continue;
   auto p=t.p();auto &a=labels[{floor(p.x/128),floor(p.z/128),m.tex}];
   a.area+=.5f*t.N().len();a.diameter=max(a.diameter,sqrtf(t.span2()));
   a.near=min(a.near,float(abs(s[i].d)*.01f));a.count++;
 }
 ofstream o("bake/labels.txt");
 for(auto &[k,a]:labels){
  auto [x,z,t]=k;
  o<<x<<' '<<z<<' '<<t<<' '<<a.area<<' '<<a.diameter<<' '<<a.near<<' '<<a.count<<"\n";
 }
}
