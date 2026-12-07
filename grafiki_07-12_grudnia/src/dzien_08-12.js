// node dzien_07-12.js — wt 8.12: stories + rolka E2 o RF (plansze, nakładki, MP4)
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
const OUT = path.join(__dirname, '..', 'dzien_08-12');
const frame = () => `<div class="a" style="inset:22px;border:1.5px solid rgba(184,144,79,.75);border-radius:6px;z-index:50"></div>`;
const band = (txt, h = 150) => bottomBand(txt).replace('height:118px', `height:${h}px`);
const glowBg = (cx, cy, r) => `<div class="a" style="left:${cx - r}px;top:${cy - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:radial-gradient(circle,rgba(255,236,196,.95),rgba(240,208,150,.45) 40%,rgba(240,208,150,0) 70%)"></div>`;
const darkPill = (k, a, b, top) => `<div class="a" style="left:90px;right:90px;top:${top}px;border-radius:120px;padding:24px 40px 24px 24px;display:flex;align-items:center;gap:30px;background:linear-gradient(180deg,#4a3527,#2b1e16);border:2px solid rgba(226,196,143,.7);box-shadow:0 26px 50px -20px rgba(0,0,0,.5)">
   <div class="pearl" style="width:116px;height:116px">${ic(k, 62)}</div><div><div class="cz gl" style="font-size:42px">${a}</div><div class="bd" style="font-size:38px;color:#f3e3c4">${b}</div></div></div>`;
const lightCard = (k, a, b, top) => `<div class="a" style="left:80px;right:80px;top:${top}px;border-radius:30px;padding:28px 40px;text-align:center;background:linear-gradient(180deg,rgba(255,252,246,.96),rgba(246,234,214,.96));border:2px solid #c49d5e;box-shadow:0 26px 50px -20px rgba(0,0,0,.45)">
  ${k ? `<div style="font-size:22px;letter-spacing:.34em;font-weight:600;color:#8a6534">${k}</div>` : ''}<div class="cz" style="font-size:56px;color:#2a1f17;margin-top:6px">${a}</div>${b ? `<div class="sc g" style="font-size:88px;padding-bottom:6px">${b}</div>` : ''}</div>`;

const pieces = [];
const add = (name, w, h, html, tr) => pieces.push([name, w, h, html, tr]);

E.I.heat = '<path d="M27 40V12a5 5 0 0 1 10 0v28a10 10 0 1 1-10 0Z"/><path d="M32 24v22"/><path d="M45 16h6M45 24h6M45 32h6"/>';
E.I.collagen = '<path d="M18 7c0 17 28 17 28 33S18 48 18 57M46 7c0 17-28 17-28 33s28 8 28 17"/><path d="M22 18h20M22 47h20M26 32h12"/>';
E.I.noneedle = '<circle cx="32" cy="32" r="24"/><path d="M21 43 39 25M35 21l8 8M14 14l36 36"/>';
E.I.firm = '<path d="M32 8c-11 0-18 9-18 21 0 13 8 27 18 27s18-14 18-27C50 17 43 8 32 8Z"/><path d="M20 36l-6-6M44 36l6-6M20 36l2-8M44 36l-2-8"/>';
const rfPhoto = (y, h) => ph('rf1.jpg', 0, y, 1080, h, '1080px auto', '0 -40px');

// ---------- STORIES
add('stories/1000_nakladka_rf_na_wideo', 1080, 1920, lightCard('BEHIND THE SCENES', 'What 40°C does', 'to your collagen') + darkPill('heat', 'Gentle heat', 'tightens now, rebuilds for 12 weeks', 1480), true);

