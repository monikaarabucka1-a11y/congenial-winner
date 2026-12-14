"""Evening carousel (1080x1350) for Door 14, ivory / emerald / gold style.
python3 build_karuzela.py && node render.js door_14_post_karuzela_1 ... _5"""
import pathlib, random
D = pathlib.Path(__file__).parent
OUT = D / 'html'; OUT.mkdir(exist_ok=True)
W, H = 1080, 1350

FONTS = ('<link href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600'
         '&family=Montserrat:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;1,600;1,700&display=swap" rel="stylesheet">')
CSS = """
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1350px;background:#efe5d4}
.cv{position:relative;width:1080px;height:1350px;overflow:hidden;font-family:Montserrat,sans-serif;color:#13352a;
 background:
  radial-gradient(ellipse 40% 30% at 85% 12%, rgba(255,236,200,.9), transparent 70%),
  radial-gradient(ellipse 50% 40% at 10% 55%, rgba(255,246,230,.8), transparent 70%),
  repeating-linear-gradient(90deg, rgba(255,255,255,0) 0 60px, rgba(255,255,255,.35) 75px, rgba(255,255,255,0) 95px, rgba(0,0,0,0) 140px),
  linear-gradient(180deg,#f8f2e8 0%,#f1e7d6 55%,#e7d8bf 100%)}
.z{position:absolute;z-index:5}
.layer{position:absolute;left:0;top:0}
.serif{font-family:'Playfair Display',serif}
.corm{font-family:'Cormorant Garamond',serif}
.script{font-family:'Great Vibes',cursive;font-weight:400}
.goldt{background:linear-gradient(175deg,#f7e2b2 0%,#d9ab62 30%,#a8752f 55%,#e9c98a 80%,#b98a45 100%);
 -webkit-background-clip:text;background-clip:text;color:transparent}
.goldd{background:linear-gradient(175deg,#c8964f 0%,#9b6a2a 50%,#c99a58 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.card{background:linear-gradient(180deg,#fffcf6,#f6eddd);border-radius:34px;
 box-shadow:0 0 0 3px #d4ab6a, 0 0 0 9px rgba(255,250,240,.9), 0 0 0 11px #c99a58, 0 24px 50px rgba(90,60,20,.28)}
.photo{border-radius:28px;overflow:hidden;box-shadow:0 0 0 4px #d4ab6a, 0 20px 46px rgba(60,30,10,.35)}
.photo div{width:100%;height:100%;background:url(../zabieg_colostrelle.jpg) no-repeat}
.gpill{display:inline-block;padding:10px 34px;border-radius:40px;background:linear-gradient(180deg,#f3d9a4,#d2a35c 55%,#b9873f);
 color:#13352a;font-weight:700;letter-spacing:.14em;font-family:'Playfair Display',serif}
.epill{display:inline-block;padding:20px 50px;border-radius:60px;background:linear-gradient(180deg,#1c5a43,#0e3427);
 color:#f6dfae;font-weight:700;letter-spacing:.22em;font-size:26px;box-shadow:0 0 0 2px #d4ab6a, 0 12px 28px rgba(10,40,30,.35)}
.logo img{width:100%;display:block;filter:brightness(.78) saturate(1.2)}
.lab{font-size:21px;color:#f3e6cc;text-align:center;line-height:1.2;font-weight:500}
"""

DEFS = """<defs>
<linearGradient id="em" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d5641"/><stop offset=".5" stop-color="#0f3a2b"/><stop offset="1" stop-color="#0a281e"/></linearGradient>
<linearGradient id="satin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0a271c"/><stop offset=".25" stop-color="#3f8063"/><stop offset=".45" stop-color="#0f3a2b"/>
 <stop offset=".7" stop-color="#2e6b51"/><stop offset="1" stop-color="#071d15"/></linearGradient>
<linearGradient id="gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a8752f"/><stop offset=".3" stop-color="#f4dcaa"/><stop offset=".55" stop-color="#c9964f"/><stop offset=".8" stop-color="#f7e2b2"/><stop offset="1" stop-color="#a8752f"/></linearGradient>
<linearGradient id="goldv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7e2b2"/><stop offset=".5" stop-color="#d1a259"/><stop offset="1" stop-color="#a8752f"/></linearGradient>
<radialGradient id="coin" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#fff4d6"/><stop offset=".3" stop-color="#ecc98a"/><stop offset=".7" stop-color="#c08a42"/><stop offset="1" stop-color="#7a5020"/></radialGradient>
<filter id="brush" x="-5%" y="-20%" width="110%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.18" numOctaves="3" seed="7"/>
 <feDisplacementMap in="SourceGraphic" scale="34" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="brush2" x="-5%" y="-30%" width="110%" height="160%"><feTurbulence type="fractalNoise" baseFrequency="0.02 0.3" numOctaves="3" seed="3"/>
 <feDisplacementMap in="SourceGraphic" scale="22" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="blur"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#3a2408" flood-opacity=".35"/></filter>
</defs>"""

