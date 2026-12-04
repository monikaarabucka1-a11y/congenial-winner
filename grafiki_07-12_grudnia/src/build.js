// node build.js [filtr] — Elysium, grafiki 7–12.12 (v3: krem + espresso + złoto, zdjęcia wtopione, ilustracje)
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const D = __dirname, OUT = path.join(D, '..');

const CSS = `
*{margin:0;padding:0;box-sizing:border-box}
:root{--ink:#2a1f17;--ink2:#5e4b3b;--esp:#2b1e16;--esp2:#3d2b20;--gold:#b08a52;--goldd:#8a6534;--goldl:#e2c48f;--iv:#fbf6ee}
body{font-family:Montserrat,sans-serif;color:var(--ink);overflow:hidden}
.pg{position:relative;overflow:hidden;background:#f6efe4}
.abs{position:absolute}
.g{background:linear-gradient(180deg,#d2ad70 0%,#9c7542 50%,#b8915a 72%,#dcbb84 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.gl{background:linear-gradient(180deg,#f7e3b8 0%,#d8b274 45%,#b88f55 70%,#f0d7a6 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.script{font-family:'Pinyon Script',cursive;font-weight:400;line-height:1}
.caps{font-family:'Bodoni Moda',serif;font-weight:600;font-optical-sizing:none;font-variation-settings:'opsz' 14;text-transform:uppercase;line-height:.98}
.lbl{font-size:22px;font-weight:600;letter-spacing:.32em;text-transform:uppercase;color:var(--ink2)}
.body{font-family:'Cormorant Garamond',serif;font-size:38px;line-height:1.28;color:var(--ink);font-weight:500}
.body b{color:var(--goldd);font-weight:700}
.ph{position:absolute;background-repeat:no-repeat}
.esp{background:radial-gradient(ellipse at 30% 0%,#4a3426,#2b1e16 70%)}
.card{position:absolute;background:rgba(255,252,247,.9);border:1.5px solid rgba(176,138,82,.45);border-radius:26px;box-shadow:0 26px 50px -26px rgba(90,60,25,.45)}
.pill{display:inline-block;padding:15px 36px;border-radius:60px;background:linear-gradient(180deg,#d4b074,#9f7a45);color:#fffaf2;font-weight:600;font-size:21px;letter-spacing:.28em;text-transform:uppercase;box-shadow:0 10px 24px -10px rgba(120,80,30,.6)}
.sphere{position:absolute;border-radius:50%;background:radial-gradient(circle at 32% 28%,#fffaf0 0%,#f6e4bd 14%,#d8b06c 40%,#a87b3e 68%,#6b4a1f 92%);box-shadow:0 26px 40px -10px rgba(110,75,30,.45)}
.pearl{position:absolute;border-radius:50%;background:radial-gradient(circle at 32% 28%,#ffffff 0%,#fbf4ea 25%,#e6d6bf 62%,#b9a07c 100%);box-shadow:0 18px 30px -10px rgba(110,80,40,.35)}
.bubble{position:absolute;border-radius:50%;background:radial-gradient(circle at 30% 28%,rgba(255,255,255,.98) 0 5%,rgba(255,255,255,.35) 11%,rgba(255,248,235,.06) 42%,rgba(214,182,128,.32) 80%,rgba(255,255,255,.8) 98%);border:1.5px solid rgba(255,255,255,.9);box-shadow:inset -10px -12px 24px rgba(190,150,90,.28),0 14px 28px -10px rgba(120,90,50,.3)}
.logo{position:absolute}.logo img{width:100%;display:block}
.no{position:absolute;top:46px;right:58px;font-size:20px;letter-spacing:.3em;font-weight:600}
.swipe{position:absolute;font-size:19px;letter-spacing:.32em;font-weight:600}
.badge{position:relative;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;
 background:radial-gradient(circle at 35% 28%,#f7e2b5 0%,#d4ad6c 38%,#a77d42 72%,#7b5626 100%);
 box-shadow:inset 0 2px 3px rgba(255,248,230,.8),inset 0 -6px 12px rgba(80,50,15,.35),0 14px 26px -10px rgba(90,60,20,.55)}
.badge::after{content:"";position:absolute;inset:7%;border-radius:50%;border:1.5px solid rgba(255,246,225,.6)}
.badge.dk{background:radial-gradient(circle at 35% 28%,#5a4232,#2b1e16 75%);box-shadow:0 0 0 2px var(--gold),0 14px 26px -10px rgba(40,25,10,.6)}
.badge.dk::after{border-color:rgba(226,196,143,.45)}
.tile{position:absolute;display:flex;flex-direction:column;align-items:center;text-align:center;gap:20px;padding:30px 22px;background:rgba(255,252,247,.92);border:1.5px solid rgba(176,138,82,.4);border-radius:26px;box-shadow:0 22px 40px -24px rgba(90,60,25,.45)}
`;
const HEAD = (w, h, tr) => `<!doctype html><html lang="en"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,500;6..96,600;6..96,700&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Pinyon+Script&family=Montserrat:wght@400;500;600;700&display=block" rel="stylesheet">
<style>${CSS}html,body{width:${w}px;height:${h}px;background:${tr ? 'transparent' : '#f6efe4'}}.pg{width:${w}px;height:${h}px}${tr ? '.pg{background:transparent}' : ''}</style></head><body>`;

// ------------------------------------------------------------------ helpers
let seed = 11;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const W = 1080, H = 1350, RW = 1080, RH = 1920;

function marble(w, h, light = true) {
  let v = '';
  for (let i = 0; i < 8; i++) {
    const y = rnd() * h;
    v += `<path d="M-50,${y} C${rnd() * w},${y + (rnd() - .5) * 600} ${rnd() * w},${y + (rnd() - .5) * 600} ${w + 50},${y + (rnd() - .5) * 400}" fill="none" stroke="${light ? '#cbb497' : '#8a6a4a'}" stroke-width="${(1 + rnd() * 2.6).toFixed(1)}" opacity="${(.15 + rnd() * .22).toFixed(2)}"/>`;
  }
  return `<svg class="abs" style="left:0;top:0" width="${w}" height="${h}"><defs><filter id="mb"><feGaussianBlur stdDeviation="1.3"/></filter>
   <radialGradient id="mgw" cx=".8" cy=".1" r=".7"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#fffaf0" stop-opacity="0"/></radialGradient></defs>
   ${light ? `<rect width="${w}" height="${h}" fill="#f6efe4"/>` : ''}<g filter="url(#mb)">${v}</g>${light ? `<rect width="${w}" height="${h}" fill="url(#mgw)"/>` : ''}</svg>`;
}
const sphere = (x, y, r, c = 'sphere') => `<div class="${c}" style="left:${x - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px"></div>`;
const star4 = (x, y, r, col = '#c9a061', op = 1) => `<svg class="abs" style="left:${x - r}px;top:${y - r}px;overflow:visible;filter:drop-shadow(0 0 ${r / 2}px rgba(240,200,120,.7))" width="${2 * r}" height="${2 * r}"><path d="M${r},0 Q${r * 1.12},${r * .88} ${2 * r},${r} Q${r * 1.12},${r * 1.12} ${r},${2 * r} Q${r * .88},${r * 1.12} 0,${r} Q${r * .88},${r * .88} ${r},0Z" fill="${col}" opacity="${op}"/></svg>`;
function molecule(x, y, s = 1, rot = 0) {
  const n = [[0, 0, 26], [70, -60, 20], [140, -20, 24], [150, 60, 18], [80, 90, 22], [-60, 50, 16], [210, -80, 14]];
  const l = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 5], [2, 6]];
  let g = '<defs><radialGradient id="mlg" cx=".32" cy=".28" r=".75"><stop offset="0" stop-color="#fffaf0"/><stop offset=".2" stop-color="#f3dcae"/><stop offset=".55" stop-color="#c79a57"/><stop offset="1" stop-color="#6e4b1d"/></radialGradient></defs>';
  l.forEach(([a, b]) => g += `<line x1="${n[a][0]}" y1="${n[a][1]}" x2="${n[b][0]}" y2="${n[b][1]}" stroke="#b48a4e" stroke-width="7" stroke-linecap="round"/>`);
  n.forEach(([cx, cy, r]) => g += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#mlg)"/>`);
  return `<svg class="abs" style="left:${x}px;top:${y}px;overflow:visible;filter:drop-shadow(0 14px 14px rgba(100,70,30,.3))" width="1" height="1"><g transform="scale(${s}) rotate(${rot})">${g}</g></svg>`;
}
function dust(x, y, w, h, n, col = '#d9b068') {
  let s = '';
  for (let i = 0; i < n; i++) { const r = .8 + rnd() * 3.2; s += `<circle cx="${(rnd() * w).toFixed(0)}" cy="${(rnd() * h).toFixed(0)}" r="${r.toFixed(1)}" fill="${col}" opacity="${(.3 + rnd() * .6).toFixed(2)}"/>`; }
  return `<svg class="abs" style="left:${x}px;top:${y}px;filter:drop-shadow(0 0 4px rgba(240,200,120,.9))" width="${w}" height="${h}">${s}</svg>`;
}
const LOGO = (x, y, w) => `<div class="logo" style="left:${x}px;top:${y}px;width:${w}px"><img src="logo_light.png"></div>`;
const photo = (src, x, y, w, h, size, pos, fades = '') => `<div class="ph" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background-image:url(${src});background-size:${size};background-position:${pos}"></div>${fades}`;
const fade = (css) => `<div class="abs" style="${css}"></div>`;

