// node build.js — renderuje wszystkie grafiki na 7–12.12 do ../
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const D = __dirname, OUT = path.join(D, '..');

const HEAD = (w, h, tr) => `<!doctype html><html lang="en"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600;1,700&family=Montserrat:wght@400;500;600;700&display=block" rel="stylesheet">
<link rel="stylesheet" href="common.css"><style>html,body{width:${w}px;height:${h}px}${tr ? "html,body{background:transparent!important}" : ""}${EXTRA}</style></head><body>`;

const EXTRA = `
/* text-only carousel slide */
.t{position:relative;width:1080px;height:1350px;overflow:hidden;font-family:Montserrat,sans-serif;color:#efe6da;
 background:radial-gradient(ellipse 700px 520px at 50% 22%,rgba(120,80,40,.28),transparent 70%),linear-gradient(170deg,#17110c 0%,#0b0907 60%,#060504 100%)}
.t .deco{inset:18px}
.t .no{position:absolute;top:44px;right:56px;font-size:22px;letter-spacing:.3em;color:#f6dcae;font-weight:600}
.t .k{font-size:22px;letter-spacing:.32em;color:var(--gold);font-weight:600}
.t .body{position:absolute;left:90px;right:90px;top:110px;bottom:150px;display:flex;flex-direction:column;justify-content:center}
.t .big{font-family:'Playfair Display',serif;font-weight:800;font-size:220px;line-height:.9}
.t h1{font-family:'Playfair Display',serif;font-size:94px;line-height:1.05;font-weight:700;color:#fbf3e6;margin-top:22px}
.t h1 em{font-style:italic}
.t p{font-size:39px;line-height:1.5;color:#e5d8c6;margin-top:30px}
.t p b{color:var(--gold1);font-weight:600}
.t ul{list-style:none;margin-top:34px}
.t li{font-size:38px;line-height:1.4;color:#efe6da;padding-left:48px;position:relative;margin-bottom:22px}
.t li::before{content:"✦";position:absolute;left:0;top:3px;color:var(--gold1);font-size:24px}
.t .tip{margin-top:50px;padding:34px 40px;border:1.5px solid rgba(216,173,116,.6);border-radius:22px;background:rgba(216,173,116,.07);font-size:35px;line-height:1.45;color:#f3e8d8}
.t .tip b{color:var(--gold1);letter-spacing:.18em;font-size:22px;display:block;margin-bottom:8px}
.t .lg{position:absolute;left:70px;bottom:40px;width:200px}.t .lg img{width:100%}
.t .swipe{position:absolute;right:70px;bottom:52px;font-size:22px;letter-spacing:.3em;color:#f6dcae;font-weight:600}
.t .price{font-family:'Playfair Display',serif;font-size:52px;color:var(--gold1);margin-top:18px}
.t .price s{opacity:.55;font-size:.8em;margin-left:10px}
.tbl{margin-top:40px;border-top:1px solid rgba(216,173,116,.45)}
.tbl .r{display:flex;align-items:center;gap:24px;padding:36px 0;border-bottom:1px solid rgba(216,173,116,.3)}
.tbl .a{flex:1;font-size:34px;color:#cdbda8}
.tbl .ar{color:var(--gold);font-size:30px}
.tbl .b{flex:1.3;font-family:'Playfair Display',serif;font-size:40px;color:#fbf3e6;font-weight:600}
.box{margin-top:50px;padding:36px 40px;border-radius:24px;background:linear-gradient(180deg,rgba(243,211,158,.14),rgba(201,149,90,.08));border:1.5px solid rgba(216,173,116,.75)}
.box .k{margin-bottom:12px}
.box .o{font-family:'Playfair Display',serif;font-size:52px;line-height:1.15;color:#fbf3e6;font-weight:700}
.box .o s{opacity:.5;font-size:.75em}
.box .d{font-size:32px;color:#e5d8c6;margin-top:14px}
.save{display:inline-flex;align-items:center;gap:16px;margin-top:40px;font-size:26px;letter-spacing:.24em;color:var(--gold1);font-weight:600}
.save i{font-style:normal;font-size:34px}
/* reel boards */
.full .bc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 90px 160px}
.full .num{font-size:280px}
.full .tt{font-family:'Playfair Display',serif;font-size:100px;font-weight:700;line-height:1.08;color:#fbf3e6;margin-top:10px}
.full .tt em{font-style:italic}
.full .sub{margin-top:36px;font-size:38px;line-height:1.4;color:#e0d2bf;max-width:860px}
.full .sub s{opacity:.55}
.full .logo{bottom:250px;width:260px}
.ov .bc{position:absolute;left:70px;right:70px;top:230px;padding:34px 40px 40px;text-align:center}
.ov .row{display:flex;align-items:center;justify-content:center;gap:26px}
.ov .num{font-size:120px}
.ov .tt{font-family:'Playfair Display',serif;font-size:64px;font-weight:700;line-height:1.08;color:#fbf3e6;text-align:left}
.ov .center .tt{text-align:center}
.ov .tt em{font-style:italic}
.ov .sub{margin-top:16px;font-size:30px;line-height:1.35;color:#e5d8c6}
.ov .sub s{opacity:.55}
.kick{font-size:22px;letter-spacing:.32em;color:var(--gold);font-weight:600;margin-bottom:14px}
/* before/after board */
.ba{position:absolute;left:70px;right:70px;top:360px;display:flex;gap:20px}
.ba .slot{position:relative;flex:1;height:900px;border-radius:18px}
.ba .tag{bottom:26px;top:auto}
/* stories */
.st .bc{position:absolute;left:90px;right:90px;top:330px;text-align:center}
.st .k{font-size:26px;letter-spacing:.34em;color:var(--gold);font-weight:600}
.st h1{font-family:'Playfair Display',serif;font-size:96px;line-height:1.08;color:#fbf3e6;font-weight:700;margin-top:30px}
.st h1 em{font-style:italic}
.st p{font-size:42px;line-height:1.45;color:#e5d8c6;margin-top:36px}
.st p b{color:var(--gold1)}
.st .verdict{font-family:'Playfair Display',serif;font-weight:800;font-size:200px;line-height:1;margin-top:20px}
.st .logo{bottom:150px;width:250px}
.st .hint{position:absolute;left:0;right:0;top:1180px;text-align:center;font-size:24px;letter-spacing:.3em;color:rgba(216,173,116,.55)}
.opts{margin:50px auto 0;width:760px;text-align:left}
.opts div{font-size:36px;padding:22px 30px;margin-bottom:18px;border:1.5px solid rgba(216,173,116,.55);border-radius:18px;color:#efe6da}
.opts b{color:var(--gold1);margin-right:18px;font-family:'Playfair Display',serif}
`;

