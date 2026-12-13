// node anim_rolka.js <skrypt_dnia.js> <folder_wyjściowy> — animowana rolka z plansz R (tekst wjeżdża, ważne „wskakuje”, różne przejścia)
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const {execSync} = require('child_process');
const {R, E} = require(path.resolve(process.argv[2]));
const OUT = path.resolve(process.argv[3]);
const FPS = 30, DUR = [4.2, 5, 5, 5, 5, 5.2], TR = 0.6;
const TRANS = ['smoothleft', 'circleopen', 'slideup', 'smoothleft', 'fadeblack', 'circleopen'];
const CSS = `@keyframes up{from{opacity:0;translate:0 50px}to{opacity:1;translate:0 0}}
@keyframes pop{0%{opacity:0;scale:.5}55%{opacity:1;scale:1.1}75%{scale:.96}100%{opacity:1;scale:1}}
@keyframes slidein{from{opacity:0;translate:160px 0}to{opacity:1;translate:0 0}}
@keyframes kb{from{scale:1.14}to{scale:1}}
@keyframes bandup{from{translate:0 100%}to{translate:0 0}}
@keyframes glowp{0%,100%{filter:drop-shadow(0 0 0 rgba(240,200,120,0))}50%{filter:drop-shadow(0 0 18px rgba(240,200,120,.9))}}`;
const classify = (D) => {
  const pg = document.querySelector('.pg'), list = [];
  const maxFont = (el) => Math.max(parseFloat(getComputedStyle(el).fontSize) || 0, ...[...el.querySelectorAll('*')].map(c => parseFloat(getComputedStyle(c).fontSize) || 0));
  const isBrushSvg = (el) => el && el.tagName === 'svg' && el.querySelector('feTurbulence');
  for (const el of [...pg.children]) {
    if (el.tagName === 'STYLE') continue;
    const st = el.getAttribute('style') || '';
    if (el.classList.contains('ph')) { el.style.animation = `kb ${D}s cubic-bezier(.25,.6,.3,1) both`; continue; }
    if (el.classList.contains('dark')) { el.style.animation = 'bandup .9s cubic-bezier(.2,.8,.2,1) .05s both'; list.push([el, 'kids']); continue; }
    const txt = (el.innerText || '').trim();
    const visualSvg = el.tagName === 'svg' && (el.querySelector('clipPath') || isBrushSvg(el));
    const isImg = el.tagName === 'IMG';
    if (!txt && !visualSvg && !isImg && !el.querySelector('.pearl,.ring') && !el.classList.contains('pearl')) continue;
    if (st.includes('inset:22px')) continue; // ramka
    list.push([el, null]);
  }
  const items = [];
  for (const [el, mode] of list) {
    const kids = [...el.children].filter(c => (c.innerText || '').trim());
    if (mode === 'kids' || (kids.length >= 2 && !el.classList.contains('box') && !el.classList.contains('pill') && el.getBoundingClientRect().height > 180 && !el.querySelector('.pill'))) {
      for (const k of kids) items.push(k);
    } else items.push(el);
  }
  items.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
  let i = 0;
  for (const el of items) {
    const delay = 0.25 + i * 0.2; i++;
    const prev = el.previousElementSibling;
    const big = maxFont(el) >= 110;
    let kind = 'up';
    if (el.classList.contains('pill')) kind = 'slidein';
    if (el.classList.contains('box') || el.classList.contains('out') || big || isBrushSvg(el) || isBrushSvg(prev) || el.querySelector('[style*="url("][style*="border-radius:50%"]') || (el.innerText || '').match(/^(MICRO-CHANNELS|RF HEAT|NEW COLLAGEN)$/)) kind = 'pop';
    if (el.closest('.dark') && el.matches('.dark > *')) kind = big ? 'pop' : 'up';
    const dur = kind === 'pop' ? .75 : kind === 'slidein' ? .7 : .8;
    el.style.animation = `${kind} ${dur}s cubic-bezier(.2,.8,.25,1) ${delay.toFixed(2)}s both` + (kind === 'pop' ? `, glowp 1.6s ease-in-out ${(delay + .8).toFixed(2)}s 1` : '');
  }
};
(async () => {
  const tmpd = path.join(OUT, '_frames'); fs.rmSync(tmpd, {recursive: true, force: true}); fs.mkdirSync(tmpd, {recursive: true});
  const b = await chromium.launch();
  const head = E.HEAD.replace('</style>', `html,body{width:1080px;height:1920px}.pg{width:1080px;height:1920px;overflow:hidden}${CSS}</style>`);
  for (let s = 0; s < R.length; s++) {
    const p = await b.newPage({viewport: {width: 1080, height: 1920}});
    const tmp = path.join(__dirname, `_tmp_anim_${s}.html`);
    fs.writeFileSync(tmp, head + `<div class="pg">${R[s][1]}</div></body></html>`);
    await p.goto('file://' + tmp, {waitUntil: 'networkidle'});
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.evaluate(classify, DUR[s]);
    await p.evaluate(() => document.getAnimations().forEach(a => a.pause()));
    const n = Math.round(DUR[s] * FPS);
    for (let f = 0; f < n; f++) {
      await p.evaluate((t) => document.getAnimations().forEach(a => { a.currentTime = t; }), f * 1000 / FPS);
      await p.screenshot({path: path.join(tmpd, `b${s}_${String(f).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 92});
    }
    fs.unlinkSync(tmp); await p.close(); console.log('klatki', s + 1, n);
  }
  await b.close();
  const inputs = R.map((_, s) => `-framerate ${FPS} -i "${path.join(tmpd, `b${s}_%04d.jpg`)}"`).join(' ');
  let xf = '', prev = '0:v', off = 0;
  for (let i = 1; i < R.length; i++) { off += DUR[i - 1] - TR; const o = i === R.length - 1 ? 'out' : 'x' + i; xf += `${i > 1 ? ';' : ''}[${prev}][${i}:v]xfade=transition=${TRANS[i - 1]}:duration=${TR}:offset=${off.toFixed(2)}[${o}]`; prev = o; }
  const mp4 = path.join(OUT, 'rolka_animowana_bez_dzwieku.mp4');
  execSync(`ffmpeg -y -loglevel error ${inputs} -filter_complex "${xf}" -map "[out]" -c:v libx264 -crf 19 -preset medium -pix_fmt yuv420p -r 30 -movflags +faststart "${mp4}"`);
  fs.rmSync(tmpd, {recursive: true, force: true});
  console.log('ok', mp4);
})();
