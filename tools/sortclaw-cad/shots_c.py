"""Thumbnails of the detailed Design C viewer: /opt/batchzero/venv/bin/python shots_c.py OUT_DIR SHOT_DIR"""
import sys, os
from playwright.sync_api import sync_playwright
out, shots = sys.argv[1], sys.argv[2]
os.makedirs(shots, exist_ok=True)
errs = []
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'])
    pg = b.new_page(viewport={'width': 640, 'height': 640}, device_scale_factor=1.5)
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('file://' + os.path.abspath(os.path.join(out, 'sortclaw-c-detail-3d.html'))); pg.wait_for_timeout(3500)
    pg.evaluate("() => { const d=document.getElementById('dims'); if(d.classList.contains('on')) d.click(); }")
    pg.add_style_tag(content="header,footer,#labels{visibility:hidden!important}")
    pg.evaluate("() => { document.getElementById('card').style.position='fixed'; document.getElementById('card').style.top='640px'; window.dispatchEvent(new Event('resize')); }")
    for k in ('tower', 'top', 'claw', 'base', 'setup'):
        pg.evaluate(f"() => document.querySelector('[data-f={k}]').click()"); pg.wait_for_timeout(2200)
        pg.screenshot(path=os.path.join(shots, f'c-{k}.png'))
    b.close()
print('errors', errs)
