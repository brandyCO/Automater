// Seasons round 2: every event has ONE big, clear symbol, and the character plays a part with it.
const R = require('./rig5.js');
const fs = require('fs');
const { chromium } = require('playwright');
const dir = __dirname;
const f = n => Math.round(n * 100) / 100;
const rr = R.rr, cap = R.cap;
Object.assign(R.OUT, {
  ramadan: { c: '#FFF4E0', d: '#F0DCB6', trim: '#FFC800', trimD: '#E5A500' },
  eid: { c: '#1FB584', d: '#159569', trim: '#FFD84A', trimD: '#E8B820' },
  eidRose: { c: '#FF86A8', d: '#EC6A90', trim: '#FFD84A', trimD: '#E8B820' },
  adha: { c: '#4EA8F5', d: '#3189DA', trim: '#FFFFFF', trimD: '#DCE6F3' },
});
R.HIJAB.push(['#FFF4E0', '#F0DCB6'], ['#FFC800', '#E5A500'], ['#1FB584', '#159569']); // 6 cream, 7 gold, 8 emerald
const MAN = (o, extra = {}) => ({ who: 'man', skin: 3, hairC: 0, beard: 'short', head: 'kufi', outfit: o, ...extra });
const WOMAN = (o, c, extra = {}) => ({ who: 'woman', skin: 1, head: 'hijab', headC: c, outfit: o, pin: '#FFC800', ...extra });
const BOY = (o) => ({ who: 'boy', skin: 4, hairC: 0, head: 'kufi', outfit: o });
const GIRL = (o, c) => ({ who: 'girl', skin: 2, head: 'hijab', headC: c, outfit: o });

let uid = 0;
const dot = (x, y, r, c, o = '') => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}" ${o}/>`;
const star = (x, y, r, c = '#FFD84A') => `<path d="M${x},${y - r} Q${f(x + r * .18)},${f(y - r * .18)} ${x + r},${y} Q${f(x + r * .18)},${f(y + r * .18)} ${x},${y + r} Q${f(x - r * .18)},${f(y + r * .18)} ${x - r},${y} Q${f(x - r * .18)},${f(y - r * .18)} ${x},${y - r}Z" fill="${c}"/>`;
const stars = (pts, c) => pts.map(([x, y, r]) => star(x, y, r, c)).join('');
const sky = c => rr(-150, -170, 300, 420, 0, c);
const ground = (c, y = 222) => rr(-150, y, 300, 250 - y, 0, c);
const octa = (x, y, r, c) => { const s = r * 1.414; return `<g transform="translate(${x},${y})">${rr(-s / 2, -s / 2, s, s, s * .16, c)}<g transform="rotate(45)">${rr(-s / 2, -s / 2, s, s, s * .16, c)}</g></g>`; };
// a true crescent on any background: a disc with a second disc masked out
const crescent = (x, y, r, dx, dy, r2, c, rot = 0) => { const id = 'cm' + (uid++); return `<mask id="${id}"><rect x="-400" y="-400" width="800" height="800" fill="#fff"/><circle cx="${f(x + dx)}" cy="${f(y + dy)}" r="${r2}" fill="#000"/></mask><circle cx="${x}" cy="${y}" r="${r}" fill="${c}" mask="url(#${id})"/>`; };
const confetti = pts => pts.map(([x, y, a, c]) => `<g transform="translate(${x},${y}) rotate(${a})">${rr(-7, -3.5, 14, 7, 3.5, c)}</g>`).join('');
// the character, scaled, standing on the card's ground line
const who = (spec, pose, x, s = .8, gy = 222, over = '', sh = true) => { const G = R.plan(spec.who).G; return `<g transform="translate(${x},${f(gy - G * s)}) scale(${s})">${sh ? R.shadow(spec.who === 'boy' || spec.who === 'girl' ? 120 : 150, '#00000018', G) : ''}${R.character(spec, pose)}${over}</g>`; };
const H = (spec, pose, x, s, hx, hy) => [x + hx * s, 222 - 216 * s + hy * s];   // where a hand lands on the card
const handAt = (spec, p, r = 25 * .8) => dot(p[0], p[1], r, R.SKIN[spec.skin][0]);

