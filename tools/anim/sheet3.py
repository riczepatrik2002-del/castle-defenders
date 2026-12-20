# Egy képen több sor (járás / támadás / halál) VAGY külön képek → egyforma léptékű animációs lapok.
import numpy as np,sys,json
from PIL import Image
import scipy.ndimage as nd
sys.path.insert(0,'/home/claude/work')
import sheet2,sheet
def rows(im):
  a=np.array(im)[...,3]>40;r=a.any(1);segs=[];inn=False
  for y,v in enumerate(r):
    if v and not inn:s=y;inn=True
    if not v and inn:segs.append((s,y));inn=False
  if inn:segs.append((s,len(r)))
  segs=[g for g in segs if g[1]-g[0]>20]
  out=[]
  for a0,a1 in segs:
    if out and a0-out[-1][1]<12:out[-1]=(out[-1][0],a1)
    else:out.append((a0,a1))
  return out
def cut(im,n):
  al=np.array(im)[...,3];fr=[]
  for x0,x1 in sheet.frames(im,n):
    sub=al[:,x0:x1];ys,xs=np.where(sub>40);c=im.crop((x0,ys.min(),x1,ys.max()+1));gap=al.shape[0]-1-ys.max()
    ca=np.array(c);lb,k=nd.label(ca[...,3]>40)
    if k>1:
      sz=nd.sum(np.ones_like(lb),lb,range(1,k+1));big=sz.max();keep=[i+1 for i in range(k) if sz[i]>=big*.04]
      ca[...,3]=np.where(np.isin(lb,keep),ca[...,3],0);c=Image.fromarray(ca)
    ys2,xs2=np.where(np.array(c)[...,3]>40);c=c.crop((xs2.min(),ys2.min(),xs2.max()+1,ys2.max()+1))
    a=np.array(c)[...,3];low=a[int(a.shape[0]*.7):];yy,xx=np.where(low>40);fr.append((c,xx.mean() if len(xx) else c.width/2,gap))
  return fr
def pack(fr,s,dst,keepy=False):
  # keepy: az ugrás magasságát megtartja (a legalsó kocka talpvonalához képest), pl. ugráló szörnynél
  g0=min(g for c,a,g in fr)
  fr=[(c.resize((max(1,round(c.width*s)),max(1,round(c.height*s))),Image.LANCZOS),a*s,round((g-g0)*s) if keepy else 0) for c,a,g in fr]
  half=max(max(a,c.width-a) for c,a,g in fr);fw=int(2*half)+4;fh=max(c.height+g for c,a,g in fr)+2
  out=Image.new('RGBA',(fw*len(fr),fh),(0,0,0,0))
  for i,(c,a,g) in enumerate(fr):out.paste(c,(i*fw+round(fw/2-a),fh-c.height-g),c)
  out.save(dst,quality=90,method=6);return fw,fh
def build(srcs,ns,names,fig,outdir='/home/claude/varvedok/assets/enemies',keepy=()):
  """srcs: egy kép (több sorral) vagy képlista; ns: kockaszámok soronként; names: pl. ['wolf_w','wolf_a','wolf_d']"""
  parts=[]
  if isinstance(srcs,str):
    im=sheet.unbg(Image.open(srcs));R=rows(im);assert len(R)==len(ns),(len(R),R)
    for (y0,y1),n in zip(R,ns):parts.append(cut(im.crop((0,y0,im.width,y1)),n))
  else:
    for p,n in zip(srcs,ns):parts.append(cut(sheet.unbg(Image.open(p)),n))
  s=fig/parts[0][0][0].height;res={}
  for fr,nm in zip(parts,names):res[nm]=pack(fr,s,f'{outdir}/{nm}.webp',nm in keepy)+(len(fr),)
  print(json.dumps(res));return res
