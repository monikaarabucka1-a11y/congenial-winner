"""Evening carousel Door 14 (1080x1350): ivory / emerald satin / gold, Christmas luxe.
python3 build_karuzela.py && node render.js door_14_post_karuzela_1 ... _5"""
import math, random, pathlib
import build as B
D = pathlib.Path(__file__).parent
OUT = D / 'html'; OUT.mkdir(exist_ok=True)
W, H = 1080, 1350
N = 'door_14_post_karuzela_'

FONTS = ('<link href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600'
         '&family=Montserrat:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;0,900;1,600;1,700;1,800&display=swap" rel="stylesheet">')
CSS = """
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1350px;background:#efe5d4}
.cv{position:relative;width:1080px;height:1350px;overflow:hidden;font-family:Montserrat,sans-serif;color:#10322a;
 background:
  radial-gradient(ellipse 45% 35% at 82% 30%, rgba(255,238,205,.95), transparent 70%),
  radial-gradient(ellipse 50% 40% at 15% 60%, rgba(255,247,232,.85), transparent 70%),
  repeating-linear-gradient(90deg, rgba(255,255,255,0) 0, rgba(255,255,255,.32) 38px, rgba(200,180,150,.10) 80px, rgba(255,255,255,0) 120px),
  linear-gradient(180deg,#faf5ec 0%,#f2e8d8 55%,#e8d9c0 100%)}
.cv.dark{background:#071d16;color:#f6ead2}
.z{position:absolute;z-index:5}
.layer{position:absolute;left:0;top:0}
.top{z-index:9}
.serif{font-family:'Playfair Display',serif}
.corm{font-family:'Cormorant Garamond',serif}
.script{font-family:'Great Vibes',cursive;font-weight:400}
.gold{background:linear-gradient(176deg,#fff3d2 0%,#f0cf8e 22%,#c9944c 45%,#8f5f24 58%,#e7c07c 78%,#fbe6b6 92%,#c4914b 100%);
 -webkit-background-clip:text;background-clip:text;color:transparent}
.emb{filter:drop-shadow(0 1px 0 rgba(255,248,225,.9)) drop-shadow(0 4px 4px rgba(70,40,5,.45))}
.embd{filter:drop-shadow(0 2px 0 rgba(0,0,0,.35)) drop-shadow(0 6px 10px rgba(0,0,0,.55))}
.emer{color:#0f3a2b}
.card{background:linear-gradient(180deg,#fffdf8,#f7efe1);border-radius:30px;
 box-shadow:0 0 0 2px #d9b273, 0 0 0 8px #fffaf0, 0 0 0 10px #c08d48, 0 30px 60px rgba(70,45,15,.30)}
.gpill{display:inline-block;padding:11px 32px;border-radius:40px;background:linear-gradient(180deg,#f8e3b3,#dcae66 50%,#b47f3a);
 color:#10322a;font-weight:700;letter-spacing:.16em;font-family:'Playfair Display',serif;box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 6px 14px rgba(120,80,20,.3)}
.cta{display:inline-block;padding:24px 60px;border-radius:70px;background:linear-gradient(180deg,#fae7bd,#dfb26a 45%,#b8823b 100%);
 color:#0d2d22;font-weight:700;letter-spacing:.22em;font-size:30px;box-shadow:inset 0 2px 0 rgba(255,255,255,.75), 0 0 0 2px #8f5f24, 0 16px 34px rgba(0,0,0,.45)}
.logo img{width:100%;display:block}
.cap{font-size:18px;letter-spacing:.3em;font-weight:700;color:#a8752f;padding-left:.3em}
.ph{background:url(../zabieg_colostrelle.jpg) no-repeat}
"""

