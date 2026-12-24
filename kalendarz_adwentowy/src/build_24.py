"""Door 24 finale: wreath design. python3 build_24.py && node render.js door_24 door_24_post"""
import math, random
import build as B

EXTRA = """<link href="https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap" rel="stylesheet">
<style>
.script{font-family:'Great Vibes',cursive;font-weight:400}
.goldx{background:linear-gradient(176deg,#fff3d2 0%,#f0cf8e 22%,#c9944c 45%,#8f5f24 58%,#e7c07c 78%,#fbe6b6 92%,#c4914b 100%);
 -webkit-background-clip:text;background-clip:text;color:transparent}
.gcard{background:linear-gradient(180deg,rgba(14,46,34,.92),rgba(7,26,19,.95));border-radius:26px;
 box-shadow:0 0 0 1.5px #d9b273, 0 0 0 8px rgba(7,26,19,.9), 0 0 0 9.5px rgba(217,178,115,.45), 0 30px 70px rgba(0,0,0,.6)}
.ribbon{display:inline-block;padding:9px 30px;border-radius:30px;background:linear-gradient(180deg,#a8323e,#6e1420);color:#fbe6c4;
 font-weight:700;letter-spacing:.24em;font-size:19px;box-shadow:0 0 0 1.5px #d9b273, 0 8px 18px rgba(0,0,0,.4)}
</style>"""

def wreath(rng, cx, cy, R, scale=1.0):
    pts = []
    n = int(2 * math.pi * R / 22)
    for i in range(n):
        a = i / n * 2 * math.pi
        pts.append((cx + R * math.cos(a), cy + R * math.sin(a), a))
    s = B.garland_along(rng, pts, density=1.5, scale=scale, spread=1.0)
    # baubles nestled in the wreath
    kinds = ['gold', 'wine', 'pearl', 'em', 'gold', 'wine', 'gold', 'pearl', 'em', 'wine', 'gold', 'pearl']
    for k, kind in enumerate(kinds):
        a = k / len(kinds) * 2 * math.pi + .2
        rr = R + rng.uniform(-14, 14)
        x, y = cx + rr * math.cos(a), cy + rr * math.sin(a)
        r = rng.uniform(15, 22) * scale
        s += B.bauble(x, y - r * 2.2, 0.1, r, kind).split('</line>')[-1] if False else _ball(x, y, r, kind)
    return s

def _ball(x, y, r, kind):
    g = {'gold': 'bGold', 'em': 'bEm', 'pearl': 'bPearl', 'wine': 'bWine'}[kind]
    return (f'<g filter="url(#shadow)"><circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="url(#{g})"/></g>'
            f'<ellipse cx="{x-r*.35:.1f}" cy="{y-r*.4:.1f}" rx="{r*.28:.1f}" ry="{r*.16:.1f}" fill="#fff" opacity=".7" transform="rotate(-30 {x-r*.35:.1f} {y-r*.4:.1f})"/>')

