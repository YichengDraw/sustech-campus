// Match outdoor walk samples to the surface people actually stand on,
// including floors above the terrain and sloping bridge decks.
#include "../cook/selection.h"

constexpr int W = 2912, Ht = 3952;
constexpr float S = .64f, X = -585, Z = -1400.6f;

int main(int argc, char** argv) {
  if (argc != 5) {
    cerr << "paving cost.raw cm.raw paving.raw floor.raw\n";
    return 1;
  }
  Data scene;
  Mapped sight{"bake/sight.raw"}, field{argv[1]}, heights{argv[2]};
  const auto* visible = (Sighting*)sight.data;
  const auto* cm = (int16_t*)heights.data;
  const auto* cost = field.data;
  vector<U> extra;
  vector<int16_t> top(cm, cm + W * Ht);
  size_t candidates = 0;
  constexpr float pad = .51f;
  for (size_t k = 0; k < scene.n; k++) {
    Tri& t = scene.f[k];
    const auto& s = scene.m[t.material];
    if (s.ground() || s.kind == WATER || s.kind == PLANT || s.kind == SIGN ||
        s.kind == EMISSIVE || s.kind == WINDOWS || s.kind == GLASS) continue;
    const V a = t.a.pos, b = t.b.pos, c = t.c.pos;
    const float low = min({a.y,b.y,c.y}), high = max({a.y,b.y,c.y});
    if (low > 64 || high < 18) continue;
    const V n = (b-a).cross(c-a);
    if (n.y*n.y < .51f*n.len2() || abs(n.y) < .0002f) continue;
    if (abs(n.y) < .060f && t.span2() < 1.21f) continue;
    candidates++;
    const auto left = max(0, int(ceilf((min({a.x,b.x,c.x}) - pad - X) / S)));
    const auto right = min(W - 1, int(floorf((max({a.x,b.x,c.x}) + pad - X) / S)));
    const auto first = max(0, int(ceilf((min({a.z,b.z,c.z}) - pad - Z) / S)));
    const auto last = min(Ht - 1, int(floorf((max({a.z,b.z,c.z}) + pad - Z) / S)));
    const V ab = b-a, ac = c-a, bc = c-b;
    const float inv = 1.f/n.y;
    const float padF = pad * hypotf(ac.x,ac.z) * abs(inv);
    const float padG = pad * hypotf(ab.x,ab.z) * abs(inv);
    const float padH = pad * hypotf(bc.x,bc.z) * abs(inv);
    bool near = false;
    for (int row = first; row <= last; ++row) {
      const float z = Z + S * row - a.z;
      for (int col = left; col <= right; ++col) {
        const int i = row * W + col;
        const float datum = .01f * cm[i];
        if (!cost[i] || high < datum - .085f || low > datum + .273f) continue;
        const float x = X + S * col - a.x;
        const float f = (ac.x*z - ac.z*x) * inv, g = (ab.z*x - ab.x*z) * inv;
        if (f < -padF || g < -padG || f + g > 1 + padH) continue;
        const float h = clamp(a.y + f*ab.y + g*ac.y, low, high);
        if (h < datum - .085f || h > datum + .273f) continue;
        near = true;
        if (f >= -.0001f && g >= -.0001f && f+g <= 1.0001f) {
          top[i] = max(top[i], (int16_t)lroundf(100.f*h));
        }
      }
    }
    if (near && selectTier(t, s, visible[k]) < 0) extra.push_back(k);
  }
  save(argv[3], extra);
  // Reject isolated shallow props and rounded curbs that cover just one grid
  // centre. Only a coherent plane should affect the height of the foot.
  vector<int16_t> result(cm, cm + W * Ht);
  size_t adjusted = 0;
  for (int i = W; i < W * Ht - W; i++) {
    if (!cost[i] || top[i] <= cm[i]) continue;
    int support = 0, near = 0;
    for (int dz = -W; dz <= W; dz += W) for (int dx = -1; dx <= 1; dx++) {
      int j = i + dx + dz;
      if (!cost[j] || abs(cm[j] - cm[i]) > 52) continue;
      near++;
      if (abs((top[i] - cm[i]) - (top[j] - cm[j])) <= 3) support++;
    }
    if (top[i] - cm[i] <= 5 || (support >= 3 && support * 2 >= near)) {
      result[i] = top[i];
      adjusted++;
    }
  }
  save(argv[4], result);
  cout << candidates << " candidates, " << extra.size() << " kept, " << adjusted << " foot elevations updated\n";
}
