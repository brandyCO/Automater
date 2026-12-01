// App icon round 2: option A chosen. Every tier gets its own feeling and moment, plus secret icons and season icons.
const R = require('./rig5.js');
const fs = require('fs');
const { chromium } = require('playwright');
const I = require('./icons.js');
const S = require('./season2.js');
const A = require('./animals.js');
const dir = __dirname;
const f = n => Math.round(n * 100) / 100;
const rr = R.rr, cap = R.cap, dot = A.dot, star4 = I.star4, octa = I.octa;
const MAN = I.MAN;
let uid = 0;
const crescent = (x, y, r, dx, dy, r2, c) => { const id = 'ic' + (uid++); return `<mask id="${id}"><rect x="-1000" y="-1000" width="3000" height="3000" fill="#fff"/><circle cx="${f(x + dx)}" cy="${f(y + dy)}" r="${r2}" fill="#000"/></mask><circle cx="${x}" cy="${y}" r="${r}" fill="${c}" mask="url(#${id})"/>`; };
const confetti = pts => pts.map(([x, y, a, c]) => `<g transform="translate(${x},${y}) rotate(${a})">${rr(-16, -8, 32, 16, 8, c)}</g>`).join('');
const sparkles = (pts, c) => pts.map(([x, y, r]) => star4(x, y, r, c)).join('');

// one icon: background, optional marker, the character (head + shoulders), props in character space (over) and in icon space (front)
const icon = o => {
  const { bg, deco = '', ring = null, inner = null, frame = '', spec = MAN('thobe'), face, at = [256, 278, 2.2], over = '', front = '', top = '#FFFFFF', clipChar = null } = o;
  let g = rr(0, 0, 512, 512, 0, bg) + deco;
  if (ring) g += octa(256, 250, 226, ring) + octa(256, 250, 198, inner);
  g += frame;
  const ch = `<g transform="translate(${at[0]},${at[1]}) scale(${at[2]})">${R.character(spec, face)}${over}</g>`;
  if (clipChar) { const id = 'cc' + (uid++); g += `<clipPath id="${id}">${clipChar}</clipPath><g clip-path="url(#${id})">${ch}</g>`; } else g += ch;
  g += front;
  if (top) g += star4(256, 40, 30, top);
  return g;
};
const T = Object.fromEntries(I.TIERS.map(t => [t.id, t]));
const base = id => { const t = T[id]; return { bg: t.bg, deco: t.deco ? t.deco() : '', ring: t.ring, inner: t.inner, frame: t.frame ? t.frame() : '', spec: MAN(t.outfit), top: t.star || '#FFFFFF' }; };
const SK = R.SKIN[3][0];

