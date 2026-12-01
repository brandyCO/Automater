// rig5: our own characters built on flat "three rounded shapes" construction rules.
// Units: the head is 100 wide, its centre is (0,0), y grows down. Feet stand on y = G (per body).
// Rules kept: only rounded rects / circles / rounded triangles, no outlines, no gradients, one shade step per
// colour, white pill eyes with the pupil in the upper half, no eyebrows (lids and cheeks carry emotion), nose =
// rounded rect, mouth pulled to one side, thick capsule arms with one bend, big circle hands, pill floor shadow.
let uid = 0;
const SKIN = [ // base, one-step shade, "feature" (nose, closed eyes, closed mouth)
  ['#FFE2CC', '#F7CBAE', '#E8A27E'], ['#FFCBA3', '#F5B585', '#E28F5B'], ['#F5B092', '#E8946F', '#CF6E4C'],
  ['#E3A06E', '#CF8655', '#AE6236'], ['#C78450', '#B06C3C', '#8A4B24'], ['#A6693D', '#8D552E', '#683A1B'],
  ['#85502D', '#6D3F21', '#4C2912'], ['#663D22', '#53311B', '#371F0E']];
const HAIR = [['#3A2A22', '#2A1D17'], ['#5E3B24', '#472B19'], ['#8A5A33', '#6E4527'], ['#C98E4F', '#A9733A'],
  ['#F2C86F', '#D9AC50'], ['#D7DCE6', '#B9C0CE'], ['#F4F1EA', '#DAD5CA']];
