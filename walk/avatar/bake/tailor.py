"""Weave maps, seam relief, fine-scale occlusion and flyaway hair."""

import math
import numpy as np
from PIL import Image
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.interpolate import CubicSpline
from embreex.rtcore_scene import EmbreeScene
from embreex.mesh_construction import TriangleMesh
from model import PI, TAU, mat, norm, norm2, normal, sat, sm
from scipy.ndimage import gaussian_filter, distance_transform_edt
from scipy.spatial import cKDTree


def path_points(o):
    tri = np.asarray(o["tri"])
    edges = tri[:, [0, 1, 1, 2, 2, 0]].reshape(-1, 2)
    e, n = np.unique(np.sort(edges, 1), axis=0, return_counts=True)
    b = e[n == 1]
    adjacency = {}
    for i, j in b:
        adjacency.setdefault(i, []).append(j)
        adjacency.setdefault(j, []).append(i)
    seen = set()
    curves = []
    for v in adjacency:
        if v in seen:
            continue
        line = [v]
        seen.add(v)
        while True:
            choices = [x for x in adjacency[line[-1]] if x not in seen]
            if not choices:
                break
            line.append(choices[0])
            seen.add(choices[0])
        if len(line) > 4:
            curves.append(line)
    return sorted(curves, key=lambda a: -len(a))


def radial(distance, width):
    return np.exp(-((distance / width) ** 2))


def softnoise(gr, shape, size):
    a = gaussian_filter(gr.normal(0, 1, shape), size)
    return a / max(1.0e-5, a.std())


def gather(x, y, z):
    # Cotton draping over the trapezius and pulling from under each arm.
    a = np.abs(x)
    side = sm(0.103, 0.191, a)
    cuff = sm(0.218, 0.25, a)
    back = sm(0.03, -0.046, z)
    point = (a - 0.13) + 0.06 * z
    e = 1.437 - y
    across = e + 0.18 * point
    sleeve = (y - 1.257) + 0.79 * (a - 0.283) + 0.077 * z
    folds = np.zeros_like(x)
    for shift, width, angle, amount in [
        (0.01, 0.012, 0.38, 0.78),
        (0.082, 0.014, -0.55, 0.89),
        (0.147, 0.018, -0.86, 1.25),
        (0.205, 0.013, -1.05, 0.52),
        (0.288, 0.017, 0.19, 0.68),
    ]:
        val = across + angle * point - shift + np.sin(point * 54 + y * 37 + x * 21) * 0.004
        folds += (
            amount
            * (radial(val, width) - 0.71 * radial(val - 0.014, width * 1.14))
            * (1 - cuff)
            * sm(0.038, 0.125, a)
        )
    for shift, width, angle, amount in [
        (0.049, 0.012, -0.18, 0.45),
        (0.077, 0.009, -0.66, 0.94),
        (0.119, 0.01, 0.28, 1.13),
        (0.157, 0.017, -0.53, 0.98),
    ]:
        val = sleeve + angle * (a - 0.271) - shift + 0.008 * np.sin(34 * z + 7 * x)
        folds += (
            amount
            * (radial(val, width) - 0.84 * radial(val - 0.012, width * 1.35))
            * sm(0.162, 0.266, a)
        )
    folds += (
        (
            radial(y - 1.325 - 1.27 * point + 0.12 * np.sin(z * 10), 0.01)
            - 0.62 * radial(y - 1.341 - 1.31 * point + 0.12 * np.sin(z * 10), 0.014)
        )
        * side
        * back
    )
    folds += (
        (
            0.76 * np.sin(y * 131 + z * 21 + np.sin(x * 21) * 2.52)
            + 0.37 * np.cos(y * 203 + z * 57 + x * 31)
        )
        * 0.4
        + 1.22 * radial(y - 0.925 - 0.011 * np.sin(x * 44), 0.011)
    ) * sm(1.103, 0.954, y)
    return folds * sm(0.85, 0.922, y)


