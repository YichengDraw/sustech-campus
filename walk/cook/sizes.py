"""Selectable GPU texture sizes. Never send the high-resolution atlas to resize it on a phone."""
from PIL import Image
from pathlib import Path
import json, os
from multiprocessing import Pool
root=Path('docs/walk')
out=root/'world'
def variants(f):
    name=f.stem
    im=Image.open(f)
    choices=(640,1024) if name.startswith(('library','s')) else {'grain':(768,1152),'roots':(640,896),'weave':(384,576)}[name]
    tag=0
    for i,n in enumerate(choices):
        if max(im.size)<n*1.17:
            f.with_name(f'{name}-q{i}.webp').unlink(missing_ok=True)
            continue
        s=im.copy()
        s.thumbnail((n,n),Image.Resampling.LANCZOS)
        s.save(f.with_name(f'{name}-q{i}.webp'),quality=76 if not name.startswith(('s','library')) else 81,method=5)
        tag|=1<<i
    return str(f.relative_to(root)),tag
if __name__=='__main__':
    jobs=[p for p in out.glob('s*.webp') if '-q' not in p.stem]+[out/'grain.webp',root/'green/roots.webp',out/'weave.webp',out/'library1.webp',out/'library2.webp']
    with Pool(7) as pool:
        table={name:sizes for name,sizes in pool.map(variants,jobs) if sizes}
    (out/'sizes.json').write_text(json.dumps(table,separators=(',',':')))
    print('texture options',len(table))
