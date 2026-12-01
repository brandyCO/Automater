// Animals round 2: many breeds of horses, camels, birds and cats, all in the v5 style (flat colour, one shade step, pill eyes).
const R = require('./rig5.js');
const fs = require('fs');
const { chromium } = require('playwright');
const dir = __dirname;
const f = n => Math.round(n * 100) / 100;
const rr = R.rr, cap = R.cap;
const dot = (x, y, r, c, o = '') => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}" ${o}/>`;
const star = (x, y, r, c = '#FFD84A') => `<path d="M${x},${y - r} Q${f(x + r * .18)},${f(y - r * .18)} ${x + r},${y} Q${f(x + r * .18)},${f(y + r * .18)} ${x},${y + r} Q${f(x - r * .18)},${f(y + r * .18)} ${x - r},${y} Q${f(x - r * .18)},${f(y - r * .18)} ${x},${y - r}Z" fill="${c}"/>`;
const eye = (x, y, w, h, lookX = .3, lid = 0, lidC = '#000') => {
  let g = rr(x - w / 2, y - h / 2, w, h, w / 2, '#FFFFFF');
  const pw = w * .46, ph = h * .5, px = x + lookX * (w / 2 - pw / 2 - 1.5), py = y - h * .12;
  g += rr(px - pw / 2, py - ph / 2, pw, ph, pw / 2, '#3C3C3C') + dot(px + pw * .2, py - ph * .22, pw * .24, '#fff');
  if (lid) g += `<path d="M${f(x - w / 2 - 2)},${f(y - h / 2 - 2)} L${f(x + w / 2 + 2)},${f(y - h / 2 - 2)} L${f(x + w / 2 + 2)},${f(y - h / 2 + h * lid)} L${f(x - w / 2 - 2)},${f(y - h / 2 + h * lid + 3)} Z" fill="${lidC}"/>`;
  return g;
};
let uid = 0;

// ================= HORSES (side view, facing right, ground y = 0)
function horse(o) {
  const { C, Cd, M, Md, muzzle, hoof = '#2B2733', sock = null, blaze = false, spots = null, dapple = null, shine = null, bridle = '#FFC800', foal = false } = o;
  const up = foal ? 34 : 0;                              // a foal stands on longer legs
  const HH = { x: 150, y: -268 - up, a: 24 };
  const hpt = (lx, ly) => { const r = HH.a * Math.PI / 180; return [HH.x + lx * Math.cos(r) - ly * Math.sin(r), HH.y + lx * Math.sin(r) + ly * Math.cos(r)]; };
  let g = rr(-150, -8, 320, 16, 8, '#00000014');
  const top = -120 - up;
  const leg = (x, c, lift = 0) => {
    let s = lift ? cap([[x, top], [x + 6, -70], [x + 26, -46]], 36, c) : cap([[x, top], [x, -18]], 36, c);
    if (sock) s += lift ? cap([[x + 14, -58], [x + 26, -46]], 36, sock) : cap([[x, -50], [x, -18]], 36, sock);
    s += lift ? `<g transform="translate(${x + 30},-40) rotate(-35)">${rr(-20, -11, 40, 22, 10, hoof)}</g>` : rr(x - 20, -22, 40, 22, 10, hoof);
    return s;
  };
  g += leg(-50, Cd) + leg(62, Cd);
  g += `<g transform="translate(0,${-up})">`;
  g += foal ? `<path d="M-104,-190 Q-136,-196 -140,-160" fill="none" stroke="${Md}" stroke-width="26" stroke-linecap="round"/>`
    : `<path d="M-100,-196 Q-150,-232 -162,-170 Q-170,-120 -150,-84" fill="none" stroke="${Md}" stroke-width="36" stroke-linecap="round"/><path d="M-104,-196 Q-140,-218 -146,-168 Q-150,-128 -136,-100" fill="none" stroke="${M}" stroke-width="22" stroke-linecap="round"/>`;
  const id = 'hb' + (uid++);
  g += `<clipPath id="${id}"><rect x="-116" y="-212" width="232" height="112" rx="56"/></clipPath>`;
  g += rr(-116, -212, 232, 112, 56, C);
  if (dapple) g += `<g clip-path="url(#${id})">${[[-70, -180, 16], [-30, -150, 18], [10, -184, 14], [40, -140, 16], [-84, -132, 13], [76, -176, 13], [-10, -116, 11]].map(([x, y, r]) => dot(x, y, r, dapple)).join('')}</g>`;
  if (spots) g += `<g clip-path="url(#${id})">${dot(-92, -162, 74, spots[0])}${[[-96, -186, 9], [-64, -164, 11], [-90, -132, 8], [-50, -196, 7], [-40, -130, 9], [-110, -156, 7]].map(([x, y, r]) => dot(x, y, r, spots[1])).join('')}</g>`;
  if (shine) g += `<g clip-path="url(#${id})"><path d="M-80,-196 Q0,-214 70,-196" fill="none" stroke="${shine}" stroke-width="14" stroke-linecap="round"/><path d="M-60,-172 Q-10,-182 30,-174" fill="none" stroke="${shine}" stroke-width="8" stroke-linecap="round" opacity=".7"/></g>`;
  g += `</g>`;
  g += leg(-80, C) + leg(84, C, foal ? 0 : 1);
  g += `<g transform="translate(0,${-up})">`;
  g += `<path d="M60,-170 Q70,-236 116,-262" fill="none" stroke="${C}" stroke-width="${foal ? 66 : 78}" stroke-linecap="round"/>`;
  if (foal) g += [[30, -214, 12], [44, -240, 13], [66, -258, 12], [88, -270, 11]].map(([x, y, r]) => dot(x, y, r, M)).join('');
  else for (let i = 0; i <= 5; i++) { const t = i / 5, x = (1 - t) ** 2 * 22 + 2 * (1 - t) * t * 30 + t * t * 84, y = (1 - t) ** 2 * -184 + 2 * (1 - t) * t * -262 + t * t * -292; g += dot(x, y, 20 - i, i % 2 ? Md : M); }
  if (shine) g += `<path d="M84,-238 Q96,-252 112,-258" fill="none" stroke="${shine}" stroke-width="10" stroke-linecap="round"/>`;
  g += `</g>`;
  g += `<g transform="translate(${HH.x},${HH.y}) rotate(${HH.a})">`;
  g += `<path d="M-42,-34 Q-50,-66 -34,-64 Q-22,-52 -20,-34 Z" fill="${C}"/><path d="M-37,-40 Q-42,-58 -33,-57 Q-26,-50 -25,-40 Z" fill="${muzzle}"/>`;
  g += rr(-66, -42, 132, 84, 42, C) + rr(18, -40, 50, 80, 38, muzzle);
  if (blaze) g += rr(-30, -40, 76, 14, 7, '#FFFFFF');
  g += rr(44, -14, 10, 8, 4, '#3A3547') + `<path d="M30,22 Q44,30 56,22" fill="none" stroke="#3A3547" stroke-width="5" stroke-linecap="round"/>`;
  g += foal ? dot(-50, -42, 11, M) + dot(-36, -48, 9, M) : rr(-58, -50, 40, 20, 10, M) + dot(-48, -46, 12, Md);
  if (bridle) g += `<path d="M14,-41 L14,41 M14,0 L66,0" fill="none" stroke="${bridle}" stroke-width="6" stroke-linecap="round"/>`;
  g += `</g>`;
  const [ex, ey] = hpt(-20, -8);
  g += eye(ex, ey, foal ? 28 : 24, foal ? 38 : 34, .55);
  return g;
}

