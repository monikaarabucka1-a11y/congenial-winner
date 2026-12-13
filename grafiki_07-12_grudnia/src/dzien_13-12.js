// node dzien_13-12.js — nd 13.12: stories + rolka S2 (RF microneedling, Door 13)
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
const OUT = path.join(__dirname, '..', 'dzien_13-12');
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
E.I.scar = '<path d="M10 40c8-6 14 2 22-4s14 2 22-4"/><path d="M14 46l2-4M24 44l1-4M34 42l1-4M44 40l2-4"/>';
E.I.needle3 = '<path d="M20 10v30M32 10v36M44 10v30"/><path d="M14 50h36"/><circle cx="20" cy="44" r="2"/><circle cx="32" cy="50" r="2"/><circle cx="44" cy="44" r="2"/>';
E.I.firm = '<path d="M32 8c-11 0-18 9-18 21 0 13 8 27 18 27s18-14 18-27C50 17 43 8 32 8Z"/><path d="M8 26l6 2M56 26l-6 2M10 40l6-1M54 40l-6-1"/>';
E.I.pores = '<circle cx="32" cy="32" r="24"/><circle cx="24" cy="26" r="3"/><circle cx="38" cy="22" r="2"/><circle cx="40" cy="36" r="3.5"/><circle cx="26" cy="42" r="2.5"/>';
E.I.lines = '<path d="M14 20q18-8 36 0M12 32q20-8 40 0M14 44q18-8 36 0"/>';
const board = (inner) => `${BLACK}${bokeh(24)}${glitter(0, 150, 1080, 800, 80)}${LOGO(400, 150, 280)}${inner}${frame()}`;
const darkB = (h, inner) => `<div class="a dark" style="left:0;right:0;bottom:0;height:${h}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;padding:0 70px">${inner}</div>`;

