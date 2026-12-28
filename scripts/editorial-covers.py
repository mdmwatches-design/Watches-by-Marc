from PIL import Image, ImageDraw
import math, random
from pathlib import Path
out=Path(__file__).resolve().parents[1]/'public/editorial'
out.mkdir(exist_ok=True)
W,H=1440,810
for name in ['guide','mechanics','essay']:
    rng=random.Random(631)
    im=Image.new('RGB',(W,H))
    pix=im.load()
    for y in range(H):
        for x in range(W):
            light=12*math.exp(-((x-910)/850)**2-((y-310)/550)**2)
            v=int(23+light+rng.uniform(-2.2,2.2))
            pix[x,y]=(v,v,v+2)
    d=ImageDraw.Draw(im,'RGBA')
    if name=='guide':
        cx,cy=850,405
        for i in range(18):
            r=90+i*19
            d.ellipse((cx-r,cy-r,cx+r,cy+r),outline=(205,201,187,45+i*3),width=1 if i%4 else 3)
        for i in range(60):
            a=i*math.tau/60
            def pt(r):return(cx+r*math.cos(a),cy+r*math.sin(a))
            d.line([pt(440),pt(466 if i%5==0 else 450)],fill=(220,215,202,130),width=2)
        d.line([(250,405),(1260,405)],fill=(183,181,173,35),width=1)
    elif name=='mechanics':
        for cx,cy,r,n in [(790,340,207,36),(1120,550,145,28),(500,610,140,26)]:
            p=[]
            for j in range(n*4):
                a=j*math.tau/(n*4); rr=r+(13 if j%4 in (1,2) else 0)
                p.append((cx+rr*math.cos(a),cy+rr*math.sin(a)))
            d.line(p+[p[0]],fill=(212,210,200,125),width=2)
            for k in (0.32,0.65,0.81):
                q=r*k;d.ellipse((cx-q,cy-q,cx+q,cy+q),outline=(185,183,176,85),width=2)
            for j in range(6):
                a=j*math.tau/6;d.line([(cx+r*.34*math.cos(a),cy+r*.34*math.sin(a)),(cx+r*.8*math.cos(a),cy+r*.8*math.sin(a))],fill=(190,187,178,70),width=2)
    else:
        for j in range(29):
            y=100+j*24
            pts=[(x,y+35*math.sin((x/240)+j*.16)) for x in range(260,1380,4)]
            d.line(pts,fill=(207,203,191,35+int(50*math.sin(j*math.pi/28))),width=2)
        d.line([(360,95),(360,710)],fill=(214,209,196,65),width=1)
    im.save(out/(name+'.webp'),quality=83,method=6)
