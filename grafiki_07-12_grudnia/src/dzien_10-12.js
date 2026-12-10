// node dzien_10-12.js — czw 10.12: stories 13:00 i wieczór (Door 10 Russian Lips)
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
const OUT = path.join(__dirname, '..', 'dzien_10-12');
const frame = () => `<div class="a" style="inset:22px;border:1.5px solid rgba(184,144,79,.75);border-radius:6px;z-index:50"></div>`;
const band = (txt, h = 150) => bottomBand(txt).replace('height:118px', `height:${h}px`);
const glowBg = (cx, cy, r) => `<div class="a" style="left:${cx - r}px;top:${cy - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:radial-gradient(circle,rgba(255,236,196,.95),rgba(240,208,150,.45) 40%,rgba(240,208,150,0) 70%)"></div>`;
const darkPill = (k, a, b, top) => `<div class="a" style="left:90px;right:90px;top:${top}px;border-radius:120px;padding:24px 40px 24px 24px;display:flex;align-items:center;gap:30px;background:linear-gradient(180deg,#4a3527,#2b1e16);border:2px solid rgba(226,196,143,.7);box-shadow:0 26px 50px -20px rgba(0,0,0,.5)">
   <div class="pearl" style="width:116px;height:116px">${ic(k, 62)}</div><div><div class="cz gl" style="font-size:42px">${a}</div><div class="bd" style="font-size:38px;color:#f3e3c4">${b}</div></div></div>`;
const lightCard = (k, a, b, top) => `<div class="a" style="left:80px;right:80px;top:${top}px;border-radius:30px;padding:28px 40px;text-align:center;background:linear-gradient(180deg,rgba(255,252,246,.96),rgba(246,234,214,.96));border:2px solid #c49d5e;box-shadow:0 26px 50px -20px rgba(0,0,0,.45)">
  ${k ? `<div style="font-size:22px;letter-spacing:.34em;font-weight:600;color:#8a6534">${k}</div>` : ''}<div class="cz" style="font-size:56px;color:#2a1f17;margin-top:6px">${a}</div>${b ? `<div class="sc g" style="font-size:88px;padding-bottom:6px">${b}</div>` : ''}</div>`;

const pieces = [];
const add = (name, w, h, html, tr) => pieces.push([name, w, h, html, tr]);
// usta (widok z przodu); peak = wysokość łuku Kupidyna, h = pełność, mid = uniesienie środka
const lips = (x, y, w, {h = 1, peak = 1, mid = 1, id = 'l'} = {}) => {
  const W = 300, c = 150;
  const top = `M10 80 C 50 ${66 - 10 * h} ${90 - 6 * peak} ${40 - 18 * h * peak} ${c - 26} ${36 - 16 * peak * h} Q ${c - 10} ${34 - 14 * peak * h} ${c} ${48 - 4 * mid} Q ${c + 10} ${34 - 14 * peak * h} ${c + 26} ${36 - 16 * peak * h} C ${210 + 6 * peak} ${40 - 18 * h * peak} 250 ${66 - 10 * h} 290 80 C 230 ${88 - 4 * mid} 190 ${90 - 6 * mid} ${c} ${90 - 6 * mid} C 110 ${90 - 6 * mid} 70 ${88 - 4 * mid} 10 80 Z`;
  const bot = `M10 80 C 70 ${88 - 4 * mid} 110 ${90 - 6 * mid} ${c} ${90 - 6 * mid} C 190 ${90 - 6 * mid} 230 ${88 - 4 * mid} 290 80 C 255 ${120 + 22 * h} 205 ${142 + 26 * h} ${c} ${144 + 24 * h} C 95 ${142 + 26 * h} 45 ${120 + 22 * h} 10 80 Z`;
  return `<svg class="a" style="left:${x}px;top:${y}px;overflow:visible;filter:drop-shadow(0 18px 20px rgba(120,60,40,.25))" width="${w}" height="${w * .62}" viewBox="0 0 ${W} 186"><defs>
   <linearGradient id="${id}t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d98f86"/><stop offset="1" stop-color="#b9655d"/></linearGradient>
   <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8615a"/><stop offset=".45" stop-color="#d88e84"/><stop offset="1" stop-color="#c77a70"/></linearGradient></defs>
   <path d="${bot}" fill="url(#${id}b)" stroke="#a9874f" stroke-width="1.5"/><path d="${top}" fill="url(#${id}t)" stroke="#a9874f" stroke-width="1.5"/>
   <path d="M10 80 C 80 ${90 - 6 * mid} 120 ${90 - 6 * mid} ${c} ${90 - 6 * mid} C 180 ${90 - 6 * mid} 220 ${90 - 6 * mid} 290 80" stroke="#7d3b36" stroke-width="3" fill="none" stroke-linecap="round"/>
   <ellipse cx="${c}" cy="${118 + 14 * h}" rx="${40 + 6 * h}" ry="${7 + 2 * h}" fill="#fff" opacity=".35"/><ellipse cx="${c - 50}" cy="${56}" rx="22" ry="5" fill="#fff" opacity=".3" transform="rotate(-14 ${c - 50} 56)"/></svg>`;
};


