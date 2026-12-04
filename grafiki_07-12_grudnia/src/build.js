// node build.js [filtr] — jasny, szampańsko-złoty styl. Renderuje grafiki na 7–12.12 do ../
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const D = __dirname, OUT = path.join(D, '..');

// ------------------------------------------------------------------ CSS
const CSS = `
*{margin:0;padding:0;box-sizing:border-box}
:root{--ink:#2f241b;--ink2:#6a5644;--gold:#a9834c;--goldd:#8a6534;--band:#b4956a;--cream:#f8f2e9}
body{font-family:Montserrat,sans-serif;color:var(--ink);overflow:hidden}
.pg{position:relative;overflow:hidden}
.abs{position:absolute}
.g{background:linear-gradient(180deg,#c9a46a 0%,#9c7542 48%,#b8915a 70%,#d4b27c 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.script{font-family:'Pinyon Script',cursive;font-weight:400;line-height:1}
.caps{font-family:'Bodoni Moda',serif;font-weight:600;font-optical-sizing:none;font-variation-settings:'opsz' 14;text-transform:uppercase;line-height:.98;letter-spacing:.01em}
.lbl{font-size:22px;font-weight:600;letter-spacing:.34em;text-transform:uppercase;color:var(--ink2)}
.body{font-family:'Cormorant Garamond',serif;font-size:38px;line-height:1.32;color:var(--ink);font-weight:500}
.body b{color:var(--goldd);font-weight:700}
.rule{height:2px;background:linear-gradient(90deg,var(--gold),rgba(169,131,76,0))}
.orn{display:flex;align-items:center;gap:18px;color:var(--gold)}
.orn i{flex:1;height:1.5px;background:linear-gradient(90deg,rgba(169,131,76,0),var(--gold))}
.orn i:last-child{background:linear-gradient(270deg,rgba(169,131,76,0),var(--gold))}
.sphere{position:absolute;border-radius:50%;background:radial-gradient(circle at 32% 28%,#fffaf0 0%,#f6e4bd 14%,#d8b06c 40%,#a87b3e 68%,#6b4a1f 92%);box-shadow:0 26px 40px -10px rgba(110,75,30,.45)}
.pearl{position:absolute;border-radius:50%;background:radial-gradient(circle at 32% 28%,#ffffff 0%,#fbf4ea 25%,#e6d6bf 62%,#b9a07c 100%);box-shadow:0 18px 30px -10px rgba(110,80,40,.35)}
.bubble{position:absolute;border-radius:50%;background:radial-gradient(circle at 30% 28%,rgba(255,255,255,.98) 0 5%,rgba(255,255,255,.35) 11%,rgba(255,248,235,.08) 42%,rgba(214,182,128,.28) 80%,rgba(255,255,255,.75) 98%);border:1.5px solid rgba(255,255,255,.85);box-shadow:inset -8px -10px 20px rgba(190,150,90,.25),0 10px 24px -8px rgba(120,90,50,.25)}
.arch{position:absolute;overflow:hidden;border-radius:999px 999px 26px 26px;box-shadow:0 0 0 10px #fbf6ee,0 0 0 12px var(--gold),0 30px 60px -20px rgba(90,60,25,.45)}
.arch img{width:100%;height:100%;object-fit:cover;display:block}
.band{position:absolute;left:0;right:0;display:flex;background:linear-gradient(180deg,#bc9e73,#a8885c);color:#fffaf2}
.band>div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;font-size:19px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;line-height:1.3;border-right:1.5px solid rgba(255,250,240,.35);padding:0 10px}
.band>div:last-child{border-right:0}
.card{position:absolute;background:rgba(255,252,247,.82);border:2px solid rgba(169,131,76,.55);border-radius:28px;box-shadow:0 24px 50px -24px rgba(110,80,40,.35)}
.pill{display:inline-block;padding:16px 38px;border-radius:60px;background:linear-gradient(180deg,#c9a56e,#9f7a45);color:#fffaf2;font-weight:600;font-size:22px;letter-spacing:.3em;text-transform:uppercase}
.med{position:absolute;border-radius:50%;background:radial-gradient(circle at 40% 35%,#fffdf9,#f3e8d8 70%,#eadbc4);box-shadow:0 0 0 3px #fbf6ee,0 0 0 5px var(--gold),0 0 0 22px rgba(251,246,238,.6),0 0 0 23.5px rgba(169,131,76,.5),0 40px 70px -30px rgba(100,70,30,.5);display:flex;align-items:center;justify-content:center;color:var(--goldd)}
.no{position:absolute;top:48px;right:60px;font-size:21px;letter-spacing:.3em;font-weight:600;color:var(--ink2)}
.logo{position:absolute}
.logo img{width:100%;display:block}
.swipe{position:absolute;font-size:20px;letter-spacing:.32em;font-weight:600;color:var(--goldd)}
`;

const HEAD = (w, h, tr) => `<!doctype html><html lang="en"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,400;6..96,500;6..96,600&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Pinyon+Script&family=Montserrat:wght@400;500;600;700&display=block" rel="stylesheet">
<style>${CSS}html,body{width:${w}px;height:${h}px;background:${tr ? 'transparent' : '#f8f2e9'}}.pg{width:${w}px;height:${h}px}</style></head><body>`;

// ------------------------------------------------------------------ graphic elements
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

