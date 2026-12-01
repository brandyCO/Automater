// App icon concepts in the v5 style: options, the ten unlockable tiers, a small-size test and a home-screen test.
const R = require('./rig5.js');
const fs = require('fs');
const { chromium } = require('playwright');
const dir = __dirname;
const f = n => Math.round(n * 100) / 100;
const rr = R.rr;
Object.assign(R.OUT, { ramadan: { c: '#FFF4E0', d: '#F0DCB6', trim: '#FFC800', trimD: '#E5A500' } });
const VIOLET = '#5B3FBF', VIOLET2 = '#6E53D6';
const star4 = (x, y, r, c = '#FFC800') => `<path d="M${x},${y - r} Q${f(x + r * .2)},${f(y - r * .2)} ${x + r},${y} Q${f(x + r * .2)},${f(y + r * .2)} ${x},${y + r} Q${f(x - r * .2)},${f(y + r * .2)} ${x - r},${y} Q${f(x - r * .2)},${f(y - r * .2)} ${x},${y - r}Z" fill="${c}"/>`;
// the ayah marker: an eight-point star made of two rounded squares
const octa = (x, y, r, c, rad = .16) => { const s = r * 1.414; return `<g transform="translate(${x},${y})">${rr(-s / 2, -s / 2, s, s, s * rad, c)}<g transform="rotate(45)">${rr(-s / 2, -s / 2, s, s, s * rad, c)}</g></g>`; };
const MAN = (o = 'thobe') => ({ who: 'man', skin: 3, hairC: 0, beard: 'short', head: 'kufi', outfit: o });
const WOMAN = { who: 'woman', skin: 1, head: 'hijab', headC: 1, outfit: 'abaya', pin: '#FFC800' };
const cheer = { eyes: { cheek: .5 }, mouth: { shape: 'grin' }, armL: { x: -78, y: -40 }, armR: { x: 78, y: -40 } };
const smile = { eyes: { cheek: .5 }, mouth: { shape: 'grin' } };

let n = 0;
// tile: rounded square (the launcher crops it anyway; this is how it looks on iPhone)
const tile = (inner, size) => { const id = 'k' + (n++); return `<svg viewBox="0 0 512 512" width="${size}" height="${size}" style="display:block"><clipPath id="${id}"><rect width="512" height="512" rx="115"/></clipPath><g clip-path="url(#${id})">${inner}</g></svg>`; };

// ---- the options
// A: the face inside the ayah marker (keeps today's marker idea, reads like a face icon when tiny)
const optA = (t = TIERS[0], spec = MAN(t.outfit), face = smile) => rr(0, 0, 512, 512, 0, t.bg) + (t.deco ? t.deco() : '') + octa(256, 250, 226, t.ring) + octa(256, 250, 198, t.inner) + (t.frame ? t.frame() : '') +
  `<g transform="translate(256,278) scale(2.2)">${R.character(spec, face)}</g>` + star4(256, 40, 30, t.star || '#FFFFFF');
const optB = () => rr(0, 0, 512, 512, 0, VIOLET) + octa(256, 300, 250, VIOLET2) + `<g transform="translate(256,292) scale(3.05)">${R.character(MAN(), smile)}</g>` + star4(430, 80, 30) + star4(84, 120, 16, '#FFFFFF');
const optC = () => optA({ bg: '#22A060', ring: '#EAFBF0', inner: '#7EDC9F' }, WOMAN, { eyes: { cheek: .5 }, mouth: { shape: 'grin', side: -1 } });
const optD = (t = TIERS[0]) => rr(0, 0, 512, 512, 0, t.bg) + octa(256, 240, 214, t.ring) + octa(256, 240, 184, t.inner) +
  `<g transform="translate(256,270) scale(1.45)">${R.character(MAN(t.outfit), cheer)}</g>` + star4(256, 52, 30, '#FFFFFF');

