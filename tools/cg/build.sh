set -e
rm -rf /home/claude/cg/build && mkdir -p /home/claude/cg/build
cd /home/claude/varvedok
cp -r index.html js assets /home/claude/cg/build/
cd /home/claude/cg/build
rm -f js/cloud.js js/app.js
find assets -name "*_v1.webp" -delete
cp ../cg.js js/cg.js
python3 - <<'PY'
import re
p='index.html';s=open(p,encoding='utf-8').read()
s=s.replace('<link rel="manifest" href="manifest.webmanifest">','<script>try{Object.defineProperty(navigator,\"language\",{get:()=>\"en\"});Object.defineProperty(navigator,\"languages\",{get:()=>[\"en\"]})}catch(e){}</script><script>try{if(parent!==window&&parent.localStorage)Object.defineProperty(window,"localStorage",{configurable:true,get:()=>parent.localStorage})}catch(e){}</script>')
s=s.replace('<script src="js/cloud.js"></script>','<script>var cloudState="off",cloudForce=false;function cloudQueue(){}</script>')
s=s.replace('<script src="js/app.js"></script>','<script src="js/cg.js"></script>')
s=re.sub(r"if\('serviceWorker' in navigator.*?\n",'\n',s)
open(p,'w',encoding='utf-8').write(s)
PY
mv index.html game.html
cp /home/claude/varvedok/tools/cg/wrapper.html index.html
grep -n "cloud" js/*.js | grep -v "^js/lang\|^js/i18n" | head
python3 /home/claude/varvedok/tools/cg/shrink.py /home/claude/cg/build
rm -f /home/claude/cg/castle-defenders-crazygames.zip
zip -qr /home/claude/cg/castle-defenders-crazygames.zip .
ls -la /home/claude/cg/*.zip; find . -type f | wc -l
