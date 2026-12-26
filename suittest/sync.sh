#!/usr/bin/env bash
# Copies the app's costume player (ayah-studio android/.../Suit.java, SuitFile.java) in here: suittest/sync.sh APP_REPO
set -euo pipefail; cd "$(dirname "$0")"; A=$1/android/app/src/main/java/com/brandyco/ayahstudio
for f in Suit SuitFile; do sed 's/^package com.brandyco.ayahstudio;/package app.suittest;/' "$A/$f.java" > "src/app/suittest/$f.java"; done
