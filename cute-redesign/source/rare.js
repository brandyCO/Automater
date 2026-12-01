// Rare looks sheet: full character looks with a mount or companion, same flat rules as rig5.
const R = require('./rig5.js');
const fs = require('fs');
const { chromium } = require('playwright');
const dir = __dirname;
const f = n => Math.round(n * 100) / 100;
const rr = R.rr, cap = R.cap;
const dot = (x, y, r, c, o = '') => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${c}" ${o}/>`;
const star = (x, y, r, c = '#FFD84A') => `<path d="M${x},${y - r} Q${f(x + r * .18)},${f(y - r * .18)} ${x + r},${y} Q${f(x + r * .18)},${f(y + r * .18)} ${x},${y + r} Q${f(x - r * .18)},${f(y + r * .18)} ${x - r},${y} Q${f(x - r * .18)},${f(y - r * .18)} ${x},${y - r}Z" fill="${c}"/>`;
// a white pill eye with the pupil in the upper half (same rule as the people)
const eye = (x, y, w, h, lookX = .3, lid = 0, lidC = '#000') => {
  let g = rr(x - w / 2, y - h / 2, w, h, w / 2, '#FFFFFF');
  const pw = w * .46, ph = h * .5, px = x + lookX * (w / 2 - pw / 2 - 1.5), py = y - h * .12;
  g += rr(px - pw / 2, py - ph / 2, pw, ph, pw / 2, '#3C3C3C') + dot(px + pw * .2, py - ph * .22, pw * .24, '#fff');
  if (lid) g += `<path d="M${f(x - w / 2 - 2)},${f(y - h / 2 - 2)} L${f(x + w / 2 + 2)},${f(y - h / 2 - 2)} L${f(x + w / 2 + 2)},${f(y - h / 2 + h * lid)} L${f(x - w / 2 - 2)},${f(y - h / 2 + h * lid + 3)} Z" fill="${lidC}"/>`;
  return g;
};

// ---------- the Arabian horse (side view, facing right, ground at y = 0): chunky body, short thick legs, big head
const HH = { x: 150, y: -268, a: 24 };   // head centre and tilt, shared with the reins
const hpt = (lx, ly) => { const r = HH.a * Math.PI / 180; return [HH.x + lx * Math.cos(r) - ly * Math.sin(r), HH.y + lx * Math.sin(r) + ly * Math.cos(r)]; };
function horse(C, Cd, M, Md, muzzle, HOOF = '#2B2733') {
  let g = '';
  g += rr(-150, -8, 320, 16, 8, '#00000014');                                  // pill shadow
  const leg = (x, c, hoof, lift = 0) => lift ? cap([[x, -120], [x + 6, -70], [x + 26, -46]], 36, c) + `<g transform="translate(${x + 30},-40) rotate(-35)">${rr(-20, -11, 40, 22, 10, hoof)}</g>`
    : cap([[x, -120], [x, -18]], 36, c) + rr(x - 20, -22, 40, 22, 10, hoof);
  g += leg(-50, Cd, HOOF) + leg(62, Cd, HOOF);                                     // far legs, one shade step
  g += `<path d="M-100,-196 Q-150,-232 -162,-170 Q-170,-120 -150,-84" fill="none" stroke="${Md}" stroke-width="36" stroke-linecap="round"/>`;   // high-carried Arabian tail
  g += `<path d="M-104,-196 Q-140,-218 -146,-168 Q-150,-128 -136,-100" fill="none" stroke="${M}" stroke-width="22" stroke-linecap="round"/>`;
  g += rr(-116, -212, 232, 112, 56, C);                                            // body
  g += leg(-80, C, HOOF) + leg(84, C, HOOF, 1);                                   // near legs, one front hoof lifted (pawing)
  g += `<path d="M60,-170 Q70,-236 116,-262" fill="none" stroke="${C}" stroke-width="78" stroke-linecap="round"/>`;   // arched neck
  for (let i = 0; i <= 5; i++) { const t = i / 5, x = (1 - t) ** 2 * 22 + 2 * (1 - t) * t * 30 + t * t * 84, y = (1 - t) ** 2 * -184 + 2 * (1 - t) * t * -262 + t * t * -292; g += dot(x, y, 20 - i, i % 2 ? Md : M); } // braided mane along the arch
  g += `<g transform="translate(${HH.x},${HH.y}) rotate(${HH.a})">`;
  g += `<path d="M-42,-34 Q-50,-66 -34,-64 Q-22,-52 -20,-34 Z" fill="${C}"/><path d="M-37,-40 Q-42,-58 -33,-57 Q-26,-50 -25,-40 Z" fill="${muzzle}"/>`;   // small pointed ear
  g += rr(-66, -42, 132, 84, 42, C) + rr(18, -40, 50, 80, 38, muzzle);           // big head, soft muzzle
  g += rr(44, -14, 10, 8, 4, '#3A3547');                                           // nostril
  g += `<path d="M30,22 Q44,30 56,22" fill="none" stroke="#3A3547" stroke-width="5" stroke-linecap="round"/>`;   // small smile
  g += rr(-58, -50, 40, 20, 10, M) + dot(-48, -46, 12, Md);                        // forelock
  g += `<path d="M14,-41 L14,41 M14,0 L66,0" fill="none" stroke="#FFC800" stroke-width="6" stroke-linecap="round"/>`;   // bridle
  g += `</g>`;
  const [ex, ey] = hpt(-20, -8);
  g += eye(ex, ey, 24, 34, .55);
  return g;
}

