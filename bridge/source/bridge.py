"""A freestanding driving sample of the SUSTech double-rib arch.

build() returns (vertices, triangles, collision_boxes). The frame is right
handed in metres: east X, north Y, elevation Z, carriageway centre at zero.
There are four traffic lanes and an extra 22.5 m turning apron at either end.
Only the central 66.6 m represents the campus bridge.

The dimensions and the fork layout follow our original reconstruction in
bridges/east/{index,arch,deck,frame,railing}.js, based on the 2021/06 campus
panorama, west bank, node 541. This version uses a level deck and opaque
vertex colours. It needs no textures, game files or external libraries.
"""

from math import cos, sin, exp, sqrt, pi, tau, hypot

SPAN = 66.60
WIDTH = 20.90
APRON = 22.50
HALF = SPAN / 2
EDGE = WIDTH / 2
END = HALF + APRON
CURB = 6.527
RISE = 0.162
RAIL = EDGE - 0.296
START = 2.32 - HALF
RUN = SPAN - 2.32 - 0.934
UP = (0, 0, 1)
WHITE = 0xEFEDE3
GOLD = 0xE7A946


def _add(a, b):
    return a[0] + b[0], a[1] + b[1], a[2] + b[2]


def _sub(a, b):
    return a[0] - b[0], a[1] - b[1], a[2] - b[2]


def _mul(a, k):
    return a[0] * k, a[1] * k, a[2] * k


def _cross(a, b):
    return (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2],
            a[0] * b[1] - a[1] * b[0])


def _unit(v):
    return _mul(v, 1.0 / sqrt(v[0] ** 2 + v[1] ** 2 + v[2] ** 2))


def _point(a, b, f):
    return _add(a, _mul(_sub(b, a), f))


def _tone(colour, level):
    return sum(min(255, round(((colour >> s) & 255) * level)) << s
               for s in (16, 8, 0))


class _Mesh:
    def __init__(self):
        self.verts, self.tri, self.boxes = [], [], []
        self.cache = {}

    def vertex(self, p, n, colour):
        v = (*p, *n, colour)
        i = self.cache.get(v)
        if i is None:
            i = len(self.verts)
            self.cache[v] = i
            self.verts.append(v)
        return i

    def face(self, points, colour, normals=None):
        """A convex polygon. Vertices split at creases and material edges."""
        if normals is None:
            a, b, c = points[:3]
            n = _unit(_cross(_sub(b, a), _sub(c, a)))
            normals = [n] * len(points)
        colours = [colour] * len(points) if isinstance(colour, int) else colour
        ids = [self.vertex(p, n, c) for p, n, c in zip(points, normals, colours)]
        for i in range(2, len(ids)):
            self.tri.append((ids[0], ids[i - 1], ids[i]))

    def solid(self, x, y, z, dx, dy, dz, kind):
        self.boxes.append((x, y, z, dx, dy, dz, kind))

    def box(self, x, y, z, dx, dy, dz, colour, kind=None):
        a, b = x - dx / 2, x + dx / 2
        c, d = y - dy / 2, y + dy / 2
        e, f = z - dz / 2, z + dz / 2
        lo = ((a, c, e), (b, c, e), (b, d, e), (a, d, e))
        hi = tuple((X, Y, f) for X, Y, _ in lo)
        self.face(hi, colour)
        self.face(lo[::-1], _tone(colour, 0.79))
        side = _tone(colour, 0.952)
        for i in range(4):
            self.face((lo[i - 1], lo[i], hi[i], hi[i - 1]), side)
        if kind:
            self.solid(x, y, z, dx, dy, dz, kind)

    def tube(self, a, b, profile, n=8):
        """Lathe about a to b. Each station gives fraction, radius, band colour."""
        axis = _sub(b, a)
        length = hypot(*axis)
        w = _unit(axis)
        i = _unit(_cross(w, (1, 0, 0) if abs(w[0]) < 0.8 else UP))
        j = _cross(w, i)
        rim = [_add(_mul(i, cos(tau * k / n)), _mul(j, sin(tau * k / n)))
               for k in range(n)]
        last = None
        for t, r, colour in profile:
            p = _point(a, b, t)
            ring = [_add(p, _mul(v, r)) for v in rim]
            if last is None:
                self.face(ring[::-1], colour)
            else:
                dt = (t - t0) * length
                normal = [_unit(_add(_mul(v, dt), _mul(w, r0 - r))) for v in rim]
                for k in range(n):
                    l = (k + 1) % n
                    self.face((last[k], last[l], ring[l], ring[k]), c0,
                              (normal[k], normal[l], normal[l], normal[k]))
            last, t0, r0, c0 = ring, t, r, colour
        self.face(last, c0)

    def rod(self, a, b, radius, colour, n=8):
        self.tube(a, b, [(0, radius, colour), (1, radius, colour)], n)

    def girder(self, section, count, fillet, palette):
        """Sweep a chamfered steel section with smooth normals along each face."""
        rings = []
        for i in range(count + 1):
            t = i / count
            p, a, b = section(t)
            along = _unit(_sub(section(t + 0.0001)[0], section(t - 0.0001)[0]))
            side = _unit(_cross(along, UP))
            above = _cross(side, along)
            c = fillet
            profile = [(a, b - c), (a - c, b), (c - a, b), (-a, b - c),
                       (-a, c - b), (c - a, -b), (a - c, -b), (a, c - b)]
            rings.append([_add(p, _add(_mul(side, x), _mul(above, z)))
                          for x, z in profile])
        self.face(rings[0], palette[3])
        self.face(rings[-1][::-1], palette[3])
        for k, colour in enumerate(palette):
            l = (k + 1) % 8
            ns = []
            for i, row in enumerate(rings):
                a = rings[max(0, i - 1)]
                b = rings[min(count, i + 1)]
                slope = _add(_sub(b[k], a[k]), _sub(b[l], a[l]))
                ns.append(_unit(_cross(slope, _sub(row[l], row[k]))))
            for i in range(count):
                a, b = rings[i], rings[i + 1]
                self.face((a[k], b[k], b[l], a[l]), colour,
                          (ns[i], ns[i + 1], ns[i + 1], ns[i]))

    def strip(self, a, b, width, colour=WHITE, z=0.009):
        """Positive-Z paint, specified by two centreline points in plan."""
        x, y = a
        u, v = b
        q = width * 0.5 / hypot(u - x, v - y)
        dx, dy = (y - v) * q, (u - x) * q
        self.face(((x - dx, y - dy, z), (u - dx, v - dy, z),
                   (u + dx, v + dy, z), (x + dx, y + dy, z)), colour)


