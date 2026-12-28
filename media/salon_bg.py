"""Put a softly blurred salon render behind a portrait shot on a plain studio backdrop.
usage: salon_bg.py portrait x0,y0,x1,y1 render x0,y0,x1,y1 out [width]   (boxes as fractions; both 4:5)"""
import sys,numpy as np
from PIL import Image
from scipy import ndimage as nd
P,pb,R,rb,out=sys.argv[1:6]; W=int(sys.argv[6]) if len(sys.argv)>6 else 1200; H=W*5//4
def crop(p,b):
    im=Image.open(p).convert('RGB'); w,h=im.size; b=[float(x) for x in b.split(',')]
    return np.asarray(im.crop((int(b[0]*w),int(b[1]*h),int(b[2]*w),int(b[3]*h))).resize((W,H),Image.LANCZOS),float)/255
im=crop(P,pb); bg=crop(R,rb); k=W/1200
Y,X=np.mgrid[0:H,0:W]; x=X/W-.5; y=Y/H-.5
A=np.stack([np.ones_like(x),x,y,x*x,y*y,x*y,x**3,y**3,x*x*y,x*y*y],-1)
# smooth backdrop model, fitted on clean backdrop only and refined
m=(im.mean(-1)>.5)&(Y<H*.55)&((X<W*.12)|(X>W*.88)|(Y<H*.05))
for _ in range(4):
    C=[np.linalg.lstsq(A[m][::17],im[...,c][m][::17],rcond=None)[0] for c in range(3)]
    B=np.clip(np.stack([A@c for c in C],-1),.05,1); r=im/B
    m=(np.abs(r-1).max(-1)<.035); m=nd.binary_erosion(m,iterations=2)
lum=np.clip(r.min(-1),0,1)
solid=nd.binary_opening(lum<.80,iterations=max(1,int(3*k)))
solid=nd.binary_closing(np.pad(solid,((0,60),(0,0)),mode='edge'),iterations=int(5*k))[:H]
lab,n=nd.label(solid); solid=lab==(1+np.argmax(nd.sum(solid,lab,range(1,n+1))))
holes,n=nd.label(~solid)                       # keep real gaps in the hair, fill highlights on the skin
for i,sl in enumerate(nd.find_objects(holes),1):
    q=holes==i
    if q.sum()<.25*W*H and not m[q].mean()>.5: solid|=q
core=nd.binary_erosion(np.pad(solid,((0,20),(0,0)),mode='edge'),iterations=max(1,int(6*k)))[:H]
S=nd.gaussian_filter(core.astype(float),1.6*k)[...,None]
bg=np.stack([nd.gaussian_filter(bg[...,c],11*k,mode='nearest') for c in range(3)],-1)
hair=np.clip((lum-.12)/(.955-.12),0,1)[...,None]           # 1 = clear backdrop, 0 = hair
fringe=bg*hair+im*np.array([.55,.5,.45])*(1-hair)
# small gaps between curls near the outline: swap the old backdrop showing through for the salon
deep=nd.binary_erosion(np.pad(solid,((0,200),(0,0)),mode='edge'),iterations=int(75*k),border_value=1)[:H]
band=nd.gaussian_filter((solid&~deep&(Y<H*.8)).astype(float),4*k)
gap=np.clip((lum-.38)/.42,0,1); gap=(gap*gap*(3-2*gap)*band)[...,None]
inner=im*(1-gap)+bg*np.clip(lum,0,1)[...,None]*gap
o=inner*S+fringe*(1-S)
Image.fromarray((np.clip(o,0,1)*255).astype('uint8')).save(out,quality=95)
Image.fromarray((np.clip(S[...,0],0,1)*255).astype('uint8')).save(out.rsplit('.',1)[0]+'_mask.png')