// ================= CAMELS (standing, side view, facing right, ground y = 0)
function camel(o) {
  const { C, Cd, Ml, humps = 1, shaggy = null, calf = false, decor = null, lids = .45 } = o;
  let g = rr(-150, -8, 330, 16, 8, '#00000014');
  const top = -118;
  const leg = (x, c) => cap([[x, top], [x, -60], [x + 2, -18]], 28, c) + rr(x - 20, -20, 44, 20, 10, c) + dot(x + 1, -62, 15, c);
  g += leg(-60, Cd) + leg(54, Cd);
  g += `<path d="M-104,-170 Q-130,-160 -126,-120" fill="none" stroke="${Cd}" stroke-width="12" stroke-linecap="round"/>` + rr(-134, -128, 16, 26, 8, Cd);   // tail with a tuft
  g += rr(-112, -206, 224, 96, 48, C);
  if (humps === 1) g += `<path d="M-84,-196 Q-74,-300 -6,-302 Q62,-300 72,-196 Z" fill="${C}"/>`;
  else g += `<path d="M-96,-196 Q-92,-286 -48,-288 Q-6,-286 -4,-196 Z" fill="${C}"/><path d="M-2,-196 Q2,-286 44,-288 Q86,-286 86,-196 Z" fill="${C}"/>`;
  if (shaggy) g += (humps === 2 ? [[-48, -288], [44, -288]] : [[-6, -302]]).map(([x, y]) => dot(x - 18, y + 6, 14, shaggy) + dot(x, y, 16, shaggy) + dot(x + 18, y + 6, 14, shaggy)).join('') + '';
  if (decor === 'tassels' || decor === 'gold') {
    const cloth = decor === 'gold' ? '#FFC800' : '#E8434F', band = decor === 'gold' ? '#FFFFFF' : '#FFC800';
    g += `<path d="M-70,-230 Q-64,-286 -6,-288 Q52,-286 58,-230 L52,-176 L-64,-176 Z" fill="${cloth}"/>` + rr(-68, -196, 124, 14, 7, band);
    g += [-56, -32, -8, 16, 40].map((x, i) => rr(x - 2, -180, 4, 14, 2, band) + dot(x, -160, 7, ['#FF86A8', '#4EA8F5', '#3CC37A', '#4EA8F5', '#FF86A8'][i])).join('');
    if (decor === 'gold') g += [[-40, -250], [-6, -262], [28, -250]].map(([x, y]) => dot(x, y, 7, '#4EA8F5') + dot(x, y, 3, '#FFFFFF')).join('');
  }
  if (decor === 'racing') g += rr(-60, -214, 100, 70, 14, '#4EA8F5') + rr(-60, -214, 100, 14, 7, '#FFFFFF') + `<text x="-10" y="-160" text-anchor="middle" font-family="N" font-weight="900" font-size="38" fill="#FFFFFF">7</text>`;
  g += leg(-86, C) + leg(80, C);
  g += `<path d="M88,-168 Q164,-160 162,-226 Q160,-270 178,-292" fill="none" stroke="${C}" stroke-width="50" stroke-linecap="round"/>`;
  if (decor === 'tassels' || decor === 'gold') g += `<path d="M144,-206 Q172,-200 180,-218" fill="none" stroke="${decor === 'gold' ? '#FFC800' : '#E8434F'}" stroke-width="12" stroke-linecap="round"/>` + dot(164, -192, 7, '#FFC800');
  g += `<g transform="translate(200,-300) rotate(12)">`;
  g += rr(-54, -32, 108, 64, 32, C) + rr(12, -30, 50, 60, 28, Ml);
  g += `<path d="M-38,-22 Q-48,-40 -34,-40 Q-28,-32 -28,-22 Z" fill="${Cd}"/>`;
  if (shaggy) g += dot(-30, -34, 12, shaggy) + dot(-14, -38, 12, shaggy);
  g += `<path d="M22,14 Q34,22 46,14" fill="none" stroke="${Cd}" stroke-width="5" stroke-linecap="round"/>` + rr(38, -8, 8, 5, 2.5, Cd);
  if (decor) g += `<path d="M-6,-26 L-6,26 M-6,0 L50,0" fill="none" stroke="${decor === 'racing' ? '#4EA8F5' : decor === 'gold' ? '#FFC800' : '#E8434F'}" stroke-width="5" stroke-linecap="round"/>`;
  g += `</g>`;
  g += eye(188, -316, calf ? 26 : 22, calf ? 34 : 30, .5, calf ? .2 : lids, C);
  return g;
}