// ---------- the camel, kneeling (the famous kneel before the rider steps down)
function camel() {
  const C = '#E3B577', Cd = '#C9965A', Ml = '#F0CD98';
  let g = rr(-140, -8, 360, 16, 8, '#00000014');
  g += `<path d="M-106,-92 Q-138,-80 -132,-48" fill="none" stroke="${Cd}" stroke-width="14" stroke-linecap="round"/>` + dot(-132, -46, 9, Cd);   // tail
  g += rr(-116, -40, 84, 38, 19, Cd) + rr(40, -40, 88, 38, 19, Cd);              // folded legs, one shade step
  g += rr(-118, -128, 236, 100, 50, C);                                            // body
  g += `<path d="M-92,-116 Q-86,-222 -8,-224 Q70,-222 76,-116 Z" fill="${C}"/>`;   // hump
  // saddle blanket over the hump with tassels
  g += `<path d="M-78,-150 Q-70,-214 -8,-216 Q54,-214 62,-150 L56,-104 L-72,-104 Z" fill="#E8434F"/>`;
  g += rr(-74, -122, 132, 14, 7, '#FFC800') + rr(-70, -160, 124, 8, 4, '#3CC37A');
  [-64, -40, -16, 8, 32].forEach((x, i) => { g += rr(x - 2, -108, 4, 14, 2, '#FFC800') + dot(x, -88, 7, ['#FF86A8', '#4EA8F5', '#FFC800', '#3CC37A', '#FF86A8'][i]); });
  g += rr(-112, -46, 40, 14, 7, '#B07E45') + rr(52, -46, 44, 14, 7, '#B07E45');   // knee pads
  // neck: dips forward then rises
  g += `<path d="M84,-92 Q160,-84 158,-156 Q156,-206 176,-232" fill="none" stroke="${C}" stroke-width="50" stroke-linecap="round"/>`;
  g += `<g transform="translate(196,-240) rotate(12)">`;
  g += rr(-54, -32, 108, 64, 32, C) + rr(12, -30, 50, 60, 28, Ml);                  // head + soft muzzle
  g += `<path d="M-38,-22 Q-48,-40 -34,-40 Q-28,-32 -28,-22 Z" fill="${Cd}"/>`;    // small ear
  g += `<path d="M22,14 Q34,22 46,14" fill="none" stroke="${Cd}" stroke-width="5" stroke-linecap="round"/>` + rr(38, -8, 8, 5, 2.5, Cd);   // content smile, nostril
  g += `<path d="M-6,-26 L-6,26 M-6,0 L50,0" fill="none" stroke="#E8434F" stroke-width="5" stroke-linecap="round"/>`;   // halter
  g += `</g>`;
  g += eye(184, -256, 22, 30, .5, .5, C);                                          // droopy lids: the camel's calm look
  return g;
}

