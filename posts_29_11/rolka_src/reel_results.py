# "Real results · Black Friday ends tomorrow" reel — before/after wipes + kinetic text + SFX (no music).
import sys, os, math, subprocess
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFilter
sys.path.insert(0, '/home/user/congenial-winner/posts_19_11/rolka_R3')
import edit as E
from scipy.io import wavfile
D = os.path.dirname(os.path.abspath(__file__))
W, H, FPS, SR = 1080, 1920, 30, 48000
F = E.font

def load(n): return Image.open(os.path.join(D, n)).convert('RGB')
def cover(img, fy=.45):
    s = max(W / img.width, H / img.height)
    im = img.resize((int(img.width * s) + 1, int(img.height * s) + 1), Image.LANCZOS)
    x = (im.width - W) // 2; y = int((im.height - H) * fy)
    return np.array(im)[y:y + H, x:x + W]

# (kind, b, a, kicker, title, price)
PAIRS = [
    ('full', 'n1', 'REAL RESULTS', 'Smoother, brighter skin', ''),
    ('full', 'n2', 'REAL RESULTS', 'Softer lines, fresher tone', ''),
    ('full', 'rf', 'RF MICRONEEDLING', 'One session, straight after', '£110'),
    ('full', 'n3', 'REAL RESULTS', 'Clearer, smoother texture', ''),
    ('full', 'gl', 'HYDROGEN PURE GLOW', 'One treatment, no filters', '£55'),
    ('full', 'n4', 'REAL RESULTS', 'Even, radiant tone', ''),
    ('card', 'd', 'ELASTISTROM & RF CONTOUR', 'Softer lines, lifted contour', '£130'),
    ('card', 'e', 'ELASTISTROM & RF CONTOUR', 'Fresher, firmer skin', '£130'),
]
IMG = {}
for kind, k, *_ in PAIRS:
    if kind == 'full': IMG[k] = (cover(load(k + '_b.jpg')), cover(load(k + '_a.jpg')))
    else: IMG[k] = (load(k + '_b.jpg'), load(k + '_a.jpg'))
GAB = (cv2.GaussianBlur(cover(load('gabinet.jpg'), .5), (0, 0), 18) * .3).astype(np.uint8)

SEGS = [('hook', 2.6)] + [(f'p{i}', 2.2) for i in range(len(PAIRS))] + [('when', 2.6), ('cta', 3.0)]
T0 = {}; t = 0
for n, d in SEGS: T0[n] = t; t += d
TOTAL = t; NF = int(round(TOTAL * FPS))
WIPE_AT = 0.75
TOPG = E.vgrad(True, 0, 620, 0.85, 0.0); BOTG = E.vgrad(False, 1250, 1750, 0.0, 0.85)

def pop(k, d=7): return 0.3 + 0.7 * E.out_back(k / d)
def fade(k, d=3): return E.clamp(k / d)
def lift(k, d=6): return (1 - E.out_cubic(k / d)) * 26

def zoom(f, s): return E.zoom(f, s, (W / 2, H / 2))
def wipe(b, a, rel):
    w = E.in_out((rel - WIPE_AT) / 0.5); x = int(W * w); f = b.copy(); f[:, :x] = a[:, :x]
    if 0 < x < W: f[:, max(0, x - 4):x + 4] = (240, 210, 160)
    return f

def card(img, s=1.0):
    cw, ch = 640, int(640 * img.height / img.width)
    im = img.resize((cw, ch), Image.LANCZOS).convert('RGBA')
    m = Image.new('L', (cw, ch)); ImageDraw.Draw(m).rounded_rectangle((0, 0, cw - 1, ch - 1), 26, fill=255)
    out = Image.new('RGBA', (cw + 8, ch + 8), (216, 173, 116, 255))
    bm = Image.new('L', (cw + 8, ch + 8)); ImageDraw.Draw(bm).rounded_rectangle((0, 0, cw + 7, ch + 7), 30, fill=255)
    res = Image.new('RGBA', (cw + 8, ch + 8)); res.paste(out, (0, 0), bm); res.paste(im, (4, 4), m)
    return res
CARDS = {k: (card(IMG[k][0]), card(IMG[k][1])) for kind, k, *_ in PAIRS if kind == 'card'}

def bg(n, rel, dur):
    p = rel / dur
    if n == 'hook':
        b, a = IMG['n1']; return (zoom(a, 1.12 - .08 * p).astype(np.float32) * .42).astype(np.uint8)
    if n.startswith('p'):
        kind, k, *_ = PAIRS[int(n[1:])]
        if kind == 'full':
            b, a = IMG[k]; return zoom(wipe(b, a, rel), 1.0 + .05 * p)
        return GAB.copy()
    if n == 'when': return GAB.copy()
    g = np.zeros((H, W, 3), np.float32); yy = np.linspace(0, 1, H)[:, None]
    g += np.exp(-((yy - .42) ** 2) / .02)[..., None] * np.array([34, 22, 12]); g += np.array([11, 9, 7])
    return np.clip(g, 0, 255).astype(np.uint8)