DEFS = B.DEFS.replace('</defs>', """
<linearGradient id="em" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f5a44"/><stop offset=".55" stop-color="#0f3a2b"/><stop offset="1" stop-color="#0a281e"/></linearGradient>
<linearGradient id="satin" x1="0" y1="0" x2="1" y2="0">
 <stop offset="0" stop-color="#082018"/><stop offset=".09" stop-color="#1d5942"/><stop offset=".16" stop-color="#0b2b20"/><stop offset=".27" stop-color="#2f7158"/>
 <stop offset=".36" stop-color="#0d3326"/><stop offset=".5" stop-color="#174a38"/><stop offset=".6" stop-color="#3a7f65"/><stop offset=".68" stop-color="#0c2f23"/>
 <stop offset=".8" stop-color="#245f49"/><stop offset=".9" stop-color="#0a281d"/><stop offset="1" stop-color="#1b5440"/></linearGradient>
<linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>
<linearGradient id="satinB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0a271c"/><stop offset=".25" stop-color="#4b8d6f"/><stop offset=".45" stop-color="#0f3a2b"/>
 <stop offset=".7" stop-color="#2e6b51"/><stop offset="1" stop-color="#071d15"/></linearGradient>
<linearGradient id="gH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9a6a2c"/><stop offset=".25" stop-color="#f6dfae"/><stop offset=".5" stop-color="#c58f47"/><stop offset=".75" stop-color="#fbe8bf"/><stop offset="1" stop-color="#9a6a2c"/></linearGradient>
<linearGradient id="gV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe8bf"/><stop offset=".45" stop-color="#d4a55e"/><stop offset="1" stop-color="#8f5f24"/></linearGradient>
<radialGradient id="coin2" cx="36%" cy="30%" r="80%"><stop offset="0" stop-color="#fff6dc"/><stop offset=".25" stop-color="#f0d197"/><stop offset=".6" stop-color="#c38c44"/><stop offset=".85" stop-color="#8a5a22"/><stop offset="1" stop-color="#5e3b12"/></radialGradient>
<radialGradient id="face" cx="45%" cy="38%" r="70%"><stop offset="0" stop-color="#fffdf7"/><stop offset=".7" stop-color="#f4e9d4"/><stop offset="1" stop-color="#dcc7a2"/></radialGradient>
<radialGradient id="milk" cx="38%" cy="30%" r="75%"><stop offset="0" stop-color="#ffffff"/><stop offset=".4" stop-color="#fbf3e2"/><stop offset=".85" stop-color="#e6cfa4"/><stop offset="1" stop-color="#c49a5a"/></radialGradient>
<filter id="brush" x="-5%" y="-25%" width="110%" height="150%"><feTurbulence type="fractalNoise" baseFrequency="0.011 0.16" numOctaves="4" seed="7"/>
 <feDisplacementMap in="SourceGraphic" scale="38" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="brushB" x="-5%" y="-25%" width="110%" height="150%"><feTurbulence type="fractalNoise" baseFrequency="0.02 0.35" numOctaves="3" seed="11"/>
 <feDisplacementMap in="SourceGraphic" scale="26" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
<filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="12" stdDeviation="12" flood-color="#2a1804" flood-opacity=".4"/></filter>
<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
</defs>""")

def grain(op=.07):
    return f'<rect width="{W}" height="{H}" filter="url(#grain)" opacity="{op}" style="mix-blend-mode:multiply"/>'

def bokeh(rng, n, area, col='#ffd58a', rr=(8, 40), op=(.15, .5)):
    x0, y0, x1, y1 = area
    return ''.join(f'<circle cx="{rng.uniform(x0,x1):.0f}" cy="{rng.uniform(y0,y1):.0f}" r="{rng.uniform(*rr):.0f}" fill="{col}" '
                   f'opacity="{rng.uniform(*op):.2f}" filter="url(#soft)"/>' for _ in range(n))

def dust(rng, n, area, col='#c99a55'):
    x0, y0, x1, y1 = area
    return ''.join(f'<circle cx="{rng.uniform(x0,x1):.0f}" cy="{rng.uniform(y0,y1):.0f}" r="{rng.choice([1,1.4,1.9,2.5])}" fill="{col}" '
                   f'opacity="{rng.uniform(.3,.85):.2f}"/>' for _ in range(n))

def corner(rng, side='l', reach=330):
    """pine bough sweeping across a top corner, with lights and hanging baubles"""
    pts = []
    for i in range(15):
        t = i / 14
        if side == 'l':
            x = -40 + (reach + 40) * t; y = reach - (reach + 40) * t ** .9 + 30 * math.sin(t * math.pi)
        else:
            x = W + 40 - (reach + 40) * t; y = reach - (reach + 40) * t ** .9 + 30 * math.sin(t * math.pi)
        pts.append((x, y))
    P = []
    for i, (x, y) in enumerate(pts):
        a = pts[min(i + 1, 14)]; b = pts[max(i - 1, 0)]
        ang = math.atan2(a[1] - b[1], a[0] - b[0]) + (math.pi / 2 if side == 'l' else -math.pi / 2)
        P.append((x, y, ang))
    s = B.garland_along(rng, P, density=1.25, scale=1.05, spread=1.1)
    return s