def bow(cx, cy, s=1):
    """realistic satin bow: shaded loops with inner fold, pleats, twisted V-cut tails, pinched knot."""
    D = ('<defs>'
         '<linearGradient id="satL" x1="1" y1="0" x2="0" y2="0">'
         '<stop offset="0" stop-color="#4a0a12"/><stop offset=".18" stop-color="#7a1622"/><stop offset=".45" stop-color="#b8323f"/>'
         '<stop offset=".62" stop-color="#d9545f"/><stop offset=".8" stop-color="#a02634"/><stop offset="1" stop-color="#6a111c"/></linearGradient>'
         '<linearGradient id="satR" x1="0" y1="0" x2="1" y2="0">'
         '<stop offset="0" stop-color="#4a0a12"/><stop offset=".18" stop-color="#7a1622"/><stop offset=".45" stop-color="#b8323f"/>'
         '<stop offset=".62" stop-color="#d9545f"/><stop offset=".8" stop-color="#a02634"/><stop offset="1" stop-color="#6a111c"/></linearGradient>'
         '<linearGradient id="satV" x1="0" y1="0" x2="0" y2="1">'
         '<stop offset="0" stop-color="#5a0d17"/><stop offset=".35" stop-color="#a02634"/><stop offset=".6" stop-color="#c94350"/><stop offset="1" stop-color="#6a111c"/></linearGradient>'
         '<linearGradient id="satT" x1="0" y1="0" x2="1" y2="0">'
         '<stop offset="0" stop-color="#6a111c"/><stop offset=".4" stop-color="#b8323f"/><stop offset=".55" stop-color="#d9545f"/><stop offset="1" stop-color="#5a0d17"/></linearGradient>'
         '<linearGradient id="satIn" x1="0" y1="0" x2="0" y2="1">'
         '<stop offset="0" stop-color="#2e050a"/><stop offset="1" stop-color="#5a0d17"/></linearGradient>'
         '<filter id="bowSh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="10" stdDeviation="9" flood-color="#000" flood-opacity=".55"/></filter>'
         '</defs>')
    def loop(m):  # m = -1 left, 1 right
        f = lambda pts: ' '.join(f'{m*x:.0f},{y:.0f}' for x, y in pts)
        g = 'satL' if m < 0 else 'satR'
        return (
            # back (inside) of the loop, visible behind the front face
            f'<path d="M{f([(10,-8)])} C{f([(46,-66),(118,-84),(150,-50)])} C{f([(132,-36),(70,-22),(10,-8)])}Z" fill="url(#satIn)"/>'
            # front face of loop
            f'<path d="M{f([(10,-12)])} C{f([(52,-60),(128,-74),(156,-38)])} C{f([(172,-12),(160,30),(122,42)])} C{f([(80,54),(36,30),(10,12)])}Z" fill="url(#{g})"/>'
            # top fold shadow where the loop turns over
            f'<path d="M{f([(18,-10)])} C{f([(60,-44),(120,-52),(152,-34)])}" fill="none" stroke="#3a0710" stroke-width="5" stroke-opacity=".55" stroke-linecap="round"/>'
            # pleats converging into the knot
            f'<path d="M{f([(14,-2)])} C{f([(50,-14),(90,-10),(118,-2)])}" fill="none" stroke="#4a0a12" stroke-width="3.5" stroke-opacity=".5" stroke-linecap="round"/>'
            f'<path d="M{f([(14,6)])} C{f([(44,14),(78,26),(104,30)])}" fill="none" stroke="#4a0a12" stroke-width="3" stroke-opacity=".45" stroke-linecap="round"/>'
            # satin sheen
            f'<path d="M{f([(30,-24)])} C{f([(70,-48),(120,-50),(146,-24)])}" fill="none" stroke="#ffd0d0" stroke-width="7" stroke-opacity=".32" stroke-linecap="round"/>'
            f'<path d="M{f([(40,-6)])} C{f([(76,-18),(112,-14),(134,0)])}" fill="none" stroke="#ffb3b8" stroke-width="4" stroke-opacity=".28" stroke-linecap="round"/>'
            # gold selvedge edge
            f'<path d="M{f([(10,-12)])} C{f([(52,-60),(128,-74),(156,-38)])} C{f([(172,-12),(160,30),(122,42)])} C{f([(80,54),(36,30),(10,12)])}" fill="none" stroke="#e7c07c" stroke-width="2" stroke-opacity=".75"/>'
        )
    def tail(m):
        f = lambda pts: ' '.join(f'{m*x:.0f},{y:.0f}' for x, y in pts)
        return (
            # upper part (front side)
            f'<path d="M{f([(-6,10)])} C{f([(4,40),(14,62),(26,80)])} L{f([(52,70)])} C{f([(36,50),(24,30),(16,6)])}Z" fill="url(#satT)"/>'
            # twist: back side of the ribbon (darker)
            f'<path d="M{f([(26,80)])} C{f([(34,92),(44,100),(60,104)])} L{f([(70,86)])} C{f([(62,82),(56,78),(52,70)])}Z" fill="#5a0d17"/>'
            # lower part with V-cut end
            f'<path d="M{f([(60,104)])} C{f([(70,122),(78,142),(84,162)])} L{f([(98,146)])} L{f([(112,166)])} C{f([(104,138),(90,108),(70,86)])}Z" fill="url(#satT)"/>'
            f'<path d="M{f([(66,104)])} C{f([(76,124),(84,140),(90,154)])}" fill="none" stroke="#ffc4c8" stroke-width="3" stroke-opacity=".3" stroke-linecap="round"/>'
            f'<path d="M{f([(-6,10)])} C{f([(4,40),(14,62),(26,80)])} C{f([(34,92),(44,100),(60,104)])} C{f([(70,122),(78,142),(84,162)])} M{f([(112,166)])} C{f([(104,138),(90,108),(70,86)])} C{f([(62,82),(56,78),(52,70)])} C{f([(36,50),(24,30),(16,6)])}" fill="none" stroke="#e7c07c" stroke-width="1.8" stroke-opacity=".7"/>'
        )
    knot = ('<path d="M-20,-22 C-8,-27 8,-27 20,-22 C25,-8 25,10 20,24 C8,29 -8,29 -20,24 C-25,10 -25,-8 -20,-22Z" fill="url(#satV)"/>'
            '<path d="M-20,-22 C-8,-27 8,-27 20,-22 C25,-8 25,10 20,24 C8,29 -8,29 -20,24 C-25,10 -25,-8 -20,-22Z" fill="none" stroke="#e7c07c" stroke-width="1.8" stroke-opacity=".75"/>'
            '<path d="M-10,-24 C-13,-6 -13,8 -10,26" fill="none" stroke="#3a0710" stroke-width="3" stroke-opacity=".55" stroke-linecap="round"/>'
            '<path d="M8,-24 C5,-6 5,8 8,26" fill="none" stroke="#3a0710" stroke-width="2.4" stroke-opacity=".45" stroke-linecap="round"/>'
            '<path d="M-2,-22 C-4,-6 -4,8 -2,22" fill="none" stroke="#ffc4c8" stroke-width="4" stroke-opacity=".38" stroke-linecap="round"/>')
    return (f'<g transform="translate({cx},{cy}) scale({s})">{D}<g filter="url(#bowSh)">'
            f'{tail(-1)}{tail(1)}{loop(-1)}{loop(1)}{knot}</g></g>')

