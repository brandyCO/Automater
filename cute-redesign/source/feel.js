// Feelings sheet: every feeling in colour + as a solid black shadow (the silhouette test).
const R = require('./rig5.js');
const fs = require('fs');
const { chromium } = require('playwright');
const dir = __dirname;
const MAN = { who: 'man', skin: 3, hairC: 0, beard: 'short', head: 'kufi', outfit: 'thobe' };
const WOMAN = { who: 'woman', skin: 1, head: 'hijab', headC: 1, outfit: 'abaya', pin: '#FFC800' };
const BOY = { who: 'boy', skin: 4, hairC: 0, head: 'none', outfit: 'sky' };
const GIRL = { who: 'girl', skin: 2, head: 'hijab', headC: 2, outfit: 'green' };
const f = n => Math.round(n * 100) / 100;

// ---- small extras, same flat rules (rounded shapes, no outlines)
const star = (x, y, r, c = '#FFC800') => `<path d="M${x},${y - r} Q${f(x + r * .18)},${f(y - r * .18)} ${x + r},${y} Q${f(x + r * .18)},${f(y + r * .18)} ${x},${y + r} Q${f(x - r * .18)},${f(y + r * .18)} ${x - r},${y} Q${f(x - r * .18)},${f(y - r * .18)} ${x},${y - r}Z" fill="${c}"/>`;
const dots = (x, y) => [0, 1, 2].map(i => `<circle cx="${x + i * 17}" cy="${y - i * 9}" r="${6 + i * 1.5}" fill="#C9C3E8"/>`).join('');
const pops = (x, y, side) => [-28, 0, 28].map(a => { const r = (a * side - 90 + 40 * side) * Math.PI / 180; const c = Math.cos(r), s = Math.sin(r); return R.cap([[x + c * 8, y + s * 8], [x + c * 24, y + s * 24]], 7, '#FFC800'); }).join('');
const confetti = (pts) => pts.map(([x, y, a, c]) => `<g transform="translate(${x},${y}) rotate(${a})">${R.rr(-7, -3.5, 14, 7, 3.5, c)}</g>`).join('');
const zz = (x, y) => `<text x="${x}" y="${y}" font-family="N" font-weight="900" font-size="30" fill="#8E7CE8">z</text><text x="${x + 22}" y="${y - 20}" font-family="N" font-weight="900" font-size="22" fill="#B7A9F5">z</text>`;
const arcs = (x, y) => [12, 24].map(r => `<path d="M${x + r * .5},${y - r} A${r},${r} 0 0 1 ${x + r * .5},${y + r}" fill="none" stroke="#84D8FF" stroke-width="6" stroke-linecap="round" transform="rotate(180 ${x} ${y})"/>`).join('');
const drop = (x, y) => `<path d="M${x},${y - 12} Q${x + 9},${y} ${x + 7},${y + 5} A8,8 0 0 1 ${x - 7},${y + 5} Q${x - 9},${y} ${x},${y - 12}Z" fill="#84D8FF"/>`;