// duotone icons (viewBox 64): stroke + soft fill
const I = {
  bubbles: '<circle cx="24" cy="38" r="13" class="f"/><circle cx="44" cy="20" r="9" class="f"/><circle cx="47" cy="45" r="6"/><path d="M17 33a8 8 0 0 1 6-6M40 16a4 4 0 0 1 4-3"/>',
  waves: '<circle cx="32" cy="32" r="6" class="f"/><path d="M20 20a17 17 0 0 0 0 24M44 20a17 17 0 0 1 0 24M13 13a27 27 0 0 0 0 38M51 13a27 27 0 0 1 0 38"/>',
  diamond: '<path d="M17 14h30l10 13-25 27L7 27Z" class="f"/><path d="M7 27h50M25 14l-5 13 12 27 12-27-5-13"/>',
  oxygen: '<circle cx="26" cy="34" r="16" class="f"/><text x="26" y="40" font-size="16" text-anchor="middle" font-family="Bodoni Moda" stroke="none" fill="currentColor">O₂</text><circle cx="48" cy="18" r="7"/><circle cx="50" cy="42" r="4"/>',
  drop: '<path d="M32 7C24 19 15 28 15 39a17 17 0 0 0 34 0C49 28 40 19 32 7Z" class="f"/><path d="M23 40a9 9 0 0 0 9 9"/>',
  pollution: '<path d="M15 42h32a10 10 0 0 0 0-20 14 14 0 0 0-27-2A11 11 0 0 0 15 42Z" class="f"/><circle cx="21" cy="51" r="2.5"/><circle cx="32" cy="55" r="2.5"/><circle cx="43" cy="51" r="2.5"/>',
  scrub: '<path d="M10 46c8-4 14 4 22 0s14-4 22 0" /><circle cx="20" cy="30" r="5" class="f"/><circle cx="34" cy="22" r="4" class="f"/><circle cx="44" cy="33" r="6" class="f"/><path d="M14 54h36" stroke-dasharray="3 5"/>',
  sparkle: '<path d="M30 6c2 14 6 22 22 26-16 4-20 12-22 26-2-14-6-22-22-26 16-4 20-12 22-26Z" class="f"/><path d="M52 6v9M47.5 10.5h9"/>',
  leaf: '<path d="M13 51C13 27 29 13 53 11c-2 24-16 40-40 40Z" class="f"/><path d="M13 51 37 27"/>',
  face: '<path d="M32 7c-11 0-18 9-18 22 0 13 8 28 18 28s18-15 18-28C50 16 43 7 32 7Z" class="f"/><path d="M24 30q3-2 6 0M34 30q3-2 6 0M27 44q5 4 10 0"/>',
  layers: '<path d="M32 9 56 21 32 33 8 21Z" class="f"/><path d="m8 31 24 12 24-12M8 41l24 12 24-12"/>',
  chat: '<path d="M9 13h46v31H28l-12 10V44H9Z" class="f"/><path d="M19 25h26M19 33h16"/>',
  shower: '<path d="M12 58V18a10 10 0 0 1 20 0"/><path d="M24 22h18a9 9 0 0 0-18 0Z" class="f"/><path d="M27 31l-2 6M33 31v7M39 31l2 6M29 43l-2 6M37 43l2 6"/>',
  sun: '<circle cx="32" cy="32" r="11" class="f"/><path d="M32 5v9M32 50v9M5 32h9M50 32h9M13 13l6 6M45 45l6 6M13 51l6-6M45 19l6-6"/>',
  jar: '<rect x="13" y="25" width="38" height="29" rx="7" class="f"/><rect x="17" y="14" width="30" height="11" rx="3"/><path d="M22 39h20"/>',
  heat: '<path d="M27 40V12a5 5 0 0 1 10 0v28a10 10 0 1 1-10 0Z" class="f"/><path d="M32 24v22"/><path d="M45 16h6M45 24h6M45 32h6"/>',
  hand: '<path d="M22 34V14a4 4 0 0 1 8 0v16V10a4 4 0 0 1 8 0v20V14a4 4 0 0 1 8 0v24c0 12-7 20-17 20-7 0-11-4-15-10l-6-10a4 4 0 0 1 7-4l7 8" class="f"/>',
  collagen: '<path d="M18 7c0 17 28 17 28 33S18 48 18 57M46 7c0 17-28 17-28 33s28 8 28 17"/><path d="M22 18h20M22 47h20M26 32h12"/>',
  check: '<circle cx="32" cy="32" r="25" class="f"/><path d="m20 33 8 8 16-18"/>',
  cross: '<circle cx="32" cy="32" r="25" class="f"/><path d="m23 23 18 18M41 23 23 41"/>',
  bookmark: '<path d="M18 7h28v50L32 47 18 57Z" class="f"/>',
  noneedle: '<circle cx="32" cy="32" r="25" class="f"/><path d="M21 43 39 25M35 21l8 8M41 15l8 8M14 14l36 36"/>',
  clock: '<circle cx="32" cy="32" r="25" class="f"/><path d="M32 17v16l10 6"/>',
  shield: '<path d="M32 6 52 14v16c0 14-9 24-20 28C21 54 12 44 12 30V14Z" class="f"/><path d="m23 31 7 7 12-13"/>',
  snow: '<path d="M32 6v52M9 19l46 26M9 45l46-26"/><path d="m26 10 6 6 6-6M26 54l6-6 6 6M8 26l8 2-2 8M56 38l-8-2 2-8M8 38l8-2-2-8M56 26l-8 2 2 8"/>',
  glow: '<circle cx="32" cy="32" r="12" class="f"/><path d="M32 8v6M32 50v6M8 32h6M50 32h6M15 15l4 4M45 45l4 4M15 49l4-4M45 19l4-4"/>',
};
const ic = (k, sz, col = 'currentColor', sw = 2.3) => `<svg width="${sz}" height="${sz}" viewBox="0 0 64 64" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><style>.f{fill:${col};fill-opacity:.22}</style>${I[k]}</svg>`;
const badge = (k, sz = 110, dk = false) => `<div class="badge${dk ? ' dk' : ''}" style="width:${sz}px;height:${sz}px">${ic(k, sz * .52, dk ? '#e9cd96' : '#fffaf0', 2.4)}</div>`;

