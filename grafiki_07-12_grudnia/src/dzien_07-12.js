// node dzien_07-12.js — pon 7.12: stories (w tym wsparcie reklamy Signature Treatment), rolka E1 o dłoniach (plansze, nakładki, MP4)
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
const OUT = path.join(__dirname, '..', 'dzien_07-12');
const frame = () => `<div class="a" style="inset:22px;border:1.5px solid rgba(184,144,79,.75);border-radius:6px;z-index:50"></div>`;
const band = (txt, h = 150) => bottomBand(txt).replace('height:118px', `height:${h}px`);
const glowBg = (cx, cy, r) => `<div class="a" style="left:${cx - r}px;top:${cy - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:radial-gradient(circle,rgba(255,236,196,.95),rgba(240,208,150,.45) 40%,rgba(240,208,150,0) 70%)"></div>`;
const darkPill = (k, a, b, top) => `<div class="a" style="left:90px;right:90px;top:${top}px;border-radius:120px;padding:24px 40px 24px 24px;display:flex;align-items:center;gap:30px;background:linear-gradient(180deg,#4a3527,#2b1e16);border:2px solid rgba(226,196,143,.7);box-shadow:0 26px 50px -20px rgba(0,0,0,.5)">
   <div class="pearl" style="width:116px;height:116px">${ic(k, 62)}</div><div><div class="cz gl" style="font-size:42px">${a}</div><div class="bd" style="font-size:38px;color:#f3e3c4">${b}</div></div></div>`;
const lightCard = (k, a, b, top) => `<div class="a" style="left:80px;right:80px;top:${top}px;border-radius:30px;padding:28px 40px;text-align:center;background:linear-gradient(180deg,rgba(255,252,246,.96),rgba(246,234,214,.96));border:2px solid #c49d5e;box-shadow:0 26px 50px -20px rgba(0,0,0,.45)">
  ${k ? `<div style="font-size:22px;letter-spacing:.34em;font-weight:600;color:#8a6534">${k}</div>` : ''}<div class="cz" style="font-size:56px;color:#2a1f17;margin-top:6px">${a}</div>${b ? `<div class="sc g" style="font-size:88px;padding-bottom:6px">${b}</div>` : ''}</div>`;

const pieces = [];
const add = (name, w, h, html, tr) => pieces.push([name, w, h, html, tr]);

// ---------- STORIES
// 10:00 · powitanie nowych osób z reklamy
add('stories/1000_powitanie_monika', 1080, 1920, `${ph('oxi.jpg', 0, 0, 1080, 1250, '1080px auto', '0 -20px')}
  ${fade('left:0;top:600px;width:1080px;height:660px;background:linear-gradient(180deg,rgba(246,235,219,0),#f6ebdb 80%)')}
  ${fade('left:0;top:0;width:1080px;height:260px;background:linear-gradient(180deg,rgba(246,235,219,.97) 30%,rgba(246,235,219,0))')}
  ${LOGO(400, 120, 280)}
  <div class="a" style="left:0;right:0;top:930px;text-align:center"><div class="sc g" style="font-size:140px;padding-bottom:10px">Hi, I’m Monika</div>
   <div style="font-size:26px;letter-spacing:.3em;font-weight:600;color:#5e4b3b;margin-top:4px">SKIN THERAPIST · ELYSIUM CLINIC</div></div>
  <div class="a" style="left:110px;right:110px;top:1210px;display:flex;flex-direction:column;gap:22px">
   ${[['sparkle', 'Honest skin advice, no hard sell'], ['gift', 'A new Advent offer every morning'], ['chat', 'Questions? Just send me a message']].map(([k, t]) => `<div style="display:flex;align-items:center;gap:26px">${pearl(k, 96)}<span class="bd" style="font-size:42px">${t}</span></div>`).join('')}</div>
  ${band('<span class="sc" style="font-size:46px;color:#e9cd96">New here? Welcome</span>')}${frame()}`);

