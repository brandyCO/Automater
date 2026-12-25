#!/usr/bin/env bash
# Adds the stand-in family server to a CI copy of the app (never pushed anywhere) and says a native screen's failure aloud.
set -euo pipefail
APP=$1; HERE=$(cd "$(dirname "$0")" && pwd)
cp "$HERE/famFake.ts" "$APP/src/famFake.ts"
sed -i "1i import './famFake';" "$APP/src/main.ts"
sed -i "s/^  if (kind === 'slow') console.warn(.*$/&\n  console.error('[qa] native screen', kind, sid, waiting ? 'waiting for ' + waiting : '', String((e as Error)?.stack ?? (e as Error)?.message ?? e ?? '').slice(0, 400));/" "$APP/src/native/screens/base.ts"
grep -c "\[qa\] native screen" "$APP/src/native/screens/base.ts"
