// Seasons sheet: the user's own character dressed for each Islamic event, same flat rules as rig5.
const R = require('./rig5.js');
const fs = require('fs');
const { chromium } = require('playwright');
const dir = __dirname;
const f = n => Math.round(n * 100) / 100;
const rr = R.rr, cap = R.cap;

// new outfits and hijab colours for the seasons
Object.assign(R.OUT, {
  ramadan: { c: '#FFF4E0', d: '#F0DCB6', trim: '#FFC800', trimD: '#E5A500' },
  eid: { c: '#1FB584', d: '#159569', trim: '#FFD84A', trimD: '#E8B820' },
  eidRose: { c: '#FF86A8', d: '#EC6A90', trim: '#FFD84A', trimD: '#E8B820' },
  adha: { c: '#4EA8F5', d: '#3189DA', trim: '#FFFFFF', trimD: '#DCE6F3' },
});
R.HIJAB.push(['#FFF4E0', '#F0DCB6'], ['#FFC800', '#E5A500'], ['#1FB584', '#159569']); // 6 cream, 7 gold, 8 emerald
const MAN = (o, extra = {}) => ({ who: 'man', skin: 3, hairC: 0, beard: 'short', head: 'kufi', outfit: o, ...extra });
const WOMAN = (o, c, extra = {}) => ({ who: 'woman', skin: 1, head: 'hijab', headC: c, outfit: o, pin: '#FFC800', ...extra });

// ---------- scenery (flat shapes only)
const sky = c => rr(-150, -170, 300, 420, 0, c);
const ground = c => rr(-150, 222, 300, 30, 0, c);
const star = (x, y, r, c = '#FFD84A') => `<path d="M${x},${y - r} Q${f(x + r * .18)},${f(y - r * .18)} ${x + r},${y} Q${f(x + r * .18)},${f(y + r * .18)} ${x},${y + r} Q${f(x - r * .18)},${f(y + r * .18)} ${x - r},${y} Q${f(x - r * .18)},${f(y - r * .18)} ${x},${y - r}Z" fill="${c}"/>`;
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const crescent = (x, y, r, c, bg) => dot(x, y, r, c) + dot(x + r * .42, y - r * .22, r * .86, bg);
const stars = (pts, c) => pts.map(([x, y, r]) => star(x, y, r, c)).join('');
const lanternMini = (x, y, c) => `<line x1="${x}" y1="${y - 12}" x2="${x}" y2="${y - 4}" stroke="#E5A500" stroke-width="2.5"/>` + rr(x - 7, y - 4, 14, 20, 6, c) + rr(x - 8, y - 6, 16, 5, 2.5, '#FFC800') + rr(x - 6, y + 15, 12, 4, 2, '#E5A500');
const lanternString = (y, col, bulbs) => `<path d="M-160,${y - 6} Q0,${y + 26} 160,${y - 6}" fill="none" stroke="${col}" stroke-width="3"/>` + bulbs.map(([x, c]) => lanternMini(x, y + 10 + 16 * (1 - (x / 160) ** 2) - 4, c)).join('');
const lights = (y, col, cs) => `<path d="M-160,${y - 8} Q0,${y + 22} 160,${y - 8}" fill="none" stroke="${col}" stroke-width="3"/>` + [-128, -96, -64, -32, 0, 32, 64, 96, 128].map((x, i) => dot(x, y + 2 + 14 * (1 - (x / 160) ** 2), 6.5, cs[i % cs.length])).join('');
const dome = (x, y, s, c) => `<g transform="translate(${x},${y}) scale(${s})">${rr(-46, -10, 92, 60, 6, c)}<path d="M-38,-8 Q-38,-62 0,-74 Q38,-62 38,-8 Z" fill="${c}"/>${rr(-3, -92, 6, 20, 3, c)}${dot(0, -94, 6, c)}${rr(58, -96, 18, 146, 7, c)}<path d="M54,-96 L67,-122 L80,-96 Z" fill="${c}"/></g>`;
const confetti = pts => pts.map(([x, y, a, c]) => `<g transform="translate(${x},${y}) rotate(${a})">${rr(-7, -3.5, 14, 7, 3.5, c)}</g>`).join('');
const waves = (y, c) => `<path d="M-160,${y} Q-130,${y - 12} -100,${y} T-40,${y} T20,${y} T80,${y} T140,${y} T200,${y} L200,260 L-160,260 Z" fill="${c}"/>`;

