// Try-on + buy preview on the rig5 character. 1080x1080, 60 fps.
const R = require('./rig5.js');
const fs = require('fs');
const { chromium } = require('playwright');
const { execSync } = require('child_process');
const dir = __dirname, out = dir + '/frames5';
const FPS = 60, T = 9.8, N = Math.round(T * FPS);
const ONLY = process.argv[2] ? process.argv[2].split(',').map(Number) : null;   // render only these frame numbers (audit)
if (!ONLY) { fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out); }

// ---------------- easing + tracks
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const Ez = {
  lin: x => x, io: x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2,
  out: x => 1 - Math.pow(1 - x, 3), snap: x => 1 - Math.pow(1 - x, 5), in: x => x * x * x,
  back: x => { const c1 = 1.8, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); },
  soft: x => { const c1 = 1.1, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); },
};
const tr = keys => t => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) {
    const [t0, v0] = keys[i - 1], [t1, v1, e] = keys[i];
    return v0 + (v1 - v0) * Ez[e || 'io']((t - t0) / (t1 - t0));
  }
  return keys[keys.length - 1][1];
};
const st = keys => t => { let v = keys[0][1]; for (const k of keys) if (t >= k[0]) v = k[1]; return v; };
const pulse = (t, a, d) => { const x = (t - a) / d; return x < 0 || x > 1 ? 0 : x < .4 ? x / .4 : 1 - (x - .4) / .6; };