// ---------- the symbols
const masjid = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})">` +
  rr(-92, -40, 184, 120, 10, '#FFEBC8') + `<path d="M-74,-38 Q-76,-140 0,-160 Q76,-140 74,-38 Z" fill="#1FB584"/>` + `<path d="M-50,-40 Q-52,-118 0,-134" fill="none" stroke="#3CD597" stroke-width="10" stroke-linecap="round"/>` +
  rr(-3, -190, 6, 34, 3, '#FFC800') + `<g transform="translate(0,-196)">${dot(0, 0, 12, '#FFC800')}${dot(5, -4, 10, '#FFFFFF')}</g>` +
  rr(-24, 12, 48, 68, 24, '#159569') + rr(-66, 6, 22, 34, 11, '#BFE8D6') + rr(44, 6, 22, 34, 11, '#BFE8D6') + rr(-92, -46, 184, 12, 6, '#FFC800') +
  rr(104, -170, 34, 250, 12, '#FFEBC8') + rr(98, -110, 46, 14, 7, '#FFC800') + `<path d="M104,-168 Q121,-214 138,-168 Z" fill="#1FB584"/>` + rr(119, -226, 4, 20, 2, '#FFC800') + `</g>`;
const fanous = (x, y, sc = 1) => `<g transform="translate(${x},${y}) scale(${sc})"><circle cx="0" cy="-6" r="7" fill="none" stroke="#E5A500" stroke-width="4"/>` +
  `<path d="M-20,8 Q0,-6 20,8 Z" fill="#FFC800"/>` + rr(-22, 6, 44, 8, 4, '#E5A500') + rr(-18, 13, 36, 40, 12, '#FFE58A') + rr(-3, 13, 6, 40, 3, '#FFC800') + rr(-16, 52, 32, 8, 4, '#E5A500') + `<path d="M-10,59 L10,59 L4,68 L-4,68 Z" fill="#FFC800"/></g>`;
const date = (x, y, a = -20, s = 1) => `<g transform="translate(${x},${y}) rotate(${a}) scale(${s})">${rr(-9, -6, 18, 12, 6, '#7A3E1D')}${rr(-5, -4, 7, 3, 1.5, '#A35A2E')}</g>`;
const gift = (x, y) => `<g transform="translate(${x},${y})">` + rr(-96, -10, 192, 120, 14, '#FF4B7A') + rr(-96, -10, 192, 22, 11, '#E8346A') + rr(-14, -10, 28, 120, 6, '#FFC800') +
  `</g>`;
const lid = (x, y, a, s) => `<g transform="translate(${x},${y}) rotate(${a}) scale(${s})">${rr(-104, -18, 208, 40, 14, '#FF4B7A')}${rr(-104, 8, 208, 14, 7, '#E8346A')}${rr(-16, -18, 32, 40, 6, '#FFC800')}<path d="M0,-18 q-40,-44 -58,-14 q10,18 58,14 q40,-44 58,-14 q-10,18 -58,14" fill="#FFC800"/></g>`;
const kaaba = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})">` + `<path d="M60,-110 L96,-124 L96,40 L60,54 Z" fill="#2E2E36"/>` + rr(-80, -110, 140, 164, 4, '#1C1C22') +
  `<path d="M60,-82 L96,-96 L96,-80 L60,-66 Z" fill="#E5A500"/>` + rr(-80, -82, 140, 16, 0, '#FFC800') + [-66, -46, -26, -6, 14, 34, 52].map(x => rr(x, -78, 8, 8, 2, '#E5A500')).join('') +
  rr(16, -30, 30, 66, 6, '#FFC800') + rr(21, -24, 20, 54, 4, '#E5A500') + `</g>`;
const mountArafah = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-170,60 Q-120,-30 -40,-60 Q0,-80 40,-62 Q120,-30 170,60 Z" fill="#C98E4F"/>` +
  `<path d="M-120,10 Q-60,-40 0,-50" fill="none" stroke="#DDA868" stroke-width="16" stroke-linecap="round"/>` + [[-90, 20, 16], [60, 0, 18], [110, 30, 14], [-30, -10, 12]].map(([a, b, r]) => dot(a, b, r, '#B07E45')).join('') +
  rr(-9, -150, 18, 96, 7, '#FFFFFF') + rr(-14, -62, 28, 12, 6, '#F0E6D8') + `</g>`;