// [name, used for, person, pose, extras drawn behind?, extras in front]
const F = [
  ['Happy', 'Correct answer', MAN, { y: -4, sq: -.03, tilt: -4, eyes: { cheek: .5 }, mouth: { shape: 'grin' }, armL: { x: -114, y: 116 }, armR: { x: 114, y: 116 } }, star(-92, -52, 13) + star(96, -66, 10) + star(112, -20, 7)],
  ['Proud', 'Lesson finished', MAN, { sq: -.03, nod: -.6, headY: -3, eyes: { lid: .3, cheek: .45 }, mouth: { shape: 'smile', side: 1 }, armL: { x: -64, y: 150, elbow: [-98, 116], front: true }, armR: { x: 64, y: 150, elbow: [98, 116], front: true } }, star(30, 104, 11, '#FFC800')],
  ['Cheer', 'Promotion, khatm', BOY, { y: -12, sq: -.06, eyes: { closed: 'happy' }, mouth: { shape: 'open', open: 1 }, armL: { x: -84, y: -62 }, armR: { x: 84, y: -62 } }, confetti([[-112, -40, 20, '#FF86A8'], [104, -96, -30, '#4EA8F5'], [-84, 20, 60, '#FFC800'], [108, 8, 10, '#3CC37A'], [-118, -116, -15, '#3CC37A'], [64, -132, 40, '#FFC800']])],
  ['Encourage', 'Wrong answer', WOMAN, { lean: 3, tilt: 8, headX: 3, eyes: { lid: .2, cheek: .32 }, mouth: { shape: 'smile', side: 1 }, armR: { x: 104, y: 92, hand: 'cup', elbow: [74, 132], front: true } }, ''],
  ['Thinking', 'Hint, loading', MAN, { tilt: 8, lean: -2, eyes: { lid: .2, lookX: -.8, lookY: -1 }, mouth: { shape: 'flat' }, armR: { x: 22, y: 62, elbow: [80, 112], front: true }, armL: { x: -62, y: 150, elbow: [-96, 118], front: true } }, dots(-110, -58)],
  ['Surprised', 'Rare item, chest', MAN, { y: -6, sq: -.08, eyes: { pupil: .58 }, mouth: { shape: 'o', open: .9 }, armL: { x: -82, y: 12, bend: .45 }, armR: { x: 82, y: 12, bend: .45 } }, pops(-62, -70, -1) + pops(62, -70, 1)],
  ['Salam', 'App open, a friend', MAN, { sq: .02, nod: .7, headY: 6, tilt: -3, eyes: { closed: 'calm' }, mouth: { shape: 'smile' }, armL: { x: 16, y: 114, elbow: [-84, 136], front: true } }, ''],
  ['Grateful', 'A gift from a friend', WOMAN, { nod: -.3, tilt: 7, eyes: { closed: 'happy' }, mouth: { shape: 'smile', side: 1 }, armL: { x: 4, y: 116, elbow: [-90, 140], front: true }, armR: { x: 26, y: 122, elbow: [92, 146], front: true } }, ''],
  ["Du'a", 'After adhan, du\'a', MAN, { nod: .55, headY: 3, eyes: { closed: 'calm' }, mouth: { shape: 'flat' }, armL: { x: -25, y: 116, hand: 'cup', elbow: [-88, 150], front: true }, armR: { x: 25, y: 116, hand: 'cup', elbow: [88, 150], front: true } }, ''],
  ['Shy', 'Compliment, new outfit', WOMAN, { turn: -.75, lean: -5, tilt: -9, headY: 7, eyes: { lookX: 1, lid: .18, cheek: .4 }, mouth: { shape: 'smile', side: 1 }, armL: { x: -14, y: 150, bend: .3 }, armR: { x: 14, y: 150, bend: .3 } }, ''],
  ['Determined', 'Lesson start, streak', MAN, { sq: .04, headY: 2, eyes: { lid: .32, lidTilt: -.7 }, mouth: { shape: 'smile', side: 1 }, armR: { x: 88, y: -4, elbow: [106, 96] }, armL: { x: -62, y: 150, elbow: [-96, 118], front: true } }, ''],
  ['Excited', 'Before a chest opens', GIRL, { y: -12, sq: -.04, lean: 0, tilt: 10, eyes: { cheek: .4, pupil: 1.12, sparkle: 1 }, mouth: { shape: 'grin' }, armL: { x: -68, y: 50, elbow: [-64, 122], front: true }, armR: { x: 68, y: 50, elbow: [64, 122], front: true } }, ''],
  ['Relief', 'Streak saved', MAN, { sq: .05, headY: 5, tilt: -6, eyes: { closed: 'calm' }, mouth: { shape: 'o', open: .35 }, armR: { x: 24, y: -40, elbow: [100, 16], front: true }, armL: { x: -74, y: 178 } }, drop(-72, -46)],
  ['Welcome back', 'Back after days away', WOMAN, { sq: -.02, eyes: { cheek: .5 }, mouth: { shape: 'grin' }, armL: { x: -118, y: 46 }, armR: { x: 118, y: 46 } }, ''],
  ['Listening', 'Listening exercises', MAN, { tilt: -10, eyes: { lid: .15, lookX: .7, lookY: -1 }, mouth: { shape: 'flat' }, armL: { x: -64, y: 6, elbow: [-110, 70], front: true } }, arcs(-112, -6)],
  ['Sleepy', 'Late at night', WOMAN, { sq: .03, lean: 3, tilt: 6, eyes: { closed: 'calm' }, mouth: { shape: 'o', open: .85 }, armL: { x: -8, y: -96, elbow: [-96, -26] }, armR: { x: 8, y: -96, elbow: [96, -26] } }, zz(78, -92)],
];

const VB = '-150 -150 300 392';
const svg = (spec, pose, extra, w, black) => {
  const kid = spec.who === 'boy' || spec.who === 'girl';
  const sh = R.shadow(kid ? 120 : 150, black ? '#E8E8E8' : '#D9CFFB', R.plan(spec.who).G);
  return `<svg viewBox="${VB}" width="${w}" height="${f(w * 392 / 300)}" style="display:block">${sh}<g ${black ? 'style="filter:brightness(0)"' : ''}>${R.character(spec, pose)}${black ? '' : extra}</g></svg>`;
};
const card = ([name, use, spec, pose, extra]) => `<div class="card"><div class="pair"><div class="col">${svg(spec, pose, extra, 190)}</div><div class="sil">${svg(spec, pose, '', 104, 1)}</div></div><b>${name}</b><i>${use}</i></div>`;

