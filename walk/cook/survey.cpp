#include "selection.h"
#include "reading.h"
int main(){
 Data d;Mapped which("bake/wings.raw"),input("bake/sight.raw"),filter("bake/focus.flag");
 Sighting *s=(Sighting*)input.data;
 ofstream file("bake/interior.tsv");
 map<tuple<U,U,U>,array<int,4>> stat;
 U active[3]={},transition[3]={};
 for(U i=0;i<d.n;i++){
  Tri &a=d.f[i];U o=a.object;if(!which.data[o]||filter.data[o])continue;
  auto &mat=d.m[a.material];V p=a.p();U w=wing(p,o,which.data);if(!w)continue;
  bool loaded=selectTier(a,mat,s[i])>=0;
  auto &rec=stat[{w,o,a.material}];rec[0]++;rec[1]+=loaded;
  rec[2]+=a.N().len2()>.0001;rec[3]+=a.span2()>.25;
  active[w]++;transition[w]+=loaded;
 }
 for(auto& [k,v]:stat){auto [w,o,m]=k;file<<w<<'\t'<<o<<'\t'<<m; for(auto n:v)file<<'\t'<<n;file<<'\n';}
 for(U j:{1,2})cerr<<j<<" inside "<<active[j]<<" already in exterior "<<transition[j]<<endl;
}
