// node relacja_09-12.js — śr 9.12: relacja „Why hydrogen?” (Hydrogen Pure Glow) z Twoim zdjęciem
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

E.I.shieldsp = '<path d="M32 7 51 14v15c0 14-8 23-19 27C21 52 13 43 13 29V14Z"/><path d="M32 22v14M25 29h14"/>';
const foto = (y, h, pos = '0 0', size = '1080px auto') => ph('hydrogen_foto.png', 0, y, 1080, h, size, pos);
const bubbles = (list) => list.map(([x, y, r]) => E.bub(x, y, r)).join('');

// 1 · hook
add('stories/relacja_1_why_hydrogen', 1080, 1920, `${foto(0, 1350)}
  ${fade('left:0;top:800px;width:1080px;height:560px;background:linear-gradient(180deg,rgba(246,235,219,0),#f6ebdb 88%)')}
  ${fade('left:0;top:0;width:1080px;height:300px;background:linear-gradient(180deg,rgba(246,235,219,.95) 25%,rgba(246,235,219,0))')}
  ${LOGO(400, 110, 280)}
  ${bubbles([[860, 320, 46], [930, 450, 26], [800, 470, 18], [160, 1000, 30], [240, 930, 16]])}
  <div class="a" style="left:0;right:0;top:1150px;text-align:center"><div style="font-size:26px;letter-spacing:.34em;font-weight:600;color:#8a6534">SKIN EDUCATION</div>
   <div class="cz" style="font-size:84px;color:#2a1f17;margin-top:14px">Why I cleanse<br>with <span class="g">hydrogen</span></div>
   <div class="sc g" style="font-size:92px;margin-top:4px;padding-bottom:8px">and why your skin loves it</div></div>
  ${band('<span style="font-size:24px;letter-spacing:.3em;color:#e2c48f;font-weight:600">TAP FOR 3 REASONS →</span>', 160)}${frame()}`);

// 2 · 3 powody
add('stories/relacja_2_trzy_powody', 1080, 1920, `${foto(0, 640, '0 -330px')}
  ${fade('left:0;top:240px;width:1080px;height:410px;background:linear-gradient(180deg,rgba(246,235,219,0),#f6ebdb 92%)')}
  ${fade('left:0;top:0;width:1080px;height:230px;background:linear-gradient(180deg,rgba(246,235,219,.95) 30%,rgba(246,235,219,0))')}
  ${LOGO(400, 100, 280)}
  <div class="a" style="left:0;right:0;top:560px;text-align:center"><div class="sc g" style="font-size:110px;padding-bottom:8px">Hydrogen Pure Glow</div>
   <div style="font-size:24px;letter-spacing:.3em;font-weight:600;color:#5e4b3b;margin-top:2px">3 REASONS IT WORKS</div></div>
  ${[['bubbles', 'Deep, gentle cleanse', 'hydrogen-rich water and soft suction lift out oil, SPF and dead cells. No scrubbing.'],
     ['shieldsp', 'Antioxidant support', 'active hydrogen helps calm the stress that pollution, UV and heating put on your skin.'],
     ['drop', 'Hydration & glow', 'skin is cleansed and hydrated at the same time, so it glows straight away.']].map(([k, a, b], i) => `
   <div class="a pill" style="left:70px;right:0;top:${790 + i * 250}px;height:220px;gap:30px;align-items:center">
    <div style="position:relative">${pearl(k, 150)}<div class="a" style="left:-6px;top:-6px;width:48px;height:48px;border-radius:50%;background:linear-gradient(180deg,#d4b074,#9f7a45);color:#fff;font-family:Cinzel;font-weight:700;font-size:24px;display:flex;align-items:center;justify-content:center">${i + 1}</div></div>
    <div style="width:700px"><div class="cz" style="font-size:44px;color:#2a1f17">${a}</div><div class="bd" style="font-size:34px;color:#6b5440;line-height:1.15;margin-top:4px">${b}</div></div></div>`).join('')}
  <div class="a dv" style="left:340px;width:400px;top:1560px"></div><div class="a" style="left:80px;right:80px;top:1600px;display:flex;justify-content:space-between"><div style="display:flex;flex-direction:column;align-items:center;gap:12px;width:280px">${pearl('bubbles', 110)}<span style="font-size:24px;letter-spacing:.2em;font-weight:600;color:#5e4b3b;text-align:center">NO SCRUBBING</span></div><div style="display:flex;flex-direction:column;align-items:center;gap:12px;width:280px">${pearl('glow', 110)}<span style="font-size:24px;letter-spacing:.2em;font-weight:600;color:#5e4b3b;text-align:center">INSTANT GLOW</span></div><div style="display:flex;flex-direction:column;align-items:center;gap:12px;width:280px">${pearl('face', 110)}<span style="font-size:24px;letter-spacing:.2em;font-weight:600;color:#5e4b3b;text-align:center">NO DOWNTIME</span></div></div>${band('<span class="sc" style="font-size:48px;color:#e9cd96">Zero downtime, instant glow</span>', 140)}${frame()}`);