const LOGO = '<div class="lg"><img src="logo.png"></div>';

// ---------- carousel slide builders (1080×1350) ----------
const photoSlide = (no, img, pos, k, h1, inner) =>
  `<div class="c"><div class="ph" style="background-image:url(${img});background-position:${pos}"></div><div class="fade"></div><div class="deco"></div><div class="no">${no}</div><div class="txt"><div class="k">${k}</div><h1>${h1}</h1>${inner}</div><div class="swipe">SWIPE →</div>${LOGO}</div>`;
const textSlide = (no, inner, last) =>
  `<div class="t"><div class="deco"></div><div class="no">${no}</div><div class="body">${inner}</div>${last ? '' : '<div class="swipe">→</div>'}${LOGO}</div>`;

const E3 = [
  photoSlide('01 / 08', 'gabinet.jpg', 'center 45%', 'CLEAN SKIN · SAVE THIS',
    'Hydrogen, ultrasound <em class="goldtext">or diamond?</em>',
    '<p>Which professional cleanse <b>your skin</b> actually needs</p>'),
  textSlide('02 / 08', `<div class="k">THE PROBLEM</div><h1>Why washing <em class="goldtext">isn’t enough</em></h1>
    <ul><li>Sebum, SPF and make-up build up deep in your pores</li><li>Central heating and city air leave winter skin dull and congested</li><li>Harsh scrubs make it worse: they damage your skin barrier</li></ul>
    <div class="tip"><b>THE GOAL</b>Clear pores without friction, redness or tightness</div>`),
  textSlide('03 / 08', `<div class="k">OPTION 1 · OILY &amp; TIRED SKIN</div><h1>Hydrogen <em class="goldtext">Pure Glow</em></h1><div class="price">£75</div>
    <ul><li>Hydrogen water lifts out oil and dead cells</li><li>Cleanses and hydrates in one treatment</li><li>Instant glow, no downtime</li></ul>
    <div class="tip"><b>BEST FOR</b>Oily, congested, grey and tired skin</div>`),
  textSlide('04 / 08', `<div class="k">OPTION 2 · SENSITIVE SKIN</div><h1>SonoSilk <em class="goldtext">Crystal Cleanse</em></h1><div class="price">£65</div>
    <ul><li>Ultrasound vibrations loosen dirt from the pores</li><li>No scrubbing, no friction</li><li>Calm, fresh skin, ideal before an event</li></ul>
    <div class="tip"><b>BEST FOR</b>Sensitive, reactive and redness-prone skin</div>`),
  textSlide('05 / 08', `<div class="k">OPTION 3 · ROUGH TEXTURE</div><h1>Diamond <em class="goldtext">Radiance Peel</em></h1><div class="price">£70</div>
    <ul><li>A diamond tip polishes away dead skin cells</li><li>Smoother, more even texture</li><li>Make-up and skincare sit better afterwards</li></ul>
    <div class="tip"><b>BEST FOR</b>Rough, uneven and dull skin</div>`),
  textSlide('06 / 08', `<div class="k">QUICK GUIDE</div><h1>Which one <em class="goldtext">is for you?</em></h1>
    <div class="tbl"><div class="r"><div class="a">Oily or congested</div><div class="ar">→</div><div class="b">Hydrogen Pure Glow</div></div>
    <div class="r"><div class="a">Sensitive or reactive</div><div class="ar">→</div><div class="b">SonoSilk Crystal Cleanse</div></div>
    <div class="r"><div class="a">Rough or dull</div><div class="ar">→</div><div class="b">Diamond Radiance Peel</div></div>
    <div class="r"><div class="a">Not sure?</div><div class="ar">→</div><div class="b">Send me “CLEAN” 🤍</div></div></div>`),
  textSlide('07 / 08', `<div class="k">HOW OFTEN?</div><div class="big goldtext" style="margin-top:30px">4</div><h1 style="margin-top:0">weeks</h1>
    <p>Your skin renews itself roughly <b>every 28 days</b>. A professional cleanse once a month keeps pores clear and lets your skincare work properly.</p>
    <div class="tip"><b>AT HOME</b>Gentle cleanser, lukewarm water, no grainy scrubs</div>`),
  textSlide('08 / 08', `<div class="k">SAVE THIS FOR LATER</div><h1>Clean skin is <em class="goldtext">the base of every glow</em></h1>
    <div class="box"><div class="k">ADVENT · DOOR 9 · TODAY ONLY</div><div class="o">Hydrogen Pure Glow + Eye Radiance £99 <s>£150</s></div><div class="d">Send “ADVENT 9” · I reply within 1 hour</div></div>
    <div class="save"><i>🔖</i> SAVE &amp; SHARE</div>`, true),
];

