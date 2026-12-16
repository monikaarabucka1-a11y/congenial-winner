// node dzien_16-12.js — śr 16.12: EXOsensial (Door 16 £100) — stories + animowana rolka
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
const OUT = path.join(__dirname, '..', 'dzien_16-12');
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
// node rolka_wideo_15.js — 15.12: rolka z nagrań Moniki (tlen + maska + LED) z nakładkami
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
// node rolka_wideo_15.js — 15.12: rolka z nagrań Moniki (tlen + maska + LED) z nakładkami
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
const FPS = 30;
const FONTS = `<link href="https://fonts.googleapis.com/css2?family=Anton&family=Playfair+Display:ital,wght@1,800;1,900&family=Montserrat:wght@300;400;600;800&display=block" rel="stylesheet">`;
const AC = `<style>
.k{font-family:'Playfair Display',serif;font-style:italic;font-weight:900;line-height:1;letter-spacing:-.01em;
 background:linear-gradient(180deg,#fff3d6 0%,#f0cf8e 35%,#c9974f 62%,#f4dca8 100%);-webkit-background-clip:text;background-clip:text;color:transparent;
 filter:drop-shadow(0 6px 14px rgba(0,0,0,.55));display:inline-block;padding:0 .08em .06em}
.kd{background:linear-gradient(180deg,#c9974f 0%,#8a5d24 55%,#b8864a 100%)!important;-webkit-background-clip:text!important;background-clip:text!important;filter:drop-shadow(0 4px 8px rgba(120,80,30,.25))}
.n{font-family:Montserrat,sans-serif;font-weight:300;color:#fffaf0;letter-spacing:.02em;text-shadow:0 3px 14px rgba(0,0,0,.7)}
.w{display:inline-block;margin-right:.26em}
.tag{display:inline-block;font-family:Montserrat;font-weight:800;font-size:24px;letter-spacing:.42em;padding:12px 22px 12px 30px;border-radius:40px;color:#2a1f17;background:linear-gradient(90deg,#f6e2b6,#d6ab64);box-shadow:0 10px 24px -8px rgba(0,0,0,.5)}
.ln{position:absolute;left:0;right:0;text-align:center}
.scrim{position:absolute;left:0;right:0;top:0;height:900px;background:linear-gradient(180deg,rgba(8,6,4,.62) 0%,rgba(8,6,4,.35) 55%,rgba(8,6,4,0) 100%)}
.scrimb{position:absolute;left:0;right:0;bottom:0;height:700px;background:linear-gradient(0deg,rgba(8,6,4,.6) 0%,rgba(8,6,4,0) 100%)}
.bar{position:absolute;height:4px;border-radius:4px;background:linear-gradient(90deg,rgba(226,196,143,0),#e2c48f,rgba(226,196,143,0))}
@keyframes wIn{from{opacity:0;translate:0 40px;filter:blur(10px)}to{opacity:1;translate:0 0;filter:blur(0)}}
@keyframes pop{0%{opacity:0;scale:.2;rotate:-8deg}50%{opacity:1;scale:1.22;rotate:2deg}70%{scale:.94;rotate:-1deg}85%{scale:1.04}100%{opacity:1;scale:1;rotate:0deg}}
@keyframes shine{0%,100%{filter:drop-shadow(0 6px 14px rgba(0,0,0,.55)) brightness(1)}50%{filter:drop-shadow(0 0 26px rgba(255,214,140,.95)) brightness(1.25)}}
@keyframes bar{from{scale:0 1}to{scale:1 1}}
@keyframes tagIn{from{opacity:0;translate:-120px 0}to{opacity:1;translate:0 0}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes kb{from{scale:1.12}to{scale:1}}
@keyframes bandup{from{translate:0 100%}to{translate:0 0}}
@keyframes slideR{from{opacity:0;translate:140px 0}to{opacity:1;translate:0 0}}
@keyframes out{to{opacity:0;translate:0 -30px;filter:blur(6px)}}
</style>`;
// t = start (s); słowa normalne wjeżdżają po kolei, kluczowe wskakują
const N = (txt, t, size = 52, step = .12) => txt.split(' ').map((w, i) => `<span class="w n" style="font-size:${size}px;opacity:0;animation:wIn .55s cubic-bezier(.2,.8,.2,1) ${(t + i * step).toFixed(2)}s forwards">${w}</span>`).join('');
const K = (txt, t, size = 150) => `<span class="k" style="font-size:${size}px;opacity:0;animation:pop .75s cubic-bezier(.3,1.4,.5,1) ${t}s forwards, shine 1.4s ease-in-out ${t + .8}s 1">${txt}</span>`;
const TAG = (txt, t, top) => `<div class="ln" style="top:${top}px"><span class="tag" style="opacity:0;animation:tagIn .5s cubic-bezier(.2,.9,.2,1) ${t}s forwards">${txt}</span></div>`;
const BAR = (t, top, w = 520) => `<div class="bar" style="left:${540 - w / 2}px;width:${w}px;top:${top}px;scale:0 1;animation:bar .7s ease-out ${t}s forwards"></div>`;
const PILL = (txt, t, top) => `<div class="ln" style="top:${top}px"><span style="display:inline-block;padding:18px 40px;border-radius:60px;background:rgba(10,8,6,.72);border:2px solid rgba(226,196,143,.8);font-family:Montserrat;font-weight:600;font-size:34px;letter-spacing:.16em;color:#f3e3c4;text-transform:uppercase;opacity:0;animation:pop .6s cubic-bezier(.3,1.4,.5,1) ${t}s forwards">${txt}</span></div>`;
const LN = (top, inner) => `<div class="ln" style="top:${top}px">${inner}</div>`;
const SCR = (b) => `<div class="scrim" style="opacity:0;animation:fadeIn .4s ${.05}s forwards"></div>${b ? '<div class="scrimb" style="opacity:0;animation:fadeIn .5s 1s forwards"></div>' : ''}`;