def sculpt(o):
    v = o["pos"]
    n = normal(v, o["tri"])
    x, y, z = v.T
    fold = gather(x, y, z)
    wav = 0.00398 * fold + 0.00137 * np.sin(x * 120 + z * 43 + np.sin(y * 33 + 2 * x) * 1.48)
    v += n * (wav * sm(1.494, 1.39, y) * (o["kind"] == 2))[:, None]
    # Neck binding and folded sleeve hems.
    for c in path_points(o):
        vc = v[c]
        mid = vc.mean(0)
        if mid[1] < 1.175:
            continue
        d, _ = cKDTree(vc).query(v)
        d = np.where(mid[1] > 1.4, d, d * 0.91)
        delta = 0.00135 * radial(d - 0.009, 0.005) - 0.0008 * radial(d - 0.019, 0.006)
        v += delta[:, None] * n


def garment_grid(o, s, portrait=False):
    p = o["pos"]
    n = normal(p, o["tri"])
    W, H = (378, 478) if portrait else (s, s)
    pix = np.zeros((H, W, 3), float)
    axis = np.zeros_like(pix)
    uv = o["uv"] * [1, -1] + [0, 1]
    if portrait:
        uv = (uv - [0.688, 0.225]) / [0.312, 0.446]
    uv *= np.array([W - 1, H - 1])
    for f, ids in zip(o["tri"], o["coord"]):
        if portrait:
            if (
                p[f, 1].min() <= 1.445
                or o["uv"][ids, 0].min() <= 0.69
                or o["uv"][ids, 1].min() <= 0.331
                or o["uv"][ids, 1].max() >= 0.77
            ):
                continue
        elif o["kind"][f[0]] != 2:
            continue
        a, b, c = uv[ids]
        x0 = max(0, int(min(a[0], b[0], c[0])))
        y0 = max(0, int(min(a[1], b[1], c[1])))
        x1 = min(W, int(max(a[0], b[0], c[0])) + 2)
        y1 = min(H, int(max(a[1], b[1], c[1])) + 2)
        Y, X = np.mgrid[y0:y1, x0:x1]
        t = b - a
        r = c - a
        det = t[0] * r[1] - t[1] * r[0]
        if abs(det) < 1e-4:
            continue
        dx, dz = X - a[0], Y - a[1]
        q = (dx * r[1] - dz * r[0]) / det
        l = (t[0] * dz - t[1] * dx) / det
        sel = (q >= -0.0001) & (l >= -0.0001) & (l + q <= 1.0001)
        if not np.any(sel):
            continue
        weights = np.column_stack((1 - l[sel] - q[sel], q[sel], l[sel]))
        pix[Y[sel], X[sel]] = weights @ p[f]
        axis[Y[sel], X[sel]] = weights @ n[f]
    return pix, norm(axis)


