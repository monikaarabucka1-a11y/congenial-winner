// node build_e4.js [nr] — karuzela E4 (12.12) „5 winter habits that age your skin faster” — styl v4, czarny pasek
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const E = require('./build_e3.js');
const {ic, pearl, ring, arrow, bokeh, glitter, spark, frame, LOGO, ph, fade, brush, seal, gsph, bub, glowBg, bottomBand} = E;
const D = __dirname, OUTDIR = path.join(D, '..', 'karuzela_E4_12-12');
const W = 1080, H = 1350;
Object.assign(E.I, {
  shower: '<path d="M14 58V18a10 10 0 0 1 20 0"/><path d="M24 22h22a11 11 0 0 0-22 0Z"/><path d="M28 32l-2 6M35 32v7M42 32l2 6M31 44l-1 5M39 44l1 5"/>',
  suncloud: '<circle cx="24" cy="22" r="9"/><path d="M24 6v4M8 22h4M12 10l3 3M36 10l-3 3"/><path d="M22 52h26a9 9 0 0 0 0-18 12 12 0 0 0-23-1 9 9 0 0 0-3 19Z"/>',
  jar: '<rect x="14" y="26" width="36" height="28" rx="7"/><rect x="11" y="15" width="42" height="11" rx="3"/><path d="M22 38h20M22 45h12"/>',
  heater: '<rect x="10" y="26" width="8" height="28" rx="4"/><rect x="22" y="26" width="8" height="28" rx="4"/><rect x="34" y="26" width="8" height="28" rx="4"/><rect x="46" y="26" width="8" height="28" rx="4"/><path d="M20 20c-3-3 3-6 0-9s3-6 0-9M32 20c-3-3 3-6 0-9s3-6 0-9M44 20c-3-3 3-6 0-9s3-6 0-9"/>',
  scrub: '<circle cx="32" cy="32" r="22"/><circle cx="24" cy="26" r="3"/><circle cx="38" cy="24" r="2.5"/><circle cx="40" cy="38" r="3.5"/><circle cx="27" cy="40" r="2.5"/><path d="M14 52 50 14" stroke-dasharray="3 5"/>',
  cross: '<circle cx="32" cy="32" r="24"/><path d="m23 23 18 18M41 23 23 41"/>',
  check: '<circle cx="32" cy="32" r="24"/><path d="m21 33 8 8 15-17"/>',
  snow: '<path d="M32 6v52M9 19l46 26M55 19 9 45"/><path d="m26 10 6 6 6-6M26 54l6-6 6 6"/>',
  thermo: '<path d="M26 40V12a6 6 0 0 1 12 0v28a11 11 0 1 1-12 0Z"/><path d="M32 22v24"/><circle cx="32" cy="48" r="4"/>',
  humid: '<path d="M32 8C24 20 16 28 16 38a16 16 0 0 0 32 0C48 28 40 20 32 8Z"/><path d="M24 40h16M28 46h8"/>',
  moon: '<path d="M44 44A22 22 0 0 1 22 14a22 22 0 1 0 22 30Z"/>',
  window: '<rect x="10" y="10" width="44" height="44" rx="3"/><path d="M32 10v44M10 32h44"/>',
});
const counter = (t, light) => `<div class="a" style="right:58px;top:52px;font-size:19px;letter-spacing:.3em;font-weight:600;color:${light ? '#fff4dc' : '#8a6534'};z-index:60">${t}</div>`;
const BLACK = `<style>.dark{background:linear-gradient(180deg,#1d1b1a,#060606)!important}</style>`;
const tag = (x, y, t) => `<div class="a" style="left:${x}px;top:${y}px;transform:translateX(-50%);white-space:nowrap;padding:12px 28px;border-radius:40px;background:linear-gradient(180deg,#d9b778,#9f7a45);color:#fffaf2;font-family:Cinzel;font-weight:700;font-size:34px;box-shadow:0 14px 26px -10px rgba(120,80,30,.6)">${t}</div>`;
const snowflakes = (pts) => pts.map(([x, y, s, o = .55]) => `<div class="a" style="left:${x}px;top:${y}px;opacity:${o}">${ic('snow', s, '#b8904f', 2)}</div>`).join('');

