import json,sys
from playwright.sync_api import sync_playwright
diffs=sys.argv[1].split(',') if len(sys.argv)>1 else ['normal']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    pg=b.new_page(viewport={'width':390,'height':760});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/varvedok/index.html');pg.wait_for_timeout(500);pg.add_script_tag(path='/home/claude/sim/bot_old.js')
    for d in diffs:
      for sk in (1,.6):
        pg.evaluate(f'BOT.skill={sk}')
        row=[]
        for i in range(10):
            pg.evaluate("wipeSave()")
            r=pg.evaluate(f"BOT.play({i},'{d}')")
            row.append(f"{i+1}:{'W' if r['win'] else 'L'}{r['stars'] if r['win'] else r['wave']}")
        print(d,sk,' '.join(row))
    print(errs[:3]);b.close()