const E4 = [
  photoSlide('01 / 07', 'winter.jpg', 'center 30%', 'ANTI-AGEING · WINTER',
    '5 winter habits that <em class="goldtext">age your skin</em> faster',
    '<p>Number 3 surprises <b>everyone</b></p>'),
  textSlide('02 / 07', `<div class="big goldtext">01</div><h1>Long, <em class="goldtext">hot showers</em></h1>
    <p>Hot water strips the lipids that hold your skin barrier together. Skin feels tight, flakes, and fine lines look deeper.</p>
    <div class="tip"><b>INSTEAD</b>Lukewarm water, under 10 minutes</div>`),
  textSlide('03 / 07', `<div class="big goldtext">02</div><h1>Skipping SPF <em class="goldtext">in winter</em></h1>
    <p>UVA, the ageing rays, passes through clouds and windows all year round. It breaks down collagen even on grey Bradford days.</p>
    <div class="tip"><b>INSTEAD</b>SPF 30+ every morning. Yes, in December</div>`),
  textSlide('04 / 07', `<div class="big goldtext">03</div><h1>Your summer <em class="goldtext">moisturiser</em></h1>
    <p>Light gels can’t keep up with cold wind outside and heating inside. Your skin loses water faster than it can hold it.</p>
    <div class="tip"><b>INSTEAD</b>A richer cream with ceramides</div>`),
  textSlide('05 / 07', `<div class="big goldtext">04</div><h1>Heating <em class="goldtext">all night</em></h1>
    <p>Central heating dries the air, and your skin keeps losing water while you sleep. You wake up dull and dehydrated.</p>
    <div class="tip"><b>INSTEAD</b>A humidifier in the bedroom, or turn the radiator down</div>`),
  textSlide('06 / 07', `<div class="big goldtext">05</div><h1>Scrubbing <em class="goldtext">dry skin</em></h1>
    <p>Grainy scrubs and strong acids on a weakened barrier mean redness, sensitivity and faster ageing.</p>
    <div class="tip"><b>INSTEAD</b>Gentle exfoliation, once a week at most</div>`),
  textSlide('07 / 07', `<div class="k">SAVE THIS FOR LATER</div><h1>Skin at 30+ needs <em class="goldtext">collagen support</em>, not more products</h1>
    <div class="box"><div class="k">OUR SIGNATURE ANTI-AGEING TREATMENT</div><div class="o">Eternal Radiance Ritual</div><div class="d">Glow, firmness and deep hydration · from £160</div></div>
    <div class="save"><i>💌</i> SEND TO A FRIEND WHO NEEDS THIS</div>`, true),
];