// ================= PERCHED BIRDS (three-quarter, facing left, perch at y = 0)
function perch() { return rr(-80, 0, 160, 16, 8, '#A0703F') + `<path d="M56,4 q14,-18 30,-14 q-6,18 -30,14" fill="#3CC37A"/>`; }
function bird(o) {
  const { body, belly, wing, wingTip = null, tail = [], tailLen = 60, beak = '#3C3C3C', beakLow = null, hook = true, face = null, cheek = null, crest = null, head = body, size = 1, ring = null, lines = null, noPerch = false } = o;
  let g = noPerch ? '' : perch();
  g += `<g transform="scale(${size})">`;
  tail.forEach((c, i) => { const a = 10 - i * 10; g += `<g transform="translate(10,-12) rotate(${a})">${rr(-9, 0, 18, tailLen - i * 8, 9, c)}</g>`; });
  g += `<g transform="rotate(-10)">` + rr(-30, -96, 60, 100, 30, body) + rr(-26, -76, 34, 76, 17, belly) + `</g>`;
  g += `<path d="M0,-80 Q36,-78 36,-36 Q36,0 22,16 Q4,-6 0,-40 Z" fill="${wing}"/>`;
  if (wingTip) g += `<path d="M20,-10 Q34,-20 34,-36 Q36,0 22,16 Q14,6 12,-6 Z" fill="${wingTip}"/>`;
  if (crest) g += [[-6, -128, 40, 44], [2, -132, 58, 40], [10, -130, 76, 34]].map(([x, y, a, L]) => `<g transform="translate(${x},${y}) rotate(${a})">${rr(-6, -L, 12, L, 6, crest)}</g>`).join('');
  g += dot(-8, -108, 32, head);
  if (face) g += rr(-36, -122, 34, 34, 15, face);
  if (lines) g += [[-30, -80], [-20, -77], [-10, -80]].map(([x, y]) => dot(x, y, 3, lines)).join('');
  if (cheek) g += dot(-28, -88, 6, cheek);
  if (ring) g += dot(-18, -112, 11, ring);
  g += eye(-18, -112, 14, 18, -.5);
  if (hook) g += `<path d="M-36,-110 Q-56,-112 -58,-92 Q-56,-84 -50,-84 Q-50,-96 -36,-96 Z" fill="${beak}"/>` + `<path d="M-38,-96 Q-48,-94 -46,-86 L-36,-88 Z" fill="${beakLow || beak}"/>`;
  else g += `<path d="M-36,-108 L-54,-102 L-36,-96 Z" fill="${beak}" stroke="${beak}" stroke-width="4" stroke-linejoin="round"/>`;
  g += dot(-10, 2, 6, '#7A6A5E') + dot(6, 2, 6, '#7A6A5E');
  g += `</g>`;
  return g;
}
function falcon(noPerch = false) {
  const C = '#7A6A5E', Cd = '#5C4E44', L = '#F5EBDD';
  let g = (noPerch ? '' : perch()) + `<g transform="translate(0,-6) scale(1.3)">`;
  g += `<path d="M10,-30 L30,22 Q32,30 24,30 L14,30 Q8,30 6,22 L-2,-20 Z" fill="${Cd}"/>`;
  g += `<g transform="rotate(-12)">` + rr(-26, -78, 52, 86, 26, C) + rr(-22, -66, 30, 70, 15, L) + `</g>`;
  [[-14, -48], [-6, -36], [-16, -26], [-8, -14]].forEach(([x, y]) => { g += rr(x - 3, y - 2, 6, 4, 2, '#B8A99A'); });
  g += `<path d="M2,-64 Q34,-62 34,-26 Q34,6 22,22 Q8,4 4,-30 Z" fill="${Cd}"/>`;
  g += dot(-6, -92, 26, C) + `<path d="M-30,-98 Q-26,-122 0,-118 Q20,-112 18,-94 Q-4,-104 -30,-98 Z" fill="${Cd}"/>` + rr(-24, -98, 28, 30, 14, L) + rr(-14, -86, 8, 20, 4, Cd);
  g += dot(-14, -96, 11, '#FFC800') + eye(-14, -96, 14, 18, -.5);
  g += `<path d="M-30,-92 Q-44,-92 -46,-80 Q-40,-84 -34,-82 Q-30,-84 -28,-86 Z" fill="#3C3C3C"/><path d="M-30,-96 Q-38,-96 -40,-90 L-28,-88 Z" fill="#FFC800"/>`;
  g += dot(-8, 4, 6, '#FFC800') + dot(6, 4, 6, '#FFC800') + `</g>`;
  return g;
}
function peacock() {   // standing on the ground (y = 0), fan open behind, front view
  let g = rr(-80, -8, 160, 16, 8, '#00000014');
  for (let i = 0; i < 11; i++) { const a = (-160 + i * 14) * Math.PI / 180, x = Math.cos(a) * 120, y = -96 + Math.sin(a) * 120; g += cap([[0, -96], [x, y]], 26, '#1FB584'); }
  for (let i = 0; i < 11; i++) { const a = (-160 + i * 14) * Math.PI / 180, x = Math.cos(a) * 118, y = -96 + Math.sin(a) * 118; g += dot(x, y, 17, '#3CD597') + dot(x, y, 11, '#FFC800') + dot(x, y, 7, '#2B6FD6') + dot(x + 1, y + 1, 3.5, '#1A2A5E'); }
  g += rr(-6, -40, 12, 40, 6, '#B08B5A').replace('rect', 'rect') + rr(-18, -6, 16, 8, 4, '#B08B5A') + rr(2, -6, 16, 8, 4, '#B08B5A');
  g += rr(-30, -110, 60, 80, 30, '#2B6FD6') + rr(-26, -88, 26, 56, 13, '#1F5BB8');
  g += cap([[0, -104], [0, -150]], 30, '#2B6FD6');
  g += dot(0, -162, 22, '#2B6FD6') + rr(-14, -166, 10, 6, 3, '#FFFFFF') + rr(4, -166, 10, 6, 3, '#FFFFFF');
  g += eye(-8, -164, 11, 15, 0) + eye(8, -164, 11, 15, 0);
  g += `<path d="M-4,-152 L0,-144 L4,-152 Z" fill="#E0B870" stroke="#E0B870" stroke-width="3" stroke-linejoin="round"/>`;
  g += [[-10, -196], [0, -200], [10, -196]].map(([x, y]) => cap([[0, -182], [x, y]], 3, '#1F5BB8') + dot(x, y, 5, '#2B6FD6')).join('');
  return g;
}

