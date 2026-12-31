"""Low resolution relief for distant slopes, and a schematic plan of actual campus streets."""
from pathlib import Path
import gzip, json, sys
import numpy as np
source=Path(sys.argv[1])
out=Path("docs/walk/world")
out.mkdir(parents=True,exist_ok=True)
world=json.loads((source/"world.json").read_text())
def compressed(file,raw):
    (out/file).write_bytes(gzip.compress(raw,compresslevel=9,mtime=0))
def xy(points):
    return [round(c*4) for pt in points for c in pt[:2]]
plan={
    "campus":xy(world["bounds"]),
    "roads":[[round(r["w"]*10),int(r["mode"]=="drive"),int(r["bridge"]),xy(r["pts"])] for r in world["roads"]],
    "buildings":[[round(b["y"]*20),round(b["h"]*20),*[xy(p) for p in b["rings"]]] for b in world["buildings"]],
    "water":[[xy(p) for p in w["rings"]] for w in world["water"]]
}
compressed("plan.bin",json.dumps(plan,separators=(',',':')).encode())
x0,z0,nx,nz,step=world['grid']
# Keep the fine elevation grid only for the hero tree and the adjacent sidewalk.
grid=np.fromfile(source/'height.bin',dtype='<i2').reshape((nz,nx))
low=np.rint(grid[::3,::3]/20).astype('<i2')
b=np.rint(grid[440:477,212:254]).astype('<i2')
header=np.array([x0,z0,low.shape[1],low.shape[0],step*3,x0+212*step,z0+440*step,b.shape[1],b.shape[0],step],dtype="<i2")
compressed("hills.bin",header.tobytes()+np.diff(low.ravel(),prepend=np.int16(0)).astype('<i2').tobytes()+b.tobytes())
print([(f.name,f.stat().st_size)for f in [out/'plan.bin',out/'hills.bin']])