// ---------- reel boards (1080×1920): full + overlay ----------
// [file, number, title, sub]
const E1 = [
  ['0_okladka', '', 'Your hands give your age away <em class="goldtext">faster than your face</em>', 'Here’s why 👇'],
  ['1_cienka_skora', '1', 'Thin <em class="goldtext">skin</em>', 'Less fat and collagen than your face, so lines and veins show sooner'],
  ['2_mycie', '2', 'Washed <em class="goldtext">15× a day</em>', 'Soap + cold air = dry, crepey skin'],
  ['3_brak_spf', '3', 'No <em class="goldtext">SPF</em>', 'Sun spots on hands are UV damage, all year round'],
  ['4_rozwiazanie', '✦', 'The fix: <em class="goldtext">Hand Anti-Ageing Therapy</em>', 'Door 7 · today only · from £49 <s>£70</s>'],
];
const E2 = [
  ['0_okladka', '', 'What RF actually does to your skin <em class="goldtext">at&nbsp;40°C</em>', 'Radiofrequency, explained in 20 seconds'],
  ['1_od_razu', '1', 'Instant <em class="goldtext">tightening</em>', 'Heat contracts the collagen fibres you already have'],
  ['2_nowy_kolagen', '2', 'New <em class="goldtext">collagen</em>', 'Your skin builds fresh collagen over the next 6–12 weeks'],
  ['4_cta', '✦', 'No needles. <em class="goldtext">No downtime.</em>', 'Door 8 · RF Firming Lift £69 <s>£90</s> · today only'],
];

const SPARK = '<div class="deco"></div><div class="spark" style="left:880px;top:300px;font-size:40px">✦</div><div class="spark" style="left:150px;top:1450px;font-size:26px">✦</div>';
const boardFull = ([, n, t, sub]) => `<div class="full"><div class="s">${SPARK}<div class="bc">${n ? `<div class="num goldtext ds">${n}</div>` : ''}<div class="tt">${t}</div><div class="sub">${sub}</div></div><div class="logo"><img src="logo.png"></div></div></div>`;
const boardOv = ([, n, t, sub], kick) => `<div class="ov tr"><div class="s" style="background:transparent"><div class="bc glass">${n ? `<div class="row"><div class="num goldtext">${n}</div><div class="tt">${t}</div></div>` : `<div class="kick">${kick}</div><div class="center"><div class="tt">${t}</div></div>`}<div class="sub">${sub}</div></div></div></div>`;
const baBoard = `<div class="full"><div class="s">${SPARK}<div style="position:absolute;left:0;right:0;top:200px;text-align:center"><div class="kick">REAL CLIENT · RF</div><div class="tt" style="font-family:'Playfair Display',serif;font-size:78px;font-weight:700;color:#fbf3e6">Before <em class="goldtext" style="font-style:italic">&amp; after</em></div></div>
<div class="ba"><div class="slot"><img src="front_przed.jpg" style="object-position:center 40%"><div class="tag">BEFORE</div></div><div class="slot"><img src="front_po.jpg" style="object-position:center 40%"><div class="tag">AFTER</div></div></div>
<div style="position:absolute;left:0;right:0;top:1300px;text-align:center;font-size:24px;letter-spacing:.12em;color:#9e8f7c">Individual results vary</div><div class="logo" style="bottom:250px;width:260px"><img src="logo.png"></div></div></div>`;