// ================= CATS (sitting, front view, ground y = 42)
function cat(o) {
  const { C, Cd, L, ear = '#FFB2C8', pattern = 'none', P1 = null, P2 = null, fluffy = false, tufts = false, chubby = false, tail = C, starsC = null } = o;
  let g = rr(-40, 36, 80, 12, 6, '#00000014');
  g += `<path d="M24,30 Q62,30 54,-8" fill="none" stroke="${tail}" stroke-width="${fluffy || tufts ? 20 : 13}" stroke-linecap="round"/>`;
  if (pattern === 'points') g += `<path d="M44,20 Q60,10 54,-8" fill="none" stroke="${P1}" stroke-width="13" stroke-linecap="round"/>`;
  if (pattern === 'tabby') g += [[48, 22], [56, 8]].map(([x, y]) => rr(x - 7, y - 2, 14, 5, 2.5, Cd)).join('');
  const bw = fluffy || tufts ? 64 : 54;
  g += rr(-bw / 2, -6, bw, 46, 22, C);
  if (fluffy) g += [[-30, 6], [-32, 24], [30, 6], [32, 24]].map(([x, y]) => dot(x, y, 9, C)).join('');
  if (pattern === 'calico') g += dot(-14, 14, 12, P1) + dot(16, 26, 10, P2);
  if (pattern === 'tabby') g += rr(-26, 4, 10, 5, 2.5, Cd) + rr(16, 4, 10, 5, 2.5, Cd) + rr(-27, 16, 9, 5, 2.5, Cd) + rr(18, 16, 9, 5, 2.5, Cd);
  g += rr(-14, 4, 28, 34, 14, L);
  if (tufts) g += [[-12, -2], [0, 2], [12, -2]].map(([x, y]) => dot(x, y, 9, L)).join('');
  const paw = pattern === 'points' ? P1 : L;
  g += rr(-22, 30, 18, 12, 6, paw) + rr(4, 30, 18, 12, 6, paw);
  const earC = pattern === 'points' ? P1 : pattern === 'calico' ? P2 : C;
  g += `<path d="M-30,-40 L-28,-72 L-6,-52 Z" fill="${earC}" stroke="${earC}" stroke-width="8" stroke-linejoin="round"/><path d="M30,-40 L28,-72 L6,-52 Z" fill="${pattern === 'calico' ? P1 : earC}" stroke="${pattern === 'calico' ? P1 : earC}" stroke-width="8" stroke-linejoin="round"/>`;
  g += `<path d="M-25,-59 L-25,-69 L-15,-59 Z" fill="${ear}" stroke="${ear}" stroke-width="3" stroke-linejoin="round"/><path d="M25,-59 L25,-69 L15,-59 Z" fill="${ear}" stroke="${ear}" stroke-width="3" stroke-linejoin="round"/>`;
  if (tufts) g += `<path d="M-28,-74 L-30,-84" stroke="${C}" stroke-width="6" stroke-linecap="round"/><path d="M28,-74 L30,-84" stroke="${C}" stroke-width="6" stroke-linecap="round"/>`;
  const hw = chubby ? 80 : 68;
  if (fluffy || tufts) g += [[-36, -26], [36, -26], [-30, -8], [30, -8], [-20, 0], [20, 0], [0, 2]].map(([x, y]) => dot(x, y, 11, fluffy ? C : L)).join('');
  g += rr(-hw / 2, -60, hw, 56, 26, C);
  if (starsC) g += star(-18, -50, 5, starsC) + star(20, -46, 4, starsC) + star(-30, 14, 5, starsC) + star(24, 22, 4, starsC) + star(4, -2, 3, starsC);
  if (pattern === 'tabby') g += rr(-4, -60, 8, 12, 4, Cd) + rr(-14, -58, 6, 9, 3, Cd) + rr(8, -58, 6, 9, 3, Cd);
  if (pattern === 'calico') { const id = 'cc' + (uid++); g += `<clipPath id="${id}"><rect x="${-hw / 2}" y="-60" width="${hw}" height="56" rx="26"/></clipPath><g clip-path="url(#${id})">${dot(-30, -56, 22, P1)}${dot(32, -54, 18, P2)}</g>`; }
  if (pattern === 'points') g += rr(-22, -38, 44, 34, 17, P1);
  if (pattern === 'tux') g += `<path d="M-10,-4 L0,-30 L10,-4 Z" fill="${L}" stroke="${L}" stroke-width="10" stroke-linejoin="round"/>`;
  const ey = fluffy ? -32 : -34;
  g += eye(-13, ey, 15, fluffy ? 17 : 20, .3) + eye(13, ey, 15, fluffy ? 17 : 20, .3);
  g += rr(-4, -22, 8, 6, 3, pattern === 'points' ? '#3A2A22' : '#FF86A8') + `<path d="M-7,-14 Q-3,-9 0,-14 Q3,-9 7,-14" fill="none" stroke="${pattern === 'points' ? '#3A2A22' : Cd}" stroke-width="3" stroke-linecap="round"/>`;
  return g;
}