def hang(items):
    return ''.join(B.bauble(x, y, L, r, k) for x, y, L, r, k in items)

def brush(x, y, w, h, light=False):
    rng = random.Random(int(x * 7 + y))
    s = '<g filter="url(#sh)">'
    s += f'<g filter="url(#brush)"><path d="M{x+40},{y+10} L{x+w-20},{y} L{x+w},{y+h-18} L{x+20},{y+h} L{x-6},{y+h*.55}Z" fill="url(#em)"/></g>'
    s += f'<g filter="url(#brushB)" opacity=".55"><path d="M{x+70},{y+14} L{x+w-60},{y+8} L{x+w-40},{y+h*.45} L{x+60},{y+h*.5}Z" fill="#2c7258"/></g>'
    s += '</g>'
    for _ in range(26):
        yy = rng.uniform(y + 8, y + h - 8); x0 = rng.uniform(x + 10, x + w * .55); x1 = rng.uniform(x0 + 140, x + w - 10)
        s += (f'<line x1="{x0:.0f}" y1="{yy:.0f}" x2="{x1:.0f}" y2="{yy+rng.uniform(-4,4):.0f}" stroke="{rng.choice(["#ffffff","#7fc0a2","#000000"])}" '
              f'stroke-opacity="{rng.uniform(.04,.14):.2f}" stroke-width="{rng.uniform(1,3.5):.1f}" stroke-linecap="round"/>')
    # gold dry-brush flick under
    s += f'<g filter="url(#brushB)"><path d="M{x+w*.18},{y+h+8} L{x+w*.9},{y+h-2} L{x+w*.88},{y+h+6} L{x+w*.2},{y+h+15}Z" fill="url(#gH)"/></g>'
    return s

def gold_strip(y, text, x=95, w=890, h=84):
    svg = f'<g filter="url(#sh)"><g filter="url(#brushB)"><path d="M{x+20},{y+6} L{x+w-10},{y} L{x+w},{y+h-10} L{x+10},{y+h} L{x},{y+h*.5}Z" fill="url(#gH)"/></g></g>'
    txt = (f'<div class="z serif top" style="left:{x}px;width:{w}px;top:{y+h/2-21:.0f}px;text-align:center;font-style:italic;font-weight:800;'
           f'font-size:31px;letter-spacing:.11em;color:#0d2d22">{text}</div>')
    return svg, txt

def satin(top):
    """emerald satin drape at the bottom with gold piping"""
    e = f'M0,{top+46} C220,{top-14} 470,{top+74} 720,{top+26} C870,{top-2} 980,{top+8} 1080,{top-6}'
    s = f'<path d="{e} L1080,1350 L0,1350Z" fill="url(#satin)"/>'
    s += f'<path d="{e} L1080,1350 L0,1350Z" fill="url(#shade)"/>'
    rng = random.Random(top)
    for _ in range(9):
        x = rng.uniform(0, 1080); s += (f'<path d="M{x:.0f},{top+30} C{x+40:.0f},{top+180} {x-30:.0f},{top+300} {x+20:.0f},1350" fill="none" '
                                       f'stroke="#9fd6bb" stroke-opacity="{rng.uniform(.05,.12):.2f}" stroke-width="{rng.uniform(10,30):.0f}" filter="url(#soft)"/>')
    s += f'<path d="{e}" fill="none" stroke="#3a2408" stroke-opacity=".35" stroke-width="10" transform="translate(0,6)" filter="url(#soft2)"/>'
    s += f'<path d="{e}" fill="none" stroke="url(#gH)" stroke-width="6"/>'
    return s

