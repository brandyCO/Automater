#!/usr/bin/env bash
# Adds the QA gate's test hooks to a CI copy of the app (never pushed anywhere): the signed-in test player
# (qaFake.ts, imported first by main.ts) and a few more appCheck hooks (a note, a long note, start listening).
set -euo pipefail
APP=$1; HERE=$(cd "$(dirname "$0")" && pwd)
cp "$HERE/qaFake.ts" "$APP/src/qaFake.ts"
sed -i "1i import './qaFake';" "$APP/src/main.ts"
cat >> "$APP/src/appCheck.ts" <<'TS'

// —— QA gate hooks (qa-gate/patch.sh) ——
Object.assign(CHECKS, {
  'qa:toast': () => import('./ui/dom').then((m) => m.toast('Not enough Light yet', { action: { label: 'Earn Light', on: () => {} } })),
  'qa:toast-long': () => import('./ui/dom').then((m) => m.toast('New badge earned: Steadfast reader of the dawn hours, thirty mornings in a row')),
  'qa:harvest': () => import('./ui/harvest').then((m) => m.harvest([{ label: 'Pages read', light: 20 }, { label: 'Listening', light: 15 }, { label: 'Lessons', light: 30 }])),
  'qa:play': () => Promise.all([import('./data/quran'), import('./ui/playerHub')]).then(async ([q, h]) => (await h.loadPlayer(await q.loadMeta())).playFrom(2, 1)),
});
TS
grep -q "qaFake" "$APP/src/main.ts" && echo "patched"