// ================= cards
const RAR = { Common: ['#8B95A5', '#F3F5F8', '#E6EAF0'], Rare: ['#1CB0F6', '#E6F6FF', '#CDEBFD'], Epic: ['#7E63E0', '#F0ECFF', '#E0D8FC'], Legendary: ['#FF9600', '#FFF2DE', '#FCE0B4'], Mythic: ['#C24CF6', '#FCEBFF', '#F2D2FC'] };
const sparkle = r => r === 'Legendary' || r === 'Mythic' ? 1 : 0;
const pic = (vb, inner, r, sp, bg) => { const [x, y, w, h] = vb.split(' ').map(Number); const B = bg || RAR[r]; return `<svg viewBox="${vb}" style="display:block;width:100%;height:auto">${rr(x, y, w, h, 0, B[1])}${rr(x, y + h * .84, w, h * .16, 0, B[2])}${sparkle(r) ? sp.map(([a, b, s]) => star(x + w * a, y + h * b, s * w / 100, r === 'Mythic' ? '#E9A6FF' : '#FFC94D')).join('') : ''}${inner}</svg>`; };
const SP = [[.08, .09, 4], [.92, .1, 3], [.94, .36, 2.2]];
const card = (svg, name, r, txt) => `<div class="card"><div class="pic">${svg}</div><div class="t"><span class="chip" style="background:${RAR[r][0]}">${r}</span><b>${name}</b><i>${txt}</i></div></div>`;
const HVB = '-200 -370 450 400', CVB = '-190 -405 490 435', BVB = '-125 -215 250 340', CATVB = '-70 -96 140 150';
const H = (o, name, r, txt) => card(pic(HVB, `<g transform="translate(0,${o.foal ? -6 : -6})${o.foal ? ' scale(.86) translate(0,-6)' : ''}">${horse(o)}</g>`, r, SP), name, r, txt);
const Cm = (o, name, r, txt) => card(pic(CVB, `<g transform="translate(0,-8)${o.calf ? ' translate(40,0) scale(.8)' : ''}">${camel(o)}</g>`, r, SP, o.bg), name, r, txt);
const B = (inner, name, r, txt) => card(pic(BVB, `<g transform="translate(0,22) scale(1.12)">${inner}</g>`, r, SP), name, r, txt);
const K = (o, name, r, txt) => card(pic(CATVB, `<g transform="translate(0,-4)">${cat(o)}</g>`, r, SP), name, r, txt);