// ---------- falcon (perched, three-quarter profile facing left): dark cap, malar stripe, hooked beak, long folded wing
function falcon() {
  const C = '#7A6A5E', Cd = '#5C4E44', L = '#F5EBDD';
  let g = `<path d="M10,-30 L30,22 Q32,30 24,30 L14,30 Q8,30 6,22 L-2,-20 Z" fill="${Cd}"/>`;          // tail
  g += `<g transform="rotate(-12)">` + rr(-26, -78, 52, 86, 26, C) + rr(-22, -66, 30, 70, 15, L) + `</g>`;   // body leaning forward, pale chest
  [[-14, -48], [-6, -36], [-16, -26], [-8, -14]].forEach(([x, y]) => { g += rr(x - 3, y - 2, 6, 4, 2, '#B8A99A'); });
  g += `<path d="M2,-64 Q34,-62 34,-26 Q34,6 22,22 Q8,4 4,-30 Z" fill="${Cd}"/>`;                     // folded wing
  g += dot(-6, -92, 26, C);                                                                             // head
  g += `<path d="M-30,-98 Q-26,-122 0,-118 Q20,-112 18,-94 Q-4,-104 -30,-98 Z" fill="${Cd}"/>`;      // dark cap
  g += rr(-24, -98, 28, 30, 14, L);                                                                     // pale cheek
  g += rr(-14, -86, 8, 20, 4, Cd);                                                                      // malar stripe
  g += dot(-14, -96, 11, '#FFC800') + eye(-14, -96, 14, 18, -.5);                                       // yellow eye ring
  g += `<path d="M-30,-92 Q-44,-92 -46,-80 Q-40,-84 -34,-82 Q-30,-84 -28,-86 Z" fill="#3C3C3C"/><path d="M-30,-96 Q-38,-96 -40,-90 L-28,-88 Z" fill="#FFC800"/>`;   // hooked beak, yellow cere
  g += dot(-8, 4, 6, '#FFC800') + dot(6, 4, 6, '#FFC800');                                             // talons
  return g;
}

// ---------- kitten (sitting, front view)
function kitten() {
  const C = '#F5A25B', Cd = '#E0874A', L = '#FFE9D2';
  let g = `<path d="M24,30 Q58,30 52,-6" fill="none" stroke="${Cd}" stroke-width="13" stroke-linecap="round"/>`;   // tail
  g += rr(-27, -6, 54, 46, 22, C) + rr(-14, 4, 28, 34, 14, L);                       // body, pale belly
  g += rr(-22, 30, 18, 12, 6, L) + rr(4, 30, 18, 12, 6, L);                          // paws
  g += `<path d="M-30,-40 L-28,-72 L-6,-52 Z" fill="${C}" stroke="${C}" stroke-width="8" stroke-linejoin="round"/><path d="M30,-40 L28,-72 L6,-52 Z" fill="${C}" stroke="${C}" stroke-width="8" stroke-linejoin="round"/>`;
  g += `<path d="M-24,-46 L-24,-62 L-12,-52 Z" fill="#FFB2C8"/><path d="M24,-46 L24,-62 L12,-52 Z" fill="#FFB2C8"/>`;
  g += rr(-34, -60, 68, 56, 26, C);                                                  // head
  g += rr(-4, -60, 8, 12, 4, Cd) + rr(-14, -58, 6, 9, 3, Cd) + rr(8, -58, 6, 9, 3, Cd);   // tabby stripes
  g += eye(-13, -34, 15, 20, .3) + eye(13, -34, 15, 20, .3);
  g += rr(-4, -22, 8, 6, 3, '#FF86A8') + `<path d="M-7,-14 Q-3,-9 0,-14 Q3,-9 7,-14" fill="none" stroke="${Cd}" stroke-width="3" stroke-linecap="round"/>`;
  return g;
}

// ---------- shemagh (head cloth) for the Desert Traveller: drape behind the head, frame round the face, agal on top
const SHM = `<pattern id="shm" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#FFFFFF"/><rect width="6" height="6" rx="1.5" fill="#E8434F"/><rect x="6" y="6" width="6" height="6" rx="1.5" fill="#F7B7BD"/></pattern>`;
const shemaghBack = SHM + `<path d="M-66,-30 Q-72,60 -88,122 Q-90,132 -78,132 L78,132 Q90,132 88,122 Q72,60 66,-30 Z" fill="url(#shm)"/>`;
const shemaghTop = `<path d="M-62,0 Q-66,-90 0,-92 Q66,-90 62,0 L50,-8 Q47,-40 0,-42 Q-47,-40 -50,-8 Z" fill="url(#shm)"/>` +
  `<path d="M-50,-8 Q-47,-40 0,-42 Q47,-40 50,-8" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linejoin="round"/>` +
  rr(-58, -66, 116, 13, 6.5, '#2B2B2B') + rr(-54, -80, 108, 10, 5, '#2B2B2B');

