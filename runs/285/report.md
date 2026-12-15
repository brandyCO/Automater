# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (13)

- **recite rc-dark-open**: slow switch 6233 ms
- **recite rc-dark-skip3**: slow switch 1733 ms
- **recite rc-dark-card-good**: slow first reaction 1100 ms
- **recite rc-dark-page-tap**: nothing changed on screen
- **recite rc-dark-page48**: blank 16 frames, first at +267 ms; slow switch 4933 ms
- **recite rc-dark-open2-on**: FAIL, body.reciting false after the Recite tap at 887,597 (fixed place)
- **recite rc-light-page2**: blank 135 frames, first at +200 ms
- **recite rc-light-card-good**: slow first reaction 1067 ms
- **recite rc-light-card-next**: slow switch 1400 ms
- **recite rc-light-card2**: slow switch 1200 ms
- **recite rc-light-page-tap**: nothing changed on screen
- **recite rc-light-page48**: blank 16 frames, first at +3733 ms; slow switch 4733 ms
- **recite rc-light-open2-on**: FAIL, body.reciting false after the Recite tap at 887,597 (fixed place)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| recite | rc-dark-page2 | route #/s/2/1 | 6x | 0 | None | 2033 |  / 1021 | ok |
| recite | rc-dark-open | tap  | 6x | 0 | 6233 | 0 |  / 5074 | ⚠ slow switch 6233 ms |
| recite | rc-dark-open-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597 (fixed place) |
| recite | rc-dark-tabbar-away | check | | | | | | ok: tab bar while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":12,"drawAgo":26441,"pics":"bg 1080x198 ink | off 5/5 | on 5/5 of 5","hits":"-1,-1,-1,-1,-1","over":["ClearRoot@z21.0:1974-2160"]} |
| recite | rc-dark-say12 | hook  | 6x | 0 | None | 1100 |  /  | ok |
| recite | rc-dark-say12b | hook  | 6x | 0 | None | 1167 |  /  | ok |
| recite | rc-dark-skip3 | hook  | 6x | 0 | 1733 | 3033 |  / 650 | ⚠ slow switch 1733 ms |
| recite | rc-dark-say20 | hook  | 6x | 0 | None | 1600 |  /  | ok |
| recite | rc-dark-card-good | tap  | 6x | 1100 | None | 3033 |  /  | ⚠ slow first reaction 1100 ms |
| recite | rc-dark-onward-1 | hook  | 6x | 0 | None | 1700 |  /  | ok |
| recite | rc-dark-onward-2 | hook  | 6x | 0 | None | 1533 |  /  | ok |
| recite | rc-dark-onward-3 | hook  | 6x | 0 | None | 1567 |  /  | ok |
| recite | rc-dark-page-tap | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| recite | rc-dark-page-tap-tabbar-away | check | | | | | | ok: after a page tap while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":12,"drawAgo":295549,"pic |
| recite | rc-dark-hide | tap  | 6x | None | None | 0 |  /  | ok |
| recite | rc-dark-hide-say8 | hook  | 6x | 0 | None | 1267 |  /  | ok |
| recite | rc-dark-show | tap  | 6x | None | None | 0 |  /  | ok |
| recite | rc-dark-stop | tap  | 6x | 0 | 0 | 967 | 1952 / 995 | ok |
| recite | rc-dark-finish-continue-place | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| recite | rc-dark-finish-ends | check | | | | | | ok: Recite off after the finish page |
| recite | rc-dark-page48 | route #/s/2/282 | 6x | 0 | 4933 | 5033 |  / 2088 | ⚠ blank 16 frames, first at +267 ms; slow switch 4933 ms |
| recite | rc-dark-open2 | tap  | 6x | 0 | 367 | 367 |  /  | ok |
| recite | rc-dark-open2-2 | tap  | 6x | 0 | 300 | 300 |  /  | ok |
| recite | rc-dark-open2-on | check | | | | | | ⚠ FAIL: body.reciting false after the Recite tap at 887,597 (fixed place) |
| recite | rc-light-page2 | route #/s/2/1 | 6x | 0 | 200 | 4700 |  / 1140 | ⚠ blank 135 frames, first at +200 ms |
| recite | rc-light-open | tap  | 6x | 0 | 500 | 500 |  / 777 | ok |
| recite | rc-light-open-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597 (ocr) |
| recite | rc-light-tabbar-away | check | | | | | | ok: tab bar while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":36,"drawAgo":23224,"pics":"bg 1080x198 ink | off 5/5 | on 5/5 of 5","hits":"-1,-1,-1,-1,-1","over":["ClearRoot@z21.0:1974-2160"]} |
| recite | rc-light-say12 | hook  | 6x | 0 | None | 1133 |  /  | ok |
| recite | rc-light-say12b | hook  | 6x | 0 | None | 1267 |  /  | ok |
| recite | rc-light-skip3 | hook  | 6x | 0 | 367 | 1367 |  / 58 | ok |
| recite | rc-light-say20 | hook  | 6x | 0 | None | 2200 |  /  | ok |
| recite | rc-light-card-more | tap  | 6x | 0 | 0 | 1100 |  /  | ok |
| recite | rc-light-card-good | tap  | 6x | 1067 | None | 2800 |  /  | ⚠ slow first reaction 1067 ms |
| recite | rc-light-card-next | tap  | 6x | 0 | 1400 | 1400 |  /  | ⚠ slow switch 1400 ms |
| recite | rc-light-onward-1 | hook  | 6x | 0 | None | 1667 |  /  | ok |
| recite | rc-light-onward-2 | hook  | 6x | 0 | None | 1300 |  /  | ok |
| recite | rc-light-onward-3 | hook  | 6x | 0 | None | 1600 |  /  | ok |
| recite | rc-light-card2 | tap  | 6x | 0 | 1200 | 1667 |  /  | ⚠ slow switch 1200 ms |
| recite | rc-light-page-tap | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| recite | rc-light-page-tap-tabbar-away | check | | | | | | ok: after a page tap while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":36,"drawAgo":350692,"pic |
| recite | rc-light-hide | tap  | 6x | 0 | None | 0 |  /  | ok |
| recite | rc-light-hide-say8 | hook  | 6x | 0 | None | 833 |  /  | ok |
| recite | rc-light-show | tap  | 6x | None | None | 0 |  /  | ok |
| recite | rc-light-stop | tap  | 6x | 0 | 0 | 1067 | 2371 / 1067 | ok |
| recite | rc-light-finish-continue-place | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| recite | rc-light-finish-ends | check | | | | | | ok: Recite off after the finish page |
| recite | rc-light-page48 | route #/s/2/282 | 6x | 0 | 4733 | 5100 |  / 2189 | ⚠ blank 16 frames, first at +3733 ms; slow switch 4733 ms |
| recite | rc-light-open2 | tap  | 6x | 0 | 0 | 567 |  /  | ok |
| recite | rc-light-open2-2 | tap  | 6x | 0 | 0 | 333 |  /  | ok |
| recite | rc-light-open2-on | check | | | | | | ⚠ FAIL: body.reciting false after the Recite tap at 887,597 (fixed place) |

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