def brush(x, y, w, h, fill='url(#em)', f='brush', streaks=True):
    s = f'<g filter="url(#sh)"><g filter="url(#{f})"><path d="M{x+30},{y+8} L{x+w-10},{y} L{x+w},{y+h-14} L{x+14},{y+h} L{x},{y+h*.5}Z" fill="{fill}"/></g></g>'
    if streaks:
        rng = random.Random(x + y)
        for _ in range(14):
            yy = rng.uniform(y + 10, y + h - 10); x0 = rng.uniform(x + 20, x + w * .5); x1 = rng.uniform(x0 + 120, x + w - 20)
            s += f'<line x1="{x0:.0f}" y1="{yy:.0f}" x2="{x1:.0f}" y2="{yy+rng.uniform(-3,3):.0f}" stroke="#ffffff" stroke-opacity="{rng.uniform(.04,.12):.2f}" stroke-width="{rng.uniform(1,3):.1f}"/>'
    return s

def bow(x, y, s=1, rot=-18):
    return (f'<g transform="translate({x},{y}) rotate({rot}) scale({s})" filter="url(#sh)">'
            '<path d="M0,0 C-20,90 -60,170 -110,250 L-60,262 L-52,225 C-20,160 0,90 14,8Z" fill="url(#satin)"/>'
            '<path d="M6,4 C40,80 70,150 120,215 L150,180 L170,190 C120,130 80,70 22,0Z" fill="url(#satin)"/>'
            '<path d="M0,0 C-70,-110 -230,-90 -210,0 C-195,70 -80,50 0,0Z" fill="url(#satin)"/>'
            '<path d="M-20,-8 C-80,-80 -190,-70 -180,-5" fill="none" stroke="#6fae90" stroke-opacity=".5" stroke-width="5"/>'
            '<path d="M0,0 C70,-110 230,-90 210,0 C195,70 80,50 0,0Z" fill="url(#satin)"/>'
            '<path d="M20,-8 C80,-80 190,-70 180,-5" fill="none" stroke="#6fae90" stroke-opacity=".45" stroke-width="5"/>'
            '<ellipse cx="0" cy="0" rx="34" ry="30" fill="url(#satin)"/><ellipse cx="-6" cy="-8" rx="14" ry="9" fill="#5e9c80" opacity=".45"/>'
            '</g>')

ICONS = {
 'shield': '<path d="M0,-26 L22,-16 V2 C22,18 10,26 0,30 C-10,26 -22,18 -22,2 V-16Z"/><path d="M-9,2 L-2,9 L11,-6"/>',
 'drop': '<path d="M0,-28 C12,-10 22,2 22,12 A22,22 0 0 1 -22,12 C-22,2 -12,-10 0,-28Z"/><path d="M-10,12 A10,10 0 0 0 0,22"/>',
 'leaf': '<path d="M-22,24 C-26,-10 0,-28 26,-26 C26,0 10,26 -22,24Z"/><path d="M-22,24 L14,-14"/>',
 'heart': '<path d="M0,24 C-30,4 -26,-22 -10,-22 C-4,-22 0,-16 0,-12 C0,-16 4,-22 10,-22 C26,-22 30,4 0,24Z"/>',
 'clock': '<circle r="26"/><path d="M0,-15 V0 L11,8"/>',
}
def icon_circle(cx, cy, name, r=62):
    return (f'<g transform="translate({cx},{cy})"><circle r="{r}" fill="#0c3125" stroke="url(#gold)" stroke-width="4"/>'
            f'<circle r="{r-9}" fill="none" stroke="#d4ab6a" stroke-opacity=".4" stroke-width="1.5"/>'
            f'<g fill="none" stroke="#e8c88b" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">{ICONS[name]}</g></g>')

