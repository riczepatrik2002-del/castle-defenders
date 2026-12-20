import sys,json,numpy as np
from PIL import Image
sys.path.insert(0,'/home/claude/work');import sheet3
E='/home/claude/varvedok/assets/enemies/'
L=[('nomadork',3),('jackal',3),('mummy',3),('sandgob',3),('thief',3),('slime',3),('vulture',2),('guardian',3),('shaman',3),('golem',3),('sandtroll',3),('mummypriest',3),('worm',3),('scorpqueen',2)]
OLD={'nomadork':[137,153,149],'jackal':[160,118,114],'mummy':[147,148,144],'sandgob':[133,135,131],'thief':[147,138,134],'slime':[130,93,89],'vulture':[106,109,105],'guardian':[128,148,144],'shaman':[133,150,146],'golem':[144,157,151],'sandtroll':[135,142,138],'mummypriest':[118,151,147],'worm':[169,154,150],'scorpqueen':[153,154,150]}
def area0(p,fw):
  a=np.array(Image.open(p).convert('RGBA'))[...,3][:, :fw];return (a>40).sum(),a.shape[0]
out={}
only=sys.argv[1:]
for i,(k,r) in enumerate(L,1):
  if only and k not in only:continue
  ns=[8,6,6] if r==3 else [8,6];nm=[k+'_w',k+'_a',k+'_d'] if r==3 else [k+'_w',k+'_d']
  try:res=sheet3.build(f'/home/claude/work/des/{i}.png',ns,nm,150)
  except AssertionError as e:print('ROWS',k,e);continue
  fo=OLD[k];ao,_=area0(E+k+'_w_v1.webp',fo[0]);an,_=area0(E+k+'_w.webp',res[k+'_w'][0])
  fg=round(fo[2]*np.sqrt(an/ao));out[k]=(res,fg);print(k,'fg',fg)
json.dump(out,open('/home/claude/work/des_res.json','w'))