const css = `@font-face{font-family:N;src:url(Nunito-latin.woff2);font-weight:200 1000}
*{box-sizing:border-box}body{margin:0;background:#fff;font-family:N,sans-serif;color:#3C3C3C}
.wrap{width:1400px;padding:44px 48px 56px}
h1{font-size:46px;font-weight:900;margin:0 0 6px;letter-spacing:-.5px}
.sub{font-size:21px;font-weight:700;color:#777;margin:0 0 22px;line-height:1.4}
.sec{font-size:26px;font-weight:900;margin:34px 0 4px}.note{font-size:18px;font-weight:700;color:#8a8a8a;margin:0 0 14px}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.card{border-radius:24px;border:2px solid #E5E5E5;box-shadow:0 4px 0 #E5E5E5;padding:8px 10px 14px;display:flex;flex-direction:column;align-items:center;background:#F6F3FF}
.pair{display:flex;align-items:flex-end;gap:2px}.sil{background:#fff;border-radius:14px;padding:4px 2px 2px;margin-bottom:6px}
.card b{font-size:21px;font-weight:900;margin-top:2px}.card i{font-style:normal;font-size:16px;font-weight:700;color:#8a8a8a}
.row{display:flex;gap:14px}.row .card{flex:1}`;

const strengths = [
  ['Small', 'One correct answer', MAN, { nod: .4, eyes: { cheek: .4 }, mouth: { shape: 'smile' } }, ''],
  ['Medium', 'Five in a row', MAN, { y: -4, sq: -.03, tilt: -4, eyes: { cheek: .5 }, mouth: { shape: 'grin' }, armL: { x: -108, y: 128 }, armR: { x: 108, y: 128 } }, star(-92, -52, 13) + star(96, -66, 10)],
  ['Big', 'Perfect lesson', MAN, { y: -12, sq: -.06, eyes: { closed: 'happy' }, mouth: { shape: 'open', open: 1 }, armL: { x: -96, y: -60 }, armR: { x: 96, y: -60 } }, star(-100, -40, 13) + star(98, -60, 11) + confetti([[-104, -110, 20, '#FF86A8'], [96, -120, -30, '#4EA8F5'], [-120, 30, 60, '#FFC800'], [118, 20, 10, '#3CC37A']])],
];
const people = [
  ['Calm', 'A slow nod, hand on the heart', MAN, { nod: .5, headY: 2, eyes: { lid: .3, cheek: .4 }, mouth: { shape: 'smile', side: 1 }, armL: { x: 16, y: 114, elbow: [-80, 140], front: true } }, ''],
  ['Cheerful', 'Up on the toes, fist pump', MAN, { y: -8, sq: -.03, tilt: -5, eyes: { closed: 'happy' }, mouth: { shape: 'open', open: .85 }, armR: { x: 76, y: -24, bend: .55 } }, star(-96, -50, 11)],
  ['Thoughtful', 'One nod, points at the answer', MAN, { turn: .45, eyes: { lookX: 1, lookY: .3, cheek: .25 }, mouth: { shape: 'smile', side: 1 }, armR: { x: 100, y: 70, hand: 'point' } }, ''],
  ['Playful', 'A wink and a thumbs up', MAN, { tilt: 6, lean: 3, eyes: { wink: 1, cheek: .4 }, mouth: { shape: 'smile', side: -1 }, armL: { x: -74, y: 28, hand: 'thumb', bend: .5 } }, ''],
];

const body = `<h1>Every feeling has its own shape</h1>
<p class="sub">The animator's test: fill the character black. If you can still tell the feeling from the shadow alone, the pose is strong.<br>Then the rhythm, eyes, mouth, one hand gesture and one small extra make it unmistakable.</p>
<div class="grid">${F.map(card).join('')}</div>
<div class="sec">Three strengths of the same feeling</div><p class="note">Small for one answer, bigger for a streak, the full cheer only for a perfect lesson</p>
<div class="row">${strengths.map(card).join('')}</div>
<div class="sec">The same correct answer, four personalities</div><p class="note">How Duolingo's characters stay unique: the personality decides the acting. The user picks one in the builder</p>
<div class="row">${people.map(card).join('')}</div>`;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="wrap">${body}</div></body></html>`;
fs.writeFileSync(dir + '/feel.html', html);
(async () => {
  const br = await chromium.launch();
  const p = await br.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: +(process.argv[2] || 1) });
  await p.goto('file://' + dir + '/feel.html'); await p.waitForTimeout(300);
  await p.screenshot({ path: dir + '/feel.png', fullPage: true });
  await br.close();
})();
