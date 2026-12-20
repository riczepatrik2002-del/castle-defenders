# A támadás/halál lapok ne legyenek nagyobbak a járásnál: a 0. kockák alfa-felülete alapján kicsinyít.
import re,json,sys,glob,numpy as np
from PIL import Image
V='/home/claude/varvedok/';E=V+'assets/enemies/'
a=open(V+'js/anim2.js',encoding='utf-8').read()
body=re.search(r'const SHEETS=\{(.*?)\};',a).group(1)
SH={}
for k,ent in re.findall(r'([a-z0-9]+):\{((?:[^{}]|\{[^{}]*\})*)\}',body):
  SH[k]={t:tuple(int(x) for x in re.search(r'n: ?(\d+), ?fw: ?(\d+), ?fh: ?(\d+)',v).groups()) for t,v in re.findall(r'([adl]): ?(\{[^}]*\})',ent)}
SRC={f:open(V+f,encoding='utf-8').read() for f in ['js/render.js','js/desert.js','js/snow.js','js/swamp.js','js/crystal.js','js/volcano.js','js/chapter3.js','js/chapter3.js','js/lords.js']}
def wfw(k):
  for f in ['js/lords.js','js/swamp.js','js/crystal.js','js/volcano.js','js/chapter3.js','js/snow.js','js/desert.js','js/render.js']:
    m=re.search(r"(?:\b%s:|'%s',|EWALK\.%s=)\[(\d+),"%(k,k,k),SRC[f])
    if m:return int(m.group(1))
area=lambda im,fw,i=0:(np.array(im)[...,3][:,i*fw:(i+1)*fw]>40).sum()
apply='--apply' in sys.argv;new={}
for k,S in SH.items():
  fw=wfw(k);w=Image.open(E+k+'_w.webp').convert('RGBA');Aw=np.mean([area(w,fw,i) for i in range(w.width//fw)])
  for t,(n,f,h) in S.items():
    im=Image.open(E+f'{k}_{t}.webp').convert('RGBA');At=area(im,f,0);r=(Aw/At)**.5
    flag='ZSUGORÍT' if r<.97 else ''
    print(f'{k}_{t} r={r:.2f} {flag}')
    if apply and r<.97:
      nf,nh=round(f*r),round(h*r);out=Image.new('RGBA',(nf*n,nh),(0,0,0,0))
      for i in range(n):out.paste(im.crop((i*f,0,(i+1)*f,h)).resize((nf,nh),Image.LANCZOS),(i*nf,0))
      out.save(E+f'{k}_{t}.webp',quality=90,method=6);S[t]=(n,nf,nh)
if apply:
  items=[]
  for k,S in SH.items():items.append(k+':{'+', '.join(f'{t}: {{n: {n}, fw: {f}, fh: {h}}}' for t,(n,f,h) in S.items())+'}')
  a=a.replace(body,','.join(items));open(V+'js/anim2.js','w',encoding='utf-8').write(a)
