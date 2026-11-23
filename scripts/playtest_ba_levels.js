// Auto-paddle playtest for Ball Avalanche levels. Usage: node playtest_ba_levels.js [from] [to]
const pw = require('playwright');
const path = require('path');
const from = +(process.argv[2] || 10), to = +(process.argv[3] || 24);
(async () => {
  const browser = await pw.chromium.launch();
  const page = await browser.newPage({ viewport: { width: 420, height: 860 } });
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto('file://' + path.resolve(__dirname, '../public/games/ball-avalanche.html'));
  await page.waitForTimeout(500);
  const btns = await page.$$eval('#levelGrid button', b => b.length);
  const results = [];
  for (let n = from; n <= to; n++) {
    const r = await page.evaluate(async (n) => {
      const B = window.__BA;
      B.startLevel(n);
      let t = 0, firstHole = null;
      const total = B.totalBricks;
      while (t < 420) {
        for (let k = 0; k < 240; k++) {
          const st = B.state;
          if (st === 'clear' || st === 'over') break;
          if (st !== 'play' && st !== 'sweep') { update(1 / 60); continue; }
          // bot: follow the lowest falling ball, otherwise aim back to the door
          let best = null;
          for (const b of B.balls) if (!b.stuck && b.vy > 0 && (!best || b.y > best.y)) best = b;
          if (best) B.paddle = best.x + (Math.random() - 0.5) * 30;
          if (B.balls.some(b => b.stuck)) { const L = B.LEVELS[n]; B.paddle = (L.entrance[0] + L.entrance[1] + 1) * 4 + 30; B.launch(); }
          update(1 / 60); if (typeof updateFx === 'function') updateFx(1 / 60);
          t += 1 / 60;
          if (firstHole === null && B.maxBalls > 4) firstHole = t;
        }
        if (B.state === 'clear' || B.state === 'over' || B.state === 'sweep') break;
        await new Promise(r => setTimeout(r, 0));
      }
      return { n: n + 1, name: B.LEVELS[n].name, state: B.state, secs: Math.round(t), pct: Math.round(B.pct * 100), maxBalls: B.maxBalls, hearts: B.hearts, multiplyAt: firstHole && Math.round(firstHole), bricks: total };
    }, n);
    results.push(r);
    console.log(JSON.stringify(r));
  }
  console.log(JSON.stringify({ levelButtons: btns, errors }));
  await browser.close();
})();
