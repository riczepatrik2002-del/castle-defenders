from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    pg=b.new_page(viewport={'width':390,'height':760});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/varvedok/index.html');pg.wait_for_timeout(500)
    pg.add_script_tag(path='/home/claude/sim/bot.js');pg.add_script_tag(path='/home/claude/sim/normal.js')
    print(pg.evaluate("""(()=>{NORMAL(1);const o=[];for(const sk of[1,.6]){BOT.skill=sk;const g0=SAVE.glory;
      const _sg=startGame;startGame=function(i){startGame=_sg;startEndless()};
      LEVELS.push(LEVELS[9]);const r=BOT.play(LEVELS.length-1,'normal');LEVELS.pop();
      const lv=S.towers.map(t=>t.l+(t.br?'b':'')).join(',');o.push(`skill ${sk}: wave ${S.wave} towers [${lv}] glory +${SAVE.glory-g0}`)}return o.join('\\n')})()"""))
    print(errs[:3]);b.close()
