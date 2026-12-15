# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (16)

- **recite rc-dark-open**: slow first reaction 767 ms; slow switch 4400 ms
- **recite rc-dark-skip3**: slow switch 833 ms
- **recite rc-dark-card-good**: slow first reaction 900 ms
- **recite rc-dark-page-tap**: nothing changed on screen
- **recite rc-dark-page48**: blank 12 frames, first at +0 ms; slow switch 3233 ms
- **recite rc-dark-open2**: slow first reaction 767 ms; slow switch 1200 ms
- **recite rc-dark-p48-say6**: slow switch 2767 ms
- **recite rc-dark-p48-end**: blank 14 frames, first at +0 ms
- **recite rc-light-page2**: blank 8 frames, first at +367 ms
- **recite rc-light-card-good**: slow first reaction 1033 ms
- **recite rc-light-card-next**: slow switch 1200 ms
- **recite rc-light-card2**: slow switch 867 ms
- **recite rc-light-page-tap**: nothing changed on screen
- **recite rc-light-hide**: slow first reaction 333 ms
- **recite rc-light-page48**: blank 12 frames, first at +0 ms; slow switch 2600 ms
- **recite rc-light-p48-end**: blank 9 frames, first at +0 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| recite | rc-dark-page2 | route #/s/2/1 | 6x | 0 | None | 1067 |  / 660 | ok |
| recite | rc-dark-open | tap  | 6x | 767 | 4400 | 4400 |  / 3206 | ⚠ slow first reaction 767 ms; slow switch 4400 ms |
| recite | rc-dark-open-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597 (fixed place) |
| recite | rc-dark-tabbar-away | check | | | | | | ok: tab bar while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":13,"drawAgo":23751,"pics":"bg 1080x198 ink | off 5/5 | on 5/5 of 5","hits":"-1,-1,-1,-1,-1","over":["ClearRoot@z21.0:1974-2160"]} |
| recite | rc-dark-say12 | hook  | 6x | 0 | None | 867 |  /  | ok |
| recite | rc-dark-say12b | hook  | 6x | 0 | None | 1033 |  /  | ok |
| recite | rc-dark-skip3 | hook  | 6x | 0 | 833 | 1833 |  / 151 | ⚠ slow switch 833 ms |
| recite | rc-dark-say20 | hook  | 6x | 0 | None | 1367 |  /  | ok |
| recite | rc-dark-card-good | tap  | 6x | 900 | None | 3000 |  /  | ⚠ slow first reaction 900 ms |
| recite | rc-dark-onward-1 | hook  | 6x | 0 | None | 1167 |  /  | ok |
| recite | rc-dark-onward-2 | hook  | 6x | 0 | None | 1233 |  /  | ok |
| recite | rc-dark-onward-3 | hook  | 6x | 0 | None | 1067 |  /  | ok |
| recite | rc-dark-page-tap | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| recite | rc-dark-page-tap-tabbar-away | check | | | | | | ok: after a page tap while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":13,"drawAgo":384685,"pic |
| recite | rc-dark-hide | tap  | 6x | None | None | 0 |  /  | ok |
| recite | rc-dark-hide-say8 | hook  | 6x | 0 | None | 867 |  /  | ok |
| recite | rc-dark-show | tap  | 6x | None | None | 0 |  /  | ok |
| recite | rc-dark-stop | tap  | 6x | 0 | 100 | 1933 | 2548 / 1609 | ok |
| recite | rc-dark-finish-continue-place | tap  | 6x | 0 | None | 0 |  /  | ok |
| recite | rc-dark-finish-ends | check | | | | | | ok: Recite off after the finish page |
| recite | rc-dark-page48 | route #/s/2/282 | 6x | 0 | 3233 | 3967 |  / 1448 | ⚠ blank 12 frames, first at +0 ms; slow switch 3233 ms |
| recite | rc-dark-open2 | tap  | 6x | 767 | 1200 | 1667 |  / 799 | ⚠ slow first reaction 767 ms; slow switch 1200 ms |
| recite | rc-dark-open2-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597.5 (ocr) |
| recite | rc-dark-p48-say6 | hook  | 6x | 0 | 2767 | 400 |  /  | ⚠ slow switch 2767 ms |
| recite | rc-dark-p48-gap-1 | hook  | 6x | 0 | None | 967 |  /  | ok |
| recite | rc-dark-p48-gap-2 | hook  | 6x | 0 | None | 900 |  /  | ok |
| recite | rc-dark-p48-end | hook  | 6x | 0 | 467 | 2033 |  / 75 | ⚠ blank 14 frames, first at +0 ms |
| recite | rc-dark-slower-card | check | | | | | | ok: "Let's go slower" up |
| recite | rc-dark-android-back | key 4 | 6x | 0 | 0 | 1733 | 2197 / 575 | ok |
| recite | rc-dark-back-ends | check | | | | | | ok: after Android back: reciting false, #/s/2/282, history.state {"kitPage":2}, focus mCurrentFocus=Window{a6ce670 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} |
| recite | rc-light-page2 | route #/s/2/1 | 6x | 0 | 0 | 2533 |  / 141 | ⚠ blank 8 frames, first at +367 ms |
| recite | rc-light-open | tap  | 6x | 0 | 67 | 700 |  / 658 | ok |
| recite | rc-light-open-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597 (ocr) |
| recite | rc-light-tabbar-away | check | | | | | | ok: tab bar while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":30,"drawAgo":20895,"pics":"bg 1080x198 ink | off 5/5 | on 5/5 of 5","hits":"-1,-1,-1,-1,-1","over":["ClearRoot@z21.0:1974-2160"]} |
| recite | rc-light-say12 | hook  | 6x | 0 | None | 767 |  /  | ok |
| recite | rc-light-say12b | hook  | 6x | 0 | None | 1033 |  /  | ok |
| recite | rc-light-skip3 | hook  | 6x | 0 | 267 | 933 |  / 36 | ok |
| recite | rc-light-say20 | hook  | 6x | 0 | None | 1600 |  /  | ok |
| recite | rc-light-card-more | tap  | 6x | 0 | 0 | 600 |  /  | ok |
| recite | rc-light-card-good | tap  | 6x | 1033 | None | 3167 |  /  | ⚠ slow first reaction 1033 ms |
| recite | rc-light-card-next | tap  | 6x | 0 | 1200 | 1200 |  /  | ⚠ slow switch 1200 ms |
| recite | rc-light-onward-1 | hook  | 6x | 0 | None | 1000 |  /  | ok |
| recite | rc-light-onward-2 | hook  | 6x | 0 | None | 1200 |  /  | ok |
| recite | rc-light-onward-3 | hook  | 6x | 0 | None | 1200 |  /  | ok |
| recite | rc-light-card2 | tap  | 6x | 0 | 867 | 1167 |  /  | ⚠ slow switch 867 ms |
| recite | rc-light-page-tap | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| recite | rc-light-page-tap-tabbar-away | check | | | | | | ok: after a page tap while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":30,"drawAgo":372947,"pic |
| recite | rc-light-hide | tap  | 6x | 333 | None | 0 |  /  | ⚠ slow first reaction 333 ms |
| recite | rc-light-hide-say8 | hook  | 6x | 0 | None | 800 |  /  | ok |
| recite | rc-light-show | tap  | 6x | None | None | 0 |  /  | ok |
| recite | rc-light-back-stop | key 4 | 6x | 0 | 0 | 1767 | 2467 / 1184 | ok |
| recite | rc-light-back-after-turn | check | | | | | | ok: Android back after a page turn, no card up: reciting false, hash #/s/2/1 |
| recite | rc-light-finish-continue-place | tap  | 6x | 0 | None | 0 |  /  | ok |
| recite | rc-light-finish-ends | check | | | | | | ok: Recite off after the finish page |
| recite | rc-light-page48 | route #/s/2/282 | 6x | 0 | 2600 | 3333 |  / 1486 | ⚠ blank 12 frames, first at +0 ms; slow switch 2600 ms |
| recite | rc-light-open2 | tap  | 6x | 0 | 267 | 833 |  / 620 | ok |
| recite | rc-light-open2-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597.5 (ocr) |
| recite | rc-light-p48-say6 | hook  | 6x | 0 | None | 300 |  /  | ok |
| recite | rc-light-p48-gap-1 | hook  | 6x | 0 | None | 900 |  /  | ok |
| recite | rc-light-p48-gap-2 | hook  | 6x | 0 | None | 1067 |  /  | ok |
| recite | rc-light-p48-end | hook  | 6x | 0 | 300 | 2100 |  / 1 | ⚠ blank 9 frames, first at +0 ms |
| recite | rc-light-slower-card | check | | | | | | ok: "Let's go slower" up |
| recite | rc-light-android-back | key 4 | 6x | 0 | 0 | 1367 | 1980 / 394 | ok |
| recite | rc-light-back-ends | check | | | | | | ok: after Android back: reciting false, #/s/2/282, history.state {"kitPage":4}, focus mCurrentFocus=Window{a6ce670 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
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