// ---------- scenes
const scene = (vb, w, inner) => `<svg viewBox="${vb}" width="${w}" style="display:block;width:100%;height:auto">${inner}</svg>`;
// Andalusian Rider on a white horse
const RIDER = { who: 'man', skin: 4, hairC: 0, beard: 'full', head: 'andalus', outfit: 'andalus' };
const riderPose = { eyes: { cheek: .5 }, mouth: { shape: 'grin' }, tilt: -3, armL: { x: 22, y: 146, elbow: [-62, 150], front: true }, armR: { x: 62, y: 142, elbow: [100, 118], front: true } };
const rid = 'rclip';
const horseScene = (() => {
  let g = rr(-300, -440, 600, 500, 0, '#FFF1DE') + dot(214, -330, 50, '#FFE0B0') + rr(-300, 0, 600, 60, 0, '#F4D9B5');
  g += `<path d="M-300,-40 Q-120,-90 40,-50 Q170,-20 300,-70 L300,0 L-300,0 Z" fill="#F7E3C4"/>`;   // dunes
  g += `<g transform="translate(60,0) scale(1.12)">` + horse('#4A4458', '#3A3547', '#F2C86F', '#D9AC50', '#5E5770');
  g += `<path d="M-62,-210 Q-6,-222 50,-210 L56,-132 Q-4,-120 -68,-132 Z" fill="#E8434F"/>` + rr(-68, -148, 124, 12, 6, '#FFC800') + rr(-54, -222, 98, 22, 11, '#8A4B24') + `</g>`;   // saddle
  const pose = { eyes: { cheek: .5 }, mouth: { shape: 'grin' }, tilt: -4, turn: .25, armL: { x: -92, y: -12, hand: 'wave', bend: .5 }, armR: { x: 84, y: 120, elbow: [90, 170], front: true } };
  g += `<g transform="translate(-150,-216)">${R.shadow(150, '#00000014', 216)}${R.character(RIDER, pose)}</g>`;
  const [m1, m2] = hpt(56, 14);
  g += `<path d="M-66,-96 Q80,-150 ${f(60 + m1 * 1.12)},${f(m2 * 1.12)}" fill="none" stroke="#8A4B24" stroke-width="5" stroke-linecap="round"/>`;   // reins from his hand to the bridle
  g += star(-240, -380, 12) + star(-190, -410, 8) + star(270, -220, 9);
  return g;
})();
// Desert Traveller with a kneeling camel
const TRAV = { who: 'man', skin: 5, hairC: 0, beard: 'short', head: 'kufi', outfit: 'thobe' };
const camelScene = (() => {
  let g = rr(-300, -400, 600, 460, 0, '#FFE7C2') + dot(220, -300, 46, '#FFD38A') + rr(-300, 0, 600, 60, 0, '#F0CF98');
  g += `<path d="M-300,-30 Q-160,-90 0,-44 Q140,-6 300,-60 L300,0 L-300,0 Z" fill="#F6DDB0"/>`;
  g += `<g transform="translate(10,0)">${camel()}</g>`;
  const pose = { eyes: { cheek: .5 }, mouth: { shape: 'grin' }, tilt: -4, armR: { x: 92, y: -14, hand: 'wave', bend: .5 }, chest: shemaghBack };
  g += `<g transform="translate(-190,-216)">${R.shadow(150, '#00000014', 216)}${R.character(TRAV, pose)}${shemaghTop}</g>`;
  return g;
})();
// Falconer
const FALC = { who: 'man', skin: 2, hairC: 1, beard: 'full', head: 'kufi', outfit: 'green' };
const falconScene = (() => {
  let g = rr(-170, -260, 340, 520, 0, '#E3F1FF') + rr(-170, 226, 340, 40, 0, '#CFE6FA') + dot(-110, -190, 30, '#FFFFFF') + dot(-82, -196, 22, '#FFFFFF');
  g += `<g transform="translate(-30,34) scale(.84)">` + R.shadow(150, '#00000014', 216);
  g += R.character(FALC, { eyes: { cheek: .4, lookX: .8, lookY: -.7 }, mouth: { shape: 'smile', side: 1 }, turn: .3, armR: { x: 84, y: 10, elbow: [112, 96] } });
  g += cap([[98, 64], [86, 18]], 44, '#8A4B24') + dot(84, 10, 27, '#8A4B24') + rr(66, 48, 44, 12, 6, '#6E3A1C');   // leather glove
  g += `<g transform="translate(90,-14)">${falcon()}</g></g>`;
  return g;
})();
// Kitten companion
const KID = { who: 'girl', skin: 3, head: 'hijab', headC: 1, outfit: 'rose' };
const kittenScene = (() => {
  let g = rr(-170, -260, 340, 520, 0, '#FFEEF3') + rr(-170, 226, 340, 40, 0, '#FAD6E1');
  g += `<g transform="translate(-44,30)">${R.shadow(120, '#00000014', 186)}${R.character(KID, { eyes: { cheek: .5, lookX: .8, lookY: .8 }, mouth: { shape: 'open', open: .6 }, tilt: 8, armR: { x: 96, y: 104, bend: .2 } })}</g>`;
  g += rr(56, 209, 96, 14, 7, '#00000014') + `<g transform="translate(104,178)">${kitten()}</g>`;
  g += `<path d="M128,92 q-6,-10 0,-14 q6,4 0,14" fill="#FF86A8"/><path d="M142,82 q-5,-8 0,-11 q5,3 0,11" fill="#FF86A8"/>`;   // tiny hearts
  return g;
})();

