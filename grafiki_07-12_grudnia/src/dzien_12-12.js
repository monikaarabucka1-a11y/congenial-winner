// node dzien_12-12.js — sob 12.12: stories (mit czy fakt, Door 12 skóra głowy, udostępnienie karuzeli E4)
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
const OUT = path.join(__dirname, '..', 'dzien_12-12');
const frame = () => `<div class="a" style="inset:22px;border:1.5px solid rgba(184,144,79,.75);border-radius:6px;z-index:50"></div>`;
const band = (txt, h = 150) => bottomBand(txt).replace('height:118px', `height:${h}px`);
const glowBg = (cx, cy, r) => `<div class="a" style="left:${cx - r}px;top:${cy - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:radial-gradient(circle,rgba(255,236,196,.95),rgba(240,208,150,.45) 40%,rgba(240,208,150,0) 70%)"></div>`;
const darkPill = (k, a, b, top) => `<div class="a" style="left:90px;right:90px;top:${top}px;border-radius:120px;padding:24px 40px 24px 24px;display:flex;align-items:center;gap:30px;background:linear-gradient(180deg,#1d1b1a,#060606);border:2px solid rgba(226,196,143,.7);box-shadow:0 26px 50px -20px rgba(0,0,0,.5)">
   <div class="pearl" style="width:116px;height:116px">${ic(k, 62)}</div><div><div class="cz gl" style="font-size:42px">${a}</div><div class="bd" style="font-size:38px;color:#f3e3c4">${b}</div></div></div>`;
const lightCard = (k, a, b, top) => `<div class="a" style="left:80px;right:80px;top:${top}px;border-radius:30px;padding:28px 40px;text-align:center;background:linear-gradient(180deg,rgba(255,252,246,.96),rgba(246,234,214,.96));border:2px solid #c49d5e;box-shadow:0 26px 50px -20px rgba(0,0,0,.45)">
  ${k ? `<div style="font-size:22px;letter-spacing:.34em;font-weight:600;color:#8a6534">${k}</div>` : ''}<div class="cz" style="font-size:56px;color:#2a1f17;margin-top:6px">${a}</div>${b ? `<div class="sc g" style="font-size:88px;padding-bottom:6px">${b}</div>` : ''}</div>`;

