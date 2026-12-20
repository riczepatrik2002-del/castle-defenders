import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    pg=b.new_page(viewport={'width':390,'height':760});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/varvedok/index.html');pg.wait_for_timeout(500)
    pg.add_script_tag(path='/home/claude/sim/bot.js');pg.add_script_tag(path='/home/claude/sim/normal.js')
    for sk in sys.argv[1].split(','):
        print('SKILL',sk,pg.evaluate(f"NORMAL({sk},{sys.argv[2] if len(sys.argv)>2 else 0},{sys.argv[3] if len(sys.argv)>3 else 0})"),flush=True)
    print(errs[:3]);b.close()