def _soffit(m):
    # The driving plane is continuous across both approaches. Colour changes
    # follow wheel paths, and the rounded outer fascia casts a narrow shadow.
    xs = [0, 0.27, 0.996, 1.764, 2.452, 3.23, 3.953, 4.758, 5.547, CURB,
          8.56, EDGE]
    xs = xs[::-1] + [-x for x in xs[1:]]
    inner = EDGE - 1.89
    ys = [-END, -HALF] + [HALF * (i / 16 - 1) for i in range(1, 33)] + [END]
    side = [0xABAFAB, 0x8B9090, 0x828582, 0x848888, 0x828582, 0x8B9090, 0xABAFAB]
    last = None
    for y in ys:
        depth = 0.49 - 0.13 * cos(tau * min(abs(y), HALF) / SPAN)
        p = [(x, y, 0) for x in xs] + [
            (-EDGE, y, -depth), (-inner, y, -depth - 0.188),
            (-inner, y, -1.29), (inner, y, -1.29),
            (inner, y, -depth - 0.188), (EDGE, y, -depth)]
        c = []
        for x in xs:
            b = abs(x)
            path = 1.0 - (0.061 if b in (0.996, 2.452, 3.953, 5.547) else 0)
            tint = path if b < CURB else (0.837 if b < 9 else 0.777)
            c.append(_tone(0x53575B, tint * (1 + 0.016 * cos(x * 4 + y * 0.6))))
        if last:
            for k in range(len(p)):
                l = (k + 1) % len(p)
                colour = ((previous[k], c[k], c[l], previous[l])
                          if k + 1 < len(xs) else side[k - len(xs) + 1])
                m.face((last[k], p[k], p[l], last[l]), colour)
        if abs(y) == END:
            # Fan about an interior point of the stepped soffit.
            for a, b in zip(p, p[1:] + p[:1]):
                if y > 0:
                    a, b = b, a
                m.face(((0, y, -0.49), a, b), 0x9EA29D)
        last, previous = p, c
    m.solid(0, 0, -0.24, WIDTH, END * 2, 0.48, 'road')
    m.solid(0, 0, -0.885, inner * 2, END * 2, 0.81, 'concrete')
    for s in (-1, 1):
        m.rod((s * EDGE, -HALF, -0.292), (s * EDGE, HALF, -0.292),
              0.24, 0xDCDEDB, 10)
        for y in (s * (HALF - 2.25), s * (END - 2.57)):
            m.box(0, y, -4.435, 18, 1.44, 5.73, 0xAFB1AC, 'concrete')
            m.box(0, y, -1.555, 18.64, 2.01, 0.536, 0xC5C7C1, 'concrete')
            m.box(0, y, -6.931, 18.47, 1.85, 0.698, 0x858A83)
            for x in (-7.302, -3.651, 0, 3.651, 7.302):
                m.box(x, y, -1.297, 1.188, 2.1, 0.15, 0x535958)
    for j in range(-4, 5):
        m.box(j * 1.87, 0, -1.36, 0.233, END * 2 - 0.14, 0.157, 0x7D8281)


