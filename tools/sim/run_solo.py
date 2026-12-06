import sys
from playwright.sync_api import sync_playwright
d=sys.argv[1] if len(sys.argv)>1 else 'normal'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    pg=b.new_page(viewport={'width':390,'height':760});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/varvedok/index.html');pg.wait_for_timeout(500);pg.add_script_tag(path='/home/claude/sim/bot.js')
    pg.evaluate('BOT.skill=1')
    for k in (sys.argv[2].split(',') if len(sys.argv)>2 else ['archer','cannon','mage','lightning','ballista']):
        pg.evaluate(f"BOT.order=()=>['{k}']")
        row=[];tot=0
        for i in [4,6,8,10,12,14,16,18]:
            pg.evaluate("wipeSave()")
            r=pg.evaluate(f"BOT.play({i},'{d}')")
            w=15 if r['win'] else r['wave'];tot+=w
            row.append(f"{i+1}:{'W' if r['win'] else 'L'+str(r['wave'])}")
        print(k.ljust(9),tot,' '.join(row),flush=True)
    print(errs[:3]);b.close()
