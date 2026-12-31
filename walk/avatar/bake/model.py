"""Bake one dressed student, accessories and an articulated commuter bike for SUSTech.
Input layout and software versions are documented in ../SOURCES.md.
Everything in the avatar's local space is metric; +z = forward, +x = anatomical left.
"""

import gzip, struct
from pathlib import Path
import numpy as np
from scipy.interpolate import CubicSpline
import make as m
from embreex.rtcore_scene import EmbreeScene
from embreex.mesh_construction import TriangleMesh

PI = np.pi
TAU = PI * 2
norm = m.norm
normal = m.normals


def signpow(x, p):
    return np.sign(x) * np.abs(x) ** p


def color(rgb):
    return np.array([rgb >> 16, (rgb >> 8) & 255, rgb & 255], float)


def sat(x):
    return np.maximum(0, np.minimum(1, x))


def sm(a, b, x):
    k = sat((x - a) / (b - a))
    return k * k * (3 - 2 * k)


def mat(q):
    return np.array(q, dtype="f8")


def rgb3(rot):
    return np.asarray(rot)


def cnv(c):
    if type(c) in (int, np.int64):
        return color(c)
    return np.array(c)


def arc(a, b, N):
    return np.linspace(a, b, N)


def norm2(arr):
    return np.sqrt((arr * arr).sum(axis=-1, keepdims=True))


def full(shape, value):
    return np.broadcast_to(np.asarray(value), shape)


def uvxy(x, y):
    return np.array((x / 2048.0, y / 1024.0))


def bytesum(data):
    return np.ascontiguousarray(data).tobytes()


def dot(a, b):
    return (a * b).sum(-1)