def overlay(c, n, rel):
    k = rel * FPS
    if n == 'hook':
        E.paste(c, E.pill_sprite('REAL CLIENTS · REAL RESULTS', F('mont800.ttf', 36)), W / 2, 520, pop(k - 12), fade(k - 12))
        E.paste(c, E.text_sprite('BLACK FRIDAY', F('mont800.ttf', 120), 'gold', stroke=10), W / 2, 760, 0.55 + 0.45 * E.out_back((k + 1) / 7), 1)
        E.paste(c, E.text_sprite('ENDS TOMORROW', F('mont800.ttf', 92), E.WHITE, stroke=10), W / 2, 920, pop(k + 2), fade(k + 2))
        E.paste(c, E.text_sprite('see what one treatment can do', F('pf700i.ttf', 62), E.CREAM, stroke=6), W / 2, 1060 + lift(k - 10), 1, fade(k - 10, 4))
        return
    if n.startswith('p'):
        kind, kk, kick, title, price = PAIRS[int(n[1:])]
        E.paste(c, E.text_sprite(kick, F('mont600.ttf', 40), E.GOLD, stroke=6), W / 2, 230, pop(k), fade(k, 2))
        sp = E.text_sprite(title, F('pf800.ttf', 92), 'gold', stroke=8)
        E.paste(c, sp, W / 2, 340, pop(k - 3) * min(1, 1000 / sp.width), fade(k - 3, 2))
        if kind == 'full':
            after = rel > WIPE_AT + .25
            E.paste(c, E.pill_sprite('AFTER' if after else 'BEFORE', F('mont800.ttf', 34), padx=36, pady=16), W / 2, 1560, 1, 1)
        else:
            cb, ca = CARDS[kk]
            E.paste(c, cb, W / 2 - (1 - E.out_cubic((k + 2) / 8)) * 700, 445 + cb.height / 2, 0.6 + 0.4 * E.out_back((k + 2) / 8), fade(k + 2, 3))
            E.paste(c, E.pill_sprite('BEFORE', F('mont800.ttf', 30), padx=30, pady=14), W / 2 - 240, 445 + 40, pop(k - 4), fade(k - 4))
            ka = k - 18
            if ka > -2:
                y2 = 445 + cb.height + 24 + ca.height / 2
                E.paste(c, ca, W / 2 + (1 - E.out_cubic(ka / 8)) * 700, y2, 0.6 + 0.4 * E.out_back(ka / 8), fade(ka, 3))
                E.paste(c, E.pill_sprite('AFTER', F('mont800.ttf', 30), padx=30, pady=14), W / 2 - 250, y2 - ca.height / 2 + 40, pop(ka - 4), fade(ka - 4))
        if price:
            E.paste(c, E.pill_sprite(f'BLACK FRIDAY {price}', F('mont800.ttf', 40), padx=40, pady=18), W / 2, 1680, pop(k - 10), fade(k - 10))
        E.paste(c, E.text_sprite('Real client · shared with permission · results vary', F('mont600.ttf', 26), E.CREAM, stroke=5), W / 2, 1775, 1, 1)
        return
    if n == 'when':
        E.paste(c, E.text_sprite('Book by', F('pf700i.ttf', 80), E.CREAM, stroke=6), W / 2, 620, pop(k - 2), fade(k - 2))
        E.paste(c, E.text_sprite('MONDAY 30.11', F('mont800.ttf', 120), 'gold', stroke=9), W / 2, 760, pop(k - 6), fade(k - 6))
        E.paste(c, E.text_sprite('enjoy it any time until', F('pf700i.ttf', 70), E.CREAM, stroke=6), W / 2, 960, pop(k - 18), fade(k - 18))
        E.paste(c, E.text_sprite('31 JANUARY', F('mont800.ttf', 120), 'gold', stroke=9), W / 2, 1090, pop(k - 22), fade(k - 22))
        E.paste(c, E.text_sprite('gift vouchers valid for 6 months', F('mont600.ttf', 42), E.CREAM, stroke=5), W / 2, 1260, 1, fade(k - 34, 5))
        return
    if n == 'cta':
        E.paste(c, E.text_sprite('SEND ME', F('mont800.ttf', 110), E.WHITE, stroke=9), W / 2, 580, pop(k - 2), fade(k - 2))
        E.paste(c, E.pill_sprite('“BF”', F('mont800.ttf', 150), padx=90, pady=34), W / 2, 800, pop(k - 8, 8), fade(k - 8), rot=-3 * (1 - E.out_cubic((k - 8) / 10)))
        E.paste(c, E.text_sprite('I reply within 1 hour', F('pf700i.ttf', 72), E.CREAM, stroke=6), W / 2, 990 + lift(k - 16), 1, fade(k - 16, 4))
        E.paste(c, E.text_sprite('Ends Monday at midnight', F('mont600.ttf', 42), (220, 205, 185), stroke=5), W / 2, 1120, 1, fade(k - 24, 4))
        E.paste(c, E.logo, W / 2, 1330, 1, fade(k - 30, 6))

