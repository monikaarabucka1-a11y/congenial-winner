// node build_e4.js [nr] — karuzela E5 (13.12) „6 acne myths that keep you breaking out” — styl v4, czarny pasek
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const E = require('./build_e3.js');
const {ic, pearl, ring, arrow, bokeh, glitter, spark, frame, LOGO, ph, fade, brush, seal, gsph, bub, glowBg, bottomBand} = E;
const D = __dirname, OUTDIR = path.join(D, '..', 'dzien_13-12', 'karuzela_E5');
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


Object.assign(E.I, {
  bottle: '<path d="M26 8h12v10l6 8v26a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4V26l6-8Z"/><path d="M20 34h24M20 44h24"/>',
  squeeze: '<circle cx="32" cy="34" r="7"/><path d="M10 22l10 8M54 22l-10 8M10 46l10-6M54 46l-10-6"/><path d="M32 14v6"/>',
  brushm: '<path d="M40 8 56 24 30 50a8 8 0 0 1-11 0l-5-5a8 8 0 0 1 0-11Z"/><path d="M14 44 6 58l14-8"/><path d="M34 14l16 16"/>',
  tube: '<path d="M14 14h28l8 30a8 8 0 0 1-8 10H22a8 8 0 0 1-8-10Z" transform="rotate(-20 32 32)"/><path d="M40 8h8v8" /><path d="M22 30h16"/>',
  teen: '<circle cx="32" cy="22" r="10"/><path d="M14 56c2-12 9-18 18-18s16 6 18 18"/><path d="M44 12l8-4M48 20h8"/>',
  hormone: '<circle cx="20" cy="20" r="7"/><circle cx="44" cy="20" r="7"/><circle cx="32" cy="44" r="7"/><path d="M26 22l3 16M38 22l-3 16M27 20h10"/>',
  patch: '<circle cx="32" cy="32" r="18"/><circle cx="32" cy="32" r="9"/><circle cx="26" cy="22" r="1.5"/><circle cx="40" cy="38" r="1.5"/>',
});
const myth = ({no, n, myth: m, icon, tagT, truth, instead, tips, fs = 66}) => `${BLACK}
  ${glowBg(840, 300, 300)}<div class="a" style="left:710px;top:170px">${pearl(icon, 260)}</div>${tag(840, 400, tagT)}
  ${LOGO(70, 66, 230)}
  <div class="a" style="left:70px;top:170px;display:flex;align-items:center;gap:18px"><div class="cz g" style="font-size:120px;line-height:1">${n}</div>
   <div style="padding:10px 24px;border-radius:40px;border:2px solid #b8904f;font-family:Cinzel;font-weight:700;font-size:30px;letter-spacing:.2em;color:#8a6534">MYTH</div></div>
  <div class="a" style="left:70px;top:330px;width:600px"><div class="cz" style="font-size:${fs}px;color:#2a1f17;line-height:1.08">“${m}”</div>
   <div style="width:220px;height:4px;margin-top:22px;background:linear-gradient(90deg,#b8904f,rgba(184,144,79,0))"></div></div>
  <div class="a" style="left:70px;top:580px;width:455px;height:360px;padding:30px 32px;border-radius:18px;background:linear-gradient(180deg,#1f1d1b,#0a0a0a);box-shadow:0 26px 50px -24px rgba(0,0,0,.7);border:1.5px solid rgba(214,178,111,.6)">
    <div style="display:flex;align-items:center;gap:14px"><div class="pearl" style="width:64px;height:64px">${ic('sparkle', 36, '#a67b3f', 2.4)}</div><div style="font-size:19px;letter-spacing:.28em;font-weight:600;color:#e2c48f">THE TRUTH</div></div>
    <div class="bd" style="font-size:35px;margin-top:16px;line-height:1.17;color:#fbf1df">${truth}</div></div>
  <div class="box" style="left:555px;top:580px;width:455px;height:360px;padding:30px 32px">
    <div style="display:flex;align-items:center;gap:14px">${ring('check', 64)}<div style="font-size:19px;letter-spacing:.28em;font-weight:600;color:#8a6534">DO THIS INSTEAD</div></div>
    <div class="bd" style="font-size:40px;margin-top:16px;line-height:1.15">${instead}</div></div>
  <div class="a" style="left:70px;right:70px;top:985px"><div class="dv"><i></i><span style="font-size:20px;letter-spacing:.3em;font-weight:600;color:#5e4b3b">SKIN THERAPIST TIP</span><i></i></div></div>
  <div class="a" style="left:40px;right:40px;top:1040px;display:flex;justify-content:space-around">
   ${tips.map(([k, t]) => `<div style="display:flex;flex-direction:column;align-items:center;gap:10px;width:300px">${pearl(k, 92)}<span style="font-size:20px;letter-spacing:.16em;font-weight:600;color:#2a1f17;text-align:center;line-height:1.35">${t}</span></div>`).join('')}</div>
  ${bottomBand('<span class="sc" style="font-size:44px;color:#e9cd96">Swipe for the next myth →</span>')}
  ${counter(no)}${frame()}`;