// 11:00 · Signature Treatment (spójne z reklamą: £79, „GLOW”)
add('stories/1100_signature_6w1', 1080, 1920, `${bokeh(22)}${glitter(0, 150, 1080, 500, 70)}
  ${LOGO(400, 150, 280)}
  <div class="a" style="left:0;right:0;top:290px;text-align:center"><div style="font-size:24px;letter-spacing:.34em;font-weight:600;color:#8a6534">6 TREATMENTS · 1 VISIT</div>
   <div class="cz g" style="font-size:96px;margin-top:12px">Elysium</div><div class="sc g" style="font-size:118px;margin-top:-6px;padding-bottom:10px">Signature Treatment</div></div>
  ${[['bubbles', 'Hydrogen cleanse'], ['oxygen', 'Oxygen infusion'], ['needle', 'Nano-needle mesotherapy'], ['massage', 'Dermo-oxygen massage'], ['led', 'LED light therapy'], ['leaf', 'Algae mask']].map(([k, t], i) => `
   <div class="a pill" style="left:${i % 2 ? 545 : 70}px;width:465px;border-radius:100px;top:${640 + Math.floor(i / 2) * 150}px;height:126px;gap:20px;padding:12px 24px 12px 12px">
    <div style="position:relative">${pearl(k, 100)}<div class="a" style="left:-4px;top:-4px;width:36px;height:36px;border-radius:50%;background:linear-gradient(180deg,#d4b074,#9f7a45);color:#fff;font-family:Cinzel;font-weight:700;font-size:18px;display:flex;align-items:center;justify-content:center">${i + 1}</div></div>
    <span class="bd" style="font-size:32px;line-height:1.05">${t}</span></div>`).join('')}
  <div class="box" style="left:200px;right:200px;top:1120px;height:250px;text-align:center;padding-top:22px">
    <div style="font-size:21px;letter-spacing:.3em;font-weight:600;color:#5e4b3b">DECEMBER PRICE</div>
    <div style="white-space:nowrap"><span style="font-size:48px;color:#9e8f7c;text-decoration:line-through;vertical-align:40px;margin-right:22px;font-family:Cinzel">£140</span><span class="cz g" style="font-size:150px;line-height:1">£79</span></div></div>
  <div class="a" style="left:0;right:0;top:1420px;text-align:center;font-size:24px;letter-spacing:.3em;font-weight:600;color:#8a6534">LIMITED SPACES</div>
  <div class="a" style="left:0;right:0;top:1500px;text-align:center"><span class="bd" style="font-size:40px">Glowing skin, smaller pores,<br>a more even tone. Ready for Christmas.</span><div style="margin-top:20px;font-size:24px;letter-spacing:.24em;color:#5e4b3b;font-weight:600">OR CALL 07505 779013</div></div>
  ${band('<div style="display:flex;align-items:center;gap:14px">' + ic('chat', 44, '#e2c48f') + '<span class="cz gl" style="font-size:34px">Send me “GLOW”</span></div>', 160)}${frame()}`);

// 12:00 · mit czy fakt
add('stories/1200_mit_czy_fakt_spf_dlonie', 1080, 1920, `${garland()}${bauble(120, 60, 110, 34)}${bauble(960, 60, 150, 40)}${bokeh(20)}${glitter(0, 200, 1080, 600, 70)}
  ${LOGO(400, 170, 280)}
  <div class="a sc g" style="left:0;right:0;top:320px;text-align:center;font-size:140px;padding-bottom:10px">Myth or fact?</div>
  <div class="a cz" style="left:60px;right:60px;top:510px;text-align:center;font-size:80px;color:#2a1f17">SPF on your hands<br>in winter is <span class="g">overkill</span></div>
  ${glowBg(540, 960, 300)}<div class="a" style="left:390px;top:810px">${pearl('hand', 300)}</div>${spark(800, 830, 26)}${spark(280, 1080, 18)}
  <div class="a" style="left:0;right:0;top:1200px;text-align:center;font-size:24px;letter-spacing:.34em;font-weight:600;color:#8a6534">TAP YOUR ANSWER ↓</div>
  ${band('<span class="sc" style="font-size:46px;color:#e9cd96">Skin school, every day</span>')}${frame()}`);

// 13:00 · odpowiedź
add('stories/1300_odpowiedz_mit', 1080, 1920, `${bokeh(22)}${glitter(0, 200, 1080, 600, 70)}
  ${LOGO(400, 170, 280)}
  <div class="a" style="left:0;right:0;top:320px;text-align:center"><div style="font-size:24px;letter-spacing:.34em;font-weight:600;color:#8a6534">THE ANSWER</div>
   <div class="cz g" style="font-size:250px;line-height:1;margin-top:10px">Myth</div></div>
  ${[['sun', 'UVA reaches your skin', 'all year, even through clouds'], ['hand', 'Hands show it first', 'sun spots & crepey skin'], ['wash', 'Reapply after washing', 'keep a mini SPF by the sink']].map(([k, a, b], i) => `
   <div class="a pill" style="left:110px;right:0;top:${720 + i * 190}px;height:160px;gap:30px">${pearl(k, 128)}<div><div class="cz" style="font-size:36px;color:#2a1f17">${a}</div><div class="bd" style="font-size:36px;color:#8a6534">${b}</div></div></div>`).join('')}
  <div class="a dark" style="left:0;right:0;bottom:0;height:300px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px">
   <span class="sc" style="font-size:62px;color:#e9cd96">Tonight: why hands age faster</span>
   <span style="display:inline-flex;align-items:center;gap:14px">${ic('bookmark', 38, '#e2c48f')}<span style="font-size:22px;letter-spacing:.3em;color:#e2c48f;font-weight:600">SAVE THIS</span></span></div>${frame()}`);