// ------------------------------------------------------------------ illustrations
function artBubbles(cx, cy, s = 1) {
  const B = [[0, 0, 150], [-170, -120, 70], [175, -140, 92], [190, 110, 58], [-150, 140, 52], [30, -230, 40], [-260, 10, 34], [280, -20, 28], [80, 200, 36], [-60, 240, 22]];
  return `<div class="abs" style="left:${cx - 330 * s}px;top:${cy - 330 * s}px;width:${660 * s}px;height:${660 * s}px;border-radius:50%;background:radial-gradient(circle,rgba(232,201,145,.75),rgba(232,201,145,0) 68%)"></div>` +
    B.map(([x, y, r], i) => sphere(cx + x * s, cy + y * s, r * s, 'bubble') + (r > 80 ? `<div class="abs caps g" style="left:${cx + x * s - 60}px;top:${cy + y * s - r * s * .28}px;width:120px;text-align:center;font-size:${r * s * .5}px">H<span style="font-size:.55em">2</span></div>` : '')).join('');
}
function artWaves(cx, cy, s = 1) {
  let r = '';
  for (let i = 1; i <= 6; i++) r += `<circle cx="300" cy="300" r="${70 + i * 38}" fill="none" stroke="#b08a52" stroke-width="${4 - i * .45}" opacity="${1 - i * .14}" ${i % 2 ? '' : 'stroke-dasharray="2 10" stroke-linecap="round"'}/>`;
  return `<div class="abs" style="left:${cx - 330 * s}px;top:${cy - 330 * s}px;width:${660 * s}px;height:${660 * s}px;border-radius:50%;background:radial-gradient(circle,rgba(232,201,145,.65),rgba(232,201,145,0) 68%)"></div>
   <svg class="abs" style="left:${cx - 300 * s}px;top:${cy - 300 * s}px" width="${600 * s}" height="${600 * s}" viewBox="0 0 600 600">${r}
   <path d="M60 300c20-40 40-40 60 0s40 40 60 0M420 300c20-40 40-40 60 0s40 40 60 0" fill="none" stroke="#9c7542" stroke-width="5" stroke-linecap="round"/></svg>` + sphere(cx, cy, 70 * s) + sphere(cx + 210 * s, cy - 180 * s, 18 * s, 'pearl') + sphere(cx - 220 * s, cy + 170 * s, 24 * s, 'pearl');
}
function artDiamond(cx, cy, s = 1) {
  const f = [['M150 40h300l-60 100h-180Z', 'a'], ['M150 40 90 140h120Z', 'b'], ['M450 40l60 100H390Z', 'b'], ['M90 140h120l90 320Z', 'c'], ['M510 140H390l-90 320Z', 'd'], ['M210 140h180l-90 320Z', 'e']];
  return `<div class="abs" style="left:${cx - 340 * s}px;top:${cy - 340 * s}px;width:${680 * s}px;height:${680 * s}px;border-radius:50%;background:radial-gradient(circle,rgba(232,201,145,.75),rgba(232,201,145,0) 66%)"></div>
  <svg class="abs" style="left:${cx - 300 * s}px;top:${cy - 260 * s};overflow:visible;filter:drop-shadow(0 30px 30px rgba(110,75,30,.35))" width="${600 * s}" height="${500 * s}" viewBox="0 0 600 500">
  <defs><linearGradient id="da" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e9cf9f"/></linearGradient>
  <linearGradient id="db" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3dcae"/><stop offset="1" stop-color="#c49a5a"/></linearGradient>
  <linearGradient id="dc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6c88f"/><stop offset="1" stop-color="#9c7542"/></linearGradient>
  <linearGradient id="dd" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d1aa6a"/><stop offset="1" stop-color="#7b5626"/></linearGradient>
  <linearGradient id="de" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdf3df"/><stop offset="1" stop-color="#d9b77c"/></linearGradient></defs>
  ${f.map(([d, k]) => `<path d="${d}" fill="url(#d${k})" stroke="#fff6e2" stroke-width="2.5" stroke-linejoin="round"/>`).join('')}</svg>` +
    star4(cx + 190 * s, cy - 230 * s, 34 * s, '#fff3d6') + star4(cx - 230 * s, cy + 120 * s, 20 * s) + star4(cx + 250 * s, cy + 40 * s, 14 * s);
}
function skinDiagram(x, y, w, h) {
  const lab = (lx, ly, tx, ty, t) => `<line x1="${lx}" y1="${ly}" x2="${tx}" y2="${ty}" stroke="#8a6534" stroke-width="2"/><circle cx="${lx}" cy="${ly}" r="6" fill="#8a6534"/><text x="${tx + (tx > lx ? 10 : -10)}" y="${ty + 9}" text-anchor="${tx > lx ? 'start' : 'end'}" font-family="Montserrat" font-weight="600" font-size="24" letter-spacing="3" fill="#5e4b3b">${t}</text>`;
  let dots = '';
  for (let i = 0; i < 26; i++) dots += `<circle cx="${(330 + rnd() * 260).toFixed(0)}" cy="${(70 + rnd() * 60).toFixed(0)}" r="${(3 + rnd() * 5).toFixed(1)}" fill="#7d6a58" opacity=".55"/>`;
  return `<svg class="abs" style="left:${x}px;top:${y}px" width="${w}" height="${h}" viewBox="0 0 920 520">
   <defs><linearGradient id="ep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dcc6"/><stop offset="1" stop-color="#ecc6a7"/></linearGradient>
   <linearGradient id="de2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8b998"/><stop offset="1" stop-color="#d79f7e"/></linearGradient>
   <linearGradient id="sb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1d595"/><stop offset="1" stop-color="#c39143"/></linearGradient>
   <clipPath id="sk"><rect x="20" y="0" width="880" height="520" rx="34"/></clipPath></defs>
   <g clip-path="url(#sk)">
   <path d="M20 150 C200 130 300 170 460 150 S760 130 900 150 V520 H20Z" fill="url(#de2)"/>
   <path d="M20 150 C200 130 300 170 460 150 S760 130 900 150 V250 C760 235 600 262 460 250 S200 236 20 250Z" fill="url(#ep)"/>
   <path d="M20 150 C200 130 300 170 460 150 S760 130 900 150" fill="none" stroke="#fff4e6" stroke-width="5"/>
   ${[100, 230, 690, 820].map(px => `<path d="M${px - 12} 252 q12 -20 24 0" fill="none" stroke="#c98d6c" stroke-width="3"/>`).join('')}
   <path d="M400 152 C420 230 420 330 440 420 Q460 450 480 420 C500 330 500 230 520 150" fill="#d38f6f" stroke="#b9775a" stroke-width="3"/>
   <path d="M410 150 C428 220 428 300 444 380 Q460 400 476 380 C492 300 492 220 510 150Z" fill="url(#sb)"/>
   <ellipse cx="460" cy="432" rx="34" ry="22" fill="#f3d9a6" stroke="#c39143" stroke-width="3"/>
   ${[[440, 170], [470, 200], [450, 240], [478, 268]].map(([a, b]) => `<rect x="${a}" y="${b}" width="22" height="12" rx="4" fill="#fbefe0" stroke="#c9a77a" stroke-width="2" transform="rotate(${(rnd() * 40 - 20).toFixed(0)} ${a} ${b})"/>`).join('')}
   ${dots}</g>
   ${lab(500, 90, 650, 40, 'POLLUTION')}${lab(460, 300, 640, 330, 'SEBUM PLUG')}${lab(452, 185, 270, 70, 'DEAD CELLS')}${lab(300, 200, 250, 330, 'SPF & MAKE-UP')}
   </svg>`;
}

// ------------------------------------------------------------------ shared slide parts
const counter = (no, dark) => `<div class="no" style="color:${dark ? '#e2c48f' : '#5e4b3b'}">${no}</div>`;
const footer = (dark, last) => LOGO(70, 1246, 200) + (last ? '' : `<div class="swipe" style="right:70px;bottom:62px;color:${dark ? '#e2c48f' : '#8a6534'}">SWIPE →</div>`);
const page = (inner, w = W, h = H) => `<div class="pg">${marble(w, h)}${inner}</div>`;
const espBand = (top, h, inner) => `<div class="abs esp" style="left:0;right:0;top:${top}px;height:${h}px">${marble(1080, h, false)}${inner}</div>`;

