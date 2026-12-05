// node dzien_05-12.js — sob 5.12: stories, rolka R1 „Just one facial, they said” (plansze, nakładki, okładka, gotowe MP4) i post
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const {execSync} = require('child_process');
const E = require('./build_e3.js');
const {ic, pearl, ring, arrow, bokeh, glitter, spark, LOGO, brush, gsph, bub, bottomBand, sprig, bauble, garland} = E;
const OUT = path.join(__dirname, '..', 'dzien_05-12');
const frame = () => `<div class="a" style="inset:22px;border:1.5px solid rgba(184,144,79,.75);border-radius:6px;z-index:50"></div>`;
const band = (txt, h = 150) => bottomBand(txt).replace('height:118px', `height:${h}px`);

function flutes(cx, cy, s = 1) {
  const glass = (rot, dx) => `<g transform="translate(${dx} 0) rotate(${rot} 0 260)">
    <path d="M-48 -230 C-52 -120 -44 -40 0 10 C44 -40 52 -120 48 -230Z" fill="rgba(255,255,255,.35)" stroke="#fffaf0" stroke-width="5"/>
    <path d="M-46 -150 C-48 -90 -40 -36 0 4 C40 -36 48 -90 46 -150Z" fill="url(#chg)"/>
    <ellipse cx="0" cy="-150" rx="46" ry="9" fill="#fbe7b6"/>
    ${[[-14, -60, 4], [10, -95, 3], [-6, -120, 3.5], [16, -40, 2.5], [-20, -100, 2.5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fffbe9" opacity=".9"/>`).join('')}
    <path d="M0 10 V200" stroke="#fffaf0" stroke-width="9"/><ellipse cx="0" cy="205" rx="62" ry="13" fill="rgba(255,255,255,.5)" stroke="#fffaf0" stroke-width="5"/>
    <path d="M-34 -220 C-38 -140 -30 -70 -10 -30" stroke="#fff" stroke-width="7" opacity=".7" fill="none" stroke-linecap="round"/></g>`;
  return `<div class="a" style="left:${cx - 330 * s}px;top:${cy - 330 * s}px;width:${660 * s}px;height:${660 * s}px;border-radius:50%;background:radial-gradient(circle,rgba(255,232,186,.95),rgba(240,208,150,.4) 42%,rgba(240,208,150,0) 70%)"></div>
  <svg class="a" style="left:${cx - 300 * s}px;top:${cy - 300 * s}px;overflow:visible;filter:drop-shadow(0 24px 26px rgba(110,75,30,.35))" width="${600 * s}" height="${600 * s}" viewBox="-300 -300 600 600">
   <defs><linearGradient id="chg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d896"/><stop offset="1" stop-color="#c8963f"/></linearGradient></defs>
   ${glass(-14, -70)}${glass(14, 70)}</svg>` + spark(cx, cy - 250 * s, 34 * s, '#fff1cf') + spark(cx - 190 * s, cy - 120 * s, 16 * s) + spark(cx + 200 * s, cy - 170 * s, 20 * s);
}
const diamonds = (x, y, s) => `<svg class="a" style="left:${x}px;top:${y}px;overflow:visible" width="${80 * s}" height="${70 * s}" viewBox="0 0 64 56">${'<path d="M12 4h40l10 14-30 34L2 18Z" fill="#f3dcae" stroke="#b8904f" stroke-width="2"/><path d="M2 18h60M22 4l-6 14 16 34 16-34-6-14" fill="none" stroke="#b8904f" stroke-width="2"/>'}</svg>`;

const pieces = []; // [name, w, h, html, transparent]
const add = (name, w, h, html, tr) => pieces.push([name, w, h, html, tr]);

// ---------- STORIES
add('stories/1200_quiz_odnowa_skory', 1080, 1920, `${garland()}${bauble(120, 60, 110, 34)}${bauble(960, 60, 150, 40)}${bokeh(20)}${glitter(0, 200, 1080, 600, 70)}
  ${LOGO(400, 170, 280)}
  <div class="a sc g" style="left:0;right:0;top:320px;text-align:center;font-size:140px;padding-bottom:10px">Quiz</div>
  <div class="a cz" style="left:60px;right:60px;top:500px;text-align:center;font-size:74px;color:#2a1f17">How long does your<br>skin take to renew?</div>
  ${[['A', '7 days'], ['B', '14 days'], ['C', '28 days']].map(([l, t], i) => `<div class="a pill" style="left:150px;right:150px;border-radius:120px;top:${760 + i * 190}px;height:160px;gap:34px">${pearl('clock', 128)}<span class="cz g" style="font-size:70px">${l}</span><span class="bd" style="font-size:52px">${t}</span></div>`).join('')}
  <div class="a" style="left:0;right:0;top:1360px;text-align:center;font-size:24px;letter-spacing:.34em;font-weight:600;color:#8a6534">TAP YOUR ANSWER ON THE QUIZ ↓</div>
  ${band('<span class="sc" style="font-size:46px;color:#e9cd96">Skin school, every day</span>')}${frame()}`);

add('stories/1300_odpowiedz_28_dni', 1080, 1920, `${bokeh(22)}${glitter(0, 200, 1080, 600, 70)}
  ${LOGO(400, 170, 280)}
  <div class="a" style="left:0;right:0;top:320px;text-align:center"><div style="font-size:24px;letter-spacing:.34em;font-weight:600;color:#8a6534">THE ANSWER</div>
   <div class="cz g" style="font-size:300px;line-height:1;margin-top:10px">C</div><div class="sc g" style="font-size:120px;margin-top:-10px;padding-bottom:10px">28 days</div></div>
  <div class="a" style="left:70px;right:70px;top:930px"><div class="dv"><i></i><span style="font-size:22px;letter-spacing:.3em;font-weight:600;color:#5e4b3b">YOUR SKIN CYCLE</span><i></i></div></div>
  ${[['layers', 'Day 1', 'New cells<br>form'], ['glow', 'Day 14', 'They rise<br>up'], ['pores', 'Day 28', 'Dead cells<br>pile up']].map(([k, d, t], i) => `<div class="a" style="left:${90 + i * 320}px;top:1000px;width:260px;text-align:center"><div style="display:flex;justify-content:center">${ring(k, 150)}</div><div class="cz g" style="font-size:40px;margin-top:18px">${d}</div><div class="bd" style="font-size:36px;line-height:1.1">${t}</div></div>`).join('')}
  ${arrow(352, 1065)}${arrow(672, 1065)}
  <div class="a dark" style="left:0;right:0;bottom:0;height:440px;padding:70px 90px 0;text-align:center">
   <div class="bd" style="font-size:50px;color:#fbf1df;line-height:1.22">After 40, it can take <b style="color:#e9cd96">up to 45 days</b>. That’s why I recommend a professional cleanse every 4 weeks.</div>
   <div style="margin-top:34px;display:inline-flex;align-items:center;gap:14px">${ic('bookmark', 40, '#e2c48f')}<span style="font-size:22px;letter-spacing:.3em;color:#e2c48f;font-weight:600">SAVE THIS</span></div></div>${frame()}`);

add('stories/1530_nakladka_diament_na_wideo', 1080, 1920, `<div class="a" style="left:80px;right:80px;top:200px;border-radius:30px;padding:30px 40px;text-align:center;background:linear-gradient(180deg,rgba(255,252,246,.96),rgba(246,234,214,.96));border:2px solid #c49d5e;box-shadow:0 26px 50px -20px rgba(0,0,0,.45)">
   <div style="font-size:22px;letter-spacing:.34em;font-weight:600;color:#8a6534">BEHIND THE SCENES</div>
   <div class="cz" style="font-size:52px;color:#2a1f17;margin-top:10px">What this diamond tip</div><div class="sc g" style="font-size:86px;padding-bottom:6px">does to your skin</div></div>
  <div class="a" style="left:80px;right:80px;top:1340px;border-radius:30px;padding:30px 40px;background:linear-gradient(180deg,#4a3527,#2b1e16);border:2px solid rgba(226,196,143,.7);box-shadow:0 26px 50px -20px rgba(0,0,0,.5);display:flex;flex-direction:column;gap:20px">
   ${[['diamond', 'Polishes away dead cells'], ['vacuum', 'Gentle suction clears pores'], ['sparkle', 'Smooth skin straight away']].map(([k, t]) => `<div style="display:flex;align-items:center;gap:24px"><div class="pearl" style="width:84px;height:84px">${ic(k, 48)}</div><span class="bd" style="font-size:42px;color:#f6ead2">${t}</span></div>`).join('')}</div>`, true);

add('stories/2000_nakladka_udostepnij_rolke', 1080, 1920, `<div class="a" style="left:90px;right:90px;top:180px;border-radius:30px;padding:30px 40px;text-align:center;background:linear-gradient(180deg,rgba(255,252,246,.96),rgba(246,234,214,.96));border:2px solid #c49d5e;box-shadow:0 26px 50px -20px rgba(0,0,0,.45)">
   <div style="font-size:22px;letter-spacing:.34em;font-weight:600;color:#8a6534">NEW REEL</div>
   <div class="sc g" style="font-size:100px;padding-bottom:6px">Just one facial, they said…</div></div>
  <div class="a" style="left:90px;right:90px;top:1500px;border-radius:120px;padding:24px 40px 24px 24px;display:flex;align-items:center;gap:30px;background:linear-gradient(180deg,#4a3527,#2b1e16);border:2px solid rgba(226,196,143,.7);box-shadow:0 26px 50px -20px rgba(0,0,0,.5)">
   <div class="pearl" style="width:120px;height:120px">${ic('heart', 64)}</div>
   <div><div class="cz gl" style="font-size:42px">Tag the friend</div><div class="bd" style="font-size:40px;color:#f3e3c4">you’d bring with you</div></div></div>`, true);

// ---------- REEL R1: plansze pełne (do gotowego MP4) i nakładki na Twoje nagranie
const reelBoard = (inner) => `${bokeh(24)}${glitter(0, 150, 1080, 800, 80)}${LOGO(400, 150, 280)}${inner}${frame()}`;
const R = [
  ['1_hook', reelBoard(`<div class="a" style="left:0;right:0;top:330px;text-align:center"><div class="sc g" style="font-size:130px;padding-bottom:10px">Me &amp; my bestie</div></div>
    ${brush(140, 500, 800, 130, '<span class="cz" style="font-size:54px;color:#3a2810">“Just one facial”</span>')}
    <div class="a" style="left:0;right:0;top:660px;text-align:center;font-size:30px;letter-spacing:.34em;font-weight:600;color:#5e4b3b">THEY SAID</div>
    ${flutes(540, 1130, 1.05)}
    <div class="a dark" style="left:0;right:0;bottom:0;height:300px;display:flex;align-items:center;justify-content:center"><span class="sc" style="font-size:80px;color:#e9cd96">wait for it…</span></div>`)],
  ['2_ekspert', reelBoard(`<div class="a" style="left:0;right:0;top:320px;text-align:center"><div style="font-size:26px;letter-spacing:.34em;font-weight:600;color:#8a6534">2 HOURS LATER</div>
     <div class="cz g" style="font-size:110px;margin-top:10px">Diamond</div><div class="cz" style="font-size:72px;color:#2a1f17">Radiance Peel</div><div class="sc g" style="font-size:96px;padding-bottom:8px">for two</div></div>
    ${[['diamond', 'Polished,<br>smooth skin'], ['pores', 'Clear<br>pores'], ['glow', 'Matching<br>glow']].map(([k, t], i) => `<div class="a" style="left:${90 + i * 320}px;top:900px;width:260px;text-align:center"><div style="display:flex;justify-content:center">${pearl(k, 170)}</div><div class="bd" style="font-size:42px;margin-top:22px;line-height:1.08">${t}</div></div>`).join('')}
    ${diamonds(110, 1290, 1.3)}${diamonds(860, 1320, 1)}${spark(540, 1330, 30)}
    <div class="a dark" style="left:0;right:0;bottom:0;height:480px;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 90px"><span class="bd" style="font-size:62px;color:#fbf1df;line-height:1.2">Zero downtime. Straight to <b style="color:#e9cd96">Christmas drinks</b> after.</span></div>`)],
  ['3_cta', reelBoard(`<div class="a" style="left:0;right:0;top:310px;text-align:center"><div class="sc g" style="font-size:120px;padding-bottom:10px">Advent Door 5</div></div>
    ${brush(170, 470, 740, 120, '<span class="cz" style="font-size:48px;color:#3a2810">Today only</span>')}
    <div class="box" style="left:240px;right:240px;top:660px;height:330px;text-align:center;padding-top:26px">
      <div style="font-size:22px;letter-spacing:.3em;font-weight:600;color:#5e4b3b">DIAMOND PEEL FOR TWO</div>
      <div class="cz g" style="font-size:170px;line-height:1">£100</div>
      <div style="font-size:24px;letter-spacing:.24em;color:#8a6534;font-weight:600">£50 EACH · <s>£140</s></div></div>
    ${flutes(540, 1250, .62)}
    <div class="a dark" style="left:0;right:0;bottom:0;height:330px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px">
      <span class="cz gl" style="font-size:56px">Tag your bestie</span><span style="font-size:24px;letter-spacing:.3em;color:#e2c48f;font-weight:600">& SEND “ADVENT 5”</span></div>`)],
];
R.forEach(([n, h]) => add('rolka_R1/plansze_pelne/' + n, 1080, 1920, h));
// nakładki na własne nagranie (przezroczyste)
const ovTop = (k, a, b) => `<div class="a" style="left:80px;right:80px;top:230px;border-radius:30px;padding:28px 40px;text-align:center;background:linear-gradient(180deg,rgba(255,252,246,.96),rgba(246,234,214,.96));border:2px solid #c49d5e;box-shadow:0 26px 50px -20px rgba(0,0,0,.45)">
  ${k ? `<div style="font-size:22px;letter-spacing:.34em;font-weight:600;color:#8a6534">${k}</div>` : ''}<div class="cz" style="font-size:56px;color:#2a1f17;margin-top:6px">${a}</div>${b ? `<div class="sc g" style="font-size:90px;padding-bottom:6px">${b}</div>` : ''}</div>`;
add('rolka_R1/nakladki_na_wideo/1_wejscie', 1080, 1920, ovTop('', 'Me &amp; my bestie:', '“just one facial”'), true);
add('rolka_R1/nakladki_na_wideo/2_dwie_godziny_pozniej', 1080, 1920, ovTop('', '…2 hours later', 'matching glow ✦'.replace('✦', '')), true);
add('rolka_R1/nakladki_na_wideo/3_cta', 1080, 1920, ovTop('Advent · Door 5 · today only', 'Diamond Peel for two', '£100 · £50 each') +
  `<div class="a" style="left:90px;right:90px;top:1480px;border-radius:120px;padding:24px 40px 24px 24px;display:flex;align-items:center;gap:30px;background:linear-gradient(180deg,#4a3527,#2b1e16);border:2px solid rgba(226,196,143,.7)">
   <div class="pearl" style="width:110px;height:110px">${ic('heart', 60)}</div><div><div class="cz gl" style="font-size:42px">Tag your bestie</div><div class="bd" style="font-size:38px;color:#f3e3c4">and send me “ADVENT 5”</div></div></div>`, true);
// okładka rolki = plansza 1
add('rolka_R1/okladka', 1080, 1920, R[0][1]);

// ---------- POST (zamiennik, jeśli nie nagrywasz rolki)
add('post_zamiast_rolki', 1080, 1350, `${bokeh(18)}${glitter(0, 100, 1080, 600, 60)}
  ${LOGO(415, 80, 250)}
  <div class="a" style="left:70px;top:250px;width:560px">
    <div class="lb">Advent · Door 5</div>
    <div class="sc g" style="font-size:96px;margin-top:6px;padding-bottom:8px;white-space:nowrap">Bestie glow date</div>
    <div class="cz" style="font-size:58px;color:#2a1f17">Diamond<br><span class="g" style="font-size:80px">Radiance Peel</span><br>for two</div></div>
  ${flutes(820, 560, .78)}
  <div class="box" style="left:70px;top:800px;width:400px;height:250px;text-align:center;padding-top:22px">
    <div style="font-size:19px;letter-spacing:.3em;font-weight:600;color:#5e4b3b">TODAY ONLY</div>
    <div class="cz g" style="font-size:130px;line-height:1">£100</div>
    <div style="font-size:21px;letter-spacing:.22em;color:#8a6534;font-weight:600">£50 EACH · <s>£140</s></div></div>
  <div class="a" style="left:520px;top:800px;display:flex;flex-direction:column;gap:22px">
   ${[['diamond', 'Smooth, polished skin'], ['pores', 'Clear, fresh pores'], ['glow', 'Zero downtime']].map(([k, t]) => `<div style="display:flex;align-items:center;gap:22px">${pearl(k, 80)}<span class="bd" style="font-size:36px">${t}</span></div>`).join('')}</div>
  ${bottomBand('<div style="display:flex;align-items:center;gap:14px">' + ic('heart', 40, '#e2c48f') + '<span class="cz gl" style="font-size:30px">Tag your bestie</span></div>')}${frame()}`);

(async () => {
  const b = await chromium.launch();
  for (const [name, w, h, html, tr] of pieces) {
    const p = await b.newPage({viewport: {width: w, height: h}});
    const head = E.HEAD.replace('</style>', `html,body{width:${w}px;height:${h}px}.pg{width:${w}px;height:${h}px}${tr ? 'html,body,.pg{background:transparent!important}' : ''}</style>`);
    const tmp = path.join(__dirname, `_tmp_d5_${pieces.indexOf(pieces.find(x => x[0] === name))}.html`);
    fs.writeFileSync(tmp, head + `<div class="pg">${html}</div></body></html>`);
    await p.goto('file://' + tmp, {waitUntil: 'networkidle'});
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    const out = path.join(OUT, name + '.png'); fs.mkdirSync(path.dirname(out), {recursive: true});
    await p.screenshot({path: out, omitBackground: !!tr});
    fs.unlinkSync(tmp); await p.close(); console.log('ok', name);
  }
  await b.close();
  // gotowa rolka MP4 (bez dźwięku: modny dźwięk dodajesz w Instagramie)
  const d = path.join(OUT, 'rolka_R1/plansze_pelne'), mp4 = path.join(OUT, 'rolka_R1/rolka_gotowa_bez_dzwieku.mp4');
  const durs = [3, 4, 4];
  const inputs = R.map(([n], i) => `-loop 1 -framerate 30 -t ${durs[i]} -i "${path.join(d, n + '.png')}"`).join(' ');
  const zf = R.map((_, i) => `[${i}:v]scale=1080:1920,zoompan=z='min(1+0.0007*on,1.08)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30,setsar=1[v${i}]`).join(';');
  const xf = `[v0][v1]xfade=transition=fade:duration=0.5:offset=${durs[0] - .5}[x1];[x1][v2]xfade=transition=fade:duration=0.5:offset=${durs[0] + durs[1] - 1}[out]`;
  execSync(`ffmpeg -y -loglevel error ${inputs} -filter_complex "${zf};${xf}" -map "[out]" -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -r 30 -movflags +faststart "${mp4}"`);
  console.log('ok mp4');
})();
