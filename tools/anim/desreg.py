import re,json,sys
sys.path.insert(0,'/home/claude/work');from register import reg
from PIL import Image
V='/home/claude/varvedok/';E=V+'assets/enemies/'
R=json.load(open('des_res.json'))
INR={'thief','slime','shaman','golem','worm'}
def sub(path,pat,rep):
  s=open(V+path,encoding='utf-8').read();s2,n=re.subn(pat,rep,s,count=1);open(V+path,'w',encoding='utf-8').write(s2);return n
for k,(res,fg) in R.items():
  w=res[k+'_w'];arr='[%d,%d,%d]'%(w[0],w[1],fg)
  r=dict(res)
  if k not in INR:r.pop(k+'_w')
  reg(k,r,fg)
  if k=='scorpqueen':n=sub('js/lords.js',r'scorpqueen:\[\d+,\d+,\d+\]','scorpqueen:'+arr)
  elif k in('thief','slime','shaman','mummy','mummypriest'):n=sub('js/desert.js',r'EWALK\.%s=\[\d+,\d+,\d+\]'%k,'EWALK.%s=%s'%(k,arr))
  elif k=='jackal':n=sub('js/desert.js',r'jackal:\[\d+,\d+,\d+\]','jackal:'+arr)
  elif k in('nomadork','sandgob','vulture','sandtroll','guardian'):n=sub('js/desert.js',r"'%s',\[\d+,\d+,\d+\]"%k,"'%s',%s"%(k,arr))
  else:n=1
  print(k,arr,'patched' if n else 'NOT PATCHED')
  s=open(V+'sw.js',encoding='utf-8').read()
  for t in 'wad':
    f='"assets/enemies/%s_%s.webp"'%(k,t)
    if k+'_'+t in res and f not in s:s=s.replace('"assets/enemies/thief_w.webp"','"assets/enemies/thief_w.webp", '+f,1)
  open(V+'sw.js','w',encoding='utf-8').write(s)
# kis skarabeusz: a nagy lapjai kicsinyítve (járás), támadás/halál aliasszal
res,fg=R['slime'];w=res['slime_w'];q=.6
im=Image.open(E+'slime_w.webp');im.resize((round(im.width*q),round(im.height*q)),Image.LANCZOS).save(E+'mini_w.webp',quality=88,method=6)
fw=round(w[0]*q);fh=round(im.height*q);arr='[%d,%d,%d]'%(fw,fh,round(fg*q))
print('mini',arr,sub('js/desert.js',r'EWALK\.mini=\[\d+,\d+,\d+\]','EWALK.mini='+arr),sub('js/render.js',r'\bmini:\[\d+,\d+,\d+\]','mini:'+arr))
sub('js/anim2.js',r"const ALIAS=\{warboar:'rider',gobchief:'goblin'\}","const ALIAS={warboar:'rider',gobchief:'goblin',mini:'slime'}")