function treatmentSlide({no, label, name, accent, price, art, points, bestFor, ty = 0, px = 76, light = false}) {
  return page(`${art}
    ${counter(no, light)}
    <div class="lbl abs" style="left:76px;top:${96 + ty}px;color:#8a6534">${label}</div>
    <div class="abs" style="left:76px;top:${140 + ty}px;width:${ty ? 940 : 640}px">
      <div class="caps g" style="font-size:${name.length > 7 ? 96 : 118}px">${name}</div>
      <div class="script g" style="font-size:104px;margin-top:-6px">${accent}</div></div>
    <div class="abs" style="left:${px}px;top:${ty ? 390 : 470}px;width:200px;height:200px;border-radius:50%;background:radial-gradient(circle at 35% 28%,#f7e2b5,#c79c5c 45%,#8a6534);box-shadow:inset 0 3px 4px rgba(255,248,230,.8),0 24px 40px -14px rgba(90,60,20,.6);display:flex;flex-direction:column;align-items:center;justify-content:center">
      <div class="caps" style="font-size:66px;color:#fffaf2">${price}</div><div style="font-size:15px;letter-spacing:.3em;color:#fff4dc;font-weight:600;margin-top:6px">PER VISIT</div></div>
    ${points.map(([k, t], i) => `<div class="tile" style="left:${70 + i * 320}px;top:760px;width:300px;height:300px">${badge(k, 104)}<div class="body" style="font-size:33px;line-height:1.18">${t}</div></div>`).join('')}
    ${espBand(1100, 250, `<div class="abs" style="left:76px;right:76px;top:30px;display:flex;align-items:center;gap:26px">
      <div class="lbl" style="color:#e2c48f;white-space:nowrap">Best for</div><div style="flex:1;height:1px;background:rgba(226,196,143,.5)"></div></div>
      <div class="abs body" style="left:76px;right:76px;top:76px;color:#fbf1df;font-size:40px">${bestFor}</div>`)}
    ${LOGO(70, 1262, 180)}<div class="swipe" style="right:70px;bottom:52px;color:#e2c48f">SWIPE →</div>`);
}

// ------------------------------------------------------------------ E3 · 9.12 · cleansing (9 slides)
const OX_PHOTO = (x, y, w, h, size, pos) => photo('oxi.jpg', x, y, w, h, size, pos);
const E3 = [
  // 1 cover — full-bleed photo
  `<div class="pg">${photo('oxi.jpg', 0, 0, 1080, 1350, '1100px auto', '-20px -170px')}
    ${fade('left:0;top:0;width:1080px;height:1350px;background:linear-gradient(90deg,#f6efe4 0%,rgba(246,239,228,.97) 40%,rgba(246,239,228,.6) 52%,rgba(246,239,228,0) 66%)')}
    ${fade('left:0;top:900px;width:1080px;height:260px;background:linear-gradient(180deg,rgba(43,30,22,0),rgba(43,30,22,.85))')}
    ${counter('01 / 09')}
    <div class="abs" style="left:70px;top:90px;width:560px">
      <div class="script g" style="font-size:124px">Clean skin</div>
      <div class="caps g" style="font-size:64px;margin-top:4px">Hydrogen,<br>ultrasound,<br>diamond<br>or oxygen?</div>
      <div class="body" style="font-size:40px;margin-top:28px;width:440px">Which professional treatment <b>your skin</b> really needs</div></div>
    ${dust(560, 80, 480, 600, 40)}
    ${espBand(1150, 200, `<div class="abs" style="left:40px;right:40px;top:26px;display:flex;justify-content:space-around">${[['bubbles', 'Hydrogen'], ['waves', 'Ultrasound'], ['diamond', 'Diamond'], ['oxygen', 'Oxygen']].map(([k, t]) => `<div style="display:flex;align-items:center;gap:14px">${badge(k, 82)}<span class="lbl" style="color:#f3dfb8;font-size:18px">${t}</span></div>`).join('')}</div>`)}
    ${LOGO(70, 1262, 180)}<div class="swipe" style="right:70px;bottom:52px;color:#e2c48f">SWIPE →</div></div>`,
  // 2 problem — skin diagram
  page(`${counter('02 / 09')}
    <div class="abs" style="left:76px;top:80px"><div class="script g" style="font-size:112px">The problem</div>
      <div class="caps g" style="font-size:86px;margin-top:4px">Why washing isn’t enough</div></div>
    ${skinDiagram(80, 360, 920, 520)}
    ${espBand(910, 440, `<div class="abs" style="left:70px;right:70px;top:46px;display:flex;flex-direction:column;gap:30px">
      ${[['drop', 'Sebum, SPF and make-up build up deep in the pore'], ['pollution', 'Heating and city air leave winter skin dull and congested'], ['scrub', 'Harsh scrubs damage your barrier and make it worse']].map(([k, t]) => `<div style="display:flex;align-items:center;gap:28px">${badge(k, 78, true)}<div class="body" style="color:#fbf1df;font-size:37px">${t}</div></div>`).join('')}</div>`)}
    `),
  // 3 hydrogen
  treatmentSlide({no: '03 / 09', label: 'Option 1', name: 'Hydrogen', accent: 'Pure Glow', price: '£75', art: artBubbles(850, 420, .82),
    points: [['bubbles', 'Hydrogen water lifts out oil & dead cells'], ['drop', 'Cleanses and hydrates at once'], ['glow', 'Instant glow, zero downtime']], bestFor: 'Oily, congested, grey and tired skin'}),
  // 4 sonosilk
  treatmentSlide({no: '04 / 09', label: 'Option 2', name: 'SonoSilk', accent: 'Crystal Cleanse', price: '£65', art: artWaves(840, 400, .85),
    points: [['waves', 'Ultrasound loosens dirt from the pores'], ['leaf', 'No scrubbing, no friction'], ['face', 'Calm, fresh skin before an event']], bestFor: 'Sensitive, reactive and redness-prone skin'}),
  // 5 diamond
  treatmentSlide({no: '05 / 09', label: 'Option 3', name: 'Diamond', accent: 'Radiance Peel', price: '£70', art: artDiamond(840, 420, .78),
    points: [['diamond', 'A diamond tip polishes away dead cells'], ['layers', 'Smoother, more even texture'], ['sparkle', 'Make-up & skincare sit better']], bestFor: 'Rough, uneven and dull skin'}),
  // 6 oxivelour — photo integrated
  treatmentSlide({no: '06 / 09', label: 'Option 4', name: 'OxiVelour', accent: 'Pro Oxygen Ritual', price: '£120',
    ty: 330, px: 810, light: true, art: photo('oxi.jpg', 0, 0, 1080, 780, '1080px auto', '0 -640px') + fade('left:0;top:330px;width:1080px;height:460px;background:linear-gradient(180deg,rgba(246,239,228,0) 0%,rgba(246,239,228,.85) 38%,#f6efe4 60%)') + fade('left:0;top:0;width:1080px;height:160px;background:linear-gradient(180deg,rgba(30,20,14,.45),rgba(30,20,14,0))') + dust(500, 60, 560, 380, 30, '#fff1cf'),
    points: [['oxygen', 'Pressurised oxygen infuses serums deep'], ['drop', 'Instant plumping hydration'], ['glow', 'Fresh, rested, luminous skin']], bestFor: 'Dehydrated, dull and tired skin, perfect after a cleanse'}),
  // 7 guide 2×2
  page(`${counter('07 / 09')}
    <div class="abs" style="left:76px;top:80px"><div class="script g" style="font-size:112px">Quick guide</div>
      <div class="caps g" style="font-size:86px;margin-top:4px">Which one is for you?</div></div>
    ${[['bubbles', 'Oily or congested', 'Hydrogen Pure Glow', '£75'], ['waves', 'Sensitive or reactive', 'SonoSilk Crystal Cleanse', '£65'], ['diamond', 'Rough or dull', 'Diamond Radiance Peel', '£70'], ['oxygen', 'Dehydrated or tired', 'OxiVelour Pro Oxygen', '£120']].map(([k, a, b, p], i) => `
      <div class="tile" style="left:${70 + (i % 2) * 480}px;top:${370 + Math.floor(i / 2) * 420}px;width:460px;height:395px;gap:14px">
        ${badge(k, 112)}<div class="lbl" style="font-size:19px;margin-top:6px">${a}</div>
        <div style="width:60px;height:1.5px;background:#b08a52"></div>
        <div class="caps" style="font-size:40px;color:#2a1f17;line-height:1.08">${b}</div><div class="caps g" style="font-size:48px">${p}</div></div>`).join('')}
    ${espBand(1215, 135, `<div class="abs" style="left:300px;right:70px;top:44px;display:flex;align-items:center;gap:18px;justify-content:flex-end">${ic('chat', 46, '#e9cd96')}<span class="body" style="color:#fbf1df;font-size:36px">Not sure? Send me <b style="color:#e9cd96">“CLEAN”</b></span></div>`)}
    ${LOGO(70, 1252, 180)}`),
  // 8 28-day cycle
  page(`${counter('08 / 09')}
    <div class="abs" style="left:76px;top:80px"><div class="script g" style="font-size:112px">How often?</div>
      <div class="caps g" style="font-size:86px;margin-top:4px">Every 4 weeks</div></div>
    <svg class="abs" style="left:40px;top:370px" width="560" height="560" viewBox="0 0 560 560">
      <defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2c48f"/><stop offset=".5" stop-color="#9c7542"/><stop offset="1" stop-color="#d4b27c"/></linearGradient></defs>
      <circle cx="280" cy="280" r="220" fill="rgba(255,252,247,.85)" stroke="#e7d6bb" stroke-width="36"/>
      <path d="M280 60 A220 220 0 1 1 93 164" fill="none" stroke="url(#rg)" stroke-width="12" stroke-linecap="round"/>
      <path d="M78 140 l14 34 30-20" fill="none" stroke="#9c7542" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      ${[[280, 60, '1'], [500, 280, '2'], [280, 500, '3'], [60, 280, '4']].map(([x, y, n]) => `<circle cx="${x}" cy="${y}" r="30" fill="#2b1e16" stroke="#e2c48f" stroke-width="3"/><text x="${x}" y="${y + 11}" text-anchor="middle" font-family="Bodoni Moda" font-weight="600" font-size="30" fill="#e9cd96">${n}</text>`).join('')}</svg>
    <div class="abs" style="left:40px;top:540px;width:560px;text-align:center"><div class="caps g" style="font-size:180px;line-height:1">28</div><div class="lbl" style="font-size:22px;margin-top:6px">day skin cycle</div></div>
    <div class="abs" style="left:620px;top:390px;width:400px;display:flex;flex-direction:column;gap:22px">
    ${[['1', 'Day 1', 'New cells form deep down'], ['2', 'Day 14', 'They rise to the surface'], ['3', 'Day 21', 'Old cells pile up'], ['4', 'Day 28', 'Dull layer, clogged pores']].map(([n, d, t]) => `
      <div style="display:flex;align-items:center;gap:20px;padding:18px 22px;background:rgba(255,252,247,.92);border:1.5px solid rgba(176,138,82,.4);border-radius:22px;box-shadow:0 18px 30px -20px rgba(90,60,25,.45)">
        <div class="caps g" style="font-size:58px;width:40px;text-align:center">${n}</div><div><div class="caps" style="font-size:26px;color:#8a6534">${d}</div><div class="body" style="font-size:30px;line-height:1.1">${t}</div></div></div>`).join('')}</div>
    ${espBand(1040, 310, `<div class="abs body" style="left:76px;right:76px;top:50px;color:#fbf1df;font-size:42px;text-align:center">A professional treatment once a month keeps pores clear and lets your skincare actually work.</div>`)}
    ${LOGO(70, 1262, 180)}<div class="swipe" style="right:70px;bottom:52px;color:#e2c48f">SWIPE →</div>`),
  // 9 CTA
  `<div class="pg">${marble(W, H)}${photo('oxi.jpg', 0, 0, 1080, 760, '1080px auto', '0 -40px')}
    ${fade('left:0;top:300px;width:1080px;height:470px;background:linear-gradient(180deg,rgba(246,239,228,0),#f6efe4 92%)')}
    ${counter('09 / 09')}
    <div class="abs" style="left:0;right:0;top:560px;text-align:center"><div class="script g" style="font-size:110px">Clean skin is</div>
      <div class="caps g" style="font-size:76px;margin-top:2px">the base of every glow</div></div>
    <div class="card" style="left:70px;right:70px;top:800px;height:340px;background:linear-gradient(180deg,#fffdf8,#f3e7d4)">
      ${sphere(130, 170, 92)}
      <div class="abs" style="left:220px;right:200px;top:30px;text-align:center">
        <div class="lbl" style="color:#8a6534;font-size:19px">Advent · Door 9 · Today only</div>
        <div class="caps" style="font-size:30px;margin-top:10px">Hydrogen Pure Glow &amp; Eye Radiance</div>
        <div class="caps g" style="font-size:130px;line-height:1.02">£99</div>
        <div class="lbl" style="font-size:20px">Worth £150</div></div>
      ${molecule(840, 140, .6, 12)}</div>
    ${espBand(1180, 170, `<div class="abs" style="left:300px;right:70px;top:52px;display:flex;align-items:center;justify-content:flex-end;gap:20px"><span class="pill">Send “ADVENT 9”</span><span style="color:#e9cd96;display:flex;align-items:center;gap:10px">${ic('bookmark', 40, '#e9cd96')}<span class="lbl" style="color:#e9cd96;font-size:18px">Save</span></span></div>`)}
    ${LOGO(70, 1236, 190)}</div>`,
];

