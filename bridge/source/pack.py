"""Embed the bridge arrays as little-endian float32 vertices and uint16 faces."""
from base64 import b64encode
import json
from struct import Struct
import sys

from bridge import build


def pack():
    vertices, faces, solids = build()
    vertex = Struct("<6fI")
    face = Struct("<HHH")
    data = b"".join(vertex.pack(*v) for v in vertices)
    data += b"".join(face.pack(*f) for f in faces)
    return dict(verts=len(vertices), triangles=len(faces), boxes=solids,
                bytes=b64encode(data).decode("ascii"))


if __name__ == "__main__":
    json.dump(pack(), sys.stdout, separators=(",", ":"))