add('stories/1200_suwak_igly', 1080, 1920, `${garland()}${bauble(120, 60, 110, 34)}${bauble(960, 60, 150, 40)}${bokeh(20)}${glitter(0, 200, 1080, 600, 70)}
  ${LOGO(400, 170, 280)}
  <div class="a sc g" style="left:0;right:0;top:320px;text-align:center;font-size:140px;padding-bottom:10px">Be honest</div>
  <div class="a cz" style="left:60px;right:60px;top:510px;text-align:center;font-size:80px;color:#2a1f17">How scared are<br>you of <span class="g">needles</span>?</div>
  ${glowBg(540, 950, 280)}<div class="a" style="left:400px;top:810px">${pearl('needle', 280)}</div>${spark(800, 830, 26)}${spark(280, 1060, 18)}
  <div class="a" style="left:0;right:0;top:1180px;text-align:center;font-size:24px;letter-spacing:.34em;font-weight:600;color:#8a6534">SLIDE ↓</div>
  ${band('<span class="sc" style="font-size:46px;color:#e9cd96">No judgement here</span>')}${frame()}`);

add('stories/1300_bez_igiel', 1080, 1920, `${rfPhoto(0, 1100)}
  ${fade('left:0;top:560px;width:1080px;height:560px;background:linear-gradient(180deg,rgba(246,235,219,0),#f6ebdb 85%)')}
  <div class="a" style="left:0;right:0;top:880px;text-align:center"><div class="sc g" style="font-size:130px;padding-bottom:10px">Good news</div><div class="cz" style="font-size:72px;color:#2a1f17;margin-top:6px">Firmer skin without<br>a single <span class="g">needle</span></div></div>
  <div class="a" style="left:40px;right:40px;top:1240px;display:flex;justify-content:space-around">
   ${[['noneedle', 'No<br>needles'], ['clock', 'No<br>downtime'], ['collagen', 'Collagen<br>boost']].map(([k, t]) => `<div style="text-align:center;width:260px"><div style="display:flex;justify-content:center">${pearl(k, 140)}</div><div class="bd" style="font-size:38px;margin-top:14px;line-height:1.05">${t}</div></div>`).join('')}</div>
  ${band('<div style="display:flex;align-items:center;gap:14px">' + ic('chat', 44, '#e2c48f') + '<span class="cz gl" style="font-size:32px">Door 8 · RF £69 today</span></div>', 160)}${frame()}`);

add('stories/2000_nakladka_udostepnij_rolke', 1080, 1920, lightCard('NEW REEL', 'What RF really does', 'at 40°C') + darkPill('heat', 'Send this to', 'your needle-phobic friend', 1500), true);