function background(w, h, {silk = true, warm = .5} = {}) {
  let veins = '';
  for (let i = 0; i < 7; i++) {
    const y = rnd() * h, x0 = -50, x1 = w + 50;
    const c1 = [rnd() * w, y + (rnd() - .5) * 500], c2 = [rnd() * w, y + (rnd() - .5) * 500];
    veins += `<path d="M${x0},${y} C${c1} ${c2} ${x1},${y + (rnd() - .5) * 300}" fill="none" stroke="#cdb99c" stroke-width="${(1 + rnd() * 2.5).toFixed(1)}" opacity="${(.18 + rnd() * .2).toFixed(2)}"/>`;
  }
  const sh = h * .82;
  const silkSvg = silk ? `<path d="M0,${sh} C${w * .25},${sh - 120} ${w * .45},${sh + 90} ${w * .7},${sh - 30} S${w},${sh - 60} ${w},${sh - 90} L${w},${h} L0,${h}Z" fill="url(#silk)"/>
    <path d="M0,${sh + 40} C${w * .3},${sh - 50} ${w * .5},${sh + 140} ${w * .75},${sh + 30} S${w},${sh} ${w},${sh - 10} L${w},${h} L0,${h}Z" fill="url(#silk2)" opacity=".9"/>
    <path d="M0,${sh + 38} C${w * .3},${sh - 52} ${w * .5},${sh + 138} ${w * .75},${sh + 28} S${w},${sh - 2} ${w},${sh - 12}" fill="none" stroke="#fff8ea" stroke-width="3" opacity=".7"/>` : '';
  return `<svg class="abs" style="left:0;top:0" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs><linearGradient id="bgl" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#fbf7f0"/><stop offset=".55" stop-color="#f5ecdf"/><stop offset="1" stop-color="#eee1cd"/></linearGradient>
    <radialGradient id="glw" cx=".78" cy=".18" r=".6"><stop offset="0" stop-color="#fff9ec" stop-opacity="1"/><stop offset="1" stop-color="#fff9ec" stop-opacity="0"/></radialGradient>
    <radialGradient id="glw2" cx=".1" cy=".9" r=".5"><stop offset="0" stop-color="#e3caa0" stop-opacity="${warm}"/><stop offset="1" stop-color="#e3caa0" stop-opacity="0"/></radialGradient>
    <linearGradient id="silk" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stop-color="#e9d6b6"/><stop offset=".35" stop-color="#f7ecda"/><stop offset=".6" stop-color="#cfae7b"/><stop offset=".85" stop-color="#f3e4cb"/><stop offset="1" stop-color="#d8bb8c"/></linearGradient>
    <linearGradient id="silk2" x1="0" y1="0" x2="1" y2="-.3"><stop offset="0" stop-color="#d9bc8d"/><stop offset=".3" stop-color="#f6ead6"/><stop offset=".55" stop-color="#c39f69"/><stop offset=".8" stop-color="#efdcbd"/><stop offset="1" stop-color="#cdae7e"/></linearGradient>
    <filter id="bl"><feGaussianBlur stdDeviation="1.4"/></filter></defs>
    <rect width="${w}" height="${h}" fill="url(#bgl)"/><g filter="url(#bl)">${veins}</g>
    <rect width="${w}" height="${h}" fill="url(#glw)"/><rect width="${w}" height="${h}" fill="url(#glw2)"/>${silkSvg}</svg>`;
}

const sphere = (x, y, r, cls = 'sphere') => `<div class="${cls}" style="left:${x - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px"></div>`;

function molecule(x, y, s = 1, rot = 0) {
  const n = [[0, 0, 26], [70, -60, 20], [140, -20, 24], [150, 60, 18], [80, 90, 22], [-60, 50, 16], [210, -80, 14]];
  const l = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 5], [2, 6]];
  let g = '<defs><radialGradient id="mg" cx=".32" cy=".28" r=".75"><stop offset="0" stop-color="#fffaf0"/><stop offset=".2" stop-color="#f3dcae"/><stop offset=".55" stop-color="#c79a57"/><stop offset="1" stop-color="#6e4b1d"/></radialGradient></defs>';
  l.forEach(([a, b]) => g += `<line x1="${n[a][0]}" y1="${n[a][1]}" x2="${n[b][0]}" y2="${n[b][1]}" stroke="#b48a4e" stroke-width="7" stroke-linecap="round"/>`);
  n.forEach(([cx, cy, r]) => g += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#mg)"/>`);
  return `<svg class="abs" style="left:${x}px;top:${y}px;overflow:visible;filter:drop-shadow(0 14px 14px rgba(100,70,30,.3))" width="1" height="1"><g transform="scale(${s}) rotate(${rot})">${g}</g></svg>`;
}

function sparkles(x, y, w, h, n = 22) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const t = i / n, px = t * w, py = h * (1 - Math.sin(t * Math.PI * .9)) * .8 + (rnd() - .5) * 30, r = 2 + rnd() * 7;
    s += `<path d="M${px},${py - r} Q${px + r * .15},${py - r * .15} ${px + r},${py} Q${px + r * .15},${py + r * .15} ${px},${py + r} Q${px - r * .15},${py + r * .15} ${px - r},${py} Q${px - r * .15},${py - r * .15} ${px},${py - r}Z" fill="#d6ad62" opacity="${(.5 + rnd() * .5).toFixed(2)}"/>`;
  }
  return `<svg class="abs" style="left:${x}px;top:${y}px;overflow:visible;filter:drop-shadow(0 0 6px rgba(230,190,110,.8))" width="${w}" height="${h}">${s}</svg>`;
}

