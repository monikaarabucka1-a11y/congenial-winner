"""Elysium Advent Calendar 2026 graphics.
python3 build.py  -> writes html/*.html ; node render.js -> PNGs in ../grafiki
"""
import math, random, pathlib, html
D = pathlib.Path(__file__).parent
OUT = D / 'html'; OUT.mkdir(exist_ok=True)

GREENS = ['#0d2a1f', '#123526', '#174130', '#1c4a37', '#0f3023', '#21543f']
GOLDN = ['#d9b277', '#f1d49e', '#b8874a']

# ---------------------------------------------------------------- SVG helpers
DEFS = """
<defs>
 <radialGradient id="bGold" cx="35%" cy="30%" r="75%">
  <stop offset="0" stop-color="#fffaf0"/><stop offset=".12" stop-color="#fbe6b8"/>
  <stop offset=".45" stop-color="#d8a861"/><stop offset=".8" stop-color="#8a5a26"/><stop offset="1" stop-color="#3d250e"/></radialGradient>
 <radialGradient id="bEm" cx="35%" cy="30%" r="75%">
  <stop offset="0" stop-color="#9fe0c3"/><stop offset=".15" stop-color="#3f9874"/>
  <stop offset=".55" stop-color="#0f4a34"/><stop offset="1" stop-color="#03140d"/></radialGradient>
 <radialGradient id="bPearl" cx="35%" cy="30%" r="75%">
  <stop offset="0" stop-color="#ffffff"/><stop offset=".3" stop-color="#f6ecdc"/>
  <stop offset=".75" stop-color="#c9b393"/><stop offset="1" stop-color="#6e5a40"/></radialGradient>
 <radialGradient id="bWine" cx="35%" cy="30%" r="75%">
  <stop offset="0" stop-color="#f2a7a7"/><stop offset=".15" stop-color="#a8323e"/>
  <stop offset=".6" stop-color="#5a0f1b"/><stop offset="1" stop-color="#1c0306"/></radialGradient>
 <linearGradient id="gFoil" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#fbe9c4"/><stop offset=".35" stop-color="#e2b77e"/>
  <stop offset=".6" stop-color="#b9864a"/><stop offset="1" stop-color="#f3d39e"/></linearGradient>
 <linearGradient id="gFoilH" x1="0" y1="0" x2="1" y2="0">
  <stop offset="0" stop-color="#9a6a33"/><stop offset=".3" stop-color="#f6dcae"/>
  <stop offset=".55" stop-color="#c9955a"/><stop offset=".8" stop-color="#fbe9c4"/><stop offset="1" stop-color="#9a6a33"/></linearGradient>
 <linearGradient id="gCap" x1="0" y1="0" x2="1" y2="0">
  <stop offset="0" stop-color="#6b4518"/><stop offset=".4" stop-color="#f6dcae"/><stop offset=".7" stop-color="#c9955a"/><stop offset="1" stop-color="#5a3a14"/></linearGradient>
 <linearGradient id="gLeaf" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="#1d4d39"/><stop offset=".5" stop-color="#0f3324"/><stop offset="1" stop-color="#071a12"/></linearGradient>
 <radialGradient id="gGlow" cx="50%" cy="45%" r="60%">
  <stop offset="0" stop-color="#fff1d0"/><stop offset=".25" stop-color="#f3cf8e"/>
  <stop offset=".6" stop-color="#9a6630"/><stop offset="1" stop-color="#2a1a0c"/></radialGradient>
 <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
 <filter id="big" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="45"/></filter>
 <filter id="soft2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter>
 <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#000" flood-opacity=".7"/></filter>
</defs>"""

def star_path(cx, cy, R, r, n=5, rot=-90):
    pts = []
    for i in range(2 * n):
        a = math.radians(rot + i * 180 / n)
        rr = R if i % 2 == 0 else r
        pts.append(f'{cx + rr * math.cos(a):.1f},{cy + rr * math.sin(a):.1f}')
    return 'M' + ' L'.join(pts) + 'Z'

def sparkle(cx, cy, s, op=1):
    p = (f'M{cx},{cy-s} Q{cx+s*.12},{cy-s*.12} {cx+s},{cy} Q{cx+s*.12},{cy+s*.12} {cx},{cy+s} '
         f'Q{cx-s*.12},{cy+s*.12} {cx-s},{cy} Q{cx-s*.12},{cy-s*.12} {cx},{cy-s}Z')
    return (f'<circle cx="{cx}" cy="{cy}" r="{s*.9}" fill="#ffdca0" opacity="{.25*op}" filter="url(#soft)"/>'
            f'<path d="{p}" fill="#fff4dc" opacity="{op}"/>')

def bauble(x, y0, L, r, kind='gold'):
    """string from (x,y0) of length L, bauble radius r hanging below."""
    cy = y0 + L + r * 0.18 + r
    s = (f'<line x1="{x}" y1="{y0}" x2="{x}" y2="{y0+L}" stroke="#c9955a" stroke-width="1.5" opacity=".85"/>')
    if kind == 'star':
        s += f'<g filter="url(#shadow)"><path d="{star_path(x, y0+L+r, r, r*.45)}" fill="url(#bGold)" stroke="#f6dcae" stroke-width="1"/></g>'
        s += f'<path d="{star_path(x, y0+L+r, r*.55, r*.25)}" fill="#fff3d6" opacity=".35"/>'
        return s
    if kind == 'drop':
        # teardrop finial
        h = r * 2.6
        top = y0 + L + r * .3
        d = (f'M{x},{top} C{x+r*1.1},{top+h*.35} {x+r},{top+h*.7} {x},{top+h} '
             f'C{x-r},{top+h*.7} {x-r*1.1},{top+h*.35} {x},{top}Z')
        s += f'<rect x="{x-r*.28}" y="{y0+L}" width="{r*.56}" height="{r*.4}" rx="2" fill="url(#gCap)"/>'
        s += f'<g filter="url(#shadow)"><path d="{d}" fill="url(#bGold)"/></g>'
        s += f'<ellipse cx="{x-r*.32}" cy="{top+h*.42}" rx="{r*.16}" ry="{r*.5}" fill="#fff" opacity=".55" filter="url(#soft2)"/>'
        return s
    fill = {'gold': 'bGold', 'em': 'bEm', 'pearl': 'bPearl', 'wine': 'bWine'}[kind]
    capw, caph = r * .5, r * .32
    s += f'<circle cx="{x}" cy="{y0+L-2}" r="{max(3, r*.09)}" fill="none" stroke="#d8ad74" stroke-width="1.5"/>'
    s += f'<g filter="url(#shadow)"><circle cx="{x}" cy="{cy}" r="{r}" fill="url(#{fill})"/></g>'
    if kind == 'em' or kind == 'wine':
        # thin gold decorative band
        s += (f'<ellipse cx="{x}" cy="{cy}" rx="{r*.995}" ry="{r*.22}" fill="none" stroke="url(#gFoilH)" stroke-width="{max(1.2, r*.05)}" opacity=".9"/>'
              f'<ellipse cx="{x}" cy="{cy + r*.06}" rx="{r*.97}" ry="{r*.26}" fill="none" stroke="#f6dcae" stroke-width=".8" opacity=".5"/>')
    s += f'<ellipse cx="{x-r*.35}" cy="{cy-r*.4}" rx="{r*.28}" ry="{r*.18}" fill="#fff" opacity=".75" transform="rotate(-35 {x-r*.35} {cy-r*.4})" filter="url(#soft2)"/>'
    s += f'<circle cx="{x-r*.42}" cy="{cy-r*.45}" r="{r*.07}" fill="#fff"/>'
    s += f'<path d="M{x-r*.75},{cy+r*.35} A{r*.82},{r*.82} 0 0 0 {x+r*.55},{cy+r*.6}" stroke="#fff" stroke-opacity=".18" stroke-width="{r*.06}" fill="none"/>'
    s += f'<rect x="{x-capw/2}" y="{y0+L}" width="{capw}" height="{caph}" rx="{caph*.25}" fill="url(#gCap)"/>'
    s += f'<rect x="{x-capw/2}" y="{y0+L+caph*.7}" width="{capw}" height="{caph*.18}" fill="#5a3a14" opacity=".6"/>'
    return s