const pair = (x, y, w, h, gap = 24) => {
  const one = (src, lx, lab, gold) => `<div class="a" style="left:${lx}px;top:${y}px;width:${w}px;height:${h}px;border-radius:26px;overflow:hidden;box-shadow:0 26px 50px -22px rgba(60,40,20,.55)">
    <div style="position:absolute;inset:0;background:url(${src}) center/cover"></div>
    <div style="position:absolute;left:0;right:0;bottom:0;height:120px;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(30,20,12,.55))"></div>
    <div style="position:absolute;left:50%;bottom:24px;transform:translateX(-50%);padding:10px 30px;border-radius:40px;font-family:Montserrat;font-weight:600;font-size:24px;letter-spacing:.3em;${gold ? 'background:linear-gradient(90deg,#b8904f,#f1d7a2,#b8904f);color:#3a2810' : 'background:rgba(255,250,240,.92);color:#5e4b3b'}">${lab}</div></div>`;
  return one('lips_przed.jpg', x, 'BEFORE', false) + one('lips_po.jpg', x + w + gap, 'AFTER', true);
};
const irv = (top) => `<div class="a" style="left:0;right:0;top:${top}px;text-align:center;font-size:22px;letter-spacing:.24em;color:#8a7a68;font-weight:600">SHARED WITH CONSENT · INDIVIDUAL RESULTS VARY</div>`;

// 13:00 · nakładka „You asked, I answered” (na udostępnioną odpowiedź z naklejki Pytanie)
add('stories/1300_nakladka_you_asked', 1080, 1920, `
  <div class="a" style="left:90px;right:90px;top:170px;border-radius:30px;padding:30px 40px;text-align:center;background:linear-gradient(180deg,rgba(255,252,246,.96),rgba(246,235,219,.96));box-shadow:0 20px 40px -18px rgba(60,40,20,.45);border:1.5px solid rgba(184,144,79,.6)">
   <div style="font-size:24px;letter-spacing:.34em;font-weight:600;color:#8a6534">SKIN Q&A</div>
   <div class="cz" style="font-size:62px;color:#2a1f17;margin-top:6px">You asked, <span class="g">I answered</span></div></div>
  <div class="a" style="left:90px;right:90px;top:1500px;border-radius:28px;padding:26px 36px;display:flex;align-items:center;gap:26px;background:linear-gradient(180deg,#3a2a1f,#1f1611);box-shadow:0 20px 40px -18px rgba(0,0,0,.5)">
   ${ic('chat', 70, '#e2c48f')}<div><div class="cz gl" style="font-size:38px">Got a skin question?</div><div class="bd" style="font-size:32px;color:#e8d9bd">Ask me in the box from 12:00 👆 I answer every one</div></div></div>`, true);

