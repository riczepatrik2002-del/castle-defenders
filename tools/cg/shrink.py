# CrazyGames-build zsugorítása (50 MB-os feltöltési korlát): csak a /home/claude/cg/build másolaton fut
import os,subprocess,sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
B=sys.argv[1] if len(sys.argv)>1 else '/home/claude/cg/build'
for f in ('assets/icon-1024.png','assets/icon-192.png'):
  p=os.path.join(B,f)
  if os.path.exists(p):os.remove(p)
jobs=[]
for r,d,fs in os.walk(B):
  for x in fs:jobs.append(os.path.join(r,x))
def one(p):
  e=p.rsplit('.',1)[-1].lower();t=p+'.tmp'
  if e=='mp3':
    subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-codec:a','libmp3lame','-b:a','48k','-ac','2','-f','mp3',t],check=True)
  elif e=='png':
    r=subprocess.run(['pngquant','--quality=70-95','--speed','3','--force','--output',t,p])
    if r.returncode:return
  elif e=='jpg':
    Image.open(p).convert('RGB').save(t,'JPEG',quality=80,progressive=True)
  elif e=='webp' and os.path.getsize(p)>12000:
    im=Image.open(p);n=getattr(im,'n_frames',1)
    if n>1:return
    im.save(t,'WEBP',quality=72,alpha_quality=60,method=4)
  else:return
  if os.path.getsize(t)<os.path.getsize(p):os.replace(t,p)
  else:os.remove(t)
with ThreadPoolExecutor(2) as ex:list(ex.map(one,jobs))