// ---------- ROLKA S2
const R = [
  ['1_hook', `${BLACK}${ph('rf1.jpg', 0, 0, 1080, 1150, 'auto 1250px', 'center 0')}
    ${fade('left:0;top:0;width:1080px;height:300px;background:linear-gradient(180deg,rgba(246,235,219,.95) 25%,rgba(246,235,219,0))')}
    ${fade('left:0;top:760px;width:1080px;height:400px;background:linear-gradient(180deg,rgba(246,235,219,0),#f6ebdb 92%)')}
    ${LOGO(400, 110, 280)}
    <div class="a" style="left:0;right:0;top:1010px;text-align:center">
     ${brush(290, 0, 500, 110, '<span class="cz" style="font-size:64px;color:#3a2810">3 sessions</span>')}
     <div class="cz" style="font-size:66px;color:#2a1f17;margin-top:130px">of RF microneedling</div>
     <div class="sc g" style="font-size:110px;padding-bottom:8px">what really changes</div></div>
    ${darkB(330, '<span class="bd" style="font-size:50px;color:#fbf1df">Collagen needs time.<br><b style="color:#e9cd96">That’s why we do it in courses.</b></span>')}${frame()}`],
  ['2_dlaczego_3', board(`<div class="a" style="left:0;right:0;top:300px;text-align:center"><div style="font-size:26px;letter-spacing:.34em;font-weight:600;color:#8a6534">WHY 3 SESSIONS?</div>
     <div class="sc g" style="font-size:118px;padding-bottom:8px">Collagen builds up</div></div>
    <div class="a" style="left:208px;top:600px;width:3px;height:760px;background:linear-gradient(180deg,#b8904f,rgba(184,144,79,.2))"></div>
    ${[['needle3', 'Session 1 · Week 0', 'tiny micro-channels + RF heat start the repair', 1], ['sparkle', 'Session 2 · Week 4–6', 'new collagen from session 1 gets a boost', 2], ['glow', 'Session 3 · Week 8–12', 'results build on each other and last longer', 3]].map(([k, a, b, n], i) => `
     <div class="a" style="left:120px;right:70px;top:${590 + i * 260}px;display:flex;align-items:center;gap:36px">
      <div style="position:relative">${pearl(k, 180)}<div class="a" style="left:-6px;top:-6px;width:54px;height:54px;border-radius:50%;background:linear-gradient(180deg,#d4b074,#9f7a45);color:#fff;font-family:Cinzel;font-weight:700;font-size:28px;display:flex;align-items:center;justify-content:center">${n}</div></div>
      <div><div class="cz" style="font-size:44px;color:#2a1f17">${a}</div><div class="bd" style="font-size:38px;color:#6b5440;line-height:1.15;margin-top:6px">${b}</div>
       <div style="margin-top:14px;height:14px;width:${140 + n * 110}px;border-radius:10px;background:linear-gradient(90deg,#e8d0a0,#b8904f)"></div></div></div>`).join('')}
    ${darkB(300, '<span style="font-size:24px;letter-spacing:.3em;color:#e2c48f;font-weight:600">COLLAGEN LEVEL ↑ WITH EVERY SESSION</span>')}`)],
  ['3_co_sie_zmienia', board(`<div class="a" style="left:0;right:0;top:300px;text-align:center"><div style="font-size:26px;letter-spacing:.34em;font-weight:600;color:#8a6534">AFTER A COURSE OF 3</div>
     <div class="cz" style="font-size:86px;color:#2a1f17;margin-top:10px">What <span class="g">changes</span></div></div>
    ${[['lines', 'Smoother texture', 'fine lines look softer'], ['pores', 'Refined pores', 'skin looks more even'], ['scar', 'Softer acne scars', 'marks become less visible'], ['firm', 'Firmer skin', 'better elasticity']].map(([k, a, b], i) => `
     <div class="a pill" style="left:90px;right:0;top:${500 + i * 200}px;height:170px;gap:32px">${pearl(k, 140)}<div><div class="cz" style="font-size:46px;color:#2a1f17">${a}</div><div class="bd" style="font-size:38px;color:#8a6534">${b}</div></div></div>`).join('')}
    ${darkB(380, '<span class="sc" style="font-size:70px;color:#e9cd96">Your new skin for 2027</span><span style="font-size:22px;letter-spacing:.24em;color:#cdb48a;font-weight:600">REDNESS USUALLY SETTLES IN 1–3 DAYS</span>')}`)],
  ['4_cta', board(`<div class="a" style="left:0;right:0;top:300px;text-align:center"><div class="sc g" style="font-size:120px;padding-bottom:8px">Advent Door 13</div></div>
    ${brush(90, 460, 900, 120, '<span class="cz" style="font-size:40px;color:#3a2810;white-space:nowrap">RF Microneedling · Course of 3</span>')}
    <div class="box" style="left:250px;right:250px;top:650px;height:340px;text-align:center;padding-top:26px"><div style="font-size:22px;letter-spacing:.3em;font-weight:600;color:#5e4b3b">TODAY ONLY</div><div class="cz g" style="font-size:170px;line-height:1.05">£390</div><div style="font-size:26px;letter-spacing:.24em;color:#8a6534;font-weight:600">WORTH <s>£540</s> · SAVE £150</div></div>
    <div class="a" style="left:60px;right:60px;top:1060px;display:flex;justify-content:space-around">
     ${[['needle3', '3 FULL<br>SESSIONS'], ['calendar', 'FINISH BY<br>30 APRIL'], ['glow', 'NEW SKIN<br>FOR 2027']].map(([k, t]) => `<div style="display:flex;flex-direction:column;align-items:center;gap:12px;width:280px">${pearl(k, 130)}<span style="font-size:24px;letter-spacing:.18em;font-weight:600;color:#2a1f17;text-align:center;line-height:1.35">${t}</span></div>`).join('')}</div>
    ${darkB(330, '<span class="cz gl" style="font-size:54px">Send “ADVENT 13”</span><span style="font-size:22px;letter-spacing:.3em;color:#e2c48f;font-weight:600">BOOK TODAY · COURSE COMPLETED BY 30 APR 2027</span>')}`)],
];
R.forEach(([n, h]) => add('rolka_S2/plansze_pelne/' + n, 1080, 1920, h));
add('rolka_S2/okladka', 1080, 1920, R[0][1]);
add('rolka_S2/nakladki_na_wideo/0_hook', 1080, 1920, lightCard('', '3 sessions of RF microneedling', 'what really changes'), true);
add('rolka_S2/nakladki_na_wideo/1_konsultacja', 1080, 1920, lightCard('STEP 1', 'Consultation', 'we check your skin first'), true);
add('rolka_S2/nakladki_na_wideo/2_zabieg', 1080, 1920, lightCard('STEP 2', 'Treatment', 'micro-channels + RF heat'), true);
add('rolka_S2/nakladki_na_wideo/3_kolagen', 1080, 1920, lightCard('', 'Collagen needs time', 'that’s why we do it in courses'), true);
add('rolka_S2/nakladki_na_wideo/4_cta', 1080, 1920, lightCard('Advent · Door 13 · today only', 'Course of 3: £390', 'instead of £540 · save £150') + darkPill('chat', 'Send “ADVENT 13”', 'course completed by 30 April 2027', 1480), true);

// ---------- STORIES
add('stories/1200_ankieta_pory_czy_zmarszczki', 1080, 1920, `${BLACK}${ph('oxi.jpg', 0, 0, 1080, 1000, '1080px auto', '0 -120px')}
  ${fade('left:0;top:0;width:1080px;height:300px;background:linear-gradient(180deg,rgba(246,235,219,.95) 25%,rgba(246,235,219,0))')}
  ${fade('left:0;top:600px;width:1080px;height:410px;background:linear-gradient(180deg,rgba(246,235,219,0),#f6ebdb 92%)')}
  ${LOGO(400, 110, 280)}
  <div class="a" style="left:0;right:0;top:900px;text-align:center"><div style="font-size:26px;letter-spacing:.34em;font-weight:600;color:#8a6534">BE HONEST</div>
   <div class="cz" style="font-size:72px;color:#2a1f17;margin-top:10px">What worries you<br><span class="g">more?</span></div></div>
  <div class="a" style="left:120px;right:120px;top:1160px;display:flex;justify-content:space-between">
   ${[['pores', 'PORES'], ['lines', 'FINE LINES']].map(([k, t]) => `<div style="display:flex;flex-direction:column;align-items:center;gap:14px">${pearl(k, 150)}<span class="cz" style="font-size:34px;color:#2a1f17">${t}</span></div>`).join('<div class="sc g" style="font-size:90px;margin-top:20px">or</div>')}</div>
  <div class="a" style="left:0;right:0;top:1580px;text-align:center;font-size:24px;letter-spacing:.32em;font-weight:600;color:#8a6534">VOTE ↑</div>
  ${band('<span class="sc" style="font-size:46px;color:#e9cd96">Answer at 1 pm</span>', 150)}${frame()}`);