// ---------- ROLKA E2
const board = (inner) => `${bokeh(24)}${glitter(0, 150, 1080, 800, 80)}${LOGO(400, 150, 280)}${inner}${frame()}`;
function thermo(cx, cy) {
  let r = '';
  for (let i = 1; i <= 5; i++) r += `<circle cx="300" cy="300" r="${90 + i * 38}" fill="none" stroke="#c9963f" stroke-width="${4 - i * .5}" opacity="${1 - i * .16}" ${i % 2 ? '' : 'stroke-dasharray="3 12" stroke-linecap="round"'}/>`;
  return glowBg(cx, cy, 340) + `<svg class="a" style="left:${cx - 300}px;top:${cy - 300}px" width="600" height="600" viewBox="0 0 600 600">${r}</svg>` +
   `<div class="a" style="left:${cx - 150}px;top:${cy - 150}px">${pearl('heat', 300)}</div>`;
}
const R = [
  ['1_hook', board(`<div class="a" style="left:0;right:0;top:310px;text-align:center"><div class="cz" style="font-size:84px;color:#2a1f17">What RF actually</div><div class="cz" style="font-size:84px;color:#2a1f17">does to your skin</div></div>
    ${brush(250, 540, 580, 150, '<span class="cz" style="font-size:110px;color:#3a2810">at 40°C</span>')}
    ${thermo(540, 1080)}
    <div class="a dark" style="left:0;right:0;bottom:0;height:380px;display:flex;align-items:center;justify-content:center;text-align:center"><span class="sc" style="font-size:80px;color:#e9cd96">explained in 20 seconds</span></div>`)],
  ['2_kolagen', board(`<div class="a" style="left:0;right:0;top:300px;text-align:center"><div style="font-size:26px;letter-spacing:.34em;font-weight:600;color:#8a6534">GENTLE HEAT · 2 EFFECTS</div><div class="sc g" style="font-size:120px;padding-bottom:8px">inside your skin</div></div>
    ${[['firm', 'Instant tightening', 'heat contracts the collagen you have'], ['collagen', 'New collagen', 'your skin keeps building it for 6–12 weeks']].map(([k, a, b], i) => `
     <div class="a pill" style="left:90px;right:0;top:${590 + i * 260}px;height:220px;gap:34px">
      <div style="position:relative">${pearl(k, 175)}<div class="a" style="left:-6px;top:-6px;width:52px;height:52px;border-radius:50%;background:linear-gradient(180deg,#d4b074,#9f7a45);color:#fff;font-family:Cinzel;font-weight:700;font-size:26px;display:flex;align-items:center;justify-content:center">${i + 1}</div></div>
      <div><div class="cz" style="font-size:52px;color:#2a1f17">${a}</div><div class="bd" style="font-size:38px;color:#8a6534;width:560px">${b}</div></div></div>`).join('')}
    <div class="a" style="left:70px;right:70px;top:1130px"><div class="dv"><i></i><span style="font-size:22px;letter-spacing:.3em;font-weight:600;color:#5e4b3b">YOUR RESULTS TIMELINE</span><i></i></div></div>
    ${[['firm', 'Today', 'tighter'], ['collagen', 'Week 6', 'firmer'], ['glow', 'Week 12', 'best result']].map(([k, d, t], i) => `<div class="a" style="left:${90 + i * 320}px;top:1190px;width:260px;text-align:center"><div style="display:flex;justify-content:center">${ring(k, 110)}</div><div class="cz g" style="font-size:34px;margin-top:12px">${d}</div><div class="bd" style="font-size:32px">${t}</div></div>`).join('')}${arrow(352, 1235)}${arrow(672, 1235)}
    <div class="a dark" style="left:0;right:0;bottom:0;height:420px;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 80px"><span class="bd" style="font-size:58px;color:#fbf1df">Back to your day <b style="color:#e9cd96">straight away</b>.</span></div>`)],
  ['3_przed_po', `${bokeh(14)}${LOGO(400, 120, 280)}
    <div class="a" style="left:0;right:0;top:250px;text-align:center"><div style="font-size:24px;letter-spacing:.34em;font-weight:600;color:#8a6534">REAL CLIENT · RF</div><div class="sc g" style="font-size:130px;padding-bottom:8px">Before &amp; after</div></div>
    ${ph('front_przed.jpg', 0, 480, 540, 1020, 'cover', 'center 40%')}${ph('front_po.jpg', 540, 480, 540, 1020, 'cover', 'center 40%')}
    ${fade('left:0;top:480px;width:1080px;height:150px;background:linear-gradient(180deg,#f6ebdb,rgba(246,235,219,0))')}
    <div class="a" style="left:538px;top:560px;width:4px;height:940px;background:linear-gradient(180deg,rgba(226,196,143,0),#e2c48f 20%,#e2c48f 80%,rgba(226,196,143,0))"></div>
    <div class="a out" style="left:150px;top:1400px;background:#fbf3e6">BEFORE</div><div class="a out" style="left:705px;top:1400px;background:#fbf3e6">AFTER</div>
    <div class="a dark" style="left:0;right:0;bottom:0;height:420px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px"><span class="cz gl" style="font-size:62px">RF Firming Lift</span><span style="font-size:22px;letter-spacing:.3em;color:#e2c48f;font-weight:600">INDIVIDUAL RESULTS VARY</span></div>${frame()}`],
  ['4_cta', board(`<div class="a" style="left:0;right:0;top:300px;text-align:center"><div class="sc g" style="font-size:120px;padding-bottom:8px">Advent Door 8</div></div>
    ${brush(170, 460, 740, 120, '<span class="cz" style="font-size:52px;color:#3a2810">RF Firming Lift</span>')}
    <div class="box" style="left:270px;right:270px;top:650px;height:320px;text-align:center;padding-top:26px"><div style="font-size:22px;letter-spacing:.3em;font-weight:600;color:#5e4b3b">TODAY ONLY</div><div class="cz g" style="font-size:170px;line-height:1.02">£69</div><div style="font-size:26px;letter-spacing:.2em;color:#8a6534;font-weight:600">INSTEAD OF <s>£90</s></div></div>
    ${[['noneedle', 'No<br>needles'], ['firm', 'Firmer<br>contour'], ['clock', 'Zero<br>downtime']].map(([k, t], i) => `<div class="a" style="left:${90 + i * 320}px;top:1050px;width:260px;text-align:center"><div style="display:flex;justify-content:center">${ring(k, 130)}</div><div class="bd" style="font-size:38px;margin-top:16px;line-height:1.08">${t}</div></div>`).join('')}
    <div class="a dark" style="left:0;right:0;bottom:0;height:330px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px">
      <span class="cz gl" style="font-size:54px">Send “ADVENT 8”</span><span style="font-size:22px;letter-spacing:.3em;color:#e2c48f;font-weight:600">BOOK TODAY · TREATMENT BY 31 JAN 2027</span></div>`)],
];
R.forEach(([n, h]) => add('rolka_E2/plansze_pelne/' + n, 1080, 1920, h));
add('rolka_E2/okladka', 1080, 1920, R[0][1]);
add('rolka_E2/nakladki_na_wideo/0_hook', 1080, 1920, lightCard('', 'What RF actually does', 'at 40°C'), true);
add('rolka_E2/nakladki_na_wideo/1_napiecie', 1080, 1920, lightCard('EFFECT 1', 'Instant tightening', 'collagen contracts'), true);
add('rolka_E2/nakladki_na_wideo/2_nowy_kolagen', 1080, 1920, lightCard('EFFECT 2', 'New collagen', 'for the next 6–12 weeks'), true);
add('rolka_E2/nakladki_na_wideo/3_cta', 1080, 1920, lightCard('Advent · Door 8 · today only', 'RF Firming Lift', '£69 instead of £90') + darkPill('chat', 'Send “ADVENT 8”', 'treatment any time by 31 January', 1480), true);
(async () => {
  const b = await chromium.launch();
  let i = 0;
  for (const [name, w, h, html, tr] of pieces) {
    const p = await b.newPage({viewport: {width: w, height: h}});
    const head = E.HEAD.replace('</style>', `html,body{width:${w}px;height:${h}px}.pg{width:${w}px;height:${h}px}${tr ? 'html,body,.pg{background:transparent!important}' : ''}</style>`);
    const tmp = path.join(__dirname, `_tmp_d8_${i++}.html`);
    fs.writeFileSync(tmp, head + `<div class="pg">${html}</div></body></html>`);
    await p.goto('file://' + tmp, {waitUntil: 'networkidle'});
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    const out = path.join(OUT, name + '.png'); fs.mkdirSync(path.dirname(out), {recursive: true});
    await p.screenshot({path: out, omitBackground: !!tr});
    fs.unlinkSync(tmp); await p.close(); console.log('ok', name);
  }
  await b.close();
  const d = path.join(OUT, 'rolka_E2/plansze_pelne'), mp4 = path.join(OUT, 'rolka_E2/rolka_gotowa_bez_dzwieku.mp4');
  const durs = [3.5, 5, 4, 4.5];
  const inputs = R.map(([n], i) => `-loop 1 -framerate 30 -t ${durs[i]} -i "${path.join(d, n + '.png')}"`).join(' ');
  const zf = R.map((_, i) => `[${i}:v]scale=1080:1920,zoompan=z='min(1+0.0007*on,1.08)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30,setsar=1[v${i}]`).join(';');
  const xf = `[v0][v1]xfade=transition=fade:duration=0.5:offset=${durs[0] - .5}[x1];[x1][v2]xfade=transition=fade:duration=0.5:offset=${durs[0] + durs[1] - 1}[x2];[x2][v3]xfade=transition=fade:duration=0.5:offset=${durs[0] + durs[1] + durs[2] - 1.5}[out]`;
  execSync(`ffmpeg -y -loglevel error ${inputs} -filter_complex "${zf};${xf}" -map "[out]" -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -r 30 -movflags +faststart "${mp4}"`);
  console.log('ok mp4');
})();