const EYE = '#FFFFFF', PUPIL = '#3C3C3C', MOUTH = '#B03A3A', TONGUE = '#F15A5A';
const OUT = {
  thobe: { c: '#FFFFFF', d: '#DCE6F3' },
  andalus: { c: '#E8434F', d: '#C7303F', trim: '#FFC800', trimD: '#E5A500', cuff: 1 },
  nightsky: { c: '#5B45D6', d: '#4734B4', trim: '#FFD84A', trimD: '#E8B820', cuff: 1 },
  abaya: { c: '#33407A', d: '#26305F', trim: '#84D8FF', trimD: '#4FB8EA' },
  green: { c: '#3CC37A', d: '#2BA663', trim: '#FFFFFF', trimD: '#DCE6F3' },
  sky: { c: '#4EA8F5', d: '#3189DA', trim: '#FFFFFF', trimD: '#DCE6F3' },
  rose: { c: '#FF86A8', d: '#EC6A90', trim: '#FFFFFF', trimD: '#FFE0EA' },
};
const HIJAB = [['#2FB27A', '#22935F'], ['#7E63E0', '#6549C4'], ['#FF8FB1', '#EE7298'], ['#4EA8F5', '#3189DA'], ['#F5EBDD', '#E2D3BE'], ['#33407A', '#26305F']];

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const f = n => Math.round(n * 100) / 100;
// rounded rect
const rr = (x, y, w, h, r, c, extra = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(Math.min(r, w / 2, h / 2))}" fill="${c}" ${extra}/>`;
const cap = (pts, w, c) => `<polyline points="${pts.map(p => f(p[0]) + ',' + f(p[1])).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// A point on the head (a vertical cylinder of radius R round x=0) seen after the head turns by th radians.
// Points that would go round the back stay on the silhouette edge.
function hp(dx, th, R = 50) {
  const phi = Math.asin(clamp(dx / R, -1, 1));
  const a = clamp(phi + th, -Math.PI / 2, Math.PI / 2);
  return { x: R * Math.sin(a), s: Math.max(.08, Math.cos(a) / Math.max(.25, Math.cos(phi))), z: Math.cos(phi + th) };
}
const HEADPATH = 'M-50,-16 A50,50 0 0 1 50,-16 L50,12 Q50,54 8,54 L-8,54 Q-50,54 -50,12 Z';

// ---------- eyes
function eye(cx, cy, sx, side, e, S, F) {
  // side -1 = character's eye on the viewer's left
  const w = 30 * sx, H0 = 40, x = cx - w / 2;
  const lid = clamp(e.lid || 0, 0, 1), bl = clamp(e.blink || 0, 0, 1);
  const wink = e.wink && e.wink === side;
  if (e.closed || wink || bl > .8 || lid > .86) {
    const k = wink ? 'happy' : e.closed || 'calm', yc = cy + (e.closed || wink ? 0 : 6);
    const d = k === 'happy' ? `M${f(cx - 12 * sx)},${yc + 5} Q${f(cx)},${yc - 9} ${f(cx + 12 * sx)},${yc + 5}`
      : k === 'squeeze' ? `M${f(cx - 11 * sx * side)},${yc - 8} L${f(cx + 9 * sx * side)},${yc} L${f(cx - 11 * sx * side)},${yc + 8}`
        : `M${f(cx - 12 * sx)},${yc + 1} Q${f(cx)},${yc + 6} ${f(cx + 12 * sx)},${yc + 1}`;
    return `<path d="${d}" fill="none" stroke="${F}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  // a blink squashes the eye toward its lower third (no lid sliding over a ghost of the white)
  const h = H0 * (1 - bl * .9), top = cy - H0 / 2 + (H0 - h) * .65, bot = top + h;
  const id = 'e' + (uid++);
  const ps = e.pupil || 1;
  const pw = 13 * ps * Math.max(.55, sx), ph = 20 * ps * (h / H0);
  const pcx = cx + clamp(e.lookX || 0, -1, 1) * (w / 2 - pw / 2 - 2.5), pcy = top + h / 2 + (-6 + clamp(e.lookY || 0, -1, 1) * 8) * (h / H0);
  let g = rr(x, top, w, h, Math.min(w, h) / 2, EYE);
  let inner = rr(pcx - pw / 2, pcy - ph / 2, pw, ph, pw / 2, PUPIL);
  inner += `<circle cx="${f(pcx + 3.4 * sx)}" cy="${f(pcy - 5.5 * ps * (h / H0))}" r="${f(3.3 * ps * Math.min(1, h / H0 + .2))}" fill="#fff"/>`;
  if (e.sparkle) inner += `<circle cx="${f(pcx - 3 * sx)}" cy="${f(pcy + 5 * (h / H0))}" r="1.8" fill="#fff"/>`;
  g += `<clipPath id="${id}"><rect x="${f(x)}" y="${f(top)}" width="${f(w)}" height="${f(h)}" rx="${f(Math.min(w, h) / 2)}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  // lid and cheek are skin shapes laid over the eye with a margin, so no rim of white shows round them
  if (lid > .02) {
    const ly = top - 1 + (h + 2) * lid, t = (e.lidTilt || 0) * 10;
    const yo = ly + t, yi = ly - t, xl = x - 3, xr = x + w + 3;
    const yl = side < 0 ? yo : yi, yr = side < 0 ? yi : yo;
    g += `<path d="M${f(xl)},${f(top - 3)} L${f(xr)},${f(top - 3)} L${f(xr)},${f(yr)} L${f(xl)},${f(yl)} Z" fill="${S}"/>`;
  }
  if ((e.cheek || 0) > .02) {
    const cyy = bot - h * .5 * e.cheek;
    g += `<path d="M${f(x - 3)},${f(bot + 3)} L${f(x - 3)},${f(cyy + 7)} Q${f(cx)},${f(cyy - 9 * e.cheek)} ${f(x + w + 3)},${f(cyy + 7)} L${f(x + w + 3)},${f(bot + 3)} Z" fill="${S}"/>`;
  }
  return g;
}

// ---------- mouth (pulled to one side: side = +1 means the right corner is higher and further out)
function mouth(mx, my, sx, m, F, onDark) {
  const k = m.shape || 'smile', a = clamp(m.open == null ? 1 : m.open, 0, 1), sd = m.side || 1;
  const W = 17 * Math.max(.45, sx);
  if (k === 'smile' || k === 'flat') {
    const lift = k === 'flat' ? 1 : 0;
    const d = lift ? `M${f(mx - W * .7)},${my + 1} Q${f(mx)},${my + 3} ${f(mx + W * .7)},${my - 1}`
      : `M${f(mx - W * sd)},${my - 3} Q${f(mx - 2 * sd)},${my + 11} ${f(mx + W * sd)},${my - 7}`;
    return `<path d="${d}" fill="none" stroke="${onDark || F}" stroke-width="6" stroke-linecap="round"/>`;
  }
  if (k === 'frown') return `<path d="M${f(mx - W * .8)},${my + 5} Q${f(mx)},${my - 6} ${f(mx + W * .8)},${my + 3}" fill="none" stroke="${onDark || F}" stroke-width="6" stroke-linecap="round"/>`;
  if (k === 'grin') { // big smile: a white tooth shape only
    return `<path d="M${f(mx - W * sd)},${my - 4} L${f(mx + (W + 2) * sd)},${my - 7} Q${f(mx + (W - 2) * sd)},${my + 13} ${f(mx + 1 * sd)},${my + 13} Q${f(mx - (W - 2) * sd)},${my + 11} ${f(mx - W * sd)},${my - 4} Z" fill="#fff"/>`;
  }
  // open shapes: dark inside, teeth across the top, tongue low in the middle
  const id = 'm' + (uid++);
  let d, H;
  if (k === 'o') { const r = 7 + 5 * a; H = 12 + 12 * a; d = `M${f(mx - r * Math.max(.6, sx))},${my - 2} a${f(r * Math.max(.6, sx))},${f(H / 2)} 0 1 0 ${f(2 * r * Math.max(.6, sx))},0 a${f(r * Math.max(.6, sx))},${f(H / 2)} 0 1 0 ${f(-2 * r * Math.max(.6, sx))},0Z`; }
  else { H = 6 + 18 * a; const L = mx - W * sd, R = mx + (W + 3) * sd; d = `M${f(L)},${my - 4} Q${f(mx)},${my - 6} ${f(R)},${my - 8} Q${f(R - 1 * sd)},${f(my - 4 + H)} ${f(mx + 2 * sd)},${f(my - 4 + H)} Q${f(L + 1 * sd)},${f(my - 4 + H - 2)} ${f(L)},${my - 4} Z`; }
  let g = `<path d="${d}" fill="${MOUTH}"/>`;
  g += `<g clip-path="url(#${id})">`;
  if (k !== 'o') g += rr(mx - 30, my - 30, 60, 30 - 1 + 4.5 * Math.min(1, a + .3), 3, '#fff');
  g += `<ellipse cx="${f(mx + 2 * sd)}" cy="${f(my - 4 + H + 2)}" rx="${f(10 * Math.max(.6, sx))}" ry="${f(4 + 5 * a)}" fill="${TONGUE}"/>`;
  g += `</g>`;
  return `<clipPath id="${id}"><path d="${d}"/></clipPath>` + g;
}

// ---------- hands (h = hand centre, ang = direction of the forearm, sd = which side of the body)
function hand(h, ang, type, S, sd) {
  const [x, y] = h; const r = 25;
  const deg = ang * 180 / Math.PI;
  if (type === 'wave') { // four short capsules fanned out, no palm
    const base = [x - Math.cos(ang) * 10, y - Math.sin(ang) * 10];
    return [-62, -24, 10, 44].map((a, i) => { const aa = ang + a * Math.PI / 180 * -sd, L = [30, 40, 40, 32][i]; return cap([base, [base[0] + Math.cos(aa) * L, base[1] + Math.sin(aa) * L]], 17.5, S); }).join('');
  }
  if (type === 'cup') return `<g transform="translate(${f(x)},${f(y)}) rotate(${f(sd * 8)})"><path d="M-23,-9 Q-23,-13 -19,-13 L19,-13 Q23,-13 23,-9 Q23,15 0,15 Q-23,15 -23,-9 Z" fill="${S}"/></g>`;   // a cupped palm for du'a
  if (type === 'palm') return `<g transform="translate(${f(x)},${f(y - 6)}) rotate(${f(-sd * 10)})">${rr(-31, -10, 62, 20, 10, S)}</g>`;   // flat, palm up
  if (type === 'thumb') { // fist + thumb capsule pointing up, a little toward the body
    const tx = x - sd * 5;
    return cap([[tx, y], [tx, y - r - 16]], 16.7, S) + `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${S}"/>`;
  }
  if (type === 'point') { // fist + index along its top, pointing the way the forearm goes
    const ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy * sd, ny = ux * sd;
    const top = ny < 0 ? 1 : -1;
    const bx = x + nx * top * 9, by = y + ny * top * 9;
    return `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${S}"/>` + cap([[bx, by], [bx + ux * 41, by + uy * 41]], 16.7, S);
  }
  return `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${S}"/>`;
}

