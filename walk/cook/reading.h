#pragma once
#include "campus.h"
inline int textile(const Tri& t,const Surface& m){
 auto p=t.p();
 if(abs(t.N().unit().y)<.97f)return -1;
 if(p.x>=-221.f&&p.x<=-158.f&&p.z>=-55.f&&p.z<=-10.f&&abs(p.y-23.469f)<.074f){
   if(m.tex==138)return 0;
   if(m.tex==111)return 2;
   if(t.material==454)return 3;
 }
 if(p.x>=-177.f&&p.x<=-140.f&&p.z>=190.f&&p.z<=256.f&&abs(p.y-22.655f)<.074f){
   if(m.tex==24)return 1;
   if(m.tex==33)return 3;
 }
 return -1;
}
inline unsigned wing(const V& p,U object,const B* which){
 if(which[object]==1&&p.x>=-218.f&&p.x<-167.5f&&p.z>=-38.95f&&p.z<=-11.896f&&p.y>=22.98f&&p.y<=37.2f)return 1;
 if(which[object]==2&&p.x>=-175.73f&&p.x<=-149.2f&&p.z>=204.f&&p.z<=246.2f&&p.y>=22.42f&&p.y<=27.27f)return 2;
 return 0;
}
inline bool libraryGlass(V p){
 return (p.x>=-218.f&&p.x<-167.5f&&p.z>=-40.f&&p.z<=-11.86f&&p.y>=22.98f&&p.y<=28.38f)
     || (p.x>=-175.81f&&p.x<=-149.f&&p.z>=204&&p.z<=246.8f&&p.y>22.42&&p.y<26.95);
}
