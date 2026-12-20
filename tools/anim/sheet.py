# fehér hátterű, egy sorban álló n kockás lapból játékba illő animációs csík (alulra igazítva, középre a lábaknál)
import sys,numpy as np
from PIL import Image
from collections import deque
sys.path.insert(0,'/home/claude/varvedok/tools')
def unbg(im):
  a=np.array(im.convert('RGBA')).astype(int);h,w=a.shape[:2];rgb=a[...,:3]
  bgm=(rgb.min(2)>222)&(rgb.max(2)-rgb.min(2)<20)
  seen=np.zeros((h,w),bool);q=deque([(y,x) for x in range(w) for y in(0,h-1) if bgm[y,x]]+[(y,x) for y in range(h) for x in(0,w-1) if bgm[y,x]])
  for y,x in q:seen[y,x]=1
  while q:
    y,x=q.popleft()
    for dy,dx in((1,0),(-1,0),(0,1),(0,-1)):
      ny,nx=y+dy,x+dx
      if 0<=ny<h and 0<=nx<w and bgm[ny,nx] and not seen[ny,nx]:seen[ny,nx]=1;q.append((ny,nx))
  # puha szél: a háttér melletti világos pixelek átlátszóbbak
  al=np.where(seen,0,255).astype(float)
  import scipy.ndimage as _nd
  near=_nd.binary_dilation(seen,iterations=2)
  edge=(~seen)&near&(rgb.min(2)>200)
  al[edge]=np.clip((255-rgb.min(2)[edge])*4,60,255)
  a[...,3]=al;return Image.fromarray(a.astype('uint8'))
def frames(im,n):
  al=np.array(im)[...,3];col=(al>40).sum(0);W=im.width;segs=[];x=0
  while x<W:
    if col[x]>0:
      s=x
      while x<W and col[x]>0:x+=1
      segs.append([s,x])
    else:x+=1
  segs=[s for s in segs if s[1]-s[0]>=3]
  while len(segs)>n:
    i=min(range(len(segs)-1),key=lambda i:segs[i+1][0]-segs[i][1]);segs[i]=[segs[i][0],segs[i+1][1]];del segs[i+1]
  while len(segs)<n:
    i=max(range(len(segs)),key=lambda i:segs[i][1]-segs[i][0]);a,b=segs[i];w=b-a
    cut=min(range(a+int(w*.35),a+int(w*.75)),key=lambda x:col[x]);segs[i:i+1]=[[a,cut],[cut+1,b]]
  assert len(segs)==n,('kevés kocka',len(segs))
  return [tuple(s) for s in segs]
def build(src,n,dst,fig,portrait=None):
  im=unbg(Image.open(src));al=np.array(im)[...,3];fr=[]
  for x0,x1 in frames(im,n):
    sub=al[:,x0:x1];ys,xs=np.where(sub>40);y0,y1=ys.min(),ys.max()+1
    c=im.crop((x0,y0,x1,y1));import scipy.ndimage as nd;ca=np.array(c);lb,k=nd.label(ca[...,3]>40)
    if k>1:
      sz=nd.sum(np.ones_like(lb),lb,range(1,k+1));big=sz.max();keep=[i+1 for i in range(k) if sz[i]>=big*.04]
      ca[...,3]=np.where(np.isin(lb,keep)|(ca[...,3]<=40)&(nd.binary_dilation(np.isin(lb,keep),iterations=3)),ca[...,3],0);c=Image.fromarray(ca)
      ys2,xs2=np.where(ca[...,3]>40);c=c.crop((xs2.min(),ys2.min(),xs2.max()+1,ys2.max()+1))
    a=np.array(c)[...,3];hh=a.shape[0];low=a[int(hh*.7):]
    yy,xx=np.where(low>40);anc=xx.mean() if len(xx) else a.shape[1]/2
    fr.append((c,anc))
  s=fig/fr[0][0].height
  fr=[(c.resize((max(1,round(c.width*s)),max(1,round(c.height*s))),Image.LANCZOS),anc*s) for c,anc in fr]
  half=max(max(a,c.width-a) for c,a in fr);fw=int(2*half)+4;fh=max(c.height for c,a in fr)+2
  out=Image.new('RGBA',(fw*n,fh),(0,0,0,0))
  for i,(c,a) in enumerate(fr):out.paste(c,(i*fw+round(fw/2-a),fh-c.height),c)
  out.save(dst);print(dst,'fw',fw,'fh',fh,'fig',fig)
  return fw,fh
if __name__=='__main__':
  build(sys.argv[1],int(sys.argv[2]),sys.argv[3],int(sys.argv[4]))