def portrait(face, o):
    # Work in face space, so colours cross the UV seams along the cheeks
    # and stop at the actual hairline and neckline.
    P, N = garment_grid(o, None, True)
    valid = P[:, :, 1] > 1.445
    x, y, z = P[valid].T
    a = np.abs(x)
    front = sm(0.072, 0.124, z)
    rgb = np.asarray(face, dtype="f8")
    gr = np.random.default_rng(12)
    hair = 1.555 + 0.017 * sm(0.015, 0.067, a) + 0.00148 * np.sin(x * 351.0)
    back = sm(0.049, 0.002, z) * sm(0.124, 0.074, a)
    taper = sm(0.027, -0.0005, hair - y) * back * sm(1.617, 1.571, y)
    shade = 0.985 + 0.041 * sm(-0.52, 0.6, N[valid, 1])
    cheek = radial(a - 0.044, 0.023) * radial(y - 1.604, 0.024)
    lips = radial(a, 0.028) * radial(y - 1.562, 0.008)
    eye = radial(a - 0.031, 0.018) * radial(y - 1.637, 0.012)
    shadow = radial(a - 0.031, 0.022) * radial(y - 1.643, 0.018)
    chin = radial(a, 0.057) * radial(y - 1.539, 0.019)
    brow = radial(y - 1.696 + 0.026 * (a / 0.056) ** 2, 0.016) * sm(0.073, 0.058, a)
    shade *= 1 + front * (
        0.038 * cheek - 0.028 * chin - 0.037 * eye - 0.075 * shadow - 0.084 * brow
    )
    shade *= 1 - 0.26 * radial(y - 1.484, 0.011) * sm(0.074, 0.035, z)
    rgb[valid] *= shade[:, None]
    rgb[valid] += np.outer(front * cheek, [7.6, 0.36, 0.23])
    rgb[valid] += np.outer(front * lips, [3.0, -3.2, -1.4])
    rgb[valid] += np.outer((front * chin), [-4.0, -1.85, 0.84])
    grain = gr.normal(0, 2.6, (478, 378))
    grain += 1.2 * softnoise(gr, (478, 378), 0.95)
    grain += 1.6 * softnoise(gr, (478, 378), 3.43)
    rgb[valid] += grain[valid, None]
    trim = np.clip(0.61 * taper + gr.normal(0, 0.076, size=len(y)) * taper**0.53, 0, 0.92)
    rgb[valid] = rgb[valid] * (1 - trim[:, None]) + np.outer(trim, [28.0, 24.0, 24.0])
    # Two-pixel gutters preserve lighting down to the second mip.
    d, ids = distance_transform_edt(~valid, return_indices=True)
    fill = (d <= 2.3) & (~valid)
    rgb[fill] = rgb[ids[0, fill], ids[1, fill]]
    return Image.fromarray(np.clip(rgb, 0, 255).astype("u1"))


def texture_ao(model, p, n):
    xyz, _, t, k, _, _, _ = model.collect()
    group = (
        (k[t[:, 0]] == 8)
        | (k[t[:, 0]] == 9)
        | (k[t[:, 0]] == 11)
        | (k[t[:, 0]] == 1)
        | (k[t[:, 0]] == 2)
    )
    scene = EmbreeScene()
    mesh = TriangleMesh(scene, xyz.astype("f4"), t[group].astype("i4"))
    ao = np.ones(len(p))
    count = 36
    for start in range(0, len(p), 2304):
        x = p[start : start + 2304]
        d = n[start : start + 2304]
        tang = norm(np.cross(d, [0.176, 0.333, 0.866]))
        cross = np.cross(d, tang)
        a = np.arange(count)[None, :]
        z = np.sqrt((a + 0.5) / count)
        r = np.sqrt(1 - z * z)
        ph = TAU * ((a * 0.61803398875 + x @ np.array([[254.37], [380.35], [142.27]])) % 1)
        dirs = (
            (r * np.cos(ph))[:, :, None] * tang[:, None, :]
            + (r * np.sin(ph))[:, :, None] * cross[:, None, :]
            + z[:, :, None] * d[:, None, :]
        )
        origin = x[:, None, :] + d[:, None, :] * 0.00038 + dirs * 0.00018
        hit = scene.run(
            origin.reshape(-1, 3).astype("f4"), dirs.reshape(-1, 3).astype("f4"), output=1
        )
        dist = np.minimum(1.0, hit["tfar"].reshape(len(x), count))
        sky = 0.83 + 0.50 * dirs[:, :, 1]
        occlusion = (np.exp(-dist / 0.061) * sky).sum(1) / sky.sum(1)
        ao[start : start + len(x)] = np.maximum(0.5, 1.0 - 0.56 * occlusion)
    return ao


