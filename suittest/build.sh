#!/usr/bin/env bash
# The speed test app, without Gradle: suittest/build.sh OUT.apk (needs an Android SDK in ANDROID_HOME).
set -euo pipefail
cd "$(dirname "$0")"; OUT=$1; T=$(mktemp -d)
BT=$ANDROID_HOME/build-tools/$(ls "$ANDROID_HOME/build-tools" | sort -V | tail -1); JAR=$ANDROID_HOME/platforms/$(ls "$ANDROID_HOME/platforms" | grep -E '^android-[0-9]+$' | sort -V | tail -1)/android.jar
"$BT/aapt2" link -o "$T/a.apk" -I "$JAR" --manifest AndroidManifest.xml -A assets
javac -nowarn --release 11 -classpath "$JAR" -d "$T/cls" src/app/suittest/*.java
"$BT/d8" --release --lib "$JAR" --min-api 24 --output "$T" $(find "$T/cls" -name '*.class')
(cd "$T" && zip -q a.apk classes.dex)
"$BT/zipalign" -f 4 "$T/a.apk" "$T/b.apk"
keytool -genkeypair -keystore "$T/k" -storepass suittest -keypass suittest -alias k -keyalg RSA -dname CN=suittest -validity 1000 2>/dev/null
"$BT/apksigner" sign --ks "$T/k" --ks-pass pass:suittest --out "$OUT" "$T/b.apk"
ls -l "$OUT"