// ---------- the body plan for each kind of person
function plan(who) {
  const kid = who === 'boy' || who === 'girl';
  return kid ? { kid, top: 60, W: 56, hemW: 62, hem: 174, G: 186, sh: [34, 90], rest: [66, 148], shoeW: 30 }
    : { kid, top: 58, W: 66, hemW: 72, hem: 204, G: 216, sh: [42, 94], rest: [80, 170], shoeW: 34 };
}

// IK for a two-segment arm (equal segments). Returns [shoulder, elbow?, wrist(sleeve end), hand, ang]
function armPts(S0, H, bend, sd, elbowIn, EL) {
  // bend 0 = one straight capsule (it may stretch); bend > 0 = two equal capsules sharing one elbow,
  // the elbow pushed out sideways by bend x half the reach (away from the body unless elbowIn)
  const dx = H[0] - S0[0], dy = H[1] - S0[1], d = Math.hypot(dx, dy) || 1;
  let px = -dy / d, py = dx / d;
  if (((px * sd + py * .2) < 0) !== !!elbowIn) { px = -px; py = -py; }
  const E = EL || [(S0[0] + H[0]) / 2 + px * bend * d / 2, (S0[1] + H[1]) / 2 + py * bend * d / 2];   // EL = an elbow placed by hand
  const bent = !!EL || bend > .01;
  const from = bent ? E : S0;
  const fx = H[0] - from[0], fy = H[1] - from[1], fd = Math.hypot(fx, fy) || 1;
  const wrist = [H[0] - fx / fd * 34, H[1] - fy / fd * 34];
  return { pts: bent ? [S0, E, wrist] : [S0, wrist], ang: Math.atan2(fy, fx) };
}

