// node post_09-12.js — śr 9.12: post świąteczny „Christmas glow” o Hydrogen Pure Glow
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const {execSync} = require('child_process');
const E = require('./build_e3.js');
const {ic, pearl, ring, arrow, bokeh, glitter, spark, LOGO, brush, gsph, bottomBand, sprig, bauble, garland, ph, fade} = E;
E.I.hand = '<path d="M22 34V14a4 4 0 0 1 8 0v16V10a4 4 0 0 1 8 0v20V14a4 4 0 0 1 8 0v24c0 12-7 20-17 20-7 0-11-4-15-10l-6-10a4 4 0 0 1 7-4l7 8"/>';
E.I.sun = '<circle cx="32" cy="32" r="11"/><path d="M32 6v8M32 50v8M6 32h8M50 32h8M14 14l6 6M44 44l6 6M14 50l6-6M44 20l6-6"/>';
E.I.wash = '<path d="M12 58V20a10 10 0 0 1 20 0"/><path d="M24 24h18a9 9 0 0 0-18 0Z"/><path d="M28 33l-2 6M34 33v7M40 33l2 6"/>';
E.I.mask = '<path d="M32 8c-11 0-18 9-18 21 0 13 8 27 18 27s18-14 18-27C50 17 43 8 32 8Z"/><path d="M22 24h20M20 34h24M24 44h16"/>';
E.I.led = '<rect x="12" y="12" width="40" height="40" rx="8"/><circle cx="24" cy="24" r="3"/><circle cx="40" cy="24" r="3"/><circle cx="24" cy="40" r="3"/><circle cx="40" cy="40" r="3"/><circle cx="32" cy="32" r="3"/>';
E.I.needle = '<path d="M12 52 40 24M36 20l8 8M42 14l8 8M47 9l8 8"/><circle cx="16" cy="48" r="2"/>';
E.I.massage = '<path d="M14 40c6-10 12-10 18 0s12 10 18 0"/><path d="M22 20a10 10 0 0 1 20 0"/><path d="M32 10v-4"/>';
E.I.oxygen = '<circle cx="26" cy="34" r="16"/><circle cx="48" cy="18" r="7"/><circle cx="50" cy="42" r="4"/><path d="M20 34a6 6 0 1 0 12 0 6 6 0 1 0-12 0"/>';
const OUT = path.join(__dirname, '..', 'dzien_09-12');
const frame = () => `<div class="a" style="inset:22px;border:1.5px solid rgba(184,144,79,.75);border-radius:6px;z-index:50"></div>`;
const band = (txt, h = 150) => bottomBand(txt).replace('height:118px', `height:${h}px`);
const glowBg = (cx, cy, r) => `<div class="a" style="left:${cx - r}px;top:${cy - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:radial-gradient(circle,rgba(255,236,196,.95),rgba(240,208,150,.45) 40%,rgba(240,208,150,0) 70%)"></div>`;
const darkPill = (k, a, b, top) => `<div class="a" style="left:90px;right:90px;top:${top}px;border-radius:120px;padding:24px 40px 24px 24px;display:flex;align-items:center;gap:30px;background:linear-gradient(180deg,#4a3527,#2b1e16);border:2px solid rgba(226,196,143,.7);box-shadow:0 26px 50px -20px rgba(0,0,0,.5)">
   <div class="pearl" style="width:116px;height:116px">${ic(k, 62)}</div><div><div class="cz gl" style="font-size:42px">${a}</div><div class="bd" style="font-size:38px;color:#f3e3c4">${b}</div></div></div>`;
const lightCard = (k, a, b, top) => `<div class="a" style="left:80px;right:80px;top:${top}px;border-radius:30px;padding:28px 40px;text-align:center;background:linear-gradient(180deg,rgba(255,252,246,.96),rgba(246,234,214,.96));border:2px solid #c49d5e;box-shadow:0 26px 50px -20px rgba(0,0,0,.45)">
  ${k ? `<div style="font-size:22px;letter-spacing:.34em;font-weight:600;color:#8a6534">${k}</div>` : ''}<div class="cz" style="font-size:56px;color:#2a1f17;margin-top:6px">${a}</div>${b ? `<div class="sc g" style="font-size:88px;padding-bottom:6px">${b}</div>` : ''}</div>`;

const pieces = [];
const add = (name, w, h, html, tr) => pieces.push([name, w, h, html, tr]);

