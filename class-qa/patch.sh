#!/usr/bin/env bash
# Points a CI copy of the app (never pushed anywhere) at the class server of the check and says a native screen's failure aloud.
set -euo pipefail
APP=$1; HERE=$(cd "$(dirname "$0")" && pwd)
cp "$HERE/qaClass.ts" "$APP/src/qaClass.ts"
sed -i "1i import './qaClass';" "$APP/src/main.ts"
sed -i "s/^function report(sid: string, kind: 'slow' | 'failed', e?: unknown) {$/&\n  console.error('[qa] native screen', kind, sid, String((e as Error)?.stack ?? (e as Error)?.message ?? e ?? '').slice(0, 400));/" "$APP/src/native/screens/base.ts"
grep -c "\[qa\] native screen" "$APP/src/native/screens/base.ts"
sed -i 's/<application/<application android:usesCleartextTraffic="true"/' "$APP/android/app/src/main/AndroidManifest.xml"
sed -i "s/server: { androidScheme: 'https' }/server: { androidScheme: 'https', cleartext: true }, android: { allowMixedContent: true }/" "$APP/capacitor.config.ts"
grep -c usesCleartextTraffic "$APP/android/app/src/main/AndroidManifest.xml"
