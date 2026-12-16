// node promo_16-12.js — 16.12: EXOsensial promo w stylu „luxury ad” (zieleń + złoto + marmur)
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const E = require('./build_e3.js');
const OUT = path.join(__dirname, '..', 'dzien_16-12', 'promo');
let uid = 0;
const HEAD = (w, h) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;0,900;1,700;1,800&family=Great+Vibes&family=Cinzel:wght@600;700&family=Montserrat:wght@500;600;700&display=block" rel="stylesheet">
<style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:${w}px;height:${h}px;overflow:hidden}body{font-family:Montserrat}
.pg{position:relative;width:${w}px;height:${h}px;overflow:hidden;background:#efe6d8}.a{position:absolute}
.pf{font-family:'Playfair Display',serif}.gv{font-family:'Great Vibes',cursive}
.gold{background:linear-gradient(180deg,#fff3cf 0%,#f0cf86 30%,#c08a3e 55%,#f6dc9c 75%,#a8742f 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.green{color:#141210}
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

const POST = `${backdrop(1080, 1350, 820)}${sparkles(40, 1080, 800)}
 <img class="a" src="kokarda_czarna.png" style="left:-75px;top:-85px;width:390px;rotate:-12deg;filter:drop-shadow(0 18px 22px rgba(0,0,0,.45))">${header(30, .9)}
 <div class="a" style="left:0;right:0;top:128px;text-align:center"><span class="gv gold" style="font-size:104px;line-height:1;filter:drop-shadow(0 3px 4px rgba(60,35,5,.35))">Advent Door 16</span></div>
 ${brushC(80, 215, 920, 190, GREEN, `<div class="pf" style="font-weight:900;font-size:112px;line-height:1;color:#fffaf0;letter-spacing:.01em;text-shadow:0 4px 10px rgba(0,0,0,.45)">EXOSOMES</div>`)}
 <div class="a" style="left:0;right:0;top:395px;text-align:center"><span class="pf" style="font-style:italic;font-weight:800;font-size:42px;letter-spacing:.32em;color:#141210;padding-left:.32em">+ BIO-NEEDLING</span></div>
 ${BA(40, 480, 560, 560, true)}${priceCard(620, 500, 420, .78)}
 ${medal(880, 862, 175, `${clock(40)}<div class="pf" style="font-style:italic;font-weight:900;font-size:36px;line-height:.95;color:#2a1a08;margin-top:4px">TODAY<br>ONLY</div><div style="font-size:15px;font-weight:700;letter-spacing:.1em;color:#3a2810;margin-top:6px">UNTIL MIDNIGHT</div>`)}
 ${greenBase(1030, 320)}${iconRow(1078, 104, 22)}
 ${brushC(70, 1258, 940, 88, GOLDB, `<span class="pf" style="font-style:italic;font-weight:800;font-size:30px;letter-spacing:.08em;color:#2a1a08;white-space:nowrap">SEND “ADVENT 16” · BOOK BY 31 JAN</span>`)}`;

const STORY = `${backdrop(1080, 1920, 1160)}${sparkles(55, 1080, 1100)}
 <img class="a" src="kokarda_czarna.png" style="left:-80px;top:-80px;width:440px;rotate:-12deg;filter:drop-shadow(0 18px 22px rgba(0,0,0,.45))">${header(60, 1)}
 <div class="a" style="left:0;right:0;top:200px;text-align:center"><span class="gv gold" style="font-size:140px;line-height:1;filter:drop-shadow(0 3px 4px rgba(60,35,5,.35))">Advent Door 16</span></div>
 ${brushC(50, 320, 980, 230, GREEN, `<div class="pf" style="font-weight:900;font-size:140px;line-height:1;color:#fffaf0;text-shadow:0 4px 10px rgba(0,0,0,.45)">EXOSOMES</div>`)}
 <div class="a" style="left:0;right:0;top:545px;text-align:center"><span class="pf" style="font-style:italic;font-weight:800;font-size:50px;letter-spacing:.36em;color:#141210;padding-left:.36em">+ BIO-NEEDLING</span></div>
 ${BA(50, 640, 980, 520)}${priceCard(230, 1185, 560, .88)}
 ${medal(815, 1150, 240, `${clock(52)}<div class="pf" style="font-style:italic;font-weight:900;font-size:46px;line-height:.95;color:#2a1a08;margin-top:4px">TODAY<br>ONLY</div><div style="font-size:17px;font-weight:700;letter-spacing:.1em;color:#3a2810;margin-top:6px">UNTIL MIDNIGHT</div>`)}
 ${greenBase(1560, 360)}${iconRow(1610, 116, 24)}
 ${brushC(60, 1795, 960, 100, GOLDB, `<span class="pf" style="font-style:italic;font-weight:800;font-size:34px;letter-spacing:.08em;color:#2a1a08;white-space:nowrap">SEND “ADVENT 16” · BOOK BY 31 JAN</span>`)}`;

(async () => {
  const b = await chromium.launch(); fs.mkdirSync(OUT, {recursive: true});
  for (const [n, w, h, html] of [['post_exosensial_1080x1350', 1080, 1350, POST], ['story_exosensial_1080x1920', 1080, 1920, STORY]]) {
    const p = await b.newPage({viewport: {width: w, height: h}});
    const tmp = path.join(__dirname, '_tmp_promo16.html'); fs.writeFileSync(tmp, HEAD(w, h) + `<div class="pg">${html}</div></body></html>`);
    await p.goto('file://' + tmp, {waitUntil: 'networkidle'}); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
    await p.screenshot({path: path.join(OUT, n + '.png')}); fs.unlinkSync(tmp); await p.close(); console.log('ok', n);
  }
  await b.close();
})();
