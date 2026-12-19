// node rolka_19.js — 19.12: rolka ze zdjęć (Glow Duo), animowane napisy + plansza CTA czerń/złoto
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const {execSync} = require('child_process');
const E = require('./build_e3.js');
const OUT = path.join(__dirname, '..', 'dzien_19-12', 'rolka');
const VID = path.join(OUT, '_src');
const FPS = 30;
const FONTS = `<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,800;1,900&family=Montserrat:wght@300;400;600;800&display=block" rel="stylesheet">`;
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
const BAL = (t1, t2) => `<div class="ln" style="top:600px;left:16px;right:auto;width:516px"><span class="tag" style="opacity:0;animation:tagIn .5s ${t1}s forwards">BEFORE</span></div><div class="ln" style="top:600px;left:548px;right:auto;width:516px"><span class="tag" style="opacity:0;animation:tagIn .5s ${t2}s forwards">AFTER</span></div>`;
const SEG = [
  {name: '1_hook', img: 'g19_foto2.jpg', cx: .55, d: 4.2, html: SCR() +
    LN(170, N('Congested, dull winter skin?', .15, 54)) + LN(250, K('meet the', .7, 110)) + LN(400, K('Glow Duo', 1.2, 170)) + BAR(1.9, 620)},
  {name: '2_wodor', img: 'g19_foto3.jpg', cx: .45, d: 4.4, html: SCR(true) + TAG('STEP 1', .1, 150) +
    LN(250, N('hydrogen', .3, 58)) + LN(320, K('deep cleanse', .6, 140)) +
    LN(500, N('lifts out oil &amp; dead cells', 1.4, 50)) +
    PILL('no squeezing · no scrubbing', 2.2, 1420)},
  {name: '3_pca', img: 'g19_foto1.jpg', cx: .6, d: 4.4, html: SCR(true) + TAG('STEP 2', .1, 150) +
    LN(250, N('PorCerAmid for', .3, 58)) + LN(320, K('porcelain', .6, 160)) + LN(490, K('skin', 1.0, 160)) +
    PILL('smooth · calm · glowing', 2.0, 1420)},
  {name: '4_pory', img: 'g19_ba_nos.jpg', still: true, d: 4.4, html: SCR() +
    LN(140, N('pores', .15, 54)) + LN(210, K('up close', .5, 150)) + BAL(1.0, 1.4) +
    PILL('congestion lifted out', 2.0, 1610)},
  {name: '5_pca_ba', img: 'g19_ba_pca.jpg', still: true, d: 4.2, html: SCR() +
    LN(140, N('real result', .15, 54)) + LN(210, K('porcelain glow', .5, 130)) + BAL(1.0, 1.4) +
    PILL('smoother texture', 2.0, 1610)},
  {name: '6_hyd_ba', img: 'g19_ba_hyd2.jpg', still: true, d: 4.2, html: SCR() +
    LN(140, N('glow at', .15, 54)) + LN(210, K('any age', .5, 150)) + BAL(1.0, 1.4) +
    PILL('hydrated · plump · radiant', 2.0, 1610)},
];
const CTA = {name: '6_cta', d: 6, frames: path.join(VID, 'cta_frames', 'cta_%04d.jpg')};

(async () => {
  const b = await chromium.launch();
  const fr = path.join(OUT, '_frames'); fs.rmSync(fr, {recursive: true, force: true}); fs.mkdirSync(fr, {recursive: true});
  for (const s of SEG) {
    const p = await b.newPage({viewport: {width: 1080, height: 1920}});
    const head = E.HEAD.replace('<style>', FONTS + '<style>').replace('</style>', `html,body{width:1080px;height:1920px}.pg{width:1080px;height:1920px}html,body,.pg{background:transparent!important}</style>`) + AC;
    const tmp = path.join(__dirname, `_tmp_r19.html`);
    fs.writeFileSync(tmp, head + `<div class="pg">${s.html}</div></body></html>`);
    await p.goto('file://' + tmp, {waitUntil: 'networkidle'});
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
    await p.evaluate(() => document.getAnimations().forEach(a => a.pause()));
    const n = Math.round(s.d * FPS);
    for (let f = 0; f < n; f++) {
      await p.evaluate((ms) => document.getAnimations().forEach(a => a.currentTime = ms), f * 1000 / FPS);
      await p.screenshot({path: path.join(fr, `${s.name}_${String(f).padStart(4, '0')}.png`), omitBackground: true});
    }
    await p.evaluate(() => document.getAnimations().forEach(a => a.currentTime = 99999));
    const o = path.join(OUT, 'nakladki_na_wideo', s.name + '.png'); fs.mkdirSync(path.dirname(o), {recursive: true});
    await p.screenshot({path: o, omitBackground: true});
    fs.unlinkSync(tmp); await p.close(); console.log('ok', s.name, n);
  }
  await b.close();
  const inp = [], fl = []; let k = 0; const all = [...SEG, CTA];
  all.forEach((s, i) => {
    if (s.v) {
      inp.push(`-ss ${s.ss} -t ${s.d} -i "${path.join(VID, s.v)}"`);
      fl.push(`[${k}:v]scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,fps=30,setsar=1,eq=saturation=1.06:contrast=1.04,unsharp=5:5:0.6,zoompan=z='if(lt(on,12),1.10-0.008*on,1.004)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30[b${i}]`); k++;
      inp.push(`-framerate 30 -i "${path.join(fr, s.name + '_%04d.png')}"`);
      fl.push(`[${k}:v]format=rgba[o${i}];[b${i}][o${i}]overlay=0:0:shortest=1,format=yuv420p,setsar=1[s${i}]`); k++;
    } else if (s.img) {
      inp.push(`-loop 1 -framerate 30 -t ${s.d} -i "${path.join(__dirname, s.img)}"`);
      fl.push(s.still ? `[${k}:v]scale=1080:1920,setsar=1,fps=30[b${i}]` : `[${k}:v]scale=-2:2100:flags=lanczos,crop=1160:2080:(iw-1160)*${s.cx || .5}:0,zoompan=z='1+0.0012*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30,setsar=1[b${i}]`); k++;
      inp.push(`-framerate 30 -i "${path.join(fr, s.name + '_%04d.png')}"`);
      fl.push(`[${k}:v]format=rgba[o${i}];[b${i}][o${i}]overlay=0:0:shortest=1,format=yuv420p,setsar=1[s${i}]`); k++;
    } else { inp.push(`-framerate 30 -i "${s.frames}"`); fl.push(`[${k}:v]format=yuv420p,setsar=1[s${i}]`); k++; }
  });
  const TR = [['zoomin', .6], ['smoothleft', .6], ['circleopen', .7], ['slideup', .6], ['radial', .7], ['circleclose', .7]];
  let prev = 's0', off = 0;
  for (let i = 1; i < all.length; i++) { off += all[i - 1].d - TR[i - 1][1]; const o = i === all.length - 1 ? 'out' : 'x' + i;
    fl.push(`[${prev}][s${i}]xfade=transition=${TR[i - 1][0]}:duration=${TR[i - 1][1]}:offset=${off.toFixed(2)}[${o}]`); prev = o; }
  const mp4 = path.join(OUT, 'rolka_animowana_bez_dzwieku.mp4');
  execSync(`ffmpeg -y -loglevel error ${inp.join(' ')} -filter_complex "${fl.join(';')}" -map "[out]" -an -c:v libx264 -crf 19 -preset medium -pix_fmt yuv420p -r 30 -movflags +faststart "${mp4}"`);
  fs.rmSync(fr, {recursive: true, force: true});
  console.log('ok mp4');
})();