PAIR_N = [f'p{i}' for i in range(len(PAIRS))]
SLAMS = [0] + [T0[n] + (WIPE_AT + .5 if PAIRS[i][0] == 'full' else 18 / FPS) for i, n in enumerate(PAIR_N)] + [T0['cta'] + 8 / FPS]
TRANS = {T0[n]: ('flash' if i == 0 else 'whip') for i, n in enumerate(PAIR_N)}
TRANS[T0['when']] = 'zoom'; TRANS[T0['cta']] = 'zoom'

def render_video(path):
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                            '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', path], stdin=subprocess.PIPE)
    bounds = {int(round(v * FPS)): k for v, k in TRANS.items()}
    for fi in range(NF):
        t = fi / FPS
        n = max((s for s in SEGS if T0[s[0]] <= t + 1e-6), key=lambda s: T0[s[0]])[0]; dur = dict(SEGS)[n]; rel = t - T0[n]
        f = bg(n, rel, dur)
        for b, kind in bounds.items():
            d = fi - b
            if kind == 'whip' and -4 <= d < 4:
                sh = [-40, -140, -330, -620][d + 4] if d < 0 else [620, 330, 140, 40][d]
                f = E.motion_blur(np.roll(f, sh, 1), abs(sh) * .5)
            if kind == 'zoom' and -4 <= d < 5:
                if d < 0: f = cv2.GaussianBlur(zoom(f, 1 + .1 * (d + 5) / 4), (0, 0), 2 + 3 * (d + 5))
                else: f = zoom(f, 1.25 - .25 * E.out_cubic(d / 5))
            if kind == 'flash' and 0 <= d < 6:
                a = (1 - d / 6) ** 1.5 * .85; f = (f.astype(np.float32) * (1 - a) + 255 * a).astype(np.uint8)
        for ts in SLAMS:
            d = t - ts
            if 0 <= d < .18:
                amp = 12 * (1 - d / .18); f = np.roll(np.roll(f, int(amp * math.sin(d * 90)), 1), int(amp * math.cos(d * 70)), 0)
        c = Image.fromarray(np.ascontiguousarray(f)).convert('RGBA')
        if n != 'cta': c.alpha_composite(TOPG); c.alpha_composite(BOTG)
        overlay(c, n, rel)
        ImageDraw.Draw(c).rectangle((0, 0, int(W * (fi + 1) / NF), 8), fill=E.GOLD + (230,))
        enc.stdin.write(np.array(c.convert('RGB')).tobytes())
    enc.stdin.close(); enc.wait()

def render_audio(path):
    L = int((TOTAL + 1) * SR); tr = np.zeros(L)
    def add(x, t, g=1.0):
        i = int(max(0, t) * SR); x = x[:L - i]; tr[i:i + len(x)] += x * g
    tk = E.tick()
    for i in range(int(T0['when'] / .5)): add(tk * (1 if i % 2 == 0 else .6), i * .5, .4)
    add(E.boom(1.0), 0, .9); add(E.pop(), 3 / FPS, .45); add(E.pop(f0=1500), 12 / FPS, .4)
    for i, n in enumerate(PAIR_N):
        add(E.whoosh(.35), T0[n] - .12, .6); add(E.pop(), T0[n] + 1 / FPS, .35)
        hit = T0[n] + (WIPE_AT if PAIRS[i][0] == 'full' else 12 / FPS)
        add(E.whoosh(.5), hit, .5); add(E.ding(1760, .9), hit + .45, .3)
        if PAIRS[i][4]: add(E.kaching(), T0[n] + 10 / FPS, .35)
    add(E.whoosh(.5), T0['when'] - .2, .6); add(E.pop(), T0['when'] + 6 / FPS, .45); add(E.pop(f0=1500), T0['when'] + 22 / FPS, .45)
    add(E.whoosh(.5), T0['cta'] - .2, .8); add(E.boom(.8), T0['cta'] + 8 / FPS, .6); add(E.ding(2093, 1.4), T0['cta'] + 16 / FPS, .45)
    mix = tr[:int(TOTAL * SR)] * 1.7; fo = int(.3 * SR); mix[-fo:] *= np.linspace(1, 0, fo)
    wavfile.write(path, SR, (np.tanh(mix * 1.2) / np.tanh(1.2) * .9).astype(np.float32))

if __name__ == '__main__':
    out = sys.argv[1]; base = out[:-4]
    render_audio(base + '.wav'); render_video(base + '_v.mp4')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', base + '_v.mp4', '-i', base + '.wav', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
                    '-movflags', '+faststart', '-shortest', out], check=True)
    print('done', TOTAL)
