# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (9)

- **mediatheme mt-play**: slow switch 1833 ms
- **mushaf mushaf-play**: nothing changed on screen
- **mushaf mushaf-tap-show**: slow switch 700 ms
- **mushaf player-away-goals**: slow first reaction 1267 ms; slow switch 1267 ms
- **mushaf media-play-with-character**: slow switch 8433 ms
- **offline offline-cold-start**: blank 128 frames, first at +67 ms
- **offline offline-tab-goals**: blank 8 frames, first at +2333 ms; dark flash at +2333 ms; slow switch 2600 ms
- **offline offline-tab-me**: slow first reaction 1000 ms; slow switch 3833 ms
- **offline offline-news**: blank 6 frames, first at +267 ms; dark flash at +267 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| reader | reader-no-moment-while-tapping | check | | | | | | ok: a reward moment played during the taps: ......... |
| reader | reader-bars-together | check | | | | | | ok: first tap toggles both: true; per shot top/bottom: AA BB AA AA BB BB AA BB AA |
| reader | reader-bars-together-playing | check | | | | | | ok: listening: first tap toggles both: true; per shot top/bottom: AA BB ?? AA ?? |
| mediatheme | mt-play | hook qa:play | 6x | 0 | 1833 | 1833 |  /  | ⚠ slow switch 1833 ms |
| mediatheme | appearance-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| mediatheme | appearance-system-same-place | check | | | | | | ok: system: #/s/1/1 -> #/s/1/1 |
| mediatheme | appearance-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| mediatheme | appearance-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| mediatheme | appearance-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| mushaf | mushaf-open | route #/s/2 | 6x | 0 | 267 | 2167 |  / 1315 | ok |
| mushaf | mushaf-play | hook qa:play | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| mushaf | mushaf-tap-hide | tap  | 6x | 0 | None | 133 |  /  | ok |
| mushaf | mushaf-tap-show | tap  | 6x | 0 | 700 | 0 |  /  | ⚠ slow switch 700 ms |
| mushaf | player-away-goals | tap  | 6x | 1267 | 1267 | 1267 | 1452 / 1 | ⚠ slow first reaction 1267 ms; slow switch 1267 ms |
| mushaf | back-to-recitation | tap Back | 6x | 0 | 0 | 1033 | 7993 /  | ok |
| mushaf | media-play-with-character | hook qa:play | 6x | 0 | 8433 | 0 |  / 819 | ⚠ slow switch 8433 ms |
| offline | offline-cold-start | launch  | 6x | 0 | 0 | 5667 |  /  | ⚠ blank 128 frames, first at +67 ms |
| offline | offline-tab-goals | tap  | 6x | 0 | 2600 | 2833 | 874 / 183 | ⚠ blank 8 frames, first at +2333 ms; dark flash at +2333 ms; slow switch 2600 ms |
| offline | offline-tab-learn | tap  | 6x | 0 | 0 | 0 | 1036 / 1 | ok |
| offline | offline-tab-ranks | tap  | 6x | 0 | 0 | 0 | 989 / 2 | ok |
| offline | offline-tab-me | tap  | 6x | 1000 | 3833 | 5567 | 4338 / 1 | ⚠ slow first reaction 1000 ms; slow switch 3833 ms |
| offline | offline-tab-read | tap  | 6x | 0 | 0 | 900 | 2035 /  | ok |
| offline | offline-news | route #/news | 6x | 0 | 267 | 900 | 1059 / 581 | ⚠ blank 6 frames, first at +267 ms; dark flash at +267 ms |
| offline | offline-shop | hook sheet:shop | 6x | 0 | 300 | 1967 | 1873 / 534 | ok |
| offline | offline-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 367 |  /  | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 78px: 2:10 · Alafasy ▾
cut 78px: 2:11 · Alafasy ▾
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (14 in dumpsys vibrator_manager)

```
createTime: 12-24 08:50:41.821, startTime: 12-24 08:50:41.918, endTime: 12-24 08:50:42.045, durationMs: 223, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:53:43.360, startTime: 12-24 08:53:43.362, endTime: 12-24 08:53:43.477, durationMs: 118, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:53:43.620, startTime: 12-24 08:53:43.631, endTime: 12-24 08:53:43.732, durationMs: 112, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:53:44.677, startTime: 12-24 08:53:44.683, endTime: 12-24 08:53:44.783, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:55:23.433, startTime: 12-24 08:55:23.436, endTime: 12-24 08:55:23.540, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:55:23.966, startTime: 12-24 08:55:23.969, endTime: 12-24 08:55:24.070, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:55:24.910, startTime: 12-24 08:55:24.910, endTime: 12-24 08:55:25.012, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:55:25.855, startTime: 12-24 08:55:25.861, endTime: 12-24 08:55:25.978, durationMs: 124, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:55:27.703, startTime: 12-24 08:55:27.703, endTime: 12-24 08:55:27.808, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:55:28.137, startTime: 12-24 08:55:28.138, endTime: 12-24 08:55:28.242, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:57:02.942, startTime: 12-24 08:57:02.943, endTime: 12-24 08:57:03.044, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:57:05.369, startTime: 12-24 08:57:05.375, endTime: 12-24 08:57:05.475, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:57:14.597, startTime: 12-24 08:57:14.600, endTime: 12-24 08:57:14.702, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:57:15.143, startTime: 12-24 08:57:15.148, endTime: 12-24 08:57:15.250, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