def clock(cx, cy, r, label=True):
    s = f'<g filter="url(#sh)"><circle cx="{cx}" cy="{cy}" r="{r}" fill="url(#coin2)"/></g>'
    s += f'<circle cx="{cx}" cy="{cy}" r="{r*.93}" fill="none" stroke="#6b4416" stroke-opacity=".55" stroke-width="2"/>'
    for k in range(48):  # milled bezel
        a = k / 48 * 2 * math.pi
        s += f'<line x1="{cx+r*.88*math.cos(a):.1f}" y1="{cy+r*.88*math.sin(a):.1f}" x2="{cx+r*.97*math.cos(a):.1f}" y2="{cy+r*.97*math.sin(a):.1f}" stroke="#fff3cf" stroke-opacity=".35" stroke-width="2"/>'
    fr = r * .8
    s += f'<circle cx="{cx}" cy="{cy}" r="{fr}" fill="url(#face)" stroke="#8f5f24" stroke-width="3"/>'
    s += f'<circle cx="{cx}" cy="{cy}" r="{fr*.9}" fill="none" stroke="#c49a5a" stroke-opacity=".5" stroke-width="1.2"/>'
    for k in range(60):
        a = k / 60 * 2 * math.pi - math.pi / 2; big = k % 5 == 0
        r0 = fr * (.80 if big else .86)
        s += (f'<line x1="{cx+r0*math.cos(a):.1f}" y1="{cy+r0*math.sin(a):.1f}" x2="{cx+fr*.92*math.cos(a):.1f}" y2="{cy+fr*.92*math.sin(a):.1f}" '
              f'stroke="#10322a" stroke-width="{3 if big else 1.2}"/>')
    for txt, k in [('XII', 0), ('III', 3), ('VI', 6), ('IX', 9)]:
        a = k / 12 * 2 * math.pi - math.pi / 2
        s += (f'<text x="{cx+fr*.62*math.cos(a):.1f}" y="{cy+fr*.62*math.sin(a)+fr*.075:.1f}" text-anchor="middle" '
              f'font-family="Playfair Display" font-weight="700" font-size="{fr*.2:.0f}" fill="#10322a">{txt}</text>')
    # hands at 11:59
    def hand(deg, L, w, col):
        a = math.radians(deg - 90)
        x2, y2 = cx + L * math.cos(a), cy + L * math.sin(a)
        xb, yb = cx - L * .18 * math.cos(a), cy - L * .18 * math.sin(a)
        px, py = -math.sin(a) * w, math.cos(a) * w
        return (f'<path d="M{xb+px:.1f},{yb+py:.1f} L{x2:.1f},{y2:.1f} L{xb-px:.1f},{yb-py:.1f}Z" fill="{col}"/>')
    s += hand(359.5, fr * .5, fr * .055, '#10322a') + hand(354, fr * .78, fr * .04, '#10322a') + hand(330, fr * .82, 1.2, '#a8323e')
    s += f'<circle cx="{cx}" cy="{cy}" r="{fr*.07}" fill="url(#coin2)" stroke="#5e3b12"/>'
    # crown
    s += f'<rect x="{cx-r*.12}" y="{cy-r-r*.17}" width="{r*.24}" height="{r*.16}" rx="4" fill="url(#gV)"/>'
    s += f'<circle cx="{cx}" cy="{cy-r-r*.24}" r="{r*.1}" fill="none" stroke="url(#gV)" stroke-width="5"/>'
    return s

def logo(top=40, w=250, dark=False):
    f = 'filter:drop-shadow(0 2px 6px rgba(0,0,0,.6))' if dark else 'filter:brightness(.8) saturate(1.25)'
    return f'<div class="z logo top" style="left:{(W-w)//2}px;top:{top}px;width:{w}px"><img style="{f}" src="../logo.png"></div>'

def title(script, word, top, sub=None, bw=780, bsize=96, script_size=128):
    bx = (W - bw) // 2
    svg = brush(bx, top + 72, bw, 150)
    txt = (f'<div class="z script gold top" style="left:0;right:0;top:{top-26}px;text-align:center;font-size:{script_size}px;line-height:1;'
           f'filter:drop-shadow(0 1px 0 rgba(255,245,220,.8)) drop-shadow(0 4px 3px rgba(40,20,0,.45))">{script}</div>'
           f'<div class="z serif" style="left:{bx}px;width:{bw}px;top:{top+100}px;text-align:center;font-size:{bsize}px;font-weight:800;'
           f'color:#fdf6e8;letter-spacing:.02em;line-height:1;text-shadow:0 3px 8px rgba(0,0,0,.35)">{word}</div>')
    if sub:
        txt += (f'<div class="z serif" style="left:0;right:0;top:{top+242}px;text-align:center;font-size:27px;font-style:italic;font-weight:700;'
                f'letter-spacing:.4em;color:#10322a;padding-left:.4em">{sub}</div>')
    return svg, txt

def page(name, svg, html, cls=''):
    (OUT / f'{name}.html').write_text(
        f'<!doctype html><html><head><meta charset="utf-8">{FONTS}<style>{CSS}</style></head><body><div class="cv {cls}">'
        f'{html.split("<!--BG-->")[0] if "<!--BG-->" in html else ""}'
        f'<svg class="layer" width="{W}" height="{H}" viewBox="0 0 {W} {H}" style="z-index:1">{DEFS}{svg}</svg>'
        f'{html.split("<!--BG-->")[-1]}</div></body></html>')

