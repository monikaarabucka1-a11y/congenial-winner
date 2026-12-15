// node dzien_13-12.js — wt 15.12: stories + rolka E6 (tlen, Door 15)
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
const OUT = path.join(__dirname, '..', 'dzien_15-12');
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

E.I.oxygen = '<circle cx="26" cy="34" r="16"/><circle cx="48" cy="18" r="7"/><circle cx="50" cy="42" r="4"/><path d="M20 34a6 6 0 1 0 12 0 6 6 0 1 0-12 0"/>';
E.I.led = '<rect x="12" y="12" width="40" height="40" rx="8"/><circle cx="24" cy="24" r="3"/><circle cx="40" cy="24" r="3"/><circle cx="24" cy="40" r="3"/><circle cx="40" cy="40" r="3"/>';
E.I.cold = '<path d="M32 6v52M9 19l46 26M55 19 9 45"/><path d="m26 10 6 6 6-6M26 54l6-6 6 6"/>';
E.I.heater = '<rect x="10" y="26" width="8" height="28" rx="4"/><rect x="22" y="26" width="8" height="28" rx="4"/><rect x="34" y="26" width="8" height="28" rx="4"/><rect x="46" y="26" width="8" height="28" rx="4"/><path d="M20 20c-3-3 3-6 0-9s3-6 0-9M32 20c-3-3 3-6 0-9s3-6 0-9M44 20c-3-3 3-6 0-9s3-6 0-9"/>';
E.I.moon = '<path d="M44 44A22 22 0 0 1 22 14a22 22 0 1 0 22 30Z"/>';
E.I.coffee = '<path d="M12 26h34v14a14 14 0 0 1-14 14h-6a14 14 0 0 1-14-14Z"/><path d="M46 30h4a7 7 0 0 1 0 14h-5"/><path d="M22 10c-3 4 3 6 0 10M32 8c-3 4 3 6 0 10"/>';
E.I.brush2 = '<path d="M40 8 56 24 30 50a8 8 0 0 1-11 0l-5-5a8 8 0 0 1 0-11Z"/><path d="M14 44 6 58l14-8"/>';
const swatch = (x, y, d, grey, label) => `<div class="a" style="left:${x}px;top:${y}px;width:${d + 60}px;text-align:center"><div style="width:${d}px;height:${d}px;margin:0 auto;border-radius:50%;background:${grey ? 'radial-gradient(circle at 35% 30%,#e9ddd3,#cbbfb5 55%,#a99d94)' : 'radial-gradient(circle at 35% 30%,#fff3ea,#f4cdb9 50%,#e3a58e)'};box-shadow:0 0 0 6px #fbf3e6,0 0 0 8px #c49d5e,0 26px 44px -16px rgba(90,60,25,.55)${grey ? '' : ',0 0 60px 10px rgba(255,214,170,.6)'}"></div><div class="cz" style="margin-top:20px;font-size:34px;color:${grey ? '#7a6f66' : '#8a6534'}">${label}</div></div>`;
// mgiełka tlenu z dyszy na przekrój skóry
function mist(x, y, w, h) {
  let d = '';
  for (let i = 0; i < 90; i++) { const t = rr(), px = w / 2 + (rr() - .5) * t * w * .75, py = 60 + t * (h - 60), r = 2 + rr() * 6; d += `<circle cx="${px.toFixed(0)}" cy="${py.toFixed(0)}" r="${r.toFixed(1)}" fill="#ffffff" stroke="#c9a46a" stroke-width="1" opacity="${(.5 + rr() * .5).toFixed(2)}"/>`; }
  return `<svg class="a" style="left:${x}px;top:${y}px;overflow:visible" width="${w}" height="${h}"><defs><linearGradient id="noz" x1="0" x2="1"><stop offset="0" stop-color="#8a8f96"/><stop offset=".5" stop-color="#f4f6f8"/><stop offset="1" stop-color="#7d838a"/></linearGradient></defs>
   <rect x="${w / 2 - 22}" y="-120" width="44" height="150" rx="10" fill="url(#noz)"/><path d="M${w / 2 - 16} 30h32l-10 30h-12Z" fill="url(#noz)"/>${d}</svg>`;
}
function ledPanel(x, y, w) {
  let dots = '', rays = '';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) dots += `<circle cx="${40 + c * ((w - 80) / 8)}" cy="${30 + r * 26}" r="8" fill="#ffd9a0" stroke="#e9b66a"/>`;
  for (let i = 0; i < 9; i++) rays += `<path d="M${40 + i * ((w - 80) / 8)} 130 L${20 + i * ((w - 40) / 8)} 420" stroke="url(#ray)" stroke-width="26" opacity=".55"/>`;
  return `<svg class="a" style="left:${x}px;top:${y}px;overflow:visible" width="${w}" height="430"><defs><linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcf8a" stop-opacity=".9"/><stop offset="1" stop-color="#ffcf8a" stop-opacity="0"/></linearGradient><linearGradient id="pan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf2"/><stop offset="1" stop-color="#e6d3b4"/></linearGradient></defs>
   ${rays}<rect x="0" y="0" width="${w}" height="140" rx="28" fill="url(#pan)" stroke="#c49d5e" stroke-width="3"/>${dots}</svg>`;
}
const R = [
  ['1_hook', `${BLACK}${ph('oxi.jpg', 0, 0, 1080, 1920, 'auto 1920px', '-200px 0')}
    ${fade('left:0;top:0;width:1080px;height:330px;background:linear-gradient(180deg,rgba(10,8,6,.5),rgba(10,8,6,0))')}
    ${fade('left:0;top:950px;width:1080px;height:970px;background:linear-gradient(180deg,rgba(8,6,5,0),rgba(8,6,5,.85) 42%,#070605 80%)')}
    <img class="a" src="logo_light.png" style="left:400px;top:110px;width:280px;filter:brightness(1.6) saturate(.8)">
    <div class="a" style="left:0;right:0;top:1230px;text-align:center">
     <div style="font-size:26px;letter-spacing:.4em;font-weight:600;color:#e2c48f">WINTER SKIN SOS</div>
     <div class="cz" style="font-size:72px;color:#fbf1df;margin-top:18px">Grey, tired skin?</div>
     <div class="sc gl" style="font-size:118px;margin-top:6px;padding-bottom:10px">here’s what oxygen does</div></div>${frame()}`],
  ['2_dlaczego_szara', board(`<div class="a" style="left:0;right:0;top:300px;text-align:center"><div style="font-size:26px;letter-spacing:.34em;font-weight:600;color:#8a6534">WHY WINTER SKIN LOOKS GREY</div>
     <div class="sc g" style="font-size:112px;padding-bottom:8px">3 reasons</div></div>
    ${swatch(150, 520, 260, true, 'Winter skin')}${swatch(610, 520, 260, false, 'Glowing skin')}
    <svg class="a" style="left:470px;top:620px" width="140" height="40"><path d="M5 20h120M110 6l16 14-16 14" stroke="#b8904f" stroke-width="4" fill="none" stroke-linecap="round"/></svg>
    ${[['cold', 'Cold slows circulation', 'less oxygen reaches your skin'], ['heater', 'Heating dehydrates', 'dry skin reflects less light'], ['moon', 'Short days, late nights', 'skin looks tired and flat']].map(([k, a, b], i) => `
     <div class="a pill" style="left:80px;right:0;top:${930 + i * 165}px;height:145px;gap:28px">${pearl(k, 115)}<div><div class="cz" style="font-size:38px;color:#2a1f17">${a}</div><div class="bd" style="font-size:34px;color:#8a6534">${b}</div></div></div>`).join('')}
    ${darkB(230, '<span class="sc" style="font-size:64px;color:#e9cd96">Sound familiar?</span>')}`)],
  ['3_tlen', board(`<div class="a" style="left:0;right:0;top:300px;text-align:center"><div style="font-size:26px;letter-spacing:.34em;font-weight:600;color:#8a6534">STEP 1 · OXIVELOUR PRO</div>
     <div class="sc g" style="font-size:112px;padding-bottom:8px">Oxygen infusion</div></div>
    ${skin(80, 820, 920, 520, {needles: false, heat: false, fibers: 12, id: 'o'})}
    ${mist(80, 620, 920, 320)}
    ${lbl(1010, 690, 'PRESSURISED OXYGEN', 'l')}${lbl(1010, 900, 'SERUM GOES DEEPER', 'l')}${lbl(1010, 1180, 'HYDRATED, PLUMP SKIN', 'l')}
    ${darkB(330, '<span class="bd" style="font-size:44px;color:#fbf1df">A fine mist of oxygen pushes<br><b style="color:#e9cd96">hydrating serum</b> into your skin</span>')}`)],
  ['4_swiatlo', board(`<div class="a" style="left:0;right:0;top:300px;text-align:center"><div style="font-size:26px;letter-spacing:.34em;font-weight:600;color:#8a6534">STEP 2 · VIVALUMIX</div>
     <div class="sc g" style="font-size:112px;padding-bottom:8px">Light therapy</div></div>
    ${ledPanel(130, 540, 820)}
    ${skin(80, 960, 920, 330, {needles: false, heat: false, fibers: 8, id: 'l'})}
    ${[['glow', 'Supports renewal'], ['calm', 'Calms redness'], ['sparkle', 'Boosts radiance']].map(([k, t], i) => `<div class="a" style="left:${60 + i * 330}px;top:1330px;width:300px;text-align:center"><div style="display:flex;justify-content:center">${pearl(k, 104)}</div><div class="cz" style="font-size:30px;color:#2a1f17;margin-top:12px">${t}</div></div>`).join('')}
    ${darkB(230, '<span class="sc" style="font-size:62px;color:#e9cd96">Relaxing, warm and gentle</span>')}`)],
  ['5_efekty', `${BLACK}${ph('gabinet.jpg', 0, 0, 1080, 760, 'auto 900px', 'center -80px')}
    ${fade('left:0;top:0;width:1080px;height:260px;background:linear-gradient(180deg,rgba(246,235,219,.95) 25%,rgba(246,235,219,0))')}
    ${fade('left:0;top:480px;width:1080px;height:290px;background:linear-gradient(180deg,rgba(246,235,219,0),#f6ebdb 92%)')}
    ${bokeh(14, [0, 700, 1080, 900])}${LOGO(400, 100, 280)}
    <div class="a" style="left:0;right:0;top:640px;text-align:center"><div style="font-size:26px;letter-spacing:.34em;font-weight:600;color:#8a6534">STRAIGHT AFTER</div>
     <div class="cz" style="font-size:84px;color:#2a1f17;margin-top:8px">Your <span class="g">glow</span> is back</div></div>
    ${[['glow', 'Instant radiance'], ['drop', 'Deep hydration'], ['face', 'Fresher, even tone'], ['brush2', 'Make-up sits beautifully']].map(([k, t], i) => `
     <div class="a pill" style="left:90px;right:0;top:${850 + i * 150}px;height:128px;gap:28px">${pearl(k, 104)}<span class="cz" style="font-size:40px;color:#2a1f17">${t}</span></div>`).join('')}
    ${darkB(300, '<span class="cz gl" style="font-size:48px">Zero downtime</span><span class="bd" style="font-size:36px;color:#fbf1df">Perfect before a Christmas party</span>')}${frame()}`],
  ['6_cta', `${BLACK}${ph('oxi.jpg', 0, 0, 1080, 900, '1080px auto', '0 -330px')}
    ${fade('left:0;top:0;width:1080px;height:300px;background:linear-gradient(180deg,rgba(246,235,219,.95) 25%,rgba(246,235,219,0))')}
    ${fade('left:0;top:560px;width:1080px;height:350px;background:linear-gradient(180deg,rgba(246,235,219,0),#f6ebdb 90%)')}
    ${bokeh(16, [0, 700, 1080, 900])}${LOGO(400, 110, 280)}
    <div class="a" style="left:0;right:0;top:760px;text-align:center"><div class="sc g" style="font-size:110px;padding-bottom:8px">Advent Door 15</div></div>
    ${brush(90, 900, 900, 116, '<span class="cz" style="font-size:40px;color:#3a2810;white-space:nowrap">OxiVelour + VivaLumix Glow</span>')}
    <div class="box" style="left:250px;right:250px;top:1060px;height:300px;text-align:center;padding-top:22px"><div style="font-size:22px;letter-spacing:.3em;font-weight:600;color:#5e4b3b">TODAY ONLY</div><div class="cz g" style="font-size:150px;line-height:1.05">£110</div><div style="font-size:26px;letter-spacing:.24em;color:#8a6534;font-weight:600">INSTEAD OF <s>£140</s></div></div>
    <div class="a" style="left:60px;right:60px;top:1400px;display:flex;justify-content:space-around">
     ${[['oxygen', 'OXYGEN + SERUM'], ['led', 'LED LIGHT'], ['calendar', 'BOOK BY 31 JAN']].map(([k, t]) => `<div style="display:flex;align-items:center;gap:12px">${pearl(k, 70)}<span style="font-size:19px;letter-spacing:.14em;font-weight:600;color:#2a1f17;width:150px;line-height:1.3">${t}</span></div>`).join('')}</div>
    ${darkB(300, '<span class="cz gl" style="font-size:56px">Send “ADVENT 15”</span><span style="font-size:22px;letter-spacing:.3em;color:#e2c48f;font-weight:600">BOOK TODAY · TREATMENT BY 31 JAN 2027</span>')}${frame()}`],
];
R.forEach(([n, h]) => add('rolka_E6/plansze_pelne/' + n, 1080, 1920, h));
add('rolka_E6/okladka', 1080, 1920, R[0][1]);
add('rolka_E6/nakladki_na_wideo/0_hook', 1080, 1920, lightCard('', 'Grey, tired winter skin?', 'here’s what oxygen does'), true);
add('rolka_E6/nakladki_na_wideo/1_tlen', 1080, 1920, lightCard('STEP 1', 'Oxygen infusion', 'serum pushed deeper'), true);
add('rolka_E6/nakladki_na_wideo/2_swiatlo', 1080, 1920, lightCard('STEP 2', 'LED light', 'supports renewal'), true);
add('rolka_E6/nakladki_na_wideo/3_cta', 1080, 1920, lightCard('Advent · Door 15 · today only', 'OxiVelour + VivaLumix', '£110 instead of £140') + darkPill('chat', 'Send “ADVENT 15”', 'treatment any time by 31 January', 1480), true);