// ------------------------------------------------------------------ E4 · 12.12 · winter habits
function sceneShower() {
  let drops = '';
  for (let i = 0; i < 22; i++) { const x = 560 + rnd() * 380, y = 250 + rnd() * 380, r = 8 + rnd() * 16; drops += sphere(x, y, r, 'bubble'); }
  return `<svg class="abs" style="left:560px;top:60px" width="460" height="260" viewBox="0 0 460 260"><defs><linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3dcae"/><stop offset="1" stop-color="#9c7542"/></linearGradient></defs>
   <path d="M440 0 V60 Q440 90 400 90 H300" fill="none" stroke="url(#sh)" stroke-width="22" stroke-linecap="round"/>
   <path d="M180 90 Q240 40 300 90 L330 160 H150Z" fill="url(#sh)"/><ellipse cx="240" cy="162" rx="92" ry="16" fill="#8a6534"/></svg>${drops}
   <div class="abs" style="left:880px;top:430px">${tempTag('40°C+')}</div>`;
}
const tempTag = (t) => `<div style="padding:14px 26px;border-radius:40px;background:linear-gradient(180deg,#d4b074,#9f7a45);color:#fffaf2;font-family:'Bodoni Moda';font-weight:600;font-size:40px;box-shadow:0 12px 24px -10px rgba(120,80,30,.6)">${t}</div>`;
function sceneSun() {
  return `<div class="abs" style="left:640px;top:70px;width:360px;height:360px;border-radius:50%;background:radial-gradient(circle,rgba(246,214,150,.9),rgba(246,214,150,0) 70%)"></div>${sphere(820, 250, 110)}
  <svg class="abs" style="left:640px;top:70px" width="360" height="360" viewBox="0 0 360 360">${Array.from({length: 12}, (_, i) => { const a = i * Math.PI / 6; return `<line x1="${180 + Math.cos(a) * 135}" y1="${180 + Math.sin(a) * 135}" x2="${180 + Math.cos(a) * 175}" y2="${180 + Math.sin(a) * 175}" stroke="#b08a52" stroke-width="7" stroke-linecap="round"/>`; }).join('')}</svg>
  <svg class="abs" style="left:520px;top:280px;filter:drop-shadow(0 20px 24px rgba(110,80,40,.25))" width="420" height="200" viewBox="0 0 420 200"><path d="M70 180h270a60 60 0 0 0 0-120 85 85 0 0 0-160-20A70 70 0 0 0 70 180Z" fill="#fffdf8" stroke="#e7d6bb" stroke-width="3"/></svg>
  <svg class="abs" style="left:600px;top:420px" width="400" height="230" viewBox="0 0 400 230">${[0, 1, 2].map(i => `<path d="M${120 + i * 70} 0 L${80 + i * 70} 200" stroke="#b08a52" stroke-width="4" stroke-dasharray="14 12"/><path d="M${68 + i * 70} 182 l12 22 16-18" fill="none" stroke="#b08a52" stroke-width="4"/>`).join('')}</svg>
  <div class="abs" style="left:880px;top:520px">${tempTag('UVA')}</div>`;
}
function sceneJar() {
  return `<div class="abs" style="left:600px;top:60px;width:440px;height:440px;border-radius:50%;background:radial-gradient(circle,rgba(232,201,145,.7),rgba(232,201,145,0) 70%)"></div>
  <svg class="abs" style="left:620px;top:140px;filter:drop-shadow(0 30px 30px rgba(110,75,30,.35))" width="400" height="400" viewBox="0 0 400 400"><defs>
   <linearGradient id="lid" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a6534"/><stop offset=".35" stop-color="#f3dcae"/><stop offset=".6" stop-color="#c79c5c"/><stop offset="1" stop-color="#7b5626"/></linearGradient>
   <linearGradient id="jb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e8dccb"/><stop offset=".4" stop-color="#fffdf8"/><stop offset="1" stop-color="#d9c8ae"/></linearGradient></defs>
   <rect x="70" y="150" width="260" height="190" rx="40" fill="url(#jb)" stroke="#d9c4a2" stroke-width="2"/><rect x="60" y="100" width="280" height="70" rx="18" fill="url(#lid)"/>
   <text x="200" y="262" text-anchor="middle" font-family="Bodoni Moda" font-weight="600" font-size="34" fill="#9c7542" letter-spacing="4">CERAMIDE</text><text x="200" y="300" text-anchor="middle" font-family="Montserrat" font-size="16" letter-spacing="6" fill="#8a6534">RICH CREAM</text></svg>
  ${[[600, 120, 60], [980, 160, 44], [960, 520, 50], [570, 470, 36]].map(([x, y, s]) => `<div class="abs" style="left:${x}px;top:${y}px;color:#b08a52">${ic('snow', s, '#b08a52', 2.4)}</div>`).join('')}`;
}
function sceneHeat() {
  let w = '';
  for (let i = 0; i < 3; i++) w += `<path d="M${140 + i * 80} 200 c-30 -30 30 -60 0 -90 s30 -60 0 -90" fill="none" stroke="#b08a52" stroke-width="7" stroke-linecap="round" opacity="${.9 - i * .15}"/>`;
  let fins = '';
  for (let i = 0; i < 7; i++) fins += `<rect x="${40 + i * 50}" y="0" width="38" height="200" rx="16" fill="url(#rad)" stroke="#d9c4a2" stroke-width="2"/>`;
  return `<div class="abs" style="left:580px;top:40px;width:470px;height:470px;border-radius:50%;background:radial-gradient(circle,rgba(232,201,145,.65),rgba(232,201,145,0) 70%)"></div>
  <svg class="abs" style="left:600px;top:60px" width="420" height="240" viewBox="0 0 420 240">${w}</svg>
  <svg class="abs" style="left:580px;top:310px;filter:drop-shadow(0 26px 26px rgba(110,75,30,.3))" width="440" height="230" viewBox="0 0 440 230"><defs><linearGradient id="rad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e8dccb"/><stop offset=".5" stop-color="#fffdf8"/><stop offset="1" stop-color="#d9c8ae"/></linearGradient></defs>${fins}<rect x="20" y="200" width="400" height="14" rx="7" fill="#b08a52"/></svg>
  ${sphere(640, 160, 16, 'bubble')}${sphere(990, 120, 22, 'bubble')}${sphere(960, 250, 12, 'bubble')}
  <div class="abs" style="left:880px;top:560px">${tempTag('H₂O ↑')}</div>`;
}
function sceneScrub() {
  let g = '';
  for (let i = 0; i < 16; i++) g += sphere(600 + rnd() * 400, 90 + rnd() * 250, 10 + rnd() * 26, i % 3 ? 'pearl' : 'sphere');
  let bricks = '';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) bricks += `<rect x="${c * 84 + (r % 2) * 42}" y="${r * 52}" width="78" height="46" rx="8" fill="${(r + c) % 3 ? '#f1dcc6' : '#ead0b4'}" stroke="#d6b796" stroke-width="2"/>`;
  return `<div class="abs" style="left:580px;top:40px;width:470px;height:470px;border-radius:50%;background:radial-gradient(circle,rgba(232,201,145,.65),rgba(232,201,145,0) 70%)"></div>${g}
  <svg class="abs" style="left:590px;top:390px;filter:drop-shadow(0 20px 24px rgba(110,75,30,.25))" width="460" height="170" viewBox="0 0 460 170">${bricks}<path d="M150 0 l20 40 -16 30 22 40 -12 50" fill="none" stroke="#8a6534" stroke-width="4"/><path d="M300 0 l-14 44 20 34" fill="none" stroke="#8a6534" stroke-width="4"/></svg>
  <div class="abs" style="left:640px;top:568px" class="lbl"><span class="lbl" style="font-size:18px;color:#8a6534">Your skin barrier</span></div>`;
}
function habitSlide({no, n, scene, title, accent, why, instead}) {
  return page(`${scene}${counter(no)}
    <div class="caps g abs" style="left:60px;top:40px;font-size:330px;line-height:1">${n}</div>
    <div class="abs" style="left:76px;top:400px;width:560px"><div class="caps" style="font-size:80px;color:#2a1f17">${title}</div>
      <div class="script g" style="font-size:104px;margin-top:-2px">${accent}</div></div>
    <div class="card" style="left:70px;top:700px;width:460px;height:440px;padding:36px 36px">
      <div style="display:flex;align-items:center;gap:16px">${badge('cross', 64)}<div class="lbl" style="color:#8a6534;font-size:19px">Why it ages you</div></div>
      <div class="body" style="font-size:34px;margin-top:18px">${why}</div></div>
    <div class="abs esp" style="left:550px;top:700px;width:460px;height:440px;border-radius:26px;padding:36px;box-shadow:0 26px 50px -26px rgba(40,25,10,.6)">
      <div style="display:flex;align-items:center;gap:16px">${badge('check', 64)}<div class="lbl" style="color:#e2c48f;font-size:19px">Do this instead</div></div>
      <div class="body" style="font-size:38px;margin-top:18px;color:#fbf1df">${instead}</div></div>
    ${dust(60, 1150, 960, 70, 20)}${footer(false)}`);
}
const E4 = [
  `<div class="pg">${photo('winter.jpg', 0, 0, 1080, 1350, '1080px auto', '0 -60px')}
    ${fade('left:0;top:520px;width:1080px;height:830px;background:linear-gradient(180deg,rgba(246,239,228,0) 0%,rgba(246,239,228,.94) 32%,#f6efe4 50%)')}
    ${counter('01 / 07', true)}
    ${[[90, 120, 60], [930, 330, 46], [160, 420, 34], [860, 90, 40]].map(([x, y, s]) => `<div class="abs" style="left:${x}px;top:${y}px;opacity:.9">${ic('snow', s, '#fff6e3', 2.6)}</div>`).join('')}
    <div class="abs" style="left:0;right:0;top:700px;text-align:center"><div class="script g" style="font-size:124px">Winter skin</div>
      <div class="caps g" style="font-size:88px;margin-top:4px">5 habits that age<br>your skin faster</div>
      <div class="body" style="font-size:40px;margin-top:18px">Number 3 surprises <b>everyone</b></div></div>
    ${espBand(1150, 200, `<div class="abs" style="left:40px;right:40px;top:24px;display:flex;justify-content:space-around">${['shower', 'sun', 'jar', 'heat', 'scrub'].map(k => badge(k, 84)).join('')}</div>`)}
    ${LOGO(70, 1262, 180)}<div class="swipe" style="right:70px;bottom:52px;color:#e2c48f">SWIPE →</div></div>`,
  habitSlide({no: '02 / 07', n: '01', scene: sceneShower(), title: 'Long, hot', accent: 'showers', why: 'Hot water strips the lipids that hold your skin barrier together. Tightness, flaking, deeper lines.', instead: 'Lukewarm water, under 10 minutes'}),
  habitSlide({no: '03 / 07', n: '02', scene: sceneSun(), title: 'Skipping SPF', accent: 'in winter', why: 'UVA, the ageing rays, passes through clouds and windows all year and breaks down collagen.', instead: 'SPF 30+ every morning. Yes, in December'}),
  habitSlide({no: '04 / 07', n: '03', scene: sceneJar(), title: 'Your summer', accent: 'moisturiser', why: 'Light gels can’t keep up with cold wind and heating. Skin loses water faster than it holds it.', instead: 'Switch to a richer cream with ceramides'}),
  habitSlide({no: '05 / 07', n: '04', scene: sceneHeat(), title: 'Heating', accent: 'all night', why: 'Central heating dries the air and your skin keeps losing water while you sleep.', instead: 'A humidifier, or turn the radiator down'}),
  habitSlide({no: '06 / 07', n: '05', scene: sceneScrub(), title: 'Scrubbing', accent: 'dry skin', why: 'Grainy scrubs and strong acids crack a weakened barrier: redness, sensitivity, faster ageing.', instead: 'Gentle exfoliation, once a week at most'}),
  `<div class="pg">${marble(W, H)}${photo('z_model.jpg', 540, 0, 540, 900, 'auto 900px', '-330px 0')}
    ${fade('left:540px;top:0;width:540px;height:900px;background:linear-gradient(90deg,#f6efe4 0%,rgba(246,239,228,.5) 25%,rgba(246,239,228,0) 55%),linear-gradient(0deg,#f6efe4 0%,rgba(246,239,228,0) 35%)')}
    ${counter('07 / 07')}
    <div class="abs" style="left:76px;top:90px;width:500px"><div class="script g" style="font-size:104px">Skin at 30+</div>
      <div class="caps g" style="font-size:58px;margin-top:6px">needs collagen<br>support, not<br>more products</div>
      <div style="width:120px;height:2px;background:#b08a52;margin:36px 0"></div>
      <div class="lbl" style="color:#8a6534;font-size:19px">Our signature ritual</div>
      <div class="caps" style="font-size:58px;margin-top:12px;color:#2a1f17">Eternal Radiance</div><div class="script g" style="font-size:96px">Ritual</div></div>
    ${[['glow', 'Glow'], ['collagen', 'Collagen<br>boost'], ['drop', 'Deep<br>hydration'], ['face', 'Firmer<br>contour']].map(([k, t], i) => `<div class="tile" style="left:${70 + i * 240}px;top:880px;width:220px;height:250px;gap:14px">${badge(k, 96)}<div class="lbl" style="font-size:17px;line-height:1.4;color:#2a1f17">${t}</div></div>`).join('')}
    ${espBand(1170, 180, `<div class="abs" style="left:300px;right:70px;top:58px;display:flex;align-items:center;justify-content:flex-end;gap:18px"><span class="caps gl" style="font-size:44px">from £160</span><span style="color:#e9cd96;display:flex;align-items:center;gap:10px;margin-left:20px">${ic('bookmark', 38, '#e9cd96')}<span class="lbl" style="color:#e9cd96;font-size:17px">Save &amp; share</span></span></div>`)}
    ${LOGO(70, 1230, 200)}</div>`,
];