def _walk(m, sign):
    # Grey stone walk with a recessed-looking, ochre guidance band. The test
    # aprons omit the raised walk so that a normal car can turn in one sweep.
    xs = [CURB, 6.737, 7.894, 8.451, 8.754, 9.382, 10.028, EDGE]
    tones = [0xC0C0B8, 0xAEAEA7, 0xC3C2BA, 0xD5B45E, 0xC2C1B9, 0xB6B7AE, 0xCACAC3]
    for j in range(36):
        a = HALF * (j / 18 - 1)
        b = HALF * ((j + 1) / 18 - 1)
        for i, colour in enumerate(tones):
            x, u = sorted((sign * xs[i], sign * xs[i + 1]))
            tone = 1 + 0.022 * cos(j * 2.38 + i * 9.61)
            m.face(((x, a, RISE), (u, a, RISE), (u, b, RISE), (x, b, RISE)),
                   _tone(colour, tone))
    x, u = sorted((sign * CURB, sign * EDGE))
    m.face(((x, -HALF, RISE), (x, HALF, RISE), (x, HALF, 0.0),
            (x, -HALF, 0.0)), 0xA3A59F)
    m.face(((u, HALF, RISE), (u, -HALF, RISE), (u, -HALF, 0.0),
            (u, HALF, 0.0)), 0xA3A59F)
    for s in (-1, 1):
        l, r = (u, x) if s > 0 else (x, u)
        m.face(((l, s * HALF, 0.0), (r, s * HALF, 0.0),
                (r, s * HALF, RISE), (l, s * HALF, RISE)), 0xB1B3AD)
        m.box(sign * (EDGE - 0.292), s * (HALF + APRON / 2), 0.066,
              0.584, APRON - 0.004, 0.192, 0xB9BDB8)
        m.solid(sign * (EDGE - 0.292), s * (HALF + APRON / 2), RISE / 2,
                0.584, APRON, RISE, 'concrete')
    m.solid((x + u) / 2, 0, RISE / 2, u - x, SPAN, RISE, 'concrete')
    for j in range(8):
        y = 2.56 - HALF + j * 7.92
        m.strip((sign * 6.439, y - 0.27), (sign * 6.439, y + 0.27),
                0.132, 0x292E31, 0.007)
        for i in range(-3, 4):
            t = y + i * 0.073
            m.strip((sign * 6.375, t), (sign * 6.505, t), 0.021, 0x939694, 0.012)


def _side_rail(m, sign):
    x = sign * RAIL
    length = END - 0.287
    for r, z, colour in ((0.044, 1.108, 0xE6E9E6), (0.018, 0.571, 0xAEBDC0)):
        m.rod((x, -length, RISE + z), (x, length, RISE + z), r, colour)
    m.box(x, 0, RISE + 0.106, 0.055, length * 2, 0.043, 0x98A5A3)
    # Clear openings stand in for the transparent panes in the reference.
    for j in range(62):
        y = length * (j * 2 / 61 - 1)
        m.box(x, y, RISE + 0.545, 0.073, 0.057, 1.092, 0xD6DDDC)
        m.box(x, y, RISE + 0.046, 0.134, 0.117, 0.099, 0x838E8B)
    m.solid(x, 0, 0.726, 0.143, length * 2, 1.14, 'metal')


