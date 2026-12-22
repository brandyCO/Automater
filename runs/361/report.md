# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (10)

- **boost bo-how**: slow switch 2000 ms
- **boost bo-how-close**: blank 5 frames, first at +0 ms; slow switch 1000 ms
- **boost bo-goals**: blank 9 frames, first at +0 ms
- **boost bo-stats**: blank 21 frames, first at +0 ms
- **boost bo-news**: slow switch 1833 ms
- **boost bo-on-ranks**: blank 12 frames, first at +2100 ms; slow switch 2500 ms
- **boost bo-on-ranks-idle**: nothing changed on screen
- **boost bo-on-course-chip**: FAIL, course path during the maghrib boost: no chip read
- **boost bo-on-path-idle**: nothing changed on screen
- **boost bo-on-mypath-chip**: FAIL, My path during the maghrib boost: no chip read

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| boost | bo-ranks | tap  | 6x | 0 | 267 | 2000 | 682 / 153 | ok |
| boost | bo-how | tap  | 6x | 0 | 2000 | 2333 | 5615 /  | ⚠ slow switch 2000 ms |
| boost | bo-how-close | key KEYCODE_BACK | 6x | 0 | 1000 | 1067 |  / 758 | ⚠ blank 5 frames, first at +0 ms; slow switch 1000 ms |
| boost | bo-ranks-again | tap  | 6x | 0 | 67 | 2067 | 596 / 61 | ok |
| boost | bo-ranks-top-again | tap  | 6x | None | None | 0 | 1041 / 1 | ok |
| boost | bo-ranks-fps-open | tap  | 6x | 0 | 0 | 0 | 1173 / 1 | ok |
| boost | bo-ranks-scroll | swipe  | 6x | 0 | None | 1367 | 6809 /  | ok |
| boost | bo-goals | tap  | 6x | 0 | 300 | 300 | 1873 / 1 | ⚠ blank 9 frames, first at +0 ms |
| boost | bo-goals-top | tap  | 6x | 0 | 0 | 0 | 1184 / 1 | ok |
| boost | bo-goals-fps-open | tap  | 6x | None | None | 0 | 1332 / 76 | ok |
| boost | bo-goals-scroll | swipe  | 6x | 0 | 400 | 3633 | 5392 /  | ok |
| boost | bo-stats | route #/me/stats | 6x | 0 | 0 | 1133 | 1743 / 846 | ⚠ blank 21 frames, first at +0 ms |
| boost | bo-news | route #/news | 6x | 0 | 1833 | 1833 | 1162 / 436 | ⚠ slow switch 1833 ms |
| boost | bo-path-off | route #/learn | 6x | 0 | 0 | 0 | 322 / 105 | ok |
| boost | bo-no-chip-outside | check | | | | | | ok: course path outside a boost: no chip |
| boost | bo-on-ranks | tap  | 6x | 0 | 2500 | 2500 | 681 / 55 | ⚠ blank 12 frames, first at +2100 ms; slow switch 2500 ms |
| boost | bo-on-ranks-idle | hook  | 6x | None | None | 0 | 2382 /  | ⚠ nothing changed on screen |
| boost | bo-on-ranks-scroll | swipe  | 6x | 0 | 433 | 3733 | 11654 /  | ok |
| boost | bo-on-goals | tap  | 6x | 0 | None | 0 | 1614 / 1 | ok |
| boost | bo-on-goals-scroll | swipe  | 6x | 0 | 167 | 4367 |  /  | ok |
| boost | bo-on-path | route #/learn | 6x | 0 | 0 | 0 | 2865 / 286 | ok |
| boost | bo-on-course-chip | check | | | | | | ⚠ FAIL: course path during the maghrib boost: no chip read |
| boost | bo-on-path-idle | hook  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| boost | bo-on-mypath | route #/learn | 6x | 0 | 0 | 0 | 752 / 57 | ok |
| boost | bo-on-mypath-chip | check | | | | | | ⚠ FAIL: My path during the maghrib boost: no chip read |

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
cut 110px: 25 نقطة لتتجاوز Yusuf Abdullah-Rahman · نحو 3 صفحات
cut 110px: Yusuf Abdullah-Rahman
cut 136px: Fatima Az-Zahra
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
stage page start: stage=true figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
