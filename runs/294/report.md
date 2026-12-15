# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (14)

- **recite rc-dark-open**: slow switch 3800 ms
- **recite rc-dark-skip3**: slow switch 1100 ms
- **recite rc-dark-card-good**: slow first reaction 1067 ms
- **recite rc-dark-page-tap**: nothing changed on screen
- **recite rc-dark-page48**: blank 19 frames, first at +0 ms; slow switch 4033 ms
- **recite rc-dark-p48-end**: blank 12 frames, first at +0 ms; slow switch 900 ms
- **recite rc-light-page2**: blank 7 frames, first at +233 ms
- **recite rc-light-card-good**: slow first reaction 833 ms
- **recite rc-light-card-next**: slow switch 933 ms
- **recite rc-light-card2**: slow switch 667 ms
- **recite rc-light-page-tap**: nothing changed on screen
- **recite rc-light-hide**: slow first reaction 233 ms
- **recite rc-light-page48**: blank 18 frames, first at +0 ms; slow switch 4567 ms
- **recite rc-light-p48-end**: blank 13 frames, first at +0 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| recite | rc-dark-page2 | route #/s/2/1 | 12x | 0 | None | 2200 |  / 1152 | ok |
| recite | rc-dark-open | tap  | 12x | 0 | 3800 | 3800 |  / 3634 | ⚠ slow switch 3800 ms |
| recite | rc-dark-open-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597 (fixed place) |
| recite | rc-dark-tabbar-away | check | | | | | | ok: tab bar while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":14,"drawAgo":23954,"pics":"bg 1080x198 ink | off 5/5 | on 5/5 of 5","hits":"-1,-1,-1,-1,-1","over":["ClearRoot@z21.0:1974-2160"]} |
| recite | rc-dark-say12 | hook  | 12x | 0 | None | 333 |  /  | ok |
| recite | rc-dark-say12b | hook  | 12x | 0 | None | 967 |  /  | ok |
| recite | rc-dark-skip3 | hook  | 12x | 0 | 1100 | 2067 |  / 358 | ⚠ slow switch 1100 ms |
| recite | rc-dark-say20 | hook  | 12x | 0 | None | 1267 |  /  | ok |
| recite | rc-dark-card-good | tap  | 12x | 1067 | None | 2667 |  /  | ⚠ slow first reaction 1067 ms |
| recite | rc-dark-onward-1 | hook  | 12x | 0 | None | 1300 |  /  | ok |
| recite | rc-dark-onward-2 | hook  | 12x | 0 | None | 1267 |  /  | ok |
| recite | rc-dark-onward-3 | hook  | 12x | 0 | None | 1233 |  /  | ok |
| recite | rc-dark-page-tap | tap  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| recite | rc-dark-page-tap-tabbar-away | check | | | | | | ok: after a page tap while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":14,"drawAgo":468388,"pic |
| recite | rc-dark-hide | tap  | 12x | None | None | 0 |  /  | ok |
| recite | rc-dark-hide-say8 | hook  | 12x | 0 | None | 733 |  /  | ok |
| recite | rc-dark-show | tap  | 12x | None | None | 0 |  /  | ok |
| recite | rc-dark-stop | tap  | 12x | 0 | 0 | 2200 | 2842 / 1664 | ok |
| recite | rc-dark-finish-continue-place | tap  | 12x | 0 | None | 0 |  /  | ok |
| recite | rc-dark-finish-ends | check | | | | | | ok: Recite off after the finish page |
| recite | rc-dark-page48 | route #/s/2/282 | 12x | 0 | 4033 | 4133 |  / 1297 | ⚠ blank 19 frames, first at +0 ms; slow switch 4033 ms |
| recite | rc-dark-open2 | tap  | 12x | 0 | 333 | 867 |  / 767 | ok |
| recite | rc-dark-open2-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597.5 (ocr) |
| recite | rc-dark-p48-say6 | hook  | 12x | 0 | None | 333 |  /  | ok |
| recite | rc-dark-p48-gap-1 | hook  | 12x | 0 | None | 1067 |  /  | ok |
| recite | rc-dark-p48-gap-2 | hook  | 12x | 0 | None | 933 |  /  | ok |
| recite | rc-dark-p48-end | hook  | 12x | 0 | 900 | 2900 |  / 72 | ⚠ blank 12 frames, first at +0 ms; slow switch 900 ms |
| recite | rc-dark-slower-card | check | | | | | | ok: "Let's go slower" up |
| recite | rc-dark-android-back | key 4 | 12x | 0 | 0 | 2167 | 2895 / 1750 | ok |
| recite | rc-dark-back-ends | check | | | | | | ok: after Android back: reciting false, #/s/2/282, history.state {"kitPage":2}, focus mCurrentFocus=Window{1524878 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} |
| recite | rc-light-page2 | route #/s/2/1 | 12x | 0 | 0 | 4133 |  / 3097 | ⚠ blank 7 frames, first at +233 ms |
| recite | rc-light-open | tap  | 12x | 0 | 333 | 1367 |  / 840 | ok |
| recite | rc-light-open-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597 (ocr) |
| recite | rc-light-tabbar-away | check | | | | | | ok: tab bar while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":31,"drawAgo":20718,"pics":"bg 1080x198 ink | off 5/5 | on 5/5 of 5","hits":"-1,-1,-1,-1,-1","over":["ClearRoot@z21.0:1974-2160"]} |
| recite | rc-light-say12 | hook  | 12x | 0 | None | 467 |  /  | ok |
| recite | rc-light-say12b | hook  | 12x | 0 | None | 1000 |  /  | ok |
| recite | rc-light-skip3 | hook  | 12x | 0 | 333 | 1233 |  / 61 | ok |
| recite | rc-light-say20 | hook  | 12x | 0 | None | 1600 |  /  | ok |
| recite | rc-light-card-more | tap  | 12x | 0 | 0 | 667 |  /  | ok |
| recite | rc-light-card-good | tap  | 12x | 833 | None | 2800 |  /  | ⚠ slow first reaction 833 ms |
| recite | rc-light-card-next | tap  | 12x | 0 | 933 | 667 |  /  | ⚠ slow switch 933 ms |
| recite | rc-light-onward-1 | hook  | 12x | 0 | None | 1167 |  /  | ok |
| recite | rc-light-onward-2 | hook  | 12x | 0 | None | 1100 |  /  | ok |
| recite | rc-light-onward-3 | hook  | 12x | 0 | None | 1133 |  /  | ok |
| recite | rc-light-card2 | tap  | 12x | 0 | 667 | 900 |  /  | ⚠ slow switch 667 ms |
| recite | rc-light-page-tap | tap  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| recite | rc-light-page-tap-tabbar-away | check | | | | | | ok: after a page tap while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":31,"drawAgo":415154,"pic |
| recite | rc-light-hide | tap  | 12x | 233 | None | 0 |  /  | ⚠ slow first reaction 233 ms |
| recite | rc-light-hide-say8 | hook  | 12x | 0 | None | 733 |  /  | ok |
| recite | rc-light-show | tap  | 12x | None | None | 0 |  /  | ok |
| recite | rc-light-back-stop | key 4 | 12x | 0 | 0 | 2267 | 3151 / 463 | ok |
| recite | rc-light-back-after-turn | check | | | | | | ok: Android back after a page turn, no card up: reciting false, hash #/s/2/1 |
| recite | rc-light-finish-continue-place | tap  | 12x | 0 | None | 0 |  /  | ok |
| recite | rc-light-finish-ends | check | | | | | | ok: Recite off after the finish page |
| recite | rc-light-page48 | route #/s/2/282 | 12x | 0 | 4567 | 4633 |  / 2740 | ⚠ blank 18 frames, first at +0 ms; slow switch 4567 ms |
| recite | rc-light-open2 | tap  | 12x | 0 | 333 | 1167 |  / 961 | ok |
| recite | rc-light-open2-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597.5 (ocr) |
| recite | rc-light-p48-say6 | hook  | 12x | 0 | None | 200 |  /  | ok |
| recite | rc-light-p48-gap-1 | hook  | 12x | 0 | None | 867 |  /  | ok |
| recite | rc-light-p48-gap-2 | hook  | 12x | 0 | None | 1000 |  /  | ok |
| recite | rc-light-p48-end | hook  | 12x | 0 | 433 | 2100 |  / 1 | ⚠ blank 13 frames, first at +0 ms |
| recite | rc-light-slower-card | check | | | | | | ok: "Let's go slower" up |
| recite | rc-light-android-back | key 4 | 12x | 0 | 0 | 2533 | 3134 / 1083 | ok |
| recite | rc-light-back-ends | check | | | | | | ok: after Android back: reciting false, #/s/2/282, history.state {"kitPage":4}, focus mCurrentFocus=Window{1524878 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} |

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