const S = [];
// 1 · COVER
S.push(`${BLACK}${ph('winter.jpg', 500, 0, 580, H, '820px auto', '-150px -40px')}
  ${fade('left:490px;top:0;width:380px;height:1350px;background:linear-gradient(90deg,#f6ebdb 0%,rgba(246,235,219,.85) 35%,rgba(246,235,219,0) 100%)')}
  ${fade('left:0;top:0;width:500px;height:1350px;background:#f6ebdb')}
  ${fade('left:500px;top:1080px;width:580px;height:270px;background:linear-gradient(180deg,rgba(246,235,219,0),#f6ebdb 90%)')}
  ${bokeh(12, [0, 0, 520, 1350])}${snowflakes([[930, 140, 46, .8], [1000, 420, 30, .7], [700, 90, 34, .6]]).replace(/#b8904f/g, '#fff6e3')}
  <div class="a" style="left:62px;top:60px;width:2px;height:1230px;background:linear-gradient(180deg,rgba(184,144,79,0),#b8904f 15%,#b8904f 85%,rgba(184,144,79,0))"></div>
  ${LOGO(92, 80, 330)}
  <div class="a lb" style="left:96px;top:290px">Winter skin</div>
  <div class="a" style="left:92px;top:335px;width:600px">
    <div class="cz g" style="font-size:118px;line-height:.95;white-space:nowrap">5 habits</div>
    <div class="cz" style="font-size:66px;color:#2a1f17;margin-top:6px">that age your</div>
    <div class="cz" style="font-size:66px;color:#2a1f17">skin faster</div>
    <div class="sc" style="font-size:60px;color:#a67b3f;margin-top:8px">number 3 surprises everyone</div></div>
  ${[['shower', 'Long, hot showers'], ['suncloud', 'No SPF in winter'], ['jar', 'Summer moisturiser'], ['heater', 'Heating all night'], ['scrub', 'Scrubbing dry skin']].map(([k, t], i) => `
   <div class="a" style="left:90px;top:${800 + i * 92}px;display:flex;align-items:center;gap:24px">${pearl(k, 80)}
    <div style="font-size:25px;letter-spacing:.2em;font-weight:600;color:#2a1f17">0${i + 1}&nbsp; ${t.toUpperCase()}</div></div>`).join('')}
  <div class="out" style="left:560px;top:1240px">SWIPE <svg width="46" height="16" viewBox="0 0 46 16"><path d="M2 8h40M35 2l7 6-7 6" fill="none" stroke="#8a6534" stroke-width="2" stroke-linecap="round"/></svg></div>
  ${counter('01 / 07', true)}${frame()}`);