// ------------------------------------------------------------------ reel boards (1080×1920)
const E1 = [
  ['0_okladka', '', 'Your hands give your age away', 'faster than your face', 'Here’s why', 'hand'],
  ['1_cienka_skora', '1', 'Thin', 'skin', 'Less fat and collagen than your face, so lines and veins show sooner', 'layers'],
  ['2_mycie', '2', 'Washed', '15× a day', 'Soap + cold air = dry, crepey skin', 'drop'],
  ['3_brak_spf', '3', 'No', 'SPF', 'Sun spots on hands are UV damage, all year round', 'sun'],
  ['4_rozwiazanie', '✦', 'The fix', 'Hand Anti-Ageing Therapy', 'Door 7 · today only · from £49 <s>£70</s>', 'sparkle'],
];
const E2 = [
  ['0_okladka', '', 'What RF actually does to your skin', 'at 40°C', 'Radiofrequency, explained in 20 seconds', 'heat'],
  ['1_od_razu', '1', 'Instant', 'tightening', 'Heat contracts the collagen fibres you already have', 'layers'],
  ['2_nowy_kolagen', '2', 'New', 'collagen', 'Your skin builds fresh collagen over the next 6–12 weeks', 'collagen'],
  ['4_cta', '✦', 'No needles.', 'No downtime.', 'Door 8 · RF Firming Lift £69 <s>£90</s> · today only', 'noneedle'],
];
const reelPage = (inner) => `<div class="pg">${marble(RW, RH)}${inner}</div>`;
const boardFull = ([, n, t, a, sub, icon]) => reelPage(`
  ${LOGO(390, 150, 300)}
  <div class="abs" style="left:165px;top:320px;width:750px;height:750px;border-radius:50%;background:radial-gradient(circle,rgba(232,201,145,.75),rgba(232,201,145,0) 68%)"></div>
  <div class="abs" style="left:310px;top:395px">${badge(icon, 460)}</div>
  ${n ? `<div class="caps g abs" style="left:110px;top:330px;font-size:300px;line-height:1">${n}</div>` : ''}
  ${sphere(880, 470, 56)}${sphere(950, 380, 22, 'pearl')}${sphere(180, 900, 30, 'pearl')}${star4(900, 860, 26)}${dust(100, 330, 880, 700, 50)}
  <div class="abs" style="left:70px;right:70px;top:960px;text-align:center">
    <div class="caps" style="font-size:${t.length > 20 ? 84 : 116}px;color:#2a1f17">${t}</div>
    <div class="script g" style="font-size:${a.length > 18 ? 104 : 150}px;margin-top:4px;line-height:1.1">${a}</div></div>
  ${espBand(1320, 600, `<div class="abs" style="left:90px;right:90px;top:0;height:400px;display:flex;align-items:center;justify-content:center;text-align:center"><div class="body" style="color:#fbf1df;font-size:58px;line-height:1.22">${sub}</div></div>`)}
  ${LOGO(400, 1740, 280)}`);
