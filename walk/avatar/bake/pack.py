import numpy as np
from scipy.interpolate import CubicSpline
from model import TAU, color, norm2, signpow, sm
from tailor import pointuv, radial


def attach(M, atlas):
    # Cotton canvas with a softly curved yoke and a lighter, abrasion-resistant base.
    offset = len(M.p)
    patterns = {}

    def place(k, uv):
        patterns[k if k >= 0 else len(M.p) + k] = np.asarray(uv).reshape(-1, 2)

    def rib(name, num, times):
        rows = len(M.p[-1]) // num
        y = np.arange(rows)[:, None] * times / rows
        u = np.abs((y % 2) - 1.0)
        v = np.cos(np.arange(num) * TAU / num)[None, :] * 0.5 + 0.5
        place(-1, pointuv(atlas, name, u + v * 0, u * 0 + v))

    def face(name, width, top, tall):
        x, y, z = M.p[-1].T
        place(-1, pointuv(atlas, name, 0.5 - x / width, (top - y) / tall))

    def belt(count):
        n = len(M.p[-1]) // count
        t = np.arange(count) * TAU / count
        u = signpow(np.cos(t), 0.507) * 0.5 + 0.5
        v = np.linspace(0, 1, n)
        a, b = np.meshgrid(u, v)
        place(-1, pointuv(atlas, "webbing", a, b))

    shell, pipe, shade, welt, tape, steel, tab = (
        0x47636A,
        0x5D7879,
        0x375461,
        0x233437,
        0x171F24,
        0xC5C5B7,
        0xE96824,
    )

    def corner(q):
        x, y = signpow(np.cos(q), 0.49), signpow(np.sin(q), 0.49)
        return x * (1 - 0.052 * y), y

    def panel(cx, cy, rx, ry, rings, n, c, tension=1):
        q = np.arange(n) * TAU / n
        x, y = corner(q)
        cloth = []
        colors = []
        for depth, r in rings:
            u, v = cx + x * r * rx, cy + y * r * ry
            fulcrum = (v.max() - v.min()) > 0
            w = (
                (
                    np.sin(70 * u + 29 * v)
                    + 0.42 * np.sin(100 * v - 22 * u)
                    + np.sin(84 * v + 15 * u)
                )
                * 0.00127
                * r
                * tension
            )
            z = depth + 0.008 * y * r**2 + w
            if cy > 1.15 and r < 0.971:
                # Fold the cloth from sewn corner to dart. Preserve a plane under the badge.
                a = np.maximum(np.abs(u) - 0.052, np.abs(v - 1.279) - 0.019)
                pressure = sm(0.0, 0.024, a)
                height = np.zeros_like(u)
                for px, py, roll, extent, amp in [
                    (0.146, 1.257, -0.65, 0.121, 0.0043),
                    (0.141, 1.238, -0.071, 0.064, 0.0025),
                    (-0.13, 1.347, 0.11, 0.093, 0.0026),
                    (-0.105, 1.306, 0.714, 0.117, 0.0042),
                    (0.108, 1.358, -0.91, 0.085, 0.0036),
                    (0.115, 1.372, -0.4, 0.071, 0.0034),
                    (-0.114, 1.241, 0.26, 0.085, 0.0039),
                    (0.03, 1.209, 0.66, 0.083, 0.0033),
                    (-0.036, 1.213, 1.357, 0.091, 0.0035),
                ]:
                    ax = (u - px) * np.cos(roll) + (v - py) * np.sin(roll)
                    ay = (
                        (v - py) * np.cos(roll)
                        - (u - px) * np.sin(roll)
                        + 0.0045 * np.sin(ax * 26 + roll)
                    )
                    width = 0.0053 + np.abs(ax) * 0.093
                    height += (
                        amp
                        * radial(ax, extent)
                        * (radial(ay - 0.006, width) - 0.55 * radial(ay + 0.007, 0.92 * width))
                    )
                z += pressure * height * sm(0.978, 0.804, r) + 0.0023 * radial(a, 0.0067) * sm(
                    0.997, 0.849, r
                )
            if cy > 1.072 and cy < 1.105 and r < 0.978:
                z += (
                    (0.00233 * np.sin(68 * u - 77 * v) + 0.00076 * np.cos(89 * v - 18 * u))
                    * 0.62
                    * sm(0.973, 0.822, r)
                )
            cloth.append(np.stack([u, v, z], 1))
            shades = (
                0.965 + 0.018 * np.sin(50 * v + 19 * u) + 0.009 * np.cos(135 * u - 249 * v)
            ) * (1 - 0.17 * sm(0.976, 0.99, 1.94 - v))
            colors.append(color(c) * shades[:, None])
        M.grid(cloth, np.array(colors), closeB=True, cap=1)
        return cloth

    main = panel(
        0,
        1.190,
        0.153,
        0.22,
        [
            (-0.063, 0.904),
            (-0.094, 0.992),
            (-0.147, 1),
            (-0.158, 0.972),
            (-0.170, 0.993),
            (-0.202, 1),
            (-0.219, 0.972),
            (-0.239, 0.923),
            (-0.245, 0.881),
            (-0.25, 0.804),
            (-0.253, 0.756),
            (-0.255, 0.696),
            (-0.256, 0.633),
            (-0.2567, 0.56),
            (-0.257, 0.488),
            (-0.2575, 0.416),
            (-0.258, 0.36),
            (-0.258, 0.31),
            (-0.258, 0.233),
            (-0.258, 0.147),
            (-0.258, 0.095),
        ],
        56,
        shell,
    )
    face("front", 0.326, 1.422, 0.282)
    M.line(main[1], 0.0036, welt, n=5, loop=True)
    M.line(main[3], 0.0076, 0x485754, n=8, loop=True)
    rib("zip", 8, 8)
    M.line(main[5], 0.0041, pipe, n=6, loop=True)
    rib("rim", 6, 8)
    M.line(main[6], 0.00128, 0x537371, n=4, loop=True)
    rib("rim", 4, 8)
    # Shoulder harness with padded webbing, piping, plastic adjusters and folded strap ends.
    for s in (-1, 1):

        def mirror(p):
            return np.array(p) * [s, 1, 1]

        web = mirror(
            [
                [0.092, 1.356, -0.124],
                [0.111, 1.422, -0.096],
                [0.12, 1.4669, -0.057],
                [0.122, 1.4835, -0.01],
                [0.128, 1.476, 0.036],
                [0.132, 1.441, 0.087],
                [0.128, 1.388, 0.122],
                [0.117, 1.327, 0.149],
                [0.116, 1.262, 0.132],
                [0.123, 1.211, 0.106],
                [0.135, 1.159, 0.105],
            ]
        )
        widths = CubicSpline(
            np.linspace(0, 1, 11),
            [0.022, 0.031, 0.031, 0.032, 0.031, 0.031, 0.030, 0.029, 0.028, 0.024, 0.018],
        )(np.linspace(0, 1, 31))
        M.line(web, widths, shade, 3, 14, [1, 0.36 * -s, 0], 0.0111, 8, 2, 0.462)
        belt(14)
        center = M.p[-1].reshape(-1, 14, 3)
        for side in (0, 7):
            M.line(center[:, side], 0.0021, 0x25373B, n=5, joint=2)
        for side in (2, 5):
            M.line(center[:, side], 0.00098, 0x587374, n=5, joint=2)
            rib("rim", 5, 4)
        runs = (center[15:28, 3] + center[15:28, 4]) * 0.5
        lead = runs - center[15:28].mean(1)
        bias = lead / np.maximum(norm2(lead), 1.0e-7)
        M.line(
            runs + bias * 0.00165,
            0.013,
            0x34454B,
            1,
            8,
            [1, -0.31 * s, 0],
            0.00182,
            8,
            2,
            0.39,
            cap=True,
        )
        belt(8)
        M.rod(
            *mirror([[0.127, 1.249, 0.146], [0.127, 1.239, 0.142]]),
            0.018,
            welt,
            n=8,
            joint=2,
            v=0.006,
            pow=0.3,
            axis=[1, 0, 0],
        )
        M.rod(
            *mirror([[0.129, 1.239, 0.146], [0.129, 1.230, 0.142]]),
            0.014,
            0x506565,
            n=8,
            joint=2,
            v=0.002,
            pow=0.3,
            axis=[1, 0, 0],
        )
        strap = mirror(
            [
                [0.131, 1.17, 0.106],
                [0.162, 1.15, 0.087],
                [0.179, 1.121, -0.003],
                [0.175, 1.1, -0.057],
                [0.158, 1.060, -0.117],
                [0.134, 1.041, -0.133],
            ]
        )
        M.line(strap, 0.014, tape, 2, 8, [0, 1, 0], 0.0021, 8, 2, 0.323)
        M.line(
            mirror([[0.133, 1.173, 0.109], [0.148, 1.156, 0.103], [0.164, 1.14, 0.079]]),
            0.015,
            0x24333A,
            2,
            n=8,
            axis=[0, 1, 0],
            v=0.003,
            tag=8,
            joint=2,
            pow=0.4,
        )
        M.ell(
            mirror([0.143, 1.164, 0.109]),
            [0.021, 0.025, 0.012],
            0x181E23,
            joint=2,
            n=10,
            m=6,
            hard=0.488,
        )
    # A stitch-out grab loop with a reinforced handle at the top.
    M.line(
        [
            [-0.064, 1.402, -0.106],
            [-0.053, 1.442, -0.119],
            [-0.021, 1.457, -0.13],
            [0.029, 1.455, -0.132],
            [0.053, 1.444, -0.12],
            [0.064, 1.4, -0.108],
        ],
        0.010,
        welt,
        sub=3,
        n=8,
        axis=[0, 0, 1],
        v=0.004,
        pow=0.44,
    )
    M.line(
        [[-0.044, 1.450, -0.124], [0.001, 1.46, -0.133], [0.037, 1.451, -0.128]],
        0.012,
        shade,
        sub=4,
        n=9,
        axis=[0, 0, 1],
        v=0.008,
        pow=0.62,
        cap=True,
    )
    for k in (7, 9):
        x, y, z = main[3][k]
        M.ell([x, y, z], [0.011, 0.011, 0.007], 0x333941, joint=17, n=9, m=5, hard=0.653)
        M.line(
            [
                [x - 0.001, y + 0.007, z],
                [x + 0.005, y + 0.015, z - 0.003],
                [x + 0.012, y + 0.018, z - 0.011],
                [x + 0.017, y + 0.012, z - 0.022],
            ],
            0.0031,
            0x8C9593,
            sub=2,
            n=5,
            tag=9,
        )
        x += 0.015
        y += 0.013
        z -= 0.02
        M.line(
            [
                [x - 0.001, y + 0.002, z],
                [x + 0.001, y + 0.005, z - 0.003],
                [x + 0.011, y + 0.001, z - 0.019],
                [x + 0.02, y - 0.011, z - 0.043],
                [x + 0.023, y - 0.022, z - 0.054],
                [x + 0.016, y - 0.019, z - 0.051],
                [x + 0.013, y - 0.005, z - 0.028],
                [x + 0.002, y - 0.002, z - 0.007],
            ],
            0.00205,
            0x6E6861,
            sub=2,
            n=5,
            loop=True,
        )
        M.rod(
            [x + 0.018, y - 0.011, z - 0.039],
            [x + 0.021, y - 0.024, z - 0.057],
            0.0059,
            0xB66937 if k == 7 else 0x424541,
            n=7,
            axis=[1, 0, 0],
            v=0.0032,
            pow=0.6,
            cap=True,
        )
    # Gusseted exterior pocket.
    pouch = panel(
        0,
        1.085,
        0.141,
        0.108,
        [
            (-0.228, 0.991),
            (-0.251, 1),
            (-0.267, 0.972),
            (-0.28, 0.947),
            (-0.291, 0.839),
            (-0.296, 0.704),
            (-0.298, 0.52),
            (-0.299, 0.39),
            (-0.3, 0.18),
        ],
        40,
        0x46666D,
    )
    face("pocket", 0.303, 1.202, 0.235)
    M.line(pouch[2], 0.00355, welt, n=5, loop=True)
    M.line(pouch[3], 0.00175, 0x506C70, n=4, loop=True)

    def zipper(t):
        x = 0.123 * np.linspace(-1.0, 1.0, 23)
        return np.stack(
            (
                x,
                1.144 + t + 0.024 * x - 0.004 * (x / 0.124) ** 4,
                -0.3 + 0.0132 * (x / 0.124) ** 2 + 0.009 * (x / 0.124) ** 6 + 0.111 * t,
            ),
            1,
        )

    M.line(zipper(-0.003), 0.0069, 0x24282C, 1, 8, [0, 1, 0], 0.0034, pow=0.422, cap=True)
    rib("zip", 8, 3)
    M.line(zipper(0.008), 0.0069, 0x385662, 1, 8, [0, 1, 0], 0.0023, pow=0.55, cap=True)
    M.line(zipper(-0.012), 0.0011, 0x5A7679, 1, 4)
    # Embroidered campus patch, curved against the upper panel.
    x, y, w, h = atlas["patch"]
    u, v = np.meshgrid(np.linspace(0, 1, 7), np.linspace(0, 1, 5), indexing="ij")
    p = (0.5 - u) * 0.1005
    q = (0.5 - v) * 0.036
    patchZ = -0.259 + 0.965 * p**2 + 0.08 * q
    M.grid(
        np.stack((p, q + 1.279, patchZ - 0.0014), 2),
        0xFFFCF0,
        tag=11,
        uv=np.stack(((x + 0.5 + u * (w - 1)) / 2048, (y + 0.5 + v * (h - 1)) / 1024), 2),
        reverse=True,
    )
    # Sacrificial base reinforcement and a recessed label flag.
    hem = panel(
        0,
        1.012,
        0.153,
        0.051,
        [
            (-0.115, 0.92),
            (-0.153, 0.99),
            (-0.255, 1),
            (-0.28, 0.971),
            (-0.299, 0.754),
            (-0.304, 0.57),
            (-0.304, 0.31),
        ],
        30,
        0x26363B,
        0.86,
    )
    M.line(
        [
            [0.143, 1.040, -0.272],
            [0.125, 1.05, -0.288],
            [0.062, 1.053, -0.301],
            [0, 1.053, -0.305],
            [-0.068, 1.053, -0.3],
            [-0.125, 1.049, -0.288],
            [-0.143, 1.042, -0.268],
        ],
        0.0013,
        0x4C6264,
        2,
        n=4,
    )
    M.rod(
        [0.117, 1.066, -0.293],
        [0.117, 1.027, -0.294],
        0.0066,
        tab,
        n=8,
        axis=[1, 0, 0],
        v=0.002,
        pow=0.35,
        cap=True,
    )
    # The key loop moves on its own pivot.
    x, y, z = -0.096, 1.141, -0.295
    M.rig[18] = [x, y, z]
    M.ell([x, y, z], [0.009, 0.0056, 0.0043], steel, n=8, m=5, tag=9)
    M.ring([x, y - 0.006, z - 0.005], 0.0066, 0.0014, 0xB3B2A5, n=13, k=5, axis=2, joint=18, tag=9)
    M.line(
        [
            [x - 0.003, y - 0.011, z - 0.005],
            [x - 0.008, y - 0.024, z - 0.011],
            [x - 0.011, y - 0.049, z - 0.020],
            [x - 0.008, y - 0.065, z - 0.021],
            [x - 0.003, y - 0.067, z - 0.022],
            [x + 0.001, y - 0.052, z - 0.021],
            [x + 0.001, y - 0.024, z - 0.011],
            [x + 0.003, y - 0.012, z - 0.005],
        ],
        0.0017,
        0xF48738,
        sub=2,
        n=5,
        joint=18,
    )
    M.rod(
        [x - 0.005, y - 0.059, z - 0.021],
        [x - 0.007, y - 0.078, z - 0.022],
        0.006,
        tab,
        n=8,
        joint=18,
        axis=[1, 0, 0],
        pow=0.512,
        v=0.003,
        cap=True,
    )
    # Side bottle sleeve. The cup rim and brushed lid catch sunlight from above.
    x, z = 0.146, -0.168
    n = 23
    q = np.arange(n) * TAU / n

    def cylinder(rings, c, tag=8):
        return M.grid(
            [
                np.stack((x + r * np.cos(q), h + np.zeros(n), z + r * np.sin(q)), 1)
                for h, r in rings
            ],
            c,
            closeB=True,
            cap=1,
            tag=tag,
        )

    cylinder(
        [
            (1.016, 0.025),
            (1.022, 0.033),
            (1.214, 0.032),
            (1.223, 0.031),
            (1.224, 0.026),
            (1.229, 0.025),
        ],
        0xCCCDBE,
        tag=9,
    )
    cylinder(
        [
            (1.222, 0.030),
            (1.225, 0.033),
            (1.23, 0.034),
            (1.253, 0.034),
            (1.257, 0.033),
            (1.259, 0.028),
        ],
        0x263D43,
    )
    M.ring([x, 1.23, z], 0.034, 0.00184, steel, axis=1, tag=9)
    cylinder(
        [(1.01, 0.026), (1.025, 0.041), (1.046, 0.04), (1.136, 0.037), (1.150, 0.035)], 0x2A4248
    )
    M.ring([x, 1.147, z], 0.036, 0.005, welt, axis=1)

    # Lock the weave to the rest position of the various panels.
    ax, ay, w, h = atlas["canvas"]
    for k in range(offset, len(M.p)):
        if M.k[k][0] != 8:
            continue
        p = M.p[k]
        M.u[k] = pointuv(
            atlas, "canvas", 0.5 - p[:, 0] * 2.22 + p[:, 2] * 0.118, 0.5 - (p[:, 1] - 1.228) * 1.56
        )
    for k, uv in patterns.items():
        M.u[k] = uv
    # Rounded graphite eyeglasses with an adjustable bridge and thin temples.
    M.grp = 4
    rim = 0x444443
    lug = 0x6E6960
    for s in [-1, 1]:

        def mirror(p):
            return np.asarray(p) * [s, 1, 1]

        t = np.arange(32) * TAU / 32
        x = 0.034 + 0.027 * signpow(np.cos(t), 0.826)
        y = 1.636 + 0.0182 * signpow(np.sin(t), 0.834) + 0.00133 * np.cos(t)
        z = 0.158 - 0.00591 * np.cos(t) + 0.0013 * np.sin(t)
        M.line(np.stack([x * s, y, z], 1), 0.00136, rim, n=6, loop=True, tag=9)
        M.line(
            mirror(
                [
                    [0.059, 1.645, 0.153],
                    [0.065, 1.645, 0.15],
                    [0.071, 1.642, 0.122],
                    [0.078, 1.635, 0.069],
                    [0.079, 1.627, 0.025],
                    [0.078, 1.61, 0.013],
                ]
            ),
            0.00177,
            rim,
            n=6,
            sub=2,
            tag=9,
        )
        M.ell(mirror([0.064, 1.645, 0.15]), [0.002, 0.0021, 0.0048], lug, tag=9, n=7, m=4)
        M.line(
            mirror([[0.011, 1.642, 0.16], [0.0079, 1.638, 0.155], [0.0091, 1.635, 0.151]]),
            0.00088,
            lug,
            n=5,
            sub=2,
            tag=9,
        )
        M.ell(mirror([0.01, 1.633, 0.15]), [0.0015, 0.0042, 0.0021], 0xB5A897, tag=9, n=7, m=4)
    M.line(
        [[-0.01, 1.645, 0.163], [0, 1.647, 0.165], [0.01, 1.645, 0.163]],
        0.00139,
        rim,
        n=6,
        sub=3,
        tag=9,
    )