// 2–6 · HABITS
function habit({no, n, title, accent, icon, art, why, instead, tips}) {
  return `${BLACK}${art}
  ${LOGO(70, 66, 230)}
  <div class="a cz g" style="left:62px;top:150px;font-size:230px;line-height:1">${n}</div>
  <div class="a" style="left:72px;top:390px;width:560px">
    <div class="cz" style="font-size:66px;color:#2a1f17">${title}</div>
    <div class="sc g" style="font-size:96px;margin-top:-4px;padding-bottom:8px">${accent}</div></div>
  <div class="box" style="left:70px;top:620px;width:455px;height:330px;padding:30px 32px">
    <div style="display:flex;align-items:center;gap:14px">${ring('cross', 64)}<div style="font-size:19px;letter-spacing:.28em;font-weight:600;color:#8a6534">WHY IT AGES YOU</div></div>
    <div class="bd" style="font-size:35px;margin-top:18px;line-height:1.18">${why}</div></div>
  <div class="a" style="left:555px;top:620px;width:455px;height:330px;padding:30px 32px;border-radius:18px;background:linear-gradient(180deg,#1f1d1b,#0a0a0a);box-shadow:0 26px 50px -24px rgba(0,0,0,.7);border:1.5px solid rgba(214,178,111,.6)">
    <div style="display:flex;align-items:center;gap:14px"><div class="pearl" style="width:64px;height:64px">${ic('check', 36, '#a67b3f', 2.4)}</div><div style="font-size:19px;letter-spacing:.28em;font-weight:600;color:#e2c48f">DO THIS INSTEAD</div></div>
    <div class="bd" style="font-size:42px;margin-top:20px;line-height:1.15;color:#fbf1df">${instead}</div></div>
  <div class="a" style="left:70px;right:70px;top:990px"><div class="dv"><i></i><span style="font-size:20px;letter-spacing:.3em;font-weight:600;color:#5e4b3b">QUICK FIX</span><i></i></div></div>
  <div class="a" style="left:40px;right:40px;top:1040px;display:flex;justify-content:space-around">
   ${tips.map(([k, t]) => `<div style="display:flex;flex-direction:column;align-items:center;gap:10px;width:300px">${pearl(k, 92)}<span style="font-size:20px;letter-spacing:.16em;font-weight:600;color:#2a1f17;text-align:center;line-height:1.35">${t}</span></div>`).join('')}</div>
  ${bottomBand('<span class="sc" style="font-size:44px;color:#e9cd96">Swipe for the next one →</span>')}
  ${counter(no)}${frame()}`;
}
const medal = (k, t, extra = '') => `${glowBg(820, 330, 300)}<div class="a" style="left:690px;top:200px">${pearl(k, 260)}</div>${tag(820, 430, t)}${extra}`;
S.push(habit({no: '02 / 07', n: '01', title: 'Long, hot', accent: 'showers', why: 'Hot water strips the lipids that hold your skin barrier together: tightness, flaking, deeper lines.', instead: 'Lukewarm water and under 10 minutes',
  art: medal('shower', '40°C+', bub(700, 520, 30) + bub(980, 190, 22) + bub(650, 200, 14) + bub(1000, 560, 16)),
  tips: [['thermo', 'LUKEWARM,<br>NOT HOT'], ['clock', 'UNDER<br>10 MINUTES'], ['drop', 'MOISTURISE<br>WITHIN 3 MIN']]}));
S.push(habit({no: '03 / 07', n: '02', title: 'Skipping SPF', accent: 'in winter', why: 'UVA, the ageing rays, passes through clouds and windows all year and breaks down collagen.', instead: 'SPF 30+ every morning. Yes, in December',
  art: medal('suncloud', 'UVA', spark(660, 190, 22) + spark(1000, 520, 16)),
  tips: [['suncloud', 'CLOUDY DAYS<br>COUNT TOO'], ['window', 'UVA PASSES<br>THROUGH GLASS'], ['shield', 'SPF 30+<br>EVERY MORNING']]}));
S.push(habit({no: '04 / 07', n: '03', title: 'Your summer', accent: 'moisturiser', why: 'Light gels can’t keep up with cold wind and heating. Skin loses water faster than it can hold it.', instead: 'Switch to a richer cream with ceramides',
  art: medal('jar', 'CERAMIDES', snowflakes([[650, 170, 40], [1000, 180, 30], [990, 530, 34]])),
  tips: [['jar', 'RICHER<br>TEXTURE'], ['layers', 'CERAMIDES<br>REPAIR BARRIER'], ['moon', 'THICKER<br>LAYER AT NIGHT']]}));
S.push(habit({no: '05 / 07', n: '04', title: 'Heating', accent: 'all night', why: 'Central heating dries the air, and your skin keeps losing water while you sleep.', instead: 'A humidifier, or turn the radiator down',
  art: medal('heater', 'H₂O ↓', bub(690, 520, 22) + bub(990, 200, 18)),
  tips: [['humid', 'HUMIDIFIER<br>BY THE BED'], ['thermo', 'RADIATOR<br>DOWN AT NIGHT'], ['drop', 'DRINK<br>MORE WATER']]}));