// ---------- stories (1080×1920) ----------
const story = (inner, hint) => `<div class="st"><div class="s"><div class="deco"></div><div class="bc">${inner}</div><div class="logo"><img src="logo.png"></div></div></div>`;
const STORIES = [
  ['07_1200_mit_czy_fakt_spf_dlonie', story(`<div class="k">MYTH OR FACT?</div><h1>SPF on your hands in winter is <em class="goldtext">overkill</em></h1>`, '↓ QUIZ STICKER ↓')],
  ['07_1300_odpowiedz', story(`<div class="k">THE ANSWER</div><div class="verdict goldtext">MYTH</div><p>UVA reaches your skin <b>all year round</b>, even through clouds and car windows. Hands show sun spots first, so apply SPF after you wash them.</p><p style="font-size:30px;margin-top:50px">Save this 🔖</p>`)],
  ['08_1200_suwak_igly', story(`<div class="k">BE HONEST</div><h1>How scared are you of treatments <em class="goldtext">with needles?</em></h1>`, '↓ SLIDER STICKER ↓')],
  ['08_1300_bez_igiel', story(`<div class="k">GOOD NEWS</div><h1>Firmer skin <em class="goldtext">without a single needle</em></h1><p>RF Firming Lift uses gentle heat to tighten skin and boost collagen. No needles, no downtime.</p><p><b>Door 8 · £69 instead of £90 · today only</b></p>`)],
  ['09_1200_quiz_oczyszczanie', story(`<div class="k">QUIZ</div><h1>Which cleanse is <em class="goldtext">the gentlest?</em></h1><div class="opts"><div><b>A</b>Diamond peel</div><div><b>B</b>Ultrasound cleanse</div><div><b>C</b>Grainy scrub</div></div>`)],
  ['09_1300_odpowiedz', story(`<div class="k">THE ANSWER</div><div class="verdict goldtext">B</div><h1 style="font-size:72px;margin-top:10px">Ultrasound <em class="goldtext">cleanse</em></h1><p>SonoSilk loosens dirt with ultrasound vibrations, with <b>no friction at all</b>. Perfect for sensitive skin.</p><p style="font-size:30px">Grainy scrubs? Leave them in 2026 🙅‍♀️</p>`)],
  ['12_1200_mit_czy_fakt_pory', story(`<div class="k">MYTH OR FACT?</div><h1>Hot water <em class="goldtext">opens your pores</em></h1>`, '↓ QUIZ STICKER ↓')],
  ['12_1300_odpowiedz', story(`<div class="k">THE ANSWER</div><div class="verdict goldtext">MYTH</div><p>Pores have <b>no muscles</b>, so they can’t open or close. Hot water only dries your skin and weakens its barrier.</p><p style="font-size:30px;margin-top:50px">Tonight on my feed: 5 winter habits that age your skin ✨</p>`)],
];

(async () => {
  const b = await chromium.launch();
  const jobs = [];
  E3.forEach((h, i) => jobs.push([h, `karuzela_E3_09-12/slajd_${i + 1}.png`, 1080, 1350]));
  E4.forEach((h, i) => jobs.push([h, `karuzela_E4_12-12/slajd_${i + 1}.png`, 1080, 1350]));
  for (const [dir, set, kick] of [['rolka_E1_07-12', E1, 'HAND AGEING'], ['rolka_E2_08-12', E2, 'RF EXPLAINED']]) {
    for (const bd of set) {
      jobs.push([boardFull(bd), `${dir}/pelne/${bd[0]}.png`, 1080, 1920]);
      jobs.push([boardOv(bd, kick), `${dir}/nakladki_na_wideo/${bd[0]}.png`, 1080, 1920, true]);
    }
  }
  jobs.push([baBoard, 'rolka_E2_08-12/pelne/3_przed_po.png', 1080, 1920]);
  STORIES.forEach(([n, h]) => jobs.push([h, `stories/${n}.png`, 1080, 1920]));

  let i = 0;
  for (const [html, out, w, h, tr] of jobs) {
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