E.I.cells = '<circle cx="22" cy="24" r="9"/><circle cx="44" cy="22" r="7"/><circle cx="34" cy="44" r="10"/><path d="M29 28l4 6M38 28l-2 7"/>';
E.I.spark2 = '<path d="M32 6l5 17 17 5-17 5-5 17-5-17-17-5 17-5Z"/>';
const KD = (t, d, s) => K(t, d, s).replace('class="k"', 'class="k kd"');
const KDCSS = `<style>.kd{background:linear-gradient(180deg,#c9974f 0%,#8a5d24 55%,#b8864a 100%)!important;-webkit-background-clip:text!important;background-clip:text!important;filter:drop-shadow(0 4px 8px rgba(120,80,30,.25))!important}
.nd{font-family:Montserrat;font-weight:400;color:#2a1f17;letter-spacing:.02em}
.lab{font-family:Montserrat;font-weight:800;font-size:30px;letter-spacing:.34em;padding:12px 26px 12px 34px;border-radius:40px}
.k,.kd{font-family:Anton,sans-serif!important;font-style:normal!important;font-weight:400!important;text-transform:uppercase;line-height:.95!important;letter-spacing:.012em!important;
 background:linear-gradient(180deg,#fff7df 0%,#f6d995 28%,#cf9a48 52%,#ffe6aa 70%,#b27b34 100%)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;
 filter:drop-shadow(0 8px 20px rgba(0,0,0,.75)) drop-shadow(0 0 1px rgba(255,230,170,.6))!important;padding:.04em .06em .02em!important}
.nd{color:#f6ead4!important;font-weight:500!important;text-shadow:0 3px 12px rgba(0,0,0,.6)}
.acc{font-family:'Playfair Display',serif;font-style:italic;font-weight:800;color:#e9cd94}
@keyframes popS{0%{opacity:0;scale:.3}55%{opacity:1;scale:1.12}75%{scale:.96}100%{opacity:1;scale:1}}
</style>`;
const ND = (txt, t, size = 50, step = .1) => N(txt, t, size, step).replace(/class="w n"/g, 'class="w nd"');
const AN = (a) => `opacity:0;animation:${a} forwards;`;
const PH = (src, x, y, w, h, t = 0, size = 'cover', pos = 'center') => `<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;overflow:hidden;${x > 0 ? 'box-shadow:0 0 0 3px rgba(226,196,143,.85),0 24px 50px -20px rgba(0,0,0,.9);border-radius:6px;' : ''}${AN(`fadeIn .5s ${t}s`)}"><div style="position:absolute;inset:0;background:url(${src}) ${pos}/${size} no-repeat;animation:kb 6s ease-out forwards"></div></div>`;
const LAB = (txt, dark, x, y, t) => `<div class="a" style="left:${x}px;top:${y}px;${AN(`popS .55s cubic-bezier(.3,1.4,.5,1) ${t}s`)}"><span class="lab" style="${dark ? 'background:#0b0a09;color:#e9cd94;border:2px solid #c49d5e' : 'background:linear-gradient(90deg,#f6e2b6,#d6ab64);color:#2a1f17'}">${txt}</span></div>`;
const PILLR = (k, a, b, top, t) => `<div class="a" style="left:80px;right:70px;top:${top}px;height:150px;display:flex;align-items:center;gap:28px;padding:0 30px 0 22px;border-radius:90px;background:linear-gradient(90deg,rgba(30,24,18,.82),rgba(14,11,9,.6));border:1.5px solid rgba(226,196,143,.75);box-shadow:0 20px 40px -18px rgba(0,0,0,.8),inset 0 1px 0 rgba(255,240,210,.18);${AN(`slideR .55s cubic-bezier(.2,.8,.2,1) ${t}s`)}">${pearl(k, 104)}<div><div style="font-family:Anton;font-size:44px;letter-spacing:.03em;text-transform:uppercase;color:#f1d495;line-height:1.05">${a}</div><div style="font-family:Montserrat;font-weight:500;font-size:30px;color:#efe2c9">${b}</div></div></div>`;
const DBAND = (inner, t) => `<div class="a" style="left:0;right:0;bottom:0;height:290px;translate:0 100%;animation:bandup .6s cubic-bezier(.2,.8,.2,1) ${t}s forwards"><div class="a" style="inset:0;background:linear-gradient(100deg,#a8742f 0%,#e9c77f 30%,#fff0c8 50%,#e2bb6e 70%,#a8742f 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:0 60px;box-shadow:0 -10px 40px rgba(0,0,0,.5)">${inner.replace(/class="cz gl" style="/g, 'style="font-family:Anton;text-transform:uppercase;letter-spacing:.03em;color:#1a1008;').replace(/color:#fbf1df|color:#e2c48f/g, 'color:#3a2810')}</div></div>`;
const SWOOSH = `<svg class="a" style="left:0;top:0;opacity:.55" width="1080" height="1920" viewBox="0 0 1080 1920"><defs><linearGradient id="sw" x1="0" x2="1"><stop offset="0" stop-color="#b8843c" stop-opacity="0"/><stop offset=".5" stop-color="#f3d595"/><stop offset="1" stop-color="#b8843c" stop-opacity="0"/></linearGradient><filter id="swg"><feGaussianBlur stdDeviation="3"/></filter></defs>
 <g fill="none" stroke="url(#sw)"><path d="M-40 520 C 260 380, 620 700, 1120 470" stroke-width="2.5"/><path d="M-40 540 C 280 410, 600 720, 1120 500" stroke-width="1" /><path d="M-60 1560 C 300 1420, 700 1760, 1140 1500" stroke-width="2.5"/><path d="M-60 1590 C 320 1450, 680 1790, 1140 1530" stroke-width="6" filter="url(#swg)" opacity=".5"/></g></svg>`;