const horses = [
  H({ C: '#8A5A33', Cd: '#6E4527', M: '#3A2A22', Md: '#2A1D17', muzzle: '#6E4527', sock: '#3A2A22' }, 'Bay Arabian', 'Legendary', 'Brown with a black mane. Idle: tosses its head.'),
  H({ C: '#C9763F', Cd: '#B0612F', M: '#B0612F', Md: '#94502A', muzzle: '#E3A06E', sock: '#FFFFFF', blaze: true }, 'Chestnut with a blaze', 'Legendary', 'White socks and a white blaze. Idle: paws the ground.'),
  H({ C: '#C9CED8', Cd: '#AEB4C1', M: '#F4F6FA', Md: '#DCE1EA', muzzle: '#8E95A3', dapple: '#E6E9EF', hoof: '#5E6472' }, 'Dapple grey', 'Legendary', 'Silver with soft dapples. Idle: a slow, proud blink.'),
  H({ C: '#E9E2D6', Cd: '#D3CABA', M: '#6E6A72', Md: '#55515A', muzzle: '#C4B8A6', spots: ['#FFFFFF', '#55515A'], hoof: '#55515A' }, 'Spotted Appaloosa', 'Legendary', 'Snowy back with dark spots. Idle: swishes its tail.'),
  H({ C: '#E8B35A', Cd: '#D19A42', M: '#FFF4E0', Md: '#F0DCB6', muzzle: '#C98E4F', sock: '#FFF4E0' }, 'Palomino', 'Mythic', 'Gold coat, cream mane. Idle: shakes its mane in the sun.'),
  H({ C: '#4A4458', Cd: '#3A3547', M: '#F2C86F', Md: '#D9AC50', muzzle: '#5E5770' }, 'Black Arabian', 'Mythic', 'A gold braided mane. Entrance: walks in and bows its head.'),
  H({ C: '#E0A23A', Cd: '#C4862A', M: '#B0702A', Md: '#94592A', muzzle: '#C4862A', shine: '#FFD98A', bridle: '#FFFFFF' }, 'Golden Akhal-Teke', 'Mythic', 'A real breed whose coat shines like metal. Idle: the shine slides along it.'),
  H({ C: '#D9A877', Cd: '#C28F5E', M: '#8A5A33', Md: '#6E4527', muzzle: '#F0CDA6', bridle: null, foal: true }, 'Foal', 'Epic', 'A companion, not a mount. Idle: wobbly hops round your character.'),
].join('');
const camels = [
  Cm({ C: '#E3B577', Cd: '#C9965A', Ml: '#F0CD98' }, 'Sand dromedary', 'Legendary', 'One hump, the classic. Idle: chews, slow blinks.'),
  Cm({ C: '#FFFDF8', Cd: '#E2D6C4', Ml: '#F3EADC', bg: ['', '#F7D9A6', '#EDC487'] }, 'White camel', 'Legendary', 'Pale as moonlight on sand. Idle: lifts its head and sniffs the wind.'),
  Cm({ C: '#5C4033', Cd: '#47302A', Ml: '#7A5A48' }, 'Dark desert camel', 'Legendary', 'Near-black, the pride of the desert. Idle: a calm, heavy sigh.'),
  Cm({ C: '#B98654', Cd: '#9E6E40', Ml: '#D9B07E', humps: 2, shaggy: '#A0703F' }, 'Bactrian, two humps', 'Legendary', 'Shaggy winter coat. Idle: shakes its fluffy humps.'),
  Cm({ C: '#E3B577', Cd: '#C9965A', Ml: '#F0CD98', decor: 'racing' }, 'Racing camel', 'Legendary', 'A number cloth and a quick step. Idle: trots on the spot.'),
  Cm({ C: '#E9C48A', Cd: '#D1A86C', Ml: '#F6DDB0', decor: 'tassels' }, 'Festival camel', 'Mythic', 'Tassels and a woven saddle. Entrance: kneels so you can step down.'),
  Cm({ C: '#F0D9A8', Cd: '#DABF88', Ml: '#FFF0D0', decor: 'gold' }, 'Golden caravan camel', 'Mythic', 'A gold saddle set with blue stones. Idle: its tassels sway.'),
  Cm({ C: '#EBC796', Cd: '#D4AC76', Ml: '#F8E2C2', calf: true }, 'Camel calf', 'Epic', 'A companion. Idle: tries to copy your character\'s pose.'),
].join('');
const birds = [
  B(bird({ body: '#7ED957', belly: '#B9F08E', wing: '#4CAF50', wingTip: '#2E7D32', head: '#FFE066', tail: ['#2B6FD6', '#3E8BEA'], tailLen: 56, beak: '#F2C98A', cheek: '#6A5ACD', lines: '#3C3C3C', hook: true, size: .85 }), 'Green budgie', 'Rare', 'Sits on your shoulder. Idle: bobs its head to recitation.'),
  B(bird({ body: '#6FB8FF', belly: '#A9D8FF', wing: '#3E8BEA', wingTip: '#2459A8', head: '#FFFFFF', tail: ['#2B4FA8', '#3E6FD6'], tailLen: 56, beak: '#F2C98A', cheek: '#2B4FA8', lines: '#3C3C3C', size: .85 }), 'Blue budgie', 'Rare', 'Idle: tilts its head at every new ayah.'),
  B(bird({ body: '#FFFFFF', belly: '#F2F2F2', wing: '#E6E6EA', wingTip: '#BFC5D2', tail: ['#E6E6EA'], tailLen: 40, beak: '#FF9AAE', hook: false, ring: '#E3E6EE', size: .9 }), 'White dove', 'Epic', 'Idle: coos and puffs its chest on a streak day.'),
  B(bird({ body: '#FFFFFF', belly: '#F4F4F4', wing: '#EDEDF2', tail: ['#EDEDF2'], tailLen: 44, beak: '#4A4458', crest: '#FFD84A', ring: '#DDE6F6' }), 'Cockatoo', 'Epic', 'Idle: raises its yellow crest when you get it right.'),
  B(bird({ body: '#9EA5B2', belly: '#C4C9D2', wing: '#7D8593', wingTip: '#646B78', tail: ['#E8434F', '#F2626C'], tailLen: 50, beak: '#3C3C3C', face: '#E6E9EF' }), 'African grey', 'Epic', 'The clever one. Idle: whistles a soft tune.'),
  B(bird({ body: '#E8434F', belly: '#F2626C', wing: '#FFC800', wingTip: '#2B6FD6', tail: ['#2B6FD6', '#E8434F'], tailLen: 96, beak: '#E3DACB', beakLow: '#3C3C3C', face: '#FFFFFF' }), 'Scarlet macaw', 'Legendary', 'Red, gold and blue. Idle: stretches one wing wide.'),
  B(bird({ body: '#2B8FE6', belly: '#FFC800', wing: '#2B8FE6', wingTip: '#1F5BB8', tail: ['#1F5BB8', '#2B8FE6'], tailLen: 96, beak: '#3C3C3C', face: '#FFFFFF' }), 'Blue-and-gold macaw', 'Legendary', 'Idle: hangs upside down for a second, then rights itself.'),
  B(bird({ body: '#3CC37A', belly: '#FF8A3D', wing: '#2BA663', wingTip: '#1F8A50', head: '#3E6FD6', tail: ['#3CC37A', '#FFC800'], tailLen: 70, beak: '#E8434F', size: .92 }), 'Rainbow lorikeet', 'Legendary', 'Every colour at once. Idle: a happy little hop.'),
  B(falcon(), 'Falcon', 'Legendary', 'Comes with the Falconer look. Idle: ruffles, turns its head.'),
  card(pic('-150 -262 300 390', `<g transform="translate(0,58) scale(1.15)">${peacock()}</g>`, 'Mythic', SP), 'Peacock', 'Mythic', 'Walks beside you. Entrance: opens its fan in one sweep.', 'Mythic'),
].join('');
const cats = [
  K({ C: '#F5A25B', Cd: '#E0874A', L: '#FFE9D2', pattern: 'tabby' }, 'Orange tabby', 'Rare', 'Idle: stretches, then curls its tail.'),
  K({ C: '#3C3A48', Cd: '#2A2833', L: '#4A4858', ear: '#7A6E8C' }, 'Black cat', 'Rare', 'Idle: slow blink, the cat \'I like you\'.'),
  K({ C: '#3C3A48', Cd: '#2A2833', L: '#FFFFFF', ear: '#7A6E8C', pattern: 'tux' }, 'Tuxedo', 'Rare', 'Black with a white shirt. Idle: washes a paw.'),
  K({ C: '#9AA4B5', Cd: '#7E8899', L: '#B8C0CD', ear: '#C9A3B5', chubby: true }, 'Grey shorthair', 'Epic', 'Round cheeks. Idle: a big, round yawn.'),
  K({ C: '#FFFFFF', Cd: '#E6E2DC', L: '#FFFFFF', pattern: 'calico', P1: '#F5A25B', P2: '#3C3A48' }, 'Calico', 'Epic', 'White, orange and black. Idle: chases its own tail once.'),
  K({ C: '#FFFFFF', Cd: '#E8E6EE', L: '#FFFFFF', fluffy: true }, 'White Persian', 'Epic', 'A cloud with a flat face. Idle: fluffs up and settles.'),
  K({ C: '#EADBC4', Cd: '#D6C3A6', L: '#FFF6EA', pattern: 'points', P1: '#6E5440' }, 'Siamese', 'Legendary', 'Dark ears, face and paws. Idle: chatters at birds.'),
  K({ C: '#A9744A', Cd: '#82552F', L: '#F4E6D2', pattern: 'tabby', tufts: true }, 'Maine Coon', 'Legendary', 'Big, with ear tufts and a ruff. Idle: a gentle head bump.'),
].join('');
const colourCats = [
  K({ C: '#FF9EC0', Cd: '#F07AA3', L: '#FFE0EC', ear: '#FFFFFF' }, 'Rose cat', 'Mythic', 'Season reward. Idle: purrs pink hearts.'),
  K({ C: '#7FE0C0', Cd: '#4CC9A0', L: '#D6FAEE', ear: '#FFFFFF' }, 'Mint cat', 'Mythic', 'Idle: leaves tiny paw prints that fade.'),
  K({ C: '#B9A6FF', Cd: '#9580F0', L: '#ECE6FF', ear: '#FFFFFF', pattern: 'tabby' }, 'Lavender tabby', 'Mythic', 'Idle: stripes glow softly when you read.'),
  K({ C: '#2B3270', Cd: '#1E2350', L: '#3A4290', ear: '#5B6BD6', starsC: '#FFE58A' }, 'Night-sky cat', 'Mythic', 'Stars in its coat. Only on the last ten nights.'),
].join('');