// ---------- props (drawn in the same rounded flat style)
const lantern = (x, y, sc = 1.3) => `<g transform="translate(${x},${y}) scale(${sc})">${dot(0, 32, 46, '#3A3585')}${dot(0, 32, 34, '#4A4499')}<circle cx="0" cy="-6" r="7" fill="none" stroke="#E5A500" stroke-width="4"/>` +
  `<path d="M-20,8 Q0,-6 20,8 Z" fill="#FFC800"/>` + rr(-22, 6, 44, 8, 4, '#E5A500') + rr(-18, 13, 36, 40, 12, '#FFE58A') + rr(-3, 13, 6, 40, 3, '#FFC800') +
  rr(-16, 52, 32, 8, 4, '#E5A500') + `<path d="M-10,59 L10,59 L4,68 L-4,68 Z" fill="#FFC800"/></g>`;
const book = (x, y, w = 74, h = 54, c = '#1FB584', cd = '#159569') => `<g transform="translate(${x},${y})">${rr(-w / 2 - 3, -h / 2 + 3, w + 6, h, 8, '#F5EBDD')}${rr(-w / 2, -h / 2, w, h, 8, c)}${rr(-w / 2 + 12, -h / 2 + 10, w - 24, h - 20, 6, '#FFD84A')}${rr(-w / 2 + 17, -h / 2 + 15, w - 34, h - 30, 4, c)}${rr(-2, -h / 2, 4, h, 2, cd)}</g>`;
const date = (x, y, a = -20) => `<g transform="translate(${x},${y}) rotate(${a})">${rr(-9, -6, 18, 12, 6, '#7A3E1D')}${rr(-5, -4, 7, 3, 1.5, '#A35A2E')}</g>`;
const glass = (x, y) => rr(x - 10, y - 16, 20, 32, 6, '#BFE8FF') + rr(x - 10, y - 4, 20, 20, 6, '#84D8FF');
const table = (x, y) => rr(x - 70, y, 140, 14, 7, '#C98E4F') + rr(x - 60, y + 12, 12, 30, 6, '#A9733A') + rr(x + 48, y + 12, 12, 30, 6, '#A9733A') + rr(x - 34, y - 8, 46, 10, 5, '#F5EBDD') + date(x - 22, y - 12, 10) + date(x - 6, y - 13, -10) + glass(x + 34, y - 16);
const envelope = (x, y) => `<g transform="translate(${x},${y}) rotate(-8)">${rr(-26, -17, 52, 34, 6, '#1FB584')}<path d="M-24,-15 L0,4 L24,-15" fill="none" stroke="#159569" stroke-width="4" stroke-linejoin="round"/>${dot(0, 4, 7, '#FFD84A')}</g>`;
const parcel = (x, y) => `<g transform="translate(${x},${y}) scale(1.3)">${rr(-36, -26, 72, 52, 8, '#E8B07A')}${rr(-36, -26, 72, 12, 6, '#D99A5E')}${rr(-3, -26, 6, 52, 3, '#3CC37A')}${rr(-36, -3, 72, 6, 3, '#3CC37A')}<path d="M0,-28 q-14,-16 -20,-6 q4,8 20,6 q14,-16 20,-6 q-4,8 -20,6" fill="#3CC37A"/></g>`;
const takbir = (x, y) => `<g transform="translate(${x},${y}) rotate(8)">${rr(-30, -38, 60, 76, 12, '#FFC800')}${rr(-24, -32, 48, 64, 9, '#FFF4E0')}${star(0, 0, 18, '#FFC800')}<g transform="rotate(45)">${star(0, 0, 18, '#E5A500')}</g>${dot(0, 0, 6, '#FFF4E0')}</g>`;
const calendar = (x, y) => `<g transform="translate(${x},${y}) rotate(-6)">${rr(-38, -40, 76, 84, 10, '#FFFFFF')}${rr(-38, -40, 76, 24, 10, '#E8434F')}${rr(-38, -26, 76, 10, 0, '#E8434F')}${dot(-18, -40, 5, '#3C3C3C')}${dot(18, -40, 5, '#3C3C3C')}<text x="0" y="22" text-anchor="middle" font-family="N" font-weight="900" font-size="26" fill="#3C3C3C">1449</text></g>`;
const scarf = (c, cd) => rr(-54, 58, 108, 22, 11, c) + `<path d="M30,70 L58,150 Q61,160 51,161 L38,162 Q30,162 29,153 L18,74 Z" fill="${c}"/>` + rr(28, 150, 30, 8, 4, cd);
const handAt = (spec, pts) => pts.map(([x, y]) => dot(x, y, 25, R.SKIN[spec.skin][0])).join('');

