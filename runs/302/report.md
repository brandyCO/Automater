# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (16)

- **recite rc-dark-open**: slow switch 3433 ms
- **recite rc-dark-skip3**: slow switch 733 ms
- **recite rc-dark-card-good**: slow first reaction 1067 ms
- **recite rc-dark-page-tap**: nothing changed on screen
- **recite rc-dark-page48**: blank 7 frames, first at +167 ms; dark flash at +167 ms; slow switch 3100 ms
- **recite rc-dark-p48-say6**: slow switch 3967 ms
- **recite rc-dark-p48-end**: blank 9 frames, first at +0 ms
- **recite rc-light-page2**: blank 9 frames, first at +200 ms; slow switch 2167 ms
- **recite rc-light-card-good**: slow first reaction 633 ms
- **recite rc-light-card-next**: slow switch 900 ms
- **recite rc-light-card2**: slow switch 867 ms
- **recite rc-light-page-tap**: nothing changed on screen
- **recite rc-light-page48**: blank 10 frames, first at +2000 ms; slow switch 2733 ms
- **recite rc-light-p48-end**: blank 8 frames, first at +0 ms
- **recite rc-light-page2-again**: slow switch 1867 ms
- **recite rc-light-leave-to-ranks**: slow switch 1567 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| recite | rc-dark-page2 | route #/s/2/1 | 6x | 0 | None | 667 |  / 545 | ok |
| recite | rc-dark-open | tap  | 6x | 0 | 3433 | 3633 |  / 3199 | ⚠ slow switch 3433 ms |
| recite | rc-dark-open-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597 (fixed place) |
| recite | rc-dark-tabbar-away | check | | | | | | ok: tab bar while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":15,"drawAgo":20088,"pics":"bg 1080x198 ink | off 5/5 | on 5/5 of 5","hits":"-1,-1,-1,-1,-1","over":["ClearRoot@z21.0:1974-2160"]} |
| recite | rc-dark-say12 | hook  | 6x | 0 | None | 767 |  /  | ok |
| recite | rc-dark-say12b | hook  | 6x | 0 | None | 833 |  /  | ok |
| recite | rc-dark-skip3 | hook  | 6x | 0 | 733 | 1467 |  / 89 | ⚠ slow switch 733 ms |
| recite | rc-dark-say20 | hook  | 6x | 0 | None | 933 |  /  | ok |
| recite | rc-dark-card-good | tap  | 6x | 1067 | None | 3067 |  /  | ⚠ slow first reaction 1067 ms |
| recite | rc-dark-onward-1 | hook  | 6x | 0 | None | 1167 |  /  | ok |
| recite | rc-dark-onward-2 | hook  | 6x | 0 | None | 1033 |  /  | ok |
| recite | rc-dark-onward-3 | hook  | 6x | 0 | None | 1167 |  /  | ok |
| recite | rc-dark-page-tap | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| recite | rc-dark-page-tap-tabbar-away | check | | | | | | ok: after a page tap while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":15,"drawAgo":188626,"pic |
| recite | rc-dark-hide | tap  | 6x | None | None | 0 |  /  | ok |
| recite | rc-dark-hide-say8 | hook  | 6x | 0 | None | 500 |  /  | ok |
| recite | rc-dark-show | tap  | 6x | None | None | 0 |  /  | ok |
| recite | rc-dark-stop | tap  | 6x | 0 | 0 | 700 | 1575 / 870 | ok |
| recite | rc-dark-finish-continue-place | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| recite | rc-dark-finish-ends | check | | | | | | ok: Recite off after the finish page |
| recite | rc-dark-stays-on-page | check | | | | | | ok: after the finish page (recited 2:1 to 2:13, page 3): hash #/s/2/6 (want 2:6-16) |
| recite | rc-dark-page48 | route #/s/2/282 | 6x | 0 | 3100 | 3900 |  / 1884 | ⚠ blank 7 frames, first at +167 ms; dark flash at +167 ms; slow switch 3100 ms |
| recite | rc-dark-open2 | tap  | 6x | 0 | 267 | 1100 |  / 1056 | ok |
| recite | rc-dark-open2-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597.5 (ocr) |
| recite | rc-dark-p48-say6 | hook  | 6x | 0 | 3967 | 367 |  /  | ⚠ slow switch 3967 ms |
| recite | rc-dark-p48-gap-1 | hook  | 6x | 0 | None | 833 |  /  | ok |
| recite | rc-dark-p48-gap-2 | hook  | 6x | 0 | None | 733 |  /  | ok |
| recite | rc-dark-p48-end | hook  | 6x | 0 | 333 | 1567 |  / 36 | ⚠ blank 9 frames, first at +0 ms |
| recite | rc-dark-slower-card | check | | | | | | ok: "Let's go slower" up |
| recite | rc-dark-android-back | key 4 | 6x | 0 | 0 | 733 | 1503 / 263 | ok |
| recite | rc-dark-back-ends | check | | | | | | ok: after Android back: reciting false, #/s/2/283, history.state {"kitPage":2}, focus mCurrentFocus=Window{9c8e745 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} |
| recite | rc-dark-p48-continue-place | tap  | 6x | 0 | 0 | 200 |  /  | ok |
| recite | rc-dark-p48-stays-on-page | check | | | | | | ok: after back + finish (recited 2:282 to 2:284, page 49): hash #/s/2/283 (want 2:283-286) |
| recite | rc-light-page2 | route #/s/2/1 | 6x | 0 | 2167 | 2233 |  / 154 | ⚠ blank 9 frames, first at +200 ms; slow switch 2167 ms |
| recite | rc-light-open | tap  | 6x | 0 | 267 | 567 |  / 603 | ok |
| recite | rc-light-open-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597 (ocr) |
| recite | rc-light-tabbar-away | check | | | | | | ok: tab bar while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":37,"drawAgo":16949,"pics":"bg 1080x198 ink | off 5/5 | on 5/5 of 5","hits":"-1,-1,-1,-1,-1","over":["ClearRoot@z21.0:1974-2160"]} |
| recite | rc-light-say12 | hook  | 6x | 0 | None | 600 |  /  | ok |
| recite | rc-light-say12b | hook  | 6x | 0 | None | 800 |  /  | ok |
| recite | rc-light-skip3 | hook  | 6x | 0 | 167 | 900 |  / 34 | ok |
| recite | rc-light-say20 | hook  | 6x | 0 | None | 1300 |  /  | ok |
| recite | rc-light-card-more | tap  | 6x | 0 | 0 | 333 |  /  | ok |
| recite | rc-light-card-good | tap  | 6x | 633 | None | 2600 |  /  | ⚠ slow first reaction 633 ms |
| recite | rc-light-card-next | tap  | 6x | 0 | 900 | 900 |  /  | ⚠ slow switch 900 ms |
| recite | rc-light-onward-1 | hook  | 6x | 0 | None | 900 |  /  | ok |
| recite | rc-light-onward-2 | hook  | 6x | 0 | None | 1033 |  /  | ok |
| recite | rc-light-onward-3 | hook  | 6x | 0 | None | 967 |  /  | ok |
| recite | rc-light-card2 | tap  | 6x | 0 | 867 | 1100 |  /  | ⚠ slow switch 867 ms |
| recite | rc-light-page-tap | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| recite | rc-light-page-tap-tabbar-away | check | | | | | | ok: after a page tap while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":37,"drawAgo":234612,"pic |
| recite | rc-light-hide | tap  | 6x | 0 | None | 0 |  /  | ok |
| recite | rc-light-hide-say8 | hook  | 6x | 0 | None | 633 |  /  | ok |
| recite | rc-light-show | tap  | 6x | None | None | 0 |  /  | ok |
| recite | rc-light-back-stop | key 4 | 6x | 0 | 0 | 667 | 1451 / 58 | ok |
| recite | rc-light-back-after-turn | check | | | | | | ok: Android back after a page turn, no card up: reciting false, hash #/s/2/6 |
| recite | rc-light-finish-continue-place | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| recite | rc-light-finish-ends | check | | | | | | ok: Recite off after the finish page |
| recite | rc-light-stays-on-page | check | | | | | | ok: after the finish page (recited 2:1 to 2:13, page 3): hash #/s/2/6 (want 2:6-16) |
| recite | rc-light-page48 | route #/s/2/282 | 6x | 0 | 2733 | 3600 |  / 1020 | ⚠ blank 10 frames, first at +2000 ms; slow switch 2733 ms |
| recite | rc-light-open2 | tap  | 6x | 0 | 267 | 700 |  / 528 | ok |
| recite | rc-light-open2-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597.5 (ocr) |
| recite | rc-light-p48-say6 | hook  | 6x | 0 | None | 300 |  /  | ok |
| recite | rc-light-p48-gap-1 | hook  | 6x | 0 | None | 967 |  /  | ok |
| recite | rc-light-p48-gap-2 | hook  | 6x | 0 | None | 900 |  /  | ok |
| recite | rc-light-p48-end | hook  | 6x | 0 | 333 | 1500 |  / 62 | ⚠ blank 8 frames, first at +0 ms |
| recite | rc-light-slower-card | check | | | | | | ok: "Let's go slower" up |
| recite | rc-light-android-back | key 4 | 6x | 0 | 0 | 900 | 1469 / 338 | ok |
| recite | rc-light-back-ends | check | | | | | | ok: after Android back: reciting false, #/s/2/283, history.state {"kitPage":4}, focus mCurrentFocus=Window{9c8e745 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} |
| recite | rc-light-p48-continue-place | tap  | 6x | 0 | 0 | 267 |  /  | ok |
| recite | rc-light-p48-stays-on-page | check | | | | | | ok: after back + finish (recited 2:282 to 2:284, page 49): hash #/s/2/283 (want 2:283-286) |
| recite | rc-light-page2-again | route #/s/2/1 | 6x | 0 | 1867 | 1933 |  / 161 | ⚠ slow switch 1867 ms |
| recite | rc-light-open3 | tap  | 6x | 0 | 33 | 700 |  / 447 | ok |
| recite | rc-light-open3-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597 (ocr) |
| recite | rc-light-open3-say12 | hook  | 6x | 0 | None | 267 |  /  | ok |
| recite | rc-light-leave-to-ranks | route #/ranks | 6x | 0 | 1567 | 1933 | 1031 / 467 | ⚠ slow switch 1567 ms |
| recite | rc-light-leave-by-tab | check | | | | | | ok: route to #/ranks while reciting: reciting false, hash #/ranks, 3 s later #/ranks |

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
cut 166px: Listening… recite from anywhere on the page
cut 166px: Paused. Tap the microphone to go on.
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
