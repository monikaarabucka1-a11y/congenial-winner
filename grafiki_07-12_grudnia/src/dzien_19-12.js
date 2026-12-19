// node dzien_19-12.js — 19.12: Door 19 The Glow Duo (Hydrogen Pure Glow + PorCerAmid) — karuzela, stories, plansza CTA (czerń i złoto)
process.env.THEME = process.env.THEME || 'czarny';
// node karuzela_16-12.js — 16.12: karuzela EXOsensial (egzosomy + biomikroigły z gąbek morskich), styl luxury czarno-złoty
// node dzien_17-12.js — czw 17.12: Door 17 Vampire Lift (twarz + szyja £200) — post, stories, animowana rolka (czerń i złoto)
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const E = require('./build_e3.js');
const OUT = path.join(__dirname, '..', 'dzien_19-12');
let uid = 0;
const HEAD = (w, h) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;0,900;1,700;1,800&family=Great+Vibes&family=Cinzel:wght@600;700&family=Montserrat:wght@500;600;700&display=block" rel="stylesheet">
<style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:${w}px;height:${h}px;overflow:hidden}body{font-family:Montserrat}
.pg{position:relative;width:${w}px;height:${h}px;overflow:hidden;background:#efe6d8}.a{position:absolute}
.pf{font-family:'Playfair Display',serif}.gv{font-family:'Great Vibes',cursive}
.gold{background:linear-gradient(180deg,#fff3cf 0%,#f0cf86 30%,#c08a3e 55%,#f6dc9c 75%,#a8742f 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.green{color:#141210}
.goldd{background:linear-gradient(180deg,#e2b86a 0%,#b8843a 50%,#9a6a28 80%,#d0a45c 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
</style></head><body>`;
const brushC = (x, y, w, h, stops, inner = '', rot = 0) => { const id = 'c' + (uid++);
  return `<svg class="a" style="left:${x}px;top:${y}px;overflow:visible;rotate:${rot}deg" width="${w}" height="${h}"><defs>
   <filter id="f${id}" x="-8%" y="-40%" width="116%" height="180%"><feTurbulence type="fractalNoise" baseFrequency="0.011 0.45" numOctaves="4" seed="${7 + uid}"/><feDisplacementMap in="SourceGraphic" scale="${h * .38}"/></filter>
   <linearGradient id="g${id}" x1="0" x2="1" y1="0" y2=".3">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient></defs>
   <rect x="0" y="${h * .12}" width="${w}" height="${h * .76}" rx="${h * .22}" fill="url(#g${id})" filter="url(#f${id})"/></svg>
   <div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;display:flex;flex-direction:column;align-items:center;justify-content:center;rotate:${rot}deg">${inner}</div>`; };
const GREEN = [[0, '#0a0a0a', 0], [.05, '#111010'], [.4, '#2a2724'], [.6, '#141210'], [.95, '#080808'], [1, '#080808', 0]];
const GOLDB = [[0, '#d9b46f', 0], [.06, '#dcb873'], [.45, '#f6e1ad'], [.7, '#e0bd7a'], [.94, '#c99f5c'], [1, '#c99f5c', 0]];
// kokarda z zielonej satyny
const bow = (x, y, s = 1) => `<svg class="a" style="left:${x}px;top:${y}px;filter:drop-shadow(0 18px 24px rgba(0,0,0,.35))" width="${420 * s}" height="${380 * s}" viewBox="0 0 420 380"><defs>
 <linearGradient id="sat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#060606"/><stop offset=".35" stop-color="#3a3632"/><stop offset=".5" stop-color="#8a8178"/><stop offset=".62" stop-color="#24211e"/><stop offset="1" stop-color="#050505"/></linearGradient>
 <linearGradient id="sat2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060606"/><stop offset=".4" stop-color="#33302c"/><stop offset=".55" stop-color="#7d756c"/><stop offset=".7" stop-color="#1f1d1b"/><stop offset="1" stop-color="#040404"/></linearGradient>
 <linearGradient id="tl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2724"/><stop offset=".5" stop-color="#4a4540"/><stop offset="1" stop-color="#060606"/></linearGradient></defs>
 <path d="M190 190 C150 250 110 300 40 370 L95 372 C130 320 170 270 205 205Z" fill="url(#tl)" stroke="#c9a15a" stroke-width="1.5"/>
 <path d="M215 195 C250 260 270 300 330 370 L380 350 C320 300 270 250 228 190Z" fill="url(#tl)" stroke="#c9a15a" stroke-width="1.5"/>
 <path d="M200 175 C140 70 40 40 20 110 C5 170 80 230 200 195Z" fill="url(#sat)" stroke="#c9a15a" stroke-width="1.8"/>
 <path d="M70 120 C100 110 150 140 185 180" fill="none" stroke="rgba(255,245,230,.28)" stroke-width="6" stroke-linecap="round"/>
 <path d="M215 175 C280 60 390 50 405 120 C415 180 330 230 215 197Z" fill="url(#sat2)" stroke="#c9a15a" stroke-width="1.8"/>
 <path d="M350 115 C320 110 270 140 235 180" fill="none" stroke="rgba(255,245,230,.24)" stroke-width="6" stroke-linecap="round"/>
 <rect x="183" y="160" width="52" height="50" rx="16" fill="url(#sat)" stroke="#c9a15a" stroke-width="1.8"/></svg>`;
// złoty medal
const medal = (x, y, d, html) => `<div class="a" style="left:${x}px;top:${y}px;width:${d}px;height:${d}px;border-radius:50%;
 background:radial-gradient(circle at 35% 28%,#fff6d8 0%,#f3d58e 22%,#d4a352 52%,#a8722c 78%,#e7c27a 100%);box-shadow:0 22px 40px -12px rgba(60,35,5,.6),inset 0 0 0 ${d * .035}px rgba(255,240,200,.65),inset 0 0 0 ${d * .055}px rgba(150,100,35,.6);
 display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center">${html}</div>`;
const clock = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 64 64" fill="none" stroke="#2a1a08" stroke-width="5" stroke-linecap="round"><circle cx="32" cy="32" r="25"/><path d="M32 18v15l10 6"/></svg>`;
const ICONS = {
  exo: '<circle cx="22" cy="24" r="9"/><circle cx="44" cy="22" r="7"/><circle cx="34" cy="44" r="10"/><path d="M29 28l4 6M38 28l-2 7"/>',
  needle: '<path d="M14 50 42 22M38 18l8 8M44 12l8 8"/><path d="M18 40l6 6"/>',
  clock: '<circle cx="32" cy="32" r="22"/><path d="M32 20v13l9 5"/>',
  glow: '<path d="M32 8l5 17 17 5-17 5-5 17-5-17-17-5 17-5Z"/>',
};
const icon = (k, d) => `<div style="width:${d}px;height:${d}px;border-radius:50%;margin:0 auto;background:radial-gradient(circle at 40% 30%,#2e2b28,#0a0a0a 70%);box-shadow:0 0 0 3px #d9b26c,0 0 0 6px rgba(217,178,108,.25),0 14px 26px -8px rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center">
 <svg width="${d * .5}" height="${d * .5}" viewBox="0 0 64 64" fill="none" stroke="#f0cf86" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">${ICONS[k]}</svg></div>`;
const sparkles = (n, W, H, y0 = 0) => { let s = '', r = 11; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < n; i++) { const x = rnd() * W, y = y0 + rnd() * H, z = 2 + rnd() * 5; s += `<div class="a" style="left:${x}px;top:${y}px;width:${z}px;height:${z}px;border-radius:50%;background:#fff3cf;box-shadow:0 0 ${z * 3}px ${z}px rgba(255,220,150,.55);opacity:${.4 + rnd() * .6}"></div>`; } return s; };
const BA = (x, y, w, h, rows = false) => { const lab = (t, i) => `<span style="display:inline-block;padding:8px 24px;border-radius:30px;font-weight:700;font-size:22px;letter-spacing:.3em;${i ? 'background:linear-gradient(90deg,#f6e1ad,#d4a352);color:#1f1406' : 'background:#0a0a0a;color:#f0cf86;border:1.5px solid #d9b26c'}">${t}</span>`;
  const cell = (src, t, i) => `<div style="flex:1;position:relative;background:url(${src}) center ${rows ? "30%" : "top"}/cover">${rows ? `<div style="position:absolute;left:14px;top:14px">${lab(t, i)}</div>` : `<div style="position:absolute;bottom:16px;left:0;right:0;text-align:center">${lab(t, i)}</div>`}</div>`;
  return `<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;padding:10px;border-radius:22px;background:linear-gradient(135deg,#f7e3b0,#c08a3e 40%,#f3d58e 60%,#a8742f);box-shadow:0 30px 50px -18px rgba(30,20,5,.6)">
  <div style="width:100%;height:100%;border-radius:14px;overflow:hidden;display:flex;flex-direction:${rows ? 'column' : 'row'};gap:4px;background:#0a0a0a">${cell('exo_twarz_przed.jpg', 'BEFORE', 0)}${cell('exo_twarz_po.jpg', 'AFTER', 1)}</div></div>`; };
const priceCard = (x, y, w, sc = 1) => `<div class="a" style="left:${x}px;top:${y}px;width:${w}px;padding:${26 * sc}px ${20 * sc}px ${24 * sc}px;border-radius:${46 * sc}px;text-align:center;
 background:linear-gradient(180deg,#fffaf0,#f6ecda);box-shadow:0 0 0 ${4 * sc}px #d4a352,0 0 0 ${10 * sc}px rgba(255,250,240,.9),0 0 0 ${12 * sc}px #c08a3e,0 40px 60px -20px rgba(40,25,5,.55)">
 <div class="pf green" style="font-weight:900;font-size:${64 * sc}px;line-height:1">EXOSENSIAL</div>
 <div class="pf green" style="font-weight:700;font-size:${30 * sc}px;letter-spacing:.06em;margin-top:${6 * sc}px">EXOSOME THERAPY</div>
 <div style="margin:${16 * sc}px auto ${6 * sc}px;display:inline-block;padding:${8 * sc}px ${36 * sc}px;border-radius:40px;background:linear-gradient(90deg,#e9c77f,#fff0c8 50%,#d9b26c);font-family:'Playfair Display';font-weight:800;font-size:${30 * sc}px;letter-spacing:.08em;color:#2a1a08">TODAY ONLY</div>
 <div class="pf green" style="font-weight:900;font-size:${190 * sc}px;line-height:.95;letter-spacing:-.02em;text-shadow:0 4px 0 rgba(212,163,82,.35)">£100</div>
 <div style="font-weight:600;font-size:${26 * sc}px;letter-spacing:.2em;color:#7a5a2a;margin-top:${6 * sc}px">INSTEAD OF <s>£140</s></div></div>`;
const iconRow = (y, d, fs) => `<div class="a" style="left:30px;right:30px;top:${y}px;display:flex;justify-content:space-around">
 ${[['exo', 'Exosome<br>Science'], ['needle', 'Bio-<br>microneedles'], ['clock', 'No<br>Downtime'], ['glow', 'Smoother,<br>Fresher Skin']].map(([k, t]) => `<div style="width:230px;text-align:center">${icon(k, d)}<div style="margin-top:14px;font-weight:600;font-size:${fs}px;line-height:1.15;color:#fbf1df">${t}</div></div>`).join('')}</div>`;
const greenBase = (y, h) => `<svg class="a" style="left:0;top:${y}px" width="1080" height="${h}" viewBox="0 0 1080 ${h}" preserveAspectRatio="none"><defs><linearGradient id="gb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e1c1a"/><stop offset="1" stop-color="#080808"/></linearGradient><linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#a8742f"/><stop offset=".5" stop-color="#fff0c8"/><stop offset="1" stop-color="#a8742f"/></linearGradient></defs>
 <path d="M0 70 C 300 0, 700 120, 1080 30 L1080 ${h} L0 ${h}Z" fill="url(#gb)"/><path d="M0 70 C 300 0, 700 120, 1080 30" fill="none" stroke="url(#gl)" stroke-width="5"/></svg>`;
const backdrop = (W, H, tableY) => `<div class="a" style="inset:-40px;background:url(gabinet.jpg) center/cover;filter:blur(16px) brightness(1.15) saturate(.8)"></div>
 <div class="a" style="inset:0;background:radial-gradient(ellipse at 50% 30%,rgba(255,250,240,.82),rgba(240,228,208,.72) 60%,rgba(220,200,170,.7))"></div>
 ${[[90, 520, 70], [980, 420, 90], [860, 760, 50], [140, 300, 40], [600, 160, 60]].map(([x, y, r]) => `<div class="a" style="left:${x - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:radial-gradient(circle,rgba(255,236,190,.75),rgba(255,236,190,0) 70%)"></div>`).join('')}
 <div class="a" style="left:0;top:${tableY}px;width:${W}px;height:${H - tableY}px;background:url(marmur.jpg) center top/cover;box-shadow:0 -2px 0 rgba(255,255,255,.7),0 -14px 30px -10px rgba(120,90,50,.35)"></div>
 <div class="a" style="left:0;top:${tableY - 6}px;width:${W}px;height:10px;background:linear-gradient(90deg,#c99f5c,#fff0c8,#c99f5c)"></div>`;
const header = (top, sc = 1) => `<img class="a" src="logo_light.png" style="left:${540 - 150 * sc}px;top:${top}px;width:${300 * sc}px;filter:brightness(.55) sepia(1) saturate(2.2) hue-rotate(-8deg) drop-shadow(0 1px 0 rgba(255,255,255,.6))">`;

const BLK = GREEN;
const backdropLux = (W, H, ty) => `<div class="a" style="inset:0;background:url(bg_lux_${ty}.jpg) center/cover"></div>`;

const BA2 = (x, y, w, h, a, b, rows, pos = 'center') => { const lab = (t, i) => `<span style="display:inline-block;padding:8px 24px;border-radius:30px;font-weight:700;font-size:22px;letter-spacing:.3em;${i ? 'background:linear-gradient(90deg,#f6e1ad,#d4a352);color:#1f1406' : 'background:#0a0a0a;color:#f0cf86;border:1.5px solid #d9b26c'}">${t}</span>`;
  const cell = (src, t, i) => `<div style="flex:1;position:relative;background:url(${src}) ${pos}/cover">${rows ? `<div style="position:absolute;left:14px;top:14px">${lab(t, i)}</div>` : `<div style="position:absolute;bottom:16px;left:0;right:0;text-align:center">${lab(t, i)}</div>`}</div>`;
  return `<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;padding:10px;border-radius:22px;background:linear-gradient(135deg,#f7e3b0,#c08a3e 40%,#f3d58e 60%,#a8742f);box-shadow:0 30px 50px -18px rgba(30,20,5,.6)">
  <div style="width:100%;height:100%;border-radius:14px;overflow:hidden;display:flex;flex-direction:${rows ? 'column' : 'row'};gap:4px;background:#0a0a0a">${cell(a, 'BEFORE', 0)}${cell(b, 'AFTER', 1)}</div></div>`; };
const N = 8;
const num = (i) => `<div class="a" style="right:44px;top:44px;padding:8px 20px;border-radius:30px;background:#0a0a0a;border:1.5px solid #d9b26c;color:#f0cf86;font-weight:700;font-size:22px;letter-spacing:.12em">${i}/${N}</div>`;
const title = (y, script, big, sz = 96, w = 960) => `<div class="a" style="left:0;right:0;top:${y}px;text-align:center"><span class="gv goldd" style="font-size:96px;line-height:1;filter:drop-shadow(0 2px 1px rgba(255,250,240,.9)) drop-shadow(0 4px 8px rgba(60,35,5,.35))">${script}</span></div>
 ${brushC((1080 - w) / 2, y + 80, w, sz * 1.6, BLK, `<div class="pf" style="font-weight:900;font-size:${sz}px;line-height:1;color:#fffaf0;text-shadow:0 4px 10px rgba(0,0,0,.45);white-space:nowrap">${big}</div>`)}`;
const base = (txt) => `${greenBase(1190, 160)}<div class="a" style="left:0;right:0;top:1262px;text-align:center;font-weight:600;font-size:26px;letter-spacing:.26em;color:#f0cf86">${txt}</div>`;
const slideBg = (marble = true) => `${backdropLux(1080, 1350, marble ? 1060 : 1350)}`;
const point = (n, h, t, y, x = 70, w = 940) => `<div class="a" style="left:${x}px;top:${y}px;width:${w}px;display:flex;gap:24px;align-items:flex-start">
 <div style="flex:0 0 74px;height:74px;border-radius:50%;background:radial-gradient(circle at 35% 28%,#fff6d8,#e2b866 45%,#a8722c 90%);box-shadow:0 10px 20px -8px rgba(60,35,5,.6);display:flex;align-items:center;justify-content:center;font-family:'Playfair Display';font-weight:900;font-size:36px;color:#1f1406">${n}</div>
 <div><div class="pf" style="font-weight:900;font-size:38px;color:#141210;line-height:1.1">${h}</div><div style="font-weight:500;font-size:28px;line-height:1.35;color:#3d342b;margin-top:6px">${t}</div></div></div>`;
const glass = (x, y, w, h, inner) => `<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:30px;background:rgba(255,252,246,.78);box-shadow:0 0 0 2px rgba(212,163,82,.7),0 30px 50px -24px rgba(40,25,5,.45);backdrop-filter:blur(6px)">${inner}</div>`;

// --- ilustracje ---
const cellsSVG = `<svg width="940" height="380" viewBox="0 0 940 380"><defs>
 <radialGradient id="cel" cx=".4" cy=".35"><stop offset="0" stop-color="#fff6ee"/><stop offset=".7" stop-color="#f4d9c8"/><stop offset="1" stop-color="#e3b9a2"/></radialGradient>
 <radialGradient id="nuc" cx=".4" cy=".35"><stop offset="0" stop-color="#d9a38c"/><stop offset="1" stop-color="#a8674f"/></radialGradient>
 <radialGradient id="ves" cx=".35" cy=".3"><stop offset="0" stop-color="#fff8e0"/><stop offset=".5" stop-color="#f0cf86"/><stop offset="1" stop-color="#a8742f"/></radialGradient>
 <marker id="ar" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#a8742f"/></marker></defs>
 <ellipse cx="160" cy="190" rx="140" ry="150" fill="url(#cel)" stroke="#c99f5c" stroke-width="3"/><ellipse cx="150" cy="185" rx="50" ry="46" fill="url(#nuc)"/>
 <ellipse cx="780" cy="190" rx="140" ry="150" fill="url(#cel)" stroke="#c99f5c" stroke-width="3"/><ellipse cx="790" cy="195" rx="50" ry="46" fill="url(#nuc)"/>
 <path d="M300 150 C 420 90, 520 90, 640 150" fill="none" stroke="#a8742f" stroke-width="3" stroke-dasharray="10 10" marker-end="url(#ar)"/>
 <path d="M300 240 C 420 300, 520 300, 640 240" fill="none" stroke="#a8742f" stroke-width="3" stroke-dasharray="10 10" marker-end="url(#ar)"/>
 ${[[370, 118, 22], [470, 98, 28], [570, 112, 20], [400, 262, 18], [500, 285, 26], [600, 262, 21], [470, 190, 34]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#ves)" stroke="#8a5d24" stroke-width="1.5"/><circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .25}" fill="#fff" opacity=".8"/>`).join('')}
 <text x="160" y="370" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="22" letter-spacing="3" fill="#3d342b">STEM CELL</text>
 <text x="780" y="370" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="22" letter-spacing="3" fill="#3d342b">YOUR SKIN CELL</text>
 <text x="470" y="40" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="22" letter-spacing="3" fill="#8a5d24">EXOSOMES = MESSAGES</text></svg>`;
const spiculeSVG = (() => { let r = 5, sp = ''; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 46; i++) { const x = 40 + rnd() * 380, y = 40 + rnd() * 380, a = rnd() * 180, l = 50 + rnd() * 70;
    if ((x - 230) ** 2 + (y - 230) ** 2 > 185 ** 2) continue;
    sp += `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M${-l / 2} 0 Q 0 -6 ${l / 2} 0 Q 0 6 ${-l / 2} 0Z" fill="url(#spg)" stroke="#3f5964" stroke-width="1"/><path d="M${-l / 2.6} -.6 L ${l / 2.6} -.6" stroke="#fff" stroke-width=".8" opacity=".9"/></g>`; }
  return `<svg width="460" height="460" viewBox="0 0 460 460"><defs><radialGradient id="lens" cx=".45" cy=".4"><stop offset="0" stop-color="#e6f1f4"/><stop offset=".75" stop-color="#b9d0d8"/><stop offset="1" stop-color="#7d9aa6"/></radialGradient>
   <linearGradient id="spg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#c9dce2"/><stop offset="1" stop-color="#55737f"/></linearGradient>
   <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0c8"/><stop offset=".4" stop-color="#c08a3e"/><stop offset=".7" stop-color="#f3d58e"/><stop offset="1" stop-color="#8a5d24"/></linearGradient><clipPath id="lc"><circle cx="230" cy="230" r="190"/></clipPath></defs>
   <circle cx="230" cy="230" r="205" fill="url(#rim)"/><circle cx="230" cy="230" r="190" fill="url(#lens)"/><g clip-path="url(#lc)">${sp}</g>
   <circle cx="230" cy="230" r="190" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="8"/><path d="M110 120 A150 150 0 0 1 230 70" stroke="#fff" stroke-width="10" fill="none" opacity=".45" stroke-linecap="round"/></svg>`; })();
const skinSVG = (() => { let r = 9, sp = '', dots = ''; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 16; i++) { const x = 60 + i * 52 + rnd() * 20, y = 120 + rnd() * 60, a = 55 + rnd() * 70; sp += `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-38 0 Q 0 -5 38 0 Q 0 5 -38 0Z" fill="#e3eff2" stroke="#3f5964" stroke-width="1.6"/></g>`; }
  for (let i = 0; i < 26; i++) { const x = 50 + rnd() * 840, y = 60 + rnd() * 250; dots += `<circle cx="${x}" cy="${y}" r="${5 + rnd() * 5}" fill="url(#ves2)" stroke="#8a5d24" stroke-width="1"/>`; }
  let fib = ''; for (let k = 0; k < 7; k++) { const y = 270 + k * 22; fib += `<path d="M20 ${y} C 160 ${y - 14}, 300 ${y + 14}, 460 ${y} S 760 ${y - 14}, 920 ${y}" fill="none" stroke="${k % 2 ? '#d9a38c' : '#e8bfa9'}" stroke-width="5" stroke-linecap="round"/>`; }
  return `<svg width="940" height="440" viewBox="0 0 940 440"><defs><linearGradient id="epi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dccd"/><stop offset="1" stop-color="#eec5b1"/></linearGradient>
   <linearGradient id="der" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f9e6dc"/><stop offset="1" stop-color="#f1d2c3"/></linearGradient>
   <radialGradient id="ves2" cx=".35" cy=".3"><stop offset="0" stop-color="#fff8e0"/><stop offset=".5" stop-color="#f0cf86"/><stop offset="1" stop-color="#a8742f"/></radialGradient></defs>
   <rect x="10" y="90" width="920" height="140" rx="10" fill="url(#epi)"/><path d="M10 90 C 200 78, 400 102, 600 86 S 860 96, 930 88" fill="none" stroke="#d5a28c" stroke-width="4"/>
   <rect x="10" y="230" width="920" height="200" rx="10" fill="url(#der)"/>${fib}${sp}${dots}
   <text x="20" y="40" font-family="Montserrat" font-weight="700" font-size="22" letter-spacing="3" fill="#8a5d24">● EXOSOMES</text>
   <text x="260" y="40" font-family="Montserrat" font-weight="700" font-size="22" letter-spacing="3" fill="#5c7a86">— BIO-NEEDLES</text>
   <text x="930" y="130" text-anchor="end" font-family="Montserrat" font-weight="700" font-size="20" letter-spacing="2" fill="#8a5d24" opacity=".8">EPIDERMIS</text>
   <text x="930" y="420" text-anchor="end" font-family="Montserrat" font-weight="700" font-size="20" letter-spacing="2" fill="#8a5d24" opacity=".8">DERMIS · COLLAGEN</text></svg>`; })();