const boardOv = ([, n, t, a, sub, icon]) => `<div class="pg"><div class="abs esp" style="left:60px;right:60px;top:220px;border-radius:30px;padding:34px 40px 38px;display:flex;align-items:center;gap:30px;box-shadow:0 30px 60px -20px rgba(0,0,0,.5);border:2px solid rgba(226,196,143,.6)">
  ${badge(icon, 150)}<div style="flex:1;text-align:left">${n ? `<div class="caps gl" style="font-size:40px">${n === '✦' ? '' : 'Nº ' + n}</div>` : ''}
  <div class="caps" style="font-size:54px;color:#fbf1df">${t}</div><div class="script gl" style="font-size:${a.length > 18 ? 58 : 80}px;line-height:1.1">${a}</div>
  <div class="body" style="font-size:31px;color:#e8dcc8;margin-top:6px">${sub}</div></div></div></div>`;
const baBoard = reelPage(`${LOGO(390, 130, 300)}
  <div class="abs" style="left:0;right:0;top:270px;text-align:center"><div class="lbl" style="color:#8a6534">Real client · RF</div><div class="script g" style="font-size:140px;margin-top:6px">Before &amp; after</div></div>
  ${photo('front_przed.jpg', 0, 500, 540, 1000, 'cover', 'center 40%')}${photo('front_po.jpg', 540, 500, 540, 1000, 'cover', 'center 40%')}
  ${fade('left:0;top:500px;width:1080px;height:160px;background:linear-gradient(180deg,#f6efe4,rgba(246,239,228,0))')}
  <div class="abs" style="left:538px;top:560px;width:4px;height:940px;background:linear-gradient(180deg,rgba(226,196,143,0),#e2c48f 20%,#e2c48f 80%,rgba(226,196,143,0))"></div>
  <div class="abs" style="left:0;width:540px;top:1400px;text-align:center"><span class="pill">Before</span></div>
  <div class="abs" style="left:540px;width:540px;top:1400px;text-align:center"><span class="pill">After</span></div>
  ${espBand(1500, 420, `<div class="abs" style="left:0;right:0;top:60px;text-align:center"><div class="caps gl" style="font-size:64px">RF Firming Lift</div><div class="lbl" style="color:#e2c48f;margin-top:20px;font-size:20px">Individual results vary</div></div>`)}
  ${LOGO(400, 1760, 280)}`);