// 13:00 · gotowa odpowiedź (najczęstsze pytanie o usta)
add('stories/1300_odpowiedz_russian_lips', 1080, 1920, `<style>.dark{background:linear-gradient(180deg,#1d1b1a,#060606)!important}</style>${bokeh(20)}${glitter(0, 150, 1080, 700, 60)}
  ${LOGO(400, 140, 280)}
  <div class="a" style="left:0;right:0;top:290px;text-align:center"><div style="font-size:26px;letter-spacing:.34em;font-weight:600;color:#8a6534">YOU ASKED · I ANSWERED</div></div>
  <div class="a" style="left:110px;right:110px;top:370px;border-radius:44px;padding:34px 40px;background:#fff;box-shadow:0 24px 50px -20px rgba(60,40,20,.4);text-align:center">
   <div class="bd" style="font-size:30px;color:#8a7a68">Question</div>
   <div class="cz" style="font-size:52px;color:#2a1f17;line-height:1.15;margin-top:6px">“Will Russian Lips<br>look fake?”</div></div>
  ${pair(110, 660, 418, 554)}
  <div class="a" style="left:110px;right:110px;top:1340px;text-align:center">
   <div class="sc g" style="font-size:92px;padding-bottom:6px">Not when done well.</div>
   <div class="bd" style="font-size:40px;color:#4a3a2c;line-height:1.28;margin-top:10px">The Russian technique <b>lifts and shapes</b> your lips from the middle instead of pushing them forward. Defined, but still <i>you</i>.</div></div>
  ${band('<span class="sc" style="font-size:46px;color:#e9cd96">Save this ♡</span>', 150)}${frame()}`);

// 19:00 · Russian Lips przed/po + Door 10
add('stories/1900_russian_lips_przed_po', 1080, 1920, `<style>.dark{background:linear-gradient(180deg,#1d1b1a,#060606)!important}</style>${bokeh(22)}${glitter(0, 150, 1080, 700, 60)}
  ${LOGO(400, 130, 280)}
  <div class="a" style="left:0;right:0;top:270px;text-align:center"><div style="font-size:26px;letter-spacing:.34em;font-weight:600;color:#8a6534">REAL RESULT AT ELYSIUM</div>
   <div class="cz" style="font-size:80px;color:#2a1f17;margin-top:8px">Russian <span class="g">Lips</span></div></div>
  ${pair(70, 470, 458, 606)}
  <div class="a" style="left:60px;right:60px;top:1175px;display:flex;justify-content:space-around">
   ${[['face', 'LIFTED FROM<br>THE MIDDLE'], ['glow', 'DEFINED<br>CUPID’S BOW'], ['drop', 'SOFT,<br>NATURAL SHAPE']].map(([k, t]) => `<div style="display:flex;flex-direction:column;align-items:center;gap:12px;width:300px">${pearl(k, 104)}<span style="font-size:22px;letter-spacing:.18em;font-weight:600;color:#5e4b3b;text-align:center;line-height:1.3">${t}</span></div>`).join('')}</div>
  ${brush(190, 1410, 700, 104, '<span class="cz" style="font-size:40px;color:#3a2810">Advent · Door 10</span>')}
  <div class="a" style="left:0;right:0;top:1530px;text-align:center">
   <div class="cz" style="font-size:44px;color:#2a1f17">Russian Lips <span style="color:#9e8f7c;text-decoration:line-through;font-size:40px">£150</span> <span class="g" style="font-size:88px">£125</span></div>
   <div style="font-size:24px;letter-spacing:.24em;font-weight:600;color:#8a6534;margin-top:4px">TODAY ONLY · TREATMENT BY 19 DECEMBER</div></div>
  ${band('<div style="display:flex;align-items:center;gap:14px">' + ic('chat', 44, '#e2c48f') + '<span class="cz gl" style="font-size:34px">Send “ADVENT 10”</span></div>', 160)}${frame()}`);

// 20:00 · nakładka do udostępnienia rolki R2
add('stories/2000_nakladka_udostepnij_rolke', 1080, 1920, lightCard('NEW REEL', 'Things I do that', 'clients find weird') + darkPill('chat', 'Send this', 'to someone who’d find this weird', 1480), true);
(async () => {
  const b = await chromium.launch();
  let i = 0;
  for (const [name, w, h, html, tr] of pieces) {
    const p = await b.newPage({viewport: {width: w, height: h}});
    const head = E.HEAD.replace('</style>', `html,body{width:${w}px;height:${h}px}.pg{width:${w}px;height:${h}px}${tr ? 'html,body,.pg{background:transparent!important}' : ''}</style>`);
    const tmp = path.join(__dirname, `_tmp_d10_${i++}.html`);
    fs.writeFileSync(tmp, head + `<div class="pg">${html}</div></body></html>`);
    await p.goto('file://' + tmp, {waitUntil: 'networkidle'});
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    const out = path.join(OUT, name + '.png'); fs.mkdirSync(path.dirname(out), {recursive: true});
    await p.screenshot({path: out, omitBackground: !!tr});
    fs.unlinkSync(tmp); await p.close(); console.log('ok', name);
  }
  await b.close();
})();
