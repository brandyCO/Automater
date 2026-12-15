# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (15)

- **recite rc-dark-open**: slow switch 4933 ms
- **recite rc-dark-skip3**: slow switch 1433 ms
- **recite rc-dark-card-good**: slow first reaction 900 ms
- **recite rc-dark-page-tap**: nothing changed on screen
- **recite rc-dark-page48**: blank 17 frames, first at +200 ms; slow switch 6700 ms
- **recite rc-dark-open2**: slow switch 533 ms
- **recite rc-dark-open2-on**: FAIL, body.reciting false after the Recite tap at 887,597 (fixed place)
- **recite rc-light-page2**: blank 68 frames, first at +233 ms
- **recite rc-light-card-good**: slow first reaction 1100 ms
- **recite rc-light-card-next**: slow switch 1200 ms
- **recite rc-light-card2**: slow switch 1133 ms
- **recite rc-light-page-tap**: nothing changed on screen
- **recite rc-light-hide**: slow first reaction 233 ms
- **recite rc-light-page48**: blank 11 frames, first at +2167 ms; slow switch 5667 ms
- **recite rc-light-open2-on**: FAIL, body.reciting false after the Recite tap at 887,597 (fixed place)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| recite | rc-dark-page2 | route #/s/2/1 | 12x | 0 | None | 3367 |  / 1185 | ok |
| recite | rc-dark-open | tap  | 12x | 0 | 4933 | 5200 |  / 4624 | ⚠ slow switch 4933 ms |
| recite | rc-dark-open-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597 (fixed place) |
| recite | rc-dark-tabbar-away | check | | | | | | ok: tab bar while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":15,"drawAgo":16259,"pics":"bg 1080x198 ink | off 5/5 | on 5/5 of 5","hits":"-1,-1,-1,-1,-1","over":["ClearRoot@z21.0:1974-2160"]} |
| recite | rc-dark-say12 | hook  | 12x | 0 | None | 267 |  /  | ok |
| recite | rc-dark-say12b | hook  | 12x | 0 | None | 833 |  /  | ok |
| recite | rc-dark-skip3 | hook  | 12x | 0 | 1433 | 2700 |  / 594 | ⚠ slow switch 1433 ms |
| recite | rc-dark-say20 | hook  | 12x | 0 | None | 1167 |  /  | ok |
| recite | rc-dark-card-good | tap  | 12x | 900 | None | 2867 |  /  | ⚠ slow first reaction 900 ms |
| recite | rc-dark-onward-1 | hook  | 12x | 0 | None | 1067 |  /  | ok |
| recite | rc-dark-onward-2 | hook  | 12x | 0 | None | 1133 |  /  | ok |
| recite | rc-dark-onward-3 | hook  | 12x | 0 | None | 1000 |  /  | ok |
| recite | rc-dark-page-tap | tap  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| recite | rc-dark-page-tap-tabbar-away | check | | | | | | ok: after a page tap while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":15,"drawAgo":208127,"pic |
| recite | rc-dark-hide | tap  | 12x | None | None | 0 |  /  | ok |
| recite | rc-dark-hide-say8 | hook  | 12x | 0 | None | 900 |  /  | ok |
| recite | rc-dark-show | tap  | 12x | None | None | 0 |  /  | ok |
| recite | rc-dark-stop | tap  | 12x | 0 | 0 | 567 | 1732 / 516 | ok |
| recite | rc-dark-finish-continue-place | tap  | 12x | 0 | 0 | 0 |  /  | ok |
| recite | rc-dark-finish-ends | check | | | | | | ok: Recite off after the finish page |
| recite | rc-dark-page48 | route #/s/2/282 | 12x | 0 | 6700 | 767 |  / 3705 | ⚠ blank 17 frames, first at +200 ms; slow switch 6700 ms |
| recite | rc-dark-open2 | tap  | 12x | 0 | 533 | 533 |  /  | ⚠ slow switch 533 ms |
| recite | rc-dark-open2-2 | tap  | 12x | 0 | 300 | 300 |  /  | ok |
| recite | rc-dark-open2-on | check | | | | | | ⚠ FAIL: body.reciting false after the Recite tap at 887,597 (fixed place) |
| recite | rc-light-page2 | route #/s/2/1 | 12x | 0 | 233 | 3733 |  / 1318 | ⚠ blank 68 frames, first at +233 ms |
| recite | rc-light-open | tap  | 12x | 0 | 367 | 1133 |  / 915 | ok |
| recite | rc-light-open-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597 (ocr) |
| recite | rc-light-tabbar-away | check | | | | | | ok: tab bar while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":46,"drawAgo":19580,"pics":"bg 1080x198 ink | off 5/5 | on 5/5 of 5","hits":"-1,-1,-1,-1,-1","over":["ClearRoot@z21.0:1974-2160"]} |
| recite | rc-light-say12 | hook  | 12x | 0 | None | 667 |  /  | ok |
| recite | rc-light-say12b | hook  | 12x | 0 | None | 1000 |  /  | ok |
| recite | rc-light-skip3 | hook  | 12x | 0 | 433 | 1167 |  / 20 | ok |
| recite | rc-light-say20 | hook  | 12x | 0 | None | 1333 |  /  | ok |
| recite | rc-light-card-more | tap  | 12x | 0 | 0 | 733 |  /  | ok |
| recite | rc-light-card-good | tap  | 12x | 1100 | None | 2733 |  /  | ⚠ slow first reaction 1100 ms |
| recite | rc-light-card-next | tap  | 12x | 0 | 1200 | 1200 |  /  | ⚠ slow switch 1200 ms |
| recite | rc-light-onward-1 | hook  | 12x | 0 | None | 1033 |  /  | ok |
| recite | rc-light-onward-2 | hook  | 12x | 0 | None | 1000 |  /  | ok |
| recite | rc-light-onward-3 | hook  | 12x | 0 | None | 967 |  /  | ok |
| recite | rc-light-card2 | tap  | 12x | 0 | 1133 | 1500 |  /  | ⚠ slow switch 1133 ms |
| recite | rc-light-page-tap | tap  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| recite | rc-light-page-tap-tabbar-away | check | | | | | | ok: after a page tap while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":46,"drawAgo":267156,"pic |
| recite | rc-light-hide | tap  | 12x | 233 | None | 0 |  /  | ⚠ slow first reaction 233 ms |
| recite | rc-light-hide-say8 | hook  | 12x | 0 | None | 467 |  /  | ok |
| recite | rc-light-show | tap  | 12x | None | None | 0 |  /  | ok |
| recite | rc-light-stop | tap  | 12x | 0 | 133 | 867 | 1270 / 704 | ok |
| recite | rc-light-finish-continue-place | tap  | 12x | 0 | 0 | 0 |  /  | ok |
| recite | rc-light-finish-ends | check | | | | | | ok: Recite off after the finish page |
| recite | rc-light-page48 | route #/s/2/282 | 12x | 0 | 5667 | 5767 |  / 1818 | ⚠ blank 11 frames, first at +2167 ms; slow switch 5667 ms |
| recite | rc-light-open2 | tap  | 12x | 0 | 0 | 467 |  /  | ok |
| recite | rc-light-open2-2 | tap  | 12x | 0 | 0 | 467 |  /  | ok |
| recite | rc-light-open2-on | check | | | | | | ⚠ FAIL: body.reciting false after the Recite tap at 887,597 (fixed place) |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
recite/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
recite/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
recite/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
recite/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 166px: Listening… recite from anywhere on the page
cut 166px: Paused. Tap the microphone to go on.
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