class Model:
    def __init__(self, joints):
        self.p = []
        self.t = []
        self.n = []
        self.k = []
        self.w = []
        self.u = []
        self.c = []
        self.vertexCount = 0
        self.rig = joints
        self.grp = 17
        self.kind = 8
        self.human = False

    def add(self, xyz, faces, col, joint=None, uv=None, tag=None, n=None):
        p = mat(xyz)
        f = np.array(faces, int)
        m = len(p)
        if not m:
            return
        self.p.append(p)
        self.t.append(f + self.vertexCount)
        self.c.append(full((m, 3), cnv(col)))
        self.n.append(normal(p, f) if n is None else n)
        if uv is None:
            uv = uvxy(2030, 1004)
        self.u.append(full((m, 2), uv))
        self.k.append(full((m,), self.kind if tag is None else tag))
        if joint is None:
            joint = self.grp
        if isinstance(joint, (int, np.integer)):
            w = np.eye(len(self.rig))[joint]
        else:
            w = np.array(joint)
        self.w.append(full((len(p), len(self.rig)), w))
        self.vertexCount += m

    def grid(
        self,
        grid,
        c,
        joint=None,
        tag=None,
        uv=None,
        reverse=False,
        closeA=False,
        closeB=False,
        cap=0,
    ):
        grid = mat(grid)
        a, b, _ = grid.shape
        i, j = np.meshgrid(
            np.arange(a - 1 + int(closeA)), np.arange(b - 1 + int(closeB)), indexing="ij"
        )
        x = i * b + j
        y = (i + 1) % a * b + j
        z = (i + 1) % a * b + (j + 1) % b
        t = i * b + (j + 1) % b
        tri = np.stack((x, y, z, x, z, t), 2).reshape(-1, 3)
        if cap:
            end = np.arange(1, b - 1)
            q = np.zeros_like(end)
            tri = np.vstack(
                [tri, np.stack((q, end, end + 1), 1), np.stack((q, end + 1, end), 1) + b * (a - 1)]
            )
        if reverse:
            tri = tri[:, ::-1]
        self.add(
            grid.reshape(-1, 3),
            tri,
            c if np.ndim(c) != 3 else np.reshape(c, (-1, 3)),
            joint,
            uv=uv if uv is None else np.reshape(uv, (-1, 2)),
            tag=tag,
        )

    def line(
        self,
        k,
        r,
        c,
        sub=1,
        n=6,
        axis=None,
        v=None,
        tag=None,
        joint=None,
        pow=1,
        loop=False,
        cap=False,
    ):
        k = mat(k)
        nn = len(k)
        if sub > 1:
            if loop:
                k = np.vstack([k, k[0]])
            k = CubicSpline(np.arange(len(k)), k, bc_type="periodic" if loop else "not-a-knot")(
                np.linspace(0, len(k) - 1, (len(k) - 1) * sub + 1)
            )
            if loop:
                k = k[:-1]
        d = norm(np.roll(k, -1, 0) - np.roll(k, 1, 0))
        if not loop:
            d[0] = norm(k[1] - k[0])
            d[-1] = norm(k[-1] - k[-2])
        u = mat(axis or ([0, 1, 0] if abs(d[0, 1]) < 0.85 else [1, 0, 0]))
        X = norm(u - d * dot(d, u)[:, None])
        # parallel transport keeps the edges of cords continuous around tight bends.
        if axis is None:
            for i in range(1, len(k)):
                v0 = X[i - 1]
                X[i] = norm(v0 - d[i] * (d[i] @ v0))
        Y = np.cross(d, X)
        q = np.arange(n) * TAU / n
        a, b = signpow(np.cos(q), pow), signpow(np.sin(q), pow)
        R = np.broadcast_to(np.asarray(r).reshape(-1, 1, 1), (len(k), 1, 1))
        K = R if v is None else np.broadcast_to(np.asarray(v).reshape(-1, 1, 1), (len(k), 1, 1))
        self.grid(
            k[:, None, :]
            + R * a[None, :, None] * X[:, None, :]
            + K * b[None, :, None] * Y[:, None, :],
            c,
            joint,
            tag,
            reverse=True,
            closeA=loop,
            closeB=True,
            cap=cap,
        )

    def rod(self, a, b, r, c, **kw):
        self.line([a, b], r, c, **kw)

    def ell(self, o, r, c, tag=None, joint=None, n=10, m=6, hard=1):
        u = np.arange(n) * TAU / n
        v = np.linspace(-PI / 2, PI / 2, m)
        q = signpow(np.cos(v), hard)
        p = np.stack(
            [
                np.outer(q, signpow(np.cos(u), hard)),
                np.outer(signpow(np.sin(v), hard), np.ones(n)),
                np.outer(q, signpow(np.sin(u), hard)),
            ],
            2,
        )
        self.grid(p * mat(r) + mat(o), c, joint, tag, closeB=True)

    def ring(self, o, rad, thick, c, n=24, k=6, tag=None, joint=None, axis=0):
        t = np.arange(n) * TAU / n
        pts = np.zeros((n, 3))
        pts[:, (axis + 1) % 3] = rad * np.cos(t)
        pts[:, (axis + 2) % 3] = rad * np.sin(t)
        self.line(
            pts + mat(o),
            thick,
            c,
            axis=np.eye(3)[axis].tolist(),
            n=k,
            loop=True,
            joint=joint,
            tag=tag,
        )

    def collect(self):
        p, n, t, k, w, u, c = [
            np.concatenate(a) for a in (self.p, self.n, self.t, self.k, self.w, self.u, self.c)
        ]
        near = norm2(n).ravel() < 0.1
        n[near] = [0, 1, 0]
        return p, n, t, k, w, u, c

    def bake(self, model, cut=0, samples=96):
        p, n, t, k, w, u, c = self.collect()
        t = t[(t[:, 0] != t[:, 1]) & (t[:, 2] != t[:, 0]) & (t[:, 2] != t[:, 1])]
        if samples:
            scene = EmbreeScene()
            solid = (k[t[:, 0]] != 4) & (k[t[:, 0]] != 6)
            TriangleMesh(scene, p.astype("f4"), t[solid].astype("i4"))
            ao = np.ones(len(p))
            for lo in range(0, len(p), 1408):
                x = p[lo : lo + 1408]
                d = n[lo : lo + 1408]
                tangent = norm(np.cross(d, [0.176, 0.333, 0.866]))
                bit = np.cross(d, tangent)
                a = np.arange(samples)[None, :]
                z = np.sqrt((a + 0.5) / samples)
                r = np.sqrt(1 - z * z)
                ph = TAU * ((a * 0.61803398875 + x @ np.array([[354.31], [372.4], [152.66]])) % 1)
                dirs = (
                    (r * np.cos(ph))[:, :, None] * tangent[:, None, :]
                    + (r * np.sin(ph))[:, :, None] * bit[:, None, :]
                    + z[:, :, None] * d[:, None, :]
                )
                origin = x[:, None, :] + d[:, None, :] * 0.0004 + dirs * 0.00026
                hit = scene.run(
                    origin.reshape(-1, 3).astype("f4"), dirs.reshape(-1, 3).astype("f4"), output=1
                )
                dist = np.minimum(1.0, hit["tfar"].reshape(len(x), samples))
                ao[lo : lo + len(x)] = 1 - np.exp(-dist / 0.057).mean(1)
            mask = np.where(k == 1, 0.40, np.where(k == 5, 0.21, np.where(k == 4, 0.37, 0.53)))
            mask = np.where((k == 8) & (w[:, 2] > 0.89), 0.182, mask)
            sky = 0.934 + 0.066 * n[:, 1]
            c *= ((1 - mask * (1 - ao) ** 1.02) * sky)[:, None]
        if cut:
            # Preserve the colour, cloth seams, UVs and skin weights at moving joints.
            import meshoptimizer as opt

            # Version 0.2.30a0 omits this ctypes signature for the simplifier.
            import ctypes as ct
            from meshoptimizer.simplifier import lib

            sz = ct.c_size_t
            u32 = ct.POINTER(ct.c_uint)
            f32 = ct.POINTER(ct.c_float)
            lib.meshopt_simplifyWithAttributes.argtypes = [
                u32,
                u32,
                sz,
                f32,
                sz,
                sz,
                f32,
                sz,
                f32,
                sz,
                ct.POINTER(ct.c_ubyte),
                sz,
                ct.c_float,
                ct.c_uint,
                f32,
            ]
            lib.meshopt_simplifyWithAttributes.restype = sz
            xyz = np.ascontiguousarray(p, dtype="f4")
            attr = np.ascontiguousarray(np.concatenate([n, u, w, k[:, None]], axis=1), dtype="f4")
            metric = np.array(
                [0.006] * 3 + [0.149] * 2 + [0.015] * w.shape[1] + [0.044], dtype="f4"
            )
            protected = (
                (k == 7)
                | (k == 11)
                | ((k == 9) & (p[:, 1] > 1.52))
                | (w[:, 18] > 0.55)
                | ((k == 1) & (p[:, 1] > 1.607) & (p[:, 1] < 1.666) & (p[:, 2] > 0.11))
            )

            def reduce(part, target, error):
                poly = part.ravel().astype("u4")
                dest = np.empty_like(poly)
                lock = protected.astype("u1")
                s = opt.simplify_with_attributes(
                    dest,
                    poly,
                    xyz,
                    attr,
                    metric,
                    vertex_lock=lock,
                    attribute_count=len(metric),
                    vertex_attributes_stride=attr.strides[0],
                    target_index_count=target * 3,
                    target_error=error,
                    options=opt.SIMPLIFY_PRUNE,
                )
                return dest[:s].reshape(-1, 3).astype("i4")

            def lod(near, far, err):
                torso = reduce(t[: cut // 3], near, err)
                head = reduce(t[cut // 3 :], far, err)
                return np.vstack([torso, head]), torso.size

            # Keep the outline of the hair and the straps legible at arm's length.
            before = protected.copy()
            locks = (k == 4) & (
                ((p[:, 2] > 0.119) & (p[:, 1] > 1.68) & (p[:, 1] < 1.716))
                | ((p[:, 2] < 0.008) & (p[:, 1] < 1.556))
            )
            protected |= locks & (np.arange(len(p)) % 8 == 2)
            mobile = lod(5840, 8140, 0.0117)
            standard = lod(9610, 12390, 0.0053)
            protected = before
            t, cut = lod(13450, 17050, 0.00294)
            print("body", cut, "lite", mobile[1])
        w = np.maximum(w, 0)
        indices = w.argsort(1)[:, ::-1][:, :4]
        ws = np.take_along_axis(w, indices, axis=1)
        weights = np.round(ws / np.maximum(1.0e-5, ws.sum(1, keepdims=True)) * 255).astype("i4")
        weights[:, 0] += 255 - weights.sum(1)
        indices[weights == 0] = 0
        oct = n / np.maximum(np.abs(n).sum(1, keepdims=True), 1e-6)
        sel = oct[:, 2] < 0
        oct[sel, :2] = (1.0 - np.abs(oct[sel, 1::-1])) * np.where(oct[sel, :2] < 0, -1.0, 1.0)
        block = np.zeros((len(p), 24), np.uint8)
        block[:, :6] = np.rint(p * 16000).astype("<i2").view("u1").reshape(-1, 6)
        block[:, 6:8] = np.rint(oct[:, :2] * 127).astype("i1").view("u1")
        block[:, 8:12] = (
            np.rint(np.ascontiguousarray(u) * 65535).astype("<u2").view("u1").reshape(-1, 4)
        )
        block[:, 12:15] = np.clip(np.rint(c), 0, 255).astype("u1")
        block[:, 15] = k.astype("u1")
        block[:, 16:20] = indices
        block[:, 20:24] = weights

        def writeone(model, t, cut, block=block):
            # Reindex by first appearance. Vertex bytes are deinterleaved and delta-encoded.
            used, rev, ix = np.unique(t.ravel(), return_index=True, return_inverse=True)
            order = np.argsort(rev)
            block = block[used[order]]
            ix = np.argsort(order)[ix.ravel()]
            assert len(block) < 65536
            delta = np.diff(np.r_[0, ix]).astype("i4")
            delta = (delta << 1) ^ (delta >> 31)
            code = bytearray()
            for f in delta.tolist():
                while f >= 128:
                    code.append((f & 127) | 128)
                    f >>= 7
                code.append(f)
            attr = np.diff(block.T, prepend=0, axis=1).astype("u1")
            body = (
                struct.pack("<IIII", len(block), len(ix), cut, len(self.rig))
                + bytesum(np.asarray(self.rig, dtype="<f4"))
                + bytesum(attr)
                + code
            )
            if hasattr(self, "hand"):
                delta, gripN = self.hand
                ids = np.where(norm2(delta).ravel() > 0.0001)[0]
                revsort = np.full(len(p), -1)
                revsort[used[order]] = np.arange(len(block))
                ids = ids[revsort[ids] >= 0]
                body += struct.pack("<I", len(ids))
                for i in ids:
                    body += struct.pack(
                        "<Hhhhbbb",
                        revsort[i],
                        *np.round(delta[i] * 16000).astype(int),
                        *np.round(gripN[i] * 127).astype(int),
                    )
                print("Grip vertices", len(ids))
            compressed = gzip.compress(body, 9, mtime=0)
            model.write_bytes(compressed)
            print(
                model,
                len(block),
                "vertices",
                len(t),
                "triangles",
                len(body),
                "bytes",
                len(compressed),
                "gzip",
            )

        writeone(model, t, cut)
        if cut:
            writeone(Path("walk-lite.bin"), *mobile)
            # Half-millimetre positions, one quarter of a texel or finer in the UV
            # atlas. Preserve fine glasses, strands and face detail at full precision.
            compact = block.copy()
            v = compact[:, :6].copy().view("<i2")
            uv = compact[:, 8:12].copy().view("<u2")
            dye = compact[:, 12:15]
            keep = ((k == 1) & (p[:, 1] > 1.532)) | (k == 4) | (k == 7) | (k == 9)
            v[~keep] = np.rint(v[~keep] / 8) * 8
            uv[:] = np.minimum(65535, np.rint(uv / 16) * 16)
            dye[:] = np.minimum(255, np.rint(dye / 4) * 4)
            compact[:, :6] = v.view("u1")
            compact[:, 8:12] = uv.view("u1")
            writeone(Path("walk.bin"), *standard, compact)