// ---------- the twelve cards
const C = [];
const add = (name, when, what, bg, spec, pose, before = '', after = '', fg = '') => C.push({ name, when, what, bg, spec, pose, before, after, fg });
add("Jumu'ah", 'Every Friday', 'White Jumu\'ah thobe, al-Kahf every week',
  sky('#DDF5E7') + dome(-62, 150, 1.05, '#C2EBD3') + ground('#C2EBD3'), MAN('thobe'),
  { eyes: { cheek: .4, lid: .2, lookY: .5 }, mouth: { shape: 'smile', side: 1 }, nod: .3, armL: { x: -34, y: 122, elbow: [-84, 150], front: true }, armR: { x: 34, y: 122, elbow: [84, 150], front: true } },
  '', book(0, 116) + handAt(MAN(), [[-34, 122], [34, 122]]));
add('Ramadan', 'From about 8 Feb 2027', 'Cream and gold set, a fanous lantern',
  sky('#2B2766') + crescent(-92, -112, 26, '#FFD84A', '#2B2766') + stars([[96, -120, 9], [60, -70, 6], [-120, -40, 6], [120, -40, 7]]) + lanternString(-146, '#5E58A8', [[-110, '#FF86A8'], [-40, '#84D8FF'], [40, '#3CC37A'], [110, '#FF86A8']]) + ground('#3A357E'), MAN('ramadan'),
  { eyes: { cheek: .5 }, mouth: { shape: 'grin' }, tilt: -4, armR: { x: 96, y: 8, elbow: [106, 92] } },
  '', lantern(96, 38));
add('Iftar', 'Every Maghrib in Ramadan', 'The iftar table appears in your room at Maghrib',
  sky('#FFD7A8') + dot(0, 214, 70, '#FFB36B') + ground('#F2B98A'), WOMAN('abaya', 1),
  { eyes: { closed: 'happy' }, mouth: { shape: 'smile', side: 1 }, tilt: 5, armR: { x: 24, y: 46, elbow: [84, 120], front: true } },
  '', handAt(WOMAN('abaya', 1), [[24, 50]]) + date(30, 30, -30), table(0, 170));
add('Last ten nights', 'Last 10 nights of Ramadan', 'Night-sky robe, the sky brightens each night',
  sky('#171B3D') + stars([[-118, -130, 9], [-60, -100, 5], [20, -140, 7], [90, -110, 10], [128, -60, 6], [-128, -20, 5], [-96, 40, 6], [110, 30, 5], [0, -96, 4]], '#FFF4C2') + dot(70, -120, 3, '#FFF4C2') + ground('#232857'), WOMAN('nightsky', 6),
  { nod: .5, headY: 3, eyes: { closed: 'calm' }, mouth: { shape: 'flat' }, armL: { x: -25, y: 116, hand: 'cup', elbow: [-88, 150], front: true }, armR: { x: 25, y: 116, hand: 'cup', elbow: [88, 150], front: true } });
add('Eid al-Fitr', 'About 9 Mar 2027', 'A free Eid outfit for everyone, takbir in the morning',
  sky('#EFE8FF') + lights(-140, '#C9BEF2', ['#FFC800', '#FF86A8', '#4EA8F5', '#3CC37A']) + confetti([[-120, -60, 20, '#FF86A8'], [116, -80, -30, '#4EA8F5'], [-100, 60, 60, '#FFC800'], [120, 50, 10, '#3CC37A']]) + ground('#DDD3FA'), MAN('eid'),
  { eyes: { cheek: .5 }, mouth: { shape: 'grin' }, tilt: -4, armR: { x: 92, y: -14, hand: 'wave', bend: .5 } });
add('Eidiya', 'Eid morning', 'Send a Light envelope to friends',
  sky('#FFE6EE') + lights(-140, '#F7C3D3', ['#FFC800', '#4EA8F5', '#3CC37A', '#FF86A8']) + ground('#FBD0DD'), WOMAN('eidRose', 6),
  { eyes: { cheek: .45 }, mouth: { shape: 'smile', side: 1 }, tilt: 4, armR: { x: 100, y: 86, elbow: [74, 134], front: true } },
  '', envelope(108, 72) + handAt(WOMAN('eidRose', 6), [[100, 88]]));
add('Ten days of Dhul Hijjah', 'From about 7 May 2027', 'A takbir counter and a daily good deed',
  sky('#FFF0C2') + dot(-96, -110, 34, '#FFE08A') + ground('#F7DE9A'), MAN('thobe'),
  { eyes: { cheek: .4 }, mouth: { shape: 'smile', side: 1 }, tilt: -3, armR: { x: 92, y: 30, elbow: [110, 112] } },
  takbir(100, -34), '');
