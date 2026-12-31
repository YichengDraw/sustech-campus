import io
import os
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
import make as m
from model import Model, mat, norm, normal, sm
import tailor

parts, J = m.person()
# Curve all five fingertips around the 38 mm grip, including the opposing thumb.
import json

weights = json.load(open(m.base / "default_weights.mhw"))["weights"]
for s, side in [(1, ".L"), (-1, ".R")]:
    x = norm(mat([0.265, -0.302 * s, -0.552 * s]))
    y = norm(np.cross([0.471 * s, -0.538, 0.793], x))
    z = np.cross(x, y)
    basis = np.stack([x, y, z]).T
    for t in range(1, 6):
        for j in range(3):
            ix, w = np.array(weights["finger%d-%d%s" % (t, j + 1, side)]).T
            loc = mat(
                ([4, -1, 6], [13, 4, 16], [24, 13, 41])[j]
                if t == 1
                else ([0, -3, 4], [0, -12, 5], [0, -25, 0])[j]
            )
            if t == 3 and j == 2:
                loc[1] += 5
            if t == 5:
                loc[2] += 2
            parts[0]["grip"][ix.astype(int)] += w[:, None] * ((loc * [s, 1, 1] @ basis.T) * 0.001)
print(J.round(4))
print("Clothing, hair, skin and eyes:")
for o in parts:
    print(o["name"], o["mat"])
    assert "CC0" in o["z"].read(o["mat"]).decode("utf-8-sig")
# Two centimeters of give in the shirt bottom and across the hips.
shirt = parts[1]
v = shirt["pos"]
a = v[shirt["tri"]].mean(1)
u = shirt["uv"][shirt["coord"]].mean(1)
for sel in [(a[:, 1] > 1.13) & (a[:, 2] > 0.11), (a[:, 1] > 1.24) & (a[:, 2] < -0.047)]:
    print("uv direction", np.corrcoef(a[sel, 0], u[sel, 0])[0, 1])
trip = shirt["tri"]
ix = trip[:, [0, 1, 1, 2, 2, 0]].reshape(-1, 2)
graph = coo_matrix((np.ones(len(ix)), (ix[:, 0], ix[:, 1])), shape=(len(v), len(v)))
_, sections = connected_components(graph, directed=False)
total = np.bincount(sections)
height = np.bincount(sections, v[:, 1]) / total
shirtPart = height[sections] > J[0, 1] + 0.04
shirt["kind"] = np.where(shirtPart, 2, 3)
x, y, z = v.T
stitch = 0.00185 * np.sin(101 * y + 19 * x + 22 * z + 1.5 * np.sin(32 * x)) + 0.0024 * np.sin(
    62 * y + 14 * z - 29 * x
)
loose = sm(1.36, 1.045, y) * sm(0.84, 0.945, y) * shirtPart
rib = sm(0.16, 0.33, np.abs(x)) * sm(1.48, 1.20, y) * shirtPart
v[:, 0] *= 1 + loose * 0.021 + rib * 0.038
v[:, 2] += np.sign(z - 0.019) * loose * (0.002 + stitch)
for s in [-1, 1]:
    leg = (~shirtPart) & (x * s > 0)
    loose = sm(0.098, 0.25, y) * sm(0.86, 0.67, y) * leg
    line = np.interp(y, [0.08, 0.51, 0.93], [0.192, 0.153, 0.11]) * s
    v[:, 0] += (x - line) * 0.075 * loose + leg * 0.003 * np.sign(x - line) * np.sin(
        y * 97 + x * 15 + z * 34
    ) * sm(0.55, 0.26, y)
    v[:, 2] += np.sign(z) * loose * (0.0031 + 0.0018 * np.sin(91 * y + 26 * x - 23 * z))
tailor.sculpt(shirt)
A = Image.new("RGBA", (2048, 1024), (255, 255, 255, 255))
atlas = {}


def tile(name, x, y, im):
    w, h = im.size
    arr = np.array(im.convert("RGBA"))
    box = Image.fromarray(np.pad(arr, ((4, 4), (4, 4), (0, 0)), mode="edge"))
    A.paste(box, (x - 4, y - 4))
    atlas[name] = (x, y, w, h)