def dress(A, atlas, M, o):
    xx, yy, s, _ = atlas[o["name"]]
    pix, axis = garment_grid(o, s)
    used = pix[:, :, 1] > 0.81
    gr = np.random.default_rng(638)
    p = pix[used]
    n = axis[used]
    x, y, z = p.T
    print("Fabric pixels", len(x))
    ao = texture_ao(M, p, n)
    img = np.asarray(A.crop((xx, yy, xx + s, yy + s)).convert("RGB")).astype(float)
    relief = gather(x, y, z)
    tone = 1.02 + 0.099 * relief
    tone += 0.019 * np.sin(y * 158 + 0.42 * np.sin(x * 91) + z * 47) * sm(1.39, 1.177, y)
    # Tiny compressed ridges along both shoulder straps.
    ridge = np.abs(x) - 0.118 - (1.465 - y) * 0.027
    force = sm(1.221, 1.396, y) * sm(1.523, 1.460, y)
    tone -= 0.175 * force * radial(ridge, 0.036)
    tone += force * (
        0.073 * radial(np.abs(ridge) - 0.043, 0.009) - 0.082 * radial(np.abs(ridge) - 0.053, 0.008)
    )
    # Armhole seam and its rolled stitching.
    u = (np.abs(x) - 0.177) + (y - 1.435) * 0.081 + 0.00188 * np.sin(z * 41 + y * 11)
    seam = sm(1.258, 1.349, y) * sm(0.118, 0.072, abs(z))
    tone += seam * (0.069 * radial(abs(u) - 0.005, 0.0027) - 0.172 * radial(u, 0.00188))
    # Binding follows the exact topological loops, so the rows align after skinning.
    for c in path_points(o):
        coarse = o["pos"][c]
        high = coarse.mean(0)[1]
        if high < 0.891:
            continue
        k = np.arange(len(c) + 1)
        spline = CubicSpline(k, np.vstack([coarse, coarse[:1]]), bc_type="periodic")
        t = np.linspace(0, len(c), len(c) * 14, endpoint=False)
        curve = spline(t)
        total = np.cumsum(norm2(np.diff(curve, axis=0)).ravel())
        dist, which = cKDTree(curve).query(p)
        u = np.r_[0.0, total][which]
        cx = 0.016 if high > 1.44 else 0.012
        rib = (0.935 + 0.044 * np.cos(2121 * u)) if high > 1.44 else 1.0
        tone *= 1.0 + (rib - 1.0) * sm(cx, cx - 0.003, dist)
        tone += 0.078 * radial(dist - 0.0054, 0.0032) - 0.161 * radial(dist - cx, 0.00196)
        thread = 0.037 + 0.084 * (np.mod(u * 247, 1.0) < 0.73)
        tone += thread * radial(dist - cx + 0.00283, 0.0014) - 0.052 * radial(
            dist - cx - 0.0028, 0.00195
        )
        if high < 1.4:
            tone += 0.049 * radial(dist - 0.019, 0.0022) - 0.091 * radial(dist - 0.021, 0.0015)
    # Low-contrast woven grain and irregular yarn dye.
    u, v = np.nonzero(used)
    yarn = 0.017 * np.sin(2.72 * u + np.sin(v * 0.057 + u * 0.251)) + 0.014 * (
        np.mod(u + v, 2) - 0.5
    )
    variation = 0.0085 * softnoise(gr, (s, s), 3.0)[used] + 0.011 * gr.normal(size=len(u))
    texture = img[used]
    texture *= ((yarn + variation + tone) * np.clip(ao + 0.027, 0.52, 1))[:, None]
    texture *= np.array([1.026, 1.015, 0.997])
    img[used] = texture
    # Extend across two pixels of UV gutter for oblique viewing.
    d, ix = distance_transform_edt(~used, return_indices=True)
    fringe = (d <= 2.25) & (~used)
    img[fringe] = img[ix[0, fringe], ix[1, fringe]]
    A.paste(Image.fromarray(np.clip(img, 0, 255).astype("u1")), (xx, yy))


def pointuv(atlas, name, a, b):
    x, y, w, h = atlas[name]
    return np.stack(((x + 0.5 + sat(a) * (w - 1)) / 2048, (y + 0.5 + sat(b) * (h - 1)) / 1024), -1)