const CREAM = (inner) => `${BLACK}<div class="a" style="inset:0;background:url(silk_tlo.png) center/cover"></div>${SWOOSH}${glitter(0, 150, 1080, 1700, 90)}${LOGO(400, 110, 280)}${inner}${frame()}`;
const centerLn = (top, inner) => `<div class="ln" style="top:${top}px">${inner}</div>`;

// ---------- ROLKA (animowana) ----------
const R = [
  ['1_hook', 4.2, `${BLACK}<div class="a" style="inset:0;background:url(silk_tlo.png) center/cover"></div>
    ${PH('exo_usta_po.jpg', 0, 860, 1080, 767, 0, '1080px auto', 'center')}
    ${fade('left:0;top:860px;width:1080px;height:260px;background:linear-gradient(180deg,#0b0a09,rgba(11,10,9,0))')}
    ${fade('left:0;top:1420px;width:1080px;height:500px;background:linear-gradient(0deg,#0b0a09 40%,rgba(11,10,9,0))')}
    ${LOGO(400, 110, 280)}
    ${centerLn(300, N('the skin treatment', .2, 56))}${centerLn(370, N('everyone is asking about', .5, 56))}
    ${centerLn(470, K('Exosomes', 1.0, 235))}
    ${centerLn(730, N('+ bio-microneedles', 1.7, 54))}
    ${centerLn(1640, `<span class="tag" style="font-size:28px;opacity:0;animation:tagIn .5s 2.4s forwards">NO INJECTIONS · NO DOWNTIME</span>`)}${frame()}`],
  ['2_egzosomy', 5.2, CREAM(`${KDCSS}
    ${centerLn(330, ND('What are', .2, 60))}${centerLn(410, KD('exosomes?', .5, 205))}
    ${centerLn(640, ND('tiny messengers between your skin cells', 1.1, 40, .07))}
    ${PILLR('cells', 'Cell-to-cell signals', 'they “tell” skin to renew', 820, 1.8)}
    ${PILLR('heart', 'Repair & calm', 'supports skin recovery', 1010, 2.1)}
    ${PILLR('glow', 'Fresh, even glow', 'smoother texture', 1200, 2.4)}
    ${DBAND('<span class="cz gl" style="font-size:44px">Next-gen skin renewal</span><span class="bd" style="font-size:32px;color:#fbf1df">by Theo Marvee · EXOsensial</span>', 3.1)}`)],
  ['3_bioigly', 5.2, CREAM(`${KDCSS}
    ${centerLn(330, ND('what makes it different?', .2, 52))}${centerLn(410, KD('bio-microneedles', .5, 136))}
    ${centerLn(600, ND('natural micro-spicules, not injections', 1.1, 40, .07))}
    ${PILLR('sparkle', 'Micro-channels', 'open thousands of tiny pathways', 790, 1.8)}
    ${PILLR('serum', 'Deeper delivery', 'exosomes reach where they work', 980, 2.1)}
    ${PILLR('clock', 'Works for days', 'skin keeps renewing after', 1170, 2.4)}
    ${DBAND('<span class="cz gl" style="font-size:44px">No blood · no downtime</span><span class="bd" style="font-size:32px;color:#fbf1df">just a light tingle &amp; a healthy flush</span>', 3.1)}`)],
  ['4_przed_po_usta', 5, CREAM(`${KDCSS}
    ${centerLn(270, KD('Real results', .2, 150))}
    ${PH('exo_usta_przed.jpg', 70, 470, 940, 560, .6, 'cover', 'center')}
    ${PH('exo_usta_po.jpg', 70, 1050, 940, 560, 1.3, 'cover', 'center 40%')}
    ${LAB('BEFORE', true, 100, 500, .9)}${LAB('AFTER', false, 100, 1080, 1.6)}
    ${DBAND('<span class="cz gl" style="font-size:46px">Smoother texture · softer lines</span><span style="font-size:22px;letter-spacing:.3em;color:#e2c48f;font-weight:600">EXOSENSIAL · EXOSOMES + BIO-MICRONEEDLES</span>', 2.3)}`)],
  ['5_przed_po_czolo', 4.8, CREAM(`${KDCSS}
    ${centerLn(270, ND('look at the', .2, 54))}${centerLn(340, KD('texture', .45, 175))}
    ${PH('exo_czolo_przed.jpg', 70, 560, 462, 1000, .7, 'cover', 'center')}
    ${PH('exo_czolo_po.jpg', 548, 560, 462, 1000, 1.2, 'cover', 'center')}
    ${LAB('BEFORE', true, 95, 590, 1.0)}${LAB('AFTER', false, 573, 590, 1.5)}
    ${DBAND('<span class="cz gl" style="font-size:46px">Fresher, more even skin</span><span style="font-size:22px;letter-spacing:.3em;color:#e2c48f;font-weight:600">FINE LINES · DULLNESS · UNEVEN TEXTURE</span>', 2.2)}`)],
  ['6_cta', 5.6, CREAM(`${KDCSS}
    ${PH('exo_usta_po.jpg', 0, 0, 1080, 760, 0, '1080px auto', 'center 45%')}
    ${fade('left:0;top:0;width:1080px;height:300px;background:linear-gradient(180deg,rgba(12,10,8,.95) 25%,rgba(12,10,8,0))')}
    ${fade('left:0;top:460px;width:1080px;height:310px;background:linear-gradient(180deg,rgba(12,10,8,0),#0c0a08 90%)')}
    ${LOGO(400, 110, 280)}
    <div class="a" style="left:0;right:0;top:640px;text-align:center;${AN('wIn .6s ease-out .2s')}"><div class="sc g" style="font-size:110px;padding-bottom:8px">Advent Door 16</div></div>
    <div class="a" style="left:0;right:0;top:0;${AN('pop .7s cubic-bezier(.3,1.4,.5,1) .6s')}">${brush(90, 790, 900, 116, '<span style="font-family:Montserrat;font-weight:800;font-size:34px;letter-spacing:.12em;color:#3a2810;white-space:nowrap">EXOSENSIAL · EXOSOMES</span>')}</div>
    ${centerLn(950, `<span class="nd" style="font-weight:600;font-size:28px;letter-spacing:.34em;${AN('wIn .5s 1.1s')}">TODAY ONLY · UNTIL MIDNIGHT</span>`)}
    ${centerLn(990, KD('£100', 1.35, 280))}
    ${centerLn(1272, `<span style="font-family:Montserrat;font-weight:600;font-size:32px;letter-spacing:.24em;color:#e2c48f;${AN('wIn .5s 2s')}">INSTEAD OF <s>£140</s></span>`)}
    <div class="a" style="left:60px;right:60px;top:1375px;display:flex;justify-content:space-around">
     ${[['cells', 'EXOSOMES'], ['sparkle', 'BIO-MICRO<br>NEEDLES'], ['calendar', 'BOOK BY 31 JAN']].map(([k, t], i) => `<div style="display:flex;align-items:center;gap:12px;${AN(`slideR .5s ease-out ${2.3 + i * .2}s`)}">${pearl(k, 70)}<span style="font-size:19px;letter-spacing:.14em;font-weight:600;color:#f6ead4;width:150px;line-height:1.3">${t}</span></div>`).join('')}</div>
    <div class="a" style="left:0;right:0;bottom:0;height:300px;translate:0 100%;animation:bandup .6s cubic-bezier(.2,.8,.2,1) 3s forwards">${darkB(300, `<span class="k" style="font-size:78px;filter:none;opacity:0;animation:pop .7s cubic-bezier(.3,1.4,.5,1) 3.5s forwards">Send “ADVENT 16”</span><span style="font-size:22px;letter-spacing:.3em;color:#e2c48f;font-weight:600">BOOK TODAY · TREATMENT BY 31 JAN 2027</span>`).replace('bottom:0;', 'top:0;')}</div>`)],
];

