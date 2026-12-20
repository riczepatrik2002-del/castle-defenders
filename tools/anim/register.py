# Beépíti a kivágott lapokat a játékba: EWALK (render.js), SHEETS (anim2.js), sw.js gyorsítótár; a szörnyet kiveszi a kódos deformálásból.
import re,sys,json
V='/home/claude/varvedok/'
def reg(k,res,fig):
  r=open(V+'js/render.js',encoding='utf-8').read()
  w=res.get(k+'_w')
  if w:
    r2=re.sub(r'(\b%s:)\[\d+,\d+,\d+\]'%re.escape(k),r'\g<1>[%d,%d,%d]'%(w[0],w[1],fig),r,count=1)
    if r2==r and ('%s:['%k) not in r:r2=r.replace('const EWALK={','const EWALK={%s:[%d,%d,%d],'%(k,w[0],w[1],fig),1)
    open(V+'js/render.js','w',encoding='utf-8').write(r2)
  a=open(V+'js/anim2.js',encoding='utf-8').read()
  ent={}
  if k+'_a' in res:ent['a']={'n':res[k+'_a'][2],'fw':res[k+'_a'][0],'fh':res[k+'_a'][1]}
  if k+'_d' in res:ent['d']={'n':res[k+'_d'][2],'fw':res[k+'_d'][0],'fh':res[k+'_d'][1]}
  if k+'_l' in res:ent['l']={'n':res[k+'_l'][2],'fw':res[k+'_l'][0],'fh':res[k+'_l'][1]}
  js=k+':'+json.dumps(ent).replace('"','')
  m=re.search(r'const SHEETS=\{(.*?)\};',a);body=m.group(1)
  body=re.sub(r'(^|,)%s:\{a?[^}]*\}[^,]*\}?'%re.escape(k),'',body) if (k+':{') in body else body
  items=[x for x in re.findall(r'[a-z0-9]+:\{(?:[^{}]|\{[^{}]*\})*\}',body) if not x.startswith(k+':')]
  items.append(js);a=a[:m.start(1)]+','.join(items)+a[m.end(1):]
  a=re.sub(r"\['([a-z0-9',]*)'\]\);",lambda mm:"['"+"','".join([x for x in mm.group(1).split("','") if x!=k])+"']);",a,count=1)
  open(V+'js/anim2.js','w',encoding='utf-8').write(a)
  s=open(V+'sw.js',encoding='utf-8').read()
  for t in ['a','d','l']:
    f='"assets/enemies/%s_%s.webp"'%(k,t)
    if k+'_'+t in res and f not in s:s=s.replace('"assets/enemies/%s_w.webp"'%k,'"assets/enemies/%s_w.webp", %s'%(k,f),1)
  open(V+'sw.js','w',encoding='utf-8').write(s)
if __name__=='__main__':
  reg(sys.argv[1],json.loads(sys.argv[2]),int(sys.argv[3]))
