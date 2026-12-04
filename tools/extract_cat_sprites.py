# Cuts the two cats out of the AI sprite sheet into clean 128x104-cell sheets.
# Usage: python3 tools/extract_cat_sprites.py <sheet.webp> <out_dir>
import sys, numpy as np, json
from PIL import Image
from scipy import ndimage as nd
src=np.array(Image.open(sys.argv[1]).convert('RGB')).astype(float)
BG=np.array([40,30,40.])
def cut(box):
    x0,y0,x1,y1=box
    c=src[y0:y1,x0:x1]
    mx=c.max(2)
    m=mx>80
    d=nd.binary_dilation(m,iterations=2)
    lab,n=nd.label(d)
    if n==0: raise SystemExit(f'empty {box}')
    sizes=nd.sum(m,lab,range(1,n+1))
    k=int(np.argmax(sizes))+1
    region=nd.binary_fill_holes(lab==k)
    core=nd.binary_fill_holes(m & region)
    a=np.clip((mx-50)/50,0,1)
    a=np.where(core,np.maximum(a,nd.binary_erosion(core,iterations=1)*1.0),a)
    a=np.where(region,a,0)
    rgb=np.where(a[...,None]>0.01,(c-(1-a[...,None])*BG)/np.maximum(a[...,None],0.01),0)
    rgb=np.clip(rgb,0,255)
    out=np.dstack([rgb,a*255]).astype(np.uint8)
    ys,xs=np.where(a>0.05)
    return out[ys.min():ys.max()+1, xs.min():xs.max()+1]
def boxes(dy):
    B={}
    cols={'idle':[(415,515),(538,638),(658,758),(776,872)],
          'walk':[(418,526),(538,642),(658,758),(774,878)],
          'run':[(410,530),(530,650),(650,768),(768,888)]}
    rows={'idle':(42,132),'walk':(138,216),'run':(222,298)}
    for k in cols:
        dk={'idle':dy[0],'walk':dy[1],'run':dy[2]}[k]
        B[k]=[(a,rows[k][0]+dk,b,rows[k][1]+dk) for a,b in cols[k]]
    dr=[(88,170),(170,245),(245,322)]
    for k,(a,b) in {'down':(945,1020),'left':(1065,1185),'right':(1220,1340),'up':(1385,1455)}.items():
        B[k]=[(a,r0+dy[3],b,r1+dy[3]) for r0,r1 in dr]
    for k,(a,b) in {'sit':(325,445),'lie':(515,670),'happy':(755,905),'meow':(985,1115),'sleep':(1240,1370)}.items():
        B[k]=[(a,332+dy[4],b,432+dy[4])]
    return B
CATS={'cat1':(0,0,0,0,0),'cat2':(493,487,482,487,491)}
CW,CH=128,104
meta={}
for name,dy in CATS.items():
    B=boxes(dy)
    frames=[];idx={}
    for k,bl in B.items():
        idx[k]=[]
        for b in bl:
            idx[k].append(len(frames)); frames.append(cut(b))
    cols=8; rows=(len(frames)+cols-1)//cols
    sheet=Image.new('RGBA',(cols*CW,rows*CH),(0,0,0,0))
    for i,f in enumerate(frames):
        h,w=f.shape[:2]
        assert w<=CW and h<=CH,(name,i,w,h)
        sheet.paste(Image.fromarray(f),((i%cols)*CW+(CW-w)//2,(i//cols)*CH+CH-h))
    sheet.save(f'{sys.argv[2]}/{name}.png')
    meta[name]=idx
    print(name,len(frames),[f.shape[:2] for f in frames])