def coin(cx, cy, r=118, l1='UNTIL', l2='MIDNIGHT'):
    svg = (f'<g filter="url(#sh)"><circle cx="{cx}" cy="{cy}" r="{r}" fill="url(#coin)"/>'
           f'<circle cx="{cx}" cy="{cy}" r="{r-10}" fill="none" stroke="#8a5a22" stroke-opacity=".5" stroke-width="2"/>'
           f'<circle cx="{cx}" cy="{cy}" r="{r-15}" fill="none" stroke="#fff3d0" stroke-opacity=".7" stroke-width="1.5"/></g>'
           f'<g transform="translate({cx},{cy-r*.45}) scale(.95)" fill="none" stroke="#1a1208" stroke-width="4" stroke-linecap="round">{ICONS["clock"]}</g>')
    txt = (f'<div class="z serif" style="left:{cx-r}px;top:{cy-r*.12}px;width:{2*r}px;text-align:center;font-style:italic;font-weight:800;'
           f'color:#1a1208;font-size:{r*.27:.0f}px;line-height:1.02;letter-spacing:.01em">{l1}<br>{l2}</div>')
    return svg, txt

def band(top, gold_text, strip_top=None):
    """green bottom band with gold wavy edge + gold brush strip"""
    svg = (f'<path d="M0,{top+40} C260,{top-10} 520,{top+70} 760,{top+20} C900,{top-10} 1000,{top+10} 1080,{top} L1080,1350 L0,1350Z" fill="url(#em)"/>'
           f'<path d="M0,{top+40} C260,{top-10} 520,{top+70} 760,{top+20} C900,{top-10} 1000,{top+10} 1080,{top}" fill="none" stroke="url(#gold)" stroke-width="5"/>')
    st = strip_top or 1225
    svg += brush(110, st, 860, 86, 'url(#gold)', 'brush2', streaks=False)
    txt = (f'<div class="z serif" style="left:110px;width:860px;top:{st+20}px;text-align:center;font-style:italic;font-weight:700;'
           f'font-size:31px;letter-spacing:.12em;color:#13352a">{gold_text}</div>')
    return svg, txt

def logo(top=34, w=230):
    return f'<div class="z logo" style="left:{(W-w)//2}px;top:{top}px;width:{w}px"><img src="../logo.png"></div>'

def header(script, banner, sub, top=150, bsize=92, bw=760):
    bx = (W - bw) // 2
    svg = brush(bx, top + 70, bw, 150)
    txt = (f'<div class="z script goldt" style="left:0;right:0;top:{top-30}px;text-align:center;font-size:130px;line-height:1;'
           f'filter:drop-shadow(0 3px 2px rgba(60,30,0,.35));z-index:7">{script}</div>'
           f'<div class="z serif" style="left:{bx}px;width:{bw}px;top:{top+98}px;text-align:center;font-size:{bsize}px;font-weight:700;'
           f'color:#fbf3e4;letter-spacing:.02em;line-height:1">{banner}</div>'
           f'<div class="z serif" style="left:0;right:0;top:{top+238}px;text-align:center;font-size:30px;font-style:italic;font-weight:700;'
           f'letter-spacing:.42em;color:#13352a;padding-left:.42em">{sub}</div>')
    return svg, txt

def page(name, svg, html):
    (OUT / f'{name}.html').write_text(
        f'<!doctype html><html><head><meta charset="utf-8">{FONTS}<style>{CSS}</style></head><body><div class="cv">'
        f'<svg class="layer" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{DEFS}{svg}</svg>{html}</div></body></html>')

def sparkles(rng, n=26):
    s = ''
    for _ in range(n):
        x, y = rng.uniform(40, 1040), rng.uniform(40, 1000)
        s += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rng.choice([1.2,1.8,2.4])}" fill="#d0a35a" opacity="{rng.uniform(.3,.8):.2f}"/>'
    return s

N = 'door_14_post_karuzela_'

def s1():
    rng = random.Random(1)
    svg, html = sparkles(rng), logo()
    a, b = header('Tonight only', 'COLOSTRELLE', 'DOOR 14', top=150); svg += a; html += b
    html += f'<div class="z photo" style="left:56px;top:505px;width:560px;height:420px"><div style="background-size:auto 112%;background-position:46% 70%"></div></div>'
    html += ('<div class="z card" style="left:560px;top:520px;width:460px;height:390px;text-align:center;padding-top:30px;z-index:6">'
             '<div class="serif" style="font-size:30px;font-weight:700;letter-spacing:.06em">REGENERATION<br>FACIAL</div>'
             '<div style="margin:16px 0 4px"><span class="gpill" style="font-size:24px">WAS <s>£110</s></span></div>'
             '<div class="serif" style="font-size:168px;font-weight:800;line-height:1;color:#0f3a2b;letter-spacing:-.02em">£79</div></div>')
    c1, c2 = coin(972, 122, 92); svg += c1; html += c2
    svg += bow(150, 1000, .62, 22).replace('translate(150,1000)', 'translate(120,40)')
    b1, b2 = band(985, 'OFFER ENDS TONIGHT AT MIDNIGHT'); svg += b1; html += b2
    for i, (ic, lab) in enumerate([('shield', 'Barrier<br>repair'), ('drop', 'Deep<br>hydration'), ('leaf', 'Nourished<br>skin'), ('heart', 'Calm &amp;<br>comfort')]):
        cx = 175 + i * 243
        svg += icon_circle(cx, 1075, ic, 50)
        html += f'<div class="z lab" style="left:{cx-110}px;width:220px;top:1132px">{lab}</div>'
    html += '<div class="z" style="right:40px;top:930px;font-size:20px;letter-spacing:.3em;font-weight:700;color:#13352a">SWIPE ›</div>'
    page(N + '1', svg, html)

