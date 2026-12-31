#include "selection.h"
#include "reading.h"
#include <meshoptimizer.h>
#include <zlib.h>
#include <filesystem>
#include <sstream>
using namespace std;
static const string folder="docs/walk/world/";
struct Rect{
 int x,z,id;
 float u,v,w,h,left,top,right,bottom;
 bool contains(UV p)const{
  return p.x>=left-1e-5f&&p.y>=top-1e-5f&&p.x<=right+1e-5f&&p.y<=bottom+1e-5f;
 }
};
struct Vertex{
 int16_t x,y,z;
 H style;
 B r,g,b,ao;
 int16_t u,v;
};
static_assert(sizeof(Vertex)==16);
struct Raw{
 Tri face;
 Shading shade;
 int level;
};
struct Key{int layer,x,z;
 bool operator<(Key b)const{return tie(layer,x,z)<tie(b.layer,b.x,b.z);}
};
static int part(float x,int a){return int(floor(x/a));}
static int16_t quant(float a){
 return int16_t(clamp(int(roundf(a*256.f)),-32767,32767));
}
static B tone(float x){return B(clamp(int(sqrtf(max(0.f,x))*206+.5f),0,255));}
struct Image{
 Mapped urban{"bake/urban.raw"};
 Swatch *sw;
 map<tuple<int,int,int>,vector<Rect>> rect;
 set<int> windows;
 set<int> skyglass;
 set<int> rails;
 Image(Swatch *s,bool inside=false):sw(s){
  ifstream src(inside?"bake/roomRect.raw":"bake/rect.raw",ios::binary);
  Rect x;while(src.read((char*)&x,sizeof(x)))rect[{x.x,x.z,x.id}].push_back(x);
  int i; char ch;
  ifstream kind("bake/special.txt");
  while(kind>>ch>>i){
   if(ch=='w')windows.insert(i);
   if(ch=='g')skyglass.insert(i);
   if(ch=='r')rails.insert(i);
  }
 }
};
static B pattern(int tex,U kind){
 if(tex>=0&&tex<7)return tex;
 if(tex==68)return 15;
 if(tex==440||kind==WOOD)return 14;
 if(tex==121||tex==56)return 9;
 if(tex==69||kind==METAL)return 7;
 if(tex==268||tex==117)return 10;
 if(tex==423)return 13;
 if(tex==278)return 11;
 if(tex==411)return 12;
 return 8;
}
void append(const Image& image,vector<Vertex>& out,const Tri& t,const Surface& m,Shading l,V center,bool& extended,U room=0){
 U kind=m.kind;
 auto grain=pattern(m.tex,kind);
 bool stamp=(m.tex>=0&&(!m.repeat||(room&&m.tex==16)));
 V base=m.color;
 Rect rect{};
 if(image.windows.count(t.material))kind=WINDOWS;
 else if(image.skyglass.count(t.material))kind=GLASS;
 else if(image.rails.count(t.material))kind=METAL;
 if(stamp){
  auto i=image.rect.find({room?int(room):part(center.x,128),room?0:part(center.z,128),m.tex});
  if(i==image.rect.end())stamp=false;
  else {
    bool found=false;
    for(auto &r:i->second)if(r.contains(graphic(t.a.uv,m))&&r.contains(graphic(t.b.uv,m))&&r.contains(graphic(t.c.uv,m))){
      rect=r;found=true;break;
    }
    if(!found)throw runtime_error("Missing sign UV for material "+to_string(t.material));
    extended=true;
  }
 }
 if(!stamp&&m.tex>=0)base=base*image.sw[m.tex].c;
 // A texture's UV is needed only by panels, signs and cut-outs. Vertices on
 // plain materials can be shared along continuous edges.
 if(stamp&&kind!=PLANT)kind=SIGN;
 if(kind==SIGN&&!stamp)kind=DIFFUSE;
 if(kind==PLANT&&!stamp)kind=DIFFUSE;
 if(kind==WATER)base={1,1,1};
 if((!room&&kind==GLASS&&libraryGlass(t.p()))||(room&&kind==GLASS))kind=27;
 if(room&&kind!=27){
   if(kind==EMISSIVE||t.material==108)kind=28;
   else if(stamp)kind=26;
   else kind=kind==METAL?29:25;
 }
 if(m.tex==24||m.tex==33||m.tex==111||m.tex==138||t.material==454){
   int type=textile(t,m);if(type>=0){grain=type;kind=30;}
 }
 if(t.material==108||t.material==481)kind=28;
 if(t.material==107||t.material==114||t.material==459)grain=9;
 if(image.urban.data[t.object]==1&&abs(t.N().unit().y)<.74f)kind=31;
 auto transform=[&](const Pt& a,Lighting q){
  float u=0,v=0;
  if(stamp){
    auto q=graphic(a.uv,m);
    u=rect.u+q.x*rect.w;v=rect.v+q.y*rect.h;
  }
  if(kind==WINDOWS){u=a.uv.x*(1024.f/32767.f);v=a.uv.y*(1024.f/32767.f);}
  if(kind==31){u=a.uv.x*(256.f/32767.f);v=a.uv.y*(256.f/32767.f);}
  auto p=a.pos-center;
  V rgb=a.color*base;
  if(kind==WATER)rgb={.08f,.22f,.21f};
  H k=kind+32*grain+512*int(q.dir>>2);
  out.push_back(Vertex{quant(p.x),quant(p.y),quant(p.z),k,tone(rgb.x),tone(rgb.y),tone(rgb.z),q.ao,
   (int16_t)roundf(u*32767),(int16_t)roundf(v*32767)});
 };
 transform(t.a,l.v[0]);transform(t.b,l.v[1]);transform(t.c,l.v[2]);
}
static void put(vector<B>&v,U data){for(int i=0;i<4;i++)v.push_back(B((data>>(i*8))&255));}
struct Summary{
 int triangles=0,vertices=0,total=0;
 bool decals=false;
};
Summary savePage(string file,vector<Vertex>& v,bool hasAtlas){
 vector<U> indices(v.size()),remap(v.size());
 size_t n=meshopt_generateVertexRemap(remap.data(),nullptr,v.size(),v.data(),v.size(),sizeof(Vertex));
 vector<Vertex> dst(n);
 meshopt_remapIndexBuffer(indices.data(),nullptr,v.size(),remap.data());
 meshopt_remapVertexBuffer(dst.data(),v.data(),v.size(),sizeof(Vertex),remap.data());
 meshopt_optimizeVertexCache(indices.data(),indices.data(),v.size(),n);
 meshopt_optimizeVertexFetch(dst.data(),indices.data(),v.size(),dst.data(),n,sizeof(Vertex));
 vector<B> vert(meshopt_encodeVertexBufferBound(n,sizeof(Vertex)));
 size_t bv=meshopt_encodeVertexBuffer(vert.data(),vert.size(),dst.data(),n,sizeof(Vertex));
 vector<B> idx(meshopt_encodeIndexBufferBound(v.size(),n));
 size_t bi=meshopt_encodeIndexBuffer(idx.data(),idx.size(),indices.data(),indices.size());
 if(!bv||!bi)throw runtime_error("meshopt encoding failed");
 vector<B> packet;
 put(packet,0x314B4C57);put(packet,n);put(packet,indices.size());put(packet,bv);put(packet,hasAtlas);
 packet.insert(packet.end(),vert.begin(),vert.begin()+bv);
 packet.insert(packet.end(),idx.begin(),idx.begin()+bi);
 vector<B> zipped(compressBound(packet.size())+32);
 z_stream s{};
 deflateInit2(&s,8,Z_DEFLATED,15+16,8,Z_DEFAULT_STRATEGY);
 s.next_in=packet.data();s.avail_in=packet.size();s.next_out=zipped.data();s.avail_out=zipped.size();
 if(deflate(&s,Z_FINISH)!=Z_STREAM_END) throw runtime_error("deflate failed");
 deflateEnd(&s);zipped.resize(s.total_out);
 save(folder+file+".bin",zipped);
 return {int(v.size()/3),int(n),int(zipped.size()),hasAtlas};
}
int main(int argc,char**argv){
 Data d;Mapped input("bake/sight.raw"),sw("bake/swatches.raw"),light("bake/light.raw");
 auto *s=(Sighting*)input.data;auto *L=(Shading*)light.data;
 Mapped doors("bake/doors.raw");
 Mapped extras("bake/focus.raw"),mask("bake/focus.flag");
 auto focus=(Tri*)extras.data;
 if(argc>1){
   struct RoomFace{U id,wing,level; V energy[3];};
   Mapped tables("bake/rooms.raw");
   Image p((Swatch*)sw.data,true);
   vector<Vertex> stack[3][2];
   auto *entries=(RoomFace*)tables.data;
   for(size_t i=0;i<tables.size/sizeof(RoomFace);i++){
     auto &u=entries[i];
     Tri t=d.f[u.id];
     if(textile(t,d.m[t.material])<0){
       t.a.color=t.a.color*u.energy[0];
       t.b.color=t.b.color*u.energy[1];
       t.c.color=t.c.color*u.energy[2];
     }
     auto &m=d.m[t.material];
     Shading shade{};
     shade.v[0]=shade.v[1]=shade.v[2]=Lighting{0,255};
     bool extended=false;
     append(p,stack[u.wing][u.level],t,m,shade,{-192,84,u.wing==1?-64.f:192.f},extended,u.wing);
   }
   for(U r:{1,2})for(U l:{0,1}){
     auto name="library"+to_string(r)+"_"+to_string(l);
     auto s=savePage(name,stack[r][l],true);
     cerr<<name<<" "<<s.triangles<<" tris, "<<s.total<<" bytes\n";
   }
   return 0;
 }
 Image image((Swatch*)sw.data);
 map<Key,vector<U>> cells;
 for(U i=0;i<d.n;i++){
  Tri &t=d.f[i];auto &m=d.m[t.material];auto r=s[i]; if(d.skip.data[t.object]||mask.data[t.object]||doors.data[t.object])continue;
  int level=selectTier(t,m,r);
  if(image.urban.data[t.object]==1&&t.span2()>.55f)level=0;
  if(image.urban.data[t.object]==2&&t.N().len()>2.4f)level=0;
  if(level<0)continue;
  V p=t.p();int g=side(level);
  if(p.x<-779||p.z<-1536||p.x>1200||p.z>760)continue;
  cells[{level,part(p.x,g),part(p.z,g)}].push_back(i);
 }
 for(U j=0;j<extras.size/sizeof(Tri);j++){
   auto &t=focus[j];if(d.skip.data[t.object]||doors.data[t.object])continue;
   V p=t.p();int l=t.span2()>25?1:2;
   cells[{l,part(p.x,64),part(p.z,64)}].push_back(d.n+j);
 }
 step("tiles "+to_string(cells.size()));
 vector<pair<Key,const vector<U>*>> work;
 for(auto &c:cells)work.push_back({c.first,&c.second});
 vector<Summary> summary(work.size());
 #pragma omp parallel for schedule(dynamic,1)
 for(int i=0;i<int(work.size());i++){
   auto [key,ids]=work[i];int g=side(key.layer);
   V origin{(key.x+.5f)*g,84.f,(key.z+.5f)*g};
   bool atlas=false;
   vector<Vertex> verts;verts.reserve(ids->size()*3);
   for(auto id:*ids){
     if(id>=d.n){
       auto &a=focus[id-d.n];
       Shading x; x.v[0]=x.v[1]=x.v[2]=Lighting{255,224};
       append(image,verts,a,d.m[a.material],x,origin,atlas);continue;
     }
     auto &t=d.f[id];
     Shading v=L[id];
     if(!s[id].d&&image.urban.data[t.object]){
       v.v[0]=v.v[1]=v.v[2]=Lighting{192,204};
     }
     append(image,verts,t,d.m[t.material],v,origin,atlas);
   }
   summary[i]=savePage(tileName(key.layer,key.x,key.z),verts,atlas);
 }
 ofstream manifest(folder+"world.json");
 manifest<<"[";
 int count[3]={};
 for(int i=0;i<int(work.size());i++){
   auto k=work[i].first;auto s=summary[i];count[k.layer]+=s.total;
   if(i)manifest<<",";
   manifest<<"["<<k.layer<<","<<k.x<<","<<k.z<<","<<s.total<<","<<s.triangles<<","<<s.decals<<"]";
 }
 manifest<<"]\n";
 for(auto n:count)cerr<<n<<" bytes\n";step("pages done");
}
