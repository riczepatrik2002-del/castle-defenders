from PIL import Image;import numpy as np,sys
U='/mnt/user-data/uploads/'
G=np.asarray(Image.open(U+'c2fd581d-image.png').convert('RGB').resize((1024,3072),Image.LANCZOS)).astype(float)
F=np.asarray(Image.open(U+'090c8673-image.png').convert('RGB')).astype(float)
gc,fc,OV=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3])
top=G[:gc];bot=F[fc:]
t=np.linspace(0,1,OV)[:,None,None];t=t*t*(3-2*t)
seam=G[gc:gc+OV]*(1-t)+F[fc:fc+OV]*t
out=np.concatenate([top,seam,F[fc+OV:]])
im=Image.fromarray(out.clip(0,255).astype('uint8'));im.save('ch1_v2.png');print(im.size)
im.crop((0,gc-250,1024,gc+OV+250)).save('seam_v2.png')
