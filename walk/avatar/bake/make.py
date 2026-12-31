"""Fit the clothed student's CC0 source meshes in metres.

Use a source folder containing eight MakeHuman data files and the system
asset archive. See ../SOURCES.md for the exact paths and versions.
"""

from pathlib import Path
import io, json, re, zipfile, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

source = Path(os.environ.get("WALK_SOURCE", "."))
base = source / "src"
# Local coords right handed in metres: +Z is the face, +X left hand of the actor.
bodyj = ["root", "spine04", "spine01", "neck01", "head"]
for chain in (["upperarm01", "lowerarm01", "wrist"], ["upperleg01", "lowerleg01", "foot"]):
    for side in [".L", ".R"]:
        bodyj.extend(k + side for k in chain)
B = len(bodyj)
rig = json.load(open(base / "default.mhskel"))
assert rig["license"] == "CC0"


def bone(name):
    if name in bodyj:
        return bodyj.index(name)
    code = 0 if name.endswith(".L") else 3
    if name.startswith("upperarm"):
        return 5 + code
    if name.startswith("lowerarm"):
        return 6 + code
    if name.startswith(("finger", "metacarpal", "palm", "wrist")):
        return 7 + code
    if name.startswith("upperleg"):
        return 11 + code
    if name.startswith("lowerleg"):
        return 12 + code
    if name.startswith(("foot", "toe")):
        return 13 + code
    if name.startswith(("neck",)):
        return 3
    if name.startswith(("breast", "clavicle", "shoulder", "spine02")):
        return 2
    if name.startswith(("spine03", "spine04")):
        return 1
    if name.startswith(("root", "pelvis", "spine05")):
        return 0
    return 4


def length(v):
    return np.sqrt((v * v).sum(axis=-1, keepdims=True))


def norm(v):
    return v / np.maximum(1.0e-12, length(v))


def obj(text, main=False):
    p = []
    uv = []
    t = []
    q = []
    allow = not main
    for line in text.splitlines():
        if line.startswith("v "):
            p.append([float(f) for f in line.split()[1:4]])
        elif line.startswith("vt "):
            uv.append([float(f) for f in line.split()[1:3]])
        elif line.startswith("g ") and main:
            allow = line.split()[1] == "body"
        elif allow and line.startswith("f "):
            edge = [s.split("/") for s in line.split()[1:]]
            e = [(int(a[0]) - 1, int(a[1]) - 1 if len(a) > 1 and a[1] else 0) for a in edge]
            for j in range(1, len(e) - 1):
                tri = [e[0], e[j], e[j + 1]]
                t.append([x[0] for x in tri])
                q.append([x[1] for x in tri])
    return np.array(p), np.array(uv or [[0.5, 0.5]]), np.array(t), np.array(q)


V, UV, F, U = obj((base / "base.obj").read_text(), True)
W = np.zeros((len(V), B))
for name, weights in json.load(open(base / "default_weights.mhw"))["weights"].items():
    a, b = np.asarray(weights).T
    W[a.astype(int), bone(name)] += b
W /= np.maximum(W.sum(axis=1, keepdims=True), 1e-9)


def pose_fingers(v, grip=False):
    from scipy.spatial.transform import Rotation

    w = json.load(open(base / "default_weights.mhw"))["weights"]
    posed = v.copy()
    for side, s in [(".L", 1), (".R", -1)]:

        def pt(name):
            return v[rig["joints"][rig["bones"][name + side]["head"]]].mean(0)

        normal = norm(pt("finger5-1") - pt("finger2-1")) * s
        for digit in range(1, 6):
            amount = (
                [0.264, 0.371, 0.28]
                if digit == 1
                else [0.846, 1.311, 0.733]
                if grip
                else [0.249, 0.451, 0.268]
            )
            rate = 1 + (0.08 if not grip else 0.012) * (digit - 3)
            R = np.eye(3)
            shift = np.zeros(3)
            for i, ang in enumerate(amount):
                name = "finger%d-%d" % (digit, i + 1)
                x = pt(name)
                axis = normal if digit != 1 else norm(np.array([0.28, -0.88 * s, -0.269 * s]))
                rot = Rotation.from_rotvec(axis * ang * rate).as_matrix()
                shift += R @ (x - rot @ x)
                R = R @ rot
                if name + side not in w:
                    continue
                ids, weights = np.array(w[name + side]).T
                ids = ids.astype(int)
                posed[ids] += weights[:, None] * (v[ids] @ R.T + shift - v[ids])
    return posed


def skeleton():
    v = V.copy()
    for name, weight in [
        ("asian-male-young", 1),
        ("head-oval", 0.46),
        ("nose-scale-depth-incr", 0.26),
        ("chin-height-incr", 0.153),
        ("mouth-angles-up", 0.25),
    ]:
        shape = np.loadtxt(base / (name + ".target"))
        v[shape[:, 0].astype(int)] += shape[:, 1:] * weight

    def pt(name):
        return v[rig["joints"][rig["bones"][name]["head"]]].mean(0)

    j = np.stack([pt(b) for b in bodyj])
    j[0] = 0.5 * (j[11] + j[14])
    return pose_fingers(v), j, pose_fingers(v, True)


assets = zipfile.ZipFile(source / "packs" / "makehuman_system_assets.zip")
clothes = {Path(i).stem: (assets, i) for i in assets.namelist() if i.endswith(".mhclo")}


def field(text, k, default=""):
    for s in text.splitlines():
        if s.startswith(k + " "):
            return s.split(" ", 1)[1].strip()
    return default


def path(z, p, s):
    name = os.path.normpath(os.path.join(os.path.dirname(p), s)).replace("\\", "/")
    if name in z.namelist():
        return name
    n = next((f for f in z.namelist() if f.lower() == name.lower()), None)
    return n or next(f for f in z.namelist() if Path(f).name.lower() == Path(s).name.lower())