const S = [];
const THEMES = {
  czarny:   {bg: 'satyna_czarna.jpg',   ink: '#f6ead4', body: '#d9ccb6', brush: [[0, '#b8843c', 0], [.06, '#d9b46f'], [.45, '#f6e1ad'], [.7, '#e0bd7a'], [.94, '#c99f5c'], [1, '#c99f5c', 0]], brushInk: '#141210', base: ['#2a2622', '#050505'], logo: false, bow: 'kokarda_zlota.png'},
  blush:    {bg: 'satyna_blush.jpg',    ink: '#4a1f28', body: '#6b3a42', brush: [[0, '#4a1f28', 0], [.05, '#4a1f28'], [.45, '#6e3340'], [.6, '#55242f'], [.95, '#3d1820'], [1, '#3d1820', 0]], brushInk: '#fff3ef', base: ['#5a2a33', '#2e0f16'], logo: true},
  bordo:    {bg: 'satyna_bordo.jpg',    ink: '#fbeee0', body: '#ead2c4', brush: [[0, '#b8843c', 0], [.06, '#d9b46f'], [.45, '#f6e1ad'], [.7, '#e0bd7a'], [.94, '#c99f5c'], [1, '#c99f5c', 0]], brushInk: '#3a0a16', base: ['#3a0a16', '#12030a'], logo: false},
  espresso: {bg: 'satyna_espresso.jpg', ink: '#f7ecdd', body: '#e2d2bd', brush: [[0, '#f3e6d3', 0], [.05, '#efe0c8'], [.45, '#fff7ea'], [.7, '#ecdcc2'], [.95, '#e2cfb2'], [1, '#e2cfb2', 0]], brushInk: '#2b1d15', base: ['#3b2a20', '#140c08'], logo: false},
};
const T = THEMES[process.env.THEME];
const themed = (h) => { if (!T) return h;
  const B = BLK.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('');
  h = h.split(B).join(T.brush.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join(''));
  h = h.replace(/background:url\(bg_lux_\d+\.jpg\) center\/cover/g, `background:url(${T.bg}) center/cover`)
   .replace(/color:#141210/g, 'color:' + T.ink).replace(/color:#3d342b/g, 'color:' + T.body)
   .replace(/color:#fffaf0;text-shadow/g, `color:${T.brushInk};text-shadow`)
   .replace(/stop-color="#1e1c1a"/g, `stop-color="${T.base[0]}"`).replace(/stop-color="#080808"/g, `stop-color="${T.base[1]}"`);
  if (T.bow) h = h.replace(/kokarda_czarna\.png/g, T.bow);
  if (!T.logo) h = h.replace(/filter:brightness\(\.55\) sepia\(1\) saturate\(2\.2\) hue-rotate\(-8deg\) drop-shadow\(0 1px 0 rgba\(255,255,255,\.6\)\)/g, 'filter:brightness(1.35) drop-shadow(0 2px 6px rgba(0,0,0,.5))');
  return h; };
ICONS.drop = '<path d="M32 8C24 20 16 29 16 40a16 16 0 0 0 32 0C48 29 40 20 32 8Z"/><path d="M24 41a8 8 0 0 0 8 8"/>';
ICONS.tube = '<rect x="24" y="8" width="16" height="44" rx="8"/><path d="M24 30h16"/><path d="M28 8V4h8v4"/>';
ICONS.neck = '<path d="M22 10c0 12 2 20 2 28M42 10c0 12-2 20-2 28"/><path d="M14 56c4-10 12-14 18-14s14 4 18 14"/>';
const bg = (h) => `<div class="a" style="inset:0;background:url(satyna_czarna.jpg) center/cover"></div>`;
const price2 = (x, y, w, sc, t1, t2, p, old) => `<div class="a" style="left:${x}px;top:${y}px;width:${w}px;padding:${26 * sc}px ${20 * sc}px ${24 * sc}px;border-radius:${46 * sc}px;text-align:center;
 background:linear-gradient(180deg,#fffaf0,#f6ecda);box-shadow:0 0 0 ${4 * sc}px #d4a352,0 0 0 ${10 * sc}px rgba(255,250,240,.9),0 0 0 ${12 * sc}px #c08a3e,0 40px 60px -20px rgba(0,0,0,.7)">
 <div class="pf" style="font-weight:900;font-size:${62 * sc}px;line-height:1;color:#141211">${t1}</div>
 <div class="pf" style="font-weight:700;font-size:${28 * sc}px;letter-spacing:.06em;margin-top:${8 * sc}px;color:#141211">${t2}</div>
 <div style="margin:${16 * sc}px auto ${6 * sc}px;display:inline-block;padding:${8 * sc}px ${36 * sc}px;border-radius:40px;background:linear-gradient(90deg,#e9c77f,#fff0c8 50%,#d9b26c);font-family:'Playfair Display';font-weight:800;font-size:${30 * sc}px;letter-spacing:.08em;color:#2a1a08">TODAY ONLY</div>
 <div class="pf" style="font-weight:900;font-size:${190 * sc}px;line-height:.95;letter-spacing:-.02em;color:#141211;text-shadow:0 4px 0 rgba(212,163,82,.35)">${p}</div>
 <div style="font-weight:600;font-size:${26 * sc}px;letter-spacing:.2em;color:#7a5a2a;margin-top:${6 * sc}px">INSTEAD OF <s>${old}</s></div></div>`;
const icons2 = (y, d, fs, items) => `<div class="a" style="left:30px;right:30px;top:${y}px;display:flex;justify-content:space-around">
 ${items.map(([k, t]) => `<div style="width:230px;text-align:center">${icon(k, d)}<div style="margin-top:14px;font-weight:600;font-size:${fs}px;line-height:1.15;color:#fbf1df">${t}</div></div>`).join('')}</div>`;
const pointL = (...a) => point(...a).replace('flex:0 0 74px;height:74px', 'flex:0 0 90px;height:90px').replace('font-size:36px;color:#1f1406', 'font-size:42px;color:#1f1406').replace('font-size:38px;color:#141210', 'font-size:48px;color:#141210').replace('font-size:28px;line-height:1.35', 'font-size:34px;line-height:1.35');
const IC = [['drop', 'Your Own<br>Plasma'], ['glow', 'Growth<br>Factors'], ['neck', 'Face +<br>Neck'], ['clock', 'Natural,<br>Lasting Glow']];
const scriptT = (y, t, fs = 104) => `<div class="a" style="left:0;right:0;top:${y}px;text-align:center"><span class="gv goldd" style="font-size:${fs}px;line-height:1;filter:drop-shadow(0 4px 8px rgba(0,0,0,.5))">${t}</span></div>`;
const bigBrush = (x, y, w, h, t, fs) => brushC(x, y, w, h, BLK, `<div class="pf" style="font-weight:900;font-size:${fs}px;line-height:1;color:#fffaf0;text-shadow:0 4px 10px rgba(0,0,0,.45);white-space:nowrap">${t}</div>`);
const ctaBrush = (x, y, w, h, t, fs = 30) => brushC(x, y, w, h, GOLDB, `<span class="pf" style="font-style:italic;font-weight:800;font-size:${fs}px;letter-spacing:.08em;color:#2a1a08;white-space:nowrap">${t}</span>`);
const BOW = (x, y, w) => `<img class="a" src="kokarda_czarna.png" style="left:${x}px;top:${y}px;width:${w}px;rotate:-12deg;filter:drop-shadow(0 18px 22px rgba(0,0,0,.45))">`;
ICONS.pore = '<circle cx="32" cy="32" r="24"/><circle cx="24" cy="26" r="3"/><circle cx="38" cy="22" r="2"/><circle cx="40" cy="36" r="3.5"/><circle cx="26" cy="42" r="2.5"/>';
ICONS.shield = '<path d="M32 6 52 14v16c0 14-9 23-20 28C21 53 12 44 12 30V14Z"/><path d="m23 31 6 6 12-13"/>';
IC.length = 0; IC.push(...[['drop', 'Hydrogen<br>Cleanse'], ['pore', 'Refined<br>Pores'], ['shield', 'Stronger<br>Barrier'], ['glow', 'Porcelain<br>Glow']]);
const medal19 = (x, y, d) => medal(x, y, d, `<div style="font-size:${d * .085}px;font-weight:700;letter-spacing:.14em;color:#3a2810">2 IN 1</div><div class="pf" style="font-style:italic;font-weight:900;font-size:${d * .2}px;line-height:.9;color:#2a1a08">SAVE</div><div class="pf" style="font-weight:900;font-size:${d * .16}px;line-height:1;color:#2a1a08">£45</div>`);
const OFFER = (sc) => price2(sc === 1 ? 210 : 250, sc === 1 ? 760 : 520, sc === 1 ? 660 : 580, sc === 1 ? 1 : .9, 'THE GLOW DUO', 'HYDROGEN + PORCERAMID', '£115', '£160');
const DAYS = (y, sc = 1) => `<div class="a" style="left:0;right:0;top:${y}px;text-align:center"><div style="display:inline-flex;align-items:center;gap:${16 * sc}px;padding:${14 * sc}px ${34 * sc}px;border-radius:${60 * sc}px;background:rgba(10,8,6,.85);border:${3 * sc}px solid #d9b26c;box-shadow:0 0 ${24 * sc}px rgba(240,207,134,.35)"><div style="margin:0">${icon('clock', Math.round(56 * sc))}</div><div style="text-align:left"><div class="pf" style="font-weight:900;font-size:${46 * sc}px;line-height:1.05;color:#f0cf86">Book it as 2 visits</div><div style="font-weight:600;font-size:${25 * sc}px;letter-spacing:.12em;color:#fbf1df;margin-top:${4 * sc}px">ON TWO DIFFERENT DAYS · YOUR CHOICE</div></div></div></div>`;
const sub = (y, t, fs = 34) => `<div class="a" style="left:0;right:0;top:${y}px;text-align:center"><span class="pf" style="font-style:italic;font-weight:800;font-size:${fs}px;letter-spacing:.14em;color:#141210">${t}</span></div>`;
const photoTop = (src, h, pos = 'center') => `<div class="a" style="left:0;top:0;width:1080px;height:${h}px;background:url(${src}) ${pos}/cover"></div><div class="a" style="left:0;top:${h - 320}px;width:1080px;height:322px;background:linear-gradient(180deg,rgba(10,9,8,0),#0b0a09 92%)"></div>`;
const pill = (x, w, y, t, fs = 26) => `<div class="a" style="left:${x}px;width:${w}px;top:${y}px;text-align:center"><span style="display:inline-block;padding:9px 26px;border-radius:40px;background:linear-gradient(90deg,#e9c77f,#fff0c8 50%,#d9b26c);font-family:'Playfair Display';font-weight:800;font-size:${fs}px;letter-spacing:.12em;color:#2a1a08;box-shadow:0 8px 18px -6px rgba(0,0,0,.6)">${t}</span></div>`;
const ph2 = (src, x, y, w, h) => `<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:22px;overflow:hidden;box-shadow:0 0 0 4px #d4a352,0 30px 50px -20px rgba(0,0,0,.7)"><img src="${src}" style="width:100%;height:100%;object-fit:cover"></div>`;
const BAx = (a, b, y, h, l2 = 'AFTER') => ph2(a, 50, y, 478, h) + ph2(b, 552, y, 478, h) + pill(50, 478, y + h - 30, 'BEFORE') + pill(552, 478, y + h - 30, l2);
const foot = (y, t) => `<div class="a" style="left:60px;right:60px;top:${y}px;text-align:center"><span class="pf" style="font-style:italic;font-weight:700;font-size:34px;line-height:1.3;color:#f0cf86">${t}</span></div>`;

// ---------- KARUZELA 1080x1350 ----------
const K = {
  'slajd_1': `${bg()}${photoTop('g19_foto2.jpg', 760, 'center 30%')}${BOW(-75, -85, 390)}${header(30, .9)}
   ${scriptT(640, 'Advent Door 19', 110)}
   ${bigBrush(70, 750, 940, 200, 'THE GLOW DUO', 96)}
   ${sub(955, 'HYDROGEN PURE GLOW + PORCERAMID', 32)}
   ${medal19(840, 470, 190)}
   ${greenBase(1030, 320)}${icons2(1078, 104, 22, IC)}
   ${ctaBrush(70, 1258, 940, 88, 'SWIPE FOR REAL RESULTS →')}`,
  'slajd_2': `${bg()}${photoTop('g19_foto3.jpg', 560, 'center 35%')}${header(30, .9)}
   ${scriptT(450, 'Step 1', 110)}
   ${bigBrush(50, 545, 980, 180, 'HYDROGEN PURE GLOW', 70)}
   ${point('1', 'Deep, gentle cleanse', 'hydrogen-rich water &amp; soft suction lift out oil, SPF and dead cells', 760)}
   ${point('2', 'Antioxidant support', 'helps calm the stress of cold air, heating and late nights', 930)}
   ${point('3', 'Instant fresh glow', 'no squeezing, no scrubbing, no downtime', 1100)}`,
  'slajd_3': `${bg()}${photoTop('g19_foto1.jpg', 560, 'center 45%')}${header(30, .9)}
   ${scriptT(450, 'Step 2', 110)}
   ${bigBrush(50, 545, 980, 180, 'PORCERAMID', 92)}
   ${point('1', 'Porcelain-smooth finish', 'refines the look of pores and uneven texture', 760)}
   ${point('2', 'Barrier love', 'ceramide-rich care for dry, winter-stressed skin', 930)}
   ${point('3', 'Subtle, healthy glow', 'calm, even, smooth-looking skin', 1100)}`,
  'slajd_4': `${bg()}${header(30, .9)}${scriptT(110, 'Real results', 100)}
   ${bigBrush(70, 200, 940, 170, 'HYDROGEN CLEANSE', 72)}
   ${BAx('g19_hyd1_przed.jpg', 'g19_hyd1_po.jpg', 400, 760)}${foot(1215, 'Fresher, brighter, more even skin<br>after just one session')}`,
  'slajd_5': `${bg()}${header(30, .9)}${scriptT(110, 'Pores up close', 100)}
   ${bigBrush(70, 200, 940, 170, 'CLEAN &amp; REFINED', 76)}
   ${BAx('g19_nos_przed.jpg', 'g19_nos_po.jpg', 400, 760)}${foot(1215, 'Congestion lifted out,<br>no squeezing needed')}`,
  'slajd_6': `${bg()}${header(30, .9)}${scriptT(110, 'Porcelain skin', 100)}
   ${bigBrush(70, 200, 940, 170, 'PORCERAMID', 92)}
   ${BAx('g19_pca_przed.jpg', 'g19_pca_po.jpg', 400, 760)}${foot(1215, 'Smoother texture &amp;<br>a soft, subtle glow')}`,
  'slajd_7': `${bg()}${header(30, .9)}${scriptT(110, 'Glow at any age', 100)}
   ${bigBrush(70, 200, 940, 170, 'MATURE SKIN', 92)}
   ${BAx('g19_hyd2_przed.jpg', 'g19_hyd2_po.jpg', 400, 760)}${foot(1215, 'Hydrated, plumper,<br>lit-from-within skin')}`,
  'slajd_8': `${bg()}${BOW(-75, -85, 390)}${header(30, .9)}
   ${scriptT(130, 'Advent Door 19')}
   ${bigBrush(70, 225, 940, 190, 'THE GLOW DUO', 96)}
   ${DAYS(405, .9)}
   ${OFFER(.9).replace('top:520px', 'top:548px')}
   ${medal19(855, 730, 180)}
   ${greenBase(1030, 320)}${icons2(1078, 104, 22, IC)}
   ${ctaBrush(70, 1258, 940, 88, 'SEND “ADVENT 19” · BOOK BY 31 JAN')}`,
};

// ---------- STORIES 1080x1920 ----------
const STO = {
  '1200_ankieta': `${bg()}${photoTop('g19_foto2.jpg', 820, 'center 30%')}${header(60, 1)}
   ${scriptT(720, 'Be honest', 120)}
   ${bigBrush(50, 830, 980, 200, 'YOUR SKIN RIGHT NOW?', 74)}
   <div class="a" style="left:120px;right:120px;top:1110px;height:400px;border:3px dashed rgba(217,178,108,.7);border-radius:30px;display:flex;align-items:center;justify-content:center"><span style="font-size:28px;letter-spacing:.24em;color:rgba(240,207,134,.7);font-weight:700">POLL STICKER HERE</span></div>
   ${greenBase(1600, 320)}`,
  '1300_przed_po_pory': `${bg()}${header(60, 1)}${scriptT(200, 'Pores up close', 120)}
   ${bigBrush(50, 310, 980, 210, 'HYDROGEN CLEANSE', 86)}
   ${ph2('g19_nos_przed.jpg', 40, 590, 490, 900)}${ph2('g19_nos_po.jpg', 550, 590, 490, 900)}${pill(40, 490, 1470, 'BEFORE', 28)}${pill(550, 490, 1470, 'AFTER', 28)}
   ${greenBase(1600, 320)}${foot(1700, 'Congestion lifted out, no squeezing')}`,
  '1500_oferta': `${bg()}${BOW(-80, -80, 440)}${header(60, 1)}
   ${scriptT(200, 'Advent Door 19', 130)}
   ${bigBrush(50, 320, 980, 230, 'THE GLOW DUO', 112)}
   ${sub(565, 'HYDROGEN PURE GLOW + PORCERAMID', 36)}${DAYS(640)}
   ${OFFER(1).replace('top:760px', 'top:800px')}
   ${medal19(820, 1170, 230)}
   ${greenBase(1540, 380)}${icons2(1600, 116, 24, IC)}
   ${ctaBrush(60, 1800, 960, 100, 'SEND “ADVENT 19” · BOOK BY 31 JAN', 34)}`,
  '1600_przed_po': `${bg()}${header(60, 1)}${scriptT(200, 'Real result', 120)}
   ${bigBrush(50, 310, 980, 210, 'PORCELAIN GLOW', 96)}
   ${ph2('g19_pca_przed.jpg', 40, 590, 490, 900)}${ph2('g19_pca_po.jpg', 550, 590, 490, 900)}${pill(40, 490, 1470, 'BEFORE', 28)}${pill(550, 490, 1470, 'AFTER', 28)}
   ${greenBase(1600, 320)}${foot(1665, 'Today £115 instead of £160 · Send “ADVENT 19”')}${DAYS(1740, .85)}`,
};

const AN = (a) => `opacity:0;animation:${a} forwards;`;
const W_ = (t, h) => `<div class="a" style="left:0;right:0;top:0;bottom:0;${AN(`wIn .6s cubic-bezier(.2,.8,.2,1) ${t}s`)}">${h}</div>`;
const P_ = (t, h) => `<div class="a" style="left:0;right:0;top:0;bottom:0;${AN(`pop .7s cubic-bezier(.3,1.4,.5,1) ${t}s`)}">${h}</div>`;
const B_ = (t, h) => `<div class="a" style="left:0;right:0;top:0;bottom:0;translate:0 500px;animation:bandup .7s cubic-bezier(.2,.8,.2,1) ${t}s forwards">${h}</div>`;
const CTA = `${bg()}${BOW(-80, -80, 440)}${header(60, 1)}
   ${W_(.1, scriptT(200, 'Advent Door 19', 130))}
   ${P_(.5, bigBrush(50, 320, 980, 230, 'THE GLOW DUO', 112))}
   ${W_(1.0, sub(565, 'HYDROGEN PURE GLOW + PORCERAMID', 36))}${P_(1.3, DAYS(640))}
   ${P_(1.7, OFFER(1).replace('top:760px', 'top:800px'))}
   ${P_(2.3, medal19(820, 1170, 230))}
   ${B_(2.9, greenBase(1540, 380) + icons2(1600, 116, 24, IC))}
   ${P_(3.6, ctaBrush(60, 1800, 960, 100, 'SEND “ADVENT 19” · BOOK BY 31 JAN', 34))}`;
const ACSS = `<style>@keyframes wIn{from{opacity:0;translate:0 40px;filter:blur(8px)}to{opacity:1;translate:0 0;filter:blur(0)}}
@keyframes pop{0%{opacity:0;scale:.6}55%{opacity:1;scale:1.06}75%{scale:.98}100%{opacity:1;scale:1}}
@keyframes bandup{from{translate:0 500px}to{translate:0 0}}</style>`;

(async () => {
  const b = await chromium.launch(); fs.mkdirSync(OUT, {recursive: true});
  const page = async (w, h, html, cb) => { const p = await b.newPage({viewport: {width: w, height: h}});
    const tmp = path.join(__dirname, '_tmp_d19.html'); fs.writeFileSync(tmp, HEAD(w, h).replace('</head>', ACSS + '</head>') + `<div class="pg">${themed(html)}</div></body></html>`);
    await p.goto('file://' + tmp, {waitUntil: 'networkidle'}); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
    await p.evaluate(() => document.getAnimations().forEach(a => a.pause())); await cb(p); fs.unlinkSync(tmp); await p.close(); };
  const mk = (f) => { fs.mkdirSync(path.dirname(f), {recursive: true}); return f; };
  const only = process.env.ONLY ? process.env.ONLY.split(',') : null;
  for (const [n, h] of Object.entries(K)) if (!only || only.includes(n)) await page(1080, 1350, h, (p) => p.screenshot({path: mk(path.join(OUT, 'karuzela', n + '.png'))}));
  for (const [n, h] of Object.entries(STO)) if (!only || only.includes(n)) await page(1080, 1920, h, (p) => p.screenshot({path: mk(path.join(OUT, 'stories', n + '.png'))}));
  console.log('ok static');
  if (!process.env.SKIP_CTA) {
    const fr = path.join(OUT, 'rolka', '_src', 'cta_frames'); fs.rmSync(fr, {recursive: true, force: true}); fs.mkdirSync(fr, {recursive: true});
    await page(1080, 1920, CTA, async (p) => {
      for (let f = 0; f < 6 * 30; f++) { await p.evaluate((ms) => document.getAnimations().forEach(a => a.currentTime = ms), f * 1000 / 30);
        await p.screenshot({path: path.join(fr, `cta_${String(f).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 92}); }
      await p.evaluate(() => document.getAnimations().forEach(a => a.currentTime = 99999));
      await p.screenshot({path: mk(path.join(OUT, 'rolka', '6_cta.png'))}); });
    console.log('ok cta');
  }
  await b.close();
})();