# ---------------------------------------------------------------- slides
def s1():
    rng = random.Random(11)
    bg = ('<div class="z ph" style="z-index:0;left:0;top:0;width:1080px;height:760px;background-size:1150px auto;background-position:50% 62%;'
          '-webkit-mask-image:linear-gradient(180deg,#000 62%,transparent 100%);mask-image:linear-gradient(180deg,#000 62%,transparent 100%)"></div>'
          '<div class="z" style="z-index:0;left:0;top:0;width:1080px;height:760px;background:radial-gradient(ellipse 80% 70% at 50% 40%,transparent 50%,rgba(40,5,10,.45));'
          '-webkit-mask-image:linear-gradient(180deg,#000 55%,transparent 100%)"></div><!--BG-->')
    svg = bokeh(rng, 18, (0, 0, 1080, 520), '#ffcf8a', (6, 26), (.1, .35))
    svg += corner(rng, 'l', 300) + corner(random.Random(12), 'r', 300)
    svg += hang([(70, 60, 120, 26, 'gold'), (170, 40, 70, 18, 'pearl'), (1010, 60, 120, 26, 'gold'), (910, 40, 70, 18, 'wine')])
    a, b = title('Tonight only', 'COLOSTRELLE', 560, 'DOOR 14 · THE ADVENT CALENDAR'); svg += a
    svg += clock(850, 1010, 128)
    svg += satin(1185)
    g1, g2 = gold_strip(1236, 'OFFER ENDS TONIGHT AT MIDNIGHT')
    svg += g1 + dust(rng, 60, (0, 520, 1080, 1180)) + grain()
    html = bg + logo(42, 260, dark=True) + b + g2
    html += ('<div class="z card" style="left:70px;top:880px;width:560px;height:270px;padding:26px 34px 0;text-align:left">'
             '<div class="cap" style="letter-spacing:.2em;white-space:nowrap">COLOSTRUM REGENERATION FACIAL</div>'
             '<div style="display:flex;align-items:flex-end;gap:22px;margin-top:6px">'
             '<div class="serif emer" style="font-size:176px;font-weight:900;line-height:1;letter-spacing:-.03em;text-shadow:0 2px 0 #fff,0 6px 10px rgba(60,40,10,.25)">£79</div>'
             '<div style="padding-bottom:30px"><div class="serif" style="font-size:40px;color:#8b7d6b;text-decoration:line-through;text-decoration-color:#a8323e;text-decoration-thickness:3px">£110</div>'
             '<span class="gpill" style="font-size:21px;margin-top:8px;white-space:nowrap">SAVE £31</span></div></div></div>')
    html += ('<div class="z serif top" style="left:722px;width:256px;top:1148px;text-align:center;font-size:19px;font-weight:800;letter-spacing:.2em;color:#10322a">'
             'UNTIL 23:59</div>')
    html += '<div class="z top" style="right:44px;top:1310px;font-size:17px;letter-spacing:.32em;font-weight:700;color:#e9cd95">SWIPE ›</div>'
    page(N + '1', svg, html)

ICON = {
 'lacto': '<path d="M0,-26 L22,-16 V2 C22,18 10,26 0,30 C-10,26 -22,18 -22,2 V-16Z"/><path d="M-9,2 L-2,9 L11,-6"/>',
 'immuno': '<path d="M0,-26 V4 M0,4 L-18,24 M0,4 L18,24 M0,-6 L-14,-22 M0,-6 L14,-22"/><circle cx="-18" cy="24" r="4"/><circle cx="18" cy="24" r="4"/>',
 'pept': '<circle cx="-18" cy="10" r="7"/><circle cx="0" cy="-8" r="7"/><circle cx="18" cy="10" r="7"/><path d="M-13,5 L-5,-3 M5,-3 L13,5"/><circle cx="0" cy="26" r="5"/><path d="M-13,15 L-4,22 M13,15 L4,22"/>',
 'growth': '<path d="M0,28 V-6"/><path d="M0,-6 C-4,-22 -18,-26 -26,-24 C-24,-12 -14,-4 0,-6Z"/><path d="M0,4 C6,-12 20,-14 26,-12 C22,0 12,6 0,4Z"/>',
}
def medal(cx, cy, key, r=66):
    return (f'<g filter="url(#sh)"><circle cx="{cx}" cy="{cy}" r="{r}" fill="url(#coin2)"/></g>'
            f'<circle cx="{cx}" cy="{cy}" r="{r*.84}" fill="#0f3a2b" stroke="#6b4416" stroke-width="2"/>'
            f'<circle cx="{cx}" cy="{cy}" r="{r*.76}" fill="none" stroke="#d9b273" stroke-opacity=".45" stroke-width="1.5"/>'
            f'<g transform="translate({cx},{cy}) scale({r/62:.2f})" fill="none" stroke="#f0d197" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">{ICON[key]}</g>')