def maps(tile):
    gr = np.random.default_rng(97)

    def layout(w, h):
        j, i = np.mgrid[:h, :w]
        return i, j, i / (w - 1), j / (h - 1)

    def base(i, j):
        noise = 0.021 * softnoise(gr, i.shape, 5.1) + 0.026 * softnoise(gr, i.shape, 1.21)
        weave = 0.043 * np.cos(2.97 * i + 0.12 * j) * np.sin(2.71 * j) + 0.024 * np.cos(
            i * 1.87 + j * 1.769
        )
        return 217 * (1.0 + noise + weave) + gr.normal(0, 10, i.shape)

    def bake(key, x, y, gray):
        tile(key, x, y, Image.fromarray(np.clip(gray, 37, 255).astype("u1")).convert("RGB"))

    def pull(a, rise, folds):
        for u, v, roll, extent, amp, stretch in folds:
            xx = u * math.cos(roll) + v * math.sin(roll)
            yy = v * math.cos(roll) - u * math.sin(roll)
            yy += rise * 0.0011 + 0.0045 * np.sin(xx * 26 + roll)
            width = 0.004 + np.abs(xx) * 0.078
            a += (
                (radial(yy + 0.004, width) * 0.58 - radial(yy - 0.006, width * 0.881))
                * amp
                * radial((xx / stretch), extent)
            )
        return a

    # Large panel under the embroidered patch. Dart folds converge at stitched edges.
    i, j, u, v = layout(432, 390)
    x = (0.5 - u) * 0.326
    y = 1.422 - v * 0.282
    warp = softnoise(gr, i.shape, 9.2)
    front = base(i, j)
    front = pull(
        front,
        warp,
        [
            (x - 0.146, y - 1.257, -0.65, 0.119, 54, 1.05),
            (x - 0.141, y - 1.238, -0.071, 0.093, 51, 0.71),
            (x + 0.13, y - 1.347, 0.11, 0.123, 37, 0.83),
            (x + 0.105, y - 1.306, 0.714, 0.181, 43, 0.64),
            (x - 0.108, y - 1.358, -0.91, 0.092, 48, 0.95),
            (x - 0.115, y - 1.372, -0.4, 0.061, 55, 1.09),
            (x + 0.114, y - 1.241, 0.26, 0.077, 51, 1.15),
            (x - 0.03, y - 1.209, 0.66, 0.084, 43, 0.84),
            (x + 0.036, y - 1.213, 1.357, 0.104, 35, 0.77),
        ],
    )
    front -= 13 * radial(y - 1.273, 0.12)
    arc = (abs(x / 0.137) ** 3.83 + abs((y - 1.19) / 0.198) ** 3.83) ** (1 / 3.83)
    front += 19 * radial(arc - 0.928, 0.037) - 51 * radial(arc - 0.953, 0.012)
    front += radial(arc - 0.967, 0.008) * np.where(
        np.mod((x * 1.6 + y * 1.11) * 243, 1) < 0.64, 54, -74
    )
    # The patch presses into padded fabric. Leave a small perimeter of dark thread.
    dist = np.maximum(np.abs(x) - 0.05034, np.abs(y - 1.279) - 0.0181)
    front -= 48 * radial(dist - 0.00054, 0.0036)
    front += 16 * radial(dist - 0.005, 0.004)
    # Pocket attachment seam shadows the broad panel.
    depth = y - (1.181 - 0.034 * (x / 0.145) ** 4)
    front -= 49 * radial(depth, 0.015)
    front -= 26 * radial(depth - 0.0014, 0.004)
    bake("front", 1584, 622, front)
    # Soft pocket and slit zipper with stitched lips.
    i, j, u, v = layout(344, 176)
    x = (0.5 - u) * 0.303
    y = 1.202 - v * 0.235
    p = base(i, j)
    p = pull(
        p,
        softnoise(gr, i.shape, 8.0),
        [
            (x - 0.092, y - 1.079, -1.1, 0.057, 69, 0.86),
            (x + 0.112, y - 1.122, 0.91, 0.071, 71, 0.92),
            (x - 0.071, y - 1.133, 0.531, 0.086, 49, 0.748),
            (x + 0.071, y - 1.059, 0.221, 0.048, 61, 1.14),
            (x + 0.015, y - 1.136, 1.17, 0.044, 35, 1.0),
        ],
    )
    dz = y - 1.144 + 0.004 * x + 0.002 * np.sin(x * 33)
    p -= 84 * radial(dz, 0.0068)
    p += 11 * radial(dz - 0.011, 0.009)
    p -= 36 * radial(dz + 0.011, 0.00163)
    p += np.where((i % 5) < 3, 33, -33) * radial(dz + 0.015, 0.00083)
    d = y - 1.054 + 0.0055 * (x / 0.13) ** 3
    p -= 33 * radial(d, 0.005)
    p += np.where((i % 7) < 5, 27, -31) * radial(d - 0.006, 0.00122)
    bake("pocket", 418, 839, p)
    # Shoulder strap texture. Dense nylon weave and two offset lockstitch rows.
    i, j, u, v = layout(160, 491)
    q = base(i, j) * 0.92
    q += 8.4 * np.cos(i * 1.09) + 10 * np.sin(j * 1.55)
    for off in [0.095, 0.161, 0.835, 0.905]:
        q -= 55 * radial(u - off, 0.015)
        q += radial(u - off - 0.013, 0.009) * np.where(j % 6 < 4, 60, -23)
        q += radial(u - off + 0.018, 0.014) * 24
    q -= 27 * radial(abs(u - 0.5) - 0.457, 0.025)
    q -= 35 * radial(v - 0.058, 0.011)
    q += 28 * radial(v - 0.063, 0.005)
    q += 19 * radial(v - 0.314 + 0.037 * np.cos(2.51 * u + 0.44), 0.012)
    q -= 21 * radial(v - 0.289 + 0.026 * np.cos(3.64 * u + 0.43), 0.015)
    bake("webbing", 1255, 185, q)
    # Seam-bound canvas grain and a zipper repeating around the long centre line.
    i, j, u, v = layout(232, 172)
    bake("canvas", 779, 839, base(i, j) * 1.034)
    i, j, u, v = layout(203, 65)
    q = base(i, j) * 0.59 + 72 * radial(v - 0.48, 0.186)
    q += np.where((i + ((v < 0.5) * 3)) % 6 < 3, 43, -57) * radial(v - 0.5, 0.241)
    bake("zip", 1021, 839, q)
    i, j, u, v = layout(203, 46)
    q = base(i, j) * 0.78
    q += 36 * np.sin(v * PI) + 24 * np.sin(v * PI * 7)
    q += np.where((i % 7) < 5, 47, -34) * radial(v - 0.5, 0.052)
    bake("rim", 1021, 969, q)