// ---- small props
const pearl = (x, y, r) => dot(x, y, r, '#FFFFFF') + dot(x + r * .3, y + r * .25, r * .55, '#EAF2F8') + dot(x - r * .35, y - r * .35, r * .28, '#FFFFFF');
const ember = (x, y, s, c = '#FFD84A') => `<path transform="translate(${x},${y}) scale(${s})" d="M0,-16 Q10,-2 8,6 Q6,14 0,14 Q-6,14 -8,6 Q-10,-2 0,-16 Z" fill="${c}"/>`;
const horseHead = () => {   // local: muzzle points +x; mirror it to face left
  const C = '#4A4458', M = '#F2C86F', Md = '#D9AC50', mz = '#5E5770';
  return `<path d="M-30,60 Q-60,140 -40,260" fill="none" stroke="${C}" stroke-width="90" stroke-linecap="round"/>` +
    [[-62, 40, 22], [-76, 84, 21], [-84, 128, 20], [-86, 172, 19]].map(([x, y, r], i) => dot(x, y, r, i % 2 ? Md : M)).join('') +
    `<path d="M-42,-34 Q-50,-66 -34,-64 Q-22,-52 -20,-34 Z" fill="${C}"/><path d="M-37,-40 Q-42,-58 -33,-57 Q-26,-50 -25,-40 Z" fill="${mz}"/>` +
    rr(-66, -42, 132, 84, 42, C) + rr(18, -40, 50, 80, 38, mz) + rr(44, -14, 10, 8, 4, '#3A3547') +
    `<path d="M30,22 Q44,30 56,22" fill="none" stroke="#3A3547" stroke-width="5" stroke-linecap="round"/>` + rr(-58, -50, 40, 20, 10, M) + dot(-48, -46, 12, Md) +
    `<path d="M14,-41 L14,41 M14,0 L66,0" fill="none" stroke="#FFC800" stroke-width="6" stroke-linecap="round"/>` + A.eye(-20, -8, 24, 34, .55);
};
const ramHead = () => [[-26, -6], [26, -6]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="15" fill="none" stroke="#E8C98F" stroke-width="12"/>` + dot(a, b, 5, '#D4AE6E')).join('') +
  rr(-23, -30, 46, 66, 23, '#6E5440') + dot(-11, -28, 12, '#FFFFFF') + dot(1, -32, 13, '#FFFFFF') + dot(13, -28, 12, '#FFFFFF') +
  rr(-17, -14, 13, 17, 6.5, '#FFFFFF') + rr(4, -14, 13, 17, 6.5, '#FFFFFF') + rr(-13, -12, 6, 9, 3, '#3C3C3C') + rr(8, -12, 6, 9, 3, '#3C3C3C') +
  rr(-8, 12, 16, 9, 4.5, '#4A3A2E') + `<path d="M-6,25 Q0,29 6,25" fill="none" stroke="#4A3A2E" stroke-width="3" stroke-linecap="round"/>` +
  `<path d="M-23,38 Q0,52 23,38" fill="none" stroke="#FF4B7A" stroke-width="9" stroke-linecap="round"/>` + dot(0, 48, 8, '#FFC800');
const book = (w, h, cover, mark) => rr(-w / 2, -h / 2, w, h, 8, cover) + rr(-w / 2 + 6, -h / 2 + 6, w - 12, h - 12, 6, 'none', `stroke="${mark}" stroke-width="3"`) + octa(0, 0, w * .18, mark);

// ================= TIERS: each one its own feeling and its own moment
const tiers = [
  ['main', 'Main', 'Everyone', 'A warm grin', icon({ ...base('main'), face: { eyes: { cheek: .5 }, mouth: { shape: 'grin' } } })],
  ['crystal', 'Crystal', 'Level 5', 'Wink and thumbs up', icon({ ...base('crystal'), face: { eyes: { cheek: .5, wink: -1 }, mouth: { shape: 'grin', side: -1 }, tilt: -4, armR: { x: 72, y: 30, hand: 'thumb', elbow: [98, 112] } } })],
  ['molten', 'Molten', 'Level 10', 'Fired up, fist raised', icon({ ...base('molten'), face: { eyes: { lid: .18, lidTilt: -.5, cheek: .3 }, mouth: { shape: 'grin', side: 1 }, armR: { x: 76, y: 4, elbow: [100, 100] } },
    front: ember(452, 210, 1.6) + ember(424, 160, 1.1, '#FFE58A') + ember(470, 140, .9) })],
  ['garden', 'Garden', 'Level 15', 'Eyes closed in joy, a bird drops by', icon({ ...base('garden'), face: { eyes: { closed: 'happy' }, mouth: { shape: 'smile' }, tilt: -3 },
    front: `<g transform="translate(430,262) scale(1.05)">${A.bird({ body: '#7ED957', belly: '#B9F08E', wing: '#4CAF50', wingTip: '#2E7D32', head: '#FFE066', tail: ['#2B6FD6', '#3E8BEA'], tailLen: 56, beak: '#F2C98A', cheek: '#6A5ACD', lines: '#3C3C3C', noPerch: true })}</g>` })],
  ['pearl', 'Pearl', 'Level 20', 'Wonder at a pearl in his palm', icon({ ...base('pearl'), face: { eyes: { pupil: 1.15, sparkle: 1, lookX: .7, lookY: .5 }, mouth: { shape: 'open', open: .5, side: 1 }, armR: { x: 70, y: 56, hand: 'palm', elbow: [100, 120] } },
    over: dot(70, 30, 24, '#BFEFFF') + pearl(70, 30, 16) })],
  ['borealis', 'Borealis', 'Level 25', 'Awe, looking up at the lights', icon({ ...base('borealis'), face: { eyes: { lookY: -1, lookX: -.3, pupil: 1.1, sparkle: 1 }, mouth: { shape: 'open', open: .35 }, tilt: -7 } })],
  ['galaxy', 'Galaxy', 'Level 30', 'Holds a little star', icon({ ...base('galaxy'), face: { eyes: { lookY: 1, cheek: .4, sparkle: 1 }, mouth: { shape: 'smile' }, nod: .3, armL: { x: -24, y: 92, hand: 'cup', elbow: [-86, 140], front: true }, armR: { x: 24, y: 92, hand: 'cup', elbow: [86, 140], front: true } },
    over: dot(0, 66, 24, '#4A3C9E') + star4(0, 64, 20, '#FFE58A') })],
  ['starlight', 'Starlight', 'Level 35', 'Peeks over the edge', (() => {
    const b = base('starlight'), clip = `<path d="M0,0 H512 V372 H0 Z"/>`;
    return icon({ ...b, at: [256, 318, 2.2], clipChar: clip, face: { eyes: { lookX: .7, cheek: .3 }, mouth: { shape: 'grin', side: 1 }, tilt: 6 },
      front: rr(66, 360, 380, 26, 13, b.ring) + dot(176, 360, 27, SK) + dot(336, 360, 27, SK) });
  })()],
  ['prism', 'Prism', 'Level 40', 'A big laugh, arms up', icon({ ...base('prism'), face: { eyes: { closed: 'happy' }, mouth: { shape: 'open', open: 1 }, tilt: 7, armL: { x: -86, y: -24 }, armR: { x: 86, y: -24 } },
    front: confetti([[96, 150, 30, '#FFC800'], [420, 170, -20, '#4EA8F5'], [440, 300, 50, '#3CC37A'], [70, 290, -40, '#FFFFFF']]) })],
  ['gate', 'Gate', 'Level 45', 'Salam, a wave at the golden gate', icon({ ...base('gate'), face: { eyes: { cheek: .5 }, mouth: { shape: 'smile', side: 1 }, tilt: -4, armR: { x: 76, y: -12, hand: 'wave', elbow: [104, 92] } } })],
  ['light', 'Pure light', 'Level 50', 'Cheek to cheek with his Arabian horse', icon({ ...base('light'), at: [214, 286, 2.1], face: { eyes: { cheek: .55, lookX: .5 }, mouth: { shape: 'grin', side: 1 }, tilt: -6 },
    front: `<g transform="translate(394,252) scale(-1.3,1.3) rotate(20)">${horseHead()}</g>` })],
];
// ================= SECRET icons: never on a level path
const secret = [
  ['Falconer', '365-day streak', 'Calm pride, the falcon on his shoulder', icon({ bg: '#C98E4F', deco: `<circle cx="256" cy="250" r="232" fill="#D9A267"/>`, ring: '#FFF1DE', inner: '#F2C86F', spec: MAN('green'), at: [226, 284, 2.1], top: '#FFFFFF',
    face: { eyes: { cheek: .45, lookX: .8 }, mouth: { shape: 'smile', side: 1 } }, front: `<g transform="translate(384,350) scale(1.5)">${A.falcon(true)}</g>` })],
  ['Khatm', 'Finish the whole Quran', 'Holds the mushaf close, eyes shut in joy', icon({ bg: '#159569', deco: Array.from({ length: 12 }, (_, i) => `<g transform="translate(256,250) rotate(${i * 30})">${rr(-14, -330, 28, 120, 14, '#1FB584')}</g>`).join(''), ring: '#FFF4E0', inner: '#FFC800', spec: MAN('thobe'), top: '#FFE58A',
    at: [256, 252, 2.05], face: { eyes: { closed: 'happy' }, mouth: { shape: 'smile' }, nod: .2, armL: { x: -46, y: 86, elbow: [-92, 140], front: true }, armR: { x: 46, y: 86, elbow: [92, 140], front: true } },
    over: `<g transform="translate(0,84)">${book(96, 72, '#0F7A55', '#FFC800')}</g>` + dot(-46, 86, 25, SK) + dot(46, 86, 25, SK) })],
  ['Hijab look', 'Free, in settings', 'The same icon with a hijab, for anyone', icon({ ...base('main'), spec: { who: 'woman', skin: 1, head: 'hijab', headC: 1, outfit: 'abaya', pin: '#FFC800' }, face: { eyes: { cheek: .5 }, mouth: { shape: 'grin', side: -1 } } })],
];
// ================= SEASON icons: the season's symbol is the star of the icon
const lanternRow = Array.from({ length: 6 }, (_, i) => { const x = 76 + i * 72, y = 62 + Math.abs(i - 2.5) * 12; return `<line x1="${x}" y1="0" x2="${x}" y2="${y}" stroke="#C9BEF2" stroke-width="5"/>` + S.fanous(x, y + 8, 1.2).replace(/#FFE58A/g, i < 5 ? '#FFE58A' : '#8F82D9'); }).join('');
const wall = `<path d="M-20,560 L-20,40 Q80,10 140,110 Q180,180 196,300 L120,560 Z" fill="#4EA8F5"/><path d="M-20,560 L-20,160 Q60,150 100,230 Q124,290 130,380 L70,560 Z" fill="#3189DA"/><path d="M-10,36 Q80,16 134,104" fill="none" stroke="#A9DBFF" stroke-width="18" stroke-linecap="round"/>` + [[0, 36, 16], [36, 24, 14], [72, 22, 13]].map(([x, y, r]) => dot(x, y, r, '#FFFFFF')).join('');
const seasons = [
  ["Jumu'ah", 'Every Friday', 'The masjid dome', icon({ bg: '#1FB584', deco: `<path d="M64,560 Q58,206 256,112 Q454,206 448,560 Z" fill="#FFEBC8"/><path d="M118,560 Q114,262 256,164" fill="none" stroke="#FFF6E2" stroke-width="26" stroke-linecap="round"/>` + rr(250, 40, 12, 60, 6, '#FFC800') + crescent(256, 34, 22, 9, -6, 18, '#FFC800'), top: null,
    face: { eyes: { cheek: .5 }, mouth: { shape: 'smile', side: 1 }, armR: { x: 78, y: 60, hand: 'palm', elbow: [118, 126] } }, over: `<g transform="translate(78,26) rotate(8)">${book(46, 58, '#159569', '#FFC800')}</g>` })],
  ['Ramadan', 'All month', 'The crescent and lantern', icon({ bg: '#2B2766', deco: sparkles([[70, 80, 14], [120, 40, 9], [460, 470, 10], [60, 430, 8]], '#FFD84A') + crescent(250, 270, 236, 92, -64, 206, '#FFD84A') + `<line x1="400" y1="0" x2="400" y2="66" stroke="#E5A500" stroke-width="5"/>` + dot(400, 120, 70, '#3A357E') + S.fanous(400, 74, 1.8), top: null,
    face: { eyes: { cheek: .5, lookX: .8, lookY: -.7 }, mouth: { shape: 'grin', side: 1 } }, at: [236, 292, 2.1] })],
  ['Last ten nights', 'Odd nights', 'A sky of light', icon({ bg: '#171B3D', deco: octa(256, 250, 250, '#20265A') + octa(256, 250, 196, '#2B3270') + octa(256, 250, 142, '#3A4290') + sparkles([[64, 70, 12], [448, 80, 14], [450, 430, 9], [60, 420, 8]], '#FFF4C2'), top: '#FFF4C2',
    face: { eyes: { closed: 'calm' }, mouth: { shape: 'smile' }, nod: .4 } })],
  ['Eid al-Fitr', 'Eid days', 'Bursting out of the gift', icon({ bg: '#8C74EA', top: null, at: [256, 250, 1.95],
    face: { eyes: { closed: 'happy' }, mouth: { shape: 'open', open: 1 }, armL: { x: -88, y: -50 }, armR: { x: 88, y: -50 } },
    front: rr(56, 378, 400, 160, 26, '#FF4B7A') + rr(56, 378, 400, 34, 17, '#E8346A') + rr(228, 378, 56, 160, 10, '#FFC800') + S.lid(400, 70, 24, .9) + confetti([[60, 90, 30, '#FFC800'], [110, 40, -30, '#3CC37A'], [470, 220, 20, '#FFFFFF'], [40, 250, 60, '#4EA8F5']]) })],
  ['Shawwal', 'Six fasts', 'Six lanterns, five lit', icon({ bg: '#5B45D6', deco: lanternRow, top: null, at: [256, 322, 2.0], face: { eyes: { cheek: .5, lookY: -1, lookX: .3 }, mouth: { shape: 'smile', side: 1 }, tilt: -4 } })],
  ['Dhul Hijjah', 'First ten days', 'The Kaaba, far and calm', icon({ bg: '#F2B84A', deco: dot(420, 400, 130, '#F7C966') + dot(420, 400, 84, '#FCD885') + rr(0, 430, 512, 82, 0, '#E3A43A') + `<g transform="translate(418,407) scale(.42)">${S.kaaba(0, 0, 1)}</g>`, top: '#FFFFFF', at: [188, 300, 1.95],
    face: { eyes: { closed: 'calm' }, mouth: { shape: 'smile' }, nod: .4, turn: .2 } })],
  ['Day of Arafah', '9 Dhul Hijjah', 'The mount at noon', icon({ bg: '#FFC94D', deco: dot(90, 90, 46, '#FFF0B8') + `<path d="M-40,560 Q60,360 260,330 Q460,320 560,420 L560,560 Z" fill="#C98E4F"/>` + rr(398, 214, 30, 130, 12, '#FFFFFF') + rr(390, 330, 46, 16, 8, '#F0E6D8'), top: null, at: [214, 296, 2.05],
    face: { eyes: { closed: 'calm' }, mouth: { shape: 'flat' }, nod: .5, turn: .2 } })],
  ['Eid al-Adha', 'Eid days', 'Cheek to cheek with the ram', icon({ bg: '#4EA8F5', deco: sparkles([[70, 90, 14], [450, 70, 10]], '#FFFFFF'), top: null, at: [200, 290, 2.05],
    face: { eyes: { closed: 'happy' }, mouth: { shape: 'open', open: .8 }, tilt: 6 }, front: `<g transform="translate(384,300) scale(2.4) rotate(-8)">${ramHead()}</g>` })],
  ['Hijri New Year', '1 Muharram', 'The first page', icon({ bg: '#3F3A9E', deco: crescent(84, 84, 46, 18, -10, 42, '#FFC800') + `<g transform="translate(368,142) rotate(10) scale(1.55)">${S.page(0, 0, 0, '1449')}</g>`, top: null, at: [196, 322, 1.9],
    face: { eyes: { cheek: .5, lookX: .8, lookY: -.4 }, mouth: { shape: 'grin', side: 1 } } })],
  ['Ashura', '10 Muharram', 'The parted sea', icon({ bg: '#FFE9CF', deco: dot(256, 70, 66, '#FFDFA6') + dot(256, 70, 44, '#FFC86B') + `<path d="M226,250 L286,250 L380,560 L132,560 Z" fill="#F6DDAA"/>` + wall + `<g transform="translate(512,0) scale(-1,1)">${wall}</g>`, top: null, at: [256, 310, 2.0],
    face: { eyes: { closed: 'calm' }, mouth: { shape: 'smile' }, nod: .3 } })],
  ['White days', '13 to 15 monthly', 'The full moon', icon({ bg: '#1E2350', deco: dot(372, 140, 128, '#2A3068') + dot(372, 140, 104, '#FFF4C2') + dot(338, 110, 18, '#F2E6A8') + dot(404, 170, 13, '#F2E6A8') + sparkles([[60, 70, 12], [120, 150, 7], [60, 250, 8]], '#FFF4C2'), top: null, at: [200, 310, 2.0],
    face: { eyes: { cheek: .4, lookX: .7, lookY: -1, sparkle: 1 }, mouth: { shape: 'open', open: .45, side: 1 }, armR: { x: 72, y: -40, hand: 'point', elbow: [112, 56] } } })],
];

const tile = (inner, size) => I.tile(inner, size);
const css = `@font-face{font-family:N;src:url(Nunito-latin.woff2);font-weight:200 1000}
*{box-sizing:border-box}body{margin:0;background:#fff;font-family:N,sans-serif;color:#3C3C3C}
.wrap{width:1400px;padding:44px 48px 56px}
h1{font-size:46px;font-weight:900;margin:0 0 6px;letter-spacing:-.5px}
.sub{font-size:21px;font-weight:700;color:#777;margin:0 0 10px;line-height:1.4}
.sec{font-size:30px;font-weight:900;margin:30px 0 2px}.note{font-size:18px;font-weight:700;color:#8a8a8a;margin:0 0 16px;line-height:1.35}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:22px 16px}
.it{display:flex;flex-direction:column;align-items:center;text-align:center}.it b{font-size:20px;font-weight:900;margin-top:10px}.it em{font-style:normal;font-size:14px;font-weight:900;color:#fff;border-radius:99px;padding:2px 10px;margin-top:4px}.it i{font-style:normal;font-size:16px;font-weight:700;color:#777;line-height:1.3;margin-top:4px}
.box{border-radius:24px;border:2px solid #E5E5E5;box-shadow:0 4px 0 #E5E5E5;padding:20px 22px;font-size:17px;font-weight:700;color:#666;line-height:1.4}.box b{display:block;font-size:22px;color:#3C3C3C;margin-bottom:6px}
.sizes{display:flex;align-items:flex-end;gap:22px;padding:18px 22px;border-radius:24px;background:#F3F1FA;margin-top:8px;flex-wrap:wrap}
.sizes div{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:13px;font-weight:800;color:#999}`;
const item = (svg, name, tag, tagC, line) => `<div class="it">${svg}<b>${name}</b><em style="background:${tagC}">${tag}</em><i>${line}</i></div>`;
const body = `<h1>App icon A: every tier has its own feeling</h1>
<p class="sub">Your pick, the face in the ayah marker on violet, stays the main icon. Each tier now changes the feeling and the moment, not only the colours.<br>On the home screen an icon is one still picture; in the icon picker and at the unlock moment, each one plays its move.</p>
<div class="sec">The ten tiers</div><p class="note">Won by level, or sooner with Diamond badges, same as today.</p>
<div class="grid">${tiers.map(([id, name, lv, line, svg]) => item(tile(svg, 232), name, lv, id === 'light' ? '#C24CF6' : id === 'main' ? '#8B95A5' : '#7E63E0', line)).join('')}</div>
<div class="sec">Secret icons</div><p class="note">Never on the level path. They come from rare moments, so very few people will have them.</p>
<div class="grid">${secret.map(([name, how, line, svg]) => item(tile(svg, 232), name, how, '#FF9600', line)).join('')}<div class="box"><b>Why they feel rare</b>Most people will only ever see the main icon and a few tiers. The secret ones show up only for the moment that earned them, and the unlock plays once, full screen.</div></div>
<div class="sec">Season icons</div><p class="note">Offered when the season starts: one tap to switch, and it goes back to your icon when the season ends.<br>Phones show a small "icon changed" note when an app changes its icon (iPhone always does), so we ask first, never switch silently.</p>
<div class="grid">${seasons.map(([name, when, line, svg]) => item(tile(svg, 232), name, when, '#1CB0F6', line)).join('')}</div>
<div class="sec">Still readable when tiny</div><p class="note">Home screen, Spotlight and Settings sizes.</p>
<div class="sizes">${[[tiers[0][4], 'Main'], [tiers[1][4], 'Crystal'], [tiers[7][4], 'Starlight'], [tiers[10][4], 'Pure light'], [seasons[1][3], 'Ramadan'], [seasons[3][3], 'Eid'], [seasons[7][3], 'Adha']].map(([svg, n]) => [60, 40].map(s => `<div>${tile(svg, s)}${s === 60 ? n : ''}</div>`).join('')).join('<div style="width:6px"></div>')}</div>`;
fs.writeFileSync(dir + '/icons2.html', `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="wrap">${body}</div></body></html>`);
(async () => {
  const br = await chromium.launch();
  const p = await br.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: +(process.argv[2] || 1) });
  await p.goto('file://' + dir + '/icons2.html'); await p.waitForTimeout(300);
  await p.screenshot({ path: dir + '/icons2.png', fullPage: true });
  await br.close();
})();