def s2():
    rng = random.Random(21)
    svg = bokeh(rng, 16, (0, 0, 1080, 1000), '#ffd58a', (10, 40), (.12, .35))
    svg += corner(random.Random(22), 'l', 250) + hang([(60, 40, 90, 22, 'gold'), (150, 30, 50, 15, 'pearl')])
    a, b = title('the secret of', 'COLOSTRUM', 140, 'NATURE’S FIRST NOURISHMENT'); svg += a
    # central drop
    cx, cy = 540, 760
    svg += f'<ellipse cx="{cx}" cy="{cy+20}" rx="190" ry="200" fill="#ffd58a" opacity=".45" filter="url(#glow)"/>'
    drop = f'M{cx},{cy-175} C{cx+70},{cy-80} {cx+125},{cy-10} {cx+125},{cy+55} A125,125 0 0 1 {cx-125},{cy+55} C{cx-125},{cy-10} {cx-70},{cy-80} {cx},{cy-175}Z'
    svg += f'<g filter="url(#sh)"><path d="{drop}" fill="url(#milk)" stroke="url(#gV)" stroke-width="6"/></g>'
    svg += f'<path d="M{cx-60},{cy+20} C{cx-62},{cy-20} {cx-40},{cy-60} {cx-20},{cy-90}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".8"/>'
    pos = [(205, 620, 'lacto'), (875, 620, 'immuno'), (205, 905, 'pept'), (875, 905, 'growth')]
    for x, y, k in pos:
        svg += f'<path d="M{x + (75 if x < 540 else -75)},{y} Q{(x+cx)/2},{y} {cx + (-110 if x < 540 else 110)},{cy + (y-760)*.35}" fill="none" stroke="#c49a5a" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round"/>'
        svg += medal(x, y, k, 66)
    svg += satin(1150)
    g1, g2 = gold_strip(1236, '£79 INSTEAD OF £110 · UNTIL MIDNIGHT')
    svg += g1 + dust(rng, 60, (0, 380, 1080, 1140)) + grain()
    html = logo(36, 230) + b + g2
    html += (f'<div class="z top" style="left:{cx-120}px;width:240px;top:{cy+10}px;text-align:center">'
             '<div class="serif emer" style="font-size:30px;font-weight:800;letter-spacing:.06em">COLOSTRUM</div>'
             '<div class="corm" style="font-size:22px;font-style:italic;color:#7a5a2c;font-weight:600">bioactive proteins</div></div>')
    txt = {'lacto': ('Lactoferrin', 'calms &amp; keeps blemish<br>bacteria in check'), 'immuno': ('Immunoglobulins', 'support the skin’s<br>natural defences'),
           'pept': ('Peptides', 'softness, smoothness<br>&amp; elasticity'), 'growth': ('Growth factors', 'support repair<br>&amp; cell renewal')}
    for x, y, k in pos:
        t, d = txt[k]
        html += (f'<div class="z" style="left:{x-150}px;width:300px;top:{y+76}px;text-align:center">'
                 f'<div class="serif emer" style="font-size:30px;font-weight:800">{t}</div>'
                 f'<div class="corm" style="font-size:25px;font-style:italic;color:#4d5b53;line-height:1.1;font-weight:600">{d}</div></div>')
    page(N + '2', svg, html)