def hair_positions(v):
    x, y, z = v.T
    area = sm(1.605, 1.565, y) * sm(0.022, -0.019, z)
    fringe = sm(0.091, 0.124, z) * sm(1.753, 1.713, y)
    v[:, 1] -= (0.0091 + 0.0019 * np.sin(97.0 * x) + 0.0016 * np.sin(283 * x - 7 * y)) * fringe
    v[:, 2] += 0.00225 * fringe
    v[:, 1] += area * (0.010 - 0.012 * sm(0.002, 0.039, np.abs(x)) + 0.00136 * np.sin(x * 485.0))
    return v


def cloak(o, M):
    v = o["pos"]
    N = normal(v, o["tri"])
    for c in path_points(o):
        v0 = v[c]
        a = v0.mean(0)
        if a[1] < 0.89:
            continue
        if abs(a[0]) > 0.175:
            direction = mat([-np.sign(a[0]), 1.29, 0.0])
        else:
            direction = mat([0, 1 if a[1] < 1 else -1, 0])
        edge = v0 + N[c] * 0.00049
        weights = np.zeros((len(c), 20))
        weights[:, :17] = o["skin"][c]

        def stitch(t, r, C, num):
            p = edge + norm(direction) * t
            M.line(p, r, C, n=num, joint=np.repeat(weights, num, axis=0), tag=2, loop=True)

        if a[1] > 1.4:
            # A slightly proud rolled collar.
            stitch(0.0024, 0.00116, 0xD8D6C8, 5)
        else:
            stitch(0.0, 0.00133, 0xCECDBC, 5)


