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

# Several buildings store all floor labels in one large source texture.
# In a street tile, keep only the source rectangles sampled by its faces.
patches=defaultdict(set)
if not indoor:
    for x,z,i,box in np.fromfile(cache/'cuts.raw',dtype='<i4,<i4,<i4,4<f4'):
        patches[int(x),int(z),int(i)].add(tuple(map(float,box)))

def boxes(source,size):
    w,h=size
    if not source or max(w,h)<512:
        return []
    merged=[]
    for x1,y1,x2,y2 in sorted(source):
        a=max(0,int(x1*w)-1)
        b=max(0,int(y1*h)-1)
        c=min(w,ceil(x2*w)+1)
        d=min(h,ceil(y2*h)+1)
        j=0
        while j<len(merged):
            l,t,r,s=merged[j]
            if c+1<l or d+1<t or a>r+1 or b>s+1:
                j+=1
                continue
            merged.pop(j)
            a,b,c,d=min(a,l),min(b,t),max(c,r),max(d,s)
            j=0
        merged.append((a,b,c,d))
    if sum((r-l+6)*(s-t+6) for l,t,r,s in merged)>.78*w*h:
        return []
    return merged

def fit(items,scale,side):
    rows=[]
    draw=[]
    y=0
    for im,i,uv,w,h in items:
        w=max(6,round(w*scale))
        h=max(6,round(h*scale))
        if w+6>side:return
        found=next((r for r in rows if r[0]+w+6<=side and r[2]>=h),None)
        if found is None:
            if y+h+6>side:return
            found=[0,y,h]
            rows.append(found)
            y+=h+6
        draw.append((i,im,uv,found[0]+3,found[1]+3,w,h))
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
        # A curved sign is made up of several narrow faces with short edges.
        # Retain enough pixels for the entire line, including the Latin lettering.
        if count>=12 and im.width>=12*im.height and area>.15:md=max(md,768)
        if i==118:md=1024
        if near<9 and span>1:md=max(md,384)
        scale=min(1,md/max(im.size))
        cuts=boxes(patches.get((x,z,i)),im.size)
        if cuts:
            # Spend part of the saved pixels on sharpening the retained lettering.
            used=sum((r-l)*(s-t) for l,t,r,s in cuts)
            scale=min(1,scale*min(2.8,(im.width*im.height/max(1,used))**.36))
            for a,b,c,d in cuts:
                uv=(a/im.width,b/im.height,c/im.width,d/im.height)
                items.append((im.crop((a,b,c,d)),i,uv,round((c-a)*scale),round((d-b)*scale)))
        else:
            items.append((im,i,(0.,0.,1.,1.),round(im.width*scale),round(im.height*scale)))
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
    for i,im,uv,l,t,w,h in draw:
        art=im.resize((w,h),Image.Resampling.LANCZOS)
        dst=np.pad(np.asarray(art),((3,3),(3,3),(0,0)),mode='edge')
        atlas.paste(Image.fromarray(dst),(l-3,t-3))
        a,b,c,d=uv
        sx=(w-1)/(c-a)/width
        sy=(h-1)/(d-b)/height
        data.write(struct.pack('<iii8f',x,z,i,(l+.5)/width-a*sx,(t+.5)/height-b*sy,sx,sy,*uv))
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
    print(sum(len(b)//44 for b in blocks),len(regions))
