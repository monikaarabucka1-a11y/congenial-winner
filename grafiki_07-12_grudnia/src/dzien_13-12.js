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
E.I.heat = '<path d="M32 56c-10 0-16-7-16-16 0-12 10-16 10-28 8 6 6 14 6 14s4-4 4-10c6 6 12 14 12 24 0 9-6 16-16 16Z"/>';
E.I.lines = '<path d="M14 20q18-8 36 0M12 32q20-8 40 0M14 44q18-8 36 0"/>';
const board = (inner) => `${BLACK}${bokeh(24)}${glitter(0, 150, 1080, 800, 80)}${LOGO(400, 150, 280)}${inner}${frame()}`;
const darkB = (h, inner) => `<div class="a dark" style="left:0;right:0;bottom:0;height:${h}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;padding:0 70px">${inner}</div>`;

// ---------- ROLKA S2 (v2: zdjęcia + ilustracje)
let sd = 5; const rr = () => (sd = (sd * 9301 + 49297) % 233280) / 233280;
// przekrój skóry: naskórek, skóra właściwa, mikroigły, ciepło RF, włókna kolagenu
function skin(x, y, w, h, {needles = true, fibers = 14, heat = true, id = 's'} = {}) {
  const ep = h * .2, fib = [];
  for (let i = 0; i < fibers; i++) { const fy = ep + 40 + rr() * (h - ep - 70), fx = rr() * w * .7, fl = 160 + rr() * 260;
    fib.push(`<path d="M${fx} ${fy} q${fl / 4} -18 ${fl / 2} 0 t${fl / 2} 0" stroke="url(#${id}f)" stroke-width="${4 + rr() * 4}" fill="none" stroke-linecap="round" opacity="${.55 + rr() * .45}"/>`); }
  const nx = [.2, .35, .5, .65, .8].map(t => t * w);
  return `<svg class="a" style="left:${x}px;top:${y}px;overflow:visible" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs>
   <linearGradient id="${id}e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3cdb7"/><stop offset="1" stop-color="#e7b49c"/></linearGradient>
   <linearGradient id="${id}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6ddcd"/><stop offset="1" stop-color="#efd2bf"/></linearGradient>
   <linearGradient id="${id}f" x1="0" x2="1"><stop offset="0" stop-color="#e9c98f"/><stop offset=".5" stop-color="#c79a55"/><stop offset="1" stop-color="#e9c98f"/></linearGradient>
   <linearGradient id="${id}n" x1="0" x2="1"><stop offset="0" stop-color="#9c7542"/><stop offset=".5" stop-color="#f6e2b5"/><stop offset="1" stop-color="#9c7542"/></linearGradient>
   <radialGradient id="${id}h"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".95"/><stop offset=".5" stop-color="#f6a95a" stop-opacity=".45"/><stop offset="1" stop-color="#f6a95a" stop-opacity="0"/></radialGradient>
   <clipPath id="${id}c"><rect x="0" y="0" width="${w}" height="${h}" rx="34"/></clipPath></defs>
   <g clip-path="url(#${id}c)">
    <rect x="0" y="0" width="${w}" height="${h}" fill="url(#${id}d)"/>
    ${fib.join('')}
    <path d="M0 ${ep} Q${w * .25} ${ep - 14} ${w * .5} ${ep} T${w} ${ep} V0 H0Z" fill="url(#${id}e)"/>
    <path d="M0 ${ep} Q${w * .25} ${ep - 14} ${w * .5} ${ep} T${w} ${ep}" stroke="#d79f86" stroke-width="3" fill="none"/>
    ${heat ? nx.map(n => `<ellipse cx="${n}" cy="${ep + 150}" rx="95" ry="80" fill="url(#${id}h)"/>`).join('') : ''}
    ${needles ? nx.map(n => `<path d="M${n - 11} -10 L${n} ${ep + 150} L${n + 11} -10Z" fill="url(#${id}n)"/>`).join('') : ''}
   </g>
   <rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="34" fill="none" stroke="#c49d5e" stroke-width="2.5"/></svg>`;
}
const lbl = (x, y, t, side = 'r') => `<div class="a" style="left:${x}px;top:${y}px;display:flex;align-items:center;gap:12px;${side === 'l' ? 'flex-direction:row-reverse;transform:translateX(-100%)' : ''}"><div style="width:16px;height:16px;border-radius:50%;background:#b8904f;box-shadow:0 0 0 6px rgba(184,144,79,.25)"></div><div style="width:60px;height:2px;background:#b8904f"></div><div style="padding:10px 22px;border-radius:30px;background:rgba(255,251,244,.95);border:1.5px solid #c49d5e;font-size:22px;letter-spacing:.2em;font-weight:600;color:#3a2a1f;white-space:nowrap">${t}</div></div>`;
const circ = (src, pos, size, x, y, d, t) => `<div class="a" style="left:${x}px;top:${y}px;width:${d + 40}px;text-align:center"><div style="width:${d}px;height:${d}px;margin:0 auto;border-radius:50%;background:url(${src}) ${pos}/${size} no-repeat;box-shadow:0 0 0 6px #fbf3e6,0 0 0 8px #c49d5e,0 26px 44px -16px rgba(90,60,25,.55)"></div><div style="margin-top:20px;font-size:22px;letter-spacing:.22em;font-weight:600;color:#3a2a1f">${t}</div></div>`;
const R = [
  ['1_hook', `${BLACK}${ph('rf1.jpg', 0, 0, 1080, 1920, 'auto 1920px', '-180px 0')}
    ${fade('left:0;top:0;width:1080px;height:360px;background:linear-gradient(180deg,rgba(10,8,6,.55),rgba(10,8,6,0))')}
    ${fade('left:0;top:900px;width:1080px;height:1020px;background:linear-gradient(180deg,rgba(8,6,5,0),rgba(8,6,5,.82) 40%,#070605 80%)')}
    <img class="a" src="logo_light.png" style="left:400px;top:110px;width:280px;filter:brightness(1.6) saturate(.8)">
    <div class="a" style="left:0;right:0;top:1180px;text-align:center">
     <div style="font-size:26px;letter-spacing:.4em;font-weight:600;color:#e2c48f">REAL TREATMENT · REAL TIMELINE</div>
     <div class="cz gl" style="font-size:150px;line-height:1;margin-top:20px">3 sessions</div>
     <div class="cz" style="font-size:54px;color:#fbf1df;margin-top:14px">of RF microneedling</div>
     <div class="sc gl" style="font-size:120px;margin-top:4px;padding-bottom:10px">what really changes</div></div>
    <div class="a" style="left:340px;right:340px;top:1760px;height:2px;background:linear-gradient(90deg,rgba(226,196,143,0),#e2c48f,rgba(226,196,143,0))"></div>${frame()}`],
  ['2_jak_dziala', board(`<div class="a" style="left:0;right:0;top:300px;text-align:center"><div style="font-size:26px;letter-spacing:.34em;font-weight:600;color:#8a6534">INSIDE YOUR SKIN</div>
     <div class="sc g" style="font-size:118px;padding-bottom:8px">How it works</div></div>
    ${skin(80, 560, 920, 700, {id: 'a'})}
    ${lbl(1010, 600, 'MICRO-CHANNELS', 'l')}${lbl(1010, 790, 'RF HEAT', 'l')}${lbl(1010, 1150, 'NEW COLLAGEN', 'l')}
    ${[['needle3', 'Micro-channels', 'trigger natural repair'], ['heat', 'RF heat', 'tightens from inside'], ['sparkle', 'Collagen', 'keeps building for weeks']].map(([k, a, b], i) => `<div class="a" style="left:${60 + i * 330}px;top:1320px;width:300px;text-align:center"><div style="display:flex;justify-content:center">${pearl(k, 110)}</div><div class="cz" style="font-size:30px;color:#2a1f17;margin-top:14px">${a}</div><div class="bd" style="font-size:28px;color:#6b5440">${b}</div></div>`).join('')}
    ${darkB(240, '<span class="sc" style="font-size:62px;color:#e9cd96">Your skin does the work</span>')}`)],
  ['3_kolagen_3_zabiegi', board(`<div class="a" style="left:0;right:0;top:300px;text-align:center"><div style="font-size:26px;letter-spacing:.34em;font-weight:600;color:#8a6534">WHY A COURSE OF 3?</div>
     <div class="sc g" style="font-size:118px;padding-bottom:8px">Collagen builds up</div></div>
    ${[['SESSION 1', 'Week 0', 6], ['SESSION 2', 'Week 4–6', 14], ['SESSION 3', 'Week 8–12', 26]].map(([a, b, f], i) => `
     <div class="a" style="left:${70 + i * 320}px;top:560px;width:300px;text-align:center">
      ${skin(0, 0, 300, 680, {needles: false, heat: false, fibers: f, id: 'k' + i}).replace('class="a" style="left:0px;top:0px;', 'style="')}
      <div class="cz g" style="font-size:40px;margin-top:22px">${a}</div><div class="bd" style="font-size:32px;color:#6b5440">${b}</div></div>`).join('')}
    <svg class="a" style="left:110px;top:1400px;overflow:visible" width="860" height="80"><path d="M0 70 Q430 70 860 0" stroke="#b8904f" stroke-width="4" fill="none" stroke-dasharray="2 12" stroke-linecap="round"/><path d="M846 -4l16 4-10 13" stroke="#b8904f" stroke-width="4" fill="none" stroke-linecap="round"/></svg>
    <div class="a" style="left:0;right:0;top:1510px;text-align:center"><div class="bd" style="font-size:42px;color:#3a2a1f">More collagen fibres = <b style="color:#8a6534">firmer, smoother skin</b></div></div>
    ${darkB(240, '<span class="bd" style="font-size:46px;color:#fbf1df">Results build on each other<br><b style="color:#e9cd96">and last longer</b></span>')}`)],
  ['4_prawdziwa_skora', `${BLACK}${bokeh(14)}${LOGO(400, 120, 280)}
    <div class="a" style="left:0;right:0;top:250px;text-align:center"><div style="font-size:24px;letter-spacing:.34em;font-weight:600;color:#8a6534">REAL CLIENT · SESSION 1</div><div class="sc g" style="font-size:118px;padding-bottom:8px">Honest results</div></div>
    ${ph('front_przed.jpg', 0, 500, 540, 1000, 'cover', 'center 38%')}${ph('front_po.jpg', 540, 500, 540, 1000, 'cover', 'center 38%')}
    ${fade('left:0;top:500px;width:1080px;height:140px;background:linear-gradient(180deg,#f6ebdb,rgba(246,235,219,0))')}
    ${fade('left:0;top:1360px;width:1080px;height:160px;background:linear-gradient(0deg,#0a0908,rgba(10,9,8,0))')}
    <div class="a" style="left:538px;top:560px;width:4px;height:940px;background:linear-gradient(180deg,rgba(226,196,143,0),#e2c48f 20%,#e2c48f 80%,rgba(226,196,143,0))"></div>
    <div class="a out" style="left:150px;top:1400px;background:#fbf3e6">BEFORE</div><div class="a out" style="left:655px;top:1400px;background:linear-gradient(90deg,#d9b778,#f1d7a2,#c49a58);color:#2a1f17">RIGHT AFTER</div>
    ${darkB(420, '<span class="cz gl" style="font-size:44px;white-space:nowrap">That glow is fresh blood flow</span><span class="bd" style="font-size:38px;color:#fbf1df">Redness usually settles in 1–3 days.<br>Then the collagen work begins.</span>')}${frame()}`],
  ['5_co_sie_zmienia', board(`<div class="a" style="left:0;right:0;top:300px;text-align:center"><div style="font-size:26px;letter-spacing:.34em;font-weight:600;color:#8a6534">AFTER A COURSE OF 3</div>
     <div class="cz" style="font-size:86px;color:#2a1f17;margin-top:10px">What <span class="g">changes</span></div></div>
    ${circ('front_przed.jpg', '-178px -366px', '650px auto', 70, 520, 280, 'TEXTURE')}
    ${circ('front_przed.jpg', '-48px -430px', '650px auto', 400, 520, 280, 'PORES')}
    ${circ('front_przed.jpg', '-168px -100px', '650px auto', 730, 520, 280, 'FINE LINES')}
    ${[['lines', 'Smoother texture'], ['pores', 'Refined-looking pores'], ['scar', 'Softer acne scars'], ['firm', 'Firmer, bouncier skin']].map(([k, t], i) => `
     <div class="a pill" style="left:90px;right:0;top:${930 + i * 140}px;height:120px;gap:28px">${pearl(k, 96)}<span class="cz" style="font-size:40px;color:#2a1f17">${t}</span></div>`).join('')}
    ${darkB(300, '<span class="sc" style="font-size:76px;color:#e9cd96">Your new skin for 2027</span>')}`)],
  ['6_cta', `${BLACK}${ph('rf1.jpg', 0, 0, 1080, 900, '1080px auto', '0 -120px')}
    ${fade('left:0;top:0;width:1080px;height:300px;background:linear-gradient(180deg,rgba(246,235,219,.95) 25%,rgba(246,235,219,0))')}
    ${fade('left:0;top:560px;width:1080px;height:350px;background:linear-gradient(180deg,rgba(246,235,219,0),#f6ebdb 90%)')}
    ${bokeh(16, [0, 700, 1080, 900])}${LOGO(400, 110, 280)}
    <div class="a" style="left:0;right:0;top:760px;text-align:center"><div class="sc g" style="font-size:110px;padding-bottom:8px">Advent Door 13</div></div>
    ${brush(90, 900, 900, 116, '<span class="cz" style="font-size:40px;color:#3a2810;white-space:nowrap">RF Microneedling · Course of 3</span>')}
    <div class="box" style="left:250px;right:250px;top:1060px;height:300px;text-align:center;padding-top:22px"><div style="font-size:22px;letter-spacing:.3em;font-weight:600;color:#5e4b3b">TODAY ONLY</div><div class="cz g" style="font-size:150px;line-height:1.05">£390</div><div style="font-size:26px;letter-spacing:.24em;color:#8a6534;font-weight:600">WORTH <s>£540</s> · SAVE £150</div></div>
    <div class="a" style="left:60px;right:60px;top:1400px;display:flex;justify-content:space-around">
     ${[['needle3', '3 FULL SESSIONS'], ['calendar', 'FINISH BY 30 APRIL'], ['glow', 'NEW SKIN FOR 2027']].map(([k, t]) => `<div style="display:flex;align-items:center;gap:12px">${pearl(k, 70)}<span style="font-size:19px;letter-spacing:.14em;font-weight:600;color:#2a1f17;width:150px;line-height:1.3">${t}</span></div>`).join('')}</div>
    ${darkB(300, '<span class="cz gl" style="font-size:56px">Send “ADVENT 13”</span><span style="font-size:22px;letter-spacing:.3em;color:#e2c48f;font-weight:600">BOOK TODAY · COURSE COMPLETED BY 30 APR 2027</span>')}${frame()}`],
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
  const durs = [3.5, 4.5, 4.5, 4, 4, 4.5];
  const inputs = R.map(([n], i) => `-loop 1 -framerate 30 -t ${durs[i]} -i "${path.join(d, n + '.png')}"`).join(' ');
  const zf = R.map((_, i) => `[${i}:v]scale=1080:1920,zoompan=z='min(1+0.0007*on,1.08)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30,setsar=1[v${i}]`).join(';');
  let xf = '', prev = 'v0', off = 0;
  for (let i = 1; i < R.length; i++) { off += durs[i - 1] - .5; const o = i === R.length - 1 ? 'out' : 'x' + i; xf += `${i > 1 ? ';' : ''}[${prev}][v${i}]xfade=transition=fade:duration=0.5:offset=${off.toFixed(2)}[${o}]`; prev = o; }
  execSync(`ffmpeg -y -loglevel error ${inputs} -filter_complex "${zf};${xf}" -map "[out]" -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -r 30 -movflags +faststart "${mp4}"`);
  console.log('ok mp4');
})();