// ---------- STORIES (statyczne) ----------
const ST = [
  ['1200_quiz_egzosomy', CREAM(`${KDCSS}${PH('exo_usta_po.jpg', 0, 0, 1080, 880, 0, 'auto 880px', 'center')}
    ${fade('left:0;top:0;width:1080px;height:300px;background:linear-gradient(180deg,rgba(12,10,8,.95) 25%,rgba(12,10,8,0))')}
    ${fade('left:0;top:560px;width:1080px;height:330px;background:linear-gradient(180deg,rgba(12,10,8,0),#0c0a08 90%)')}${LOGO(400, 110, 280)}
    ${centerLn(760, KD('Quick quiz', 0, 150))}${centerLn(930, ND('What are exosomes?', 0, 60))}
    <div class="a" style="left:120px;right:120px;top:1060px;height:380px;border:3px dashed rgba(196,157,94,.7);border-radius:30px;display:flex;align-items:center;justify-content:center"><span class="nd" style="font-size:30px;color:#a58a66;letter-spacing:.2em">QUIZ STICKER HERE</span></div>
    ${DBAND('<span class="cz gl" style="font-size:44px">Answer at 1 pm</span><span class="bd" style="font-size:32px;color:#fbf1df">the answer might surprise you</span>', 0)}`)],
  ['1300_odpowiedz', CREAM(`${KDCSS}
    ${centerLn(300, ND('the answer:', 0, 52))}${centerLn(370, KD('tiny messengers', 0, 138))}
    ${centerLn(560, ND('exosomes carry signals between skin cells', 0, 40, 0))}
    ${PILLR('cells', 'They “talk” to cells', 'encouraging renewal', 720, 0)}
    ${PILLR('sparkle', 'With bio-microneedles', 'they reach deeper', 890, 0)}
    ${PILLR('glow', 'You see', 'smoother, fresher skin', 1060, 0)}
    ${PILLR('shield', 'Not a filler, not a peel', 'no injections, no downtime', 1230, 0)}
    ${DBAND('<span class="cz gl" style="font-size:44px">EXOsensial · today £100</span><span class="bd" style="font-size:32px;color:#fbf1df">instead of £140 · send “ADVENT 16”</span>', 0)}`)],
  ['1500_przed_po', CREAM(`${KDCSS}
    ${centerLn(250, KD('Before & after', 0, 128))}${centerLn(410, ND('EXOsensial · exosomes + bio-microneedles', 0, 34, 0))}
    ${PH('exo_usta_przed.jpg', 70, 500, 940, 520, 0, 'cover', 'center')}${PH('exo_usta_po.jpg', 70, 1036, 940, 520, 0, 'cover', 'center 40%')}
    ${LAB('BEFORE', true, 100, 530, 0)}${LAB('AFTER', false, 100, 1066, 0)}
    ${DBAND('<span class="cz gl" style="font-size:46px">Door 16 · £100 today</span><span style="font-size:22px;letter-spacing:.3em;color:#e2c48f;font-weight:600">INSTEAD OF £140 · SEND “ADVENT 16”</span>', 0)}`)],
  ['2000_nakladka_udostepnij', null],
];

