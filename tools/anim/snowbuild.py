# Havas szörnyek: kivágás + méret (fg) + beépítés. Használat: python3 snowbuild.py [kulcsok...]
import sys,re,json,numpy as np
from PIL import Image
sys.path.insert(0,'/home/claude/work');import sheet3
from register import reg
V='/home/claude/varvedok/';E=V+'assets/enemies/'
L=[('northork',1,3),('snowwolf',2,3),('icebat',3,2),('northknight',4,3),('icebeetle',5,3),('furgob',6,3),('snowbandit',7,3),('frosttroll',8,3),('icegolem',9,3),('frostgob',10,3),('frostnecro',11,3),('snowshaman',12,3),('sled',13,3),('northpriest',14,3),('icemage',15,3),('yeti',16,3),
   ('icebear',17,3),('dragon',18,3),('colossus',19,3),('snowtreant',20,3),('icedrake',21,3),('iceworm',22,3),('frostwyrm',23,3)]
SNOW=open(V+'js/snow.js',encoding='utf-8').read()
def where(k):
  if k=='frostwyrm':return 'js/lords.js'
  if re.search(r'const WALK=\{[^}]*\b%s:\['%k,SNOW):return 'js/snow.js'
  return 'js/render.js'
def old(k):
  import subprocess;s=subprocess.run(['git','-C',V,'show','HEAD:'+where(k)],capture_output=True,text=True).stdout;m=re.search(r'\b%s:\[(\d+),(\d+),(\d+)\]'%k,s);return [int(x) for x in m.groups()]
area=lambda p,fw:(np.array(Image.open(p).convert('RGBA'))[...,3][:,:fw]>40).sum()
only=sys.argv[1:];out={}
for k,i,r in L:
  if only and k not in only:continue
  import os
  if not os.path.exists(f'/home/claude/work/snow/{i}.png'):continue
  if not os.path.exists(E+k+'_w_v1.webp'):Image.open(E+k+'_w.webp').save(E+k+'_w_v1.webp',lossless=True)
  ns=[8,6,6] if r==3 else [8,6];nm=[k+'_w',k+'_a',k+'_d'] if r==3 else [k+'_w',k+'_d']
  res=sheet3.build(f'/home/claude/work/snow/{i}.png',ns,nm,150)
  fo=old(k);fg=round(fo[2]*np.sqrt(area(E+k+'_w.webp',res[k+'_w'][0])/area(E+k+'_w_v1.webp',fo[0])))
  w=res[k+'_w'];arr='[%d,%d,%d]'%(w[0],w[1],fg);f=where(k);rr=dict(res)
  if f!='js/render.js':rr.pop(k+'_w')
  reg(k,rr,fg)
  if f!='js/render.js':
    s=open(V+f,encoding='utf-8').read();s=re.sub(r'\b%s:\[\d+,\d+,\d+\]'%k,k+':'+arr,s,count=1);open(V+f,'w',encoding='utf-8').write(s)
  sw=open(V+'sw.js',encoding='utf-8').read()
  for t in 'wad':
    q='"assets/enemies/%s_%s.webp"'%(k,t)
    if k+'_'+t in res and q not in sw:sw=sw.replace('"assets/enemies/thief_w.webp"','"assets/enemies/thief_w.webp", '+q,1)
  open(V+'sw.js','w',encoding='utf-8').write(sw)
  if k=='icebeetle':
    s=open(V+'js/snow.js',encoding='utf-8').read();s=re.sub(r'\bicebeetlem:\[\d+,\d+,\d+\]','icebeetlem:'+arr,s,count=1);open(V+'js/snow.js','w',encoding='utf-8').write(s)
    a=open(V+'js/anim2.js',encoding='utf-8').read()
    if 'icebeetlem' not in a:a=a.replace("mini:'slime'}","mini:'slime',icebeetlem:'icebeetle'}");open(V+'js/anim2.js','w',encoding='utf-8').write(a)
  print(k,f,old(k) if f!='js/render.js' else arr,'fg',fg)