// ---------- STORIES
add('stories/0930_nakladka_dzien_dobry', 1080, 1920, lightCard('TUESDAY AT ELYSIUM', 'Good morning', 'today is all about glow') + darkPill('oxygen', 'Today: Door 15', 'oxygen + light facial £110', 1480), true);
add('stories/1200_suwak_zmeczona_skora', 1080, 1920, `${BLACK}${ph('gabinet.jpg', 0, 0, 1080, 980, 'auto 1100px', 'center -60px')}
  ${fade('left:0;top:0;width:1080px;height:300px;background:linear-gradient(180deg,rgba(246,235,219,.95) 25%,rgba(246,235,219,0))')}
  ${fade('left:0;top:620px;width:1080px;height:370px;background:linear-gradient(180deg,rgba(246,235,219,0),#f6ebdb 92%)')}
  ${LOGO(400, 110, 280)}
  <div class="a" style="left:0;right:0;top:900px;text-align:center"><div style="font-size:26px;letter-spacing:.34em;font-weight:600;color:#8a6534">BE HONEST</div>
   <div class="cz" style="font-size:72px;color:#2a1f17;margin-top:10px">How tired is your<br><span class="g">skin today?</span></div></div>
  <div class="a" style="left:120px;right:120px;top:1190px;display:flex;justify-content:space-between;align-items:center">
   ${swatch(0, 0, 150, false, 'Glowing').replace('class="a" style="left:0px;top:0px;', 'style="')}<div class="sc g" style="font-size:80px">→</div>${swatch(0, 0, 150, true, 'Grey').replace('class="a" style="left:0px;top:0px;', 'style="')}</div>
  <div class="a" style="left:0;right:0;top:1580px;text-align:center;font-size:24px;letter-spacing:.32em;font-weight:600;color:#8a6534">SLIDE ↑</div>
  ${band('<span class="sc" style="font-size:46px;color:#e9cd96">Tip for tired skin at 1 pm</span>', 150)}${frame()}`);