const S = [];
S.push(`${BLACK}${ph('hydrogen_foto.png', 440, 0, 640, H, 'auto 1350px', '-260px 0')}
  ${fade('left:430px;top:0;width:400px;height:1350px;background:linear-gradient(90deg,#f6ebdb 0%,rgba(246,235,219,.85) 35%,rgba(246,235,219,0) 100%)')}
  ${fade('left:0;top:0;width:440px;height:1350px;background:#f6ebdb')}
  ${fade('left:440px;top:1050px;width:640px;height:300px;background:linear-gradient(180deg,rgba(246,235,219,0),#f6ebdb 90%)')}
  ${bokeh(12, [0, 0, 520, 1350])}
  <div class="a" style="left:62px;top:60px;width:2px;height:1230px;background:linear-gradient(180deg,rgba(184,144,79,0),#b8904f 15%,#b8904f 85%,rgba(184,144,79,0))"></div>
  ${LOGO(92, 80, 330)}
  <div class="a lb" style="left:96px;top:290px">Acne-prone skin</div>
  <div class="a" style="left:92px;top:335px;width:620px">
    <div class="cz g" style="font-size:118px;line-height:.95;white-space:nowrap">6 acne</div>
    <div class="cz" style="font-size:96px;color:#2a1f17;line-height:1">myths</div>
    <div class="cz" style="font-size:50px;color:#2a1f17;margin-top:14px">that keep you<br>breaking out</div>
    <div class="sc" style="font-size:58px;color:#a67b3f;margin-top:10px">is no. 4 your habit?</div></div>
  ${[['teen', 'Only for teenagers'], ['bottle', 'Dry it out'], ['squeeze', 'Squeeze it'], ['brushm', 'Make-up causes it'], ['suncloud', 'Sun clears it'], ['tube', 'Toothpaste works']].map(([k, t], i) => `
   <div class="a" style="left:90px;top:${830 + i * 66}px;display:flex;align-items:center;gap:20px">${pearl(k, 58)}
    <div style="font-size:22px;letter-spacing:.2em;font-weight:600;color:#2a1f17">0${i + 1}&nbsp; ${t.toUpperCase()}</div></div>`).join('')}
  <div class="out" style="left:640px;top:1240px">SWIPE <svg width="46" height="16" viewBox="0 0 46 16"><path d="M2 8h40M35 2l7 6-7 6" fill="none" stroke="#8a6534" stroke-width="2" stroke-linecap="round"/></svg></div>
  ${counter('01 / 08', true)}${frame()}`);
S.push(myth({no: '02 / 08', n: '01', myth: 'Acne is only for teenagers', icon: 'teen', tagT: 'ADULT ACNE', fs: 62,
  truth: 'Adult acne is very common, especially in women after 25. Hormones and stress often play a part.',
  instead: 'Treat it with a plan made for adult skin, not teen products',
  tips: [['hormone', 'HORMONES<br>MATTER'], ['calm', 'STRESS<br>SHOWS UP'], ['face', 'ADULT SKIN<br>IS DIFFERENT']]}));
S.push(myth({no: '03 / 08', n: '02', myth: 'Dry it out with alcohol', icon: 'bottle', tagT: 'MORE OIL',
  truth: 'Stripped skin produces even more oil to protect itself, and a damaged barrier breaks out more.',
  instead: 'A gentle cleanser and light, oil-free hydration',
  tips: [['drop', 'HYDRATE,<br>DON’T STRIP'], ['shield', 'PROTECT<br>THE BARRIER'], ['leaf', 'GENTLE<br>CLEANSER']]}));
S.push(myth({no: '04 / 08', n: '03', myth: 'Squeezing helps it heal faster', icon: 'squeeze', tagT: 'HANDS OFF', fs: 60,
  truth: 'Squeezing pushes bacteria deeper, adds inflammation and leaves marks that last for months.',
  instead: 'Hands off. Leave extractions to a professional',
  tips: [['patch', 'SPOT PATCH<br>OVERNIGHT'], ['heart', 'HANDS AWAY<br>FROM FACE'], ['bubbles', 'PRO<br>EXTRACTION']]}));
