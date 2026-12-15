// node rolka_wideo_15.js — 15.12: rolka z nagrań Moniki (tlen + maska + LED) z nakładkami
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
const OUT = path.join(__dirname, '..', 'dzien_15-12', 'rolka_wideo');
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
const VID = path.join(OUT, '_src');
// nakładki (przezroczyste) — karta u góry, ciemna pigułka nad strefą UI Instagrama
const L = [
  ['1_hook', lightCard('', 'Grey, tired winter skin?', 'watch this', 150)],
  ['2_tlen', lightCard('STEP 1', 'Oxygen infusion', 'serum pushed deeper', 150) + darkPill('oxygen', 'Pressurised oxygen', 'a fine, cooling mist', 1470)],
  ['3_maska', lightCard('STEP 2', 'Nourishing mask', 'worked into the skin', 150) + darkPill('drop', 'Deep hydration', 'skin drinks it in', 1470)],
  ['4_led', lightCard('STEP 3', 'LED light therapy', 'calm & renew', 150) + darkPill('led', 'VivaLumix light', 'calms redness, boosts glow', 1470)],
];
L.forEach(([n, h]) => add('nakladki_na_wideo/' + n, 1080, 1920, h, true));
const ledPh = (h) => h > 1500 ? ph('led_foto.jpg', 0, 0, 1080, h, 'auto 1920px', 'right top') : ph('led_foto.jpg', 0, 0, 1080, h, '1080px auto', '0 -300px');
const CTA = `${BLACK}${ledPh(1000)}
    ${fade('left:0;top:0;width:1080px;height:300px;background:linear-gradient(180deg,rgba(246,235,219,.95) 25%,rgba(246,235,219,0))')}
    ${fade('left:0;top:640px;width:1080px;height:370px;background:linear-gradient(180deg,rgba(246,235,219,0),#f6ebdb 90%)')}
    ${bokeh(16, [0, 700, 1080, 900])}${LOGO(400, 110, 280)}
    <div class="a" style="left:0;right:0;top:770px;text-align:center"><div class="sc g" style="font-size:110px;padding-bottom:8px">Advent Door 15</div></div>
    ${brush(90, 910, 900, 116, '<span class="cz" style="font-size:40px;color:#3a2810;white-space:nowrap">OxiVelour + VivaLumix Glow</span>')}
    <div class="box" style="left:250px;right:250px;top:1070px;height:300px;text-align:center;padding-top:22px"><div style="font-size:22px;letter-spacing:.3em;font-weight:600;color:#5e4b3b">TODAY ONLY</div><div class="cz g" style="font-size:150px;line-height:1.05">£110</div><div style="font-size:26px;letter-spacing:.24em;color:#8a6534;font-weight:600">INSTEAD OF <s>£140</s></div></div>
    <div class="a" style="left:60px;right:60px;top:1405px;display:flex;justify-content:space-around">
     ${[['oxygen', 'OXYGEN + SERUM'], ['led', 'LED LIGHT'], ['calendar', 'BOOK BY 31 JAN']].map(([k, t]) => `<div style="display:flex;align-items:center;gap:12px">${pearl(k, 70)}<span style="font-size:19px;letter-spacing:.14em;font-weight:600;color:#2a1f17;width:150px;line-height:1.3">${t}</span></div>`).join('')}</div>
    ${darkB(300, '<span class="cz gl" style="font-size:56px">Send “ADVENT 15”</span><span style="font-size:22px;letter-spacing:.3em;color:#e2c48f;font-weight:600">BOOK TODAY · TREATMENT BY 31 JAN 2027</span>')}${frame()}`;
add('5_cta', 1080, 1920, CTA);
add('okladka', 1080, 1920, `${BLACK}${ledPh(1920)}
    ${fade('left:0;top:0;width:1080px;height:420px;background:linear-gradient(180deg,rgba(10,8,6,.85),rgba(10,8,6,0))')}
    ${fade('left:0;top:1050px;width:1080px;height:870px;background:linear-gradient(180deg,rgba(10,8,6,0),rgba(10,8,6,.92) 55%)')}
    ${LOGO(400, 110, 280)}
    <div class="a" style="left:0;right:0;top:1180px;text-align:center"><div class="cz" style="font-size:64px;color:#fbf1df;letter-spacing:.04em">GREY, TIRED SKIN?</div><div class="sc g" style="font-size:120px;padding-bottom:10px">Oxygen & light</div><div style="font-size:26px;letter-spacing:.34em;color:#e2c48f;font-weight:600;margin-top:10px">MY WINTER GLOW RITUAL</div></div>${frame()}`);

