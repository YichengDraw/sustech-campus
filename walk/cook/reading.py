"""Compact horizontal diffuse field and the four high-frequency floor textiles."""
from palette import tile,cache,out,np,Image
from PIL import ImageFilter
for i,w in [(1,1080),(2,600)]:
    a=np.fromfile(cache/f'floor{i}.raw','f').reshape(-1,w,3)
    a=np.clip(174*np.sqrt(a),0,255).astype('u1')
    im=Image.fromarray(a).filter(ImageFilter.GaussianBlur(.58))
    im.save(out/f'floor{i}.webp',quality=92,method=5)
im=Image.new("L",(768,768))
for k,i in enumerate([138,24,111,33]):
    a=np.array(tile(i).convert("L").resize((376,376),Image.Resampling.LANCZOS),dtype='f')
    # Keep the faint woven fibres after compression.
    b=127.5+(a-a.mean())*min(7.,22/max(1,a.std()))
    square=Image.fromarray(np.pad(b.clip(0,255).astype("u1"),4,mode="wrap"))
    im.paste(square,(384*(k%2),384*(k//2)))
im.save(out/'weave.webp',quality=83,method=5)
