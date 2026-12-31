// Extract once from the public, data-driven scene. Expand only offline.
#include "campus.h"
#include <meshoptimizer.h>
#include <nlohmann/json.hpp>
using J=nlohmann::json;
struct Matrix{
 float e[12]; V tint;
 V point(V p)const{
  return {e[0]*p.x+e[1]*p.y+e[2]*p.z+e[3],e[4]*p.x+e[5]*p.y+e[6]*p.z+e[7],e[8]*p.x+e[9]*p.y+e[10]*p.z+e[11]};
 }
};
V color(const J& a){return {a[0],a[1],a[2]};}
Surface read(const J& m,const J& tx,int i){
 auto name=m["name"].get<string>(); Surface r={};r.tex=-1;r.color=color(m["albedo"]);
 string picture;
 if(m.contains("map")){
   auto &a=m["map"];
   r.tex=a[0]; r.flip=a[1];r.repeat=a[2];
   if((m["type"]=="MeshBasicMaterial"&&m["alpha"].get<float>()>.08f)||contains(name,"sign:"))r.repeat=0;
   picture=tx[r.tex]["name"].get<string>();
   for(int j=0;j<9;j++)r.mat[j]=a[3][j];
 }
 float a=m["opacity"]; r.alpha=m["alpha"].get<float>()>.02;
 if(i<16&&contains(name,"地表"))r.kind=GRASS+i;
 else if(contains(name,"水面 · 有限"))r.kind=WATER;
 else if(anyOf(name,{"玻璃","隔热幕墙","Glass","glass","透光幕墙"})||name=="Lynn · pane"||
   (m["transparent"].get<bool>()&&a<.68f&&a>.05f&&r.tex<0&&m["rough"].get<float>()<.42f))r.kind=GLASS;
 else if(anyOf(name,{"花坛 · 微风","叶脉","垂藤","树冠","花带","贴墙攀援","树叶","叶簇","privet","lake-sprigs","lakeAnnual","叶片","浅水草","低草","叶丛","浮叶","手植","短草","花梗","羽叶"})||anyOf(picture,{"foliage","叶脉","叶簇","小叶","草叶"}))r.kind=PLANT;
 else if(r.tex>=0&&!r.repeat)r.kind=SIGN;
 else if(m["metal"].get<float>()>.4f||anyOf(name,{"铝","钢材","拉丝钢","栏杆","不锈钢","锌","metal","金属"}))r.kind=METAL;
 else if(anyOf(name,{"饰木","木纹","实木","木饰","木地","板木","wood","木板","橡木","栈道","榉木","木皮","枫木"})||contains(picture,"wood"))r.kind=WOOD;
 else if(m.contains("emission")&&color(m["emission"]).len2()>.35f&&m["intensity"]>.35f)r.kind=EMISSIVE;
 return r;
}
int main(int argc,char**argv){
 bool focus=argc>1;
 Mapped filter("bake/focus.flag"),carved("bake/carved.raw");
 Mapped buf("bake/shapes.bin");
 J meta;ifstream("bake/shapes.json")>>meta;
 vector<Surface> ms;
 for(auto &m:meta["mats"])ms.push_back(read(m,meta["textures"],ms.size()));
 save("bake/surfaces.raw",ms);
 if(focus&&string(argv[1])=="--materials")return 0;
 ofstream w(focus?"bake/focus.raw":"bake/world.raw",ios::binary);
 vector<Tri> stash; stash.reserve(8192);
 vector<int> histogram(8),sources(ms.size(),0);
 size_t total=0;
 auto flush=[&](){w.write((char*)stash.data(),stash.size()*sizeof(Tri));total+=stash.size();stash.clear();if(!w)throw runtime_error("write error");};
 int obj=-1;
 for(auto& o:meta["objects"]){
  obj++;if(o.value("preview",false))continue;if(focus&&filter.data[obj]!=2)continue;
  const auto &g=meta["shapes"][o["mesh"].get<int>()];
  const string path=o["path"].dump();
  if(anyOf(path,{"场景倒影","车轮反光","车灯投射","肩上","跟拍","人物投影","鸟瞰边图","点位引导","行人剪影","校车车身引导","非渲染区"}))continue;
  auto at=[&](string k)->B*{return g.contains(k)&&!g[k].is_null()?buf.data+g[k][0].get<size_t>():nullptr;};
  V* pos=(V*)at("p");V* col=(V*)at("rgb"); UV* tex=(UV*)at("uv"); U* idx=(U*)at("i");
  const U n=g["p"][1].get<U>()/3,count=idx?g["i"][1].get<U>():n;
  auto *inst=(Matrix*)(buf.data+o["inst"][0].get<size_t>());
  auto end=inst+o["inst"][1].get<U>()/15;
  U first=g["range"]["start"], last=min(count,g["range"]["count"].is_null()?count:first+g["range"]["count"].get<U>());
  // The inscription is cut into the slab. Simplify the continuous stone
  // surface before culling, keeping the contours around the recessed ink.
  vector<U> slab;
  if(carved.data[obj]==1&&idx&&o["materials"].size()==1&&!first){
   slab.resize(last);
   size_t reduced=meshopt_simplify(slab.data(),idx,last,&pos[0].x,n,sizeof(V),3*6500,.0019f);
   cerr<<"stone: "<<last/3<<" -> "<<reduced/3<<" faces\n";
   idx=slab.data();last=reduced;
  }
  auto enter=[&](U a,U b,U id){
   U mi=o["materials"][id];
   const auto &surf=ms[mi];auto &m=meta["mats"][mi];
   const string name=m["name"];
   bool water=o.contains("water")||surf.kind==WATER;
   float opacity=m["opacity"];
   if(!water&&(!m["visible"].get<bool>()||opacity<.03f||anyOf(name,{"接触阴影","接触影","浮光","contact shade","contactShade","晕光","树影","贴地阴影","玻璃反射探针","灯光渐变"})))return;
   if(!water&&m["transparent"].get<bool>()&&opacity<.25f&&surf.kind!=GLASS&&surf.kind!=SIGN)return;
   const bool useCol=col&&m["colors"].get<bool>();
   float least=surf.ground()||water?0.f:surf.kind==SIGN?.00012f:surf.kind==PLANT?.0025f:.00038f;
   if(anyOf(name,{"花坛 · 微风","垂藤 · 末梢","privet","lakeAnnual","lake-sprigs"}))least=.006;
   least=(focus||carved.data[obj])?1e-14f:least*least*4;
   for(auto mat=inst;mat<end;mat++){
     for(U j=a;j+2<b;j+=3){
       auto v=[&](U k)->Pt{
         U l=idx?idx[k]:k;
         if(l>=n)throw runtime_error("bad index "+to_string(obj));
         return {mat->point(pos[l]),useCol?mat->tint*col[l]:mat->tint,tex?tex[l]:UV{}};
       };
       Tri t{v(j),v(j+1),v(j+2),mi,(U)obj};
       auto p=t.p();
       if(!(p.x>-840&&p.z>-1536&&p.x<1200&&p.z<876&&p.y>-.5f&&p.y<225))continue;
       float z=t.N().len2();
       histogram[levelOf(sqrtf(z)*.5f)]++;
       if(!(z>least)||t.span2()>350*350)continue;
       stash.push_back(t);sources[mi]++;
       if(stash.size()==stash.capacity())flush();
     }
   }
  };
  if(o["materials"].size()==1)enter(first,last,0);
  else for(auto &a:g["groups"])enter(max(first,a["start"].get<U>()),min(last,a["start"].get<U>()+a["count"].get<U>()),a["materialIndex"]);
 }
 flush();
 step("triangles "+to_string(total));
 for(auto a:histogram)cerr<<a<<" ";cerr<<endl;
 if(!focus)ofstream("bake/unfold.json")<<J(sources);
}
