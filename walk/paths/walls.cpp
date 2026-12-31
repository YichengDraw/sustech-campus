// Rasterize static objects which the main game would move (e.g. opening a
// glass door). The outdoor stream has no live door simulation or bus driver.
#include "../cook/selection.h"

constexpr int W = 2912, Ht = 3952;
constexpr float S = .64f, X = -585, Z = -1400.6f;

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

int main(int argc, char** argv) {
  if (argc != 4) {
    cerr << "walls cost.raw floor.raw walls.raw\n";
    return 1;
  }
  Data scene;
  Mapped sight{"bake/sight.raw"}, masks{"bake/proxies.raw"}, field{argv[1]}, heights{argv[2]};
  const auto* visible = (Sighting*)sight.data;
  const auto* cm = (int16_t*)heights.data;
  const auto* cost = field.data;
  vector<B> hit(W * Ht);
  size_t candidates = 0, blocked = 0;
  constexpr float pad = .455f;
  for (size_t k = 0; k < scene.n; k++) {
    if (!visible[k].d) continue;
    Tri& t = scene.f[k];
    if (masks.data[t.object]) continue;
    const auto& s = scene.m[t.material];
    if (s.ground() || s.kind == WATER || s.kind == PLANT || s.kind == SIGN ||
        s.kind == EMISSIVE || selectTier(t, s, visible[k]) < 0) continue;
    const V a = t.a.pos, b = t.b.pos, c = t.c.pos;
    const float low = min({a.y,b.y,c.y}), high = max({a.y,b.y,c.y});
    if (low > 65 || high < 18) continue;
    const V n = (b-a).cross(c-a);
    if (n.len2() < .000012f) continue;
    // The underside of a corridor or a stair landing can be too low to
    // walk below even when neither side wall is in the way.
    const bool overhead = n.y*n.y > .38f*n.len2();
    candidates++;
    const auto left = max(0, int(ceilf((min({a.x,b.x,c.x}) - pad - X) / S)));
    const auto right = min(W - 1, int(floorf((max({a.x,b.x,c.x}) + pad - X) / S)));
    const auto first = max(0, int(ceilf((min({a.z,b.z,c.z}) - pad - Z) / S)));
    const auto last = min(Ht - 1, int(floorf((max({a.z,b.z,c.z}) + pad - Z) / S)));
    for (int row = first; row <= last; ++row) {
      for (int col = left; col <= right; ++col) {
        const int i = row * W + col;
        const float y = .01f * cm[i];
        if (!cost[i] || hit[i] || high < y + (overhead ? 1.48f : .28f) || low > y + 1.93f) continue;
        const V o{X + col*S, y, Z + row*S};
        V ring[10] = {a-o,b-o,c-o}, clipped[10];
        int count = clip(ring,3,clipped,.28f,1);
        count = clip(clipped,count,ring,1.93f,-1);
        bool leftSide = false, rightSide = false;
        for (int e=0; e<count; e++) {
          V a = ring[e], b = ring[(e+1)%count];
          float side = a.x*b.z-a.z*b.x;
          if (side > 0) leftSide = true;
          if (side < 0) rightSide = true;
          if (gap(ring[e],ring[(e+1)%count]) < pad*pad) {
            hit[i] = 1;
            blocked++;
            break;
          }
        }
        if (overhead && !hit[i] && count >= 3 && leftSide != rightSide) {
          hit[i] = 1;
          blocked++;
        }
      }
    }
  }
  save(argv[3], hit);
  cout << candidates << " candidates, " << blocked << " occupied samples\n";
}