(async () => {
  const b = await chromium.launch();
  const shot = async (html, n, opaque, cb) => {
    const p = await b.newPage({viewport: {width: 1080, height: 1920}});
    const head = E.HEAD.replace('<style>', FONTS + '<style>').replace('</style>', `html,body{width:1080px;height:1920px}.pg{width:1080px;height:1920px}${opaque ? '' : 'html,body,.pg{background:transparent!important}'}</style>`) + AC + KDCSS;
    const tmp = path.join(__dirname, '_tmp_d16.html');
    fs.writeFileSync(tmp, head + `<div class="pg">${html}</div></body></html>`);
    await p.goto('file://' + tmp, {waitUntil: 'networkidle'});
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
    await p.evaluate(() => document.getAnimations().forEach(a => a.pause()));
    await cb(p); fs.unlinkSync(tmp); await p.close();
  };
  const end = (p) => p.evaluate(() => document.getAnimations().forEach(a => a.currentTime = 99999));
  const mk = (f) => { fs.mkdirSync(path.dirname(f), {recursive: true}); return f; };
  // stories
  for (const [n, h] of ST) {
    if (!h) continue;
    await shot(h, n, true, async (p) => { await end(p); await p.screenshot({path: mk(path.join(OUT, 'stories', n + '.png'))}); });
    console.log('ok', n);
  }
  await shot(`<div class="a" style="left:80px;right:80px;top:160px;border-radius:30px;padding:30px 40px 36px;text-align:center;background:linear-gradient(180deg,rgba(24,19,14,.9),rgba(10,8,6,.88));border:2px solid rgba(226,196,143,.85);box-shadow:0 26px 50px -20px rgba(0,0,0,.7)"><div style="font-family:Montserrat;font-weight:800;font-size:24px;letter-spacing:.4em;color:#e2c48f">NEW REEL</div><div class="nd" style="font-family:Montserrat;font-size:52px;margin-top:8px">Have you tried</div><div class="k" style="font-size:150px">exosomes?</div></div>` + darkPill('chat', 'Send this', 'to a friend who loves skincare', 1460), 'ov', false,
    async (p) => { await p.screenshot({path: mk(path.join(OUT, 'stories', '2000_nakladka_udostepnij_rolke.png')), omitBackground: true}); });
  // rolka
  const fr = path.join(OUT, 'rolka', '_frames'); fs.rmSync(fr, {recursive: true, force: true}); fs.mkdirSync(fr, {recursive: true});
  for (const [n, d, h] of R) {
    await shot(h, n, true, async (p) => {
      const N = Math.round(d * FPS);
      for (let f = 0; f < N; f++) {
        await p.evaluate((ms) => document.getAnimations().forEach(a => a.currentTime = ms), f * 1000 / FPS);
        await p.screenshot({path: path.join(fr, `${n}_${String(f).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 92});
      }
      await end(p); await p.screenshot({path: mk(path.join(OUT, 'rolka', 'plansze', n + '.png'))});
    });
    console.log('ok', n);
  }
  await b.close();
  fs.copyFileSync(path.join(OUT, 'rolka', 'plansze', '1_hook.png'), path.join(OUT, 'rolka', 'okladka.png'));
  const TR = [['zoomin', .6], ['smoothleft', .6], ['circleopen', .7], ['slideup', .6], ['fadewhite', .6]];
  const inp = R.map(([n]) => `-framerate 30 -i "${path.join(fr, n + '_%04d.jpg')}"`).join(' ');
  let fl = [], prev = '0:v', off = 0;
  for (let i = 1; i < R.length; i++) { off += R[i - 1][1] - TR[i - 1][1]; const o = i === R.length - 1 ? 'out' : 'x' + i;
    fl.push(`[${prev}][${i}:v]xfade=transition=${TR[i - 1][0]}:duration=${TR[i - 1][1]}:offset=${off.toFixed(2)}[${o}]`); prev = o; }
  execSync(`ffmpeg -y -loglevel error ${inp} -filter_complex "${fl.join(';')}" -map "[out]" -c:v libx264 -crf 19 -preset medium -pix_fmt yuv420p -r 30 -movflags +faststart "${path.join(OUT, 'rolka', 'rolka_animowana_bez_dzwieku.mp4')}"`);
  fs.rmSync(fr, {recursive: true, force: true});
  console.log('ok mp4');
})();