def confetti(rng, W, H, n):
    s = ''
    for _ in range(n):
        x, y = rng.uniform(0, W), rng.uniform(0, H)
        t = rng.random()
        col = rng.choice(['#f0cf8e', '#d9a35a', '#fff1d0', '#c9944c'])
        if t < .45:
            w, h = rng.uniform(5, 11), rng.uniform(2, 4)
            s += f'<rect x="{x:.0f}" y="{y:.0f}" width="{w:.1f}" height="{h:.1f}" fill="{col}" opacity="{rng.uniform(.4,.9):.2f}" transform="rotate({rng.uniform(0,180):.0f} {x:.0f} {y:.0f})"/>'
        elif t < .75:
            s += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rng.uniform(1.2,3):.1f}" fill="{col}" opacity="{rng.uniform(.4,.9):.2f}"/>'
        else:
            s += f'<path d="{B.star_path(x, y, rng.uniform(4,8), rng.uniform(1.6,3), 5)}" fill="{col}" opacity="{rng.uniform(.5,.95):.2f}"/>'
    return s

def finale(post=False):
    W, H = 1080, (1350 if post else 1920)
    rng = random.Random(2424 + post)
    k = .72 if post else 1.0
    cx, cy, R = 540, (545 if post else 680), (212 if post else 255)
    sv = [f'<svg class="layer" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{B.DEFS}']
    sv.append(f'<circle cx="{cx}" cy="{cy}" r="{R*1.9:.0f}" fill="#e9b96e" opacity=".22" filter="url(#big)"/>')
    sv.append(f'<circle cx="{cx}" cy="{cy}" r="{R*.95:.0f}" fill="#ffd89a" opacity=".22" filter="url(#big)"/>')
    # light rays
    for i in range(28):
        a = i / 28 * 2 * math.pi
        sv.append(f'<path d="M{cx},{cy} L{cx+math.cos(a-.03)*R*2.2:.0f},{cy+math.sin(a-.03)*R*2.2:.0f} L{cx+math.cos(a+.03)*R*2.2:.0f},{cy+math.sin(a+.03)*R*2.2:.0f}Z" fill="#f3cf8e" opacity=".05"/>')
    sv.append(B.dust(rng, W, H, 200))
    # top swag garland
    sv.append(B.garland_along(rng, B.swag_points(-40, W + 40, -10, 70 if not post else 50, step=24), density=1.2, scale=.95))
    for x, L, r, kd in ([(150, 60, 24, 'gold'), (290, 90, 18, 'wine'), (790, 90, 18, 'em'), (930, 60, 24, 'gold'), (90, 150, 14, 'star'), (990, 150, 14, 'star')]
                        if not post else [(130, 40, 20, 'gold'), (950, 40, 20, 'gold'), (240, 60, 14, 'wine'), (840, 60, 14, 'em')]):
        sv.append(B.bauble(x, 30 if not post else 22, L, r, kd))
    # inner gold ring + wreath
    sv.append(f'<circle cx="{cx}" cy="{cy}" r="{R*.78:.0f}" fill="#081a13" opacity=".55"/>')
    sv.append(f'<circle cx="{cx}" cy="{cy}" r="{R*.74:.0f}" fill="none" stroke="url(#gFoil)" stroke-width="3"/>')
    sv.append(f'<circle cx="{cx}" cy="{cy}" r="{R*.7:.0f}" fill="none" stroke="#d8ad74" stroke-opacity=".35" stroke-width="1"/>')
    sv.append(wreath(rng, cx, cy, R, scale=k * 1.05))
    sv.append(bow(cx, cy + R + 4, .8 * k))
    sv.append(f'<path d="{B.star_path(cx, cy - R - 6, 38*k, 15*k, 5)}" fill="url(#gFoil)" filter="url(#shadow)"/>')
    sv.append(B.sparkle(cx, cy - R - 6, 70 * k, .8))
    sv.append(confetti(rng, W, H, 150 if not post else 110))
    for x, y, s in ([(90, 520, 16), (995, 600, 14), (140, 1000, 12), (950, 1040, 16), (70, 1380, 12), (1010, 1420, 12)] if not post else [(80, 400, 14), (1000, 460, 12), (90, 700, 10), (990, 760, 12)]):
        sv.append(B.sparkle(x, y, s))
    sv.append('</svg>')
    body = EXTRA + ''.join(sv) + '<div class="frame"></div>'
    if not post:
        body += '<div class="logo" style="top:178px;width:270px"><img src="../logo.png"></div>'
        body += '<div class="kick" style="top:282px;font-size:20px">THE FINAL DOOR · CHRISTMAS EVE</div>'
    else:
        body += '<div class="logo" style="top:92px;width:200px"><img src="../logo.png"></div>'
        body += '<div class="kick" style="top:170px;font-size:16px">THE FINAL DOOR · CHRISTMAS EVE</div>'
    # numeral inside wreath
    body += (f'<div class="z" style="left:{cx-R*.7:.0f}px;width:{R*1.4:.0f}px;top:{cy-R*.52:.0f}px;text-align:center">'
             f'<div style="font-size:{22*k:.0f}px;letter-spacing:.5em;color:#e7c48a;font-weight:600;padding-left:.5em">DOOR</div>'
             f'<div class="serif goldx" style="font-size:{230*k:.0f}px;font-style:italic;font-weight:600;line-height:.95;'
             f'filter:drop-shadow(0 6px 10px rgba(0,0,0,.6))">24</div></div>')
    # Merry Christmas script
    ty = cy + R + (118 if not post else 78)
    body += (f'<div class="z script goldx" style="left:0;right:0;top:{ty}px;text-align:center;font-size:{150*k:.0f}px;line-height:1;'
             f'filter:drop-shadow(0 5px 8px rgba(0,0,0,.7))">Merry Christmas</div>')
    # offer card
    cy0 = ty + (168 if not post else 116)
    cw = 860 if not post else 900
    cx0 = (W - cw) // 2
    if not post:
        body += (f'<div class="z gcard" style="left:{cx0}px;width:{cw}px;top:{cy0}px;padding:24px 40px 26px;text-align:center">'
                 '<div class="serif" style="font-size:44px;color:#fbf1de;line-height:1.1">Eternal Radiance Ritual</div>'
                 '<div class="corm" style="font-size:30px;font-style:italic;color:#e7d3b0;margin-top:2px">our signature ritual, for your January glow</div>'
                 '<div style="display:flex;justify-content:center;align-items:baseline;gap:22px;margin-top:10px">'
                 '<span class="serif" style="font-size:42px;color:#9d917f;text-decoration:line-through;text-decoration-color:#b9454f">£160</span>'
                 '<span class="serif goldx" style="font-size:110px;font-weight:600;line-height:1">£120</span></div>'
                 '<div style="height:1px;background:linear-gradient(90deg,transparent,#d8ad74,transparent);margin:16px 40px 18px"></div>'
                 '<span class="ribbon">+ CHRISTMAS GIVEAWAY</span>'
                 '<div class="serif" style="font-size:34px;color:#fbf1de;margin-top:16px;line-height:1.2">Win the full ritual, face &amp; neck <span class="goldx" style="font-weight:600">(worth £200)</span></div>'
                 '<div class="corm" style="font-size:27px;font-style:italic;color:#cfc0a6;margin-top:4px">Comment on or share any calendar post to enter · winner 27 Dec</div>'
                 '</div>')
        body += (f'<div class="z" style="left:0;right:0;top:{cy0+468}px;text-align:center"><span class="pill">SEND “ADVENT 24”</span>'
                 '<div style="margin-top:18px;font-size:18px;letter-spacing:.2em;color:#a99a86">TODAY ONLY · TREATMENT IN JANUARY 2027</div></div>')
    else:
        body += (f'<div class="z gcard" style="left:{cx0}px;width:{cw}px;top:{cy0}px;padding:20px 30px;display:flex;align-items:center;gap:24px">'
                 '<div style="flex:1.15;text-align:center"><div class="serif" style="font-size:32px;color:#fbf1de;line-height:1.1">Eternal Radiance Ritual</div>'
                 '<div class="corm" style="font-size:23px;font-style:italic;color:#e7d3b0">in January</div>'
                 '<div style="display:flex;justify-content:center;align-items:baseline;gap:14px">'
                 '<span class="serif" style="font-size:30px;color:#9d917f;text-decoration:line-through;text-decoration-color:#b9454f">£160</span>'
                 '<span class="serif goldx" style="font-size:78px;font-weight:600;line-height:1">£120</span></div></div>'
                 '<div style="width:1px;align-self:stretch;background:linear-gradient(180deg,transparent,#d8ad74,transparent)"></div>'
                 '<div style="flex:1;text-align:center"><span class="ribbon" style="font-size:15px;padding:7px 20px">+ GIVEAWAY</span>'
                 '<div class="serif" style="font-size:25px;color:#fbf1de;margin-top:10px;line-height:1.2">Win the full ritual<br><span class="goldx" style="font-weight:600">worth £200</span></div>'
                 '<div class="corm" style="font-size:20px;font-style:italic;color:#cfc0a6;margin-top:4px">winner 27 December</div></div></div>')
        body += (f'<div class="z" style="left:0;right:0;top:{cy0+232}px;text-align:center"><span class="pill" style="font-size:22px;padding:16px 44px">SEND “ADVENT 24”</span>'
                 '<div style="margin-top:12px;font-size:15px;letter-spacing:.2em;color:#a99a86">TODAY ONLY · TREATMENT IN JANUARY 2027</div></div>')
    B.page('door_24' + ('_post' if post else ''), W, H, body)

if __name__ == '__main__':
    finale(); finale(True)