S.push(habit({no: '06 / 07', n: '05', title: 'Scrubbing', accent: 'dry skin', why: 'Grainy scrubs and strong acids crack an already weakened barrier: redness, sensitivity, faster ageing.', instead: 'Gentle exfoliation, once a week at most',
  art: medal('scrub', '1× / WEEK', gsph(680, 200, 18) + gsph(1000, 540, 14) + gsph(990, 200, 10)),
  tips: [['leaf', 'NO GRAINY<br>SCRUBS'], ['calendar', 'ONCE A WEEK<br>AT MOST'], ['shield', 'BARRIER<br>FIRST']]}));

// 7 · CTA
S.push(`${BLACK}${ph('z_model.jpg', 0, 330, 560, 900, 'auto 980px', '-190px 0', 'filter:sepia(.25) saturate(.95) brightness(1.06)')}
  ${fade('left:0;top:330px;width:570px;height:900px;background:linear-gradient(180deg,#f6ebdb 0%,rgba(246,235,219,0) 22%),linear-gradient(270deg,#f6ebdb 0%,rgba(246,235,219,0) 45%),linear-gradient(0deg,#f6ebdb 0%,rgba(246,235,219,0) 15%)')}
  ${bokeh(12, [0, 0, 1080, 500])}
  ${LOGO(70, 66, 230)}
  <div class="a" style="left:70px;top:170px;width:940px">
    <div class="sc g" style="font-size:96px;padding-bottom:6px">Skin at 30+</div>
    <div class="cz" style="font-size:58px;color:#2a1f17;margin-top:4px">needs <span class="g">collagen support,</span><br>not more products</div></div>
  <div class="a" style="left:520px;top:440px;width:500px">
    <div class="lb" style="font-size:20px">My signature ritual</div>
    <div class="cz g" style="font-size:64px;margin-top:10px">Eternal Radiance</div>
    <div class="sc" style="font-size:72px;color:#3a2b20">Ritual</div></div>
  ${[['glow', 'Instant glow'], ['sparkle', 'Collagen boost'], ['drop', 'Deep hydration'], ['face', 'Firmer contour']].map(([k, t], i) => `
   <div class="pill" style="left:520px;right:0;top:${660 + i * 112}px;height:96px;gap:24px">${pearl(k, 76)}<span class="cz" style="font-size:28px;color:#2a1f17">${t}</span></div>`).join('')}
  <div class="box" style="left:560px;top:1120px;width:220px;height:110px;text-align:center;padding-top:10px">
    <div style="font-size:16px;letter-spacing:.28em;font-weight:600;color:#5e4b3b">FROM</div><div class="cz g" style="font-size:60px">£160</div></div>
  <div class="a" style="left:800px;top:1140px;font-size:20px;letter-spacing:.2em;font-weight:600;color:#5e4b3b;line-height:1.5">SAVE<br>&amp; SHARE</div>
  ${bottomBand(`<div style="display:flex;align-items:center;gap:14px">${ic('chat', 40, '#e2c48f')}<span class="cz gl" style="font-size:30px">Send “RITUAL”</span></div>`)}
  ${counter('07 / 07')}${frame()}`);

(async () => {
  const b = await chromium.launch(); const only = process.argv[2];
  fs.mkdirSync(OUTDIR, {recursive: true});
  for (let i = 0; i < S.length; i++) {
    if (only && String(i + 1) !== only) continue;
    const p = await b.newPage({viewport: {width: W, height: H}});
    const tmp = path.join(D, `_tmp_e4_${i}.html`);
    fs.writeFileSync(tmp, E.HEAD + `<div class="pg">${S[i]}</div></body></html>`);
    await p.goto('file://' + tmp, {waitUntil: 'networkidle'});
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({path: path.join(OUTDIR, `slajd_${i + 1}.png`)});
    fs.unlinkSync(tmp); await p.close(); console.log('ok', i + 1);
  }
  await b.close();
})();
