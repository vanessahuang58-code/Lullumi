# Paints the Lumiverse spiral (assets/crew/lumiverse-swirl.webp). Run from the repo root: python scripts/crew/lumiverse-swirl.py
import numpy as np
from PIL import Image, ImageFilter
N=1024; rng=np.random.default_rng(7)
y,x=np.mgrid[0:N,0:N]; cx=cy=N/2
dx=(x-cx)/(N/2); dy=(y-cy)/(N/2); r=np.hypot(dx,dy)+1e-6; th=np.arctan2(dy,dx)
# two log-spiral arms
k=3.2
arm=np.zeros_like(r)
for off,w,wd in ((0,1,0.35),(np.pi,1,0.35),(np.pi/2,0.45,0.12),(3*np.pi/2,0.45,0.12)):
    ph=th-k*np.log(r)+off
    arm+=w*np.exp(-((np.angle(np.exp(1j*ph)))**2)/wd)
arm*=np.clip(1-r,0,1)**1.2*np.clip(r*4,0,1)
# speckle stars along arms
dust=rng.random((N,N))
stars=(dust>0.993)*np.clip(arm*2.5,0,1)
core=np.exp(-(r/0.12)**2)+0.35*np.exp(-(r/0.3)**2)
img=np.zeros((N,N,4))
purple=np.array([170,120,255]); blue=np.array([110,150,255]); pink=np.array([255,150,220]); warm=np.array([255,236,200])
mix=(np.sin(th*2+r*6)*0.5+0.5)[...,None]
col=purple*(1-mix)+blue*mix
col=col*(1-np.clip(r*1.6,0,1)[...,None])+pink*np.clip(r*1.6,0,1)[...,None]*0.5+col*0.65*np.clip(r*1.6,0,1)[...,None]
a=np.clip(arm*0.95,0,1)
rgb=col*a[...,None]+warm*core[...,None]
alpha=np.clip(a+core,0,1)
rgb=rgb/np.maximum(alpha[...,None],1e-3)
im=Image.fromarray(np.dstack([np.clip(rgb,0,255),alpha*255]).astype(np.uint8),'RGBA').filter(ImageFilter.GaussianBlur(4))
# add crisp star specks
s=np.array(im).astype(float)
sp=np.clip(stars,0,1)
s[...,:3]=s[...,:3]*(1-sp[...,None])+255*sp[...,None]; s[...,3]=np.maximum(s[...,3],sp*255)
Image.fromarray(s.astype(np.uint8)).resize((768,768),Image.LANCZOS).save('assets/crew/lumiverse-swirl.webp',quality=82)
