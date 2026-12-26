// 800x450 card preview for String Slicer: mid-rip in Jingle Bells
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 800, height: 450 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto('file:///opt/nawgames/public/games/string-slicer.html');
  await p.waitForTimeout(600);
  const got = await p.evaluate(() => { const s = __ss; s.paused = true; s.save.tut = 5;
    for (const lv of [10, 7, 12, 16]) { s.start(lv, false); s.bot = true; let n = 0;
      while (n++ < 6000 && s.screen === 'game') { s.step(1); const g = s.G; if (g.st === 'rip' && g.n >= 13 && g.cur > 35 && g.n <= 22) { s.draw(); return [lv, g.n]; } } }
    return null; });
  await p.addStyleTag({ content: '#hb{display:none!important}' });
  await p.screenshot({ path: '/opt/nawgames/public/images/string-slicer-preview.png' });
  console.log('shot', got, 'errors', errs); await b.close();
})();
