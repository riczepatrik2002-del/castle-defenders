import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    pg=b.new_page(viewport={'width':390,'height':760});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/varvedok/index.html');pg.wait_for_timeout(500)
    pg.add_script_tag(path='/home/claude/sim/bot.js');pg.add_script_tag(path='/home/claude/sim/probe.js')
    for sk in sys.argv[2].split(','):
        print(sk,pg.evaluate(f"PROBE({sk},[{sys.argv[1]}])"),flush=True)
    print(errs[:3]);b.close()
