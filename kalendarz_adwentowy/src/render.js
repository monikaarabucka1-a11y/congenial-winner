// node render.js [name ...]  -> ../grafiki/<name>.png
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const dir = path.join(__dirname, 'html'), out = path.join(__dirname, '..', 'grafiki');
  fs.mkdirSync(out, { recursive: true });
  let names = process.argv.slice(2);
  if (!names.length) names = fs.readdirSync(dir).filter(f => f.endsWith('.html')).map(f => f.slice(0, -5));
  const b = await chromium.launch();
  for (const n of names) {
    const h = n.includes('post') ? 1350 : 1920;
    const p = await b.newPage({ viewport: { width: 1080, height: h } });
    await p.goto('file://' + path.join(dir, n + '.html'));
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(out, n + '.png') });
    await p.close();
    console.log(n);
  }
  await b.close();
})();