def branch(rng, x, y, ang, length, scale=1.0):
    """pine sprig: stem + needles. returns svg string."""
    out = []
    ca, sa = math.cos(ang), math.sin(ang)
    ex, ey = x + ca * length, y + sa * length
    bend = rng.uniform(-.15, .15)
    out.append(f'<path d="M{x:.1f},{y:.1f} Q{(x+ex)/2 - sa*length*bend:.1f},{(y+ey)/2 + ca*length*bend:.1f} {ex:.1f},{ey:.1f}" stroke="#2b1d10" stroke-width="{2.2*scale:.1f}" fill="none"/>')
    n = int(length / (3.6 * scale))
    for i in range(n):
        t = i / n
        px = x + ca * length * t - sa * length * bend * 4 * t * (1 - t)
        py = y + sa * length * t + ca * length * bend * 4 * t * (1 - t)
        nl = (12 + 10 * math.sin(math.pi * min(1, t * 1.3))) * scale * rng.uniform(.85, 1.15)
        for side in (-1, 1):
            a2 = ang + side * math.radians(rng.uniform(38, 62))
            col = rng.choice(GOLDN) if rng.random() < .025 else rng.choice(GREENS)
            out.append(f'<line x1="{px:.1f}" y1="{py:.1f}" x2="{px + math.cos(a2)*nl:.1f}" y2="{py + math.sin(a2)*nl:.1f}" stroke="{col}" stroke-width="{2.1*scale:.1f}" stroke-linecap="round"/>')
    return ''.join(out)

def garland_along(rng, pts, density=1.0, scale=1.0, lights=True, spread=1.0):
    """pts: list of (x,y,normal_angle). Builds sprigs along a path."""
    back, front, lit = [], [], []
    for i, (x, y, na) in enumerate(pts):
        for k in range(int(3 * density)):
            a = na + rng.uniform(-1.4, 1.4) * spread
            L = rng.uniform(55, 105) * scale
            ox, oy = x + rng.uniform(-10, 10), y + rng.uniform(-10, 10)
            (back if k < 2 else front).append(branch(rng, ox, oy, a, L, scale))
        if lights and i % 2 == 0:
            lx, ly = x + rng.uniform(-30, 30) * scale, y + rng.uniform(-30, 30) * scale
            rr = rng.uniform(2.5, 4) * scale
            lit.append(f'<circle cx="{lx:.1f}" cy="{ly:.1f}" r="{rr*5:.1f}" fill="#ffcf7a" opacity=".22" filter="url(#soft)"/>'
                       f'<circle cx="{lx:.1f}" cy="{ly:.1f}" r="{rr:.1f}" fill="#fff3d0"/>')
    # dim the back layer
    return (f'<g opacity=".75">{"".join(back)}</g><g>{"".join(front)}</g><g>{"".join(lit)}</g>')

def swag_points(x0, x1, ytop, sag, step=26):
    pts = []
    n = int((x1 - x0) / step)
    for i in range(n + 1):
        t = i / n
        x = x0 + (x1 - x0) * t
        y = ytop + sag * (1 - (2 * t - 1) ** 2)
        dy = sag * (-4 * (2 * t - 1)) / (x1 - x0)
        na = math.atan2(1, -dy) if False else math.pi / 2 + math.atan(dy)
        pts.append((x, y, na))
    return pts

def dust(rng, W, H, n, area=None):
    s = []
    for _ in range(n):
        x, y = rng.uniform(0, W), rng.uniform(0, H)
        r = rng.choice([1, 1, 1.4, 1.8, 2.4])
        s.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r}" fill="#ffe2ad" opacity="{rng.uniform(.25,.85):.2f}"/>')
    for _ in range(n // 8):
        x, y = rng.uniform(0, W), rng.uniform(0, H)
        r = rng.uniform(14, 46)
        s.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.0f}" fill="#e9b96e" opacity="{rng.uniform(.04,.12):.2f}" filter="url(#soft)"/>')
    return ''.join(s)

# ---------------------------------------------------------------- CSS
FONTS = ('<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600'
         '&family=Montserrat:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,500&display=swap" rel="stylesheet">')
CSS = """
*{margin:0;padding:0;box-sizing:border-box}
body{background:#050605}
.cv{position:relative;overflow:hidden;font-family:Montserrat,sans-serif;color:#efe6da;
 background:
  radial-gradient(ellipse 60% 38% at 50% 42%, rgba(196,140,70,.20), transparent 70%),
  radial-gradient(ellipse 90% 60% at 50% 40%, #10271d 0%, #0a1712 40%, #060a08 75%, #040504 100%)}
.cv::after{content:"";position:absolute;inset:0;pointer-events:none;
 background:radial-gradient(ellipse 75% 70% at 50% 50%, transparent 55%, rgba(0,0,0,.55) 100%)}
.layer{position:absolute;left:0;top:0}
.frame{position:absolute;inset:26px;border:1.5px solid rgba(216,173,116,.45);border-radius:6px;z-index:5;pointer-events:none}
.frame::before{content:"";position:absolute;inset:9px;border:1px solid rgba(216,173,116,.18);border-radius:4px}
.foil{background:linear-gradient(178deg,#fff1d2 0%,#f1cf96 28%,#c99456 52%,#a8763c 64%,#f3d7a4 86%,#d9ab6a 100%);
 -webkit-background-clip:text;background-clip:text;color:transparent}
.logo{position:absolute;left:50%;transform:translateX(-50%);z-index:6}
.logo img{width:100%;display:block;filter:drop-shadow(0 4px 14px rgba(0,0,0,.8))}
.kick{position:absolute;left:0;right:0;text-align:center;font-weight:600;letter-spacing:.42em;color:#d8ad74;z-index:6;padding-left:.42em}
.orn{display:flex;align-items:center;justify-content:center;gap:18px;color:#f1d49e}
.orn span{height:1px;width:150px;background:linear-gradient(90deg,transparent,#d8ad74)}
.orn span:last-child{background:linear-gradient(270deg,transparent,#d8ad74)}
.z{position:absolute;z-index:6}
.serif{font-family:'Playfair Display',serif}
.corm{font-family:'Cormorant Garamond',serif}
.pill{display:inline-block;padding:20px 52px;border-radius:60px;
 background:linear-gradient(180deg,#f8e2b5 0%,#e0b375 45%,#c48d4f 100%);color:#1a120b;font-weight:700;
 letter-spacing:.26em;font-size:25px;box-shadow:0 10px 30px rgba(201,149,90,.35), inset 0 1px 0 rgba(255,255,255,.6)}
"""

