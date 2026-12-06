# Feltöltés előtti automata ellenőrzés: szintaxis + minden pálya és menü betöltése hibák nélkül
import asyncio,subprocess,glob,sys,os
from playwright.async_api import async_playwright
SRC=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
import socket,time,atexit
if len(sys.argv)>2:URL=sys.argv[2]
else:
  so=socket.socket();so.bind(('',0));PORT=so.getsockname()[1];so.close()
  srv=subprocess.Popen([sys.executable,'-m','http.server',str(PORT),'--directory',SRC],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);atexit.register(srv.kill);time.sleep(1)
  URL=f'http://localhost:{PORT}/index.html'
bad=0
for f in sorted(glob.glob(SRC+'/js/**/*.js',recursive=True)):
  r=subprocess.run(['node','--check',f],capture_output=True,text=True)
  if r.returncode:bad+=1;print('SZINTAXIS HIBA',f,r.stderr[:300])
async def main():
  global bad
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto(URL);await pg.wait_for_timeout(1500)
    await pg.evaluate("SAVE.seen.qs=1;SAVE.seen.tut=1;for(const l of LEVELS)SAVE.seen['st-'+l.id]=1;for(const l of LEVELS){const s=levelSave(l.id);s.cleared=true;s.stars=3}persist()")
    for scr in["openMap()","openVillage('map')","openSkills('map')","openShop('map')","openHero('map')","openLex('map')","renderSettings();show('settings')"]:
      await pg.evaluate(scr);await pg.wait_for_timeout(250)
      if errs:print('MENÜ HIBA',scr,errs[:2]);bad+=1;errs.clear()
    n=await pg.evaluate("LEVELS.length")
    for i in range(n):
      await pg.evaluate(f"$('#bk').hidden=true;startGame({i})");await pg.wait_for_timeout(300)
      await pg.evaluate("$('#bk').hidden=true;$('#curtain').hidden=true;for(const k of['archer','cannon','mage','barracks']){const sp=SPOTS.find(s=>!S.towers.some(t=>t.x===s.x&&t.y===s.y));if(sp){const t={k,x:sp.x,y:sp.y,l:2,br:0,cd:0,a:-Math.PI/2,spent:0,mode:'first'};if(k==='barracks')setupBarracks(t);S.towers.push(t)}}startWave();S.wave=3;merWaveDone()")
      for _ in range(20):await pg.evaluate("for(let j=0;j<30;j++)update(1/30)")
      st=await pg.evaluate("[S.wave,S.lives,S.enemies.length]")
      if errs:print('PÁLYA HIBA',i,errs[:2]);bad+=1;errs.clear()
    await b.close()
  print('Pályák ellenőrizve:',n)
asyncio.run(main())
print('RENDBEN ✅' if not bad else f'{bad} HIBA ❌');sys.exit(1 if bad else 0)
