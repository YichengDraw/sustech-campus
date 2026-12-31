#pragma once
#include <algorithm>
#include <array>
#include <cassert>
#include <chrono>
#include <cmath>
#include <cstdint>
#include <cstring>
#include <map>
#include <set>
#include <fstream>
#include <iostream>
#include <vector>
#include <unordered_map>
#include <sys/mman.h>
#include <sys/stat.h>
#include <fcntl.h>
#include <unistd.h>
#include <omp.h>

using namespace std;
using U=uint32_t;
using H=uint16_t;
using B=uint8_t;
static auto startTime=chrono::steady_clock::now();
static void step(string s){
 cerr<<"["<<chrono::duration_cast<chrono::seconds>(chrono::steady_clock::now()-startTime).count()<<"s] "<<s<<endl;
}
struct V{
 float x,y,z;
 V operator+(V a)const{return {x+a.x,y+a.y,z+a.z};}
 V operator-(V a)const{return {x-a.x,y-a.y,z-a.z};}
 V operator-()const{return {-x,-y,-z};}
 V operator*(float a)const{return {x*a,y*a,z*a};}
 V operator*(V a)const{return {x*a.x,y*a.y,z*a.z};}
 float dot(V a)const{return x*a.x+y*a.y+z*a.z;}
 V cross(V a)const{return {y*a.z-z*a.y,z*a.x-x*a.z,x*a.y-y*a.x};}
 float len2()const{return dot(*this);}
 float len()const{return sqrt(len2());}
 V unit()const{return *this*(1.f/max(1e-12f,len()));}
};
struct UV{
 float x,y;
 UV operator+(UV a)const{return {x+a.x,y+a.y};}
 UV operator*(float b)const{return {x*b,y*b};}
};
static const V sun=V{.42f,.804f,.42f}.unit();
static const V up={0,1,0};
struct Mapped{
 int fd;
 B *data;
 size_t size;
 Mapped(string file) {
  fd=open(file.c_str(),O_RDONLY);
  if(fd<0)throw runtime_error("Missing "+file);
  struct stat st; fstat(fd,&st);size=st.st_size;
  data=(B*)mmap(nullptr,size,PROT_READ,MAP_SHARED,fd,0);
  if(data==MAP_FAILED)throw runtime_error("Cannot map "+file);
 }
 ~Mapped(){munmap(data,size);close(fd);}
};
struct Pt{ V pos,color;UV uv; };
struct Tri{
 Pt a,b,c;
 U material;
 U object;
 V N()const{return (b.pos-a.pos).cross(c.pos-a.pos);}
 float span2()const{return max({(b.pos-a.pos).len2(),(c.pos-b.pos).len2(),(a.pos-c.pos).len2()});}
 V p()const{return (a.pos+b.pos+c.pos)*(1.f/3);}
};
enum Kind{DIFFUSE=0,METAL=1,GLASS=2,WOOD=3,WATER=4,PLANT=5,SIGN=6,EMISSIVE=7,
   GRASS=8,FOREST=9,LAWN=10,PAVE=11,ASPHALT=12,CYCLE=13,TERRACE=14,PATH=15,PARKING=16,
   COURT=17,TENNIS=18,BASECOURT=19,TURF=20,TRACK=21,BANK=22,BRICKS=23,WINDOWS=24};
struct Surface{
 U kind;
 int tex;
 U repeat,alpha;
 V color;
 float mat[9];
 U flip;
 bool ground()const{return kind>=GRASS&&kind<=BRICKS;}
 bool cut()const{return kind==SIGN||kind==PLANT||alpha;}
};
struct Data{
 Mapped skip{"bake/proxies.raw"};
 Mapped faces{"bake/world.raw"};
 Mapped surfaces{"bake/surfaces.raw"};
 Tri *f=(Tri*)faces.data;
 Surface *m=(Surface*)surfaces.data;
 size_t n=faces.size/sizeof(Tri);
};
template<typename T> static void save(string name, const vector<T> &v){
 ofstream o(name,ios::binary); o.write((const char*)v.data(),v.size()*sizeof(T));
 if(!o)throw runtime_error("Save "+name);
}
static int code(float x,float z){return int(floor(x/64)+64)*128+int(floor(z/64)+64);}
static int code(V p){return code(p.x,p.z);}
static const V spawn={-187.14f,23.4f,83.52f};
static bool contains(const string& s,const string& needle){return s.find(needle)!=string::npos;}
static bool anyOf(const string& s,initializer_list<const char*> words){for(auto w:words)if(contains(s,w))return true;return false;}
static float cap(float x){return clamp(x,0.f,1.f);}
static UV graphic(UV q,const Surface& m){
 float u=cap(q.x*m.mat[0]+q.y*m.mat[3]+m.mat[6]);
 float v=cap(q.x*m.mat[1]+q.y*m.mat[4]+m.mat[7]);
 return {u,m.flip?1-v:v};
}
static int levelOf(float area){return area<.0002f?0:area<.001f?1:area<.005f?2:area<.02f?3:area<.10f?4:area<.5f?5:area<2?6:7;}