add('stories/1300_odpowiedz_jeden_zabieg', 1080, 1920, `${BLACK}${bokeh(20)}${glitter(0, 150, 1080, 700, 60)}
  ${LOGO(400, 140, 280)}
  <div class="a" style="left:0;right:0;top:300px;text-align:center"><div style="font-size:26px;letter-spacing:.34em;font-weight:600;color:#8a6534">GOOD NEWS</div>
   <div class="sc g" style="font-size:112px;padding-bottom:8px">One treatment</div><div class="cz" style="font-size:70px;color:#2a1f17">works on <span class="g">both</span></div></div>
  <div class="a" style="left:110px;right:110px;top:690px;border-radius:30px;padding:34px 44px;background:rgba(255,255,255,.7);box-shadow:0 24px 50px -24px rgba(60,40,20,.4);text-align:center">
   <div class="cz g" style="font-size:52px">RF Microneedling</div>
   <div class="bd" style="font-size:40px;line-height:1.25;margin-top:10px">Tiny micro-channels and gentle RF heat tell your skin to <b style="color:#8a6534">build new collagen</b>. That refines pores <b>and</b> softens fine lines.</div></div>
  ${[['pores', 'Refined pores'], ['lines', 'Softer fine lines'], ['scar', 'Smoother acne scars']].map(([k, t], i) => `
   <div class="a pill" style="left:90px;right:0;top:${1130 + i * 170}px;height:140px;gap:28px">${pearl(k, 110)}<span class="cz" style="font-size:42px;color:#2a1f17">${t}</span></div>`).join('')}
  ${band('<span class="sc" style="font-size:42px;color:#e9cd96">Door 13: course of 3 · £390</span>', 150)}${frame()}`);
add('stories/1100_nakladka_udostepnij_karuzele', 1080, 1920, lightCard('NEW POST', '6 acne myths', 'that keep you breaking out') + darkPill('chat', 'Send this', 'to a friend who still uses toothpaste on spots', 1480), true);
add('stories/2000_nakladka_udostepnij_rolke', 1080, 1920, lightCard('NEW REEL', '3 sessions of RF', 'what really changes') + darkPill('chat', 'Door 13 ends at midnight', 'send me “ADVENT 13”', 1480), true);
(async () => {
  const b = await chromium.launch();
  let i = 0;
  for (const [name, w, h, html, tr] of pieces) {
    const p = await b.newPage({viewport: {width: w, height: h}});
    const head = E.HEAD.replace('</style>', `html,body{width:${w}px;height:${h}px}.pg{width:${w}px;height:${h}px}${tr ? 'html,body,.pg{background:transparent!important}' : ''}</style>`);
    const tmp = path.join(__dirname, `_tmp_d13_${i++}.html`);
    fs.writeFileSync(tmp, head + `<div class="pg">${html}</div></body></html>`);
    await p.goto('file://' + tmp, {waitUntil: 'networkidle'});
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    const out = path.join(OUT, name + '.png'); fs.mkdirSync(path.dirname(out), {recursive: true});
    await p.screenshot({path: out, omitBackground: !!tr});
    fs.unlinkSync(tmp); await p.close(); console.log('ok', name);
  }
  await b.close();
  const d = path.join(OUT, 'rolka_S2/plansze_pelne'), mp4 = path.join(OUT, 'rolka_S2/rolka_gotowa_bez_dzwieku.mp4');
  const durs = [3.5, 5, 4, 4.5];
  const inputs = R.map(([n], i) => `-loop 1 -framerate 30 -t ${durs[i]} -i "${path.join(d, n + '.png')}"`).join(' ');
  const zf = R.map((_, i) => `[${i}:v]scale=1080:1920,zoompan=z='min(1+0.0007*on,1.08)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30,setsar=1[v${i}]`).join(';');
  const xf = `[v0][v1]xfade=transition=fade:duration=0.5:offset=${durs[0] - .5}[x1];[x1][v2]xfade=transition=fade:duration=0.5:offset=${durs[0] + durs[1] - 1}[x2];[x2][v3]xfade=transition=fade:duration=0.5:offset=${durs[0] + durs[1] + durs[2] - 1.5}[out]`;
  execSync(`ffmpeg -y -loglevel error ${inputs} -filter_complex "${zf};${xf}" -map "[out]" -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -r 30 -movflags +faststart "${mp4}"`);
  console.log('ok mp4');
})();