def page(name, W, H, body):
    (OUT / f'{name}.html').write_text(
        f'<!doctype html><html><head><meta charset="utf-8">{FONTS}<style>{CSS}'
        f'html,body{{width:{W}px;height:{H}px}}.cv{{width:{W}px;height:{H}px}}</style></head>'
        f'<body><div class="cv">{body}</div></body></html>')

# ---------------------------------------------------------------- door tile (announcement grid)
def door_tile(x, y, w, h, num, glow=False):
    r = w / 2
    p = f'M{x},{y+h} L{x},{y+r} A{r},{r} 0 0 1 {x+w},{y+r} L{x+w},{y+h}Z'
    i = 7
    pi = f'M{x+i},{y+h-i} L{x+i},{y+r} A{r-i},{r-i} 0 0 1 {x+w-i},{y+r} L{x+w-i},{y+h-i}Z'
    s = ''
    if glow:
        s += f'<path d="{p}" fill="#ffcf85" opacity=".9" filter="url(#soft)"/><path d="{p}" fill="#ffd89a" opacity=".35" filter="url(#big)"/>'
    s += f'<g filter="url(#shadow)"><path d="{p}" fill="url(#gLeaf)"/></g>'
    s += f'<path d="{p}" fill="none" stroke="url(#gFoil)" stroke-width="2.4"/>'
    s += f'<path d="{pi}" fill="none" stroke="#d8ad74" stroke-opacity=".45" stroke-width="1"/>'
    return s

# ---------------------------------------------------------------- ANNOUNCEMENT
def announcement(name, W, H, story=False):
    rng = random.Random(7)
    sv = [f'<svg class="layer" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{DEFS}', dust(rng, W, H, 160)]
    # top garland swag
    top = 150 if story else 0
    sw = (W + 120) / 2
    sv.append(garland_along(rng, swag_points(-60, W / 2, top - 15, 110) + swag_points(W / 2, W + 60, top - 15, 110), density=1.25, scale=1.0))
    # hanging baubles from garland
    hang = [(150, 40, 26, 'pearl'), (240, 70, 32, 'gold'), (330, 30, 22, 'em'), (750, 30, 22, 'em'),
            (840, 70, 32, 'gold'), (930, 40, 26, 'pearl'),             (60, 60, 18, 'wine'), (1020, 60, 18, 'wine')]
    for x, L, r, k in hang:
        if x < W / 2: t = (x + 60) / (W / 2 + 60)
        else: t = (x - W / 2) / (W / 2 + 60)
        y0 = top - 15 + 110 * (1 - (2 * t - 1) ** 2) + 14
        sv.append(bauble(x, y0, L, r, k))
    # door grid
    cols, rows = 6, 4
    if story:
        dw, dh, gx, gy, gy0 = 128, 160, 24, 24, 860
    else:
        dw, dh, gx, gy, gy0 = 100, 118, 20, 16, 528
    gw = cols * dw + (cols - 1) * gx
    gx0 = (W - gw) / 2
    order = [13, 7, 21, 2, 18, 10, 4, 24, 11, 16, 1, 22, 19, 6, 14, 9, 23, 3, 8, 20, 5, 15, 12, 17]
    nums = []
    for i, n in enumerate(order):
        c, rr = i % cols, i // cols
        x, y = gx0 + c * (dw + gx), gy0 + rr * (dh + gy)
        sv.append(door_tile(x, y, dw, dh, n, glow=(n == 1)))
        nums.append((x + dw / 2, y + dh * .63, n))
    # corner sparkles
    for cx, cy, s in [(110, H - 120, 12), (W - 115, H - 135, 15), (W / 2 + 330, gy0 - 40, 10), (W / 2 - 340, gy0 - 30, 12)]:
        sv.append(sparkle(cx, cy, s))
    sv.append('</svg>')
    body = ''.join(sv) + '<div class="frame"></div>'
    # numerals as HTML (better font rendering)
    fs = 66 if story else 50
    for x, y, n in nums:
        extra = ';text-shadow:0 0 18px rgba(255,214,150,.65)' if n == 1 else ''
        body += (f'<div class="z serif foil" style="left:{x-60}px;width:120px;top:{y - fs*.62}px;text-align:center;'
                 f'font-size:{fs}px;font-style:italic;font-weight:400;line-height:1{extra}">{n}</div>')
    if story:
        body += f'<div class="logo" style="top:330px;width:330px"><img src="../logo.png"></div>'
        body += '<div class="kick" style="top:470px;font-size:22px">THE ELYSIUM</div>'
        body += ('<div class="z serif foil" style="left:0;right:0;top:505px;text-align:center;font-size:128px;font-style:italic;'
                 'line-height:1.02;font-weight:400">Advent<br>Calendar</div>')
        body += ('<div class="z" style="left:0;right:0;top:800px;text-align:center;font-size:25px;letter-spacing:.3em;color:#efe2cc;padding-left:.3em">'
                 '24 DAYS · 24 OFFERS</div>')
        yb = gy0 + rows * dh + (rows - 1) * gy + 45
        body += (f'<div class="z" style="left:0;right:0;top:{yb}px;text-align:center">'
                 '<div class="corm" style="font-size:44px;font-style:italic;color:#f3e3c6">Each door opens for 24 hours only</div>'
                 '<div style="margin-top:30px"><span class="pill">OPENS 1 DECEMBER</span></div></div>')
    else:
        body += f'<div class="logo" style="top:146px;width:290px"><img src="../logo.png"></div>'
        body += '<div class="kick" style="top:252px;font-size:22px;color:#f1d49e">STARTS TOMORROW</div>'
        body += ('<div class="z serif foil" style="left:0;right:0;top:282px;text-align:center;font-size:112px;font-style:italic;'
                 'line-height:1;font-weight:400">Advent Calendar</div>')
        body += ('<div class="z" style="left:0;right:0;top:418px;text-align:center"><div class="orn"><span></span>✦<span></span></div></div>')
        body += ('<div class="z" style="left:0;right:0;top:455px;text-align:center;font-size:23px;letter-spacing:.3em;color:#efe2cc;padding-left:.3em">'
                 '24 DAYS · 24 EXCLUSIVE OFFERS</div>')
        yb = gy0 + rows * dh + (rows - 1) * gy + 30
        body += (f'<div class="z" style="left:90px;right:90px;top:{yb}px;display:flex;justify-content:center;gap:0;'
                 'border-top:1px solid rgba(216,173,116,.45);border-bottom:1px solid rgba(216,173,116,.45);padding:18px 0">'
                 '<div style="flex:1;text-align:center;border-right:1px solid rgba(216,173,116,.35)">'
                 '<div style="font-size:16px;letter-spacing:.3em;color:#d8ad74;font-weight:600">BOOK</div>'
                 '<div class="corm" style="font-size:31px;font-style:italic;color:#f3e3c6;margin-top:4px">on the day the door opens</div></div>'
                 '<div style="flex:1;text-align:center">'
                 '<div style="font-size:16px;letter-spacing:.3em;color:#d8ad74;font-weight:600">ENJOY</div>'
                 '<div class="corm" style="font-size:31px;font-style:italic;color:#f3e3c6;margin-top:4px">any time until 31 January</div></div></div>')
        body += (f'<div class="z" style="left:0;right:0;top:{yb+138}px;text-align:center">'
                 '<span class="pill" style="font-size:22px;padding:17px 44px">FIRST DOOR OPENS 1 DECEMBER</span></div>')
    page(name, W, H, body)