const pieces = [];
const add = (name, w, h, html, tr) => pieces.push([name, w, h, html, tr]);
const BLACK = `<style>.dark{background:linear-gradient(180deg,#1d1b1a,#060606)!important}</style>`;
E.I.shower = '<path d="M14 58V18a10 10 0 0 1 20 0"/><path d="M24 22h22a11 11 0 0 0-22 0Z"/><path d="M28 32l-2 6M35 32v7M42 32l2 6M31 44l-1 5M39 44l1 5"/>';
E.I.snow = '<path d="M32 6v52M9 19l46 26M55 19 9 45"/><path d="m26 10 6 6 6-6M26 54l6-6 6 6"/>';
E.I.scalp = '<path d="M14 40c0-16 8-28 18-28s18 12 18 28"/><path d="M22 18c2 6 2 12 0 18M32 12v22M42 18c-2 6-2 12 0 18"/><path d="M12 46h40"/>';
const winterTop = (h) => `${ph('winter.jpg', 0, 0, 1080, h, '1080px auto', '0 -60px')}${fade(`left:0;top:${h - 420}px;width:1080px;height:430px;background:linear-gradient(180deg,rgba(246,235,219,0),#f6ebdb 92%)`)}`;

E.I.coffee = '<path d="M12 26h34v14a14 14 0 0 1-14 14h-6a14 14 0 0 1-14-14Z"/><path d="M46 30h4a7 7 0 0 1 0 14h-5"/><path d="M22 10c-3 4 3 6 0 10M32 8c-3 4 3 6 0 10"/>';
// 9:30 · dzień dobry (gotowa plansza ze zdjęciem gabinetu)
add('stories/0930_dzien_dobry', 1080, 1920, `${BLACK}${ph('gabinet.jpg', 0, 0, 1080, 1250, 'auto 1250px', 'center')}
  ${fade('left:0;top:0;width:1080px;height:330px;background:linear-gradient(180deg,rgba(246,235,219,.95) 25%,rgba(246,235,219,0))')}
  ${fade('left:0;top:820px;width:1080px;height:440px;background:linear-gradient(180deg,rgba(246,235,219,0),#f6ebdb 90%)')}
  ${fade('left:0;top:1250px;width:1080px;height:670px;background:#f6ebdb')}
  ${LOGO(400, 110, 280)}
  <div class="a" style="left:0;right:0;top:1080px;text-align:center">
   <div class="sc g" style="font-size:130px;padding-bottom:8px">Good morning</div>
   <div class="cz" style="font-size:52px;color:#2a1f17;margin-top:4px">from <span class="g">Elysium</span></div></div>
  <div class="a" style="left:110px;right:110px;top:1390px;display:flex;justify-content:space-around">
   ${[['coffee', 'COFFEE<br>IS ON'], ['calendar', 'SATURDAY<br>APPOINTMENTS'], ['scalp', 'DOOR 12:<br>SCALP DAY']].map(([k, t]) => `<div style="display:flex;flex-direction:column;align-items:center;gap:12px;width:260px">${pearl(k, 110)}<span style="font-size:22px;letter-spacing:.18em;font-weight:600;color:#5e4b3b;text-align:center;line-height:1.35">${t}</span></div>`).join('')}</div>
  ${band('<span class="sc" style="font-size:44px;color:#e9cd96">Have a beautiful Saturday</span>', 150)}${frame()}`);
// 9:30 · nakładka na własne wideo (kawa, przygotowanie łóżka)
add('stories/0930_nakladka_dzien_dobry', 1080, 1920, lightCard('SATURDAY AT ELYSIUM', 'Good morning', 'coffee on, room ready ☕').replace('☕', '') + darkPill('scalp', 'Today: Door 12', 'scalp treatments from £75', 1480), true);

// 12:00 · mit czy fakt
add('stories/1200_mit_czy_fakt_goraca_woda', 1080, 1920, `${BLACK}${winterTop(1000)}
  ${LOGO(400, 110, 280)}
  <div class="a" style="left:0;right:0;top:870px;text-align:center">
   <div class="sc g" style="font-size:120px;padding-bottom:8px">Myth or fact?</div>
   <div class="cz" style="font-size:76px;color:#2a1f17;margin-top:6px">Hot water<br><span class="g">opens your pores</span></div></div>
  <div class="a" style="left:0;right:0;top:1250px;display:flex;justify-content:center">${pearl('shower', 150)}</div>
  <div class="a" style="left:0;right:0;top:1580px;text-align:center;font-size:24px;letter-spacing:.32em;font-weight:600;color:#8a6534">TAP YOUR ANSWER ↑</div>
  ${band('<span class="sc" style="font-size:46px;color:#e9cd96">Answer at 1 pm</span>', 150)}${frame()}`);

// 13:00 · odpowiedź
add('stories/1300_odpowiedz_mit', 1080, 1920, `${BLACK}${bokeh(20)}${glitter(0, 150, 1080, 700, 60)}
  ${LOGO(400, 140, 280)}
  <div class="a" style="left:0;right:0;top:300px;text-align:center"><div style="font-size:26px;letter-spacing:.34em;font-weight:600;color:#8a6534">THE ANSWER</div>
   <div class="cz g" style="font-size:210px;line-height:1;margin-top:10px">Myth</div></div>
  <div class="a" style="left:110px;right:110px;top:600px;border-radius:30px;padding:36px 44px;background:rgba(255,255,255,.7);box-shadow:0 24px 50px -24px rgba(60,40,20,.4);text-align:center">
   <div class="bd" style="font-size:44px;line-height:1.25">Pores have <b style="color:#8a6534">no muscles</b>, so they can’t open or close.<br>Hot water only strips your skin’s natural oils and leaves it <b style="color:#8a6534">drier and tighter</b>.</div></div>
  <div class="a" style="left:0;right:0;top:1010px;text-align:center"><div class="sc g" style="font-size:84px;padding-bottom:6px">What actually helps</div></div>
  ${[['drop', 'Lukewarm water', 'gentle on your barrier'], ['bubbles', 'A professional cleanse', 'clears pores properly'], ['snow', 'Rich cream in winter', 'locks moisture in']].map(([k, a, b], i) => `
   <div class="a pill" style="left:90px;right:0;top:${1130 + i * 150}px;height:130px;gap:26px">${pearl(k, 100)}<div><div class="cz" style="font-size:34px;color:#2a1f17">${a}</div><div class="bd" style="font-size:30px;color:#6b5440">${b}</div></div></div>`).join('')}
  ${band('<span class="sc" style="font-size:42px;color:#e9cd96">Tonight: 5 winter habits ✦ 7:30 pm</span>', 150)}${frame()}`);

// 15:00 · nakładka na wideo z zabiegu na skórę głowy
add('stories/1500_nakladka_skora_glowy', 1080, 1920, lightCard('BEHIND THE SCENES', 'Scalp treatment', 'healthy hair starts at the root') + darkPill('scalp', 'Door 12 · today only', 'Scalp treatments from £75 (was £95)', 1480), true);

// 20:00 · udostępnienie karuzeli
add('stories/2000_nakladka_udostepnij_karuzele', 1080, 1920, lightCard('NEW POST', '5 winter habits', 'that age your skin faster') + darkPill('shower', 'Send this', 'to a friend who loves a hot shower', 1480), true);
(async () => {
  const b = await chromium.launch();
  let i = 0;
  for (const [name, w, h, html, tr] of pieces) {
    const p = await b.newPage({viewport: {width: w, height: h}});
    const head = E.HEAD.replace('</style>', `html,body{width:${w}px;height:${h}px}.pg{width:${w}px;height:${h}px}${tr ? 'html,body,.pg{background:transparent!important}' : ''}</style>`);
    const tmp = path.join(__dirname, `_tmp_d12_${i++}.html`);
    fs.writeFileSync(tmp, head + `<div class="pg">${html}</div></body></html>`);
    await p.goto('file://' + tmp, {waitUntil: 'networkidle'});
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    const out = path.join(OUT, name + '.png'); fs.mkdirSync(path.dirname(out), {recursive: true});
    await p.screenshot({path: out, omitBackground: !!tr});
    fs.unlinkSync(tmp); await p.close(); console.log('ok', name);
  }
  await b.close();
})();
