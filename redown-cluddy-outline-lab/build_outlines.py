"""Build recolorable, transparent PNG line masks from committed originals."""
from pathlib import Path
import json
from PIL import Image, ImageFilter, ImageOps
from collections import deque
root=Path(__file__).resolve().parent
out=root/"outlines"
out.mkdir(exist_ok=True)
categories={"cute.png":"smiling","dumbface.png":"funny","wow.png":"funny","dropbox.png":"other"}
manifest=[]
for src in sorted((root/"originals").iterdir()):
    if src.suffix.lower() not in {".png",".jpg",".jpeg",".webp"}: continue
    im=Image.open(src).convert("RGBA")
    im.thumbnail((384,384),Image.Resampling.LANCZOS)
    w,h=im.size
    px=list(im.getdata())
    fg=[a>28 for r,g,b,a in px]
    if sum(not x for x in fg)<w*h*.01:
        corners=[px[i] for i in (0,w-1,(h-1)*w,w*h-1)]
        bg=tuple(sum(p[k] for p in corners)/4 for k in range(3))
        q=deque()
        seen=set()
        def add(i):
            if i in seen: return
            seen.add(i)
            if sum((px[i][k]-bg[k])**2 for k in range(3))<52**2:
                fg[i]=False
                q.append(i)
        for x in range(w): add(x);add((h-1)*w+x)
        for y in range(h): add(y*w);add(y*w+w-1)
        while q:
            i=q.popleft();x=i%w;y=i//w
            if x: add(i-1)
            if x<w-1: add(i+1)
            if y: add(i-w)
            if y<h-1: add(i+w)
    matte=Image.new("L",(w,h));matte.putdata([255 if v else 0 for v in fg])
    box=matte.getbbox()
    if not box: raise ValueError(f"No foreground: {src.name}")
    gray=ImageOps.grayscale(im)
    smooth=gray.filter(ImageFilter.MedianFilter(3))
    edges=smooth.filter(ImageFilter.FIND_EDGES)
    boundary=ImageOps.invert(matte.filter(ImageFilter.MinFilter(3)))
    a=[]
    for f,g,e,b in zip(matte.getdata(),smooth.getdata(),edges.getdata(),boundary.getdata()):
        if not f: a.append(0);continue
        dark=max(0,min(1,(100-g)/55))
        edge=max(0,min(1,(e-25)/90))
        a.append(round(255*max(b/255,dark*.9,edge*.65)))
    alpha=Image.new("L",(w,h));alpha.putdata(a)
    mask=Image.new("RGBA",(w,h),"white");mask.putalpha(alpha)
    mask=mask.crop(box)
    target=out/(src.stem+".png")
    mask.save(target,optimize=True)
    manifest.append({"id":src.stem,"name":src.name,"original":"originals/"+src.name,"outline":"outlines/"+target.name,"category":categories.get(src.name,"unclassified"),"reviewed":False})
(root/"manifest.json").write_text(json.dumps(manifest,indent=2)+"\n")
print(f"Generated {len(manifest)} outline masks")

# Regenerate the workshop's deployed asset index from the completed library.
import runpy
runpy.run_path(str(root.parent / 'redown-mini-015-presentation-lab' / 'build_workshop_catalog.py'), run_name='__main__')