add('Day of Arafah', 'About 15 May 2027', 'A calm day of du\'a, golden sky',
  sky('#FFD98A') + dot(0, 214, 90, '#FFC24D') + ground('#F2B84A'), WOMAN('abaya', 6),
  { nod: .5, headY: 3, eyes: { closed: 'calm' }, mouth: { shape: 'flat' }, armL: { x: -25, y: 116, hand: 'cup', elbow: [-88, 150], front: true }, armR: { x: 25, y: 116, hand: 'cup', elbow: [88, 150], front: true } });
add('Eid al-Adha', 'About 16 May 2027', 'Eid sets, share a parcel with a friend',
  sky('#DDF0FF') + lights(-140, '#B9DDF7', ['#FFC800', '#FF86A8', '#3CC37A', '#4EA8F5']) + ground('#C3E3FA'), MAN('adha'),
  { eyes: { cheek: .45 }, mouth: { shape: 'grin' }, armL: { x: -28, y: 158, elbow: [-90, 150], front: true }, armR: { x: 28, y: 158, elbow: [90, 150], front: true } },
  '', parcel(0, 120));
add('Hijri New Year', 'About 6 Jun 2027', 'A new calendar page and your year recap',
  sky('#EDEBFF') + ground('#D9D4FA'), WOMAN('abaya', 2),
  { eyes: { cheek: .45, lookX: .5 }, mouth: { shape: 'smile', side: 1 }, tilt: 4, armR: { x: 92, y: 34, elbow: [110, 116] } },
  calendar(100, -36), '');
add('Ashura', 'About 15 Jun 2027', 'A sea-blue scarf, fast with a friend',
  sky('#E3F4FF') + waves(150, '#BFE3FA') + waves(184, '#9FD3F5'), MAN('thobe'),
  { sq: .02, nod: .3, headY: 2, eyes: { closed: 'calm' }, mouth: { shape: 'smile' } },
  '', '');
add('White days', '13 to 15 of every month', 'A full moon in your window',
  sky('#1E2350') + dot(84, -104, 40, '#FFF4C2') + dot(96, -112, 7, '#F2E6A8') + dot(70, -92, 5, '#F2E6A8') + stars([[-110, -120, 6], [-60, -70, 4], [-120, 10, 5]], '#FFF4C2') + ground('#2A3068'), WOMAN('abaya', 4),
  { eyes: { lid: .3, cheek: .4, lookX: .6, lookY: -.6 }, mouth: { shape: 'smile', side: 1 }, turn: .35, armL: { x: 16, y: 114, elbow: [-84, 140], front: true } });

const VB = '-150 -170 300 420';
const cardSvg = c => {
  const ch = R.character(c.spec, c.name === 'Ashura' ? { ...c.pose, chest: scarf('#4EA8F5', '#3189DA') } : c.pose);
  return `<svg viewBox="${VB}" width="300" height="420" style="display:block">${c.bg}${R.shadow(150, '#00000018', 216)}${c.before}${ch}${c.after}${c.fg}</svg>`;
};
const css = `@font-face{font-family:N;src:url(Nunito-latin.woff2);font-weight:200 1000}
*{box-sizing:border-box}body{margin:0;background:#fff;font-family:N,sans-serif;color:#3C3C3C}
.wrap{width:1400px;padding:44px 48px 56px}
h1{font-size:46px;font-weight:900;margin:0 0 6px;letter-spacing:-.5px}
.sub{font-size:21px;font-weight:700;color:#777;margin:0 0 24px;line-height:1.4}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.card{border-radius:24px;border:2px solid #E5E5E5;box-shadow:0 4px 0 #E5E5E5;overflow:hidden;background:#fff}
.card svg{width:100%;height:auto}
.t{padding:10px 16px 16px}.t b{display:block;font-size:22px;font-weight:900}.t span{display:block;font-size:15px;font-weight:800;color:#8E7CE8;margin:1px 0 4px}.t i{font-style:normal;display:block;font-size:16px;font-weight:700;color:#777;line-height:1.3}`;
const body = `<h1>A season for every Islamic event</h1>
<p class="sub">Each season is a full drop: a free outfit for everyone, a premium set, room pieces, a frame, stickers and its own character moment.<br>Everything earned is kept forever with a year stamp. Worship days stay calm; celebration is for Eid.</p>
<div class="grid">${C.map(c => `<div class="card">${cardSvg(c)}<div class="t"><b>${c.name}</b><span>${c.when}</span><i>${c.what}</i></div></div>`).join('')}</div>`;
fs.writeFileSync(dir + '/season.html', `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="wrap">${body}</div></body></html>`);
(async () => {
  const br = await chromium.launch();
  const p = await br.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: +(process.argv[2] || 1) });
  await p.goto('file://' + dir + '/season.html'); await p.waitForTimeout(300);
  await p.screenshot({ path: dir + '/season.png', fullPage: true });
  await br.close();
})();