// ---- the ten tiers, same names as today (crystal ... light), redrawn flat
const leaf = (x, y, a) => `<g transform="translate(${x},${y}) rotate(${a})">${rr(-14, -7, 28, 14, 7, '#3CC37A')}</g>`;
const TIERS = [
  { id: 'main', name: 'Main', bg: VIOLET, ring: '#FFF4E0', inner: '#FFC800', outfit: 'thobe' },
  { id: 'crystal', name: 'Crystal', bg: '#3F9BEA', ring: '#EAF7FF', inner: '#7CC4FF', outfit: 'thobe', deco: () => [[70, 90, 18], [446, 120, 14], [420, 420, 18], [90, 400, 12]].map(([x, y, r]) => `<g transform="translate(${x},${y}) rotate(45)">${rr(-r / 2, -r / 2, r, r, 3, '#BFE6FF')}</g>`).join('') },
  { id: 'molten', name: 'Molten', bg: '#F26B1D', ring: '#FFEBD2', inner: '#FFB04D', outfit: 'thobe', star: '#FFE14D', deco: () => [[80, 420, 10], [130, 460, 7], [430, 440, 9], [470, 380, 6], [60, 340, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFC14D"/>`).join('') },
  { id: 'garden', name: 'Garden', bg: '#22A060', ring: '#EAFBF0', inner: '#7EDC9F', outfit: 'green', frame: () => leaf(70, 170, -30) + leaf(442, 170, 30) + leaf(70, 330, 30) + leaf(442, 330, -30) + [[92, 140], [420, 140], [92, 360], [420, 360]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#FF86A8"/>`).join('') },
  { id: 'pearl', name: 'Pearl', bg: '#2FB0D6', ring: '#F2FCFF', inner: '#8FDCF2', outfit: 'thobe', frame: () => Array.from({ length: 16 }, (_, i) => { const a = i / 16 * Math.PI * 2; return `<circle cx="${f(256 + Math.cos(a) * 232)}" cy="${f(250 + Math.sin(a) * 232)}" r="10" fill="#FFFFFF"/>`; }).join('') },
  { id: 'borealis', name: 'Borealis', bg: '#0F6E6A', ring: '#E2FBF6', inner: '#4FD1BC', outfit: 'thobe', deco: () => `<path d="M-20,120 Q120,40 260,110 T540,90" fill="none" stroke="#5FF5E0" stroke-width="26" stroke-linecap="round" opacity=".55"/><path d="M-20,180 Q140,110 280,170 T540,150" fill="none" stroke="#8BFFB0" stroke-width="18" stroke-linecap="round" opacity=".45"/>` },
  { id: 'galaxy', name: 'Galaxy', bg: '#2C2178', ring: '#EFE8FF', inner: '#8C74EA', outfit: 'nightsky', deco: () => [[70, 80, 10], [450, 70, 8], [460, 300, 10], [60, 300, 7], [120, 460, 8], [400, 450, 9]].map(([x, y, r]) => star4(x, y, r, '#FFF4C2')).join('') },
  { id: 'starlight', name: 'Starlight', bg: '#2953CC', ring: '#EAF1FF', inner: '#8FB0FF', outfit: 'sky', deco: () => [[80, 100, 14], [440, 110, 12], [460, 330, 9], [56, 330, 10]].map(([x, y, r]) => star4(x, y, r, '#FFFFFF')).join('') },
  { id: 'prism', name: 'Prism', bg: '#D9479E', ring: '#FFEAF6', inner: '#FF9AD5', outfit: 'thobe', deco: () => [[64, 84, '#FFC800'], [448, 84, '#4EA8F5'], [448, 430, '#3CC37A'], [64, 430, '#FFFFFF'], [470, 250, '#FFC800'], [42, 250, '#4EA8F5']].map(([x, y, c]) => `<g transform="translate(${x},${y}) rotate(45)">${rr(-11, -11, 22, 22, 5, c)}</g>`).join('') },
  { id: 'gate', name: 'Gate', bg: '#33278F', ring: '#FFC800', inner: '#8C74EA', outfit: 'nightsky', frame: () => octa(256, 250, 240, 'none').replace(/fill="none"/g, 'fill="none" stroke="#FFC800" stroke-width="8"') },
  { id: 'light', name: 'Pure light', bg: '#FFB31A', ring: '#FFF8E1', inner: '#FFD84A', outfit: 'ramadan', star: '#FFFFFF', deco: () => Array.from({ length: 12 }, (_, i) => `<g transform="translate(256,250) rotate(${i * 30})">${rr(-14, -330, 28, 120, 14, '#FFD066')}</g>`).join('') },
];

// ---- a home screen to test recognisability (generic app tiles, no real brands)
const generic = (c, glyph) => rr(0, 0, 512, 512, 0, c) + glyph;
const G = [
  ['#34C759', `<circle cx="256" cy="256" r="120" fill="none" stroke="#fff" stroke-width="40"/>`], ['#0A84FF', rr(136, 136, 240, 240, 40, '#fff')], ['#FF9F0A', `<path d="M256,120 L392,392 L120,392 Z" fill="#fff"/>`],
  ['#8E8E93', `<circle cx="256" cy="256" r="90" fill="#fff"/>`], ['#FF375F', rr(120, 216, 272, 80, 40, '#fff')], ['#30B0C7', `<circle cx="196" cy="256" r="60" fill="#fff"/><circle cx="316" cy="256" r="60" fill="#fff"/>`],
  ['#1C1C1E', rr(160, 120, 192, 272, 30, '#fff')], ['#64D2FF', `<path d="M128,320 Q256,120 384,320 Z" fill="#fff"/>`], ['#BF5AF2', rr(206, 110, 100, 292, 50, '#fff')],
  ['#FFD60A', `<circle cx="256" cy="256" r="110" fill="#3C3C3C"/>`], ['#5E5CE6', `<path d="M140,256 L256,140 L372,256 L256,372 Z" fill="#fff"/>`],
];
const home = (ours, label) => {
  const apps = G.slice(0, 11).map((g, i) => ({ svg: tile(generic(...g), 62), name: ['Fitness', 'Files', 'Maps', 'Camera', 'Music', 'Chat', 'Notes', 'Weather', 'Mail', 'Clock', 'Store'][i] }));
  apps.splice(5, 0, { svg: tile(ours, 62), name: 'Ayah Studio', me: 1 });
  return `<div class="phone"><div class="hs">${apps.map(a => `<div class="app${a.me ? ' me' : ''}">${a.svg}<span>${a.name}</span></div>`).join('')}</div><div class="cap">${label}</div></div>`;
};

const css = `@font-face{font-family:N;src:url(Nunito-latin.woff2);font-weight:200 1000}
*{box-sizing:border-box}body{margin:0;background:#fff;font-family:N,sans-serif;color:#3C3C3C}
.wrap{width:1400px;padding:44px 48px 56px}
h1{font-size:46px;font-weight:900;margin:0 0 6px;letter-spacing:-.5px}
.sub{font-size:21px;font-weight:700;color:#777;margin:0 0 20px;line-height:1.4}
.sec{font-size:26px;font-weight:900;margin:34px 0 4px}.note{font-size:18px;font-weight:700;color:#8a8a8a;margin:0 0 14px}
.opts{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.opt{border-radius:24px;border:2px solid #E5E5E5;box-shadow:0 4px 0 #E5E5E5;padding:18px 18px 16px;display:flex;flex-direction:column;align-items:center}
.opt.rec{border-color:#58CC02;box-shadow:0 4px 0 #58A700}
.opt b{font-size:22px;font-weight:900;margin-top:12px}.opt i{font-style:normal;font-size:16px;font-weight:700;color:#777;text-align:center;line-height:1.35;margin-top:4px}
.tag{font-size:13px;font-weight:900;color:#fff;background:#58CC02;border-radius:99px;padding:3px 10px;margin-top:8px;letter-spacing:.5px}
.tiers{display:grid;grid-template-columns:repeat(6,1fr);gap:14px}
.tier{display:flex;flex-direction:column;align-items:center}.tier span{font-size:16px;font-weight:900;margin-top:6px}.tier em{font-style:normal;font-size:13px;font-weight:800;color:#999}
.sizes{display:flex;align-items:flex-end;gap:26px;padding:20px 24px;border-radius:24px;background:#F7F7F7;margin-bottom:12px}
.sizes div{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:14px;font-weight:800;color:#999}
.phones{display:flex;gap:24px}
.phone{flex:1;border-radius:36px;padding:26px 22px 18px;background:linear-gradient(160deg,#2a2f4a,#4b3a7a 55%,#8a5a8f)}
.phone.light{background:linear-gradient(160deg,#dfe9f5,#f3e7ee)}
.hs{display:grid;grid-template-columns:repeat(4,1fr);gap:18px 10px}
.app{display:flex;flex-direction:column;align-items:center;gap:5px}.app span{font-size:12px;font-weight:700;color:#fff}.light .app span{color:#333}
.cap{color:#fff;font-weight:800;font-size:15px;margin-top:14px;text-align:center}.light .cap{color:#555}`;
const tierRule = { crystal: 'Level 5', molten: 'Level 10', garden: 'Level 15', pearl: 'Level 20', borealis: 'Level 25', galaxy: 'Level 30', starlight: 'Level 35', prism: 'Level 40', gate: 'Level 45', light: 'Level 50' };
const body = `<h1>The app icon, redrawn as the new character</h1>
<p class="sub">Today's icon is the old character inside the ayah marker. These keep that idea and that marker, drawn with the v5 rules:<br>flat colour, white eyes with lids, a nose, the mouth to one side, big round hands, no gradients or glow.</p>
<div class="opts">
<div class="opt rec">${tile(optA(), 250)}<b>A. Face in the ayah marker</b><i>Today's marker idea with the new face filling it. Reads like a face even when tiny.</i><span class="tag">RECOMMENDED</span></div>
<div class="opt">${tile(optB(), 250)}<b>B. Face close-up</b><i>Duolingo's approach: just the face. The most readable when tiny.</i></div>
<div class="opt">${tile(optC(), 250)}<b>C. Hijab version</b><i>Option A with a hijab, as a free choice for anyone in settings.</i></div>
<div class="opt">${tile(optD(), 250)}<b>D. Full character cheering</b><i>Closest to today's icon, but it gets busy below 60px.</i></div>
</div>
<div class="sec">The ten unlockable tiers, redrawn on option A</div><p class="note">Same names and the same rules as today (won by level, or sooner with Diamond badges). Each tier changes the colours, the marker and the outfit</p>
<div class="tiers">${TIERS.map(t => `<div class="tier">${tile(optA(t), 180)}<span>${t.name}</span><em>${t.id === 'main' ? 'Everyone' : tierRule[t.id]}</em></div>`).join('')}</div>
<div class="sec">Does it still read when it's tiny?</div><p class="note">The sizes a phone really shows: home screen, Spotlight and Settings, the notification icon</p>
<div class="sizes">${[180, 120, 76, 60, 40, 29].map(s => `<div>${tile(optA(), s)}A ${s}px</div>`).join('')}<div style="width:20px"></div>${[76, 40, 29].map(s => `<div>${tile(optB(), s)}B ${s}</div>`).join('')}<div style="width:20px"></div>${[76, 40, 29].map(s => `<div>${tile(optD(), s)}D ${s}</div>`).join('')}</div>
<div class="phones">${home(optA(), 'Option A on a dark wallpaper')}${home(optD(), 'Option D on a dark wallpaper')}<div class="phone light">${home(optA(), 'Option A on a light wallpaper').replace('<div class="phone">', '').replace(/<\/div>$/, '')}</div></div>`;
module.exports = { TIERS, octa, star4, tile, optA, MAN, WOMAN, VIOLET, VIOLET2, leaf, home, smile };
if (require.main === module) {
fs.writeFileSync(dir + '/icons.html', `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="wrap">${body}</div></body></html>`);
(async () => {
  const br = await chromium.launch();
  const p = await br.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: +(process.argv[2] || 1) });
  await p.goto('file://' + dir + '/icons.html'); await p.waitForTimeout(300);
  await p.screenshot({ path: dir + '/icons.png', fullPage: true });
  await br.close();
})();
}
