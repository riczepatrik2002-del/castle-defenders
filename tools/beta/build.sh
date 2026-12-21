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
s=s.replace('<meta http-equiv="Cache-Control" content="no-cache">','<meta http-equiv="Cache-Control" content="no-cache">\n<script>(function(){try{fetch("ver.txt?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.text():""}).then(function(v){v=(v||"").trim();if(v&&v!=="'+st+'"&&sessionStorage.getItem("vv-vr")!==v){sessionStorage.setItem("vv-vr",v);location.replace(location.pathname+"?v="+v+(location.search?"&"+location.search.slice(1).replace(/(^|&)v=[^&]*/g,""):""))}}).catch(function(){})}catch(e){}})()</script>',1)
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
s=s.replace(a,"const SAVE_KEY=(function(){try{var q=location.search;if(/[?&]uj=reset\\b/.test(q)){localStorage.removeItem('vv-save-new');localStorage.removeItem('vv-save-new-bak');history.replaceState(null,'',location.pathname+'?uj')}if(/[?&]uj\\b/.test(q))sessionStorage.setItem('vv-new','1');return sessionStorage.getItem('vv-new')?'vv-save-new':'vv-save-beta'}catch(e){return 'vv-save-beta'}})();"
 +"try{if(SAVE_KEY==='vv-save-beta'&&!localStorage.getItem(SAVE_KEY)&&localStorage.getItem('vv-save'))localStorage.setItem(SAVE_KEY,localStorage.getItem('vv-save'))}catch(e){}"
 +"try{const q=location.search,K='vv-save-beta-orig';if(/[?&]unlock\\b/.test(q)){if(!localStorage.getItem(K))localStorage.setItem(K,localStorage.getItem(SAVE_KEY)||'null');const m=q.match(/[?&]unlock=(\\d+)/);window.__BETA_UNLOCK=m?+m[1]:99}"
 +"else if(/[?&]restore\\b/.test(q)&&localStorage.getItem(K)!==null){const o=localStorage.getItem(K);if(o&&o!=='null')localStorage.setItem(SAVE_KEY,o);else localStorage.removeItem(SAVE_KEY);localStorage.removeItem(SAVE_KEY+'-bak');localStorage.removeItem(K)}}catch(e){}"
 +"addEventListener('load',()=>{if(!window.__BETA_UNLOCK)return;try{const N=window.__BETA_UNLOCK;if(N<99){for(const [i,l] of LEVELS.entries())if(i>=N*30&&l.id!=='endless'&&SAVE.levels)delete SAVE.levels[l.id];if(N<3){delete SAVE.malgor;for(let c=13;c<=25;c++)delete SAVE.seen['cx'+c];delete SAVE.seen['tower-shadow'];delete SAVE.seen['tower-light']}}for(const [i,l] of LEVELS.entries()){if(l.id==='endless'||i>=N*30)continue;const s=levelSave(l.id);s.cleared=true;s.stars=3;s.rank=3;s.best=Math.max(s.best||0,(l.waves&&l.waves.length)||0)}SAVE.seen.qs=1;if(N>=3){if(typeof BOOK_TYPES!=='undefined')for(const k of BOOK_TYPES)SAVE.seen[k]=1;for(let c=1;c<=25;c++)SAVE.seen['cx'+c]=1;if(!SAVE.malgor)SAVE.malgor='yes'}persist();history.replaceState(null,'',location.pathname);typeof renderMenu==='function'&&renderMenu();typeof mtoast==='function'&&mtoast(N<99?'BETA: az első '+N+' fejezet feloldva (nehéz) ✅':'BETA: minden pálya és képregény feloldva (nehéz) ✅')}catch(e){console.error(e)}})")
open(p,'w',encoding='utf-8').write(s)
PY
rm -f js/cloud.js
rm -rf assets/music/*.wav 2>/dev/null || true
echo "Béta kész: $(find . -type f | wc -l) fájl, $(du -sh . | cut -f1)"