// 3 · dla kogo + oferta Door 9
add('stories/relacja_3_dla_kogo_door9', 1080, 1920, `${bokeh(22)}${glitter(0, 150, 1080, 600, 70)}${garland()}
  ${LOGO(400, 160, 280)}
  <div class="a" style="left:0;right:0;top:300px;text-align:center"><div class="sc g" style="font-size:118px;padding-bottom:8px">Perfect for you if…</div></div>
  <div class="a" style="left:120px;right:120px;top:480px;display:flex;flex-direction:column;gap:22px">
   ${[['pores', 'your pores feel clogged'], ['face', 'your skin looks grey and tired'], ['glow', 'you want a glow before a party']].map(([k, t]) => `<div style="display:flex;align-items:center;gap:28px">${ring(k, 100)}<span class="bd" style="font-size:44px">${t}</span></div>`).join('')}</div>
  ${brush(200, 890, 680, 116, '<span class="cz" style="font-size:46px;color:#3a2810">Advent · Door 9</span>')}
  <div class="box" style="left:150px;right:150px;top:1050px;height:360px;text-align:center;padding-top:26px">
   <div style="font-size:22px;letter-spacing:.28em;font-weight:600;color:#5e4b3b">HYDROGEN PURE GLOW + EYE RADIANCE</div>
   <div class="cz g" style="font-size:180px;line-height:1.02">£99</div>
   <div style="font-size:26px;letter-spacing:.22em;color:#8a6534;font-weight:600">WORTH <s>£150</s> · TODAY ONLY</div></div>
  <div class="a" style="left:90px;right:90px;top:1470px;display:flex;justify-content:space-between;align-items:flex-start">${[['chat','SEND<br>“ADVENT 9”'],['calendar','PICK YOUR<br>TIME'],['glow','LEAVE<br>GLOWING']].map(([k,t],i)=>`${i?`<div style="margin-top:44px"><svg width="44" height="20" viewBox="0 0 44 20"><path d="M2 10h34M28 3l9 7-9 7" fill="none" stroke="#b8904f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`:''}<div style="display:flex;flex-direction:column;align-items:center;gap:12px;width:230px">${pearl(k,110)}<span style="font-size:23px;letter-spacing:.18em;font-weight:600;color:#5e4b3b;text-align:center;line-height:1.3">${t}</span></div>`).join('')}</div>${bubbles([[130, 1150, 40], [960, 1120, 30], [930, 1400, 20]])}
  ${band('<div style="display:flex;align-items:center;gap:14px">' + ic('chat', 44, '#e2c48f') + '<span class="cz gl" style="font-size:34px">Send “ADVENT 9”</span></div>', 160)}${frame()}`);
(async () => {
  const b = await chromium.launch();
  let i = 0;
  for (const [name, w, h, html, tr] of pieces) {
    const p = await b.newPage({viewport: {width: w, height: h}});
    const head = E.HEAD.replace('</style>', `html,body{width:${w}px;height:${h}px}.pg{width:${w}px;height:${h}px}${tr ? 'html,body,.pg{background:transparent!important}' : ''}</style>`);
    const tmp = path.join(__dirname, `_tmp_d9_${i++}.html`);
    fs.writeFileSync(tmp, head + `<div class="pg">${html}</div></body></html>`);
    await p.goto('file://' + tmp, {waitUntil: 'networkidle'});
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    const out = path.join(OUT, name + '.png'); fs.mkdirSync(path.dirname(out), {recursive: true});
    await p.screenshot({path: out, omitBackground: !!tr});
    fs.unlinkSync(tmp); await p.close(); console.log('ok', name);
  }
  await b.close();
})();