# ---------------------------------------------------------------- DAILY DOOR STORY
DAYS = ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Monday']  # 1 Dec 2026 = Tuesday
OFFERS = {
 1: ('Every Classic Facial', '17 facials, from Champanique to Glass Skin', '−20%', None, None, 'from £64'),
 2: ('Exosensial', 'Exosome facial for renewed, radiant skin', '£110', '£140', 'strike', None),
 3: ('Microneedling', 'Smoother texture &amp; refined pores before Christmas', '£75', '£95', 'strike', None),
 4: ('Gift Voucher Bonus', 'Buy a £100 gift voucher, get £120 to spend', '£120', '£100', 'pay', 'Valid for 6 months'),
 5: ('Diamond Radiance Peel<br>for Two', 'Bring your bestie, treat together or separately', '£100', '£140', 'strike', '£50 per person'),
 6: ('St Nicholas Surprise', 'Free Eye Radiance with any treatment from £80', 'FREE', '£75', 'worth', 'First 6 bookings only'),
 7: ('Party Hands', 'Hand Anti-Ageing Therapy', '£49', '£70', 'strike', 'With mesotherapy £75'),
 8: ('RF Firming Lift', 'Needle-free lifting with zero downtime', '£69', '£90', 'strike', None),
 9: ('Hydrogen Pure Glow<br>+ Eye Radiance', 'Deep cleanse, hydration &amp; brighter eyes in one visit', '£99', '£150', 'worth', None),
 10: ('Russian Lips', 'Defined, lifted lips for the festive season', '£125', '£150', 'strike', 'Only 4 spots'),
 11: ('Riviena Luminous Oxygen', '3-in-1: exfoliate, oxygenate &amp; infuse', '£80', '£120', 'strike', None),
 12: ('Scalp Treatments', 'Folli-Force · PureKio Scalp', '£75', '£95', 'strike', 'PRP Scalp from £160'),
 13: ('RF Microneedling<br>Course of 3', 'Your new skin for 2027', '£390', '£540', 'strike', 'Save £150'),
 14: ('Colostrelle', 'Colostrum facial to repair &amp; nourish winter skin', '£79', '£110', 'strike', None),
 15: ('OxiVelour +<br>VivaLumix Glow', 'Oxygen infusion &amp; light for luminous skin', '£99', '£140', 'strike', None),
 16: ('Exosensial', 'Exosome facial for renewed, radiant skin', '£100', '£140', 'strike', None),
 17: ('Vampire Lift', 'Face &amp; neck for the price of face', '£200', '£250', 'strike', None),
 18: ('Riviena + RF Lift', 'Luminous oxygen meets radio-frequency lift', '£99', '£150', 'strike', None),
 19: ('The Glow Duo', 'Hydrogen Pure Glow + PorCerAmid', '£115', '£160', 'strike', '2 treatments · 2 separate visits'),
 20: ('A Gift for Your Skin', 'Free home-care product with any treatment', 'FREE', None, None, 'Full-price treatments only'),
 21: ('Clarity &amp; Youth<br>Protocol', 'For blemishes, pigmentation &amp; dull skin', '£99', '£130', 'strike', 'Save £31'),
 22: ('Express Glow', 'SonoSilk Crystal Cleanse for last-minute radiance', '£49', '£65', 'strike', None),
 23: ('Book January', 'Any treatment you book today for January', '−20%', None, None, 'Not combined with other offers'),
 24: ('Merry Christmas', 'Eternal Radiance Ritual in January<br>+ win a full ritual', '£120', '£160', 'strike', 'Winner announced 27 December'),
}

def arch_points(cx, top, w, side_drop):
    """points along an arch (semicircle) + down the sides, with outward normals."""
    r = w / 2
    cy = top + r
    pts = []
    n = 26
    for i in range(n + 1):
        a = math.pi + math.pi * i / n          # pi..2pi (left -> top -> right)
        pts.append((cx + r * math.cos(a), cy + r * math.sin(a), a))
    for k in range(1, int(side_drop / 26) + 1):
        pts.insert(0, (cx - r, cy + k * 26, math.pi))
        pts.append((cx + r, cy + k * 26, 0))
    return pts

def leaf_svg(w, h, left=True):
    r = w  # half-arch radius = leaf width
    if left:
        p = f'M0,{h} L0,{r} A{r},{r} 0 0 1 {w},0 L{w},{h}Z'
        i = 16
        pi = f'M{i},{h-i} L{i},{r} A{r-i},{r-i} 0 0 1 {w-i*.3},{i} L{w-i*.3},{h-i}Z'
        kx = w - 30
    else:
        p = f'M0,0 A{r},{r} 0 0 1 {w},{r} L{w},{h} L0,{h}Z'
        i = 16
        pi = f'M{i*.3},{i} A{r-i},{r-i} 0 0 1 {w-i},{r} L{w-i},{h-i} L{i*.3},{h-i}Z'
        kx = 30
    # small wreath-ish ornament: gold ring + star
    oy = h * .58
    ox = w / 2
    return (f'<svg width="{w}" height="{h}" viewBox="0 0 {w} {h}" style="overflow:visible">{DEFS}'
            f'<path d="{p}" fill="url(#gLeaf)"/>'
            f'<path d="{p}" fill="none" stroke="url(#gFoil)" stroke-width="5"/>'
            f'<path d="{pi}" fill="none" stroke="#d8ad74" stroke-opacity=".6" stroke-width="1.6"/>'
            f'<circle cx="{ox}" cy="{oy}" r="{w*.26}" fill="none" stroke="url(#gFoil)" stroke-width="3"/>'
            f'<circle cx="{ox}" cy="{oy}" r="{w*.26-9}" fill="none" stroke="#d8ad74" stroke-opacity=".5" stroke-width="1"/>'
            f'<path d="{star_path(ox, oy, w*.12, w*.05)}" fill="url(#bGold)"/>'
            f'<circle cx="{kx}" cy="{h*.5}" r="7" fill="url(#bGold)"/>'
            f'</svg>')

FINE = {4: 'TODAY ONLY · E-VOUCHER SENT INSTANTLY', 20: 'BOOK TODAY · TREATMENT BY 31 JAN 2027',
        13: 'TODAY ONLY · FIRST SESSION BY 31 JAN 2027',
        23: 'TODAY ONLY · FOR JANUARY 2027 APPOINTMENTS', 24: 'TODAY ONLY · TREATMENT IN JANUARY 2027'}