// 20:00 · nakładka do udostępnienia rolki
add('stories/2000_nakladka_udostepnij_rolke', 1080, 1920, lightCard('NEW REEL', 'Your hands give', 'your age away') + darkPill('hand', 'Send this to', 'someone who never moisturises', 1500), true);

// ---------- ROLKA E1
const board = (inner) => `${bokeh(24)}${glitter(0, 150, 1080, 800, 80)}${LOGO(400, 150, 280)}${inner}${frame()}`;
const R = [
  ['1_hook', board(`<div class="a" style="left:0;right:0;top:320px;text-align:center"><div class="cz" style="font-size:92px;color:#2a1f17">Your hands</div><div class="cz g" style="font-size:118px">give your age</div><div class="cz" style="font-size:92px;color:#2a1f17">away</div></div>
    ${brush(170, 690, 740, 124, '<span class="sc" style="font-size:80px;color:#3a2810">faster than your face</span>')}
    ${glowBg(540, 1130, 300)}<div class="a" style="left:395px;top:985px">${pearl('hand', 290)}</div>${spark(820, 1010, 28)}${spark(270, 1240, 18)}
    <div class="a dark" style="left:0;right:0;bottom:0;height:370px;display:flex;align-items:center;justify-content:center"><span class="sc" style="font-size:84px;color:#e9cd96">Here’s why…</span></div>`)],
  ['2_powody', board(`<div class="a" style="left:0;right:0;top:300px;text-align:center"><div style="font-size:26px;letter-spacing:.34em;font-weight:600;color:#8a6534">3 REASONS</div><div class="sc g" style="font-size:120px;padding-bottom:8px">hands age first</div></div>
    ${[['layers', 'Thin skin', 'less fat & collagen than your face'], ['wash', 'Washed 15× a day', 'soap + cold air = dry, crepey skin'], ['sun', 'No SPF', 'sun spots are UV damage']].map(([k, a, b], i) => `
     <div class="a pill" style="left:90px;right:0;top:${580 + i * 230}px;height:200px;gap:34px">
      <div style="position:relative">${pearl(k, 160)}<div class="a" style="left:-6px;top:-6px;width:50px;height:50px;border-radius:50%;background:linear-gradient(180deg,#d4b074,#9f7a45);color:#fff;font-family:Cinzel;font-weight:700;font-size:26px;display:flex;align-items:center;justify-content:center">${i + 1}</div></div>
      <div><div class="cz" style="font-size:50px;color:#2a1f17">${a}</div><div class="bd" style="font-size:38px;color:#8a6534">${b}</div></div></div>`).join('')}
    <div class="a dark" style="left:0;right:0;bottom:0;height:340px;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 80px"><span class="bd" style="font-size:58px;color:#fbf1df">The good news? Hands respond <b style="color:#e9cd96">beautifully</b> to treatment.</span></div>`)],
  ['3_cta', board(`<div class="a" style="left:0;right:0;top:300px;text-align:center"><div class="sc g" style="font-size:120px;padding-bottom:8px">Advent Door 7</div></div>
    ${brush(170, 460, 740, 120, '<span class="cz" style="font-size:52px;color:#3a2810">Party Hands</span>')}
    <div class="a" style="left:0;right:0;top:600px;text-align:center;font-size:28px;letter-spacing:.3em;font-weight:600;color:#5e4b3b">HAND ANTI-AGEING THERAPY</div>
    <div class="box" style="left:110px;width:410px;top:690px;height:300px;text-align:center;padding-top:26px"><div style="font-size:21px;letter-spacing:.3em;font-weight:600;color:#5e4b3b">CLASSIC</div><div class="cz g" style="font-size:150px;line-height:1.05">£49</div><div style="font-size:24px;letter-spacing:.2em;color:#8a6534;font-weight:600"><s>£70</s></div></div>
    <div class="box" style="right:110px;width:410px;top:690px;height:300px;text-align:center;padding-top:26px"><div style="font-size:21px;letter-spacing:.3em;font-weight:600;color:#5e4b3b">WITH MESOTHERAPY</div><div class="cz g" style="font-size:150px;line-height:1.05">£75</div><div style="font-size:24px;letter-spacing:.2em;color:#8a6534;font-weight:600"><s>£95</s></div></div>
    ${[['drop', 'Deep<br>nourishment'], ['layers', 'Smoother<br>skin'], ['glow', 'Brighter,<br>even tone']].map(([k, t], i) => `<div class="a" style="left:${90 + i * 320}px;top:1060px;width:260px;text-align:center"><div style="display:flex;justify-content:center">${ring(k, 130)}</div><div class="bd" style="font-size:38px;margin-top:16px;line-height:1.08">${t}</div></div>`).join('')}
    <div class="a dark" style="left:0;right:0;bottom:0;height:330px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px">
      <span class="cz gl" style="font-size:54px">Send “ADVENT 7”</span><span style="font-size:22px;letter-spacing:.3em;color:#e2c48f;font-weight:600">TODAY ONLY · TREATMENT BY 31 JAN 2027</span></div>`)],
];
R.forEach(([n, h]) => add('rolka_E1/plansze_pelne/' + n, 1080, 1920, h));
add('rolka_E1/okladka', 1080, 1920, R[0][1]);
add('rolka_E1/nakladki_na_wideo/0_hook', 1080, 1920, lightCard('', 'Your hands give your age away', 'faster than your face'), true);
add('rolka_E1/nakladki_na_wideo/1_cienka_skora', 1080, 1920, lightCard('REASON 1', 'Thin skin', 'less collagen than your face'), true);
add('rolka_E1/nakladki_na_wideo/2_mycie', 1080, 1920, lightCard('REASON 2', 'Washed 15× a day', 'soap + cold air'), true);
add('rolka_E1/nakladki_na_wideo/3_brak_spf', 1080, 1920, lightCard('REASON 3', 'No SPF', 'sun spots = UV damage'), true);
add('rolka_E1/nakladki_na_wideo/4_cta', 1080, 1920, lightCard('Advent · Door 7 · today only', 'Party Hands', '£49 · or £75 with meso') + darkPill('chat', 'Send “ADVENT 7”', 'treatment any time by 31 January', 1480), true);