const chip = (t, c) => `<span class="chip" style="background:${c}">${t}</span>`;
const card = (svg, name, rar, rc, txt) => `<div class="card"><div class="pic">${svg}</div><div class="t">${chip(rar, rc)}<b>${name}</b><i>${txt}</i></div></div>`;
const css = `@font-face{font-family:N;src:url(Nunito-latin.woff2);font-weight:200 1000}
*{box-sizing:border-box}body{margin:0;background:#fff;font-family:N,sans-serif;color:#3C3C3C}
.wrap{width:1400px;padding:44px 48px 56px}
h1{font-size:46px;font-weight:900;margin:0 0 6px;letter-spacing:-.5px}
.sub{font-size:21px;font-weight:700;color:#777;margin:0 0 24px;line-height:1.4}
.row{display:grid;gap:16px;margin-bottom:16px}.r2{grid-template-columns:1fr 1fr}.r3{grid-template-columns:1fr 1fr 1fr}
.card{border-radius:24px;border:2px solid #E5E5E5;box-shadow:0 4px 0 #E5E5E5;overflow:hidden;background:#fff}
.t{padding:12px 18px 18px}.t b{display:block;font-size:24px;font-weight:900;margin-top:6px}.t i{font-style:normal;display:block;font-size:17px;font-weight:700;color:#777;line-height:1.35;margin-top:2px}
.chip{display:inline-block;color:#fff;font-weight:900;font-size:14px;letter-spacing:.5px;padding:4px 12px;border-radius:99px;text-transform:uppercase}
.ladder{padding:22px 22px 18px}.ladder h3{margin:0 0 10px;font-size:24px;font-weight:900}.ladder p{margin:8px 0;font-size:17px;font-weight:700;color:#666;line-height:1.35}`;
const body = `<h1>Extremely rare looks, mounts and companions</h1>
<p class="sub">The rarest rewards are whole looks: outfit, headwear, a mount or companion, their own entrance, idle and sound.<br>Every look has a hijab and abaya version. Mounts only come from Mythic chests, season finales and long goals.</p>
<div class="row r2">
${card(scene('-300 -400 600 452', 640, horseScene), 'Andalusian Rider', 'Mythic', '#C24CF6', 'A black Arabian horse with a braided gold mane. Entrance: the horse walks in and bows its head. Idle: tail swish, one paw at the ground.')}
${card(scene('-300 -400 600 452', 640, camelScene), 'Desert Traveller', 'Legendary', '#FF9600', 'Shemagh and agal, a camel with a tasselled saddle. Entrance: rides in, the camel kneels, they step down. Idle: the camel chews, slow blinks.')}
</div>
<div class="row r3">
${card(scene('-170 -260 340 520', 420, falconScene), 'Falconer', 'Legendary', '#FF9600', 'A leather glove and a falcon. Entrance: the falcon lands on the glove. Idle: it ruffles its feathers and turns its head.')}
${card(scene('-170 -260 340 520', 420, kittenScene), 'Kitten companion', 'Epic', '#7E63E0', 'Small companions go everywhere with your character and react to its feelings: the kitten purrs on a correct answer and sits with you during tasbih.')}
<div class="card ladder"><h3>How rare</h3>
<p>${chip('Epic', '#7E63E0')} Companions: kitten, dove, gazelle fawn, foal. From Epic chests and season paths.</p>
<p>${chip('Legendary', '#FF9600')} Full looks with a falcon or a camel. Season finales and big goals.</p>
<p>${chip('Mythic', '#C24CF6')} Mounts: Arabian horses. Only Mythic chests, a 365-day streak or a khatm.</p>
<p>Chests open with earned Light only, never real money, so random rewards never become gambling. No Buraq or any creature from the seerah.</p></div>
</div>`;
fs.writeFileSync(dir + '/rare.html', `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="wrap">${body}</div></body></html>`);
(async () => {
  const br = await chromium.launch();
  const p = await br.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: +(process.argv[2] || 1) });
  await p.goto('file://' + dir + '/rare.html'); await p.waitForTimeout(300);
  await p.screenshot({ path: dir + '/rare.png', fullPage: true });
  await br.close();
})();