def s3():
    rng = random.Random(31)
    svg = bokeh(rng, 14, (500, 0, 1080, 900), '#ffd58a', (10, 40), (.12, .35))
    svg += corner(random.Random(32), 'r', 250) + hang([(1020, 40, 90, 22, 'gold'), (930, 30, 50, 15, 'wine')])
    a, b = title('made for', 'YOUR SKIN', 140, 'WHO IS COLOSTRELLE FOR?'); svg += a
    # arch photo frame
    ax, ay, aw, ah = 60, 470, 380, 640
    svg += f'<g filter="url(#sh)"><path d="M{ax},{ay+ah} V{ay+aw/2} A{aw/2},{aw/2} 0 0 1 {ax+aw},{ay+aw/2} V{ay+ah}Z" fill="url(#gV)"/></g>'
    svg += satin(1175)
    g1, g2 = gold_strip(1240, 'BOOK BEFORE MIDNIGHT · “ADVENT 14”')
    svg += g1 + dust(rng, 50, (0, 380, 1080, 1160)) + grain()
    html = logo(36, 230) + b + g2
    i = 10
    html += (f'<div class="z ph" style="left:{ax+i}px;top:{ay+i}px;width:{aw-2*i}px;height:{ah-2*i}px;border-radius:{aw/2-i}px {aw/2-i}px 0 0;'
             'background-size:auto 105%;background-position:44% 40%;z-index:3"></div>')
    who = [('Dry &amp; tight', 'skin that never feels comfortable'), ('Sensitive', 'reactive skin &amp; visible redness'),
           ('Weakened barrier', 'from cold, wind &amp; central heating'), ('Recovering', 'after acids, retinoids or stronger treatments'),
           ('Glow seekers', 'who want radiance without irritation')]
    rows = ''.join('<div style="display:flex;gap:18px;align-items:flex-start;margin-bottom:30px">'
                   '<div style="flex:none;width:40px;height:40px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3d0,#d9ab62 50%,#8f5f24);'
                   'box-shadow:0 3px 6px rgba(80,50,10,.35);display:flex;align-items:center;justify-content:center;color:#0f3a2b;font-weight:900;font-size:22px">✓</div>'
                   f'<div><div class="serif emer" style="font-size:37px;font-weight:800;line-height:1.05">{t}</div>'
                   f'<div class="corm" style="font-size:30px;font-style:italic;color:#4d5b53;font-weight:600;line-height:1.1">{d}</div></div></div>' for t, d in who)
    html += (f'<div class="z" style="left:480px;right:50px;top:470px">{rows}'
             '<div class="script" style="font-size:60px;line-height:1.05;margin-top:4px;color:#9b6a2a;text-shadow:0 1px 0 #fff">First we rebuild,<br>then we glow.</div></div>')
    html += ('<div class="z corm" style="left:60px;right:60px;top:1143px;text-align:center;font-size:22px;font-style:italic;color:#6b6a5e;font-weight:600">'
             'Not suitable with a diagnosed milk protein allergy · lactose intolerance alone is fine</div>')
    page(N + '3', svg, html)

def s4():
    rng = random.Random(41)
    svg = bokeh(rng, 16, (0, 0, 1080, 900), '#ffd58a', (10, 40), (.12, .35))
    svg += corner(random.Random(42), 'l', 240) + corner(random.Random(43), 'r', 240)
    a, b = title('the', 'RESULTS', 140, 'MEASURED, NOT JUST FELT', bw=600); svg += a
    # before / after bars
    bx, base = 640, 880
    for i, (v, lab, fill) in enumerate([(23, 'BEFORE', '#d8cbb4'), (54, 'AFTER', 'url(#gV)')]):
        x = bx + i * 160; hgt = v * 7.2
        svg += f'<g filter="url(#sh)"><rect x="{x}" y="{base-hgt}" width="110" height="{hgt}" rx="14" fill="{fill}"/></g>'
    svg += f'<line x1="{bx-20}" y1="{base}" x2="{bx+290}" y2="{base}" stroke="#8f5f24" stroke-width="2"/>'
    svg += satin(1000)
    for i, (v, l) in enumerate([('+47%', 'HYDRATION'), ('−28%', 'WATER LOSS'), ('−32%', 'ROUGHNESS'), ('−24%', 'REDNESS')]):
        svg += medal(165 + i * 250, 1130, 'lacto', 0) if False else ''
    g1, g2 = gold_strip(1252, '£79 · ONLY UNTIL MIDNIGHT', h=76)
    svg += g1 + dust(rng, 50, (0, 380, 1080, 990)) + grain()
    html = logo(36, 230) + b + g2
    html += ('<div class="z" style="left:70px;top:470px;width:520px;text-align:left">'
             '<span class="gpill" style="font-size:20px">AFTER 6 WEEKLY TREATMENTS</span>'
             '<div class="serif gold emb" style="font-size:186px;font-weight:900;line-height:1;letter-spacing:-.04em;margin-top:18px">+135%</div>'
             '<div class="serif emer" style="font-size:36px;font-weight:800;margin-top:4px">skin hydration</div>'
             '<div class="corm" style="font-size:28px;font-style:italic;color:#4d5b53;font-weight:600">corneometry · client aged 42</div></div>')
    for i, (v, lab) in enumerate([(23, 'BEFORE'), (54, 'AFTER')]):
        x = 640 + i * 160; hgt = v * 7.2
        html += (f'<div class="z serif" style="left:{x}px;width:110px;top:{880-hgt-50:.0f}px;text-align:center;font-size:36px;font-weight:800;color:{"#8b7d6b" if i==0 else "#0f3a2b"}">{v}</div>'
                 f'<div class="z" style="left:{x-20}px;width:150px;top:895px;text-align:center;font-size:17px;letter-spacing:.24em;font-weight:700;color:#7a5a2c">{lab}</div>')
    html += '<div class="z" style="left:0;right:0;top:955px;text-align:center;font-size:14px;letter-spacing:.18em;color:#8b7d6b">MANUFACTURER DATA · THÉO MARVÉE PROFESSIONAL</div>'
    html += '<div class="z top" style="left:0;right:0;top:1052px;text-align:center;font-size:18px;letter-spacing:.32em;font-weight:700;color:#e9cd95">28 DAYS OF HOME CARE</div>'
    for i, (v, l) in enumerate([('+47%', 'hydration'), ('−28%', 'water loss'), ('−32%', 'roughness'), ('−24%', 'redness')]):
        cx = 165 + i * 250
        html += (f'<div class="z top" style="left:{cx-115}px;width:230px;top:1088px;text-align:center">'
                 f'<div class="serif gold embd" style="font-size:66px;font-weight:900;line-height:1">{v}</div>'
                 f'<div style="font-size:18px;letter-spacing:.2em;font-weight:600;color:#f3e6cc;margin-top:8px">{l.upper()}</div></div>')
    page(N + '4', svg, html)