add('stories/1300_odpowiedz_tlen', 1080, 1920, `${BLACK}${bokeh(20)}${glitter(0, 150, 1080, 700, 60)}
  ${LOGO(400, 140, 280)}
  <div class="a" style="left:0;right:0;top:300px;text-align:center"><div style="font-size:26px;letter-spacing:.34em;font-weight:600;color:#8a6534">MOST OF YOU SAID</div>
   <div class="sc g" style="font-size:112px;padding-bottom:8px">“pretty tired”</div><div class="cz" style="font-size:62px;color:#2a1f17">here’s the <span class="g">quick fix</span></div></div>
  <div class="a" style="left:110px;right:110px;top:700px;border-radius:30px;padding:34px 44px;background:rgba(255,255,255,.7);box-shadow:0 24px 50px -24px rgba(60,40,20,.4);text-align:center">
   <div class="bd" style="font-size:42px;line-height:1.25">Winter slows circulation and heating dries your skin out. <b style="color:#8a6534">Oxygen + serum + light</b> wakes it up in one visit.</div></div>
  ${[['oxygen', 'Oxygen infusion'], ['led', 'LED light therapy'], ['glow', 'Glow straight away']].map(([k, t], i) => `
   <div class="a pill" style="left:90px;right:0;top:${1060 + i * 170}px;height:140px;gap:28px">${pearl(k, 110)}<span class="cz" style="font-size:42px;color:#2a1f17">${t}</span></div>`).join('')}
  ${band('<span class="sc" style="font-size:42px;color:#e9cd96">Door 15: £110 today only</span>', 150)}${frame()}`);