const star4 = (x, y, r, op = 1) => `<svg class="abs" style="left:${x - r}px;top:${y - r}px;overflow:visible" width="${2 * r}" height="${2 * r}"><path d="M${r},0 Q${r * 1.12},${r * .88} ${2 * r},${r} Q${r * 1.12},${r * 1.12} ${r},${2 * r} Q${r * .88},${r * 1.12} 0,${r} Q${r * .88},${r * .88} ${r},0Z" fill="#c9a061" opacity="${op}"/></svg>`;

// line icons, viewBox 0 0 64 64
const I = {
  drop: '<path d="M32 8C24 20 16 29 16 39a16 16 0 0 0 32 0C48 29 40 20 32 8Z"/><path d="M24 40a8 8 0 0 0 8 8"/>',
  bubbles: '<circle cx="24" cy="38" r="12"/><circle cx="44" cy="22" r="8"/><circle cx="46" cy="46" r="5"/><path d="M18 34a6 6 0 0 1 5-5"/>',
  waves: '<path d="M8 32c4-8 8-8 12 0s8 8 12 0 8-8 12 0 8 8 12 0"/><path d="M8 20c4-8 8-8 12 0s8 8 12 0 8-8 12 0 8 8 12 0" opacity=".5"/><path d="M8 44c4-8 8-8 12 0s8 8 12 0 8-8 12 0 8 8 12 0" opacity=".5"/>',
  diamond: '<path d="M16 14h32l10 14-26 26L6 28Z"/><path d="M6 28h52M24 14l-4 14 12 26 12-26-4-14"/>',
  face: '<path d="M32 8c-11 0-18 9-18 21 0 13 8 27 18 27s18-14 18-27C50 17 43 8 32 8Z"/><path d="M24 30q3-2 6 0M34 30q3-2 6 0M27 44q5 4 10 0"/>',
  sparkle: '<path d="M32 6c2 14 6 22 22 26-16 4-20 12-22 26-2-14-6-22-22-26 16-4 20-12 22-26Z"/><path d="M52 6v8M48 10h8"/>',
  sun: '<circle cx="32" cy="32" r="11"/><path d="M32 6v8M32 50v8M6 32h8M50 32h8M13 13l6 6M45 45l6 6M13 51l6-6M45 19l6-6"/>',
  snow: '<path d="M32 6v52M9 19l46 26M9 45l46-26"/><path d="m26 10 6 6 6-6M26 54l6-6 6 6M8 26l8 2-2 8M56 38l-8-2 2-8M8 38l8-2-2-8M56 26l-8 2 2 8"/>',
  shower: '<path d="M14 58V18a10 10 0 0 1 20 0"/><path d="M26 22h16a8 8 0 0 0-16 0Z"/><path d="M28 30l-2 6M34 30v7M40 30l2 6M30 42l-2 6M38 42l2 6"/>',
  jar: '<rect x="14" y="24" width="36" height="30" rx="6"/><rect x="18" y="14" width="28" height="10" rx="3"/><path d="M22 38h20"/>',
  heat: '<path d="M28 40V12a4 4 0 0 1 8 0v28a9 9 0 1 1-8 0Z"/><path d="M32 22v24"/><path d="M44 16h6M44 24h6M44 32h6"/>',
  hand: '<path d="M22 34V14a4 4 0 0 1 8 0v16V10a4 4 0 0 1 8 0v20V14a4 4 0 0 1 8 0v24c0 12-7 20-17 20-7 0-11-4-15-10l-6-10a4 4 0 0 1 7-4l7 8"/>',
  collagen: '<path d="M18 8c0 16 28 16 28 32s-28 8-28 16M46 8c0 16-28 16-28 32s28 8 28 16"/><path d="M22 18h20M22 46h20M26 32h12"/>',
  check: '<circle cx="32" cy="32" r="24"/><path d="m21 33 8 8 15-17"/>',
  bookmark: '<path d="M18 8h28v48L32 46 18 56Z"/>',
  chat: '<path d="M10 14h44v30H28l-12 10V44h-6Z"/><path d="M20 26h24M20 34h16"/>',
  noneedle: '<path d="M20 44 38 26M34 22l8 8M40 16l8 8"/><circle cx="32" cy="32" r="26"/><path d="M14 14l36 36"/>',
  layers: '<path d="M32 10 56 22 32 34 8 22Z"/><path d="m8 32 24 12 24-12M8 42l24 12 24-12"/>',
  leaf: '<path d="M14 50C14 26 30 12 54 10c-2 24-16 40-40 40Z"/><path d="M14 50 38 26"/>',
  pollution: '<path d="M16 44h30a10 10 0 0 0 0-20 14 14 0 0 0-27-2A11 11 0 0 0 16 44Z"/><circle cx="22" cy="52" r="2"/><circle cx="32" cy="55" r="2"/><circle cx="42" cy="52" r="2"/>',
  cross: '<circle cx="32" cy="32" r="24"/><path d="m23 23 18 18M41 23 23 41"/>',
};
const ic = (k, sz = 64, sw = 2.2) => `<svg width="${sz}" height="${sz}" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;

const band = (top, h, items) => `<div class="band" style="top:${top}px;height:${h}px">${items.map(([k, t]) => `<div>${ic(k, 60, 2)}<span>${t}</span></div>`).join('')}</div>`;
const LOGO = (x, y, w) => `<div class="logo" style="left:${x}px;top:${y}px;width:${w}px"><img src="logo_light.png"></div>`;
const orn = (w, x, y) => `<div class="orn abs" style="left:${x}px;top:${y}px;width:${w}px"><i></i>✦<i></i></div>`;

// ------------------------------------------------------------------ carousel templates (1080×1350)
const W = 1080, H = 1350;
const foot = (last) => LOGO(70, 1238, 210) + (last ? '' : '<div class="swipe" style="right:70px;bottom:62px">SWIPE →</div>');
const page = (inner, w = W, h = H, opts) => `<div class="pg">${background(w, h, opts)}${inner}</div>`;

function cover({no, img, pos, script, title, sub, bandItems, deco, ts = 72}) {
  return page(`<div class="no">${no}</div>
   <div class="abs" style="left:70px;top:130px;width:560px">
     <div class="script g" style="font-size:120px;margin-left:-6px">${script}</div>
     <div class="caps g" style="font-size:${ts}px;margin-top:6px">${title}</div>
     <div class="rule" style="width:420px;margin:34px 0 28px"></div>
     <div class="body" style="font-size:40px">${sub}</div></div>
   <div class="arch" style="left:670px;top:150px;width:350px;height:640px"><img src="${img}" style="object-position:${pos}"></div>
   ${deco || ''}
   ${band(980, 190, bandItems)}${foot()}`, W, H, {silk: false});
}

function treatment({no, art, label, name, accent, price, bestFor, points, deco}) {
  return page(`<div class="no">${no}</div>
   <div class="lbl abs" style="left:80px;top:110px">${label}</div>
   <div class="abs" style="left:80px;top:160px;width:560px">
     <div class="caps g" style="font-size:92px">${name}</div>
     <div class="script g" style="font-size:96px;margin-top:-4px">${accent}</div></div>
   <div class="med" style="left:690px;top:120px;width:300px;height:300px">${art}</div>
   ${deco || ''}
   <div class="abs" style="left:80px;top:470px;display:flex;align-items:baseline;gap:22px">
     <div class="caps g" style="font-size:110px">${price}</div><div class="lbl" style="letter-spacing:.24em">per treatment</div></div>
   <div class="abs" style="left:80px;right:80px;top:640px">
     ${points.map(([k, t]) => `<div style="display:flex;align-items:center;gap:26px;margin-bottom:26px"><div style="flex:none;width:76px;height:76px;border-radius:50%;border:2px solid rgba(169,131,76,.6);display:flex;align-items:center;justify-content:center;color:var(--goldd);background:rgba(255,252,247,.7)">${ic(k, 44, 2.4)}</div><div class="body" style="font-size:40px">${t}</div></div>`).join('')}</div>
   <div class="card" style="left:80px;right:80px;top:990px;padding:28px 38px;display:flex;align-items:center;gap:26px">
     <div class="lbl" style="color:var(--goldd);white-space:nowrap">Best for</div><div class="body" style="font-size:38px">${bestFor}</div></div>
   ${foot()}`, W, H, {silk: false});
}

function numbered({no, n, icon, title, accent, why, instead, deco}) {
  return page(`<div class="no">${no}</div>
   <div class="caps g abs" style="left:70px;top:70px;font-size:300px;line-height:1">${n}</div>
   <div class="med" style="left:700px;top:110px;width:280px;height:280px">${ic(icon, 150, 1.6)}</div>
   ${deco || ''}
   <div class="abs" style="left:80px;right:80px;top:420px">
     <div class="caps" style="font-size:84px;color:var(--ink)">${title}</div>
     <div class="script g" style="font-size:100px;margin-top:-2px">${accent}</div>
     <div class="body" style="margin-top:26px;font-size:42px">${why}</div>
   <div class="card" style="position:relative;margin-top:50px;padding:30px 38px;display:flex;align-items:center;gap:26px">
     <div style="color:var(--goldd)">${ic('check', 62, 2.4)}</div>
     <div><div class="lbl" style="color:var(--goldd);font-size:20px">Instead</div><div class="body" style="font-size:40px;margin-top:4px">${instead}</div></div></div></div>
   ${foot()}`, W, H, {silk: true});
}

// offer block like the Exosensial post
const offerBlock = (top, kicker, now, was, sub) => `<div class="card" style="left:70px;right:70px;top:${top}px;height:360px;background:linear-gradient(180deg,rgba(255,252,246,.95),rgba(246,236,220,.95))">
   ${sphere(120, 180, 95)}
   <div class="abs" style="left:230px;right:230px;top:36px;text-align:center">
     <div class="lbl" style="letter-spacing:.4em">${kicker}</div>
     <div class="caps g" style="font-size:150px;line-height:1.05;margin-top:8px">${now}</div>
     ${was ? `<div class="lbl" style="font-size:26px">WAS <s>${was}</s></div>` : ''}
     <div class="pill" style="margin-top:18px;font-size:19px;padding:12px 30px">${sub}</div></div>
   ${molecule(800, 140, .62, 10)}</div>`;

// ------------------------------------------------------------------ E3 · 9.12 · cleansing carousel
const bubbles = (x, y, s = 1) => [[0, 0, 60], [90, -70, 34], [130, 40, 22], [40, 100, 16], [-50, 80, 26], [160, -120, 14]].map(([dx, dy, r]) => sphere(x + dx * s, y + dy * s, r * s, 'bubble')).join('');
const artBubbles = `<div style="position:relative;width:300px;height:300px">${[[150, 160, 62], [90, 105, 30], [215, 95, 36], [205, 215, 22], [95, 215, 18]].map(([x, y, r]) => sphere(x, y, r, 'bubble')).join('')}</div>`;
const artWaves = `<div style="position:relative;width:300px;height:300px;display:flex;align-items:center;justify-content:center">${ic('waves', 190, 2)}${sphere(150, 80, 16, 'pearl')}${sphere(230, 220, 11, 'pearl')}</div>`;
const artDiamond = `<div style="position:relative;width:300px;height:300px;display:flex;align-items:center;justify-content:center">${ic('diamond', 180, 2)}${star4(232, 78, 18)}${star4(70, 220, 11, .8)}</div>`;

const E3 = [
  cover({no: '01 / 08', img: 'gabinet.jpg', pos: '30% 50%', script: 'Clean skin', title: 'Hydrogen,<br>Ultrasound<br>or Diamond?', sub: 'Which professional cleanse <b>your skin</b> really needs',
    bandItems: [['bubbles', 'Hydrogen<br>Pure Glow'], ['waves', 'SonoSilk<br>Ultrasound'], ['diamond', 'Diamond<br>Peel'], ['sparkle', 'Clear,<br>glowing skin']],
    deco: bubbles(590, 780, .8) + star4(1000, 110, 16)}),
  page(`<div class="no">02 / 08</div>
    <div class="script g abs" style="left:76px;top:100px;font-size:110px">The problem</div>
    <div class="caps g abs" style="left:80px;top:230px;font-size:84px;width:900px">Why washing<br>isn’t enough</div>
    ${[['drop', 'Sebum, SPF & make-up', 'build up deep in your pores'], ['pollution', 'Heating & city air', 'leave winter skin dull and congested'], ['cross', 'Harsh scrubs', 'damage your skin barrier and make it worse']].map(([k, t, d], i) => `
      <div class="card" style="left:80px;right:80px;top:${480 + i * 210}px;height:180px;display:flex;align-items:center;gap:34px;padding:0 40px">
        <div class="med" style="position:relative;flex:none;width:112px;height:112px;box-shadow:0 0 0 3px #fbf6ee,0 0 0 5px var(--gold)">${ic(k, 62, 2.2)}</div>
        <div><div class="caps" style="font-size:40px;color:var(--ink)">${t}</div><div class="body" style="font-size:36px;margin-top:6px">${d}</div></div></div>`).join('')}
    ${sphere(980, 170, 50)}${sphere(910, 120, 22, 'pearl')}${foot()}`, W, H, {silk: false}),
  treatment({no: '03 / 08', art: artBubbles, label: 'Option 1 · Oily & tired skin', name: 'Hydrogen', accent: 'Pure Glow', price: '£75',
    points: [['bubbles', 'Hydrogen water lifts out oil and dead cells'], ['drop', 'Cleanses and hydrates in one treatment'], ['sparkle', 'Instant glow, no downtime']],
    bestFor: 'Oily, congested, grey and tired skin', deco: bubbles(1000, 520, .5)}),
  treatment({no: '04 / 08', art: artWaves, label: 'Option 2 · Sensitive skin', name: 'SonoSilk', accent: 'Crystal Cleanse', price: '£65',
    points: [['waves', 'Ultrasound loosens dirt from the pores'], ['leaf', 'No scrubbing, no friction'], ['face', 'Calm, fresh skin, ideal before an event']],
    bestFor: 'Sensitive, reactive and redness-prone skin', deco: sphere(1010, 520, 30, 'pearl')}),
  treatment({no: '05 / 08', art: artDiamond, label: 'Option 3 · Rough texture', name: 'Diamond', accent: 'Radiance Peel', price: '£70',
    points: [['diamond', 'A diamond tip polishes away dead cells'], ['layers', 'Smoother, more even texture'], ['sparkle', 'Make-up and skincare sit better']],
    bestFor: 'Rough, uneven and dull skin', deco: sphere(1005, 515, 34)}),
  page(`<div class="no">06 / 08</div>
    <div class="script g abs" style="left:76px;top:96px;font-size:110px">Quick guide</div>
    <div class="caps g abs" style="left:80px;top:226px;font-size:84px">Which one<br>is for you?</div>
    <div class="card" style="left:70px;right:70px;top:470px;padding:10px 44px">
    ${[['bubbles', 'Oily or congested', 'Hydrogen Pure Glow'], ['waves', 'Sensitive or reactive', 'SonoSilk Crystal Cleanse'], ['diamond', 'Rough or dull', 'Diamond Radiance Peel'], ['chat', 'Not sure?', 'Send me “CLEAN”']].map(([k, a, b], i) => `
      <div style="display:flex;align-items:center;gap:28px;padding:30px 0;${i < 3 ? 'border-bottom:1.5px solid rgba(169,131,76,.35)' : ''}">
        <div style="color:var(--goldd)">${ic(k, 64, 2.2)}</div>
        <div class="body" style="flex:1;font-size:38px;color:var(--ink2)">${a}</div>
        <div class="caps" style="font-size:34px;color:var(--ink);text-align:right;width:390px;line-height:1.1">${b}</div></div>`).join('')}</div>
    ${molecule(860, 150, .55, -15)}${foot()}`, W, H, {silk: false}),
  page(`<div class="no">07 / 08</div>
    <div class="script g abs" style="left:76px;top:96px;font-size:110px">How often?</div>
    <svg class="abs" style="left:240px;top:250px" width="600" height="600" viewBox="0 0 600 600">
      <defs><linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9b77c"/><stop offset=".5" stop-color="#9c7542"/><stop offset="1" stop-color="#d4b27c"/></linearGradient></defs>
      <circle cx="300" cy="300" r="250" fill="rgba(255,252,247,.75)" stroke="url(#ring)" stroke-width="6"/>
      <circle cx="300" cy="300" r="222" fill="none" stroke="#c9a46a" stroke-width="1.5" stroke-dasharray="3 12"/>
      <path d="M300 50 A250 250 0 1 1 90 165" fill="none" stroke="url(#ring)" stroke-width="16" stroke-linecap="round"/>
      <path d="M78 140 l14 30 26 -22" fill="none" stroke="#9c7542" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <div class="abs" style="left:240px;top:380px;width:600px;text-align:center"><div class="caps g" style="font-size:200px;line-height:1">28</div><div class="lbl" style="font-size:28px;margin-top:10px">days</div></div>
    ${sphere(870, 300, 34)}${sphere(220, 790, 22, 'pearl')}
    <div class="abs" style="left:90px;right:90px;top:900px;text-align:center"><div class="body" style="font-size:42px">Your skin renews itself roughly <b>every 28 days</b>. A professional cleanse once a month keeps pores clear and lets your skincare work.</div></div>
    ${foot()}`, W, H, {silk: false}),
  page(`<div class="no">08 / 08</div>
    <div class="abs" style="left:0;right:0;top:110px;text-align:center"><div class="script g" style="font-size:120px">Clean skin is</div>
    <div class="caps g" style="font-size:88px;margin-top:6px">the base of<br>every glow</div></div>
    ${orn(560, 260, 470)}
    <div class="abs" style="left:0;right:0;top:520px;text-align:center"><div class="lbl" style="letter-spacing:.4em;color:var(--goldd)">Advent · Door 9 · Today only</div>
      <div class="caps" style="font-size:40px;margin-top:16px;color:var(--ink)">Hydrogen Pure Glow &amp; Eye Radiance</div></div>
    ${offerBlock(660, 'NOW ONLY', '£99', '£150', 'Send “ADVENT 9”')}
    <div class="abs" style="left:0;right:0;top:1060px;display:flex;justify-content:center;align-items:center;gap:16px;color:var(--goldd)">${ic('bookmark', 44, 2.4)}<span class="lbl" style="color:var(--goldd)">Save this for later</span></div>
    ${foot(true)}`, W, H, {silk: true}),
];

// ------------------------------------------------------------------ E4 · 12.12 · winter habits
const snow = (x, y, s, op = .8) => `<div class="abs" style="left:${x}px;top:${y}px;color:#c9a46a;opacity:${op}">${ic('snow', s, 2)}</div>`;
const E4 = [
  cover({no: '01 / 07', img: 'winter.jpg', pos: 'center 25%', script: 'Winter skin', title: '5 habits<br>that age<br>your skin', sub: 'Number 3 surprises <b>everyone</b>', ts: 86,
    bandItems: [['shower', 'Hot<br>showers'], ['sun', 'No SPF'], ['jar', 'Summer<br>cream'], ['heat', 'Heating<br>all night'], ['diamond', 'Over-<br>scrubbing']],
    deco: snow(560, 90, 54) + snow(600, 820, 40, .6) + star4(1010, 860, 14)}),
  numbered({no: '02 / 07', n: '01', icon: 'shower', title: 'Long, hot', accent: 'showers', why: 'Hot water strips the lipids that hold your skin barrier together. Skin feels tight, flakes, and fine lines look deeper.', instead: 'Lukewarm water, under 10 minutes', deco: snow(620, 320, 40, .6)}),
  numbered({no: '03 / 07', n: '02', icon: 'sun', title: 'Skipping SPF', accent: 'in winter', why: 'UVA, the ageing rays, passes through clouds and windows all year round. It breaks down collagen even on grey Bradford days.', instead: 'SPF 30+ every morning. Yes, in December', deco: snow(620, 320, 40, .6)}),
  numbered({no: '04 / 07', n: '03', icon: 'jar', title: 'Your summer', accent: 'moisturiser', why: 'Light gels can’t keep up with cold wind outside and heating inside. Your skin loses water faster than it can hold it.', instead: 'A richer cream with ceramides', deco: snow(620, 320, 40, .6)}),
  numbered({no: '05 / 07', n: '04', icon: 'heat', title: 'Heating', accent: 'all night', why: 'Central heating dries the air, and your skin keeps losing water while you sleep. You wake up dull and dehydrated.', instead: 'A humidifier, or turn the radiator down', deco: snow(620, 320, 40, .6)}),
  numbered({no: '06 / 07', n: '05', icon: 'diamond', title: 'Scrubbing', accent: 'dry skin', why: 'Grainy scrubs and strong acids on a weakened barrier mean redness, sensitivity and faster ageing.', instead: 'Gentle exfoliation, once a week at most', deco: snow(620, 320, 40, .6)}),
  page(`<div class="no">07 / 07</div>
    <div class="abs" style="left:0;right:0;top:100px;text-align:center"><div class="script g" style="font-size:110px">Skin at 30+</div>
      <div class="caps g" style="font-size:62px;margin-top:8px">needs collagen support,<br>not more products</div></div>
    ${orn(560, 260, 450)}
    <div class="card" style="left:70px;right:70px;top:500px;height:420px;background:linear-gradient(180deg,rgba(255,252,246,.95),rgba(246,236,220,.95))">
      <div class="arch" style="left:50px;top:50px;width:240px;height:320px;box-shadow:0 0 0 6px #fbf6ee,0 0 0 8px var(--gold)"><img src="z_model.jpg" style="object-position:40% 30%"></div>
      <div class="abs" style="left:350px;right:40px;top:60px">
        <div class="lbl" style="color:var(--goldd)">Our signature anti-ageing ritual</div>
        <div class="caps g" style="font-size:64px;margin-top:14px">Eternal<br>Radiance</div><div class="script g" style="font-size:80px;margin-top:-6px">Ritual</div>
        <div class="body" style="font-size:34px;margin-top:6px">Glow · firmness · deep hydration</div></div></div>
    ${band(960, 150, [['sparkle', 'Glow'], ['collagen', 'Collagen<br>boost'], ['drop', 'Deep<br>hydration'], ['face', 'Firmer<br>contour']])}
    ${snow(940, 120, 46, .6)}${snow(70, 400, 34, .5)}${foot(true)}
    <div class="abs" style="right:70px;bottom:58px;display:flex;align-items:center;gap:12px;color:var(--goldd)">${ic('bookmark', 34, 2.4)}<span class="lbl" style="color:var(--goldd);font-size:18px">Save &amp; share</span></div>`, W, H, {silk: false}),
];

// ------------------------------------------------------------------ reel boards (1080×1920)
// [file, n, title, accent(script), sub, icon]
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
const RW = 1080, RH = 1920;
const boardFull = ([, n, t, a, sub, icon]) => page(`
  ${LOGO(400, 170, 280)}
  <div class="med" style="left:390px;top:${n ? 520 : 580}px;width:300px;height:300px">${ic(icon, 160, 1.6)}</div>
  ${sphere(860, 620, 48)}${sphere(930, 540, 20, 'pearl')}${sphere(200, 1300, 30, 'pearl')}${star4(180, 620, 18)}${sparkles(120, 1360, 840, 100, 18)}
  <div class="abs" style="left:80px;right:80px;top:${n ? 880 : 940}px;text-align:center">
    ${n ? `<div class="caps g" style="font-size:150px;line-height:1">${n}</div>` : ''}
    <div class="caps" style="font-size:${t.length > 20 ? 78 : 104}px;color:var(--ink);margin-top:14px">${t}</div>
    <div class="script g" style="font-size:${a.length > 18 ? 96 : 130}px;margin-top:6px;line-height:1.1">${a}</div>
    <div class="body" style="font-size:44px;margin-top:30px">${sub}</div></div>`, RW, RH, {silk: true});
const boardOv = ([, n, t, a, sub]) => `<div class="pg"><div class="card" style="left:70px;right:70px;top:230px;padding:36px 44px 40px;text-align:center;background:rgba(253,249,242,.93)">
  ${n ? `<div style="display:flex;align-items:center;justify-content:center;gap:24px"><div class="caps g" style="font-size:110px;line-height:1">${n}</div><div style="text-align:left"><div class="caps" style="font-size:56px;color:var(--ink)">${t}</div><div class="script g" style="font-size:${a.length > 18 ? 58 : 78}px;line-height:1.05">${a}</div></div></div>`
    : `<div class="caps" style="font-size:54px;color:var(--ink)">${t}</div><div class="script g" style="font-size:80px;line-height:1.1">${a}</div>`}
  <div class="body" style="font-size:34px;margin-top:12px">${sub}</div></div></div>`;
const baBoard = page(`${LOGO(400, 150, 280)}
  <div class="abs" style="left:0;right:0;top:300px;text-align:center"><div class="lbl" style="color:var(--goldd)">Real client · RF</div><div class="script g" style="font-size:120px;margin-top:8px">Before &amp; after</div></div>
  <div class="arch" style="left:80px;top:540px;width:440px;height:820px"><img src="front_przed.jpg" style="object-position:center 40%"></div>
  <div class="arch" style="left:560px;top:540px;width:440px;height:820px"><img src="front_po.jpg" style="object-position:center 40%"></div>
  <div class="abs" style="left:80px;width:440px;top:1395px;text-align:center"><span class="pill">Before</span></div>
  <div class="abs" style="left:560px;width:440px;top:1395px;text-align:center"><span class="pill">After</span></div>
  <div class="abs lbl" style="left:0;right:0;top:1500px;text-align:center;font-size:20px">Individual results vary</div>
  ${sphere(980, 470, 30)}${star4(100, 480, 16)}`, RW, RH, {silk: true});

// ------------------------------------------------------------------ stories (1080×1920)
const story = (inner, deco = '') => page(`${LOGO(400, 170, 280)}${deco}<div class="abs" style="left:90px;right:90px;top:360px;text-align:center">${inner}</div>`, RW, RH, {silk: true});
const qDeco = sphere(900, 340, 46) + sphere(960, 270, 18, 'pearl') + sphere(170, 1180, 26, 'pearl') + star4(150, 330, 16) + sparkles(140, 1290, 800, 110, 16);
const verdict = (v) => `<div class="caps g" style="font-size:210px;line-height:1;margin-top:20px">${v}</div>`;
const STORIES = [
  ['07_1200_mit_czy_fakt_spf_dlonie', story(`<div class="script g" style="font-size:130px">Myth or fact?</div><div class="caps" style="font-size:84px;color:var(--ink);margin-top:30px">SPF on your hands in winter is overkill</div>
    <div class="med" style="position:relative;margin:60px auto 0;width:220px;height:220px">${ic('hand', 120, 1.8)}</div>`, qDeco)],
  ['07_1300_odpowiedz', story(`<div class="lbl" style="color:var(--goldd)">The answer</div>${verdict('Myth')}
    <div class="card" style="position:relative;margin-top:50px;padding:44px 50px"><div class="body" style="font-size:44px">UVA reaches your skin <b>all year round</b>, even through clouds and car windows. Hands show sun spots first, so apply SPF after you wash them.</div></div>
    <div style="margin-top:46px;display:flex;justify-content:center;align-items:center;gap:14px;color:var(--goldd)">${ic('bookmark', 40, 2.4)}<span class="lbl" style="color:var(--goldd)">Save this</span></div>`, qDeco)],
  ['08_1200_suwak_igly', story(`<div class="script g" style="font-size:130px">Be honest</div><div class="caps" style="font-size:80px;color:var(--ink);margin-top:30px">How scared are you of treatments with needles?</div>`, qDeco)],
  ['08_1300_bez_igiel', story(`<div class="script g" style="font-size:120px">Good news</div><div class="caps" style="font-size:78px;color:var(--ink);margin-top:24px">Firmer skin without a single needle</div>
    <div class="med" style="position:relative;margin:50px auto 0;width:200px;height:200px">${ic('noneedle', 110, 1.8)}</div>
    <div class="body" style="font-size:42px;margin-top:44px">RF Firming Lift uses gentle heat to tighten skin and boost collagen. No needles, no downtime.</div>
    <div style="margin-top:40px"><span class="pill">Door 8 · £69 <s style="opacity:.7">£90</s> · today only</span></div>`, qDeco)],
  ['09_1200_quiz_oczyszczanie', story(`<div class="script g" style="font-size:130px">Quiz</div><div class="caps" style="font-size:84px;color:var(--ink);margin-top:24px">Which cleanse is the gentlest?</div>
    <div style="margin:50px auto 0;width:780px;text-align:left">${[['A', 'diamond', 'Diamond peel'], ['B', 'waves', 'Ultrasound cleanse'], ['C', 'cross', 'Grainy scrub']].map(([l, k, t]) => `<div class="card" style="position:relative;display:flex;align-items:center;gap:26px;padding:22px 34px;margin-bottom:22px"><span class="caps g" style="font-size:56px">${l}</span><span style="color:var(--goldd)">${ic(k, 50, 2.2)}</span><span class="body" style="font-size:42px">${t}</span></div>`).join('')}</div>`, qDeco)],
  ['09_1300_odpowiedz', story(`<div class="lbl" style="color:var(--goldd)">The answer</div>${verdict('B')}<div class="script g" style="font-size:100px">Ultrasound cleanse</div>
    <div class="card" style="position:relative;margin-top:40px;padding:44px 50px"><div class="body" style="font-size:44px">SonoSilk loosens dirt with ultrasound vibrations, with <b>no friction at all</b>. Perfect for sensitive skin.</div></div>
    <div class="body" style="font-size:38px;margin-top:40px;color:var(--ink2)">Grainy scrubs? Leave them in 2026.</div>`, qDeco + bubbles(860, 1180, .6))],
  ['12_1200_mit_czy_fakt_pory', story(`<div class="script g" style="font-size:130px">Myth or fact?</div><div class="caps" style="font-size:88px;color:var(--ink);margin-top:30px">Hot water opens your pores</div>
    <div class="med" style="position:relative;margin:60px auto 0;width:220px;height:220px">${ic('shower', 120, 1.8)}</div>`, qDeco)],
  ['12_1300_odpowiedz', story(`<div class="lbl" style="color:var(--goldd)">The answer</div>${verdict('Myth')}
    <div class="card" style="position:relative;margin-top:50px;padding:44px 50px"><div class="body" style="font-size:44px">Pores have <b>no muscles</b>, so they can’t open or close. Hot water only dries your skin and weakens its barrier.</div></div>
    <div class="body" style="font-size:38px;margin-top:44px;color:var(--ink2)">Tonight on my feed: 5 winter habits that age your skin</div>`, qDeco + snow(820, 1160, 60, .6))],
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