def diffuse(o):
    z = o["z"]
    f = o["mat"]
    path = m.path(z, f, m.field(z.read(f).decode("utf-8-sig"), "diffuseTexture"))
    return Image.open(io.BytesIO(z.read(path))).convert("RGBA")


def txt(im, coords, s, size, fill, anchor="mm", bold=False):
    d = ImageDraw.Draw(im)
    f = (
        os.environ.get("WALK_FONT", "/usr/share/fonts/truetype/dejavu/DejaVuSans")
        + ("-Bold" if bold else "")
        + ".ttf"
    )
    d.text(coords, s, font=ImageFont.truetype(f, size), fill=fill, anchor=anchor)


def decal():
    p = Image.new("RGB", (446, 161), "#dddac5")
    d = ImageDraw.Draw(p)
    d.rounded_rectangle((4, 4, 441, 156), radius=7, fill="#173b40", outline="#c3c4ab", width=8)
    d.rounded_rectangle((13, 14, 431, 146), radius=4, fill="#e4e1ce")
    d.rectangle((28, 31, 39, 127), fill="#e2662d")
    txt(p, (226, 66), "SUSTech", 65, "#173b40", bold=True)
    txt(p, (228, 117), "S H E N Z H E N    /    2 0 1 0", 20, "#224248", bold=True)
    return p.resize((242, 87), Image.Resampling.LANCZOS)


for i, o in enumerate(parts):
    n = o["name"]
    src = diffuse(o)
    typ = o["typ"]
    if typ == "body":
        # Only used UVs of the clothed figure are retained; the face retains the high-frequency source.
        i0 = m.texture(o).resize((400, 400), Image.Resampling.LANCZOS)
        tile(n, 5, 5, i0)
        face = src.crop(tuple(int(src.width * q) for q in [0.688, 0.225, 1, 0.671]))
        mask = Image.new("L", face.size, 0)
        d = ImageDraw.Draw(mask)
        for t, f in zip(o["tri"], o["coord"]):
            if o["pos"][t, 1].min() < 1.445:
                continue
            u = o["uv"][f] * [src.width, -src.height] + [0, src.height]
            u -= np.array([int(src.width * 0.688), int(src.height * 0.225)])
            d.polygon(list(map(tuple, u)), fill=255)
        mask = mask.filter(ImageFilter.MaxFilter(11))
        face = Image.composite(face, Image.new("RGBA", face.size, "#be8c69"), mask)
        tile(
            "portrait",
            5,
            420,
            tailor.portrait(face.convert("RGB").resize((378, 478), Image.Resampling.LANCZOS), o),
        )
    elif typ == "fabric":
        s = 823
        used = src.resize((s, s), Image.Resampling.LANCZOS)
        c = np.array(used.convert("RGB")).astype(float)
        aoFile = m.field(o["z"].read(o["mat"]).decode(), "aomapTexture")
        ao = (
            np.asarray(
                Image.open(io.BytesIO(o["z"].read(m.path(o["z"], o["mat"], aoFile))))
                .convert("L")
                .resize((s, s))
            )
            / 255.0
        )
        yy, xx = np.ogrid[:s, :s]
        xx = xx / s
        yy = yy / s
        # Replace the two maker marks inside the tee UVs before printing.
        tee = (yy < 0.444) & (
            (np.abs(yy - 0.144) < 0.093)
            & ((np.abs(xx - 0.25) < 0.097) | (np.abs(xx - 0.55) < 0.118))
        )
        c[tee] = [211, 210, 207]
        sleeve = (yy > 0.143) & (yy < 0.208) & (xx > 0.712) & (xx < 0.78)
        c[sleeve] = [215, 214, 211]
        c[(yy > 0.947) & (xx > 0.831)] = [176, 176, 166]
        scale = 0.416 + 0.584 * ao
        c *= scale[..., None]
        c += (
            np.random.default_rng(731).normal(0, 2.38, size=(s, s))
            + 2 * np.sin(xx * 2060 + yy * 900)
        )[..., None]
        u = Image.fromarray(c.clip(0, 255).astype("u1"))
        title = Image.new("RGB", (284, 92), (208, 208, 205))
        txt(title, (142, 33), "SUSTech", 46, "#214257", bold=True)
        d = ImageDraw.Draw(title)
        d.rectangle((42, 68, 241, 74), fill="#e36d30")
        u.paste(title.resize((78, 25), Image.Resampling.LANCZOS), (111, 129))
        tile(n, 419, 5, u)
    elif typ == "hair":
        x0 = m.texture(o).resize((606, 606), Image.Resampling.LANCZOS)
        curls = np.asarray(x0).astype(float)
        curls[:, :, :3] *= [2.06, 2.044, 2.054]
        curls[:, :, :3] += np.random.default_rng(47).normal(0, 1.2, curls.shape[:2])[:, :, None]
        tile(n, 1433, 5, Image.fromarray(curls.clip(0, 255).astype("u1")))
    elif typ == "foot":
        tile(n, 1253, 695, src.convert("RGB").resize((318, 318), Image.Resampling.LANCZOS))
    elif "brow" in n:
        tile(n, 1253, 5, src.resize((168, 168), Image.Resampling.LANCZOS))
    else:
        tile(n, 263, 909, src.convert("RGB").resize((110, 110), Image.Resampling.LANCZOS))
