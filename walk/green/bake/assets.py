from pathlib import Path
import collections, json, math, struct
import concurrent.futures as cf
import numpy as np
from PIL import Image, ImageFilter


def textures(out, tex):
    src=Image.open(tex/'foliage.webp').convert('RGBA')
    res=344
    atlas=Image.new('RGBA',(res*2,res*2))
    for i,cell in enumerate((0,1,2,3)):
        x=(cell%4)*832
        y=(cell//4)*832
        cut=src.crop((x,y,x+832,y+832)).resize((res,res),Image.Resampling.LANCZOS)
        a=np.array(cut)
        # Alpha-tested coverage, 8 levels keep isolated edges in mipmaps.
        a[:,:,3]=(np.clip((a[:,:,3].astype('f4')-27)*1.39,0,255)/255*7).round()*255/7
        atlas.paste(Image.fromarray(a),((i%2)*res,(i//2)*res))
    atlas.save(out/'sprig.webp',quality=80,method=6)
    Image.open(tex/'bark.jpg').resize((384,384),Image.Resampling.LANCZOS).save(out/'bark.webp',quality=79,method=6)


def variants(out):
    # Keep the same thin twig mask at every scale. Quantise alpha only
    # after downsampling, so detached leaves survive the mip levels.
    atlas=Image.open(out/'sprig.webp').convert('RGBA')
    bark=Image.open(out/'bark.webp')
    for tier,(size,alpha,quality,side,bq) in enumerate([(448,6,67,256,71),(576,7,74,320,76)]):
        a=np.array(atlas.resize((size,size),Image.Resampling.LANCZOS))
        a[:,:,3]=np.rint(a[:,:,3].astype(np.float32)*(alpha/255))*255/alpha
        Image.fromarray(a).save(out/f'sprig-q{tier}.webp',quality=quality,method=6)
        bark.resize((side,side),Image.Resampling.LANCZOS).save(out/f'bark-q{tier}.webp',quality=bq,method=6)


def stands(out, trees):
    dest=out/'stands'
    dest.mkdir(exist_ok=True)
    cells=collections.defaultdict(list)
    for x,z,y,species,s,aspect,value,angle in trees:
        bx=math.floor((x+182.62+416)/832)
        bz=math.floor((z-75.31+416)/832)
        data=struct.pack('<hhHBBBB',round(20*x),round(20*(z+300)),(round(32*y)|(species<<12)),round(math.sqrt(s)*129),round(aspect*96),round(value*128),round(angle*255))
        cells[(bx,bz)].append((math.floor(x/32),math.floor(z/32),data))
    for (bx,bz),points in sorted(cells.items()):
        data=b''.join(p[2] for p in sorted(points))
        (dest/f'{bx}_{bz}.bin').write_bytes(data)


def decode(out):
    # Sufficient for adjusting the shadows without re-exporting the campus.
    for tile in sorted((out/'stands').glob('*.bin')):
        for x,z,k,s,a,l,t in struct.iter_unpack('<hhHBBBB',tile.read_bytes()):
            yield x*.05,z*.05-300,(k&4095)/32,k>>12,(s/129)**2,a/96,l/128,t/255


def beds(out, scene):
    # Read the unchanged source faces in chunks. The page exporter omits
    # these three leaf atlases from the opaque architectural geometry.
    meta=json.loads((scene/'shapes.json').read_text())
    assert [meta['textures'][j]['name'] for j in (122,211,214)]==['foliage.webp','ash.png','oak.png']
    lookup=np.array([(m.get('map') or [None])[0] in (122,211,214) for m in meta['mats']])
    r=np.memmap(scene/'world.raw',mode='r',dtype='<f4').reshape((-1,26))
    ids=r.view('<u4')[:,24]
    idx=np.concatenate([np.flatnonzero(lookup[ids[i:i+500000]])+i for i in range(0,len(ids),500000)])
    out=out/'beds'
    out.mkdir(exist_ok=True)
    v=r[idx,:24].reshape(-1,6,8)
    q=np.flatnonzero((v[:,0,7]==.5)|(v[:,0,7]==.875))
    assert np.max(np.abs(v[q-1,2,:3]-v[q,1,:3]))<.0002
    v[q-1,2,:]=v[q,2,:];v[q-1,5,:]=v[q,5,:]
    keep=np.ones(len(v),dtype=bool)
    keep[q]=False
    ids=r.view('<u4')[idx[::2][keep],24]
    v=v[keep]
    n=len(v)
    a=v[:,0,:3];b=v[:,1,:3];d=v[:,5,:3]
    p=a+(b-a)*.5+(d-a)*.5
    axes=np.hstack((b-a,d-a))
    extent=np.max(np.abs(axes),axis=1)
    rgb=v[:,0,3:6]
    tree=np.isin(ids,[417,2080,2101,2116,2117,2118,9600])
    # The riverside banyan uses a coloured texture multiplied by an ochre
    # branch tint. Carry its original crown exposure across to our leaf atlas.
    river=ids==417
    sky=np.clip((p[:,1]-28.9)*.139,0,1)
    sun=np.clip((p[:,0]+p[:,2]+151)*.146,0,1)
    rgb[river]*=(.54+.51*sky+.31*sun)[river,None]
    rgb[river,0]*=.645

    rng=np.random.default_rng(125)
    variant=rng.choice([0,1,2],n,p=[.282,.493,.225])
    packed=np.empty((n,8),dtype='<u2')
    x=np.rint((p[:,0]+640)/.006).astype('u4');z=np.rint((p[:,2]+1280)*200).astype('u4')
    y=np.rint((p[:,1]-8)*250).astype('u4')
    assert np.max(x)<262144 and np.max(z)<524288 and np.max(y)<16384 and np.max(extent)<3.199
    packed[:,0]=x&65535
    packed[:,1]=z&65535
    packed[:,2]=((x>>16)<<14)|y
    packed[:,3]=((z>>16)<<13)|(variant.astype('u4')<<11)|np.rint(extent*640).astype('u4')
    colors=packed.view(np.uint8).reshape(n,16)
    colors[:,8:14]=np.clip(np.rint(127+axes/np.maximum(.00001,extent[:,None])*127),0,254)
    colors[:,14]=np.clip(np.rint(rgb[:,1]*140),0,255)
    colors[:,15]=np.clip(np.rint((rgb[:,0]/np.maximum(.01,rgb[:,1])-.31)*178),0,255)
    tiles=np.column_stack((np.floor(p[:,::2]/64).astype(int),tree))
    chunks=np.floor(p[:,::2]/8).astype(int)
    grid=(chunks[:,0]%8)+(chunks[:,1]%8)*8
    meta=[]
    for i,j,l in sorted(set(map(tuple,tiles))):
     use=np.flatnonzero((tiles[:,0]==i)&(tiles[:,1]==j)&(tiles[:,2]==l))
     key=str(i)+'_'+str(j)+('a' if l else '')
     subgrid,counts=np.unique(grid[use],return_counts=True)
     rows=[int(i),int(j),int(l),*np.floor(p[use][:,::2].min(axis=0)-.7).astype(int).tolist(),*np.ceil(p[use][:,::2].max(axis=0)+.7).astype(int).tolist()]
     meta.extend(rows)
     head=[len(subgrid)]
     body=[]
     for u,c in zip(subgrid,counts):
      order=rng.permutation(use[grid[use]==u])
      head.extend((int(u),int(c)))
      body.append(packed[order].tobytes())
     (out/(key+'.bin')).write_bytes(np.array(head,'<u2').tobytes()+b''.join(body))
    Path('bedsData.js').write_text('// Tile indices and occupied bounds in metres. Seven entries per tile.\nexport const beds='+json.dumps(meta,separators=(',',':'))+'\n')
    print('count',n,'tiles',len(meta)//7,'total bytes',sum(p.stat().st_size for p in out.iterdir()))


def exposure(out):
    for i in (1,0):
     a=np.fromfile(f'exposure{i}.raw','u1')
     q=np.rint(np.pad(a.astype('f4'),(0,(-len(a))%4))/255*63).astype('u1')
     m=q.reshape(-1,4)
     packed=m[:,0:3].copy()
     packed[:,0]|=(m[:,3]&3)<<6
     packed[:,1]|=((m[:,3]>>2)&3)<<6
     packed[:,2]|=(m[:,3]>>4)<<6
     (out/f'canopy{i}.bin').write_bytes(packed.tobytes())
     print(len(a),packed.size)


def gallery(out):
    n=1152
    hi=Image.open('roots-hi.png').getchannel(0)
    umbra=hi.filter(ImageFilter.GaussianBlur(1.9)).resize((n,n),Image.Resampling.LANCZOS)
    broad=umbra.filter(ImageFilter.GaussianBlur(n*.020))
    low=np.asarray(broad,dtype='f4')/255
    fine=np.asarray(umbra,dtype='f4')/255
    rng=np.random.default_rng(732)
    def spectrum(span):
        return np.asarray(Image.fromarray(rng.standard_normal((span,span)).astype('f4')).resize((n,n), Image.Resampling.BICUBIC))
    # Local sun holes through a mature crown. Keep the offsets rooted in its
    # measured sunlight projection and taper near the actual bark.
    a=(np.arange(n,dtype='f4')+.5)*48/n-29
    r2=a[:,None]**2+a[None,:]**2
    flecks=spectrum(26)*.43+spectrum(82)*.51+spectrum(223)*.77+spectrum(433)*.41
    exposed=np.clip((flecks-1.06)*1.35,0,1)*np.clip((r2-6.3)*.091,0,1)
    percent=fine*.858+low*.14
    shade=np.clip(percent*(1-.65*exposed),0,1)
    shade=np.maximum(shade,.985*np.exp(-.083*r2))
    sun=Image.fromarray((shade*255).astype('u1'))
    m=176
    grove=Image.new('RGBA',(m*3,m*2))
    for i in range(6):
        s=Image.open(f'species{i}.png').convert('RGBA').resize((m,m),Image.Resampling.LANCZOS)
        px=np.array(s)
        alpha=px[:,:,3]
        assert np.any(alpha),i
        px[:,:,3]=np.clip((alpha.astype('f4')-13)*1.54,0,255)
        grove.paste(Image.fromarray(px),((i%3)*m,(i//3)*m))
    grove.save(out/'grove.webp',quality=83,method=5)
    near=Image.new('L',sun.size)
    patch=Image.frombytes('L',(336,336),Path('contact.raw').read_bytes()).filter(ImageFilter.GaussianBlur(.69))
    near.paste(patch,(22*24,22*24))
    blue=Image.new('L',sun.size,128)
    canopy=Image.frombytes('L',(576,576),Path('flux.raw').read_bytes()).filter(ImageFilter.GaussianBlur(.778))
    blue.paste(canopy,(17*24,17*24))
    mask=Image.merge('RGB',(sun,near,blue))
    mask.save(out/"roots.webp",quality=81,method=6)


def terrain(out, trees):
    out=out/'shade'
    out.mkdir(exist_ok=True)
    points=collections.defaultdict(list)
    for x,z,y,sp,s,wide,bright,yaw in trees:
        i,j=int(x//128),int(z//128)
        for u in range(i-1,i+2):
            for v in range(j-1,j+2):
                dx=x-128*u
                dz=z-128*v
                if -6<dx<134 and -6<dz<134:
                    points[u,v].append((dx,dz,(s*5.8 if sp==5 else s*.78)*wide))
    def zone(args):
        i,j=args
        source=Image.open(f'project{i}_{j}.png').getchannel(0)
        keys=[]
        for u in range(i,i+4):
            for v in range(j,min(j+4,7)):
                if not (-6<=u<=9 and -12<=v<=6): continue
                x,z=(u-i)*1024,(v-j)*1024
                im=source.crop((x,z,x+1024,z+1024))
                size=512 if -5<=u<=7 and -9<=v<=4 else 256
                if -3<=u<=1 and -3<=v<=1: size=640
                core=np.asarray(im.filter(ImageFilter.GaussianBlur(1.12)).resize((size,size),Image.Resampling.LANCZOS),dtype='f4')
                outer=np.asarray(im.resize((128,128),Image.Resampling.BILINEAR).filter(ImageFilter.GaussianBlur(.94)).resize((size,size),Image.Resampling.BILINEAR),dtype='f4')
                array=core*.735+outer*.158
                for px,pz,rad in points[u,v]:
                    px,pz,r=px*size/128,pz*size/128,max(.82,rad*size/128)
                    x0,x1=max(0,int(px-2*r)),min(size,int(px+2*r)+1)
                    z0,z1=max(0,int(pz-2*r)),min(size,int(pz+2*r)+1)
                    if x0>=x1 or z0>=z1: continue
                    f=(np.arange(x0,x1)+.5-px)/r
                    g=(np.arange(z0,z1)+.5-pz)/r
                    ao=np.maximum(0,1-(f[None,:]**2+g[:,None]**2)*.254)**3
                    src=array[z0:z1,x0:x1]
                    src+=(255-src)*ao*.87
                if array.max()<7: continue
                key=f'{u}_{v}'
                keys.append(key)
                Image.fromarray(array.astype('u1')).save(out/(key+'.webp'),quality=66 if size<640 else 75,method=4)
        return keys
    with cf.ThreadPoolExecutor(4) as ex:
        keys=sum(ex.map(zone,[(i,j) for i in range(-6,10,4) for j in range(-12,7,4)]),[])
    (out/'index.json').write_text(json.dumps(sorted(keys),separators=(',',':')))
    print(len(keys),sum(p.stat().st_size for p in out.glob('*.webp')),'B')
