const R = require('./rig5.js');
const A3 = require('./art3.js');
const fs = require('fs');
const { chromium } = require('playwright');
const dir = __dirname;
const MAN = { who: 'man', skin: 3, hairC: 0, beard: 'short', head: 'kufi', outfit: 'thobe' };
const WOMAN = { who: 'woman', skin: 1, head: 'hijab', headC: 1, outfit: 'abaya', pin: '#FFC800' };
const BOY = { who: 'boy', skin: 4, hairC: 0, head: 'none', outfit: 'sky' };
const GIRL = { who: 'girl', skin: 2, head: 'hijab', headC: 2, outfit: 'green' };
const AND = { who: 'man', skin: 5, hairC: 0, beard: 'full', head: 'andalus', outfit: 'andalus' };
const stage = (spec, pose, bg = '#EFEAFF', sh = '#D9CFFB', vb = '-150 -118 300 350', w = 226) =>
  `<svg viewBox="${vb}" width="${w}" height="${w * 350 / 300}" style="display:block">${R.shadow(spec.who === 'boy' || spec.who === 'girl' ? 120 : 150, sh, R.plan(spec.who).G)}${R.character(spec, pose)}</svg>`;
const face = (spec, pose) => `<svg viewBox="-78 -98 156 186" width="128" height="153" style="display:block">${R.character(spec, pose)}</svg>`;
const card = (inner, label, bg = '#EFEAFF') => `<div class="card" style="background:${bg}">${inner}<b>${label}</b></div>`;
const css = `@font-face{font-family:N;src:url(Nunito-latin.woff2);font-weight:200 1000}
*{box-sizing:border-box}body{margin:0;background:#fff;font-family:N,sans-serif;color:#3C3C3C}
.wrap{width:1400px;padding:44px 48px 56px}
h1{font-size:46px;font-weight:900;margin:0 0 6px;color:#3C3C3C;letter-spacing:-.5px}
.sub{font-size:21px;font-weight:700;color:#777;margin:0 0 26px;line-height:1.4}
.sec{font-size:26px;font-weight:900;margin:34px 0 4px}.note{font-size:18px;font-weight:700;color:#8a8a8a;margin:0 0 14px}
.row{display:flex;gap:14px;flex-wrap:wrap}
.card{border-radius:24px;border:2px solid #E5E5E5;box-shadow:0 4px 0 #E5E5E5;padding:10px 8px 14px;display:flex;flex-direction:column;align-items:center}
.card b{font-size:19px;font-weight:900;margin-top:4px}
.ba{display:flex;gap:26px;align-items:center}.arrow{font-size:60px;font-weight:900;color:#C9C3E8}
.rules{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:8px}
.rule{background:#F7F7F7;border-radius:18px;padding:14px 16px;font-size:17px;font-weight:700;line-height:1.35;color:#555}
.rule b{display:block;font-size:19px;font-weight:900;color:#3C3C3C;margin-bottom:3px}`;
const old = (o) => `<svg viewBox="-20 -10 240 260" width="210" height="228">${A3.chibi(o)}</svg>`;
let body = `<h1>Our characters, rebuilt on Duolingo's drawing rules</h1>
<p class="sub">Same people (thobe, kufi, beard, hijab, abaya). New construction: only rounded shapes, white eyes with lids,<br>a nose, a mouth pulled to one side, thick arms with one elbow, big round hands, a pill shadow.</p>
<div class="sec">Before and after</div>
<div class="ba">${card(old({ body: 'man', head: 'kufi', beard: 'short', outfit: 'thobe', outC: 0, skin: 3, pose: ['down', 'wave'] }), 'Before', '#F7F7F7')}${card(old({ body: 'woman', head: 'hijab', headC: 5, outfit: 'abaya', outC: 4, skin: 1, pose: ['down', 'down'] }), 'Before', '#F7F7F7')}
<div class="arrow">→</div>
${card(stage(MAN, { eyes: { cheek: .45 }, mouth: { shape: 'grin' }, armR: { x: 92, y: -14, hand: 'wave', bend: .5 }, tilt: -4 }, '', '#D9CFFB', '-150 -118 300 350', 210), 'After')}
${card(stage(WOMAN, { eyes: { cheek: .4 }, mouth: { shape: 'smile' }, tilt: 3, armL: { x: -70, y: 150, bend: .8 }, armR: { x: 70, y: 150, bend: .8 } }, '', '#D9CFFB', '-150 -118 300 350', 210), 'After')}</div>
<div class="sec">Everyone has a pose and a mood</div><p class="note">Duolingo's rule: never a static, expressionless character</p>
<div class="row">
${card(stage(MAN, { eyes: { cheek: .45 }, mouth: { shape: 'grin' }, armR: { x: 92, y: -14, hand: 'wave', bend: .5 }, tilt: -4 }), 'Waving')}
${card(stage(WOMAN, { eyes: { wink: 1, cheek: .35 }, mouth: { shape: 'smile', side: -1 }, armL: { x: -70, y: 150, bend: .8 }, armR: { x: 92, y: 60, hand: 'thumb', bend: .5 }, tilt: 4 }), 'Thumbs up')}
${card(stage(BOY, { eyes: { closed: 'happy' }, mouth: { shape: 'open', open: 1 }, armL: { x: -84, y: -64 }, armR: { x: 84, y: -64 }, sq: -.03 }), 'Cheering')}
${card(stage(GIRL, { eyes: { pupil: .85, lookX: .6, lookY: -1, sparkle: 1 }, mouth: { shape: 'o', open: .5 }, armR: { x: 62, y: -48, hand: 'point' }, tilt: 5 }), 'Idea!')}
${card(stage(AND, { eyes: { lid: .32, cheek: .4 }, mouth: { shape: 'smile', side: -1 }, armL: { x: -74, y: 148, bend: .8 }, armR: { x: 74, y: 148, bend: .8 }, tilt: -5 }), 'Proud')}
</div>
<div class="sec">Faces</div><p class="note">No eyebrows: the eyelid and the cheek cut the white of the eye, and the pupil grows or shrinks</p>
<div class="row">`;
const faces = [
  ['Happy', MAN, { eyes: { cheek: .45 }, mouth: { shape: 'grin' } }],
  ['Laughing', WOMAN, { eyes: { closed: 'happy' }, mouth: { shape: 'open', open: 1 } }],
  ['Surprised', MAN, { eyes: { pupil: .68 }, mouth: { shape: 'o', open: .9 } }],
  ['Wink', WOMAN, { eyes: { wink: 1, cheek: .3 }, mouth: { shape: 'smile', side: -1 } }],
  ['Thinking', MAN, { eyes: { lid: .22, lookX: -.8, lookY: -1 }, mouth: { shape: 'flat' } }],
  ['Sad', WOMAN, { eyes: { lid: .34, lidTilt: 1, lookY: .6 }, mouth: { shape: 'frown' } }],
  ['Sleepy', MAN, { eyes: { lid: .58 }, mouth: { shape: 'o', open: .15 } }],
  ['Amazed', WOMAN, { eyes: { pupil: 1.2, sparkle: 1, cheek: .25 }, mouth: { shape: 'open', open: .7 } }],
];
body += faces.map(([l, sp, p]) => card(face(sp, p), l)).join('') + `</div>
<div class="sec">Turning the head</div><p class="note">The eyes, nose, mouth and beard slide round the head together; the near ear comes forward, the far one goes behind</p><div class="row">`;
[-1, -.5, 0, .5, 1].forEach(t => { body += card(face(MAN, { turn: t, eyes: { lookX: t * .6, cheek: .3 }, mouth: { shape: 'smile', side: t < 0 ? -1 : 1 } }), '') ; });
[-1, 0, 1].forEach(t => { body += card(face(WOMAN, { turn: t, eyes: { lookX: t * .6, cheek: .3 }, mouth: { shape: 'smile', side: t < 0 ? -1 : 1 } }), ''); });
body += `</div><div class="sec">Hands</div><p class="note">Circles most of the time; fingers only when the gesture needs them (a wave, a point, a thumbs up)</p><div class="row">`;
const hands = [
  ['Resting', {}],
  ['Thumbs up', { armR: { x: 66, y: 24, hand: 'thumb', bend: .55 }, eyes: { cheek: .4 }, mouth: { shape: 'grin' } }],
  ['Pointing', { armR: { x: 104, y: 40, hand: 'point' }, eyes: { lookX: 1 }, mouth: { shape: 'smile' }, turn: .4 }],
  ['Wave', { armR: { x: 92, y: -14, hand: 'wave', bend: .5 }, eyes: { cheek: .4 }, mouth: { shape: 'grin' } }],
  ['Hmm...', { armR: { x: 22, y: 60, bend: .75, front: true }, eyes: { lid: .2, lookX: -.8, lookY: -1 }, mouth: { shape: 'flat' }, tilt: 6 }],
  ['Hands on hips', { armL: { x: -80, y: 150, bend: .8 }, armR: { x: 80, y: 150, bend: .8 }, eyes: { lid: .3, cheek: .35 }, mouth: { shape: 'smile' } }],
];
body += hands.map(([l, p]) => card(stage(MAN, p, '', '#D9CFFB', '-150 -118 300 350', 185), l)).join('') + `</div>
<div class="sec">What changed and why</div><div class="rules">
<div class="rule"><b>White eyes with lids</b>Big white eyes, pupil in the top half. Lids and cheeks show the mood, so we need no eyebrows.</div>
<div class="rule"><b>A nose</b>A small rounded shape. On a beard it sits on the moustache in skin colour, so it still reads.</div>
<div class="rule"><b>Mouth to one side</b>The mouth is the only loose shape. Open mouths show teeth and a tongue.</div>
<div class="rule"><b>Thick arms, one elbow</b>Arms are as thick as a neck, either straight or bent once. The shoulder is always hidden inside the body.</div>
<div class="rule"><b>Big round hands</b>Half the width of the head. Fingers appear only for a wave, a point or a thumbs up.</div>
<div class="rule"><b>Pill shadow, flat colour</b>A pill under the feet, never an oval. No outlines, no gradients, one darker step per colour.</div></div>`;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="wrap">${body}</div></body></html>`;
fs.writeFileSync(dir + '/sheet5.html', html);
(async () => {
  const br = await chromium.launch();
  const p = await br.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: +(process.argv[2] || 1) });
  await p.goto('file://' + dir + '/sheet5.html'); await p.waitForTimeout(300);
  await p.screenshot({ path: dir + '/sheet5.png', fullPage: true });
  await br.close();
})();