// ------------------------------------------------------------------ stories (1080×1920)
const story = (inner, bottom) => reelPage(`${LOGO(390, 150, 300)}<div class="abs" style="left:80px;right:80px;top:330px;text-align:center">${inner}</div>
  ${sphere(920, 330, 50)}${sphere(980, 250, 18, 'pearl')}${star4(150, 320, 22)}${dust(60, 300, 960, 700, 40)}
  ${espBand(1440, 480, bottom || '')}${LOGO(400, 1760, 280)}`);
const bigIcon = (k) => `<div style="position:relative;display:flex;justify-content:center;margin-top:50px"><div class="abs" style="left:50%;top:50%;width:560px;height:560px;margin:-280px 0 0 -280px;border-radius:50%;background:radial-gradient(circle,rgba(232,201,145,.7),rgba(232,201,145,0) 68%)"></div>${badge(k, 360)}</div>`;
const STORIES = [
  ['07_1200_mit_czy_fakt_spf_dlonie', story(`<div class="script g" style="font-size:140px">Myth or fact?</div><div class="caps" style="font-size:88px;color:#2a1f17;margin-top:24px">SPF on your hands in winter is overkill</div>${bigIcon('hand')}`,
    `<div class="abs lbl" style="left:0;right:0;top:130px;text-align:center;color:#e2c48f;font-size:28px">Tap your answer ↓</div>`)],
  ['07_1300_odpowiedz', story(`<div class="lbl" style="color:#8a6534">The answer</div><div class="caps g" style="font-size:240px;line-height:1;margin-top:10px">Myth</div>${bigIcon('sun')}`,
    `<div class="abs" style="left:80px;right:80px;top:40px;height:270px;display:flex;align-items:center;justify-content:center;text-align:center;color:#fbf1df;font-size:52px;line-height:1.22"><div class="body" style="color:#fbf1df;font-size:52px;line-height:1.22">UVA reaches your skin <b style="color:#e9cd96">all year round</b>. Hands show sun spots first, so apply SPF after washing them.</div></div>`)],
  ['08_1200_suwak_igly', story(`<div class="script g" style="font-size:140px">Be honest</div><div class="caps" style="font-size:84px;color:#2a1f17;margin-top:24px">How scared are you of treatments with needles?</div>`,
    `<div class="abs lbl" style="left:0;right:0;top:130px;text-align:center;color:#e2c48f;font-size:28px">Slide ↓</div>`)],
  ['08_1300_bez_igiel', `<div class="pg">${marble(RW, RH)}${photo('rf1.jpg', 0, 0, 1080, 1100, '1080px auto', '0 -60px')}
    ${fade('left:0;top:600px;width:1080px;height:520px;background:linear-gradient(180deg,rgba(246,239,228,0),#f6efe4 85%)')}
    <div class="abs" style="left:80px;right:80px;top:860px;text-align:center"><div class="script g" style="font-size:130px">Good news</div><div class="caps" style="font-size:80px;color:#2a1f17;margin-top:14px">Firmer skin without a single needle</div></div>
    ${espBand(1380, 540, `<div class="abs body" style="left:80px;right:80px;top:56px;text-align:center;color:#fbf1df;font-size:44px">RF Firming Lift: gentle heat that tightens skin and boosts collagen. No downtime.</div><div class="abs" style="left:0;right:0;top:250px;text-align:center"><span class="pill" style="font-size:24px">Door 8 · £69 · today only</span></div>`)}
    ${LOGO(400, 1770, 280)}</div>`],
  ['09_1200_quiz_oczyszczanie', story(`<div class="script g" style="font-size:140px">Quiz</div><div class="caps" style="font-size:88px;color:#2a1f17;margin-top:20px">Which cleanse is the gentlest?</div>
    <div style="margin:50px auto 0;width:820px;text-align:left">${[['A', 'diamond', 'Diamond peel'], ['B', 'waves', 'Ultrasound cleanse'], ['C', 'scrub', 'Grainy scrub']].map(([l, k, t]) => `<div style="display:flex;align-items:center;gap:26px;padding:20px 30px;margin-bottom:22px;background:rgba(255,252,247,.92);border:1.5px solid rgba(176,138,82,.45);border-radius:24px">${badge(k, 90)}<span class="caps g" style="font-size:60px">${l}</span><span class="body" style="font-size:44px">${t}</span></div>`).join('')}</div>`,
    `<div class="abs lbl" style="left:0;right:0;top:130px;text-align:center;color:#e2c48f;font-size:28px">Tap your answer ↓</div>`)],
  ['09_1300_odpowiedz', story(`<div class="lbl" style="color:#8a6534">The answer</div><div class="caps g" style="font-size:240px;line-height:1;margin-top:10px">B</div><div class="script g" style="font-size:110px">Ultrasound cleanse</div>${bigIcon('waves')}`,
    `<div class="abs" style="left:80px;right:80px;top:40px;height:270px;display:flex;align-items:center;justify-content:center;text-align:center;color:#fbf1df;font-size:52px;line-height:1.22"><div class="body" style="color:#fbf1df;font-size:52px;line-height:1.22">SonoSilk loosens dirt with ultrasound, with <b style="color:#e9cd96">no friction at all</b>. Perfect for sensitive skin.</div></div>`)],
  ['12_1200_mit_czy_fakt_pory', story(`<div class="script g" style="font-size:140px">Myth or fact?</div><div class="caps" style="font-size:92px;color:#2a1f17;margin-top:24px">Hot water opens your pores</div>${bigIcon('shower')}`,
    `<div class="abs lbl" style="left:0;right:0;top:130px;text-align:center;color:#e2c48f;font-size:28px">Tap your answer ↓</div>`)],
  ['12_1300_odpowiedz', story(`<div class="lbl" style="color:#8a6534">The answer</div><div class="caps g" style="font-size:240px;line-height:1;margin-top:10px">Myth</div>${bigIcon('drop')}`,
    `<div class="abs" style="left:80px;right:80px;top:40px;height:270px;display:flex;align-items:center;justify-content:center;text-align:center;color:#fbf1df;font-size:52px;line-height:1.22"><div class="body" style="color:#fbf1df;font-size:52px;line-height:1.22">Pores have <b style="color:#e9cd96">no muscles</b>, so they can’t open or close. Hot water only dries your skin. Tonight: 5 winter habits that age your skin.</div></div>`)],
];

// ------------------------------------------------------------------ render
(async () => {
  const b = await chromium.launch();
  const jobs = [];
  E3.forEach((h, i) => jobs.push([h, `karuzela_E3_09-12/slajd_${i + 1}.png`, W, H]));
  E4.forEach((h, i) => jobs.push([h, `karuzela_E4_12-12/slajd_${i + 1}.png`, W, H]));
  for (const [dir, set] of [['rolka_E1_07-12', E1], ['rolka_E2_08-12', E2]]) for (const bd of set) {
    jobs.push([boardFull(bd), `${dir}/pelne/${bd[0]}.png`, RW, RH]);
    jobs.push([boardOv(bd), `${dir}/nakladki_na_wideo/${bd[0]}.png`, RW, RH, true]);
  }
  jobs.push([baBoard, 'rolka_E2_08-12/pelne/3_przed_po.png', RW, RH]);
  STORIES.forEach(([n, h]) => jobs.push([h, `stories/${n}.png`, RW, RH]));
  const only = process.argv[2];
  let i = 0;
  for (const [html, out, w, h, tr] of jobs) {
    if (only && !out.includes(only)) continue;
    const p = await b.newPage({viewport: {width: w, height: h}});
    const tmp = path.join(D, `_tmp${i++}.html`);
    fs.writeFileSync(tmp, HEAD(w, h, tr) + html + '</body></html>');
    await p.goto('file://' + tmp, {waitUntil: 'networkidle'});
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(250);
    fs.mkdirSync(path.dirname(path.join(OUT, out)), {recursive: true});
    await p.screenshot({path: path.join(OUT, out), omitBackground: !!tr});
    fs.unlinkSync(tmp); await p.close(); console.log('ok', out);
  }
  await b.close();
})();
