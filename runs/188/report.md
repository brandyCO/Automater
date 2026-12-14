# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (15)

- **x12 x12-cold-start**: blank 281 frames, first at +233 ms
- **x12 x12-tab-goals**: blank 13 frames, first at +2433 ms; slow switch 2333 ms
- **x12 x12-tab-me**: slow first reaction 933 ms
- **x12 x12-tab-read**: slow first reaction 5400 ms
- **lite lite-cold-start**: blank 63 frames, first at +100 ms
- **lite lite-tab-goals**: slow switch 2233 ms
- **lite lite-tab-read**: slow first reaction 1033 ms
- **lite lite-path**: slow switch 1800 ms
- **lite lite-chest**: slow switch 867 ms
- **lite lite-chest-tap**: slow first reaction 1200 ms
- **arabic ar-news**: blank 6 frames, first at +2000 ms; dark flash at +2000 ms; slow switch 2000 ms
- **arabic ar-notifications**: blank 32 frames, first at +1100 ms; slow switch 1100 ms
- **arabic ar-read**: blank 9 frames, first at +333 ms; slow switch 967 ms
- **arabic ar-room**: blank 19 frames, first at +0 ms
- **arabic ar-wardrobe**: blank 31 frames, first at +167 ms; slow switch 1200 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| x12 | x12-cold-start | launch  | 12x | 0 | 0 | 233 |  /  | ⚠ blank 281 frames, first at +233 ms |
| x12 | x12-tab-goals | tap  | 12x | 0 | 2333 | 3300 | 1470 / 443 | ⚠ blank 13 frames, first at +2433 ms; slow switch 2333 ms |
| x12 | x12-tab-learn | tap  | 12x | None | None | 0 | 2017 / 296 | ok |
| x12 | x12-tab-ranks | tap  | 12x | 0 | 0 | 0 | 1214 / 1 | ok |
| x12 | x12-tab-me | tap  | 12x | 933 | None | 0 | 4997 / 1 | ⚠ slow first reaction 933 ms |
| x12 | x12-tab-read | tap  | 12x | 5400 | None | 5467 |  / 3945 | ⚠ slow first reaction 5400 ms |
| x12 | x12-shop | hook sheet:shop | 12x | 0 | 300 | 900 | 3594 / 1808 | ok |
| x12 | x12-shop-back | tap  | 12x | 0 | 0 | 367 |  /  | ok |
| lite | lite-cold-start | launch  | 6x | 0 | 0 | 5800 |  /  | ⚠ blank 63 frames, first at +100 ms |
| lite | lite-tab-goals | tap  | 6x | 0 | 2233 | 3033 | 840 / 144 | ⚠ slow switch 2233 ms |
| lite | lite-tab-learn | tap  | 6x | 0 | 0 | 0 | 1526 / 138 | ok |
| lite | lite-tab-ranks | tap  | 6x | None | None | 0 | 2021 / 147 | ok |
| lite | lite-tab-me | tap  | 6x | 0 | 0 | 667 | 1429 / 1 | ok |
| lite | lite-tab-read | tap  | 6x | 1033 | None | 1133 |  / 785 | ⚠ slow first reaction 1033 ms |
| lite | lite-path | tap  | 6x | 0 | 1800 | 2233 | 880 / 87 | ⚠ slow switch 1800 ms |
| lite | lite-path-scroll | swipe  | 6x | 0 | None | 5367 | 12901 /  | ok |
| lite | lite-chest | hook moment:chest | 6x | 0 | 867 | 3700 |  / 2426 | ⚠ slow switch 867 ms |
| lite | lite-chest-tap | tap  | 6x | 1200 | None | 3733 |  /  | ⚠ slow first reaction 1200 ms |
| arabic | ar-goals | route #/goals | 6x | 0 | 0 | 700 | 1282 / 245 | ok |
| arabic | ar-learn | route #/learn | 6x | 0 | 0 | 0 | 885 / 217 | ok |
| arabic | ar-ranks | route #/ranks | 6x | 0 | 0 | 0 | 1969 / 738 | ok |
| arabic | ar-me | route #/me | 6x | 0 | 0 | 3067 | 1751 / 163 | ok |
| arabic | ar-news | route #/news | 6x | 0 | 2000 | 2900 | 2137 / 776 | ⚠ blank 6 frames, first at +2000 ms; dark flash at +2000 ms; slow switch 2000 ms |
| arabic | ar-notifications | route #/notifications | 6x | 0 | 1100 | 2500 | 2661 / 2310 | ⚠ blank 32 frames, first at +1100 ms; slow switch 1100 ms |
| arabic | ar-read | route #/s/2 | 6x | 0 | 967 | 3067 |  / 1239 | ⚠ blank 9 frames, first at +333 ms; slow switch 967 ms |
| arabic | ar-room | route #/me/room | 6x | 0 | None | 0 | 527 / 136 | ⚠ blank 19 frames, first at +0 ms |
| arabic | ar-wardrobe | route #/me/wardrobe | 6x | 0 | 1200 | 1500 | 1079 / 410 | ⚠ blank 31 frames, first at +167 ms; slow switch 1200 ms |
| arabic | ar-shop | hook sheet:shop | 6x | 0 | 433 | 2433 | 2953 / 620 | ok |
| arabic | ar-note | hook qa:toast | 6x | 0 | 300 | 867 |  /  | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
arabic/lite-chest-tap: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: 25 خبرة لتتجاوز Yusuf Abdullah-Rahman · نحو 3 صفحات
cut 110px: Yusuf Abdullah-Rahman
cut 136px: Fatima Az-Zahra
cut 184px: The Forty Hadith of An-Nawawi · Part 1
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (4 in dumpsys vibrator_manager)

```
createTime: 12-14 07:21:01.154, startTime: 12-14 07:21:01.169, endTime: 12-14 07:21:01.311, durationMs: 157, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:23:15.035, startTime: 12-14 07:23:15.038, endTime: 12-14 07:23:15.140, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:23:15.362, startTime: 12-14 07:23:15.363, endTime: 12-14 07:23:15.464, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:23:15.702, startTime: 12-14 07:23:15.703, endTime: 12-14 07:23:15.805, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
