"""Thumbnails of each design viewer (also used to eyeball the CAD).
Usage: /opt/batchzero/venv/bin/python make_shots.py OUT_DIR SHOT_DIR"""
import sys, os
from playwright.sync_api import sync_playwright
out, shots = sys.argv[1], sys.argv[2]
os.makedirs(shots, exist_ok=True)
HIDE = "header,footer,#labels{visibility:hidden!important}"
errs = []
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'])
    for k in 'abc':
        pg = b.new_page(viewport={'width': 640, 'height': 560}, device_scale_factor=1.5)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto('file://' + os.path.abspath(os.path.join(out, f'sortclaw-{k}-3d.html'))); pg.wait_for_timeout(3000)
        if pg.query_selector('#dims.on'):
            pg.click('#dims'); pg.wait_for_timeout(200)
        pg.add_style_tag(content=HIDE)
        pg.evaluate("() => { document.getElementById('card').style.position='fixed'; document.getElementById('card').style.top='560px'; window.dispatchEvent(new Event('resize')); }")
        pg.wait_for_timeout(2500)
        pg.screenshot(path=os.path.join(shots, f'sortclaw-{k}.png'))
        pg.evaluate("() => document.querySelector('[data-v=front]').click()"); pg.wait_for_timeout(1500)
        pg.screenshot(path=os.path.join(shots, f'sortclaw-{k}-front.png'))
        pg.evaluate("() => document.querySelector('[data-v=iso]').click()"); pg.wait_for_timeout(900)
        pg.evaluate("() => document.querySelector('[data-f=claw]').click()"); pg.wait_for_timeout(2000)
        pg.screenshot(path=os.path.join(shots, f'sortclaw-{k}-claw.png'))
        pg.close()
    b.close()
print('errors', errs)