def door_story(n, post=False):
    W, H = 1080, (1350 if post else 1920)
    rng = random.Random(100 + n)
    title, desc, now, was, mode, note = OFFERS[n]
    day = DAYS[(n - 1) % 7]
    cx, aw, atop, ah = (540, 420, 300, 470) if post else (540, 540, 475, 640)
    k_ = aw / 540
    r = aw / 2
    sv = [f'<svg class="layer" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{DEFS}', dust(rng, W, H, 190)]
    # hanging baubles from top edge (sides only)
    hangs = [(90, 190, 30, 'gold'), (170, 300, 22, 'em'), (245, 130, 17, 'pearl'), (130, 420, 14, 'star'),
             (990, 210, 30, 'gold'), (910, 330, 22, 'wine' if n % 2 else 'em'), (835, 120, 17, 'pearl'), (955, 440, 14, 'star')]
    if post:
        hangs = [(95, 120, 28, 'gold'), (175, 230, 21, 'em'), (250, 70, 16, 'pearl'), (120, 330, 13, 'star'),
                 (985, 130, 28, 'gold'), (905, 240, 21, 'wine'), (830, 70, 16, 'pearl'), (960, 340, 13, 'star')]
    for x, L, rr, k in hangs:
        sv.append(bauble(x, 0, L, rr, k))
    # glow behind arch
    sv.append(f'<ellipse cx="{cx}" cy="{atop+ah*.5}" rx="{aw*.75}" ry="{ah*.55}" fill="#d9a35a" opacity=".28" filter="url(#big)"/>')
    # arch opening (light)
    op = f'M{cx-r},{atop+ah} L{cx-r},{atop+r} A{r},{r} 0 0 1 {cx+r},{atop+r} L{cx+r},{atop+ah}Z'
    sv.append(f'<path d="{op}" fill="url(#gGlow)"/>')
    # light rays inside opening
    sv.append(f'<clipPath id="ac"><path d="{op}"/></clipPath><g clip-path="url(#ac)" opacity=".35">')
    for k in range(14):
        a = math.radians(-90 + (k - 6.5) * 13)
        sv.append(f'<path d="M{cx},{atop+ah*.42} L{cx+math.cos(a-0.03)*900},{atop+ah*.42+math.sin(a-0.03)*900} '
                  f'L{cx+math.cos(a+0.03)*900},{atop+ah*.42+math.sin(a+0.03)*900}Z" fill="#fff6e0"/>')
    sv.append('</g>')
    # floor reflection inside
    sv.append(f'<g clip-path="url(#ac)"><ellipse cx="{cx}" cy="{atop+ah}" rx="{r}" ry="60" fill="#fff0cc" opacity=".35" filter="url(#soft)"/></g>')
    # arch frame (double gold)
    fr = 26 if not post else 22
    of = f'M{cx-r-fr},{atop+ah+8} L{cx-r-fr},{atop+r} A{r+fr},{r+fr} 0 0 1 {cx+r+fr},{atop+r} L{cx+r+fr},{atop+ah+8}'
    sv.append(f'<path d="{of}" fill="none" stroke="#0a120e" stroke-width="{fr*2-4}" />')
    sv.append(f'<path d="{op}" fill="none" stroke="url(#gFoil)" stroke-width="4"/>')
    sv.append(f'<path d="{of}" fill="none" stroke="url(#gFoil)" stroke-width="3"/>')
    mid = fr / 2
    om = f'M{cx-r-mid},{atop+ah+8} L{cx-r-mid},{atop+r} A{r+mid},{r+mid} 0 0 1 {cx+r+mid},{atop+r} L{cx+r+mid},{atop+ah+8}'
    sv.append(f'<path d="{om}" fill="none" stroke="#d8ad74" stroke-opacity=".5" stroke-width="1" stroke-dasharray="2 7"/>')
    # step / plinth
    sv.append(f'<rect x="{cx-r-fr-30}" y="{atop+ah+8}" width="{aw+2*fr+60}" height="14" rx="3" fill="url(#gFoilH)"/>')
    sv.append(f'<rect x="{cx-r-fr-14}" y="{atop+ah+22}" width="{aw+2*fr+28}" height="5" rx="2" fill="#8a5a2e" opacity=".8"/>')
    # garland around arch
    sv.append(garland_along(rng, arch_points(cx, atop - fr, aw + 2 * fr, 150 * k_), density=1.15, scale=(1.0 if not post else .85), spread=.9))
    # baubles hanging from arch garland
    for ang, L, rr, k in [(200, 40, 20, 'gold'), (235, 20, 15, 'em'), (305, 20, 15, 'em'), (340, 40, 20, 'gold')]:
        a = math.radians(ang)
        bx = cx + (r + fr) * math.cos(a)
        by = atop - fr + (r + fr) + (r + fr) * math.sin(a)
        sv.append(bauble(bx, by + 10, L, rr, k))
    # star on top
    sx, sy = cx, atop - fr - 44
    sv.append(f'<circle cx="{sx}" cy="{sy}" r="70" fill="#ffd08a" opacity=".45" filter="url(#soft)"/>')
    sv.append(f'<g filter="url(#shadow)"><path d="{star_path(sx, sy, 46, 19)}" fill="url(#bGold)" stroke="#fff1d0" stroke-width="1.5"/></g>')
    sv.append(f'<path d="{star_path(sx, sy, 22, 9)}" fill="#fff8e6" opacity=".6"/>')
    sp = [(cx - r + 70, atop + 210, 13), (cx + r - 60, atop + 330, 10), (cx + r - 50, atop + ah - 60, 9)]
    sp += [(110, 860, 14), (970, 820, 11), (120, 1180, 10), (965, 1150, 13)] if post else [(150, 1320, 16), (930, 1240, 12), (110, 960, 10), (975, 860, 14)]
    for x, y, s in sp:
        sv.append(sparkle(x, y, s))
    sv.append('</svg>')

    body = ''.join(sv)
    # numeral inside opening
    body += (f'<div class="z" style="left:{cx-r}px;width:{aw}px;top:{atop+150*k_}px;text-align:center">'
             f'<div style="font-size:{24*k_:.0f}px;letter-spacing:.5em;color:#4a2c10;font-weight:600;padding-left:.5em">DOOR</div>'
             f'<div class="serif" style="font-size:{(300 if n < 10 else 270)*k_:.0f}px;line-height:1;font-style:italic;font-weight:500;'
             f'background:linear-gradient(180deg,#6b3f14 0%,#3a210a 60%,#7a4b1e 100%);-webkit-background-clip:text;background-clip:text;color:transparent;'
             f'filter:drop-shadow(0 2px 0 rgba(255,240,210,.6)) drop-shadow(0 8px 18px rgba(120,70,20,.45));margin-top:4px">{n}</div>'
             f'<div class="corm" style="font-size:{38*k_*(0.86 if post and len(day) > 7 else 1):.0f}px;font-style:italic;color:#4a2c10;margin-top:{26*k_:.0f}px;font-weight:600">{day}, {n} December</div></div>')
    # open door leaves (3D)
    lw = r
    body += (f'<div class="z" style="left:{cx-r}px;top:{atop}px;width:{aw}px;height:{ah}px;perspective:1500px">'
             f'<div style="position:absolute;left:0;top:0;transform-origin:0 50%;transform:rotateY(-68deg);filter:drop-shadow(-10px 10px 16px rgba(0,0,0,.6))">{leaf_svg(lw, ah, True)}</div>'
             f'<div style="position:absolute;right:0;top:0;transform-origin:100% 50%;transform:rotateY(68deg);filter:drop-shadow(10px 10px 16px rgba(0,0,0,.6))">{leaf_svg(lw, ah, False)}</div>'
             f'</div>')
    body += '<div class="frame"></div>'
    if post:
        body += '<div class="logo" style="top:62px;width:250px"><img src="../logo.png"></div>'
        body += '<div class="kick" style="top:150px;font-size:18px">THE ADVENT CALENDAR</div>'
    else:
        body += '<div class="logo" style="top:178px;width:300px"><img src="../logo.png"></div>'
        body += '<div class="kick" style="top:288px;font-size:20px">THE ADVENT CALENDAR</div>'
    # offer text block
    ty = atop + ah + (48 if post else 70)
    tl = title.count('<br>') + 1
    tfs = (70 if tl == 1 else 60) if not post else (60 if tl == 1 else 52)
    if tl == 1 and len(title) > 20 and not post:
        tfs = 62
    body += (f'<div class="z" style="left:70px;right:70px;top:{ty}px;text-align:center">'
             f'<div class="serif" style="font-size:{tfs}px;line-height:1.08;color:#fbf2e2;font-weight:400">{title}</div>'
             f'<div class="corm" style="font-size:{32 if post else 36}px;font-style:italic;color:#d9c7aa;margin-top:{10 if post else 16}px;line-height:1.25">{desc}</div>')
    pr = ''
    if was and mode == 'strike':
        pr = (f'<span style="font-size:52px;color:#9e8f7c;text-decoration:line-through;text-decoration-thickness:2px;margin-right:28px;vertical-align:28px">{was}</span>')
    elif was and mode == 'worth':
        pr = f'<span style="font-size:30px;letter-spacing:.2em;color:#bfae98;margin-right:24px;vertical-align:40px">WORTH {was}</span>'
    elif was and mode == 'pay':
        pr = f'<span style="font-size:30px;letter-spacing:.2em;color:#bfae98;margin-right:24px;vertical-align:40px">PAY {was} · GET</span>'
    body += (f'<div style="margin-top:{4 if post else 14}px;white-space:nowrap">{pr}<span class="serif foil" style="font-size:{112 if post else 132}px;font-weight:600;line-height:1.1;'
             f'filter:drop-shadow(0 4px 14px rgba(0,0,0,.6))">{now}</span></div>')
    if note:
        body += f'<div style="font-size:24px;letter-spacing:.26em;color:#f1d49e;margin-top:2px;text-transform:uppercase">✦ {note} ✦</div>'
    body += '</div>'
    cy = (1595 if not note else 1625) if not post else (1182 if not note else 1165)
    body += (f'<div class="z" style="left:0;right:0;top:{cy}px;text-align:center">'
             f'<span class="pill">SEND “ADVENT {n}”</span>'
             f'<div style="margin-top:20px;font-size:19px;letter-spacing:.2em;color:#a99a86">{FINE.get(n, 'TODAY ONLY · TREATMENT BY 31 JAN 2027')}</div></div>')
    page(f'door_{n:02d}' + ('_post' if post else ''), W, H, body)