S.push(myth({no: '05 / 08', n: '04', myth: 'Make-up causes acne', icon: 'brushm', tagT: 'FORMULA',
  truth: 'It depends on the formula. Heavy, pore-clogging products and sleeping in make-up are the real problem.',
  instead: 'Non-comedogenic make-up and a double cleanse at night',
  tips: [['jar', 'NON-<br>COMEDOGENIC'], ['moon', 'DOUBLE CLEANSE<br>AT NIGHT'], ['brushm', 'CLEAN BRUSHES<br>WEEKLY']]}));
S.push(myth({no: '06 / 08', n: '05', myth: 'Sun clears your skin', icon: 'suncloud', tagT: 'REBOUND',
  truth: 'A tan only hides redness for a while. Then come rebound breakouts and darker marks.',
  instead: 'Light, oil-free SPF every single day',
  tips: [['shield', 'OIL-FREE<br>SPF 30+'], ['layers', 'FEWER<br>DARK MARKS'], ['suncloud', 'ALL YEAR<br>ROUND']]}));
S.push(myth({no: '07 / 08', n: '06', myth: 'Toothpaste on spots', icon: 'tube', tagT: 'IRRITATION',
  truth: 'Toothpaste irritates and can even burn the skin, leaving a darker mark than the spot itself.',
  instead: 'A targeted spot treatment chosen for your skin',
  tips: [['patch', 'TARGETED<br>SPOT CARE'], ['face', 'CHOSEN FOR<br>YOUR SKIN'], ['calm', 'CALM,<br>NOT BURN']]}));
S.push(`${BLACK}${ph('oxi.jpg', 0, 300, 560, 950, 'auto 1000px', '-200px 0')}
  ${fade('left:0;top:300px;width:570px;height:950px;background:linear-gradient(180deg,#f6ebdb 0%,rgba(246,235,219,0) 22%),linear-gradient(270deg,#f6ebdb 0%,rgba(246,235,219,0) 45%),linear-gradient(0deg,#f6ebdb 0%,rgba(246,235,219,0) 15%)')}
  ${bokeh(12, [0, 0, 1080, 500])}
  ${LOGO(70, 66, 230)}
  <div class="a" style="left:70px;top:170px;width:940px">
    <div class="sc g" style="font-size:96px;padding-bottom:6px">Acne needs a plan,</div>
    <div class="cz" style="font-size:62px;color:#2a1f17;margin-top:4px">not a <span class="g">quick fix</span></div></div>
  <div class="a" style="left:520px;top:450px;width:500px"><div class="lb" style="font-size:20px">How I treat it at Elysium</div></div>
  ${[['face', 'Skin consultation', 'we find the cause'], ['bubbles', 'Deep cleansing', 'PureKio · Acne Logique'], ['sparkle', 'Clarity & Youth', 'my 12-week protocol'], ['shield', 'Home care', 'simple routine that works']].map(([k, a, b], i) => `
   <div class="pill" style="left:520px;right:0;top:${510 + i * 140}px;height:120px;gap:22px">${pearl(k, 90)}<div><div class="cz" style="font-size:28px;color:#2a1f17">${a}</div><div class="bd" style="font-size:28px;color:#8a6534">${b}</div></div></div>`).join('')}
  <div class="a" style="left:560px;top:1100px;display:flex;align-items:center;gap:16px;padding:14px 34px;border-radius:60px;border:2px solid #b8904f;background:linear-gradient(180deg,rgba(255,250,240,.95),rgba(246,232,206,.95))">
    ${ic('chat', 40, '#a67b3f', 2)}<span class="cz" style="font-size:26px;color:#2a1f17">Send me “ACNE”</span></div>
  ${bottomBand('<span class="sc" style="font-size:42px;color:#e9cd96">Free skin consultation</span>')}
  ${counter('08 / 08')}${frame()}`);

(async () => {
  const b = await chromium.launch(); const only = process.argv[2];
  fs.mkdirSync(OUTDIR, {recursive: true});
  for (let i = 0; i < S.length; i++) {
    if (only && String(i + 1) !== only) continue;
    const p = await b.newPage({viewport: {width: W, height: H}});
    const tmp = path.join(D, `_tmp_e5_${i}.html`);
    fs.writeFileSync(tmp, E.HEAD + `<div class="pg">${S[i]}</div></body></html>`);
    await p.goto('file://' + tmp, {waitUntil: 'networkidle'});
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({path: path.join(OUTDIR, `slajd_${i + 1}.png`)});
    fs.unlinkSync(tmp); await p.close(); console.log('ok', i + 1);
  }
  await b.close();
})();
