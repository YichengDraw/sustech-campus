#include "selection.h"
int main(){
 Data d;Mapped input("bake/sight.raw");auto *s=(Sighting*)input.data;
 vector<U> seen(d.surfaces.size/sizeof(Surface)),number(3);
 map<string,int> count;U occluded=0;
 for(U i=0;i<d.n;i++){
  auto &t=d.f[i]; auto &m=d.m[t.material];
  occluded+=s[i].d==0;
  int j=selectTier(t,m,s[i]);
  if(j<0)continue;
  number[j]++;seen[t.material]++;count[tileName(j,t.p())]++;
 }
 cout<<"occluded "<<occluded<<endl;
 for(int j=0;j<3;j++){
   U sum=0,worst=0;string name;
   for(auto& [id,n]:count)if(id[0]=='0'+j&&n>(int)worst){worst=n;name=id;}
   cout<<j<<" total "<<number[j]<<" peak "<<worst<<" "<<name<<" spawn "<<count[tileName(j,spawn)]<<endl;
 }
 ofstream log("bake/kept.txt");for(auto n:seen)log<<n<<endl;
}