tile("patch", 5, 920, decal())
tailor.maps(tile)
J = np.vstack([J, [0, 1.393, -0.119], [-0.124, 1.178, -0.324], [0.147, 1.155, 0.082]])
M = Model(J)


def obj(o):
    p = o["pos"]
    uv = o["uv"]
    tri = o["tri"]
    idx = o["coord"]
    name = o["name"]
    typ = o["typ"]
    portrait = (
        (p[tri, 1].min(1) > 1.445)
        & (uv[idx, 0].min(1) > 0.69)
        & (uv[idx, 1].min(1) > 0.331)
        & (uv[idx, 1].max(1) < 0.77)
        if typ == "body"
        else np.zeros(len(tri), bool)
    )
    node = tri.astype("i8") * len(uv) + idx + portrait[:, None] * len(uv) * len(p)
    ids, f = np.unique(node, return_inverse=True)
    f = f.reshape(-1, 3)
    sel = ids >= len(uv) * len(p)
    vi = ids // len(uv) % len(p)
    ti = ids % len(uv)
    pt = p[vi]
    P = pt.copy()
    N = normal(p, tri)[vi]
    tc = uv[ti].copy()
    tc[:, 1] = 1 - tc[:, 1]

    def remap(xy, key):
        x, y, w, h = atlas[key]
        return (xy.clip(0, 1) * [w - 1, h - 1] + [x + 0.5, y + 0.5]) / [2048, 1024]

    coords = remap(tc, name)
    if any(sel):
        coords[sel] = remap((tc[sel] - [0.688, 0.225]) / [0.312, 0.446], "portrait")
    skin = np.zeros((len(P), len(J)))
    skin[:, :17] = o["skin"][vi]
    c = np.ones_like(pt) * 255
    if typ == "body":
        pix = 1
        c *= [1.025, 1.022, 1.02]
        # Upper arms and wrists preserve the dress silhouette after pose transfer.
        c[pt[:, 1] < 0.39] = [195, 196, 210]
        x, y, z = pt.T
        sleeve = sm(0.154, 0.175, np.abs(x)) * sm(1.254, 1.291, y)
        P -= N * (0.011 * sleeve)[:, None]
        # Finer shadow down the nape and just under short sleeves.
        hairline = 1.552 + 0.012 * sm(0.019, 0.056, np.abs(x))
        beneath = sm(0.041, 0.001, z) * sm(-0.017, 0.002, y - hairline)
        c *= 1.0 - 0.33 * beneath[:, None]
        cuff = sm(0.223, 0.304, np.abs(x)) * sm(1.197, 1.284, y)
        c *= 1.0 - 0.166 * cuff[:, None]
    elif typ == "fabric":
        pix = o["kind"][vi]
        c[pix == 2] = [255, 253, 245]
        c[pix == 3] = [152, 159, 166]
    elif typ == "hair":
        pix = 4
        c *= [1.22, 1.27, 1.34]
        x, y, z = P.T
        # Blend the lower hairline into a shallower nape.
        P = tailor.hair_positions(P)
    elif typ == "foot":
        pix = 5
        c *= [1, 0.998, 0.968]
        a = sm(0.101, 0.205, P[:, 1])
        P[:, 2] += (0.011 - P[:, 2]) * a * 0.51
        P[:, 0] += (np.sign(P[:, 0]) * 0.191 - P[:, 0]) * a * 0.41
        P[:, 1] -= a * 0.058
    elif "brow" in name:
        pix = 6
        c[:] = [213, 198, 192]
    else:
        pix = 7
        c[:] = [255, 255, 255]
        center = np.where(P[:, :1] > 0, np.array([[0.701, 0.296]]), np.array([[0.298, 0.704]]))
        coords = remap(center + 1.215 * (tc - center), name)
    # Keep everything above the collar at the end so a near camera can skip that draw range.
    return P, f, c, skin, coords, pix, N