(async () => {
  const b = await chromium.launch();
  let i = 0;
  for (const [name, w, h, html, tr] of pieces) {
    const p = await b.newPage({viewport: {width: w, height: h}});
    const head = E.HEAD.replace('</style>', `html,body{width:${w}px;height:${h}px}.pg{width:${w}px;height:${h}px}${tr ? 'html,body,.pg{background:transparent!important}' : ''}</style>`);
    const tmp = path.join(__dirname, `_tmp_d7_${i++}.html`);
    fs.writeFileSync(tmp, head + `<div class="pg">${html}</div></body></html>`);
    await p.goto('file://' + tmp, {waitUntil: 'networkidle'});
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    const out = path.join(OUT, name + '.png'); fs.mkdirSync(path.dirname(out), {recursive: true});
    await p.screenshot({path: out, omitBackground: !!tr});
    fs.unlinkSync(tmp); await p.close(); console.log('ok', name);
  }
  await b.close();
  const d = path.join(OUT, 'rolka_E1/plansze_pelne'), mp4 = path.join(OUT, 'rolka_E1/rolka_gotowa_bez_dzwieku.mp4');
  const durs = [3.5, 5, 4.5];
  const inputs = R.map(([n], i) => `-loop 1 -framerate 30 -t ${durs[i]} -i "${path.join(d, n + '.png')}"`).join(' ');
  const zf = R.map((_, i) => `[${i}:v]scale=1080:1920,zoompan=z='min(1+0.0007*on,1.08)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30,setsar=1[v${i}]`).join(';');
  const xf = `[v0][v1]xfade=transition=fade:duration=0.5:offset=${durs[0] - .5}[x1];[x1][v2]xfade=transition=fade:duration=0.5:offset=${durs[0] + durs[1] - 1}[out]`;
  execSync(`ffmpeg -y -loglevel error ${inputs} -filter_complex "${zf};${xf}" -map "[out]" -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -r 30 -movflags +faststart "${mp4}"`);
  console.log('ok mp4');
})();