def flyaways(M, core, hair, atlas):
    # Follow the fitted hair cap rather than adding straight parallel wisps.
    gr = np.random.default_rng(62)
    hp = hair_positions(hair["pos"].copy())
    ht = hair["tri"]
    e = ht[:, [0, 1, 1, 2, 2, 0]].reshape(-1, 2)
    graph = coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(len(hp),) * 2)
    _, component = connected_components(graph, directed=False)
    is_shell = component == np.argmax(np.bincount(component))
    ts = ht[is_shell[ht[:, 0]]]
    scalp = EmbreeScene()
    hs = TriangleMesh(scalp, hp.astype("f4"), ts.astype("i4"))
    neck = EmbreeScene()
    ns = TriangleMesh(neck, core["pos"].astype("f4"), core["tri"].astype("i4"))

    def cast(scene, origins, dirs):
        ray = scene.run(
            np.ascontiguousarray(origins.reshape(-1, 3), dtype="f4"),
            np.ascontiguousarray(dirs.reshape(-1, 3), dtype="f4"),
            output=1,
        )
        return ray["tfar"].reshape(origins.shape[:-1])

    def strands(samples, normals, radii, tone):
        m, k, _ = samples.shape
        t = np.linspace(0.0, 1.0, k)[None, :, None]
        diff = np.gradient(samples, axis=1)
        X = norm(np.cross(diff, normals))
        shift = X * radii[:, :, None]
        xyz = np.stack((samples - shift, samples + shift), 2)
        I = np.arange(m)[:, None] * k * 2 + 2 * np.arange(k - 1)[None, :]
        triangles = np.stack([I, I + 2, I + 3, I, I + 3, I + 1], 2).reshape(-1, 3)
        c = np.stack((tone * 0.964, tone * 1.04), 2).reshape(-1, 3)
        S = np.stack((norm(normals - X * 0.283), norm(normals + X * 0.257)), 2).reshape(-1, 3)
        M.add(xyz.reshape(-1, 3), triangles, c, joint=4, tag=4, n=S)

    # Small locks at the crown and along the part. Cast back onto the scalp.
    center = np.array([0.0, 1.657, 0.032])
    scale = np.array([0.085, 0.116, 0.108])
    select = is_shell & (hp[:, 1] > 1.639)
    ray = norm((hp[gr.choice(np.where(select)[0], 177)] - center) / scale)
    whorl = norm(np.array([0.157, 0.503, -0.847]))
    k = 5
    t = np.linspace(0, 1, k)[None, :, None]
    down = mat([0, -0.62, -0.05])
    tangent = norm(
        np.sum(ray * whorl, 1)[:, None] * ray - whorl + np.cross(whorl, ray) * 0.265 + down * 0.329
    )
    angle = gr.uniform(0.157, 0.533, size=(len(ray), 1, 1))
    paths = norm(np.cos(t * angle) * ray[:, None, :] + np.sin(t * angle) * tangent[:, None, :])
    outward = norm(paths * scale)
    origins = center + outward * 0.25
    hit = cast(scalp, origins, -outward)
    valid = (hit < 0.24).all(1)
    radius = 0.25 - hit[valid]
    layer = gr.uniform(0.00045, 0.00228, size=(len(radius), 1, 1)) * np.sin(t * PI) ** 1.2
    depth = center + outward[valid] * (radius[:, :, None] + layer - 0.00044 + 0.00052 * t)
    good = depth[:, :, 1].min(1) > 1.613
    depth = depth[good]
    normals = norm(paths[valid][good] / scale)
    r = (
        (0.24 + np.sin(t * PI) ** 0.7)
        * (1 - 0.61 * t)
        * gr.uniform(0.00016, 0.00064, (len(depth), 1, 1))
    )
    tone = (
        (0.773 + 0.328 * np.sin(t * PI))
        * gr.uniform(36, 55, (len(depth), 1, 1))
        * np.array([1.03, 0.954, 0.893])
    )
    strands(depth, normals, r[:, :, 0], tone)
    # Individual fine locks turn along the edge at the forehead. The first
    # point is embedded 0.9 mm in the hair. The tips follow the underlying skin.
    edge = hp[path_points(hair)[0]]
    edge = np.vstack([edge[3::-1], edge[:65:-1]])
    fringe = CubicSpline(edge[:, 0], edge[:, 1:])
    k = 5
    t = np.linspace(0, 1, k)[None, :]
    x0 = gr.uniform(-0.044, 0.0468, (225, 1))
    flow = (
        0.0047 * np.tanh((0.025 - x0) * 174.0)
        + 0.0035 * np.sin(x0 * 171.0)
        + gr.normal(0, 0.0013, x0.shape)
    )
    length = gr.uniform(0.0021, 0.0128, x0.shape) * (
        0.811 + 0.27 * np.cos(137 * x0 - 0.51) + 0.23 * np.sin(211 * x0)
    )
    x = x0 - t * flow
    y = fringe(x0)[:, :, 0] + 0.0072 - t * (length + 0.0072)
    src = np.stack((x, y, np.full_like(y, 0.19)), 2)
    toward = np.zeros_like(src)
    toward[:, :, 2] = -1
    a = cast(scalp, src, toward)
    b = cast(neck, src, toward)
    keep = (b < 0.097).all(1) & (a[:, 0] < 0.094)
    z = 0.19 - np.minimum(b, np.where(a < 0.1, a, b))
    ridge = np.sin(PI * t) ** 1.27 * gr.uniform(0.0006, 0.0032, x0.shape)
    z += ridge + 0.00031 - 0.00125 * (1.0 - t) ** 9
    p = np.stack((x, y, z), 2)[keep]
    tilt = norm(p - np.array([0.0, 1.637, 0.036]))
    r = gr.uniform(0.00022, 0.00075, len(p))[:, None] * (1.03 - t) ** 0.81
    tint = gr.uniform(35, 68, (len(p), 1)) * (0.83 + 0.73 * t)
    strands(p, tilt, r, tint[:, :, None] * [1.0, 0.96, 0.931])
    # Nape taper follows the actual skinned neck, ending in staggered, finer points.
    boundary = path_points(hair)[0]
    outer = hp[boundary[28:43]]
    s = CubicSpline(np.arange(len(outer)), outer)
    n = 141
    k = 4
    t = np.linspace(0.0, 1.0, k)[None, :, None]
    start = gr.uniform(0.1, 13.8, n)[:, None]
    curve = s(start + gr.normal(0.0, 0.142, (n, 1)) * t[0, :, 0])
    h = curve[:, :, 1:]
    hh = (
        curve[:, :, 1]
        + 0.0031
        - (gr.uniform(0.0045, 0.0076, (n, 1)) * (1.0 + 0.07 * np.sin(start * 10))) * t[0, :, 0]
    )
    local = np.zeros_like(curve)
    local[:, :, 1] = hh
    local[:, :, 2] = 0.036
    curve[:, :, 1] = hh
    dirs = norm(curve - local)
    origins = local + dirs * 0.141
    depth = cast(neck, origins, -dirs)
    valid = (depth < 0.134).all(1)
    r = 0.141 - depth[valid]
    hairR = norm2(curve - local)[:, :, 0][valid]
    outward = dirs[valid]
    trig = norm(outward + [0, -0.247, 0])
    pos = local[valid] + outward * (
        np.maximum(r, hairR * (1 - t[0, :, 0] * 0.06))[:, :, None] + 0.00013 + 0.00042 * t
    )
    radius = gr.uniform(0.00026, 0.00068, (len(pos), 1, 1)) * (1.0 - 0.958 * t)
    tone = (0.63 + 1.18 * t) * gr.uniform(36, 71, (len(pos), 1, 1)) * np.array([1.05, 0.929, 0.877])
    strands(pos, trig, radius[:, :, 0], tone)