// ---------------- the performance (times in seconds, body units: head = 100 wide)
const TAP1 = 1.35, SWAP = 1.99, TAP2 = 4.40, RELEASE = 5.25;
const K = {
  y: tr([[0, 0], [1.62, 0], [1.80, -36, 'out'], [1.86, -38, 'lin'], [2.0, 0, 'in'], [5.22, 0], [5.48, -58, 'out'], [5.66, -62, 'lin'], [5.92, 0, 'in'], [9.8, 0]]),
  sq: tr([[0, 0], [1.42, 0], [1.56, .09, 'out'], [1.62, .09], [1.70, -.07, 'snap'], [1.86, 0, 'io'], [1.98, 0], [2.03, .11, 'out'], [2.16, -.035, 'io'], [2.30, 0, 'io'],
    [2.78, 0], [2.86, -.025, 'out'], [3.0, 0], [4.48, 0], [4.70, .13, 'out'], [5.18, .14], [5.25, -.11, 'snap'], [5.46, 0, 'io'], [5.90, 0], [5.95, .13, 'out'], [6.10, -.04, 'io'], [6.26, 0, 'io'], [9.8, 0]]),
  lean: tr([[0, 0], [1.42, 0], [1.56, 2], [1.70, -1], [1.9, 0], [3.1, 0], [3.3, -2], [3.6, -2], [3.8, 2], [4.1, 0], [6.3, 0], [6.5, -3], [7.2, -3], [7.5, 0], [9.8, 0]]),
  nod: tr([[0, 0], [.28, 0], [.40, .28, 'snap'], [.78, .28], [.90, 0, 'snap'], [1.38, 0], [1.46, .38, 'snap'], [1.62, .38], [1.70, -.12], [2.22, 0], [2.30, .8, 'out'], [2.62, .8], [2.72, -.18, 'snap'], [2.86, 0, 'io'],
    [4.42, 0], [4.50, .35, 'snap'], [4.66, .2], [5.0, .1], [5.25, -.1], [5.5, 0], [9.8, 0]]),
  tilt: tr([[0, 0], [.3, 2], [.8, 0], [1.4, 0], [1.6, 0], [2.3, 0], [2.74, -7, 'back'], [3.05, -4], [3.4, -3], [3.7, 3], [4.05, 0], [4.45, 0], [4.6, 4], [5.2, 3], [5.3, 0], [6.3, 0], [6.4, -5, 'out'], [6.6, 3], [6.85, -4], [7.1, 3], [7.35, 0], [8.35, 0], [8.5, 7, 'back'], [8.9, 7], [9.1, 0], [9.8, 0]]),
  turn: tr([[0, 0], [3.16, 0], [3.42, .9, 'back'], [3.62, .9], [3.88, -.9, 'back'], [4.02, -.9], [4.24, 0, 'soft'], [9.8, 0]]),
  lookX: tr([[0, 0], [.26, 0], [.32, .05, 'snap'], [.8, .05], [.86, 0, 'snap'], [3.08, 0], [3.14, 1, 'snap'], [3.56, 1], [3.62, -1, 'snap'], [3.98, -1], [4.04, 0, 'snap'], [9.8, 0]]),
  lookY: tr([[0, 0], [.26, 0], [.32, .95, 'snap'], [.8, .95], [.86, 0, 'snap'], [1.36, 0], [1.42, 1, 'snap'], [1.62, 1], [1.7, 0, 'snap'], [2.24, 0], [2.30, 1, 'snap'], [2.62, 1], [2.70, 0, 'snap'],
    [4.40, 0], [4.46, 1, 'snap'], [4.62, 1], [5.1, .2, 'io'], [5.2, .5], [5.26, 0, 'snap'], [9.8, 0]]),
  pupil: tr([[0, 1], [1.38, 1], [1.44, .8, 'snap'], [1.62, .8], [1.7, 1], [2.28, 1], [2.34, .82, 'snap'], [2.66, .82], [2.72, 1.12, 'snap'], [3.0, 1], [4.44, 1], [4.50, .78, 'snap'], [5.2, .9], [5.3, 1], [9.8, 1]]),
  lid: tr([[0, .1], [1.38, .1], [1.44, 0, 'snap'], [2.7, 0], [2.8, .08], [4.42, .08], [4.48, 0, 'snap'], [5.3, 0], [6.2, .08], [9.8, .1]]),
  cheek: tr([[0, .15], [1.38, .15], [1.44, 0, 'snap'], [2.68, 0], [2.76, .5, 'snap'], [3.1, .38], [4.3, .38], [4.44, 0, 'snap'], [5.9, 0], [6.1, .5, 'snap'], [7.4, .4], [8.3, .3], [8.45, .45], [9.1, .3], [9.8, .3]]),
  mOpen: tr([[0, 0], [1.40, 0], [1.48, .35, 'snap'], [1.64, .4], [1.72, .9, 'snap'], [2.1, .6], [2.30, .55], [2.6, .65], [2.7, 1], [4.46, 1], [4.52, .45, 'snap'], [5.18, .6], [5.25, 1, 'snap'], [6.0, 1], [6.1, .8], [7.2, .8], [9.8, .8]]),
  aLx: tr([[0, -80], [1.40, -80], [1.56, -66, 'out'], [1.64, -66], [1.76, -88, 'out'], [1.98, -90], [2.08, -100, 'out'], [2.24, -104], [2.84, -104], [2.98, -94, 'back'], [4.46, -94], [4.62, -34, 'out'], [5.20, -36], [5.32, -92, 'snap'], [5.9, -96], [6.08, -104, 'out'], [6.3, -82, 'io'], [9.8, -82]]),
  aLy: tr([[0, 170], [1.40, 170], [1.56, 164, 'out'], [1.64, 164], [1.76, -60, 'out'], [1.98, -56], [2.08, 40, 'out'], [2.24, 150, 'io'], [2.84, 150], [2.98, 150, 'back'], [4.46, 150], [4.62, 58, 'out'], [5.20, 62], [5.32, -66, 'snap'], [5.9, -62], [6.08, 30, 'out'], [6.3, 170, 'io'], [9.8, 170]]),
  aLb: tr([[0, 0], [2.84, 0], [2.98, .8], [4.46, .8], [4.62, .72], [5.24, .72], [5.30, 0, 'snap'], [9.8, 0]]),
  aRx: tr([[0, 80], [1.42, 80], [1.58, 66, 'out'], [1.66, 66], [1.78, 88, 'out'], [2.0, 90], [2.10, 100, 'out'], [2.26, 104], [2.86, 104], [3.0, 94, 'back'], [4.48, 94], [4.64, 34, 'out'], [5.22, 36], [5.34, 92, 'snap'], [5.92, 96], [6.10, 104, 'out'], [6.36, 92, 'io'], [7.28, 92], [7.56, 80, 'io'], [9.8, 80]]),
  aRy: tr([[0, 170], [1.42, 170], [1.58, 164, 'out'], [1.66, 164], [1.78, -60, 'out'], [2.0, -56], [2.10, 40, 'out'], [2.26, 150, 'io'], [2.86, 150], [3.0, 150, 'back'], [4.48, 150], [4.64, 58, 'out'], [5.22, 62], [5.34, -66, 'snap'], [5.92, -62], [6.10, 30, 'out'], [6.36, -14, 'back'], [7.28, -14], [7.56, 170, 'io'], [9.8, 170]]),
  aRb: tr([[0, 0], [2.86, 0], [3.0, .8], [4.48, .8], [4.64, .72], [5.26, .72], [5.32, 0, 'snap'], [6.2, 0], [6.36, .5], [7.28, .5], [7.5, 0], [9.8, 0]]),
  wave: tr([[0, 0], [6.36, 0], [6.42, 1], [7.1, 1], [7.28, 0], [9.8, 0]]),
  idle: tr([[0, 1], [1.38, 1], [1.45, 0], [2.9, 0], [3.1, 1], [4.4, 1], [4.46, 0], [6.3, 0], [6.6, 1], [9.8, 1]]),
};
const S = {
  mouth: st([[0, 'smile'], [1.42, 'o'], [1.70, 'open'], [2.28, 'o'], [2.70, 'grin'], [3.12, 'smile'], [4.24, 'grin'], [4.46, 'o'], [5.25, 'open'], [6.12, 'grin'], [8.4, 'smile'], [9.0, 'grin']]),
  side: st([[0, 1], [3.6, -1], [4.1, 1], [8.4, 1]]),
  closed: st([[0, null], [1.70, 'happy'], [2.2, null], [5.25, 'happy'], [5.98, null]]),
  wink: st([[0, 0], [8.42, 1], [8.95, 0]]),
  handL: st([[0, 'fist']]), handR: st([[0, 'fist'], [6.3, 'wave'], [7.3, 'fist']]),
  frontL: st([[0, false], [4.46, true], [5.30, false]]), frontR: st([[0, false], [4.48, true], [5.32, false]]),
  outfit: st([[0, 'thobe'], [SWAP, 'andalus']]), head: st([[0, 'kufi'], [SWAP, 'andalus']]),
  bought: st([[0, false], [RELEASE + .08, true]]), tile: st([[0, 0], [TAP1 + .05, 1]]),
};
const BLINKS = [1.02, 3.18, 3.66, 7.0, 7.9, 9.3];
const ARRIVE = Array.from({ length: 8 }, (_, i) => TAP2 + .18 + i * .075 + .42);
const landBump = t => ARRIVE.reduce((m, a) => m + 3 * pulse(t, a, .12), 0);   // each star knocks him down a touch
// ---------------- follow-through springs (simulated once, frame by frame)
const sim = { headY: [], plume: [], hem: [], twist: [] };
{
  let hy = 0, hv = 0, p = 0, pv = 0, h = 0, hvv = 0, py = 0, pvy = 0, pt = 0, tw = 0, twv = 0;
  const dt = 1 / FPS;
  for (let i = 0; i <= N; i++) {
    const t = i / FPS, y = K.y(t) + landBump(t), vy = (y - py) / dt, ay = (vy - pvy) / dt, tn = K.turn(t), tv = (tn - pt) / dt;
    // head lags the body a touch (overlapping action)
    const ah = -340 * hy - 20 * hv - ay * .018; hv += ah * dt; hy += hv * dt;
    // plume: thrown by vertical acceleration and by turning
    const ap = -220 * p - 9 * pv + ay * .03 - tv * 140; pv += ap * dt; p += pv * dt;
    // robe hem: sways from vertical moves and lean
    const ahm = -260 * h - 12 * hvv + ay * .004 - (K.lean(t) - K.lean(t - dt)) / dt * 2.5; hvv += ahm * dt; h += hvv * dt;
    // the shoulders follow the head a beat later
    const atw = -150 * (tw - tn * .55) - 17 * twv; twv += atw * dt; tw += twv * dt;
    sim.twist.push(tw);
    sim.headY.push(clamp(hy, -8, 8)); sim.plume.push(clamp(p, -18, 18)); sim.hem.push(clamp(h, -6, 6));
    py = y; pvy = vy; pt = tn;
  }
}
// ---------------- scene pieces
const W = 1080, GROUND = 640, SC = 1.55;
const chestY = t => GROUND + (K.y(t) + 96 - 216) * SC;
const star = (x, y, r, c, rot = 0) => `<path transform="translate(${x},${y}) rotate(${rot})" d="M0,${-r} Q${r * .2},${-r * .2} ${r},0 Q${r * .2},${r * .2} 0,${r} Q${-r * .2},${r * .2} ${-r},0 Q${-r * .2},${-r * .2} 0,${-r}Z" fill="${c}" stroke="${c}" stroke-width="${r * .22}" stroke-linejoin="round"/>`;
const txt = (x, y, s, size, c, w = 900, anchor = 'middle', ls = 0) => `<text x="${x}" y="${y}" font-family="N" font-weight="${w}" font-size="${size}" fill="${c}" text-anchor="${anchor}" letter-spacing="${ls}">${s}</text>`;
const rr = (x, y, w, h, r, c, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${extra}/>`;
const MANB = { who: 'man', skin: 3, hairC: 0, beard: 'short' };
function tile(i, t) {
  const x = 48 + i * 336, y = 698, w = 312, h = 206;
  const sel = S.tile(t) === i, press = i === 1 ? pulse(t, TAP1, .16) : 0;
  const dy = press * 5, bb = 6 - press * 5;
  const [bg, bd, bot] = sel ? ['#DDF4FF', '#84D8FF', '#1CB0F6'] : ['#FFFFFF', '#E5E5E5', '#E5E5E5'];
  const items = [{ outfit: 'thobe', head: 'kufi', name: 'Classic thobe' }, { outfit: 'andalus', head: 'andalus', name: 'Robe of Andalus', tag: ['LEGENDARY', '#FF9600'], price: '1,800' }, { outfit: 'nightsky', head: 'andalus', name: 'Night sky robe', tag: ['MYTHIC', '#9069CD'], price: '3,200' }][i];
  const cid = 'tc' + i;
  let s = `<g transform="translate(0,${dy})">${rr(x, y + bb, w, h, 30, bot)}${rr(x, y, w, h, 30, bd)}${rr(x + 3, y + 3, w - 6, h - 6, 27, bg)}`;
  s += `<clipPath id="${cid}">${rr(x + 3, y + 3, w - 6, 144, 27, '#000')}</clipPath><g clip-path="url(#${cid})"><g transform="translate(${x + w / 2},${y + 72}) scale(.6)">${R.character({ ...MANB, outfit: items.outfit, head: items.head }, { eyes: { lid: .1, cheek: .2 }, mouth: { shape: 'smile' } })}</g></g>`;
  s += txt(x + w / 2, y + 170, items.name, 25, '#4B4B4B', 900);
  const owned = i === 0 || (i === 1 && S.bought(t));
  s += owned ? txt(x + w / 2, y + 196, 'OWNED ✓', 19, '#2FB56E', 900, 'middle', 1) : `${star(x + w / 2 - 44, y + 189, 11, '#FFB100')}${txt(x + w / 2 + 12, y + 197, items.price, 23, '#FF9600', 900)}`;
  if (items.tag) s += `${rr(x + 14, y + 14, items.tag[0].length * 12.4 + 22, 30, 15, items.tag[1])}${txt(x + 25, y + 36, items.tag[0], 17, '#fff', 900, 'start', 1)}`;
  return s + '</g>';
}
function button(t) {
  const x = 48, y = 930, w = 984, h = 90;
  const press = pulse(t, TAP2, .16), dy = press * 6;
  const tryOn = S.tile(t) === 1, bought = S.bought(t);
  const pop = bought ? 1 + .06 * Math.sin(Math.PI * clamp((t - RELEASE - .08) / .25)) : tryOn ? 1 + .05 * Math.sin(Math.PI * clamp((t - TAP1 - .05) / .22)) : 1;
  const [c, d, tc, label] = bought ? ['#2FC37A', '#1D9A5C', '#fff', 'WEARING IT ✓'] : tryOn ? ['#FFC800', '#E5A500', '#6B4100', null] : ['#E5E5E5', '#CFCFCF', '#AFAFAF', 'PICK SOMETHING TO TRY'];
  let s = `<g transform="translate(${W / 2},${y + h / 2}) scale(${pop}) translate(${-W / 2},${-y - h / 2})"><g transform="translate(0,${dy})">${rr(x, y + 8 - dy * 1.2, w, h, 26, d)}${rr(x, y, w, h, 26, c)}`;
  s += label ? txt(W / 2, y + 58, label, 36, tc, 900, 'middle', 1.5) : `${txt(W / 2 - 40, y + 58, 'GET FOR', 36, tc, 900, 'middle', 1.5)}${star(W / 2 + 66, y + 45, 17, tc)}${txt(W / 2 + 146, y + 58, '1,800', 36, tc, 900, 'middle', 1)}`;
  return s + '</g></g>';
}
// confetti: rounded shapes only
const CONF = (() => {
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const cols = ['#FFC800', '#FF4B4B', '#1CB0F6', '#2FC37A', '#CE82FF', '#FF9600'];
  return Array.from({ length: 44 }, (_, i) => {
    const a = -Math.PI / 2 + (rnd() - .5) * 3.4, v = 760 + rnd() * 700;
    return { vx: Math.cos(a) * v, vy: Math.sin(a) * v, c: cols[i % cols.length], k: i % 3, rot: rnd() * 360, vr: (rnd() - .5) * 720, life: 1.0 + rnd() * .6, d: rnd() * .06 };
  });
})();
function confetti(t, cx, cy) {
  let s = '';
  for (const p of CONF) {
    const u = t - RELEASE - .02 - p.d; if (u < 0 || u > p.life) continue;
    const x = cx + p.vx * u, y = cy + p.vy * u + 1500 * u * u * .5, sc = Math.min(1, u / .07) * Math.min(1, (p.life - u) / .25);
    const g = p.k === 0 ? `<circle r="8" fill="${p.c}"/>` : p.k === 1 ? `<rect x="-10" y="-5.5" width="20" height="11" rx="5" fill="${p.c}"/>` : `<path d="M0,-9 L8,6 L-8,6Z" fill="${p.c}" stroke="${p.c}" stroke-width="5" stroke-linejoin="round"/>`;
    s += `<g transform="translate(${x},${y}) rotate(${p.rot + p.vr * u}) scale(${sc})">${g}</g>`;
  }
  return s;
}
// try-on cloud: white circles pop in, cover the body, pop away
const PUFF = [[0, -150, 74], [-120, -176, 46], [124, -172, 46], [-70, -120, 70], [74, -118, 70], [0, 10, 96], [-118, -40, 62], [120, -34, 62], [-96, 60, 66], [96, 62, 66], [-40, 120, 64], [44, 124, 64], [-150, 110, 40], [150, 108, 40], [-64, 196, 58], [66, 198, 58], [0, 206, 62]].map(([x, y, r]) => [x * 1.2, y * 1.2, r * 1.2]);
function cloud(t, cx, cy) {
  let s = '';
  const order = PUFF.map((p, i) => [p[1], i]).sort((u, v) => u[0] - v[0]).map(x => x[1]);
  PUFF.forEach(([dx, dy, r], i) => {
    const a = 1.70 + i * .008, b = 2.08 + order.indexOf(i) * .014;
    let k = 0;
    if (t >= a && t < b) k = Ez.back(clamp((t - a) / .14));
    else if (t >= b) k = 1 - Ez.in(clamp((t - b) / .14));
    if (k > .001) s += `<circle cx="${cx + dx * (1 + .1 * (1 - k))}" cy="${cy + dy}" r="${r * k}" fill="${i % 3 ? '#FFFFFF' : '#F4F1FF'}"/>`;
  });
  return s;
}
function sparkles(t, list) { // pop in, twinkle, pop out
  return list.map(([x, y, r, a, c]) => { const u = (t - a) / .5; if (u < 0 || u > 1) return ''; const k = u < .3 ? Ez.back(u / .3) : 1 - Ez.in((u - .3) / .7); return star(x, y, r * k, c || '#FFC800', u * 40); }).join('');
}
function flyStars(t) {
  let s = '';
  for (let i = 0; i < 8; i++) {
    const a = TAP2 + .18 + i * .075, d = .42, u = (t - a) / d;
    if (u < 0 || u > 1) continue;
    const e = Ez.io(u), x0 = 540 + (i - 3.5) * 46, y0 = 975, x1 = 540, y1 = chestY(a + d), side = i % 2 ? 1 : -1;
    const x = x0 + (x1 - x0) * e + side * Math.sin(Math.PI * e) * (120 + i * 8), y = y0 + (y1 - y0) * e - Math.sin(Math.PI * e) * 90;
    const sc = u < .15 ? Ez.back(u / .15) : u > .85 ? 1 - (u - .85) / .15 : 1;
    s += star(x, y, 20 * sc, '#FFC800', u * 180);
  }
  return s;
}
function arrivals(t) { // little light rings on the chest as each star lands
  let s = '';
  for (let i = 0; i < 8; i++) {
    const a = TAP2 + .18 + i * .075 + .42, u = (t - a) / .25;
    if (u < 0 || u > 1) continue;
    s += `<circle cx="540" cy="420" r="${18 + u * 46}" fill="none" stroke="#FFE07A" stroke-width="${10 * (1 - u)}"/>`;
  }
  return s;
}
function balance(t) {
  const u = Ez.io(clamp((t - TAP2 - .6) / .72));
  const v = Math.round(2450 - 1800 * u);
  const bump = 1 + .12 * Math.sin(Math.PI * clamp((t - TAP2 - .6) / .72)) * (u < 1 ? 1 : 0);
  return `<g transform="translate(905,69) scale(${bump}) translate(-905,-69)">${star(860, 66, 22, '#FFB100')}${txt(895, 80, v.toLocaleString('en-US'), 38, '#FF9600', 900, 'start')}</g>`;
}
function frame(t, i) {
  const cx = 540;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${W}" viewBox="0 0 ${W} ${W}">${rr(0, 0, W, W, 0, '#FFFFFF')}`;
  s += txt(64, 84, 'Shop', 48, '#3C3C3C', 900, 'start') + balance(t);
  // stage
  s += rr(48, 116, 984, 560, 40, '#EFEAFF');
  const bought = S.bought(t);
  const aur = bought ? Ez.back(clamp((t - RELEASE - .05) / .3)) : 0;
  const breathe = Math.sin(t * Math.PI * 2 / 2.4);
  s += `<circle cx="${cx}" cy="420" r="236" fill="#F7F4FF"/>`;
  if (aur > 0) s += `<circle cx="${cx}" cy="420" r="${242 * aur * (1 + .02 * breathe)}" fill="#FFF3CC"/><circle cx="${cx}" cy="420" r="${172 * aur * (1 - .02 * breathe)}" fill="#FFE9A3"/>`;
  // shadow pill shrinks as the character leaves the ground
  const y = K.y(t) + landBump(t), lift = clamp(-K.y(t) / 70);
  s += `<g transform="translate(${cx},${GROUND + 4})">${R.shadow(230 * (1 - .45 * lift) * (1 + K.sq(t) * .5), '#D9CFFB')}</g>`;
  if (bought) s += sparkles(t, [[300, 260, 16, RELEASE + .3], [800, 230, 20, RELEASE + .45], [780, 520, 14, RELEASE + .7], [300, 520, 12, RELEASE + .9], [820, 330, 12, 7.6], [260, 340, 14, 8.2], [790, 500, 12, 8.9]]);
  s += confetti(t, cx, chestY(RELEASE + .05) - 40);
  // the character
  const tt = t, idle = K.idle(t);
  const wave = K.wave(t), wv = Math.sin((t - 6.36) * Math.PI * 2 * 3.1);
  const blink = Math.max(...BLINKS.map(b => pulse(t, b, .14)));
  const pose = {
    y, sq: K.sq(t) + idle * .012 * breathe, lean: K.lean(t), hem: sim.hem[i], plume: sim.plume[i], headY: sim.headY[i] - idle * 1.2 * breathe,
    twist: sim.twist[i], nod: K.nod(t), tilt: K.tilt(t) + idle * 1.2 * Math.sin(t * 1.3), turn: K.turn(t),
    eyes: { lookX: K.lookX(t), lookY: K.lookY(t), pupil: K.pupil(t), lid: K.lid(t), cheek: K.cheek(t), closed: S.closed(t), blink, wink: S.wink(t) ? 1 : 0, sparkle: bought && t < 6.2 },
    mouth: { shape: S.mouth(t), open: K.mOpen(t), side: S.side(t) },
    armL: { x: K.aLx(t) + idle * 1.5 * breathe, y: K.aLy(t), bend: K.aLb(t), hand: S.handL(t), front: S.frontL(t) },
    armR: { x: K.aRx(t) + wave * 10 * wv - idle * 1.5 * breathe, y: K.aRy(t) - wave * 4 * Math.abs(wv), bend: K.aRb(t) + wave * .12 * wv, hand: S.handR(t), front: S.frontR(t) },
  };
  if (wave > 0) pose.tilt += wave * 3 * Math.sin((t - 6.36 - .08) * Math.PI * 2 * 3.1);
  s += `<g transform="translate(${cx},${GROUND}) scale(${SC}) translate(0,-216)">${R.character({ ...MANB, outfit: S.outfit(t), head: S.head(t) }, pose)}</g>`;
  s += cloud(t, cx, GROUND + (K.y(t) + 50 - 216) * SC);
  s += sparkles(t, [[340, 300, 18, 2.12], [740, 260, 22, 2.18], [760, 500, 14, 2.26], [330, 500, 12, 2.3]]);
  // YOURS! pill
  const yo = clamp((t - RELEASE - .1) / .3);
  if (yo > 0) { const k = Ez.back(yo); s += `<g transform="translate(226,206) rotate(${-8 - 10 * (1 - yo)}) scale(${k})">${rr(-112, -30, 224, 68, 34, '#E08600')}${rr(-112, -36, 224, 68, 34, '#FF9600')}${txt(0, 10, 'YOURS!', 36, '#fff', 900, 'middle', 2)}</g>`; }
  // tiles + button + taps
  for (let k = 0; k < 3; k++) s += tile(k, t);
  s += button(t) + flyStars(t);
  [[TAP1, 540, 800], [TAP2, 540, 975]].forEach(([a, x, yy]) => { const u = (t - a) / .35; if (u >= 0 && u <= 1) s += `<circle cx="${x}" cy="${yy}" r="${20 + 46 * Ez.out(u)}" fill="#3C3C3C" fill-opacity="${.16 * (1 - u)}"/><circle cx="${x}" cy="${yy}" r="${16 * (1 - u * .4)}" fill="#3C3C3C" fill-opacity="${.22 * (1 - u)}"/>`; });
  return s + '</svg>';
}
module.exports = { frame, N, FPS, K, S, TAP1, TAP2, RELEASE, SWAP };
if (require.main === module) (async () => {
  const br = await chromium.launch();
  const p = await br.newPage({ viewport: { width: W, height: W }, deviceScaleFactor: 1 });
  fs.writeFileSync(dir + '/anim5.html', `<html><head><meta charset="utf-8"><style>@font-face{font-family:N;src:url(Nunito-latin.woff2);font-weight:200 1000}body{margin:0;overflow:hidden}</style></head><body>${frame(0, 0)}</body></html>`);
  await p.goto('file://' + dir + '/anim5.html');
  await p.waitForTimeout(400);
  const list = ONLY || Array.from({ length: N }, (_, i) => i);
  for (const i of list) { await p.evaluate(h => { document.body.innerHTML = h; }, frame(i / FPS, i)); await p.screenshot({ path: `${out}/f${String(i).padStart(4, '0')}.png` }); }
  await br.close();
  if (!ONLY) execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${out}/f%04d.png -c:v libx264 -pix_fmt yuv420p -crf 18 -preset slow ${dir}/try-on-buy-v5-silent.mp4`);
  console.log('done', list.length);
})();