def _barrier(m, sign):
    # An enclosed test island. Reflective splayed chevrons point back to the
    # centre of each turning pad and make its limit visible at road level.
    y = sign * (END - 0.274)
    m.box(0, y, 0.453, 2 * (EDGE - 0.034), 0.507, 0.918, 0xBDC0B9, 'concrete')
    m.box(0, y, 0.884, 2 * (EDGE - 0.012), 0.536, 0.086, 0xD8D8D0)
    m.rod((-RAIL, y, 1.27), (RAIL, y, 1.27), 0.058, 0xD3D8D5)
    for j in range(-4, 5):
        m.box(RAIL * j / 5, y, 1.067, 0.073, 0.072, 0.412, 0xA2A6A3)
    m.solid(0, y, 1.111, 2 * RAIL, 0.12, 0.469, 'metal')
    for k in (-1, 1):
        for j in range(8):
            x = k * (j * 1.193 + 0.721)
            m.box(x, y - sign * 0.264, 0.511, 1.19, 0.026, 0.578, 0x30383C)
            for h in (-1, 1):
                a = y - sign * 0.283
                b = 0.511 + h * 0.266
                points = [(x - k * 0.337, a, 0.511), (x + k * 0.04, a, 0.511),
                          (x + k * 0.438, a, b), (x + k * 0.061, a, b)]
                m.face(points if k * h == sign else points[::-1], 0xFFA929)
    for x in (-9.94, 9.94):
        m.box(x, y - sign * 0.262, 0.598, 0.192, 0.043, 0.362, 0xCF4327)


def _arrow(m, sign, lane, distance, turn=0):
    # A positive sign is northbound, on the east half of the carriageway.
    def q(along, across):
        return sign * (lane + across), sign * (distance + along)

    def head(a, b, u, v, length, width):
        def point(f, t):
            return (*q(a + u * f - v * t, b + u * t + v * f), 0.014)
        tip, notch = point(0, 0), point(-length * 0.76, 0)
        for k in (-1, 1):
            wing = point(-length, width * k)
            m.face((tip, notch, wing) if k == 1 else (tip, wing, notch), WHITE)

    m.strip(q(-1.951, 0), q(1.1, 0), 0.158)
    head(1.81, 0, 1, 0, 1.14, 0.338)
    if turn:
        # Keep the junctions a few millimetres apart in elevation to avoid
        # depth fighting when driving towards the arrow at a shallow angle.
        m.strip(q(-1.392, 0), q(-0.542, 0.525 * turn), 0.157, WHITE, 0.011)
        m.strip(q(-0.588, 0.525 * turn), q(0.506, 0.525 * turn), 0.157)
        m.strip(q(0.43, 0.525 * turn), q(0.43, 0.725 * turn), 0.149, WHITE, 0.012)
        head(0.43, turn * 1.002, 0, turn, 0.514, 0.484)


def _road_paint(m):
    for k in (-1, 1):
        m.strip((k * 0.136, -HALF - 4.41), (k * 0.136, HALF + 3.91), 0.116, GOLD)
        m.strip((k * 6.291, -HALF), (k * 6.291, HALF), 0.133)
        y = -HALF + 0.455
        while y < HALF - 1:
            m.strip((k * 3.238, y), (k * 3.238, min(y + 3.646, HALF - 0.416)), 0.138)
            y += 7.677
        for lane, branch in ((1.704, -1), (4.772, 1)):
            _arrow(m, k, lane, 14.95 - HALF)
            _arrow(m, k, lane, HALF - 9.27, branch)
        j = k * (HALF - 1.284)
        for d, w, c, z in ((0, 0.229, 0x898B87, 0.012), (0, 0.051, 0x262A2D, 0.017),
                           (-0.068, 0.022, 0x444950, 0.015), (0.068, 0.022, 0x444950, 0.015)):
            m.strip((-6.468, j + d), (6.468, j + d), w, c, z)
        # Turnaround perimeter, with a clear gap between the transverse line
        # and the barrier. The diagonal hatching is outside the turning circle.
        y = k * (END - 1.78)
        m.strip((-9.55, y), (9.55, y), 0.143, GOLD)
        for i in range(-13, 14):
            m.strip((i * 0.695 - 0.23, y + k * 0.12),
                    (i * 0.695 + 0.23, y + k * 0.993), 0.158, GOLD)
        for side in (-1, 1):
            x = side * 9.594
            m.strip((x, k * (HALF + 0.09)), (x, y), 0.127)
            m.strip((side * 6.618, k * HALF), (x, k * (HALF + 0.076)), 0.12)


def _bow(t):
    return 4 * t * (1 - t)


def _spring(sign, t):
    return (sign * (7.02 - 0.532 * _bow(t)), START + RUN * t,
            0.057 + 11.01 * _bow(t))


