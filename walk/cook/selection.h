#pragma once
#include "campus.h"
struct Sighting{int16_t d; B sky,light;};
struct Lighting{B dir,ao;};
struct Shading{Lighting v[3];};
struct Swatch{V c;float amount;};
// 128 m patches keep a continuous street surface at distance.
// 64 m patches add separate architectural detail and street furniture.
static int selectTier(Tri& t,const Surface&s,Sighting vis){
 if(!vis.d||s.tex==211||s.tex==122||s.tex==214)return -1; // Instanced separately by the foliage renderer
 if(s.ground()||s.kind==WATER)return 0;
 const V p=t.p();
 float area=.5f*t.N().len(), span=sqrtf(t.span2());
 float distance=abs(vis.d)*.01f;
 if(vis.sky==254)return 1; // carved stone and the tunnel below the roadway
 if(vis.sky==255)return area>.25f||span>3?0:1;
 bool secondary=distance>327.5f;
 float importance=1;
 // Keep the city lettering, raised handrails, and small passable features.
 bool sign=s.kind==SIGN, arch=(s.kind==METAL||s.kind==GLASS);
 if(s.kind==PLANT)importance=.46f;
 if(sign)importance=2.5f;
 if(secondary){
  if(area<.08f&&span<5&&!sign)return -1;
  distance=21.f;
 }
 float scale=min(9.f,1.f+distance*.22f);
 // Limit fine details relative to angular size, while retaining long thin structural strips.
 if(area*importance<.0028f*scale*sqrtf(scale) && span*importance<.48f*scale)return -1;
 if(s.kind==PLANT&&area<.019f)return -1;
 if(sign||s.kind==PLANT)return span>2.f||area>.30f?1:2;
 if(area>1.3f||span>10.f||s.kind==GLASS&&area>.7f)return 0;
 if(area>.092f||span>2.25f||(arch&&span>1.7f))return 1;
 return 2;
}
static int side(int tier){return tier?64:128;}
static string tileName(int tier,int x,int z){return to_string(tier)+"_"+to_string(x)+"_"+to_string(z);}
static string tileName(int tier,V p){return tileName(tier,(int)floor(p.x/side(tier)),(int)floor(p.z/side(tier)));}