// ---------- the character
// spec: { who, skin, hairC, beard, head, headC, outfit }
// pose: { x, y, sq, lean, hem, headX, headY, tilt, turn, nod, plume, eyes:{lookX,lookY,pupil,lid,lidTilt,cheek,closed,blink,sparkle},
//         mouth:{shape,open,side}, armL:{x,y,hand,front,elbowIn}, armR:{...}, hide:{...} }
function character(spec, pose = {}) {
  const P = plan(spec.who);
  const [S, Sd, F] = SKIN[spec.skin == null ? 2 : spec.skin];
  const [Hc, Hd] = HAIR[spec.hairC || 0];
  const O = OUT[spec.outfit] || OUT.thobe;
  const th = (pose.turn || 0) * .56;   // a full turn is about 32 degrees
  const female = spec.who === 'woman' || spec.who === 'girl';
  const sq = pose.sq || 0, sy = 1 - sq, sx = 1 + sq * .7;
  const G = P.G;
  let s = '';
  // whole body: squash/stretch about the feet, then lean about the hips
  s += `<g transform="translate(${f(pose.x || 0)},${f(pose.y || 0)}) translate(0,${G}) scale(${f(sx)},${f(sy)}) translate(0,${-G})">`;
  // shoes (the hem covers their tops)
  s += rr(-P.shoeW - 4, G - 15, P.shoeW, 16, 8, '#6B4530') + rr(4, G - 15, P.shoeW, 16, 8, '#6B4530');
  s += `<g transform="rotate(${f(pose.lean || 0)} 0 ${P.hem - 10})">`;
  const tw = (pose.twist || 0);
  const shoulder = sd => [sd * P.sh[0] + tw * 5 - sd * Math.abs(tw) * (Math.sign(tw) === sd ? 4 : -1), P.sh[1]];
  const armSpec = sd => (sd < 0 ? pose.armL : pose.armR) || {};
  // part 'fore' = only the forearm (elbow to hand): a hijab's cape covers the upper arm, the forearm lies over the cape
  const drawArm = (sd, part = 'all') => {
    const a = armSpec(sd);
    const H = [a.x != null ? a.x : sd * P.rest[0], a.y != null ? a.y : P.rest[1]];
    const A = armPts(shoulder(sd), H, a.bend || 0, sd, a.elbowIn, a.elbow);
    if (part === 'fore') { if (A.pts.length < 3) return ''; A.pts = A.pts.slice(1); }
    let g = '';
    const ht = a.hand || 'fist';
    if (a.front && part !== 'fore') { // an arm across the body casts one shade step onto it, so a white sleeve still reads on a white thobe
      const cid = 'a' + (uid++);
      g += `<clipPath id="${cid}"><path d="${torsoD}" transform="translate(0,${P.top + 30}) skewX(${f(hemSk)}) translate(0,${-(P.top + 30)})"/></clipPath><g clip-path="url(#${cid})">${cap(A.pts, 48, O.d)}</g>`;
    }
    if (ht !== 'wave') g += hand(H, A.ang, ht, S, sd);
    g += cap(A.pts, 38, a.behind ? O.d : O.c);
    if (O.cuff) { // cuff band at the sleeve end
      const w = A.pts[A.pts.length - 1], p = A.pts[A.pts.length - 2];
      const dd = Math.hypot(w[0] - p[0], w[1] - p[1]) || 1, ux = (w[0] - p[0]) / dd, uy = (w[1] - p[1]) / dd;
      g += `<line x1="${f(w[0] - ux * 13)}" y1="${f(w[1] - uy * 13)}" x2="${f(w[0] - ux * 3)}" y2="${f(w[1] - uy * 3)}" stroke="${O.trim}" stroke-width="38"/>`;
    }
    if (ht === 'wave') g += hand(A.pts[A.pts.length - 1], A.ang, 'wave', S, sd);
    if (ht === 'point' || ht === 'thumb') g += ''; // drawn with the fist above
    return g;
  };
  // arms behind the torso
  [-1, 1].forEach(sd => { if (!armSpec(sd).front) s += drawArm(sd); });
  // neck (shows on characters without a beard/hijab)
  s += rr(-17, 40, 34, P.top - 30, 12, Sd);
  // torso: half-circle top, straight-ish sides, small bottom radius
  const W = P.W, cyT = P.top + W, hw = P.hemW, hem = P.hem;
  const torsoD = `M${-W},${cyT} A${W},${W} 0 0 1 ${W},${cyT} L${hw},${hem - 16} Q${hw},${hem} ${hw - 16},${hem} L${-hw + 16},${hem} Q${-hw},${hem} ${-hw},${hem - 16} Z`;
  const hemSk = pose.hem || 0;
  s += `<g transform="translate(0,${P.top + 30}) skewX(${f(hemSk)}) translate(0,${-(P.top + 30)})">`;
  const tid = 't' + (uid++);
  s += `<path d="${torsoD}" fill="${O.c}"/><clipPath id="${tid}"><path d="${torsoD}"/></clipPath><g clip-path="url(#${tid})">`;
  s += `<g transform="translate(${f(tw * 10)},0)">` + outfitDetail(spec.outfit, O, P, female) + `</g>`;
  s += `</g></g>`;
  if (pose.chest) s += pose.chest;   // extra pieces worn on the body, under the head (a scarf, a badge)
  // front arms on a hijab go under the cape first (the shoulder is hidden), then the forearm comes out over it
  const hj = spec.head === 'hijab';
  if (hj) [-1, 1].forEach(sd => { if (armSpec(sd).front) s += drawArm(sd); });
  // ---- head
  s += `<g transform="translate(${f((pose.headX || 0) + (pose.turn || 0) * 3 + tw * 2)},${f(pose.headY || 0)}) rotate(${f(pose.tilt || 0)} 0 54)">`;
  s += head(spec, pose, th, S, Sd, F, Hc, Hd, P, female);
  s += `</g>`;
  // arms in front
  [-1, 1].forEach(sd => { if (armSpec(sd).front) s += drawArm(sd, hj ? 'fore' : 'all'); });
  s += `</g></g>`;
  return s;
}