FACIALS = [('Acne Logique', 85), ('AdaptoZen', 90), ('Apitox', 95), ('Caviariste', 90), ('Champanique', 110),
           ('Glass Skin', 90), ('LargoBTX', 95), ('Lactobionique', 80), ('Orientique', 90), ('PorCerAmid', 85),
           ('Progelift', 100), ('Reactiv', 85), ('Retivage', 95), ('RevitaAll', 90), ('Seduction', 95),
           ('Temptation', 100), ('VitaForce', 90)]

def reminder_story():
    W, H = 1080, 1920
    rng = random.Random(501)
    sv = [f'<svg class="layer" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{DEFS}', dust(rng, W, H, 170)]
    for x, L, rr, k in [(90, 190, 30, 'gold'), (170, 300, 22, 'em'), (245, 130, 17, 'pearl'), (110, 420, 14, 'star'),
                        (990, 210, 30, 'gold'), (910, 300, 22, 'wine'), (835, 130, 17, 'pearl'), (970, 420, 14, 'star')]:
        sv.append(bauble(x, 0, L, rr, k))
    sv.append(f'<ellipse cx="540" cy="1050" rx="520" ry="560" fill="#d9a35a" opacity=".16" filter="url(#big)"/>')
    # garland across top of panel
    py0, py1 = 590, 1510
    sv.append(garland_along(rng, swag_points(120, 960, py0 - 8, 0, step=30), density=1.0, scale=.8, spread=.7))
    for x, L, rr, k in [(150, 30, 20, 'gold'), (930, 30, 20, 'gold'), (215, 12, 13, 'em'), (865, 12, 13, 'em')]:
        sv.append(bauble(x, py0 + 8, L, rr, k))
    for x, y, s in [(85, 1530, 14), (995, 1560, 12), (80, 900, 10), (1000, 1000, 12)]:
        sv.append(sparkle(x, y, s))
    sv.append('</svg>')
    body = ''.join(sv) + '<div class="frame"></div>'
    body += '<div class="logo" style="top:178px;width:300px"><img src="../logo.png"></div>'
    body += '<div class="kick" style="top:288px;font-size:20px">THE ADVENT CALENDAR · DOOR 1</div>'
    body += ('<div class="z serif foil" style="left:0;right:0;top:335px;text-align:center;font-size:118px;font-style:italic;'
             'line-height:1.05;font-weight:400">Last chance</div>')
    body += ('<div class="z corm" style="left:0;right:0;top:478px;text-align:center;font-size:44px;font-style:italic;color:#f3e3c6">'
             'Door 1 closes at midnight</div>')
    rows = ''.join(
        f'<div style="display:flex;align-items:baseline;gap:14px;height:41px">'
        f'<span class="serif" style="font-size:28px;color:#f6eee2;white-space:nowrap">{n}</span>'
        f'<span style="flex:1;border-bottom:1.5px dotted rgba(216,173,116,.5);transform:translateY(-7px)"></span>'
        f'<span style="font-size:22px;color:#8f8070;text-decoration:line-through;width:56px;text-align:right">£{p}</span>'
        f'<span class="serif foil" style="font-size:32px;font-weight:600;width:72px;text-align:right">£{round(p*.8)}</span></div>'
        for n, p in FACIALS)
    body += (f'<div class="z" style="left:150px;right:150px;top:{py0+40}px;height:{py1-py0-40}px;padding:28px 46px 0;'
             'background:rgba(8,16,12,.62);border:1.5px solid rgba(216,173,116,.6);border-radius:22px;'
             'box-shadow:0 20px 50px rgba(0,0,0,.5), inset 0 0 0 7px rgba(8,16,12,.62), inset 0 0 0 8px rgba(216,173,116,.25)">'
             '<div style="text-align:center;font-size:20px;letter-spacing:.34em;color:#d8ad74;font-weight:600;padding-left:.34em">CLASSIC FACIALS</div>'
             '<div class="serif foil" style="text-align:center;font-size:56px;font-weight:600;line-height:1.15;margin:0 0 10px">20% off all 17</div>'
             f'{rows}</div>')
    body += ('<div class="z" style="left:0;right:0;top:1565px;text-align:center"><span class="pill">SEND “ADVENT 1”</span>'
             '<div style="margin-top:20px;font-size:19px;letter-spacing:.2em;color:#a99a86">BOOK TODAY · TREATMENT BY 31 JAN 2027</div></div>')
    page('door_01_przypomnienie', W, H, body)

