// node stories_04-12.js — stories na popołudnie pt 4.12 (Door 4: bon £100 = £120), styl jak karuzela E3
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const E = require('./build_e3.js');
const {ic, pearl, ring, arrow, bokeh, glitter, spark, LOGO, brush, gsph, bub, bottomBand, sprig, bauble, garland, giftBox} = E;
E.I.perfume = '<rect x="16" y="26" width="32" height="30" rx="7"/><rect x="25" y="16" width="14" height="10" rx="2"/><path d="M29 16V9h6v7M35 11h8M44 8l4 3-4 3"/><path d="M22 40h20"/>';
E.I.card = '<rect x="7" y="16" width="50" height="34" rx="5"/><path d="M7 26h50M15 40h12"/>';
const W = 1080, H = 1920, OUT = path.join(__dirname, '..', 'stories');
const HEAD = E.HEAD.replace('</style>', `html,body{width:${W}px;height:${H}px}.pg{width:${W}px;height:${H}px}</style>`);
const frame = () => `<div class="a" style="inset:22px;border:1.5px solid rgba(184,144,79,.75);border-radius:6px;z-index:50"></div>`;
const band = (txt) => bottomBand(txt).replace('height:118px', 'height:150px');

const S = [];

// 15:00 · ankieta
S.push(['04_1500_ankieta_voucher_czy_perfumy', `${garland()}${bauble(120, 60, 110, 34)}${bauble(960, 60, 150, 40)}${bauble(890, 60, 70, 24)}${bokeh(22)}${glitter(0, 200, W, 700, 80)}
  ${LOGO(400, 170, 280)}
  <div class="a sc g" style="left:0;right:0;top:330px;text-align:center;font-size:130px;padding-bottom:10px">Be honest</div>
  <div class="a cz" style="left:60px;right:60px;top:500px;text-align:center;font-size:76px;color:#2a1f17">Which gift would<br>make you happier?</div>
  <div class="a" style="left:120px;right:120px;top:720px;display:flex;justify-content:space-between;align-items:flex-start">
    ${[['perfume', 'Perfume', 'Another bottle<br>for the shelf'], ['gift', 'A facial', 'Glowing skin<br>for the party season']].map(([k, t, s]) => `<div style="width:380px;text-align:center">
      <div style="display:flex;justify-content:center">${pearl(k, 260)}</div>
      <div class="cz g" style="font-size:66px;margin-top:30px">${t}</div><div class="bd" style="font-size:36px;margin-top:6px">${s}</div></div>`).join('')}</div>
  <div class="a cz g" style="left:0;right:0;top:830px;text-align:center;font-size:60px">or</div>
  <div class="a" style="left:0;right:0;top:1270px;text-align:center;font-size:24px;letter-spacing:.34em;font-weight:600;color:#8a6534">TAP TO VOTE ↓</div>
  ${band('<span class="sc" style="font-size:46px;color:#e9cd96">Gift ideas all week</span>')}${frame()}`]);

// 16:00 · jak kupić bon
S.push(['04_1600_bon_w_2_minuty', `${sprig(-60, 330, .7, -40)}${sprig(-50, 380, .55, -16)}${bauble(110, 0, 260, 38)}${bokeh(22)}${glitter(0, 150, W, 500, 70)}
  ${LOGO(400, 170, 280)}
  <div class="a" style="left:0;right:0;top:330px;text-align:center"><div class="sc g" style="font-size:118px;padding-bottom:8px">Last-minute gift?</div></div>
  ${brush(200, 470, 680, 116, '<span class="cz" style="font-size:50px;color:#3a2810;letter-spacing:.06em">Sorted in 2 minutes</span>')}
  <div class="a" style="left:70px;right:70px;top:650px"><div class="dv"><i></i><span style="font-size:22px;letter-spacing:.3em;font-weight:600;color:#5e4b3b">TODAY ONLY · DOOR 4</span><i></i></div></div>
  ${[['chat', 'Send me', '“ADVENT 4”'], ['card', 'Pay', '£100'], ['gift', 'They get', '£120 to spend']].map(([k, a, b], i) => `
   <div class="a pill" style="left:110px;right:0;top:${730 + i * 210}px;height:180px;gap:36px">
     <div style="position:relative">${pearl(k, 148)}<div class="a" style="left:-6px;top:-6px;width:48px;height:48px;border-radius:50%;background:linear-gradient(180deg,#d4b074,#9f7a45);color:#fff;font-family:Cinzel;font-weight:700;font-size:24px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 10px rgba(110,75,30,.4)">${i + 1}</div></div>
     <div><div style="font-size:28px;letter-spacing:.28em;font-weight:500;color:#5e4b3b">${a.toUpperCase()}</div><div class="cz g" style="font-size:64px;margin-top:4px">${b}</div></div></div>`).join('')}
  <div class="box" style="left:150px;right:150px;top:1395px;height:150px;display:flex;align-items:center;justify-content:center;gap:26px;text-align:left">
    ${ic('sparkle', 64)}<div class="bd" style="font-size:36px;line-height:1.15">E-voucher sent straight away<br>Valid for <b style="color:#8a6534">6 months</b>, any treatment</div></div>
  ${band('<div style="display:flex;align-items:center;gap:14px">' + ic('chat', 44, '#e2c48f') + '<span class="cz gl" style="font-size:34px">Send “ADVENT 4”</span></div>')}${frame()}`]);

// 20:00 · nakładka do udostępnienia karuzeli Gift Menu (przezroczysta)
S.push(['04_2000_nakladka_udostepnij_gift_menu', `<div class="a" style="left:90px;right:90px;top:170px;border-radius:30px;padding:30px 40px;text-align:center;background:linear-gradient(180deg,rgba(255,252,246,.96),rgba(246,234,214,.96));border:2px solid #c49d5e;box-shadow:0 26px 50px -20px rgba(0,0,0,.45)">
    <div style="font-size:22px;letter-spacing:.34em;font-weight:600;color:#8a6534">NEW ON MY FEED</div>
    <div class="sc g" style="font-size:104px;margin-top:4px;padding-bottom:6px">Christmas Gift Menu</div>
    <div style="font-size:22px;letter-spacing:.24em;color:#5e4b3b;font-weight:500">TAP THE POST TO SEE IT ALL</div></div>
  <div class="a" style="left:90px;right:90px;top:1520px;border-radius:120px;padding:24px 40px 24px 24px;display:flex;align-items:center;gap:30px;background:linear-gradient(180deg,#4a3527,#2b1e16);border:2px solid rgba(226,196,143,.7);box-shadow:0 26px 50px -20px rgba(0,0,0,.5)">
    <div class="pearl" style="width:120px;height:120px">${ic('gift', 66)}</div>
    <div><div class="cz gl" style="font-size:40px">Send this to</div><div class="bd" style="font-size:38px;color:#f3e3c4">someone who needs a gift idea</div></div></div>`, true]);

(async () => {
  const b = await chromium.launch();
  for (const [name, html, tr] of S) {
    const p = await b.newPage({viewport: {width: W, height: H}});
    const tmp = path.join(__dirname, `_tmp_${name}.html`);
    const css = tr ? '<style>html,body{background:transparent!important}.pg{background:transparent!important}</style>' : '';
    fs.writeFileSync(tmp, HEAD + css + `<div class="pg">${html}</div></body></html>`);
    await p.goto('file://' + tmp, {waitUntil: 'networkidle'});
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({path: path.join(OUT, name + '.png'), omitBackground: !!tr});
    fs.unlinkSync(tmp); await p.close(); console.log('ok', name);
  }
  await b.close();
})();
