from PIL import Image;import numpy as np
U='/mnt/user-data/uploads/'
L=[np.asarray(Image.open(U+f+'-image.png').convert('RGB')).astype(float) for f in ['53261a84','3dc9d3bb','090c8673']]  # top->bottom: snow, desert, forest
OV=140
H=1536*3-OV*2;out=np.zeros((H,1024,3))
y=0
for i,a in enumerate(L):
  if i==0: out[0:1536]=a; y=1536-OV; continue
  t=np.linspace(0,1,OV)[:,None,None]; t=t*t*(3-2*t)  # smoothstep: 0 = upper image
  out[y:y+OV]=out[y:y+OV]*(1-t)+a[:OV]*t
  out[y+OV:y+1536]=a[OV:]
  y=y+1536-OV
im=Image.fromarray(out.clip(0,255).astype('uint8'));im.save('map_full.png');print(im.size)
im.crop((0,1536-OV-250,1024,1536+250)).save('seam1.png')
s2=1536*2-OV*2;im.crop((0,s2-OV-250,1024,s2+250)).save('seam2.png')