function outfitDetail(k, O, P, female) {
  const top = P.top, hem = P.hem;
  if (k === 'thobe') return rr(-5, top + 6, 10, 44, 5, O.d) + `<circle cx="0" cy="${top + 20}" r="3.2" fill="#fff"/><circle cx="0" cy="${top + 34}" r="3.2" fill="#fff"/>`;
  if (k === 'andalus') {
    let g = rr(-9, top - 4, 18, hem - top + 4, 9, O.trim);                          // gold front band
    g += rr(-100, hem - 26, 200, 30, 0, O.trim);                                       // gold hem band
    for (let i = -4; i <= 4; i++) g += rr(i * 19 - 6.5, hem - 21, 13, 18, 6.5, O.c); // little arches
    g += `<g transform="translate(0,${top + 26}) rotate(45)">${rr(-9, -9, 18, 18, 5, O.c)}</g><circle cx="0" cy="${top + 26}" r="4" fill="${O.trim}"/>`;
    return g;
  }
  if (k === 'nightsky') {
    let g = rr(-100, hem - 18, 200, 22, 0, O.d);
    [[-34, top + 40, 4], [30, top + 56, 3.2], [-14, top + 86, 3], [40, top + 100, 4], [-44, top + 112, 3]].forEach(([x, y, r]) => { g += `<circle cx="${x}" cy="${y}" r="${r}" fill="${O.trim}"/>`; });
    g += `<path d="M10,${top + 22} a14,14 0 1 0 0,26 a11,11 0 1 1 0,-26z" fill="${O.trim}"/>`;
    return g;
  }
  if (k === 'abaya') return rr(-6, top + 10, 12, hem - top - 10, 6, O.d) + rr(-100, hem - 14, 200, 18, 0, O.trim);
  return rr(-100, hem - 16, 200, 20, 0, O.trim || O.d) + rr(-5, top + 6, 10, 40, 5, O.d);
}