def fit(n, v):
    z, key = clothes[n]
    g = z.read(key).decode("utf8", errors="ignore").replace("\r", "")
    text = z.read(path(z, key, field(g, "obj_file", n + ".obj"))).decode(
        "utf-8-sig", errors="ignore"
    )
    vertex, uv, tri, coord = obj(text)
    start = re.search(r"(?m)^verts(?:\s+\d+)?[ \t]*\n", g).end()
    verts = g[start:].split("delete_verts")[0]
    records = [
        r.strip().split() for r in verts.splitlines() if r.strip() and r.strip()[0].isnumeric()
    ]
    assert len(records) == len(vertex), (n, len(vertex), len(records))
    hide = np.zeros(len(v), bool)
    if "delete_verts" in g:
        for m in re.finditer(r"(\d+)(?:\s*-\s*(\d+))?", g.split("delete_verts", 1)[1]):
            l, r = m.groups()
            hide[int(l) : int(r or l) + 1] = True
    a = np.array(
        [
            f
            if len(f) == 9
            else f + ["0", "0", "1", "0", "0", "0", "0", "0"]
            if len(f) == 1
            else f + ["0", "0", "0"]
            for f in records
        ],
        dtype=float,
    )
    ind = a[:, :3].astype(int)
    weights = a[:, 3:6]
    offset = a[:, 6:9]
    scale = []
    for k, axis in enumerate("xyz"):
        r = field(g, axis + "_scale")
        if r:
            A, C, ref = r.split()[:3]
            scale.append(abs(v[int(A), k] - v[int(C), k]) / float(ref))
        else:
            scale.append(1.0)
    pos = np.einsum("ij,ijk->ik", weights, v[ind]) + offset * scale
    skin = np.einsum("ij,ijk->ik", weights, W[ind])
    typ = (
        "hair"
        if "hair/" in key
        else "foot"
        if n.startswith("shoes")
        else "eye"
        if "brow" in n or n == "low-poly" or "glasses" in n
        else "fabric"
    )
    if typ in ("hair", "eye"):
        skin[:] = 0
        skin[:, 4] = 1
    if typ == "foot":
        skin[:] = 0
        skin[np.arange(len(skin)), np.where(pos[:, 0] > 0, 13, 16)] = 1.0
    fn = field(g, "material", n + ".mhmat")
    mat = path(z, key, fn)
    return dict(
        name=n,
        pos=pos,
        uv=uv,
        tri=tri,
        coord=coord,
        skin=skin,
        typ=typ,
        hide=hide,
        z=z,
        mat=mat,
        scale=scale,
    )


def body(v, others):
    hide = np.logical_or.reduce([o["hide"] for o in others])
    fields = ~np.all(hide[F], axis=1)
    rows = v[F].mean(1)
    fields &= ~((np.abs(rows[:, 0]) < 1.5) & (rows[:, 1] > -0.84) & (rows[:, 1] < 3.19))
    name = "young_asian_male"
    return dict(
        name=name,
        pos=v,
        uv=UV,
        tri=F[fields],
        coord=U[fields],
        skin=W,
        typ="body",
        hide=hide,
        z=assets,
        mat="skins/" + name + "/" + name + ".mhmat",
    )


def normals(P, T):
    n = np.zeros_like(P)
    vec = np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]])
    for i in range(3):
        np.add.at(n, T[:, i], vec)
    return norm(n)


# Compact texture set. The cloth is tinted at runtime, retaining the photographed folds.


def texture(obj):
    """Temporary colour tile containing the visible skin or hair islands."""
    z = obj["z"]
    material = obj["mat"]
    typ = obj["typ"]
    s = 1014 if typ == "body" else 630
    text = z.read(material).decode("utf-8-sig")
    file = path(z, material, field(text, "diffuseTexture"))
    im = (
        Image.open(io.BytesIO(z.read(file)))
        .convert("RGBA")
        .resize((s, s), Image.Resampling.LANCZOS)
    )
    c = np.asarray(im).astype("f4")
    ao = field(text, "aomapTexture")
    if ao:
        ar = Image.open(io.BytesIO(z.read(path(z, material, ao)))).convert("L").resize((s, s))
        c[:, :, :3] *= 0.28 + 0.72 * np.asarray(ar)[:, :, None] / 255.0
    if typ == "hair":
        f = c[..., :3].mean(2, keepdims=True)
        c[..., :3] = (7 + f * 0.445) * np.array([1.02, 0.935, 0.881])
    else:
        mask = Image.new("L", (s, s), 0)
        draw = ImageDraw.Draw(mask)
        uv = obj["uv"][obj["coord"]] * [s, -s] + [0, s]
        for face in uv:
            draw.polygon(list(map(tuple, face)), fill=255)
        mask = mask.filter(ImageFilter.MaxFilter(17))
        c[..., :3] = np.where(np.asarray(mask)[..., None] > 0, c[..., :3], [182, 132, 102])
        c[:, :, 3] = 255
    return Image.fromarray(np.clip(c, 0, 255).astype("uint8"))


def person():
    v, j, clenched = skeleton()
    style = ["male_casualsuit06", "short01", "shoes05", "eyebrow009", "low-poly"]
    extra = [fit(n, v) for n in style]
    body0 = body(v, extra)
    pieces = [body0] + extra
    floor = min(o["pos"][:, 1].min() for o in extra if o["typ"] == "foot")
    top = v[np.unique(F), 1].max()
    ratio = 1.757 / (top - floor)
    origin = [0, floor, 0]
    body0["grip"] = (clenched - origin) * ratio
    for o in pieces:
        o["pos"] = (o["pos"] - origin) * ratio
    return pieces, (j - origin) * ratio
