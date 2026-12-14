# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (6)

- **mushaf mushaf-tap-show**: slow switch 800 ms
- mushaf back-to-recitation: could not find ['recitation', 'Back', 'Return', 'page'] on screen
- **mushaf media-play-with-character**: slow switch 1333 ms
- **offline offline-cold-start**: blank 170 frames, first at +0 ms
- **offline offline-tab-goals**: blank 8 frames, first at +2200 ms; dark flash at +2200 ms; slow switch 2133 ms
- **offline offline-news**: blank 9 frames, first at +1067 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| reader | reader-no-moment-while-tapping | check | | | | | | ok: a reward moment played during the taps: ......... |
| reader | reader-bars-together | check | | | | | | ok: first tap toggles both: true; per shot top/bottom: AA BB AA AA BB BB BB AA BB |
| reader | reader-bars-together-playing | check | | | | | | ok: listening: first tap toggles both: true; per shot top/bottom: AA BB AA BB AA |
| mushaf | mushaf-open | route #/s/2 | 6x | 0 | 433 | 3200 |  / 856 | ok |
| mushaf | mushaf-play | hook qa:play | 6x | 0 | 67 | 67 |  /  | ok |
| mushaf | mushaf-tap-hide | tap  | 6x | 0 | None | 233 |  /  | ok |
| mushaf | mushaf-tap-show | tap  | 6x | 0 | 800 | 167 |  /  | ⚠ slow switch 800 ms |
| mushaf | player-away-goals | tap  | 6x | 0 | 0 | 267 | 1396 / 454 | ok |
| mushaf | back-to-recitation | not found on screen: recitation, Back, Return, page | | | | | | ⚠ |
| mushaf | media-play-with-character | hook qa:play | 6x | 0 | 1333 | 1333 |  / 1557 | ⚠ slow switch 1333 ms |
| offline | offline-cold-start | launch  | 6x | 0 | 0 | 5667 |  /  | ⚠ blank 170 frames, first at +0 ms |
| offline | offline-tab-goals | tap  | 6x | 0 | 2133 | 2867 | 1172 / 171 | ⚠ blank 8 frames, first at +2200 ms; dark flash at +2200 ms; slow switch 2133 ms |
| offline | offline-tab-learn | tap  | 6x | None | None | 0 | 10710 / 535 | ok |
| offline | offline-tab-ranks | tap  | 6x | None | None | 0 | 1557 / 1 | ok |
| offline | offline-tab-me | tap  | 6x | 0 | 0 | 0 | 4276 / 114 | ok |
| offline | offline-tab-read | tap  | 6x | None | None | 0 | 19528 /  | ok |
| offline | offline-news | route #/news | 6x | 0 | None | 1933 | 1108 / 319 | ⚠ blank 9 frames, first at +1067 ms |
| offline | offline-shop | hook sheet:shop | 6x | 0 | 433 | 767 | 1535 / 667 | ok |
| offline | offline-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 500 |  /  | ok |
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
cut 184px: The Forty Hadith of An-Nawawi · Part 1
cut 32px: Al-Baqara
cut 32px: Al-Baqara · 2:1
cut 32px: Al-Baqara · 2:2
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:6
cut 32px: Al-Baqara · 2:7
cut 32px: Al-Baqara · 2:8
cut 32px: Alafasy ▾
cut 78px: Al-Baqara · 2:1
cut 78px: Al-Baqara · 2:1 · loading…
cut 78px: Al-Baqara · 2:2
cut 78px: Al-Baqara · 2:3
cut 78px: Al-Baqara · 2:4
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (4 in dumpsys vibrator_manager)

```
createTime: 12-14 07:44:09.552, startTime: 12-14 07:44:09.594, endTime: 12-14 07:44:10.028, durationMs: 476, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:44:10.298, startTime: 12-14 07:44:10.298, endTime: 12-14 07:44:10.399, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:44:11.204, startTime: 12-14 07:44:11.204, endTime: 12-14 07:44:11.313, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:44:18.468, startTime: 12-14 07:44:18.469, endTime: 12-14 07:44:18.570, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
