# tło: ciepły tynk wenecki + światło z okna z cieniem liści + polerowany marmur
import numpy as np, sys, math
from PIL import Image, ImageFilter, ImageDraw
out, W, H, TY = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
seed = int(sys.argv[5]) if len(sys.argv) > 5 else 4
rng = np.random.default_rng(seed)
y, x = np.mgrid[0:H, 0:W].astype(np.float32)
def fbm(scale, oct=5, w=W, h=H):
    o = np.zeros((h, w), np.float32); amp = 1; tot = 0
    for i in range(oct):
        s = max(scale / 2 ** i, 1.5); gh, gw = int(h / s) + 3, int(w / s) + 3
        g = Image.fromarray((rng.random((gh, gw)) * 255).astype(np.uint8)).resize((int(gw * s) + 1, int(gh * s) + 1), Image.BICUBIC)
        o += np.asarray(g, np.float32)[:h, :w] / 255 * amp; tot += amp; amp *= .55
    return o / tot
def blurimg(a, r): return np.asarray(Image.fromarray(np.clip(a * 255, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r)), np.float32) / 255
# 1. tynk
p1 = fbm(420, 6); p2 = fbm(90, 4)
L = .885 + .07 * (p1 - .5) + .03 * (p2 - .5)
spot = np.exp(-(((x - W * .62) / (W * .8)) ** 2 + ((y - H * .18) / (H * .6)) ** 2))
L = L * (.86 + .2 * spot)
col = np.stack([L * 1.0, L * .945, L * .865], -1)
# 2. światło z okna + cienie liści (maska w niskiej rozdzielczości, rozmyta)
s = 4; mw, mh = W // s, H // s
img = Image.new('L', (mw, mh), 0); d = ImageDraw.Draw(img)
# smuga światła (ukośny prostokąt okna)
def poly_rot(cx, cy, w, h, ang):
    a = math.radians(ang); pts = [(-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2)]
    return [(cx + px * math.cos(a) - py * math.sin(a), cy + px * math.sin(a) + py * math.cos(a)) for px, py in pts]
for k, (cx, cy) in enumerate([(mw * .62, mh * .22), (mw * .86, mh * .36)]):
    d.polygon(poly_rot(cx, cy, mw * .32, mh * .9, 28), fill=255)
light = np.asarray(img.filter(ImageFilter.GaussianBlur(10)), np.float32) / 255
# liście (cień) — gałązki z eliptycznymi liśćmi
sh = Image.new('L', (mw, mh), 0); d2 = ImageDraw.Draw(sh)
def branch(x0, y0, ang, length, nl, size):
    a = math.radians(ang)
    for i in range(nl):
        t = i / nl; bx, by = x0 + math.cos(a) * length * t, y0 + math.sin(a) * length * t
        for side in (-1, 1):
            la = a + side * math.radians(48 + rng.random() * 20); ll = size * (1 - t * .5) * (.8 + rng.random() * .4)
            lx, ly = bx + math.cos(la) * ll * .55, by + math.sin(la) * ll * .55
            pts = [(lx + math.cos(la) * ll * .5 * math.cos(q) - math.sin(la) * ll * .16 * math.sin(q), ly + math.sin(la) * ll * .5 * math.cos(q) + math.cos(la) * ll * .16 * math.sin(q)) for q in np.linspace(0, 2 * math.pi, 24)]
            d2.polygon(pts, fill=255)
        d2.line([(bx, by), (bx + math.cos(a) * length / nl, by + math.sin(a) * length / nl)], fill=255, width=2)
branch(mw * 1.02, -mh * .02, 132, mh * .55, 11, mw * .16)
branch(mw * .80, -mh * .05, 110, mh * .35, 8, mw * .12)
branch(-mw * .05, mh * .05, 40, mh * .3, 8, mw * .11)
leaf = np.asarray(sh.filter(ImageFilter.GaussianBlur(2.6)), np.float32) / 255
light = np.asarray(Image.fromarray((light * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC), np.float32) / 255
leaf = np.asarray(Image.fromarray((leaf * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC), np.float32) / 255
col *= (1 + .10 * light)[..., None]; col += (light * .05)[..., None] * np.array([1, .8, .45])
col *= (1 - leaf[..., None] * np.array([.17, .20, .24]))
# 3. marmur
if TY < H:
    h = H - TY; yy, xx = y[TY:], x[TY:]
    wa = fbm(300, 5, W, h); wb = fbm(300, 5, W, h); wc = fbm(220, 4, W, h)
    u = xx / W + .55 * wa; v = (yy - TY) / h * .55 + .55 * wb
    t = (u * 2.1 + v * 1.1) * 2 * math.pi
    base = fbm(200, 6, W, h)
    v1 = np.exp(-np.abs(np.sin(t + wc * 3.5)) * 34) * (.35 + .65 * fbm(150, 3, W, h))
    v2 = np.exp(-np.abs(np.sin(t * 2.7 + wa * 11)) * 70) * .6
    g = np.exp(-np.abs(np.sin(t * .6 + wb * 8 + 1.3)) * 110)
    m = .965 - .05 * (base - .5) - .20 * v1 - .05 * v2
    mc = np.stack([m, m * .988, m * .972], -1)
    mc = np.stack([blurimg(mc[..., i], .7) for i in range(3)], -1)
    mc += g[..., None] * np.array([-.03, -.10, -.26])
    ry = (yy - TY) / h
    mc += (np.exp(-((ry - .25) / .16) ** 2) * .05 * (1 - np.abs(xx / W - .55) * 1.4))[..., None]
    mc *= (1 - .14 * ry ** 1.4)[..., None]
    mc *= (1 - np.exp(-(yy - TY) / 20) * .22)[..., None]
    col[TY:] = mc
    col[TY - 2:TY + 1] = np.array([1.0, .985, .95])
# 4. winieta + delikatny pył + ziarno
r2 = np.sqrt(((x - W * .55) / W) ** 2 + ((y - H * .4) / H) ** 2)
col *= (1.05 - .38 * r2 ** 1.7)[..., None]
dust = np.zeros((H, W), np.float32)
for i in range(70):
    cx, cy = int(rng.random() * W), int(rng.random() * min(TY, H) * .95); dust[cy, cx] = 1
dust = blurimg(dust, 1) * 4 + blurimg(dust, 4) * 5
col += np.clip(dust, 0, 1)[..., None] * np.array([1, .86, .58]) * .35
col += rng.normal(0, .008, (H, W, 1))
Image.fromarray((np.clip(col, 0, 1) * 255).astype(np.uint8)).save(out, quality=95)
