# Uso: python3 enmarcar.py <slug> <carpeta-en-img/img> <captura1.png> ...
# Arma capturas con marco (1722x914), copia sin marco (1400x672) y vitrina (960x461).
import sys, glob, os
from PIL import Image, ImageDraw, ImageFilter
slug, folder, files = sys.argv[1], sys.argv[2], sys.argv[3:]
bg_src=Image.open('public/img/img/yellow-web/yellow-01.webp').convert('RGB'); W,H=bg_src.size
bg=Image.new('RGB',(W,H))
for y in range(H):
    l=bg_src.getpixel((20,y)); r=bg_src.getpixel((W-20,y))
    for x in range(W):
        t=x/W; bg.putpixel((x,y),tuple(round(l[i]*(1-t)+r[i]*t) for i in range(3)))
L,T,R,B=69,105,1653,809; cw,ch=R-L,B-T
out=f'public/img/img/{folder}'; sm=f'public/sinmarco/img/img/{folder}'
for d in (out,sm):
    os.makedirs(d,exist_ok=True)
    for old in glob.glob(d+'/*'): os.remove(old)
for i,f in enumerate(files,1):
    shot=Image.open(f).convert('RGB'); sw,sh=shot.size
    nh=round(sh*cw/sw)
    s=shot.resize((cw,nh),Image.LANCZOS).crop((0,0,cw,ch)) if nh>=ch else shot.resize((round(sw*ch/sh),ch),Image.LANCZOS).crop((0,0,cw,ch))
    c=bg.copy()
    sd=Image.new('L',(W,H),0); ImageDraw.Draw(sd).rounded_rectangle((L,T+14,R,B+14),22,fill=110)
    c.paste((10,20,50),(0,0),sd.filter(ImageFilter.GaussianBlur(22)))
    m=Image.new('L',(cw,ch),0); ImageDraw.Draw(m).rounded_rectangle((0,0,cw-1,ch-1),22,fill=255)
    c.paste(s,(L,T),m)
    name=f'{slug}-{i:02d}.webp'
    c.save(f'{out}/{name}','WEBP',quality=84)
    h=round(sw*672/1400); shot.crop((0,0,sw,min(sh,h))).resize((1400,672),Image.LANCZOS).save(f'{sm}/{name}','WEBP',quality=84)
    if i==1: shot.crop((0,0,sw,round(sw*461/960))).resize((960,461),Image.LANCZOS).save(f'public/img/vitrina/{slug}.webp','WEBP',quality=84)
print(len(files),'capturas')
