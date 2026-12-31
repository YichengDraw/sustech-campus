"""Pack local signs by block. A change to one area invalidates just its atlas."""
import os
from palette import tile,cache,out,Image,np,struct
from collections import defaultdict
from math import ceil,sqrt
from multiprocessing import Pool
from io import BytesIO

indoor='READING' in os.environ
regions=defaultdict(list)
for row in (cache/('roomSigns.txt' if indoor else 'labels.txt')).read_text().splitlines():
    x,z,i,a,s,d,c=row.split()
    regions[int(x),int(z)].append((int(i),float(a),float(s),float(d),int(c)))

def fit(items,scale,side):
    rows=[]
    draw=[]
    y=0
    for im,i,w,h in items:
        w=max(6,round(w*scale))
        h=max(6,round(h*scale))
        if w+6>side:return
        found=next((r for r in rows if r[0]+w+6<=side and r[2]>=h),None)
        if found is None:
            if y+h+6>side:return
            found=[0,y,h]
            rows.append(found)
            y+=h+6
        draw.append((i,im,found[0]+3,found[1]+3,w,h))
        found[0]+=w+6
    return draw,y

def write(q):
    x,z=q
    items=[]
    for i,area,span,near,count in regions[q]:
        im=tile(i)
        if area<.001 or im.size[0]<2 or im.size[1]<2:continue
        md=min(960,max(60,round(span*490/max(1,near)**.79)))
        if count>20 and area>8:md=max(512,md)
        if i==118:md=1024
        if near<9 and span>1:md=max(md,384)
        scale=min(1,md/max(im.size))
        items.append((im,i,round(im.width*scale),round(im.height*scale)))
    if not items:return b''
    items.sort(key=lambda r:(-r[-1],-r[-2]))
    for width in ((1024,1536,2048) if indoor else (128,256,512,768,1024,1280,1536)):
        allfit=fit(items,1,width)
        if allfit:break
    scale=1
    while not allfit:
        scale*=.93
        allfit=fit(items,scale,width)
    draw,height=allfit
    atlas=Image.new("RGBA",(width,height))
    data=BytesIO()
    for i,im,l,t,w,h in draw:
        art=im.resize((w,h),Image.Resampling.LANCZOS)
        dst=np.pad(np.asarray(art),((3,3),(3,3),(0,0)),mode='edge')
        atlas.paste(Image.fromarray(dst),(l-3,t-3))
        data.write(struct.pack('<iii4f',x,z,i,(l+.5)/width,(t+.5)/height,(w-1)/width,(h-1)/height))
    file=f"library{x}.webp" if indoor else f"s{x}_{z}.webp"
    atlas.save(out/file,quality=87 if indoor else 82,method=5)
    return data.getvalue()

if __name__=="__main__":
    # Workers each open their own paint.bin so seek/read pairs do not share a file position.
    def start():
        import palette
        palette.f=open(cache/'paint.bin','rb')
    with Pool(8,initializer=start) as workers:
        blocks=workers.map(write,list(regions))
    (cache/("roomRect.raw" if indoor else "rect.raw")).write_bytes(b''.join(blocks))
    print(sum(len(b)//28 for b in blocks),len(regions))
