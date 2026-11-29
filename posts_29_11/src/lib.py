# 28.11 — reviews & gift vouchers (dark gold style). Writes HTML pages; render.js screenshots them.
FONT = '<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600;1,700&family=Montserrat:wght@400;500;600;700&display=block" rel="stylesheet"><link rel="stylesheet" href="common.css">'
CSS = '''
.k{font-size:22px;letter-spacing:.32em;color:var(--gold);font-weight:600}
.H{font-family:'Playfair Display',serif;font-weight:800;line-height:1.02}
.H em{font-style:italic;font-weight:600;color:#fbf3e6;-webkit-text-fill-color:#fbf3e6}
.txt{font-size:30px;line-height:1.5;color:#efe6da}.txt b{color:#f6dcae}
.c .txt{position:static;left:auto;right:auto;top:auto}
.pairs{display:flex;gap:16px}
.ph2{flex:1;position:relative;border-radius:22px;overflow:hidden;border:2px solid rgba(216,173,116,.8);box-shadow:0 16px 40px rgba(0,0,0,.5)}
.ph2 img{width:100%;height:100%;object-fit:cover;display:block}
.tg{position:absolute;left:16px;top:14px;transform:none;font-size:16px;padding:8px 16px;letter-spacing:.2em}
.fine2{font-size:20px;color:#9e8f7c}
.stars{font-size:46px;letter-spacing:.25em;color:#f6dcae}
.qt{font-family:'Playfair Display',serif;font-style:italic;font-weight:600;color:#fbf3e6;line-height:1.35}
.qt b{color:#f6dcae}
.who{display:flex;align-items:center;justify-content:center;gap:16px;font-size:23px;letter-spacing:.22em;color:var(--gold);font-weight:600;margin-top:30px}
.who span{width:60px;height:1px;background:var(--gold)}
.voucher{position:relative;border-radius:26px;padding:46px 50px;background:linear-gradient(135deg,#1b140d,#0d0a07 60%,#1b140d);border:2px solid rgba(216,173,116,.85);box-shadow:0 24px 60px rgba(0,0,0,.6),inset 0 0 0 10px rgba(216,173,116,.08);text-align:center;overflow:hidden}
.voucher::before{content:"";position:absolute;top:0;bottom:0;right:50px;width:40px;background:linear-gradient(180deg,#f3d39e,#c9955a,#f3d39e);opacity:.9}
.voucher::after{content:"";position:absolute;left:0;right:0;bottom:40px;height:40px;background:linear-gradient(90deg,#f3d39e,#c9955a,#f3d39e);opacity:.9}
.vin{position:relative;z-index:2}
.bow{position:absolute;right:-6px;bottom:-14px;z-index:3;font-size:130px;filter:drop-shadow(0 6px 10px rgba(0,0,0,.5))}
.zone{position:absolute;left:0;right:0;text-align:center;font-size:22px;letter-spacing:.3em;color:rgba(246,220,174,.85);font-weight:600}
.stk{position:absolute;left:170px;right:170px;background:#fff;border-radius:24px;padding:24px;font-family:-apple-system,Helvetica,Arial,sans-serif;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.4)}
.stk .qq{font-size:30px;font-weight:700;color:#111}
.stk .opts{display:flex;border-top:1px solid #ddd;margin-top:16px}
.stk .opts div{flex:1;padding:18px 0 4px;font-size:28px;font-weight:700;background:linear-gradient(90deg,#c9955a,#e8b878);-webkit-background-clip:text;color:transparent}
.stk .opts div+div{border-left:1px solid #ddd}
'''
REVIEW = ('I’m blown away by the fantastic results after each treatment! <b>My skin never looked better.</b> '
          'Monika has a huge knowledge and provides treatments to the highest standards.')

def post(n, total, inner, bg=''):
    return (f'<!doctype html><html lang="en"><head><meta charset="utf-8">{FONT}<style>html,body{{width:1080px;height:1350px}}{CSS}</style></head><body>'
            f'<div class="c">{bg}<div class="deco"></div><div class="no">{n:02d} / {total:02d}</div>{inner}'
            '<div class="lg"><img src="logo.png"></div></div></body></html>')

def story(inner, bg=''):
    return (f'<!doctype html><html lang="en"><head><meta charset="utf-8">{FONT}<style>{CSS}</style></head><body>'
            f'<div class="s">{bg}<div class="deco"></div>{inner}__STK__<div class="logo" style="bottom:70px;width:230px"><img src="logo.png"></div></div></body></html>')

def blurbg(img, pos='center', br=.35):
    return f'<div style="position:absolute;inset:0;background:url({img}) {pos}/cover;filter:blur(3px) brightness({br});transform:scale(1.05)"></div>'

