# Preserve deck surfaces hidden by coincident planes in the full scene.
import numpy as np
from pathlib import Path
cache=Path("bake")
r=np.memmap(cache/'sight.raw',mode='r+',dtype=np.uint32)
p=np.fromfile(cache/'paving.raw',dtype=np.uint32)
objects=np.memmap(cache/'world.raw',mode='r',dtype='u4').reshape((-1,26))
mask=np.fromfile(cache/'proxies.raw',dtype='u1')
p=p[mask[objects[p,25]]==0]
r[p]=np.uint32(1|(255<<16))
r.flush()
print(len(p),'walkway facets')
