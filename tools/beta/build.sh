#!/bin/bash
# Béta verzió: /beta/ alá, külön mentéssel, felhő-szinkron és service worker nélkül
set -e
OUT=/home/claude/castle-defenders/beta
rm -rf $OUT && mkdir -p $OUT
cd /home/claude/varvedok
cp -r index.html js assets privacy.html $OUT/
cd $OUT
python3 - <<'PY'
import re
p='index.html';s=open(p,encoding='utf-8').read()
s=s.replace('<link rel="manifest" href="manifest.webmanifest">','')
s=s.replace('<script src="js/cloud.js"></script>','<script>var cloudState="off",cloudForce=false;function cloudQueue(){}</script>')
s=re.sub(r"if\('serviceWorker' in navigator.*?\n",'\n',s)
s=re.sub(r'<title>(.*?)</title>',r'<title>\1 – BÉTA</title>',s,1)
s=s.replace('</body>','<div style="position:fixed;left:50%;top:0;transform:translateX(-50%);opacity:.7;font-size:8px!important;padding:0 6px!important;border-radius:0 0 6px 6px!important;z-index:9999;pointer-events:none;padding:2px 8px;border-radius:8px;background:#c0392bdd;color:#fff;font:800 11px system-ui;letter-spacing:.08em">BÉTA</div>\n</body>')
import time
st=str(int(time.time()))
s=re.sub(r'(src|href)="(js/[^"?]+)"',lambda m:f'{m.group(1)}="{m.group(2)}?b={st}"',s)
s=s.replace('<head>','<head>\n<meta http-equiv="Cache-Control" content="no-cache">',1)
# önfrissítés: ha a böngésző a régi oldalt tartja gyorsítótárban, a friss verzió betöltése
s=s.replace('<meta http-equiv="Cache-Control" content="no-cache">','<meta http-equiv="Cache-Control" content="no-cache">\n<script>(function(){try{fetch("ver.txt?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.text():""}).then(function(v){v=(v||"").trim();if(v&&v!=="'+st+'"&&sessionStorage.getItem("vv-vr")!==v){sessionStorage.setItem("vv-vr",v);location.replace(location.pathname+"?v="+v)}}).catch(function(){})}catch(e){}})()</script>',1)
open('ver.txt','w').write(st)
s=s.replace('</body>','''<script>window.BETA_ERR=function(m){var d=document.getElementById('betaerr');if(!d){d=document.createElement('div');d.id='betaerr';d.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;z-index:9999;background:#8a1010ee;color:#fff;font:12px/1.35 monospace;padding:8px 10px;border-radius:8px;white-space:pre-wrap;word-break:break-all';d.onclick=function(){d.remove()};document.body.appendChild(d)}d.textContent='HIBA (fotózd le és küldd el):\\n'+m};
addEventListener('error',function(e){window.gameErr&&gameErr('js',e.error||e.message)});addEventListener('unhandledrejection',function(e){window.gameErr&&gameErr('promise',e.reason)});</script></body>''',1)
open(p,'w',encoding='utf-8').write(s)
v=open('js/village.js',encoding='utf-8').read().replace('assets/village/bg.jpg','assets/village/bg.jpg?b='+st).replace('.webp"','.webp?b='+st+'"').replace(".webp`",".webp?b="+st+"`")
open('js/village.js','w',encoding='utf-8').write(v)
import glob as _g
for jf in _g.glob('js/**/*.js',recursive=True):
  t=open(jf,encoding='utf-8').read();t2=re.sub(r"(assets/[A-Za-z0-9_/${}.-]+?\.(?:png|jpg|webp))(?=[`'\"])",lambda m:m.group(1)+'?b='+st,t)
  t2=t2.replace('?b='+st+'?b='+st,'?b='+st)
  if t2!=t:open(jf,'w',encoding='utf-8').write(t2)
p='js/save.js';s=open(p,encoding='utf-8').read()
a="const SAVE_KEY='vv-save';"
assert a in s
s=s.replace(a,"const SAVE_KEY='vv-save-beta';try{if(!localStorage.getItem(SAVE_KEY)&&localStorage.getItem('vv-save'))localStorage.setItem(SAVE_KEY,localStorage.getItem('vv-save'))}catch(e){}")
open(p,'w',encoding='utf-8').write(s)
PY
rm -f js/cloud.js
rm -rf assets/music/*.wav 2>/dev/null || true
echo "Béta kész: $(find . -type f | wc -l) fájl, $(du -sh . | cut -f1)"