def _arch_feet(m, sign, end):
    x, y, _ = _spring(sign, end)
    toward = 1 - 2 * end
    m.box(x, y + toward * 0.36, 0.162, 1.18, 2.33, 0.38, 0xC8C6B8)
    m.box(x, y + toward * 0.277, 0.425, 1.067, 1.88, 0.206, 0xEAEBE7)
    m.box(x, y + toward * 0.273, 0.364, 1.123, 2.036, 0.047, 0x888C8D)
    for side in (-1, 1):
        for d in (-0.516, 1.046):
            p = (x + side * 0.467, y + toward * d)
            m.rod((*p, 0.52), (*p, 0.604), 0.05, 0x7D8286, 6)
    m.solid(x, y + toward * 0.375, 0.3, 1.19, 2.43, 0.6, 'concrete')
    # Stepped envelopes follow the rising foot on the pedestrian side.
    for step in range(3):
        t = end + toward * (0.485 + 0.996 * step) / RUN
        m.solid(*_spring(sign, t), 0.832, 1.012, 1.659, 'metal')


def _hanger(m, sign, j):
    t = j / 12
    crown = _spring(sign, t)
    start = (sign * 7.02, crown[1], RISE - 0.021)
    end_rod = j in (1, 11)
    joint = _point((start[0], start[1], 0.28), crown,
                   1 if end_rod else 0.432 + 0.118 * _bow(t))
    length = hypot(*_sub(joint, start))
    m.tube(start, joint, [
        (0, 0.174, 0xD2D5D3), (0.194 / length, 0.174, 0x838E90),
        (0.25 / length, 0.168, 0xE3E7E1), (0.61 / length, 0.069, 0xF7F6EE),
        (0.843, 0.061, 0xEBEDE8), (0.978, 0.136, 0x9A9F9D),
        (1, 0.136, 0xD7DAD5)
    ])
    # One box per suspension shaft. The overhead fork remains clear of the walk.
    m.solid((start[0] + joint[0]) * 0.5, start[1], (RISE + joint[2]) * 0.5,
            abs(start[0] - joint[0]) + 0.191, 0.212, joint[2] - RISE, 'metal')
    if end_rod:
        return
    for side in (-1, 1):
        dt = side * (0.465 if j in (2, 10) else 0.641) / 12
        top = _add(_spring(sign, t + dt), (0, 0, -0.238))
        m.tube(joint, top, [
            (0, 0.14, 0xDFE2DF), (0.122, 0.069, 0x90979A),
            (0.144, 0.05, 0xF8F7F1), (0.819, 0.048, 0xD8DEDA),
            (1, 0.124, 0xEAEBE8)
        ], 6)


def _superstructure(m):
    enamel = (0xF7F6EB, 0xFFFEFA, 0xF6F4ED, 0xF2F2EE,
              0xE8E7E0, 0xC7CACC, 0xE8E7E0, 0xF5F5F0)
    brace = (0xF0EDE6, 0xF8F8EF, 0xF0EFE9, 0xE7E6E1,
             0xD8D6CD, 0xCBC9C3, 0xE0DED7, 0xF0EEE9)
    for sign in (-1, 1):
        def rib(t):
            foot = 0.971 * exp(-14 * min(t, 1 - t))
            return _spring(sign, t), 0.344 + 0.074 * foot, 0.444 + 0.107 * foot
        m.girder(rib, 80, 0.048, enamel)
        for t in (0, 1):
            _arch_feet(m, sign, t)
        for j in range(1, 12):
            _hanger(m, sign, j)
    for j in range(-3, 4):
        x, y, z = _spring(1, 0.5 + j * 0.0773)

        def cross_beam(u):
            edge = (1 - _bow(u)) ** 3
            return ((x * (2 * u - 1), y, z - 0.036 + 0.54 * _bow(u)),
                    0.161 + 0.194 * edge, 0.157 + 0.197 * edge)
        m.girder(cross_beam, 16, 0.021, brace)


def build():
    """Return plain Python lists, using zero-based, counterclockwise triangles.

    vertices: (x, y, z, nx, ny, nz, 0xRRGGBB).
    collision_boxes: (cx, cy, cz, extent_x, extent_y, extent_z, kind).
    The last three numeric values are full lengths. The boxes approximate
    in-reach structure, not the entire steelwork high above the roadway.
    """
    m = _Mesh()
    _soffit(m)
    for side in (-1, 1):
        _walk(m, side)
        _side_rail(m, side)
        _barrier(m, side)
    _road_paint(m)
    _superstructure(m)
    return m.verts, m.tri, m.boxes

