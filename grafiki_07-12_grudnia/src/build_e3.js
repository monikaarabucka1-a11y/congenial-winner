// node build_e3.js [nr] — karuzela E3 (9.12) „Not every cleanse is the same” — styl v4 (wzory: duże zdjęcie, złote linie, pigułki z ikonami, pędzel)
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const D = __dirname, OUTDIR = path.join(D, '..', 'karuzela_E3_09-12');
const W = 1080, H = 1350;

const CSS = `
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${W}px;height:${H}px}
body{font-family:Montserrat,sans-serif;color:#2a1f17;overflow:hidden}
.pg{position:relative;width:${W}px;height:${H}px;overflow:hidden;background:radial-gradient(ellipse at 78% 18%,#fffaf1 0%,#f6ebdb 42%,#ead8bd 100%)}
.a{position:absolute}
.cz{font-family:Cinzel,serif;font-weight:600;text-transform:uppercase;line-height:1.02;letter-spacing:.01em}
.g{background:linear-gradient(180deg,#d8b26f 0%,#a57a3d 48%,#c39a5c 70%,#e2c48c 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.gl{background:linear-gradient(180deg,#f8e6bd 0%,#dcb878 50%,#f3dcaa 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.sc{font-family:'Great Vibes',cursive;line-height:1}
.lb{font-size:22px;font-weight:500;letter-spacing:.34em;text-transform:uppercase;color:#5e4b3b}
.bd{font-family:'Cormorant Garamond',serif;font-weight:600;color:#3a2b20;line-height:1.2}
.pearl::before{content:'';position:absolute;left:18%;top:10%;width:38%;height:24%;border-radius:50%;background:radial-gradient(ellipse,rgba(255,255,255,.95),rgba(255,255,255,0) 70%);transform:rotate(-25deg)}
.pearl{position:relative;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none;
 background:radial-gradient(circle at 34% 28%,#ffffff 0%,#fdf7ee 35%,#efdfc6 75%,#dcc197 100%);
 box-shadow:inset 0 0 0 3px rgba(255,255,255,.85),0 0 0 1.5px rgba(176,138,82,.6),0 16px 28px -12px rgba(110,75,30,.45)}
.ring{border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none;border:2px solid #b8904f;background:rgba(255,251,244,.75);box-shadow:0 0 0 7px rgba(255,251,244,.45),0 0 0 8px rgba(184,144,79,.35)}
.box{position:absolute;border:2px solid #c49d5e;border-radius:18px;background:linear-gradient(180deg,rgba(255,252,246,.88),rgba(250,240,224,.8));box-shadow:0 18px 34px -22px rgba(110,75,30,.5)}
.box::after{content:"";position:absolute;left:50%;bottom:-9px;width:14px;height:14px;margin-left:-7px;background:#b8904f;transform:rotate(45deg)}
.pill{position:absolute;display:flex;align-items:center;gap:30px;border-radius:120px 0 0 120px;padding:16px 40px 16px 16px;
 background:linear-gradient(90deg,rgba(255,253,248,.96),rgba(248,238,222,.92));box-shadow:0 18px 30px -18px rgba(110,75,30,.5),inset 0 0 0 1.5px rgba(196,157,94,.45)}
.out{position:absolute;display:inline-flex;align-items:center;gap:22px;border:2px solid #b8904f;border-radius:60px;padding:16px 42px;font-size:22px;letter-spacing:.3em;font-weight:500;color:#5e4b3b;background:rgba(255,251,244,.6)}
.dark{background:linear-gradient(180deg,#4a3527,#2b1e16);color:#f3e3c4}
.ph{position:absolute;background-repeat:no-repeat}
.dv{display:flex;align-items:center;gap:22px}.dv i{flex:1;height:1.5px;background:linear-gradient(90deg,rgba(184,144,79,0),#b8904f,rgba(184,144,79,0))}
`;
const HEAD = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,600&family=Great+Vibes&family=Montserrat:wght@400;500;600&display=block" rel="stylesheet">
<style>${CSS}</style></head><body>`;

// ---------- helpers
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
let uid = 0;
function bokeh(n = 18, area = [0, 0, W, H]) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const r = 10 + rnd() * 60, x = area[0] + rnd() * area[2], y = area[1] + rnd() * area[3];
    s += `<div class="a" style="left:${x - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:radial-gradient(circle,rgba(247,214,150,${(.35 + rnd() * .4).toFixed(2)}),rgba(247,214,150,0) 70%);filter:blur(${(1 + rnd() * 4).toFixed(1)}px)"></div>`;
  }
  return s;
}
function glitter(x, y, w, h, n = 60) {
  let s = '';
  for (let i = 0; i < n; i++) s += `<circle cx="${(rnd() * w).toFixed(0)}" cy="${(rnd() * h).toFixed(0)}" r="${(.6 + rnd() * 2.6).toFixed(1)}" fill="${rnd() > .5 ? '#d4a95e' : '#f6dfae'}" opacity="${(.4 + rnd() * .6).toFixed(2)}"/>`;
  return `<svg class="a" style="left:${x}px;top:${y}px;filter:drop-shadow(0 0 3px rgba(240,200,120,.9))" width="${w}" height="${h}">${s}</svg>`;
}
const spark = (x, y, r, c = '#c99c58') => `<svg class="a" style="left:${x - r}px;top:${y - r}px;overflow:visible;filter:drop-shadow(0 0 ${r / 2}px rgba(245,205,130,.8))" width="${2 * r}" height="${2 * r}"><path d="M${r},0 Q${r * 1.1},${r * .9} ${2 * r},${r} Q${r * 1.1},${r * 1.1} ${r},${2 * r} Q${r * .9},${r * 1.1} 0,${r} Q${r * .9},${r * .9} ${r},0Z" fill="${c}"/></svg>`;
const frame = () => `<div class="a" style="inset:22px;border:1.5px solid rgba(184,144,79,.75);border-radius:6px;pointer-events:none;z-index:50"></div>`;
const LOGO = (x, y, w) => `<img class="a" src="logo_light.png" style="left:${x}px;top:${y}px;width:${w}px">`;
const ph = (src, x, y, w, h, size, pos, extra = '') => `<div class="ph" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background-image:url(${src});background-size:${size};background-position:${pos};${extra}"></div>`;
const fade = (css) => `<div class="a" style="${css}"></div>`;
function brush(x, y, w, h, inner) {
  const id = 'b' + (uid++);
  return `<svg class="a" style="left:${x}px;top:${y}px;overflow:visible" width="${w}" height="${h}"><defs>
   <filter id="f${id}" x="-5%" y="-30%" width="110%" height="160%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.6" numOctaves="3" seed="${4 + uid}"/><feDisplacementMap in="SourceGraphic" scale="${h * .35}"/></filter>
   <linearGradient id="g${id}" x1="0" x2="1"><stop offset="0" stop-color="#d6ae69" stop-opacity="0"/><stop offset=".07" stop-color="#d9b46f"/><stop offset=".45" stop-color="#f1d79f"/><stop offset=".75" stop-color="#d7b06c"/><stop offset=".95" stop-color="#c49a58" stop-opacity=".9"/><stop offset="1" stop-color="#c49a58" stop-opacity="0"/></linearGradient></defs>
   <rect x="0" y="${h * .14}" width="${w}" height="${h * .72}" rx="${h * .2}" fill="url(#g${id})" filter="url(#f${id})"/></svg>
   <div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;display:flex;align-items:center;justify-content:center">${inner}</div>`;
}
function seal(x, y, r, text) {
  return `<div class="a" style="left:${x - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#f6dca6,#d2a964 45%,#a87c3c 100%);box-shadow:0 20px 40px -14px rgba(100,65,25,.6),inset 0 0 0 6px rgba(255,240,205,.35);display:flex;align-items:center;justify-content:center;text-align:center;transform:rotate(-8deg)">
   ${glitter(0, 0, 2 * r, 2 * r, 70).replace('class="a"', 'class="a" ')}<div class="sc" style="position:relative;color:#fff8e8;font-size:${r * .36}px;line-height:1.05;text-shadow:0 2px 6px rgba(90,55,20,.4)">${text}</div></div>`;
}