def s5():
    rng = random.Random(51)
    bg = ('<div class="z ph" style="z-index:0;left:0;top:0;width:1080px;height:1350px;background-size:auto 1350px;background-position:48% 50%;filter:blur(3px) brightness(.55)"></div>'
          '<div class="z" style="z-index:0;inset:0;background:linear-gradient(180deg,rgba(6,28,21,.55),rgba(6,28,21,.88) 55%,rgba(4,18,13,.97))"></div><!--BG-->')
    svg = bokeh(rng, 30, (0, 0, 1080, 1350), '#ffcf85', (8, 36), (.12, .45))
    svg += corner(random.Random(52), 'l', 320) + corner(random.Random(53), 'r', 320)
    svg += hang([(70, 60, 120, 26, 'gold'), (175, 40, 70, 18, 'pearl'), (1010, 60, 120, 26, 'gold'), (905, 40, 70, 18, 'wine')])
    svg += f'<circle cx="540" cy="520" r="240" fill="#f3c77c" opacity=".35" filter="url(#big)"/>'
    svg += clock(540, 520, 200)
    g1, g2 = gold_strip(1236, 'BOOK TONIGHT · ENJOY UNTIL 31 JAN 2027')
    svg += g1 + dust(rng, 80, (0, 0, 1080, 1350), '#f3d08f')
    html = bg + logo(42, 260, dark=True) + g2
    html += ('<div class="z script gold top" style="left:0;right:0;top:735px;text-align:center;font-size:120px;line-height:1;'
             'filter:drop-shadow(0 4px 6px rgba(0,0,0,.6))">Last call</div>'
             '<div class="z serif" style="left:0;right:0;top:845px;text-align:center;font-size:86px;font-weight:900;color:#fdf6e8;letter-spacing:.03em;'
             'text-shadow:0 4px 14px rgba(0,0,0,.6)">ENDS AT MIDNIGHT</div>'
             '<div class="z" style="left:0;right:0;top:965px;text-align:center;display:flex;justify-content:center;align-items:center;gap:26px">'
             '<span class="serif" style="font-size:40px;color:#b9ab93;text-decoration:line-through;text-decoration-color:#c4505c;text-decoration-thickness:3px">£110</span>'
             '<span class="serif gold embd" style="font-size:96px;font-weight:900;line-height:1">£79</span>'
             '<span class="corm" style="font-size:34px;font-style:italic;color:#f0d9a8;font-weight:600">Colostrelle · Door 14</span></div>'
             '<div class="z" style="left:0;right:0;top:1100px;text-align:center"><span class="cta">SEND “ADVENT 14”</span></div>')
    page(N + '5', svg, html, 'dark')

if __name__ == '__main__':
    for f in (s1, s2, s3, s4, s5): f()