prim = []
extra = []
hand = None
for o in parts:
    data = obj(o)
    P, f, c, skin, coords, pix, N = data
    if o["typ"] == "body":
        from scipy.spatial import cKDTree

        tree = cKDTree(o["pos"])
        dist, near = tree.query(P)
        delta = o["grip"][near] - P
        gripN = normal(o["grip"], o["tri"])[near]
        delta[np.abs(P[:, 0]) < 0.402] = 0.0

    hide = P[f, 1].max(1) > 1.486
    for mask, group in [(~hide, prim), (hide, extra)]:
        if not np.any(mask):
            continue
        vi, t = np.unique(f[mask].ravel(), return_inverse=True)
        if o["typ"] == "body" and group is prim:
            M.hand = (delta[vi], gripN[vi])
        group.append(
            (
                P[vi],
                t.reshape(-1, 3),
                c[vi],
                skin[vi],
                coords[vi],
                pix if np.ndim(pix) == 0 else pix[vi],
                N[vi],
            )
        )
for block in prim:
    M.add(*block)
tailor.cloak(shirt, M)
cut = sum(t.size for t in M.t)
for block in extra:
    M.add(*block)
print("Body indices", cut, "full", sum(t.size for t in M.t))
import pack

pack.attach(M, atlas)
tailor.flyaways(M, parts[0], parts[2], atlas)
tailor.dress(A, atlas, M, shirt)
A.save("cloth-hd.webp", quality=79, method=5)
for width, quality, name in [(1536, 83, "cloth.webp"), (1024, 80, "cloth-lite.webp")]:
    ratio = width / 2048
    im = A.resize((width, width // 2), Image.Resampling.LANCZOS)
    # Restore fine strokes of both wordmarks before encoding.
    for box in [(516, 125, 616, 169), (5, 920, 247, 1007)]:
        bounds = tuple(round(x * ratio) for x in box)
        ink = im.crop(bounds).filter(ImageFilter.UnsharpMask(0.81, 65, 3))
        im.paste(ink, bounds)
    rgba = np.array(im)
    # Preserve coverage on the hair fringe while giving the colour map a
    # larger share of the download budget. The shader tests at alpha 0.34.
    alpha = np.rint((rgba[:, :, 3] / 255.0) ** 0.94 * 7.0) / 7.0
    rgba[:, :, 3] = np.rint(alpha * 255).astype("u1")
    Image.fromarray(rgba).save(name, quality=quality, method=5)
    print(name, Path(name).stat().st_size)
# Include the front harness in the downwards first-person view.
straps = []
outer = []
front = []
offset = 0
for k, t in enumerate(M.t):
    if offset < cut:
        front.append(t)
    elif M.k[k][0] == 8 and M.w[k][0, 2] > 0.81:
        straps.append(t)
    else:
        outer.append(t)
    offset += t.size
M.t = front + straps + outer
cut += sum(t.size for t in straps)
M.bake(Path("walk-hd.bin"), cut, samples=int(os.getenv("SAMPLES", "144")))