// line icons (viewBox 64), gold outline
const I = {
  bubbles: '<circle cx="24" cy="38" r="13"/><circle cx="44" cy="20" r="9"/><circle cx="47" cy="45" r="6"/><path d="M17 33a8 8 0 0 1 6-6M40 16a4 4 0 0 1 4-3"/>',
  waves: '<circle cx="32" cy="32" r="6"/><path d="M21 21a16 16 0 0 0 0 22M43 21a16 16 0 0 1 0 22M14 14a26 26 0 0 0 0 36M50 14a26 26 0 0 1 0 36"/>',
  diamond: '<path d="M17 14h30l10 13-25 27L7 27Z"/><path d="M7 27h50M25 14l-5 13 12 27 12-27-5-13"/>',
  drop: '<path d="M32 7C24 19 15 28 15 39a17 17 0 0 0 34 0C49 28 40 19 32 7Z"/><path d="M23 40a9 9 0 0 0 9 9"/>',
  dropdots: '<path d="M30 9C23 20 15 28 15 38a15 15 0 0 0 30 0C45 28 37 20 30 9Z"/><circle cx="50" cy="16" r="2"/><circle cx="54" cy="26" r="2.5"/><circle cx="48" cy="34" r="1.6"/><circle cx="24" cy="40" r="1.6"/><circle cx="31" cy="46" r="1.6"/><circle cx="33" cy="36" r="1.6"/>',
  pollution: '<path d="M15 42h32a10 10 0 0 0 0-20 14 14 0 0 0-27-2A11 11 0 0 0 15 42Z"/><circle cx="21" cy="51" r="2"/><circle cx="32" cy="55" r="2"/><circle cx="43" cy="51" r="2"/>',
  layers: '<path d="M32 9 56 21 32 33 8 21Z"/><path d="m8 31 24 12 24-12M8 41l24 12 24-12"/>',
  sparkle: '<path d="M28 8c2 13 6 20 20 24-14 4-18 11-20 24-2-13-6-20-20-24 14-4 18-11 20-24Z"/><path d="M50 8v8M46 12h8M50 44v6M47 47h6"/>',
  leaf: '<path d="M13 51C13 27 29 13 53 11c-2 24-16 40-40 40Z"/><path d="M13 51 37 27"/>',
  face: '<path d="M32 8c-11 0-18 9-18 21 0 13 8 27 18 27s18-14 18-27C50 17 43 8 32 8Z"/><path d="M24 30q3-2 6 0M34 30q3-2 6 0M27 43q5 4 10 0"/>',
  shield: '<path d="M32 7 51 14v15c0 14-8 23-19 27C21 52 13 43 13 29V14Z"/><path d="m24 31 6 6 11-12"/>',
  vacuum: '<path d="M26 8h12v14H26zM29 22v10h6V22"/><path d="M20 42c4-6 20-6 24 0M14 52c8-9 28-9 36 0"/><path d="M32 36v-2"/>',
  wand: '<path d="M14 50 40 24"/><rect x="38" y="12" width="12" height="18" rx="3" transform="rotate(45 44 21)"/><path d="M10 54l4-4"/><path d="M50 40v6M47 43h6M22 14v5M19.5 16.5h5"/>',
  serum: '<path d="M26 22h12v30a6 6 0 0 1-6 6 6 6 0 0 1-6-6Z"/><path d="M28 22v-6h8v6M30 16V8h4v8"/><path d="M26 36h12"/>',
  calm: '<path d="M10 40c6-6 12-6 18 0s12 6 18 0 8-4 8-4"/><path d="M10 28c6-6 12-6 18 0s12 6 18 0 8-4 8-4"/>',
  clock: '<circle cx="32" cy="32" r="24"/><path d="M32 18v15l9 6"/>',
  calendar: '<rect x="10" y="14" width="44" height="40" rx="5"/><path d="M10 26h44M22 8v10M42 8v10"/><path d="m24 40 6 6 11-11"/>',
  chat: '<path d="M9 13h46v31H28l-12 10V44H9Z"/><path d="M19 25h26M19 33h16"/>',
  pin: '<path d="M32 58S14 38 14 25a18 18 0 0 1 36 0c0 13-18 33-18 33Z"/><circle cx="32" cy="25" r="7"/>',
  bookmark: '<path d="M18 8h28v48L32 46 18 56Z"/>',
  glow: '<circle cx="32" cy="32" r="11"/><path d="M32 8v7M32 49v7M8 32h7M49 32h7M15 15l5 5M44 44l5 5M15 49l5-5M44 20l5-5"/>',
  pores: '<circle cx="32" cy="32" r="24"/><circle cx="24" cy="26" r="3"/><circle cx="38" cy="22" r="2"/><circle cx="40" cy="36" r="3.5"/><circle cx="26" cy="42" r="2.5"/><circle cx="33" cy="31" r="1.5"/>',
  heart: '<path d="M32 54S9 40 9 24a12 12 0 0 1 23-5 12 12 0 0 1 23 5c0 16-23 30-23 30Z"/>',
  gift: '<rect x="10" y="26" width="44" height="28" rx="3"/><rect x="7" y="18" width="50" height="9" rx="2"/><path d="M32 18v36M32 18c-4-10-16-12-16-4 0 4 8 4 16 4ZM32 18c4-10 16-12 16-4 0 4-8 4-16 4Z"/>',
  eye: '<path d="M6 32s10-16 26-16 26 16 26 16-10 16-26 16S6 32 6 32Z"/><circle cx="32" cy="32" r="8"/>',
};
let icn = 0;
const ic = (k, sz, c = '#a67b3f', sw = 2) => {
  if (c !== '#a67b3f') return `<svg width="${sz}" height="${sz}" viewBox="0 0 64 64" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;
  const id = 'ig' + (icn++);
  return `<svg width="${sz}" height="${sz}" viewBox="0 0 64 64" fill="none" stroke="url(#${id})" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#d9b56f"/><stop offset=".5" stop-color="#9a6f34"/><stop offset="1" stop-color="#c79c58"/></linearGradient></defs>${I[k]}</svg>`;
};
const pearl = (k, sz) => `<div class="pearl" style="width:${sz}px;height:${sz}px">${ic(k, sz * .56, '#a67b3f', 2.4)}</div>`;
const ring = (k, sz) => `<div class="ring" style="width:${sz}px;height:${sz}px">${ic(k, sz * .56, '#a67b3f', 2.2)}</div>`;
const arrow = (x, y) => `<svg class="a" style="left:${x}px;top:${y}px" width="44" height="20" viewBox="0 0 44 20"><path d="M2 10h34M28 3l9 7-9 7" fill="none" stroke="#b8904f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const bottomBand = (right = '<span class="sc" style="font-size:44px;color:#e9cd96">Clean skin, real glow</span>') => `<div class="a dark" style="left:0;right:0;bottom:0;height:118px;display:flex;align-items:center;justify-content:space-between;padding:0 70px">
  <div style="display:flex;align-items:center;gap:16px">${ic('pin', 40, '#e2c48f')}<div style="font-size:18px;letter-spacing:.24em;line-height:1.5;color:#f3e3c4">ELYSIUM CLINIC<br><span style="color:#cdb48a">5 PECKOVER ST · BRADFORD</span></div></div>
  <div style="width:1.5px;height:60px;background:rgba(226,196,143,.5)"></div>${right}</div>`;
const swipe = (x, y) => `<div class="out" style="left:${x}px;top:${y}px">SWIPE TO LEARN MORE <svg width="46" height="16" viewBox="0 0 46 16"><path d="M2 8h40M35 2l7 6-7 6" fill="none" stroke="#8a6534" stroke-width="2" stroke-linecap="round"/></svg></div>`;
const counter = (t, light) => `<div class="a" style="right:58px;top:52px;font-size:19px;letter-spacing:.3em;font-weight:600;color:${light ? '#fff4dc' : '#8a6534'};z-index:60">${t}</div>`;

// illustrations (for treatment slides)
const glowBg = (cx, cy, r) => `<div class="a" style="left:${cx - r}px;top:${cy - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:radial-gradient(circle,rgba(255,236,196,.95),rgba(240,208,150,.45) 40%,rgba(240,208,150,0) 70%)"></div>`;
const bub = (x, y, r) => `<div class="a" style="left:${x - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:radial-gradient(circle at 30% 28%,rgba(255,255,255,.98) 0 6%,rgba(255,255,255,.35) 12%,rgba(255,248,235,.06) 45%,rgba(214,182,128,.35) 82%,rgba(255,255,255,.85) 98%);border:1.5px solid rgba(255,255,255,.95);box-shadow:inset -10px -12px 24px rgba(190,150,90,.3),0 14px 28px -10px rgba(120,90,50,.3)"></div>`;
const gsph = (x, y, r) => `<div class="a" style="left:${x - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:radial-gradient(circle at 32% 28%,#fffaf0 0%,#f6e4bd 14%,#d8b06c 40%,#a87b3e 68%,#6b4a1f 94%);box-shadow:0 24px 40px -10px rgba(110,75,30,.45)"></div>`;
function artH(cx, cy) {
  const B = [[0, 0, 150], [-175, -110, 64], [170, -150, 86], [185, 110, 56], [-150, 150, 46], [20, -235, 38], [-250, 20, 30], [255, -10, 26], [70, 205, 34]];
  return glowBg(cx, cy, 340) + B.map(([x, y, r]) => bub(cx + x, cy + y, r)).join('') + `<div class="a cz g" style="left:${cx - 100}px;top:${cy - 52}px;width:200px;text-align:center;font-size:96px">H<span style="font-size:.5em">2</span></div>`;
}
function artS(cx, cy) {
  let r = '';
  for (let i = 1; i <= 6; i++) r += `<circle cx="300" cy="300" r="${70 + i * 36}" fill="none" stroke="#b08a52" stroke-width="${4 - i * .45}" opacity="${1 - i * .13}" ${i % 2 ? '' : 'stroke-dasharray="2 10" stroke-linecap="round"'}/>`;
  return glowBg(cx, cy, 340) + `<svg class="a" style="left:${cx - 300}px;top:${cy - 300}px" width="600" height="600" viewBox="0 0 600 600">${r}<path d="M40 300c20-40 40-40 60 0s40 40 60 0M440 300c20-40 40-40 60 0s40 40 60 0" fill="none" stroke="#9c7542" stroke-width="5" stroke-linecap="round"/></svg>` + gsph(cx, cy, 72) + bub(cx + 200, cy - 190, 26) + bub(cx - 210, cy + 180, 30) + bub(cx + 170, cy + 210, 16);
}
function artD(cx, cy) {
  const f = [['M150 40h300l-60 100h-180Z', 'a'], ['M150 40 90 140h120Z', 'b'], ['M450 40l60 100H390Z', 'b'], ['M90 140h120l90 320Z', 'c'], ['M510 140H390l-90 320Z', 'd'], ['M210 140h180l-90 320Z', 'e']];
  return glowBg(cx, cy, 340) + `<svg class="a" style="left:${cx - 230}px;top:${cy - 200}px;overflow:visible;filter:drop-shadow(0 30px 30px rgba(110,75,30,.35))" width="460" height="384" viewBox="0 0 600 500">
  <defs><linearGradient id="da" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e9cf9f"/></linearGradient>
  <linearGradient id="db" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3dcae"/><stop offset="1" stop-color="#c49a5a"/></linearGradient>
  <linearGradient id="dc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6c88f"/><stop offset="1" stop-color="#9c7542"/></linearGradient>
  <linearGradient id="dd" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d1aa6a"/><stop offset="1" stop-color="#7b5626"/></linearGradient>
  <linearGradient id="de" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdf3df"/><stop offset="1" stop-color="#d9b77c"/></linearGradient></defs>
  ${f.map(([d, k]) => `<path d="${d}" fill="url(#d${k})" stroke="#fff6e2" stroke-width="2.5" stroke-linejoin="round"/>`).join('')}</svg>` + spark(cx + 170, cy - 200, 30, '#fff1cf') + spark(cx - 200, cy + 110, 18) + spark(cx + 220, cy + 60, 12);
}

// ---------- slides
const S = [];

// 1 · COVER
S.push(`${ph('oxi.jpg', 330, 0, 750, H, 'auto 1350px', '-230px 0')}
  ${fade('left:330px;top:0;width:420px;height:1350px;background:linear-gradient(90deg,#f6ebdb 0%,rgba(246,235,219,.85) 35%,rgba(246,235,219,0) 100%)')}
  ${fade('left:0;top:0;width:330px;height:1350px;background:#f6ebdb')}
  ${fade('left:0;top:0;width:1080px;height:1350px;background:radial-gradient(ellipse at 10% 40%,rgba(255,250,240,.7),rgba(255,250,240,0) 55%)')}
  ${bokeh(14, [0, 0, 500, 1350])}
  <div class="a" style="left:62px;top:60px;width:2px;height:1230px;background:linear-gradient(180deg,rgba(184,144,79,0),#b8904f 15%,#b8904f 85%,rgba(184,144,79,0))"></div>
  ${LOGO(92, 80, 330)}
  <div class="a lb" style="left:96px;top:300px">Skin education</div>
  <div class="a" style="left:92px;top:350px;width:640px">
    <div class="cz" style="font-size:86px;color:#2a1f17">Not every</div>
    <div class="cz g" style="font-size:104px">cleanse</div>
    <div class="cz" style="font-size:86px;color:#2a1f17">is the same.</div></div>
  <div class="a" style="left:96px;top:690px;width:150px;height:3px;background:#b8904f"></div>
  ${[['bubbles', 'Hydrogen', 'Pure Glow'], ['waves', 'Ultrasound', 'SonoSilk Crystal Cleanse'], ['diamond', 'Diamond', 'Radiance Peel']].map(([k, t, s], i) => `
   <div class="a" style="left:90px;top:${740 + i * 150}px;display:flex;align-items:center;gap:34px">${pearl(k, 124)}
    <div><div style="font-size:30px;letter-spacing:.28em;font-weight:500;color:#2a1f17">${t.toUpperCase()}</div><div class="sc" style="font-size:44px;color:#a67b3f;margin-top:2px">${s}</div></div></div>`).join('')}
  ${swipe(92, 1200)}
  ${counter('01 / 08', true)}${frame()}`);

// 2 · PROBLEM
S.push(`${ph('rf1.jpg', 500, 0, 580, 760, 'auto 950px', '-130px -30px')}
  ${fade('left:490px;top:0;width:600px;height:770px;background:linear-gradient(90deg,#f6ebdb 0%,#f6ebdb 4%,rgba(246,235,219,.6) 30%,rgba(246,235,219,0) 60%),linear-gradient(0deg,#f4e8d6 0%,rgba(244,232,214,0) 40%)')}
  ${bokeh(10, [0, 0, 600, 900])}
  ${LOGO(70, 70, 250)}
  <div class="a lb" style="left:74px;top:250px">Skin education</div>
  <div class="a" style="left:70px;top:296px;width:560px">
    <div class="cz" style="font-size:64px;color:#2a1f17">Why</div>
    <div class="cz g" style="font-size:110px">washing</div>
    <div class="cz" style="font-size:64px;color:#2a1f17">isn’t enough</div>
    <div class="a" style="left:0;top:270px;width:520px" ><div class="dv"><i></i>${ic('heart', 30, '#b8904f', 2)}<i></i></div></div>
    <div class="sc" style="font-size:62px;color:#8a6534;margin-top:70px">even with the best cleanser</div></div>
  ${[['dropdots', 'Sebum, SPF', '& make-up build up in pores'], ['layers', 'Dead cells', 'pile up and dull your tone'], ['pollution', 'Heating', '& city air clog winter skin']].map(([k, a, b], i) => `
   <div class="a" style="left:70px;top:${700 + i * 112}px;display:flex;align-items:center;gap:26px">${ring(k, 92)}
    <div><div style="font-size:25px;letter-spacing:.2em;font-weight:500;color:#2a1f17">${a.toUpperCase()}</div><div style="font-size:25px;letter-spacing:.06em;color:#a67b3f;font-weight:600;margin-top:4px">${b}</div></div></div>`).join('')}
  ${[['-172px -358px', 'Blocked pores'], ['-44px -423px', 'Uneven tone'], ['-163px -98px', 'Rough texture']].map(([pos, t], i) => `
   <div class="a" style="left:${150 + i * 290}px;top:1030px;width:200px;text-align:center">
    <div style="width:150px;height:150px;margin:0 auto;border-radius:50%;background:url(front_przed.jpg) ${pos}/650px auto no-repeat;box-shadow:0 0 0 5px #fbf3e6,0 0 0 7px #c49d5e,0 22px 40px -14px rgba(90,60,25,.55)"></div>
    <div style="margin-top:16px;font-size:16px;letter-spacing:.2em;font-weight:600;color:#5e4b3b">${t.toUpperCase()}</div></div>`).join('')}
  <div class="a" style="left:70px;right:70px;top:1000px"><div class="dv"><i></i></div></div>
  ${bottomBand('<span class="sc" style="font-size:42px;color:#e9cd96">A professional cleanse reaches deeper</span>')}
  ${counter('02 / 08')}${frame()}`);

// 3–5 · TREATMENTS
function treatment({no, opt, name, name2, tagline, price, bestIcon, best, art, seal: sl, steps, benefits}) {
  return `${art}${bokeh(12, [520, 60, 540, 560])}
  ${LOGO(70, 66, 230)}
  <div class="a sc" style="right:80px;top:96px;font-size:58px;color:#a67b3f">${opt}</div>
  <div class="a" style="left:70px;top:200px;width:600px">
    <div class="lb" style="font-size:20px">Deep cleansing facial</div>
    <div class="cz g" style="font-size:${name.length > 7 ? 92 : 108}px;margin-top:14px">${name}</div>
    <div class="cz" style="font-size:60px;color:#2a1f17;margin-top:2px">${name2}</div>
    <div style="width:470px;margin-top:22px" class="dv"><i></i>${ic('heart', 26, '#b8904f', 2)}<i></i></div>
    <div style="font-size:24px;letter-spacing:.18em;font-weight:500;color:#5e4b3b;margin-top:18px;line-height:1.5">${tagline}</div></div>
  <div class="box" style="left:70px;top:610px;width:250px;height:190px;text-align:center;padding-top:22px">
    <div style="font-size:18px;letter-spacing:.28em;font-weight:600;color:#5e4b3b">PER VISIT</div>
    <div class="cz g" style="font-size:96px;margin-top:6px">${price}</div></div>
  <div class="box" style="left:345px;top:610px;width:340px;height:190px;padding:22px 26px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px">
    ${ic(bestIcon, 54, '#a67b3f', 2)}<div style="font-size:17px;letter-spacing:.28em;font-weight:600;color:#5e4b3b">BEST FOR</div>
    <div class="bd" style="font-size:30px;line-height:1.1">${best}</div></div>
  ${sl}
  <div class="a" style="left:70px;right:70px;top:845px" class="dv"><div class="dv"><i></i><span style="font-size:20px;letter-spacing:.3em;font-weight:600;color:#5e4b3b">HOW IT WORKS · 3 STEPS</span><i></i></div></div>
  ${steps.map(([k, t], i) => `<div class="a" style="left:${110 + i * 310}px;top:905px;width:240px;text-align:center">
     <div style="position:relative;display:inline-block">${ring(k, 132)}<div class="a" style="left:-6px;top:-6px;width:42px;height:42px;border-radius:50%;background:linear-gradient(180deg,#d4b074,#9f7a45);color:#fff;font-family:Cinzel;font-weight:700;font-size:22px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 10px rgba(110,75,30,.4)">${i + 1}</div></div>
     <div style="font-size:19px;letter-spacing:.12em;font-weight:600;color:#2a1f17;margin-top:18px;line-height:1.45">${t}</div></div>`).join('')}
  ${arrow(340, 960)}${arrow(650, 960)}
  <div class="a" style="left:40px;right:40px;top:1128px;height:100px;display:flex;align-items:center;justify-content:space-around">
   ${benefits.map(([k, t], i) => `${i ? '<div style="width:1.5px;height:80px;background:linear-gradient(180deg,rgba(184,144,79,0),#b8904f,rgba(184,144,79,0))"></div>' : ''}<div style="display:flex;align-items:center;gap:16px">${ic(k, 58, '#a67b3f', 2.2)}<span class="bd" style="font-size:32px;line-height:1.02">${t}</span></div>`).join('')}</div>
  ${bottomBand()}
  ${counter(no)}${frame()}`;
}
S.push(treatment({no: '03 / 08', opt: 'Option 1', name: 'Hydrogen', name2: 'Pure Glow', tagline: 'FOR CLEAR, FRESH<br>AND GLOWING SKIN', price: '£75', bestIcon: 'pores', best: 'Oily, congested, grey &amp; tired skin', art: artH(850, 410),
  seal: seal(940, 700, 108, 'Zero<br>downtime'),
  steps: [['bubbles', 'HYDROGEN WATER<br>LOOSENS OIL'], ['vacuum', 'GENTLE SUCTION<br>LIFTS IMPURITIES'], ['serum', 'SERUM INFUSION<br>FOR GLOW']],
  benefits: [['pores', 'Clear<br>pores'], ['drop', 'Deep<br>hydration'], ['glow', 'Instant<br>glow']]}));
S.push(treatment({no: '04 / 08', opt: 'Option 2', name: 'SonoSilk', name2: 'Crystal Cleanse', tagline: 'FOR SENSITIVE<br>AND REACTIVE SKIN', price: '£65', bestIcon: 'face', best: 'Sensitive, reactive &amp; redness-prone', art: artS(810, 400),
  seal: seal(940, 700, 108, 'No<br>friction'),
  steps: [['drop', 'SKIN IS CLEANSED<br>AND SOFTENED'], ['waves', 'ULTRASOUND<br>LIFTS OUT DIRT'], ['calm', 'SOOTHING<br>FINISH']],
  benefits: [['leaf', 'Gentle<br>&amp; calm'], ['shield', 'Barrier<br>friendly'], ['face', 'Event-ready<br>skin']]}));
S.push(treatment({no: '05 / 08', opt: 'Option 3', name: 'Diamond', name2: 'Radiance Peel', tagline: 'FOR SMOOTH, EVEN<br>AND BRIGHT SKIN', price: '£70', bestIcon: 'layers', best: 'Rough, uneven &amp; dull skin', art: artD(860, 420),
  seal: seal(940, 700, 108, 'Silky<br>smooth'),
  steps: [['diamond', 'DIAMOND TIP<br>POLISHES SKIN'], ['vacuum', 'SUCTION REMOVES<br>DEAD CELLS'], ['sparkle', 'SMOOTH,<br>BRIGHT FINISH']],
  benefits: [['layers', 'Even<br>texture'], ['glow', 'Brighter<br>tone'], ['sparkle', 'Make-up<br>sits better']]}));

// 6 · GUIDE (as „5 things” layout)
S.push(`${ph('z_model.jpg', 0, 560, 620, 790, 'auto 860px', '-150px 0', 'filter:sepia(.28) saturate(.95) brightness(1.06)')}
  ${fade('left:0;top:560px;width:620px;height:790px;background:linear-gradient(180deg,#f3e6d2 0%,rgba(243,230,210,.85) 12%,rgba(243,230,210,0) 40%),linear-gradient(90deg,rgba(243,230,210,.9) 0%,rgba(243,230,210,0) 10%),linear-gradient(270deg,rgba(243,230,210,1) 0%,rgba(243,230,210,0) 45%)')}
  ${bokeh(12, [0, 0, 1080, 600])}
  ${LOGO(415, 58, 250)}
  <div class="a" style="left:300px;top:225px;width:480px;height:2px;background:linear-gradient(90deg,rgba(184,144,79,0),#b8904f,rgba(184,144,79,0))"></div>
  <div class="a cz g" style="left:50px;top:240px;font-size:330px;line-height:1">3</div>
  <div class="a" style="left:270px;top:280px">
    <div class="cz" style="font-size:72px;color:#2a1f17">Cleanses</div>
    <div class="cz" style="font-size:72px;color:#2a1f17">for 3 skin</div>
    <div class="cz" style="font-size:72px;color:#2a1f17">types</div></div>
  ${brush(230, 500, 560, 100, '<span class="cz" style="font-size:46px;color:#3a2810;letter-spacing:.06em">Quick guide</span>')}
  ${[['bubbles', 'Oily or congested', 'Hydrogen Pure Glow', '£75'], ['waves', 'Sensitive or reactive', 'SonoSilk Crystal Cleanse', '£65'], ['diamond', 'Rough or dull', 'Diamond Radiance Peel', '£70']].map(([k, a, b, p], i) => `
   <div class="pill" style="left:470px;right:0;top:${650 + i * 175}px;height:150px">${pearl(k, 118)}
    <div style="flex:1"><div class="cz" style="font-size:25px;color:#2a1f17;white-space:nowrap">${a}</div><div class="bd" style="font-size:31px;color:#8a6534;margin-top:4px">${b}</div></div>
    <div class="cz g" style="font-size:52px">${p}</div></div>`).join('')}
  <div class="a" style="left:300px;top:1185px;display:flex;align-items:center;gap:20px;padding:16px 40px;border-radius:60px;border:2px solid #b8904f;background:linear-gradient(180deg,rgba(255,250,240,.95),rgba(246,232,206,.95));box-shadow:0 16px 30px -18px rgba(110,75,30,.6)">
    ${ic('chat', 44, '#a67b3f', 2)}<span class="cz" style="font-size:28px;color:#2a1f17">Not sure? Send me “CLEAN”</span></div>
  ${counter('06 / 08')}${frame()}`);

// 7 · HOW OFTEN
S.push(`${ph('gabinet.jpg', 0, 0, W, 600, '1300px auto', '-120px -200px')}
  ${fade('left:0;top:0;width:1080px;height:610px;background:linear-gradient(180deg,rgba(246,235,219,.96) 0%,rgba(246,235,219,.6) 14%,rgba(246,235,219,0) 28%,rgba(246,235,219,0) 40%,rgba(246,235,219,.9) 72%,#f6ebdb 92%)')}
  ${LOGO(70, 60, 250)}
  <div class="a" style="left:0;right:0;top:450px;text-align:center">
    <div class="sc" style="font-size:100px;color:#a67b3f">How often?</div>
    <div class="cz" style="font-size:84px;color:#2a1f17;margin-top:-6px">Every <span class="g">4 weeks</span></div></div>
  <div class="a" style="left:70px;right:70px;top:680px"><div class="dv"><i></i><span style="font-size:20px;letter-spacing:.3em;font-weight:600;color:#5e4b3b">YOUR 28-DAY SKIN CYCLE</span><i></i></div></div>
  ${[['layers', 'DAY 1', 'New cells<br>form deep down'], ['glow', 'DAY 14', 'They rise<br>to the surface'], ['pores', 'DAY 21', 'Old cells<br>pile up'], ['face', 'DAY 28', 'Dull layer,<br>clogged pores']].map(([k, d, t], i) => `
   <div class="a" style="left:${60 + i * 245}px;top:740px;width:220px;text-align:center">
    <div style="position:relative;display:inline-block">${ring(k, 120)}<div class="a" style="left:-8px;top:-8px;width:40px;height:40px;border-radius:50%;background:linear-gradient(180deg,#d4b074,#9f7a45);color:#fff;font-family:Cinzel;font-weight:700;font-size:20px;display:flex;align-items:center;justify-content:center">${i + 1}</div></div>
    <div class="cz g" style="font-size:32px;margin-top:16px">${d}</div><div class="bd" style="font-size:29px;line-height:1.1;margin-top:4px">${t}</div></div>`).join('')}
  ${arrow(272, 790)}${arrow(517, 790)}${arrow(762, 790)}
  <div class="box" style="left:110px;right:110px;top:1010px;height:150px;display:flex;align-items:center;gap:28px;padding:0 40px">
    ${pearl('calendar', 100)}<div class="bd" style="font-size:33px;line-height:1.15">A professional cleanse once a month keeps pores clear and lets your skincare <b style="color:#8a6534">actually work</b>.</div></div>
  ${bottomBand()}
  ${counter('07 / 08')}${frame()}`);

// 8 · ADVENT CTA
function sprig(x, y, s, rot) {
  let g = '';
  for (let i = 0; i < 26; i++) {
    const t = i / 26, bx = t * 360, by = t * 120;
    for (const side of [-1, 1]) {
      const len = 70 - t * 40;
      g += `<path d="M${bx} ${by} q${10 * side} ${-len * .5 * side} ${len * .35} ${-len * side}" stroke="${i % 3 ? '#5f6e4c' : '#7d8b66'}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      if (i % 2) g += `<circle cx="${bx + len * .35}" cy="${by - len * side}" r="3" fill="#ffffff" opacity=".85"/>`;
    }
  }
  return `<svg class="a" style="left:${x}px;top:${y}px;overflow:visible;filter:drop-shadow(0 10px 12px rgba(60,50,30,.3))" width="1" height="1"><g transform="rotate(${rot}) scale(${s})"><path d="M0 0 Q180 50 360 120" stroke="#6b5a3e" stroke-width="7" fill="none"/>${g}</g></svg>`;
}
function bauble(x, y, len, r) {
  return `<div class="a" style="left:${x - 1}px;top:${y}px;width:2px;height:${len}px;background:linear-gradient(180deg,rgba(184,144,79,.3),#b8904f)"></div>
   <div class="a" style="left:${x - r * .28}px;top:${y + len - 4}px;width:${r * .56}px;height:${r * .36}px;border-radius:4px;background:linear-gradient(90deg,#8a6534,#f1d7a2,#9c7542)"></div>` + gsph(x, y + len + r * .3 + r - 4, r);
}
function garland() {
  let s = '';
  for (let i = 0; i <= 22; i++) { const x = 40 + i * 46, y = 30 + Math.sin(i / 22 * Math.PI) * 90; s += `<div class="a" style="left:${x - 14}px;top:${y - 14}px;width:28px;height:28px;border-radius:50%;background:radial-gradient(circle,#fff6dc 0%,rgba(255,214,140,.9) 25%,rgba(255,214,140,0) 70%)"></div>`; }
  return `<svg class="a" style="left:0;top:0" width="1080" height="160"><path d="M40 30 Q540 210 1052 30" stroke="#8a7a5a" stroke-width="2" fill="none" opacity=".6"/></svg>` + s;
}
function giftBox(x, y, s = 1) {
  return `<svg class="a" style="left:${x}px;top:${y}px;overflow:visible;filter:drop-shadow(0 26px 30px rgba(100,65,25,.35))" width="${300 * s}" height="${300 * s}" viewBox="0 0 300 300"><defs>
   <linearGradient id="gbx" x1="0" x2="1"><stop offset="0" stop-color="#efe3d0"/><stop offset=".45" stop-color="#fffdf8"/><stop offset="1" stop-color="#e2d2b8"/></linearGradient>
   <linearGradient id="grb" x1="0" x2="1"><stop offset="0" stop-color="#a8793a"/><stop offset=".4" stop-color="#f3d9a3"/><stop offset=".7" stop-color="#cfa15c"/><stop offset="1" stop-color="#94672e"/></linearGradient></defs>
   <rect x="30" y="120" width="240" height="170" rx="6" fill="url(#gbx)"/><rect x="18" y="92" width="264" height="44" rx="6" fill="url(#gbx)" stroke="#e0cdb0"/>
   <rect x="132" y="92" width="36" height="198" fill="url(#grb)"/><rect x="30" y="180" width="240" height="30" fill="url(#grb)" opacity=".0"/>
   <path d="M150 94c-20-50-80-70-86-36-4 26 50 36 86 36Z" fill="url(#grb)"/><path d="M150 94c20-50 80-70 86-36 4 26-50 36-86 36Z" fill="url(#grb)"/>
   <path d="M150 94c-14 20-30 46-44 60M150 94c14 20 30 46 44 60" stroke="url(#grb)" stroke-width="18" fill="none" stroke-linecap="round"/>
   <circle cx="150" cy="94" r="14" fill="#c99a55"/></svg>`;
}
function dayTag(x, y) {
  return `<div class="a" style="left:${x}px;top:${y}px;width:200px;height:230px;transform:rotate(8deg)">
   <svg class="a" style="left:60px;top:-120px" width="120" height="140"><path d="M60 0 L60 130" stroke="#c49d5e" stroke-width="3"/></svg>
   <div class="a" style="inset:0;border-radius:22px;background:linear-gradient(180deg,#fffdf8,#f3e6d0);box-shadow:0 26px 40px -16px rgba(100,65,25,.5),inset 0 0 0 2px rgba(196,157,94,.4);text-align:center;padding-top:44px">
    <div style="position:absolute;left:50%;top:18px;width:18px;height:18px;margin-left:-9px;border-radius:50%;border:3px solid #c49d5e"></div>
    <div class="cz" style="font-size:44px;color:#2a1f17;margin-top:6px">Day</div><div class="cz g" style="font-size:130px;line-height:.95">9</div></div>
   <svg class="a" style="left:40px;top:-60px;overflow:visible" width="150" height="90" viewBox="0 0 150 90"><defs><linearGradient id="bw" x1="0" x2="1"><stop offset="0" stop-color="#a8793a"/><stop offset=".45" stop-color="#f3d9a3"/><stop offset="1" stop-color="#b8873f"/></linearGradient></defs>
    <path d="M75 50C55 10 5 5 10 35c4 22 40 18 65 15Z" fill="url(#bw)"/><path d="M75 50c20-40 70-45 65-15-4 22-40 18-65 15Z" fill="url(#bw)"/><path d="M75 50 50 90M75 50l25 40" stroke="url(#bw)" stroke-width="10" stroke-linecap="round"/><circle cx="75" cy="50" r="10" fill="#c99a55"/></svg></div>`;
}
S.push(`${fade('inset:0;background:radial-gradient(ellipse at 50% 35%,#fffaf0 0%,#f7ead6 45%,#ead2ae 100%)')}${garland()}${sprig(-50, 250, .6, -40)}${sprig(-40, 300, .5, -18)}${bauble(80, 60, 120, 34)}${bauble(150, 60, 50, 22)}
  ${bokeh(26)}${glitter(0, 0, W, 500, 90)}
  ${LOGO(415, 58, 250)}
  <div class="a sc g" style="left:150px;right:230px;top:225px;text-align:center;font-size:108px;line-height:1.1;padding-bottom:10px">Advent Calendar</div>
  <div class="a" style="left:250px;right:330px;top:375px"><div class="dv"><i></i><span style="font-size:22px;letter-spacing:.42em;font-weight:500;color:#5e4b3b">BEAUTY SURPRISES</span><i></i></div></div>
  ${dayTag(820, 190)}
  ${brush(240, 450, 600, 104, '<span class="cz" style="font-size:44px;color:#3a2810;letter-spacing:.08em">Today’s surprise</span>')}
  <div class="a" style="left:0;right:0;top:580px;text-align:center">
    <div class="cz g" style="font-size:76px">Hydrogen Pure Glow</div>
    <div class="sc" style="font-size:80px;color:#3a2b20;margin-top:0">&amp; Eye Radiance</div></div>
  <div class="box" style="left:330px;top:790px;width:420px;height:230px;text-align:center;padding-top:16px">
    <div style="font-size:19px;letter-spacing:.3em;font-weight:600;color:#5e4b3b">TODAY ONLY</div>
    <div class="cz g" style="font-size:136px;line-height:1">£99</div>
    <div style="font-size:20px;letter-spacing:.24em;color:#8a6534;font-weight:600">WORTH <s>£150</s></div></div>
  ${giftBox(40, 790, .95)}${artH(950, 900).replace(/left:(-?\d+(\.\d+)?)px;top:(-?\d+(\.\d+)?)px;width:(\d+)px;height:(\d+)px;border-radius:50%;background:radial-gradient\(circle at 30%/g, (m) => m)}
  <div class="a" style="left:40px;right:40px;top:1062px;height:100px;display:flex;align-items:center;justify-content:space-around">
   ${[['pores', 'Deep<br>cleanse'], ['eye', 'Brighter<br>eyes'], ['glow', 'Party-ready<br>glow']].map(([k, t], i) => `${i ? '<div style="width:1.5px;height:80px;background:linear-gradient(180deg,rgba(184,144,79,0),#b8904f,rgba(184,144,79,0))"></div>' : ''}<div style="display:flex;align-items:center;gap:16px">${ic(k, 52, '#a67b3f', 2)}<span class="bd" style="font-size:30px;line-height:1.05">${t}</span></div>`).join('')}</div>
  ${bottomBand(`<div style="display:flex;align-items:center;gap:14px">${ic('chat', 40, '#e2c48f')}<span class="cz gl" style="font-size:30px">Send “ADVENT 9”</span></div>`)}
  ${counter('08 / 08')}${frame()}`);

module.exports = {CSS, HEAD, I, ic, pearl, ring, arrow, bokeh, glitter, spark, frame, LOGO, ph, fade, brush, seal, gsph, bub, glowBg, artH, bottomBand, sprig, bauble, garland, giftBox};
if (require.main === module) (async () => {
  const b = await chromium.launch();
  const only = process.argv[2];
  fs.mkdirSync(OUTDIR, {recursive: true});
  for (let i = 0; i < S.length; i++) {
    if (only && String(i + 1) !== only) continue;
    const p = await b.newPage({viewport: {width: W, height: H}});
    const tmp = path.join(D, `_tmp_e3_${i}.html`);
    fs.writeFileSync(tmp, HEAD + `<div class="pg">${S[i]}</div></body></html>`);
    await p.goto('file://' + tmp, {waitUntil: 'networkidle'});
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({path: path.join(OUTDIR, `slajd_${i + 1}.png`)});
    fs.unlinkSync(tmp); await p.close(); console.log('ok', i + 1);
  }
  await b.close();
})();