const {seal, giftBox, bub} = E;
const {branch, glassBauble, warmLights} = require('./fir.js');
E.I.shieldsp = '<path d="M32 7 51 14v15c0 14-8 23-19 27C21 52 13 43 13 29V14Z"/><path d="M32 22v14M25 29h14"/>';
const snow = (n, seed = 7) => { let s = '', r = seed; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < n; i++) { const x = rnd() * 1080, y = 120 + rnd() * 1080, d = 3 + rnd() * 7; s += `<div class="a" style="left:${x}px;top:${y}px;width:${d}px;height:${d}px;border-radius:50%;background:#fff;opacity:${.5 + rnd() * .5};box-shadow:0 0 ${d}px rgba(255,255,255,.9)"></div>`; } return s; };

add('post_christmas_glow', 1080, 1350, `<style>.dark{background:linear-gradient(180deg,#1d1b1a,#060606)!important}</style>${fade('inset:0;background:radial-gradient(ellipse at 30% 40%,#fffaf0 0%,#f6ebdb 55%,#ecd9bb 100%)')}
  ${ph('hydrogen_foto.png', 430, 0, 650, 1232, '1000px auto', '-250px -40px')}
  ${fade('left:420px;top:0;width:330px;height:1240px;background:linear-gradient(90deg,#f6ebdb 8%,rgba(246,235,219,0))')}
  ${fade('left:430px;top:960px;width:650px;height:280px;background:linear-gradient(180deg,rgba(246,235,219,0),#f1e2ca 95%)')}
  ${warmLights([[700,90,70,.55],[860,250,46,.5],[600,40,40,.5],[1010,330,36,.45],[760,1150,60,.5],[980,1010,44,.45]])}${snow(18)}
  ${branch(1150, -40, 150, 560, {sd: 3})}${branch(1130, 120, 172, 380, {sd: 8})}${branch(1160, -80, 128, 420, {sd: 21, blur: 5})}
  ${glassBauble(905, 150, 80, 42)}${glassBauble(1000, 240, 40, 30, 'pearl')}
  ${branch(1160, 1320, 200, 520, {sd: 5})}${branch(1150, 1200, 188, 360, {sd: 14, blur: 4})}${branch(-90, 1300, -18, 400, {sd: 9})}
  ${LOGO(70, 150, 250)}
  <div class="a" style="left:70px;top:260px;width:560px">
   <div style="font-size:24px;letter-spacing:.34em;font-weight:600;color:#8a6534">THE CHRISTMAS GLOW EDIT</div>
   <div class="cz" style="font-size:66px;line-height:1.08;color:#2a1f17;margin-top:14px">Party-ready<br>skin in<br><span class="g">one cleanse</span></div>
   <div class="sc g" style="font-size:74px;margin-top:6px;padding-bottom:6px;white-space:nowrap">Hydrogen Pure Glow</div></div>
  ${[['bubbles', 'Deep, gentle cleanse', 'pores cleared, no scrubbing'], ['shieldsp', 'Antioxidant support', 'calms winter & party stress'], ['drop', 'Hydrated glow', 'make-up sits beautifully']].map(([k, a, b], i) => `
   <div class="a pill" style="left:60px;width:620px;top:${740 + i * 150}px;height:128px;gap:22px;align-items:center">${pearl(k, 104)}
    <div><div class="cz" style="font-size:30px;color:#2a1f17;white-space:nowrap">${a}</div><div class="bd" style="font-size:28px;color:#6b5440">${b}</div></div></div>`).join('')}
  ${seal(915, 700, 96, 'Glow for<br>Christmas')}
  ${glassBauble(840, 1085, 0, 30)}
  ${bub(560, 300, 22)}${bub(600, 360, 12)}${bub(980, 600, 26)}
  ${bottomBand('<span class="sc" style="font-size:44px;color:#e9cd96">Gift vouchers available</span>')}${frame()}`);
(async () => {
  const b = await chromium.launch();
  let i = 0;
  for (const [name, w, h, html, tr] of pieces) {
    const p = await b.newPage({viewport: {width: w, height: h}});
    const head = E.HEAD.replace('</style>', `html,body{width:${w}px;height:${h}px}.pg{width:${w}px;height:${h}px}${tr ? 'html,body,.pg{background:transparent!important}' : ''}</style>`);
    const tmp = path.join(__dirname, `_tmp_p9_${i++}.html`);
    fs.writeFileSync(tmp, head + `<div class="pg">${html}</div></body></html>`);
    await p.goto('file://' + tmp, {waitUntil: 'networkidle'});
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    const out = path.join(OUT, name + '.png'); fs.mkdirSync(path.dirname(out), {recursive: true});
    await p.screenshot({path: out, omitBackground: !!tr});
    fs.unlinkSync(tmp); await p.close(); console.log('ok', name);
  }
  await b.close();
})();