# ---------------------------------------------------------------- Colostrelle explainer, champagne palette
CREAM_CSS = """<style>
.cv.cr{color:#2b2838;background:
 radial-gradient(ellipse 55% 35% at 12% 18%, rgba(255,214,140,.55), transparent 70%),
 radial-gradient(ellipse 60% 40% at 92% 88%, rgba(232,190,120,.45), transparent 70%),
 linear-gradient(170deg,#f8f0e3 0%,#f1e4cd 45%,#e9d6b6 100%)}
.cv.cr::after{background:radial-gradient(ellipse 80% 75% at 50% 50%, transparent 60%, rgba(150,105,50,.22) 100%)}
.cr .frame{border-color:rgba(168,122,62,.55)} .cr .frame::before{border-color:rgba(168,122,62,.22)}
.cr .kick{color:#a5773d}
.cr .logo img{filter:brightness(.62) saturate(1.3) drop-shadow(0 2px 6px rgba(255,255,255,.5))}
.ink{color:#2b2838} .soft{color:#5d5566}
.gold{color:#a5773d}
.goldt{background:linear-gradient(178deg,#c99456 0%,#a8763c 45%,#7d5226 70%,#b98a4c 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.cpanel{background:rgba(255,251,244,.72);border:1.5px solid rgba(168,122,62,.55);border-radius:22px;
 box-shadow:0 18px 50px rgba(120,80,30,.18), inset 0 0 0 7px rgba(255,251,244,.6), inset 0 0 0 8px rgba(168,122,62,.22)}
.cpill{display:inline-block;padding:20px 52px;border-radius:60px;background:linear-gradient(180deg,#3a3548,#24212f);
 color:#f6e3bd;font-weight:700;letter-spacing:.26em;font-size:25px;box-shadow:0 10px 30px rgba(40,30,20,.3)}
</style>"""

def _bokeh(rng, W, H):
    s = []
    for _ in range(70):
        x = rng.uniform(0, W); y = rng.uniform(0, H)
        near = (x < 380 and y < 700) or (x > 700 and y > 1300)
        if not near and rng.random() < .6: continue
        r = rng.uniform(10, 46)
        s.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.0f}" fill="#ffd27a" opacity="{rng.uniform(.18,.5):.2f}" filter="url(#soft)"/>')
    for _ in range(140):
        x = rng.uniform(0, W); y = rng.uniform(0, H)
        s.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rng.choice([1,1.3,1.8,2.4])}" fill="#c08a45" opacity="{rng.uniform(.25,.7):.2f}"/>')
    return ''.join(s)

def _cream_shell(seed):
    W, H = 1080, 1920
    rng = random.Random(seed)
    sv = [f'<svg class="layer" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{DEFS}', _bokeh(rng, W, H)]
    for x, L, rr, k in [(90, 190, 30, 'gold'), (170, 290, 20, 'pearl'), (245, 120, 16, 'gold'), (110, 400, 14, 'star'),
                        (990, 210, 30, 'gold'), (910, 290, 20, 'pearl'), (835, 120, 16, 'gold'), (970, 400, 14, 'star')]:
        sv.append(bauble(x, 0, L, rr, k))
    sv.append('</svg>')
    return CREAM_CSS + ''.join(sv) + '<div class="frame"></div><div class="logo" style="top:178px;width:300px"><img src="../logo.png"></div>'

def _cpage(name, body):
    page(name, 1080, 1920, body)
    f = OUT / f'{name}.html'
    f.write_text(f.read_text().replace('<div class="cv">', '<div class="cv cr">', 1))

def _chead(kick, title, sub, top=288):
    return (f'<div class="kick" style="top:{top}px;font-size:20px">{kick}</div>'
            f'<div class="z serif ink" style="left:0;right:0;top:{top+40}px;text-align:center;font-size:96px;letter-spacing:.06em;'
            f'line-height:1.05;font-weight:600">{title}</div>'
            f'<div class="z corm goldt" style="left:0;right:0;top:{top+152}px;text-align:center;font-size:46px;font-style:italic;font-weight:600">{sub}</div>')

CTEASER = ('<div class="z" style="left:0;right:0;top:1585px;text-align:center"><span style="display:inline-block;padding:16px 40px;'
           'border:1.5px solid rgba(43,40,56,.55);border-radius:60px;font-size:21px;letter-spacing:.24em;color:#2b2838;font-weight:600">'
           'DOOR 14 · TODAY £79 ›</span></div>')