const ram = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})">` +
  [[-50, 26], [-22, 30], [16, 30], [42, 26]].map(([a, b]) => rr(a, b, 15, 42, 7.5, '#5C4E44')).join('') +
  [[-48, 0, 34], [-14, -18, 36], [22, -12, 34], [40, 12, 28], [-30, 24, 30], [8, 26, 32]].map(([a, b, r]) => dot(a, b, r, '#FFFFFF')).join('') +
  [[-30, 34, 18], [6, 38, 20], [36, 26, 16]].map(([a, b, r]) => dot(a, b, r, '#EEE8DE')).join('') +
  [[52, -50], [106, -50]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="15" fill="none" stroke="#E8C98F" stroke-width="12"/>` + dot(a, b, 5, '#D4AE6E')).join('') +
  rr(56, -74, 46, 66, 23, '#6E5440') + dot(68, -72, 12, '#FFFFFF') + dot(80, -76, 13, '#FFFFFF') + dot(92, -72, 12, '#FFFFFF') +
  rr(62, -58, 13, 17, 6.5, '#FFFFFF') + rr(83, -58, 13, 17, 6.5, '#FFFFFF') + rr(66, -56, 6, 9, 3, '#3C3C3C') + rr(87, -56, 6, 9, 3, '#3C3C3C') +
  rr(71, -32, 16, 9, 4.5, '#4A3A2E') + `<path d="M73,-19 Q79,-15 85,-19" fill="none" stroke="#4A3A2E" stroke-width="3" stroke-linecap="round"/>` +
  `<path d="M56,-6 Q79,8 102,-6" fill="none" stroke="#FF4B7A" stroke-width="9" stroke-linecap="round"/>` + dot(79, 4, 8, '#FFC800') + `</g>`;
const page = (x, y, rot, txt) => `<g transform="translate(${x},${y}) rotate(${rot})">${rr(-62, -70, 124, 140, 14, '#FFFFFF')}${rr(-62, -70, 124, 34, 14, '#E8434F')}${rr(-62, -48, 124, 12, 0, '#E8434F')}${dot(-28, -70, 7, '#3C3C3C')}${dot(28, -70, 7, '#3C3C3C')}<text x="0" y="28" text-anchor="middle" font-family="N" font-weight="900" font-size="40" fill="#3C3C3C">${txt}</text><text x="0" y="56" text-anchor="middle" font-family="N" font-weight="800" font-size="15" fill="#8a8a8a">Muharram</text></g>`;

// ---------- the twelve cards
const C = [];
const add = (name, when, symbol, what, svg) => C.push({ name, when, symbol, what, svg });
const SK = sp => R.SKIN[sp.skin][0];
const handC = (sp, x, y) => dot(x, y, 25, SK(sp));   // a hand redrawn in character space, over a prop
{ // Jumu'ah: the masjid; he reads al-Kahf in front of it
  const sp = MAN('thobe'), pose = { eyes: { cheek: .4, lookX: .3, lookY: .9 }, mouth: { shape: 'smile', side: 1 }, turn: .3, nod: .3,
    armL: { x: -38, y: 112, elbow: [-80, 156], front: true }, armR: { x: 50, y: 112, elbow: [86, 156], front: true } };
  const book = `<g transform="translate(6,108) rotate(-4)">${rr(-50, -32, 100, 62, 10, '#159569')}${rr(-46, -28, 44, 54, 6, '#FFFDF5')}${rr(2, -28, 44, 54, 6, '#FFFDF5')}${rr(-2, -30, 4, 58, 2, '#0F7A55')}` +
    [-16, -6, 4, 14].map(y => rr(-38, y, 28, 4, 2, '#D9D2C2') + rr(10, y, 28, 4, 2, '#D9D2C2')).join('') + `</g>`;
  add("Jumu'ah", 'Every Friday', 'The masjid', 'Reads al-Kahf in front of the masjid every Friday',
    sky('#DDF5E7') + masjid(18, 150, .9) + ground('#C2EBD3') + who(sp, pose, -62, .8, 222, book + handC(sp, -38, 112) + handC(sp, 50, 112)));
}
{ // Ramadan: sails the night in the crescent, lantern held high
  const sp = MAN('ramadan'), pose = { eyes: { cheek: .5, lookX: .7, lookY: -.8 }, mouth: { shape: 'grin' }, tilt: -4, turn: .25, armL: { x: -92, y: 142 }, armR: { x: 74, y: -58, elbow: [104, 34] } };
  const gy = 200, s = .8, P = (x, y) => [x * s, gy - 216 * s + y * s];
  const h = P(74, -58), l = P(-92, 142);
  add('Ramadan', 'From about 8 Feb 2027', 'The crescent', 'Sails the Ramadan nights in the crescent, lantern held high',
    sky('#2B2766') + stars([[-122, -140, 7], [-70, -110, 5], [120, -128, 8], [-128, 10, 5], [130, 0, 5], [70, -150, 4]], '#FFD84A') +
    dot(h[0], h[1] + 40, 64, '#36317A') + dot(h[0], h[1] + 40, 44, '#433D93') +
    who(sp, pose, 0, s, gy, '', false) +
    crescent(0, 76, 132, 0, -46, 132, '#FFD84A') + crescent(0, 76, 132, 0, -24, 128, '#F2B823') +
    `<line x1="${f(h[0])}" y1="${f(h[1])}" x2="${f(h[0])}" y2="${f(h[1] + 12)}" stroke="#E5A500" stroke-width="3"/>` + fanous(h[0], h[1] + 20, 1.05) + dot(h[0], h[1], 20, SK(sp)) + dot(l[0], l[1], 20, SK(sp)));
}
{ // Iftar: the setting sun; she lifts the first date
  const sp = WOMAN('abaya', 1, { skin: 4 }), pose = { eyes: { closed: 'happy' }, mouth: { shape: 'open', open: .6, side: 1 }, tilt: 4, turn: .3, armR: { x: 96, y: 14, elbow: [112, 104], front: true } };
  add('Iftar', 'Every Maghrib in Ramadan', 'The setting sun', 'As the sun sets she lifts the first date',
    sky('#FFC98A') + rr(-150, -170, 300, 90, 0, '#FFB37A') + dot(62, 196, 116, '#FFDDA0') + dot(62, 196, 92, '#FF9F45') + ground('#E89A62', 196) +
    rr(-150, 222, 300, 30, 0, '#D9895A') + who(sp, pose, -52, .8, 222, date(96, -20, -24, 2.4)));
}
{ // Laylat al-Qadr: a sky full of quiet light
  const sp = WOMAN('nightsky', 6), pose = { nod: .5, headY: 3, eyes: { closed: 'calm' }, mouth: { shape: 'flat' }, armL: { x: -25, y: 116, hand: 'cup', elbow: [-88, 150], front: true }, armR: { x: 25, y: 116, hand: 'cup', elbow: [88, 150], front: true } };
  add('Last ten nights', 'Odd nights of the last ten', 'A sky of light', 'Still, in du\'a; the light grows each night, no confetti',
    sky('#171B3D') + octa(0, -40, 150, '#20265A') + octa(0, -40, 112, '#2B3270') + octa(0, -40, 74, '#3A4290') + stars([[-118, -140, 8], [118, -130, 9], [-130, 20, 5], [124, 30, 6], [0, -150, 6]], '#FFF4C2') + ground('#232857') + who(sp, pose, 0));
}
{ // Eid al-Fitr: bursts out of a giant gift and tosses the lid
  const sp = MAN('eid'), pose = { eyes: { closed: 'happy' }, mouth: { shape: 'open', open: 1 }, armL: { x: -92, y: -60 }, armR: { x: 92, y: -60 } };
  add('Eid al-Fitr', 'About 9 Mar 2027', 'The Eid gift', 'Bursts out of the Eid gift and tosses the lid: the one big celebration',
    sky('#EFE8FF') + confetti([[-120, -60, 20, '#FF86A8'], [-60, -140, -30, '#4EA8F5'], [-110, -120, 60, '#FFC800'], [124, -10, 10, '#3CC37A'], [-128, 10, 40, '#4EA8F5'], [128, 40, 70, '#FF86A8'], [10, -150, 30, '#3CC37A']]) + ground('#DDD3FA') +
    `<g transform="translate(0,-20) scale(.8)">${R.character(sp, pose)}</g>` + gift(0, 112) + lid(76, -128, 22, .56));
}
{ // Six days of Shawwal: five lanterns lit, she brings the sixth
  const sp = GIRL('rose', 6), pose = { eyes: { cheek: .5, lookX: .8, lookY: -.6 }, mouth: { shape: 'smile', side: 1 }, turn: .3, armR: { x: 84, y: -38, elbow: [104, 50] } };
  const s = .85, h = [-34 + 84 * s, 222 - 186 * s - 38 * s];
  const lan = [-120, -72, -24, 24, 72].map((x, i) => `<line x1="${x}" y1="-170" x2="${x}" y2="${-124 + (i % 2) * 16}" stroke="#C9BEF2" stroke-width="3"/>` + fanous(x, -116 + (i % 2) * 16, .8)).join('') +
    `<line x1="120" y1="-170" x2="120" y2="-110" stroke="#C9BEF2" stroke-width="3"/><path d="M120,-110 q0,8 -7,8" fill="none" stroke="#C9BEF2" stroke-width="3" stroke-linecap="round"/>`;
  add('Six days of Shawwal', 'After Eid', 'Six lanterns', 'One lantern lights up for each fast; she brings the sixth',
    sky('#F4F0FF') + lan + dot(h[0], h[1] + 42, 50, '#FFF6D2') + ground('#E2DAFA') + who(sp, pose, -34, s) +
    `<line x1="${f(h[0])}" y1="${f(h[1])}" x2="${f(h[0])}" y2="${f(h[1] + 12)}" stroke="#E5A500" stroke-width="3"/>` + fanous(h[0], h[1] + 20, 1) + dot(h[0], h[1], 25 * s, SK(sp)));
}
{ // Ten days of Dhul Hijjah: the Kaaba glowing far away, calm
  const sp = MAN('thobe'), pose = { sq: .02, nod: .5, headY: 5, turn: .25, eyes: { closed: 'calm' }, mouth: { shape: 'smile' }, armL: { x: 16, y: 114, elbow: [-68, 152], front: true } };
  add('Ten days of Dhul Hijjah', 'From about 7 May 2027', 'The Kaaba', 'Hand on the heart, the Kaaba glowing far away. Calm only',
    sky('#FFF0C2') + dot(54, 96, 118, '#FFE7A8') + dot(54, 96, 82, '#FFDD8C') + rr(-150, 120, 300, 130, 0, '#F3E6CC') + kaaba(54, 100, .42) + ground('#EADBBE') + who(sp, pose, -66));
}
{ // Arafah: the mount, golden sky, du'a toward it
  const sp = WOMAN('abaya', 6), pose = { nod: .5, headY: 3, turn: .2, eyes: { closed: 'calm' }, mouth: { shape: 'flat' }, armL: { x: -25, y: 116, hand: 'cup', elbow: [-88, 150], front: true }, armR: { x: 25, y: 116, hand: 'cup', elbow: [88, 150], front: true } };
  add('Day of Arafah', 'About 15 May 2027', 'Mount Arafah', 'A whole day of du\'a facing the mount, under the golden sky',
    sky('#FFD98A') + dot(-104, -118, 30, '#FFF0B8') + mountArafah(64, 128, .9) + ground('#F2B84A') + who(sp, pose, -58));
}
{ // Eid al-Adha: pats the ram
  const sp = BOY('adha'), pose = { eyes: { closed: 'happy' }, mouth: { shape: 'open', open: .7 }, tilt: 6, turn: .25, armR: { x: 92, y: 62, elbow: [96, 130] } };
  const s = .82, h = [-70 + 92 * s, 222 - 186 * s + 62 * s];
  add('Eid al-Adha', 'About 16 May 2027', 'The ram', 'Pats the ram\'s soft wool and shares Eid parcels (no animal is ever harmed on screen)',
    sky('#DDF0FF') + ground('#C3E3FA') + who(sp, pose, -70, s) + ram(28, 156, .8) + dot(h[0], h[1], 25 * s, SK(sp)));
}
{ // Hijri New Year: turns a giant calendar page
  const sp = WOMAN('abaya', 2), pose = { eyes: { cheek: .45, lookX: .7 }, mouth: { shape: 'grin', side: 1 }, turn: .35, armR: { x: 88, y: 20, elbow: [104, 104] } };
  add('Hijri New Year', 'About 6 Jun 2027', 'The first page', 'Turns the giant page to 1449 under the first thin crescent',
    sky('#EDEBFF') + crescent(-96, -116, 30, 12, -6, 28, '#FFC800') + page(78, -40, 8, '1448').replace('<g', '<g opacity=".55"') + page(66, -32, -6, '1449') + ground('#D9D4FA') + who(sp, pose, -54));
}
{ // Ashura: the parted sea; he fasts in thanks
  const sp = MAN('thobe'), pose = { eyes: { closed: 'calm' }, mouth: { shape: 'smile' }, nod: .3, armL: { x: 16, y: 114, elbow: [-68, 152], front: true } };
  const wall = `<path d="M-160,260 L-160,-60 Q-96,-78 -56,-18 Q-30,22 -18,74 L-74,260 Z" fill="#4EA8F5"/><path d="M-160,260 L-160,10 Q-110,-4 -80,40 Q-60,74 -52,130 L-98,260 Z" fill="#3189DA"/>` +
    `<path d="M-150,-62 Q-96,-74 -58,-22" fill="none" stroke="#A9DBFF" stroke-width="10" stroke-linecap="round"/>` + [[-150, -64, 9], [-128, -70, 8], [-104, -66, 8]].map(([x, y, r]) => dot(x, y, r, '#FFFFFF')).join('');
  add('Ashura', 'About 15 Jun 2027', 'The parted sea', 'The day the sea was opened: he fasts in thanks, hand on the heart',
    sky('#FFE9CF') + dot(0, -104, 58, '#FFDFA6') + dot(0, -104, 40, '#FFC86B') + `<path d="M-18,74 L18,74 L80,260 L-80,260 Z" fill="#F6DDAA"/>` + wall + `<g transform="scale(-1,1)">${wall}</g>` + who(sp, pose, 0, .78));
}
{ // White days: the full moon
  const sp = GIRL('green', 6), pose = { eyes: { cheek: .45, lookX: .6, lookY: -1 }, mouth: { shape: 'o', open: .4 }, turn: .3, armR: { x: 74, y: -30, hand: 'point' } };
  add('White days', '13 to 15 of every month', 'The full moon', 'Points at the full moon: three fasts this month',
    sky('#1E2350') + dot(60, -80, 92, '#2A3068') + dot(60, -80, 74, '#FFF4C2') + dot(36, -100, 12, '#F2E6A8') + dot(82, -60, 9, '#F2E6A8') + dot(74, -112, 6, '#F2E6A8') + stars([[-110, -130, 6], [-60, -70, 4], [-120, 10, 5]], '#FFF4C2') + ground('#2A3068') + who(sp, pose, -60, .85));
}
const VB = '-150 -170 300 420';
const css = `@font-face{font-family:N;src:url(Nunito-latin.woff2);font-weight:200 1000}
*{box-sizing:border-box}body{margin:0;background:#fff;font-family:N,sans-serif;color:#3C3C3C}
.wrap{width:1400px;padding:44px 48px 56px}
h1{font-size:46px;font-weight:900;margin:0 0 6px;letter-spacing:-.5px}
.sub{font-size:21px;font-weight:700;color:#777;margin:0 0 24px;line-height:1.4}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.card{border-radius:24px;border:2px solid #E5E5E5;box-shadow:0 4px 0 #E5E5E5;overflow:hidden;background:#fff}
.card svg{width:100%;height:auto;display:block}
.t{padding:10px 16px 16px}.t b{display:block;font-size:22px;font-weight:900}.t span{display:block;font-size:15px;font-weight:800;color:#8E7CE8;margin:1px 0 4px}.t em{font-style:normal;display:inline-block;font-size:14px;font-weight:900;color:#fff;background:#FF9600;border-radius:99px;padding:2px 10px;margin-bottom:6px}.t i{font-style:normal;display:block;font-size:16px;font-weight:700;color:#777;line-height:1.3}`;
const body = `<h1>Every season has one big symbol</h1>
<p class="sub">The symbol is the star of the season: it is on the launch screen, the room, the frame, the chest and the stickers,<br>and the character plays its part with it. Worship days stay calm; celebration is for Eid.</p>
<div class="grid">${C.map(c => `<div class="card"><svg viewBox="${VB}" width="300" height="420">${c.svg}</svg><div class="t"><em>${c.symbol}</em><b>${c.name}</b><span>${c.when}</span><i>${c.what}</i></div></div>`).join('')}</div>`;
module.exports = { masjid, fanous, date, gift, lid, kaaba, mountArafah, ram, page, confetti, stars, star, dot, octa };
if (require.main === module) {
fs.writeFileSync(dir + '/season2.html', `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="wrap">${body}</div></body></html>`);
(async () => {
  const br = await chromium.launch();
  const p = await br.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: +(process.argv[2] || 1) });
  await p.goto('file://' + dir + '/season2.html'); await p.waitForTimeout(300);
  await p.screenshot({ path: dir + '/season2.png', fullPage: true });
  await br.close();
})();
}