const css = `@font-face{font-family:N;src:url(Nunito-latin.woff2);font-weight:200 1000}
*{box-sizing:border-box}body{margin:0;background:#fff;font-family:N,sans-serif;color:#3C3C3C}
.wrap{width:1400px;padding:44px 48px 56px}
h1{font-size:46px;font-weight:900;margin:0 0 6px;letter-spacing:-.5px}h2{font-size:30px;font-weight:900;margin:30px 0 12px}
.sub{font-size:21px;font-weight:700;color:#777;margin:0 0 10px;line-height:1.4}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.card{border-radius:24px;border:2px solid #E5E5E5;box-shadow:0 4px 0 #E5E5E5;overflow:hidden;background:#fff}
.t{padding:10px 16px 16px}.t b{display:block;font-size:22px;font-weight:900;margin-top:6px}.t i{font-style:normal;display:block;font-size:16px;font-weight:700;color:#777;line-height:1.3;margin-top:2px}
.chip{display:inline-block;color:#fff;font-weight:900;font-size:13px;letter-spacing:.5px;padding:3px 11px;border-radius:99px;text-transform:uppercase}`;
const sheet = (file, title, sub, parts) => {
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="wrap"><h1>${title}</h1><p class="sub">${sub}</p>${parts.map(([h, g]) => `<h2>${h}</h2><div class="grid">${g}</div>`).join('')}</div></body></html>`;
  fs.writeFileSync(dir + '/' + file + '.html', html);
};
module.exports = { horse, camel, bird, falcon, peacock, cat, eye, star, dot };
if (require.main === module) {
sheet('animals1', 'Horses and camels', 'Every breed is drawn the same way (flat colour, one shade step, pill eyes) and each has its own idle, so it feels alive.<br>Horses and camels are mounts in full looks; the foal and the calf are small companions.', [['Horses', horses], ['Camels', camels]]);
sheet('animals2', 'Birds and cats', 'Companions sit on the shoulder or walk beside your character and react to its feelings.<br>Real breeds first, then colour cats that only come from seasons.', [['Birds', birds], ['Cats', cats], ['Colour cats', colourCats]]);
(async () => {
  const br = await chromium.launch();
  const p = await br.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: +(process.argv[2] || 1) });
  for (const n of ['animals1', 'animals2']) { await p.goto('file://' + dir + '/' + n + '.html'); await p.waitForTimeout(300); await p.screenshot({ path: dir + '/' + n + '.png', fullPage: true }); }
  await br.close();
})();
}