function head(spec, pose, th, S, Sd, F, Hc, Hd, P, female) {
  let s = '';
  const hd = spec.head || 'none';
  const nod = (pose.nod || 0) * 7;                    // features slide down when the head nods
  const E = pose.eyes || {}, M = pose.mouth || {};
  const hidIJ = hd === 'hijab';
  const hid = 'h' + (uid++);
  // ---- ears: at +-90 degrees round the head. The near ear slides out from behind the edge onto the cheek.
  const ears = hidIJ ? [] : [-1, 1].map(d => {
    const z = Math.cos(d * Math.PI / 2 + th);
    const x = 50 * Math.sin(d * Math.PI / 2 + th);
    const g = `<circle cx="${f(x)}" cy="${4 + nod * .4}" r="12" fill="${S}"/><circle cx="${f(x + (z > 0 ? -d : d) * 2.5)}" cy="${5 + nod * .4}" r="5.5" fill="${Sd}"/>`;
    return { x, z, d, g };
  });
  ears.forEach(e => { if (e.z <= .02) s += e.g; });
  // ---- hijab: one big shape that wraps the face and falls over the shoulders like a cape
  let faceR = 50, faceCx = 0;
  if (hidIJ) {
    const [C, Cd] = HIJAB[spec.headC || 0];
    const sway = pose.cape || 0;
    const hx = 5 * Math.sin(th);
    s += `<path d="M${f(-64 + hx)},-8 A64,68 0 0 1 ${f(64 + hx)},-8 L${f(66 + hx * .6)},40 Q${70 + sway},86 ${86 + sway},108 Q${90 + sway},124 ${70 + sway},126 L${-70 + sway},126 Q${-90 + sway},124 ${-86 + sway},108 Q${-70 + sway},86 ${f(-66 + hx * .6)},40 Z" fill="${C}"/>`;
    faceCx = 44 * .42 * Math.sin(th);
    const fw = 44 * (1 - .18 * Math.abs(Math.sin(th)));
    // the cloth just round the face is one step darker (it sits behind the face)
    s += `<path d="${capsule(faceCx + 3 * Math.sin(th), fw + 5 + 3 * Math.abs(Math.sin(th)), -44, 58)}" fill="${Cd}"/>`;
    s += `<path d="${capsule(faceCx, fw, -40, 52)}" fill="${S}"/>`;
    // on a turn the far cheek rounds out past the face outline (three-quarter view)
    if (Math.abs(th) > .02) { const sg = Math.sign(th), k = Math.abs(Math.sin(th)); s += `<circle cx="${f(faceCx + sg * (fw - 15 + 9 * k))}" cy="26" r="${f(15)}" fill="${S}"/>`; }
    s += `<clipPath id="${hid}"><path d="${capsule(faceCx, fw, -40, 52)}"/></clipPath>`;
    faceR = 44;
  } else {
    s += `<path d="${HEADPATH}" fill="${S}"/><clipPath id="${hid}"><path d="${HEADPATH}"/></clipPath>`;
    if (Math.abs(th) > .02 && !(spec.beard && !female && spec.who !== 'boy')) { const sg = Math.sign(th), k = Math.abs(Math.sin(th)); s += `<circle cx="${f(sg * (50 - 16 + 10 * k))}" cy="24" r="17" fill="${S}"/>`; }
  }
  const X = dx => (hidIJ ? faceCx + hp(dx, th, faceR).x * (1 - .18 * Math.abs(Math.sin(th))) : hp(dx, th, 50).x);
  const SC = dx => hp(dx, th, faceR).s;
  // ---- hair round the ears (sideburns), revealed more on the near side as the head turns
  if (!hidIJ && hd !== 'none') {
    s += `<g clip-path="url(#${hid})">` + [-1, 1].map(d => {
      const xin = X(d * 46.5), xout = d * 52;
      return `<path d="M${f(xout)},-44 L${f(xin)},-44 L${f(xin)},${8 + nod * .4} L${f(xout)},${8 + nod * .4} Z" fill="${Hc}"/>`;
    }).join('') + `</g>`;
  }
  // ---- beard: one shape turned point by point with the head (points round the back stay on the edge)
  const beard = spec.beard && !female && spec.who !== 'boy';
  if (beard) {
    const len = { short: 0, full: 10, long: 26 }[spec.beard] || 0, B = 78 + len;
    const n = nod * .6;
    const pt = (dx, y) => `${f(X(dx))},${f(y + n)}`;
    const jaw = (d, y) => `${d * 50},${f(y + n)}`;   // the jaw corners stay on the outline, so no cheek pokes out behind the beard
    s += `<path d="M${jaw(-1, 4)} L${jaw(-1, 30)} Q${pt(-49, B - 4)} ${pt(0, B)} Q${pt(49, B - 4)} ${jaw(1, 30)} L${jaw(1, 4)} L${pt(45, 6)} Q${pt(42, 30)} ${pt(26, 31)} Q${pt(12, 23)} ${pt(0, 23)} Q${pt(-12, 23)} ${pt(-26, 31)} Q${pt(-42, 30)} ${pt(-45, 6)} Z" fill="${Hc}"/>`;
  }
  ears.forEach(e => {
    if (e.z > .02) { // slide out from behind the edge: clip to the part of the ear outside the head until it faces us
      const cid = 'c' + (uid++), cut = e.d * 50 - e.d * Math.min(1, e.z / .3) * 30;
      s += `<clipPath id="${cid}"><rect x="${e.d < 0 ? -200 : f(cut)}" y="-100" width="${e.d < 0 ? f(cut + 200) : 200}" height="200"/></clipPath><g clip-path="url(#${cid})">${e.g}</g>`;
    }
  });
  // ---- face features, clipped to the head so nothing floats past the edge on a turn
  const ey = -2 + nod, my = (beard ? 41 : 36) + nod;
  let fe = '';
  [-1, 1].forEach(d => { fe += eye(X(d * 19.5), ey, SC(d * 19.5), d, E, S, F); });
  s += `<g clip-path="url(#${hid})">${fe}</g>`;
  // bare hair goes over the eyes' layer, so the lids never cut into the fringe
  if (!hidIJ && hd === 'none') s += hairTop(spec, th, Hc, Hd, X, hid, nod);
  // nose: a rounded rect; on a turn it leads (it sticks out) and can break the outline
  const nx = hidIJ ? X(0) + 4 * Math.sin(th) : hp(0, th, 56).x;
  s += mouth(X(5 * (M.side || 1)), my, SC(5), M, F, beard ? S : null);
  s += beard ? rr(nx - 10, 13 + nod, 20, 17, 8.5, S) : rr(nx - 9, 11 + nod, 18, 15, 7.5, F);
  // ---- headwear
  if (hd === 'kufi') s += kufi(spec, th);
  if (hd === 'andalus') s += andalus(th, pose.plume || 0);
  if (hidIJ) {
    const [C, Cd] = HIJAB[spec.headC || 0];
    // band across the forehead, framing the face
    s += `<path d="M${f(faceCx - 50)},-2 Q${f(faceCx - 52)},-58 ${f(faceCx)},-60 Q${f(faceCx + 52)},-58 ${f(faceCx + 50)},-2 L${f(faceCx + 41)},-12 Q${f(faceCx + 36)},-34 ${f(faceCx)},-36 Q${f(faceCx - 36)},-34 ${f(faceCx - 41)},-12 Z" fill="${C}"/>`;
    if (spec.pin) s += `<circle cx="${f(faceCx + 40 * Math.cos(th * .6))}" cy="44" r="6.5" fill="${spec.pin}"/>`;
  }
  return s;
}
function capsule(cx, hw, y0, y1) { return `M${f(cx - hw)},${f(y0 + hw)} A${f(hw)},${f(hw)} 0 0 1 ${f(cx + hw)},${f(y0 + hw)} L${f(cx + hw)},${f(y1 - hw * .8)} Q${f(cx + hw)},${y1} ${f(cx + hw * .2)},${y1} L${f(cx - hw * .2)},${y1} Q${f(cx - hw)},${y1} ${f(cx - hw)},${f(y1 - hw * .8)} Z`; }
function hairTop(spec, th, Hc, Hd, X, hid, nod) {
  // one big shape over the top + a fringe edge that turns with the face
  const sh = 6 * Math.sin(th);
  return `<path d="M-55,-2 Q-58,-76 ${f(sh)},-76 Q58,-76 55,-2 L${f(X(42))},-8 Q${f(X(30))},-34 ${f(X(6))},-32 Q${f(X(-14))},-42 ${f(X(-34))},-28 Q${f(X(-44))},-18 ${f(X(-43))},-6 Z" fill="${Hc}"/>`;
}
function kufi(spec, th) {
  const C = '#FFFFFF', Cd = '#DCE6F3';
  let g = `<path d="M-53,-40 A53,40 0 0 1 53,-40 Z" fill="${C}"/>`;
  g += rr(-55, -49, 110, 13, 6.5, Cd);
  [-55, -28, 0, 28, 55].forEach(a => {
    const p = hp(46 * Math.sin(a * Math.PI / 180), th, 46);
    if (p.z > .2) g += `<g transform="translate(${f(p.x)},-63) scale(${f(Math.min(1, p.s))},1) rotate(45)">${rr(-4, -4, 8, 8, 2.5, Cd)}</g>`;
  });
  return g;
}
function andalus(th, plume) {
  const C = '#FFF4E0', Cd = '#F0DCB6';
  let g = rr(-60, -60, 120, 34, 17, Cd);                       // lower wrap (one step darker: it sits behind)
  g += `<ellipse cx="0" cy="-66" rx="55" ry="27" fill="${C}"/>`; // top wrap
  g += `<path d="M-50,-50 Q0,-74 50,-50" fill="none" stroke="#E8434F" stroke-width="8" stroke-linecap="round"/>`;
  g += `<path d="M-40,-78 Q-4,-92 34,-80" fill="none" stroke="${Cd}" stroke-width="6" stroke-linecap="round"/>`;
  const p = hp(0, th, 56);
  g += `<g transform="translate(${f(p.x)},0)">`;
  g += `<path d="M0,-70 q${f(-6 + plume * .6)},-20 ${f(8 + plume)},-32" fill="none" stroke="#FFC800" stroke-width="7" stroke-linecap="round"/>`;
  g += `<g transform="translate(0,-60) rotate(45)">${rr(-9, -9, 18, 18, 5, '#FF4B7A')}${rr(-6, -6, 6, 6, 3, '#FFB2C8')}</g></g>`;
  return g;
}

// pill floor shadow, solid colour (darker than what it sits on)
const shadow = (w, c, y = 0) => rr(-w / 2, y - 7, w, 14, 7, c);

module.exports = { character, plan, shadow, SKIN, HAIR, OUT, HIJAB, rr, cap };