def s2():
    rng = random.Random(2)
    svg, html = sparkles(rng), logo()
    a, b = header('the secret of', 'COLOSTRUM', 'WHAT IS IT?', top=150); svg += a; html += b
    html += f'<div class="z photo" style="left:56px;top:505px;width:420px;height:450px"><div style="background-size:auto 118%;background-position:62% 40%"></div></div>'
    items = [('Lactoferrin', 'calms &amp; keeps blemish bacteria in check'), ('Immunoglobulins', 'support the skin’s natural defences'),
             ('Peptides', 'softness, smoothness &amp; elasticity'), ('Growth factors', 'support repair &amp; cell renewal')]
    rows = ''.join(f'<div style="display:flex;gap:16px;margin-top:18px"><div class="serif goldd" style="font-size:40px;font-style:italic;font-weight:700;width:30px;line-height:1">{i+1}</div>'
                   f'<div><div class="serif" style="font-size:31px;font-weight:700;line-height:1.1">{t}</div>'
                   f'<div class="corm" style="font-size:25px;font-style:italic;color:#4a5a52;line-height:1.15">{d}</div></div></div>' for i, (t, d) in enumerate(items))
    html += ('<div class="z card" style="left:510px;top:505px;width:516px;height:450px;padding:22px 34px">'
             '<div style="font-size:18px;letter-spacing:.26em;font-weight:700;color:#a8752f">NATURE’S FIRST NOURISHMENT</div>'
             f'{rows}</div>')
    c1, c2 = coin(972, 122, 92); svg += c1; html += c2
    b1, b2 = band(1010, '£79 INSTEAD OF £110 · UNTIL MIDNIGHT', 1225); svg += b1; html += b2
    html += ('<div class="z corm" style="left:80px;right:80px;top:1085px;text-align:center;font-size:38px;font-style:italic;color:#f3e6cc;line-height:1.25">'
             'A multi-directional regeneration ritual:<br><span class="goldt" style="font-weight:600">barrier × hydration × nourishment × comfort</span></div>')
    page(N + '2', svg, html)

def s3():
    rng = random.Random(3)
    svg, html = sparkles(rng), logo()
    a, b = header('made for', 'YOUR SKIN', 'WHO IS IT FOR?', top=150); svg += a; html += b
    who = ['Dry, tight skin that never feels comfortable', 'Sensitive, reactive skin &amp; visible redness',
           'A barrier weakened by cold, wind &amp; heating', 'Skin recovering after acids, retinoids or stronger treatments',
           'Anyone who wants a calm, soft glow']
    rows = ''.join('<div style="display:flex;gap:20px;align-items:flex-start;margin-top:20px">'
                   '<svg width="38" height="38" viewBox="-20 -20 40 40" style="flex:none;margin-top:2px"><circle r="18" fill="url(#gold)" stroke="#a8752f"/>'
                   '<path d="M-8,0 L-2,7 L9,-6" fill="none" stroke="#13352a" stroke-width="3.5" stroke-linecap="round"/></svg>'
                   f'<div class="serif" style="font-size:35px;line-height:1.2">{t}</div></div>' for t in who)
    html += (f'<div class="z card" style="left:90px;right:90px;top:510px;height:450px;padding:16px 50px"><svg width="0" height="0" style="position:absolute">{DEFS}</svg>{rows}</div>')
    c1, c2 = coin(972, 122, 92); svg += c1; html += c2
    b1, b2 = band(1060, 'BOOK BEFORE MIDNIGHT · ADVENT 14', 1235); svg += b1; html += b2
    html += ('<div class="z corm" style="left:90px;right:90px;top:1120px;text-align:center;font-size:33px;font-style:italic;color:#f3e6cc;line-height:1.25">'
             '<span class="goldt" style="font-weight:600">First we rebuild the skin. Then we can ask more of it.</span><br>'
             '<span style="font-size:24px;color:#c9bca5">Not suitable with a diagnosed milk protein allergy.</span></div>')
    page(N + '3', svg, html)