def colostrelle_info():
    # 1 — photo + what is it
    photo = ('<div class="z" style="left:265px;top:300px;width:550px;height:710px;border-radius:275px 275px 18px 18px;padding:12px;'
             'background:linear-gradient(180deg,#e8c88f,#b98a4c);box-shadow:0 24px 60px rgba(120,80,30,.35)">'
             '<div style="width:100%;height:100%;border-radius:263px 263px 10px 10px;overflow:hidden;'
             'background:url(../kobieta.jpg) center 30%/cover"></div></div>')
    body = _cream_shell(1411)
    body += '<div class="kick" style="top:262px;font-size:20px;z-index:7">SKIN NOTES · DOOR 14</div>'.replace('top:262px', 'top:288px') if False else ''
    body += photo
    body += ('<div class="z" style="left:0;right:0;top:1040px;text-align:center">'
             '<div style="font-size:20px;letter-spacing:.38em;color:#a5773d;font-weight:600;padding-left:.38em">SKIN NOTES · DOOR 14</div>'
             '<div class="serif ink" style="font-size:92px;letter-spacing:.06em;font-weight:600;line-height:1.1;margin-top:6px">COLOSTRELLE</div>'
             '<div class="corm goldt" style="font-size:46px;font-style:italic;font-weight:600">the colostrum regeneration facial</div></div>')
    items = [('Lactoferrin', 'calms &amp; keeps blemish bacteria in check'), ('Immunoglobulins', 'support the skin&rsquo;s defences'),
             ('Peptides', 'softness, smoothness &amp; elasticity'), ('Growth factors', 'support repair &amp; renewal')]
    cells = ''.join(f'<div style="padding:14px 18px;text-align:center"><div class="serif ink" style="font-size:33px;font-weight:600">{a}</div>'
                    f'<div class="corm soft" style="font-size:27px;font-style:italic;line-height:1.15;margin-top:4px">{b}</div></div>' for a, b in items)
    body += (f'<div class="z cpanel" style="left:110px;right:110px;top:1275px;padding:14px 20px">'
             f'<div style="display:grid;grid-template-columns:1fr 1fr">{cells}</div></div>')
    body += CTEASER.replace('top:1585px', 'top:1620px')
    _cpage('door_14_info_1', body)

    # 2 — who is it for
    who = ['Dry, tight skin that never feels comfortable', 'Sensitive, reactive skin &amp; visible redness',
           'A barrier weakened by cold, wind &amp; central heating',
           'Skin recovering after acids, retinoids or stronger treatments',
           'Anyone who wants a soft, calm glow without irritation']
    rows = ''.join(f'<div style="display:flex;gap:22px;align-items:flex-start;margin-top:28px">'
                   f'<svg width="28" height="28" viewBox="-15 -15 30 30" style="flex:none;margin-top:7px">'
                   f'<path d="{star_path(0, 0, 14, 5.5, 4, -90)}" fill="#b98a4c"/></svg>'
                   f'<div class="serif ink" style="font-size:36px;line-height:1.22">{t}</div></div>' for t in who)
    photo2 = ('<div class="z" style="left:430px;top:300px;width:220px;height:220px;border-radius:50%;padding:7px;'
              'background:linear-gradient(180deg,#e8c88f,#b98a4c);box-shadow:0 14px 34px rgba(120,80,30,.3)">'
              '<div style="width:100%;height:100%;border-radius:50%;background:url(../kobieta.jpg) center 28%/cover"></div></div>')
    body = _cream_shell(1412) + photo2 + _chead('SKIN NOTES · DOOR 14', 'WHO IS IT FOR?', 'Colostrelle loves skin that needs care', top=560)
    body += (f'<div class="z cpanel" style="left:110px;right:110px;top:800px;padding:14px 56px 34px">{rows}'
             '<div style="height:1px;background:linear-gradient(90deg,transparent,#b98a4c,transparent);margin:36px 0 24px"></div>'
             '<div class="corm goldt" style="text-align:center;font-size:40px;font-style:italic;font-weight:600;line-height:1.25">'
             'First we rebuild the skin.<br>Then we can ask more of it.</div></div>')
    body += ('<div class="z corm soft" style="left:150px;right:150px;top:1545px;text-align:center;font-size:28px;font-style:italic;line-height:1.3">'
             'Colostrum is milk-derived, so this facial is not suitable with a diagnosed milk protein allergy. '
             'Lactose intolerance alone is not a contraindication. Not sure? Just ask me.</div>')
    body += CTEASER.replace('top:1585px', 'top:1680px')
    _cpage('door_14_info_2', body)

    # 3 — results + CTA
    stats = [('+47%', 'hydration'), ('−28%', 'water loss'), ('−32%', 'roughness'), ('−24%', 'redness')]
    grid = ''.join(f'<div style="text-align:center;padding:14px 0"><div class="serif goldt" style="font-size:66px;font-weight:600;line-height:1">{a}</div>'
                   f'<div style="font-size:20px;letter-spacing:.22em;color:#2b2838;font-weight:600;margin-top:10px;padding-left:.22em">{b.upper()}</div></div>'
                   for a, b in stats)
    body = _cream_shell(1413) + _chead('SKIN NOTES · DOOR 14', 'THE RESULTS', 'measured, not just felt')
    body += ('<div class="z cpanel" style="left:110px;right:110px;top:560px;height:830px;padding:40px 56px 0">'
             '<div style="display:flex;gap:34px;align-items:center">'
             '<div style="width:210px;height:270px;flex:none;border-radius:105px 105px 12px 12px;padding:6px;background:linear-gradient(180deg,#e8c88f,#b98a4c)">'
             '<div style="width:100%;height:100%;border-radius:99px 99px 8px 8px;background:url(../kobieta.jpg) center 30%/cover"></div></div>'
             '<div style="flex:1;text-align:center"><div style="font-size:19px;letter-spacing:.26em;color:#a5773d;font-weight:600">AFTER 6 WEEKLY<br>TREATMENTS</div>'
             '<div class="serif goldt" style="font-size:118px;font-weight:600;line-height:1.05;margin-top:6px">+135%</div>'
             '<div class="corm soft" style="font-size:33px;font-style:italic">skin hydration · client aged 42</div></div></div>'
             '<div style="height:1px;background:linear-gradient(90deg,transparent,#b98a4c,transparent);margin:34px 0 16px"></div>'
             '<div style="text-align:center;font-size:20px;letter-spacing:.3em;color:#a5773d;font-weight:600;padding-left:.3em">28 DAYS OF HOME CARE</div>'
             f'<div style="display:grid;grid-template-columns:1fr 1fr;margin-top:6px">{grid}</div>'
             '<div class="corm ink" style="text-align:center;font-size:33px;font-style:italic;margin-top:12px">94% say their skin feels softer &amp; more comfortable</div>'
             '<div style="text-align:center;font-size:16px;letter-spacing:.16em;color:#8a7f72;margin-top:16px">MANUFACTURER DATA · THÉO MARVÉE PROFESSIONAL</div></div>')
    body += ('<div class="z" style="left:0;right:0;top:1450px;text-align:center">'
             '<div class="corm ink" style="font-size:42px;font-style:italic;margin-bottom:18px">Today only: '
             '<span style="text-decoration:line-through;color:#8a7f72">£110</span> <span class="serif goldt" style="font-weight:700;font-style:normal">£79</span></div>'
             '<span class="cpill">SEND “ADVENT 14”</span>'
             '<div style="margin-top:20px;font-size:19px;letter-spacing:.2em;color:#5d5566">BOOK TODAY · TREATMENT BY 31 JAN 2027</div></div>')
    _cpage('door_14_info_3', body)

if __name__ == '__main__':
    announcement('zapowiedz_story', 1080, 1920, story=True)
    announcement('post_start_jutro', 1080, 1350)
    door_story(1)
    door_story(1, post=True)
    reminder_story()
    door_story(2)
    door_story(2, post=True)
    door_story(3)
    door_story(3, post=True)
    door_story(4)
    door_story(4, post=True)
    door_story(5)
    door_story(5, post=True)
    door_story(6)
    door_story(6, post=True)
    door_story(7)
    door_story(7, post=True)
    door_story(8)
    door_story(8, post=True)
    door_story(9)
    door_story(9, post=True)
    door_story(10)
    door_story(10, post=True)
    door_story(11)
    door_story(11, post=True)
    door_story(12)
    door_story(12, post=True)
    door_story(13)
    door_story(13, post=True)
    door_story(14)
    door_story(14, post=True)
    door_story(15)
    door_story(15, post=True)
    door_story(16)
    door_story(16, post=True)
    door_story(17)
    door_story(17, post=True)
    door_story(18)
    door_story(18, post=True)
    door_story(19)
    door_story(19, post=True)
    door_story(20)
    door_story(20, post=True)
    door_story(21)
    door_story(21, post=True)
    door_story(22)
    door_story(22, post=True)
    door_story(23)
    door_story(23, post=True)
    colostrelle_info()
    print('ok')