add('stories/1500_nakladka_kulisy_tlen', 1080, 1920, lightCard('BEHIND THE SCENES', 'Oxygen infusion', 'serum pushed deeper') + darkPill('oxygen', 'Door 15 · today only', 'OxiVelour + VivaLumix £110 (was £140)', 1480), true);
add('stories/2000_nakladka_udostepnij_rolke', 1080, 1920, lightCard('NEW REEL', 'Grey, tired skin?', 'here’s what oxygen does') + darkPill('chat', 'Send this', 'to a friend who needs a glow-up', 1480), true);

if (require.main !== module) { module.exports = {R, E}; return; }
(async () => {
  const b = await chromium.launch();
  let i = 0;
  for (const [name, w, h, html, tr] of pieces) {
    const p = await b.newPage({viewport: {width: w, height: h}});
    const head = E.HEAD.replace('</style>', `html,body{width:${w}px;height:${h}px}.pg{width:${w}px;height:${h}px}${tr ? 'html,body,.pg{background:transparent!important}' : ''}</style>`);
    const tmp = path.join(__dirname, `_tmp_d15_${i++}.html`);
    fs.writeFileSync(tmp, head + `<div class="pg">${html}</div></body></html>`);
    await p.goto('file://' + tmp, {waitUntil: 'networkidle'});
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    const out = path.join(OUT, name + '.png'); fs.mkdirSync(path.dirname(out), {recursive: true});
    await p.screenshot({path: out, omitBackground: !!tr});
    fs.unlinkSync(tmp); await p.close(); console.log('ok', name);
  }
  await b.close();
  const d = path.join(OUT, 'rolka_E6/plansze_pelne'), mp4 = path.join(OUT, 'rolka_E6/rolka_gotowa_bez_dzwieku.mp4');
  const durs = [3.5, 4.5, 4.5, 4, 4, 4.5];
  const inputs = R.map(([n], i) => `-loop 1 -framerate 30 -t ${durs[i]} -i "${path.join(d, n + '.png')}"`).join(' ');
  const zf = R.map((_, i) => `[${i}:v]scale=1080:1920,zoompan=z='min(1+0.0007*on,1.08)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30,setsar=1[v${i}]`).join(';');
  let xf = '', prev = 'v0', off = 0;
  for (let i = 1; i < R.length; i++) { off += durs[i - 1] - .5; const o = i === R.length - 1 ? 'out' : 'x' + i; xf += `${i > 1 ? ';' : ''}[${prev}][v${i}]xfade=transition=fade:duration=0.5:offset=${off.toFixed(2)}[${o}]`; prev = o; }
  execSync(`ffmpeg -y -loglevel error ${inputs} -filter_complex "${zf};${xf}" -map "[out]" -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -r 30 -movflags +faststart "${mp4}"`);
  console.log('ok mp4');
})();
