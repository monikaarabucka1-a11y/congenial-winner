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
    sat = 'url(#bWine)'
    return (f'<g transform="translate({cx},{cy}) scale({s})" filter="url(#shadow)">'
            f'<path d="M0,0 C-8,40 -22,80 -44,112 L-20,118 L-15,98 C-4,64 4,34 10,6Z" fill="#7a1622"/>'
            f'<path d="M0,0 C12,40 28,78 52,106 L70,88 L80,96 C56,66 40,34 12,-2Z" fill="#8e1d2b"/>'
            f'<path d="M0,0 C-50,-80 -170,-66 -150,0 C-136,52 -58,36 0,0Z" fill="#a8323e"/>'
            f'<path d="M-14,-8 C-60,-62 -138,-54 -130,-6" fill="none" stroke="#f2a7a7" stroke-opacity=".45" stroke-width="5"/>'
            f'<path d="M0,0 C50,-80 170,-66 150,0 C136,52 58,36 0,0Z" fill="#a8323e"/>'
            f'<path d="M14,-8 C60,-62 138,-54 130,-6" fill="none" stroke="#f2a7a7" stroke-opacity=".4" stroke-width="5"/>'
            f'<path d="M0,0 C-50,-80 -170,-66 -150,0 C-136,52 -58,36 0,0Z M0,0 C50,-80 170,-66 150,0 C136,52 58,36 0,0Z" fill="none" stroke="#e7c07c" stroke-opacity=".7" stroke-width="2.5"/>'
            f'<path d="M-17,-19 C-8,-23 8,-23 17,-19 C21,-8 21,8 17,19 C8,23 -8,23 -17,19 C-21,8 -21,-8 -17,-19Z" fill="#8e1d2b"/>'
            f'<path d="M-17,-19 C-8,-23 8,-23 17,-19 C14,-6 14,6 17,19 C8,23 -8,23 -17,19 C-14,6 -14,-6 -17,-19Z" fill="#b23a47"/>'
            f'<path d="M-6,-20 C-8,-6 -8,6 -6,20" fill="none" stroke="#6e1420" stroke-width="3" stroke-linecap="round" opacity=".7"/>'
            f'<path d="M6,-20 C4,-6 4,6 6,20" fill="none" stroke="#6e1420" stroke-width="2" stroke-linecap="round" opacity=".5"/>'
            f'<path d="M-11,-14 C-12,-4 -12,4 -11,12" fill="none" stroke="#f2a7a7" stroke-width="3" stroke-linecap="round" opacity=".45"/></g>')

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
