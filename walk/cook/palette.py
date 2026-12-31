"""Compute diffuse swatches from the campus materials and a small set of tiled detail maps."""
from pathlib import Path
import io,json,struct
from PIL import Image, ImageOps, ImageStat
import numpy as np

cache=Path("bake")
out=Path("docs/walk/world")
out.mkdir(parents=True,exist_ok=True)
f=(cache/"paint.bin").open("rb")
entries=json.loads((cache/"paints.json").read_text())
def tile(i):
    pos,n=entries[i]
    f.seek(pos)
    return Image.open(io.BytesIO(f.read(n))).convert('RGBA')

if __name__=="__main__":
    with (cache/"swatches.raw").open("wb") as palette:
        for i in range(len(entries)):
            im=tile(i)
            im.thumbnail((32,32))
            a=np.asarray(im,dtype=np.float32).reshape(-1,4)/255
            rgb=a[:,:3]
            color=np.where(rgb<=.04045,rgb/12.92,((rgb+.055)/1.055)**2.4)
            w=a[:,3]
            average=(color*w[:,None]).sum(axis=0)/max(1e-6,w.sum())
            palette.write(struct.pack("<4f",*average,float(w.mean())))
    # Ground / surfaces, packed one per square. Use just the luminance for detail:
    # the original material colour and instance tint are restored independently.
    side=384
    tiles=Image.new('L',(4*side,4*side))
    for k,i in enumerate([0,1,2,3,4,5,6,69,112,121,268,278,411,423,440,68]):
        im=tile(i).convert("L").resize((side-8,side-8),Image.Resampling.LANCZOS)
        base=np.asarray(im,dtype=np.float32)
        v=base/max(1,base.mean())
        v=np.clip(0.5*v,0,1)
        a=Image.fromarray((np.pad(v,4,mode='wrap')*255+.5).astype('u1'))
        tiles.paste(a,(k%4*side,k//4*side))
    tiles.save(out/"grain.webp", quality=81,method=5)
