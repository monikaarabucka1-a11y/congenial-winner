// realistyczna gałązka jodły/świerku (SVG, proceduralnie)
let seed = 11; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
const G = ['#22382a', '#2c4632', '#35543a', '#3f6142', '#4b6f4a', '#5b7e55', '#6d8f62'];
function twig(x0, y0, ang, len, dens, out) {
  const ex = x0 + Math.cos(ang) * len, ey = y0 + Math.sin(ang) * len;
  const cx = x0 + Math.cos(ang - .12) * len * .5, cy = y0 + Math.sin(ang - .12) * len * .5;
  const pt = t => [(1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * ex, (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * ey];
  out.stem.push(`<path d="M${x0} ${y0}Q${cx} ${cy} ${ex} ${ey}" stroke="#5a4630" stroke-width="${Math.max(1.5, len / 60)}" fill="none" stroke-linecap="round"/>`);
  const n = Math.floor(len / dens);
  for (let i = 0; i < n; i++) {
    const t = i / n, [px, py] = pt(t), nl = (14 + 16 * Math.sin(Math.PI * Math.min(1, t + .15))) * (len > 200 ? 1.15 : 1);
    for (const side of [-1, 1]) for (let k = 0; k < 2; k++) {
      const a = ang + side * (0.75 + rnd() * .5) - .15 + (k ? .25 : 0) * side, l = nl * (.75 + rnd() * .4);
      const c = G[Math.floor(rnd() * (G.length - (k ? 2 : 0))) + (k ? 2 : 0)];
      out.ndl.push(`<path d="M${px.toFixed(1)} ${py.toFixed(1)}l${(Math.cos(a) * l).toFixed(1)} ${(Math.sin(a) * l).toFixed(1)}" stroke="${c}" stroke-width="${(2 + rnd() * 1.4).toFixed(1)}" stroke-linecap="round"/>`);
      if (rnd() < .06) out.frost.push(`<circle cx="${(px + Math.cos(a) * l).toFixed(1)}" cy="${(py + Math.sin(a) * l).toFixed(1)}" r="${(1 + rnd() * 1.6).toFixed(1)}" fill="#fff" opacity=".8"/>`);
    }
  }
  // tip needles
  for (let k = 0; k < 6; k++) { const a = ang + (rnd() - .5) * .9, l = 16 + rnd() * 8; out.ndl.push(`<path d="M${ex} ${ey}l${Math.cos(a) * l} ${Math.sin(a) * l}" stroke="${G[4 + Math.floor(rnd() * 3)]}" stroke-width="2.4" stroke-linecap="round"/>`); }
  return pt;
}
// gałąź: główny pęd + boczne gałązki; (x,y) start, ang kierunek (rad), len długość
function branch(x, y, ang, len, {blur = 0, s = 1, sd = 11} = {}) {
  seed = sd; const out = {stem: [], ndl: [], frost: []};
  const pt = twig(0, 0, 0, len, 9, out);
  const n = Math.floor(len / 70);
  for (let i = 1; i <= n; i++) {
    const t = i / (n + 1), [px, py] = pt(t), sl = len * (.42 - t * .28);
    for (const side of [-1, 1]) twig(px, py, side * (.7 + rnd() * .25) - .05, sl * (.8 + rnd() * .3), 8, out);
  }
  const w = len * 1.4;
  return `<svg class="a" style="left:${x}px;top:${y}px;overflow:visible;${blur ? `filter:blur(${blur}px)` : 'filter:drop-shadow(0 14px 14px rgba(40,30,15,.35))'}" width="1" height="1"><g transform="rotate(${ang}) scale(${s})">${out.stem.join('')}${out.ndl.join('')}${out.frost.join('')}</g></svg>`;
}
// szklana bombka z refleksem
const glassBauble = (x, y, len, r, tone = 'gold') => {
  const g = tone === 'gold' ? ['#fff6df', '#e8c98d', '#b88a45', '#6e4c1e'] : ['#ffffff', '#e9e4dc', '#b9b0a2', '#6d665c'];
  return `<div class="a" style="left:${x}px;top:${y}px;width:1px;height:${len}px;background:rgba(150,120,80,.7)"></div>
  <div class="a" style="left:${x - r * .22}px;top:${y + len}px;width:${r * .44}px;height:${r * .3}px;border-radius:3px 3px 1px 1px;background:linear-gradient(90deg,#7a5a2c,#e8cf9c 45%,#8c6a36)"></div>
  <div class="a" style="left:${x - r}px;top:${y + len + r * .22}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:radial-gradient(circle at 34% 30%,${g[0]} 0%,${g[1]} 18%,${g[2]} 55%,${g[3]} 100%);box-shadow:0 ${r * .5}px ${r * .8}px -${r * .2}px rgba(60,40,15,.45),inset -${r * .15}px -${r * .2}px ${r * .4}px rgba(0,0,0,.18)">
   <div style="position:absolute;left:22%;top:16%;width:26%;height:16%;border-radius:50%;background:rgba(255,255,255,.75);filter:blur(${r * .06}px);transform:rotate(-30deg)"></div>
   <div style="position:absolute;right:18%;bottom:14%;width:30%;height:10%;border-radius:50%;background:rgba(255,240,210,.35);filter:blur(${r * .08}px)"></div></div>`;
};
// ciepłe rozmyte światełka (bokeh)
const warmLights = (pts) => pts.map(([x, y, r, o = .8]) => `<div class="a" style="left:${x - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:radial-gradient(circle,rgba(255,226,160,${o}) 0%,rgba(255,206,120,${o * .45}) 45%,rgba(255,200,110,0) 72%)"></div>`).join('');
module.exports = {branch, glassBauble, warmLights};