def s4():
    rng = random.Random(4)
    svg, html = sparkles(rng), logo()
    a, b = header('the', 'RESULTS', 'MEASURED, NOT JUST FELT', top=150, bw=640); svg += a; html += b
    html += ('<div class="z card" style="left:150px;right:150px;top:500px;height:380px;text-align:center;padding-top:34px">'
             '<span class="gpill" style="font-size:22px">AFTER 6 WEEKLY TREATMENTS</span>'
             '<div class="serif" style="font-size:190px;font-weight:800;color:#0f3a2b;line-height:1.05;letter-spacing:-.03em">+135%</div>'
             '<div class="corm" style="font-size:36px;font-style:italic;color:#4a5a52">skin hydration · client aged 42</div></div>')
    c1, c2 = coin(972, 122, 92); svg += c1; html += c2
    b1, b2 = band(930, '£79 · ONLY UNTIL MIDNIGHT', 1245); svg += b1; html += b2
    html += '<div class="z" style="left:0;right:0;top:995px;text-align:center;font-size:19px;letter-spacing:.3em;font-weight:700;color:#e8c88b">28 DAYS OF HOME CARE</div>'
    for i, (v, l) in enumerate([('+47%', 'hydration'), ('−28%', 'water loss'), ('−32%', 'roughness'), ('−24%', 'redness')]):
        cx = 175 + i * 243
        svg += f'<g transform="translate({cx},1100)"><circle r="74" fill="#0c3125" stroke="url(#gold)" stroke-width="4"/><circle r="65" fill="none" stroke="#d4ab6a" stroke-opacity=".4" stroke-width="1.5"/></g>'
        html += (f'<div class="z serif goldt" style="left:{cx-80}px;width:160px;top:1078px;text-align:center;font-size:37px;font-weight:700">{v}</div>'
                 f'<div class="z lab" style="left:{cx-110}px;width:220px;top:1182px;font-size:19px">{l}</div>')
    html += '<div class="z" style="left:0;right:0;top:895px;text-align:center;font-size:15px;letter-spacing:.16em;color:#7d6f5c">MANUFACTURER DATA · THÉO MARVÉE PROFESSIONAL</div>'
    page(N + '4', svg, html)

def s5():
    rng = random.Random(5)
    svg, html = sparkles(rng), logo()
    a, b = header('Last call', 'ENDS AT MIDNIGHT', 'DOOR 14 · COLOSTRELLE', top=150, bsize=76, bw=860); svg += a; html += b
    html += f'<div class="z photo" style="left:60px;top:510px;width:440px;height:400px"><div style="background-size:auto 112%;background-position:46% 70%"></div></div>'
    html += ('<div class="z card" style="left:540px;top:510px;width:480px;height:400px;text-align:center;padding-top:28px">'
             '<div style="font-size:19px;letter-spacing:.28em;font-weight:700;color:#a8752f">TODAY ONLY</div>'
             '<div class="serif" style="font-size:170px;font-weight:800;line-height:1.05;color:#0f3a2b;letter-spacing:-.02em">£79</div>'
             '<span class="gpill" style="font-size:22px">WAS <s>£110</s> · SAVE £31</span>'
             '<div style="font-size:17px;letter-spacing:.14em;color:#5c6a62;margin-top:16px;font-weight:600">TREATMENT BY 31 JAN 2027</div></div>')
    c1, c2 = coin(972, 122, 92, '23:59', 'TONIGHT'); svg += c1; html += c2
    svg += bow(0, 0, .55, 20).replace('translate(0,0)', 'translate(110,40)')
    b1, b2 = band(960, 'BOOK TONIGHT · ENJOY UNTIL 31 JAN', 1235); svg += b1; html += b2
    html += ('<div class="z" style="left:0;right:0;top:1060px;text-align:center"><span class="epill" style="background:linear-gradient(180deg,#f3d9a4,#d2a35c 55%,#b9873f);color:#13352a">SEND “ADVENT 14”</span>'
             '<div style="margin-top:18px;font-size:20px;letter-spacing:.2em;color:#e8c88b;font-weight:600">DM · FRESHA · BEFORE 23:59</div></div>')
    page(N + '5', svg, html)

if __name__ == '__main__':
    for f in (s1, s2, s3, s4, s5): f()
