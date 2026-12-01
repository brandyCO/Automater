// Close-up head turn on the rig5 characters: eyes lead, blink on the turn, the head dips through an arc,
// overshoots and settles, and the shoulders follow a beat later.
const R = require('./rig5.js');
const fs = require('fs');
const { chromium } = require('playwright');
const { execSync } = require('child_process');
const dir = __dirname, out = dir + '/framesT5';
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out);
const FPS = 60, T = 5.2, N = Math.round(T * FPS);
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const io = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
const back = x => { const c1 = 1.5, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const snap = x => 1 - Math.pow(1 - x, 5);
const E = { io, back, snap };
const tr = keys => t => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const [t0, v0] = keys[i - 1], [t1, v1, e] = keys[i]; return v0 + (v1 - v0) * E[e || 'io']((t - t0) / (t1 - t0)); } return keys[keys.length - 1][1]; };
const pulse = (t, a, d) => { const x = (t - a) / d; return x < 0 || x > 1 ? 0 : x < .4 ? x / .4 : 1 - (x - .4) / .6; };
const turn = tr([[0, 0], [.5, 0], [.78, 1, 'back'], [1.7, 1], [2.02, -1, 'back'], [2.95, -1], [3.25, 0, 'back'], [9, 0]]);
const look = tr([[0, 0], [.4, 0], [.46, 1, 'snap'], [1.62, 1], [1.68, -1, 'snap'], [2.88, -1], [2.94, 0, 'snap'], [9, 0]]);
const dip = t => 4 * Math.max(Math.sin(Math.PI * clamp((t - .5) / .28)), Math.sin(Math.PI * clamp((t - 1.7) / .32)), Math.sin(Math.PI * clamp((t - 2.95) / .3)));
const blinks = [.5, 1.71, 2.97, 4.4];
const smile = tr([[0, 0], [3.3, 0], [3.45, 1, 'snap'], [9, 1]]);
// shoulders follow the head through a spring
const tw = []; { let x = 0, v = 0; for (let i = 0; i <= N; i++) { const a = -150 * (x - turn(i / FPS) * .55) - 17 * v; v += a / FPS; x += v / FPS; tw.push(x); } }
const who = [
  { who: 'man', skin: 3, hairC: 0, beard: 'short', head: 'kufi', outfit: 'thobe' },
  { who: 'woman', skin: 1, head: 'hijab', headC: 1, outfit: 'abaya', pin: '#FFC800' },
  { who: 'boy', skin: 4, hairC: 0, head: 'none', outfit: 'sky' },
];
const bgs = ['#E9E2FF', '#DDF4FF', '#FFE9D6'];
function frame(t, i) {
  const bl = Math.max(...blinks.map(b => pulse(t, b, .14))), sm = smile(t);
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540"><rect width="960" height="540" fill="#FFFFFF"/>`;
  who.forEach((w, k) => {
    const cx = 165 + k * 315, G = R.plan(w.who).G, sc = 1.36;
    s += `<rect x="${cx - 150}" y="30" width="300" height="480" rx="36" fill="${bgs[k]}"/>`;
    s += `<g transform="translate(${cx},482)">${R.shadow(180, ['#D5C9FA', '#BFE6FA', '#F7D3B4'][k])}</g>`;
    s += `<g transform="translate(${cx},${482 - G * sc}) scale(${sc})">${R.character(w, {
      turn: turn(t), twist: tw[i], headY: dip(t), tilt: turn(t) * 3, armL: {}, armR: {},
      eyes: { lookX: look(t), blink: bl, lid: .08, cheek: .35 * sm + .1 }, mouth: { shape: sm > .5 ? 'grin' : 'smile', side: turn(t) < -.1 ? -1 : 1 } })}</g>`;
  });
  return s + '</svg>';
}
(async () => {
  const br = await chromium.launch();
  const p = await br.newPage({ viewport: { width: 960, height: 540 }, deviceScaleFactor: 2 });
  await p.setContent(`<html><body style="margin:0;overflow:hidden">${frame(0, 0)}</body></html>`);
  for (let i = 0; i < N; i++) { await p.evaluate(h => { document.body.innerHTML = h; }, frame(i / FPS, i)); await p.screenshot({ path: `${out}/f${String(i).padStart(4, '0')}.png` }); }
  await br.close();
  execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${out}/f%04d.png -c:v libx264 -pix_fmt yuv420p -crf 18 -preset slow ${dir}/head-turn-v5.mp4`);
  console.log('done', N);
})();