if (require.main !== module) return;
(async () => {
  const b = await chromium.launch();
  let i = 0;
  for (const [name, w, h, html, tr] of pieces) {
    const p = await b.newPage({viewport: {width: w, height: h}});
    const head = E.HEAD.replace('</style>', `html,body{width:${w}px;height:${h}px}.pg{width:${w}px;height:${h}px}${tr ? 'html,body,.pg{background:transparent!important}' : ''}</style>`);
    const tmp = path.join(__dirname, `_tmp_rw15_${i++}.html`);
    fs.writeFileSync(tmp, head + `<div class="pg">${html}</div></body></html>`);
    await p.goto('file://' + tmp, {waitUntil: 'networkidle'});
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    const out = path.join(OUT, name + '.png'); fs.mkdirSync(path.dirname(out), {recursive: true});
    await p.screenshot({path: out, omitBackground: !!tr});
    fs.unlinkSync(tmp); await p.close(); console.log('ok', name);
  }
  await b.close();
  // montaż: [źródło, start, długość, nakładka]
  const N = (n) => path.join(OUT, 'nakladki_na_wideo', n + '.png');
  const SEG = [
    ['v', 'wideo1_tlen.mov', 0.3, 4.2, N('1_hook')],
    ['v', 'wideo1_tlen.mov', 4.5, 7.5, N('2_tlen')],
    ['v', 'wideo2_maska.mov', 3, 7.5, N('3_maska')],
    ['i', path.join(__dirname, 'led_foto.jpg'), 0, 5, N('4_led')],
    ['i', path.join(OUT, '5_cta.png'), 0, 5, null],
  ];
  const T = 0.5, inp = [], fl = [];
  let k = 0;
  SEG.forEach(([t, src, ss, d, ov], s) => {
    if (t === 'v') { inp.push(`-ss ${ss} -t ${d} -i "${path.join(VID, src)}"`);
      fl.push(`[${k}:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,setsar=1,eq=saturation=1.06:contrast=1.03[b${s}]`); }
    else { inp.push(`-loop 1 -framerate 30 -t ${d} -i "${src}"`);
      const pre = src.endsWith('.jpg') ? `scale=-1:2100,crop=1170:2080:iw-1170:0,` : 'scale=1080:1920,';
      fl.push(`[${k}:v]${pre}zoompan=z='min(1+0.0009*on,1.12)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30,setsar=1[b${s}]`); }
    k++;
    if (ov) { inp.push(`-loop 1 -framerate 30 -t ${d} -i "${ov}"`);
      fl.push(`[${k}:v]format=rgba,fade=in:st=0.35:d=0.45:alpha=1[o${s}];[b${s}][o${s}]overlay=0:0:shortest=1,format=yuv420p[s${s}]`); k++; }
    else fl.push(`[b${s}]format=yuv420p[s${s}]`);
  });
  const tr = ['smoothleft', 'circleopen', 'slideup', 'fadeblack'];
  let prev = 's0', off = 0;
  for (let s = 1; s < SEG.length; s++) { off += SEG[s - 1][3] - T; const o = s === SEG.length - 1 ? 'out' : 'x' + s;
    fl.push(`[${prev}][s${s}]xfade=transition=${tr[s - 1]}:duration=${T}:offset=${off.toFixed(2)}[${o}]`); prev = o; }
  const mp4 = path.join(OUT, 'rolka_19-00_gotowa_bez_dzwieku.mp4');
  execSync(`ffmpeg -y -loglevel error ${inp.join(' ')} -filter_complex "${fl.join(';')}" -map "[out]" -an -c:v libx264 -crf 19 -preset medium -pix_fmt yuv420p -r 30 -movflags +faststart "${mp4}"`);
  console.log('ok mp4');
})();
