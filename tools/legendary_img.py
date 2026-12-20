import sys,numpy as np
from PIL import Image
from collections import deque
def unbg(im,dark):
  a=np.array(im.convert('RGBA')).astype(int);h,w=a.shape[:2];rgb=a[...,:3]
  bgm=(rgb.max(2)<28) if dark else ((rgb.min(2)>225)&(rgb.max(2)-rgb.min(2)<16))
  seen=np.zeros((h,w),bool);q=deque()
  for x in range(w):
    for y in(0,h-1):
      if bgm[y,x] and not seen[y,x]:seen[y,x]=1;q.append((y,x))
  for y in range(h):
    for x in(0,w-1):
      if bgm[y,x] and not seen[y,x]:seen[y,x]=1;q.append((y,x))
  while q:
    y,x=q.popleft()
    for dy,dx in((1,0),(-1,0),(0,1),(0,-1)):
      ny,nx=y+dy,x+dx
      if 0<=ny<h and 0<=nx<w and bgm[ny,nx] and not seen[ny,nx]:seen[ny,nx]=1;q.append((ny,nx))
  a[...,3]=np.where(seen,0,a[...,3]);return Image.fromarray(a.astype('uint8'))
def norm(im):
  al=np.array(im)[...,3];ys,xs=np.where(al>40);im=im.crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
  im.thumbnail((256,256),Image.LANCZOS);c=Image.new('RGBA',(256,256),(0,0,0,0));c.paste(im,((256-im.width)//2,256-im.height),im);return c
src,k=sys.argv[1],sys.argv[2]
im=Image.open(src)
if im.mode!='RGBA' or np.array(im.convert('RGBA'))[...,3].min()==255:
  a=np.array(im.convert('RGB'));im=unbg(im,a[:8,:8].mean()<60)
norm(im).save(f'/home/claude/varvedok/assets/towers/{k}_L.png',optimize=True)
print(k,'ok')
