from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    pg=b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    pg.goto('file:///home/claude/varvedok/index.html');pg.wait_for_timeout(500);pg.add_script_tag(path='/home/claude/sim/bot.js')
    r=pg.evaluate("""(()=>{BOT.skill=1;const i=27;SAVE.settings.diff='normal';SAVE.settings.auto=true;SAVE.settings.autoT=15;for(const k of Object.keys(TD))SAVE.seen['tower-'+k]=1;for(const k of BOOK_TYPES)SAVE.seen[k]=1;
 startGame(i);S.paused=true;BOT.i=0;const dt=1/30;let t=0,ta=0,log=[];BOT.act();startWave();let lw=-1,ll=S.lives;
 try{while(!S.over&&t<600){update(dt);t+=dt;ta+=dt;if(ta>=.5){ta=0;BOT.act()}if(S.lives!==ll){log.push('w'+S.wave+':'+S.lives+':'+S.enemies.filter(e=>!e.gone).map(e=>e.k).join(','));ll=S.lives}}}catch(e){log.push('ERR '+e.message+' '+e.stack.split('\\n')[1])}
 return log.slice(0,12).join(' | ')+' towers:'+S.towers.map(t=>t.k).join(',')})()""")
    print(r);print(errs[:3]);b.close()
