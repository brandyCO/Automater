# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (15)

- **recite rc-dark-open**: slow first reaction 1333 ms; slow switch 7233 ms
- **recite rc-dark-skip3**: slow switch 1367 ms
- **recite rc-dark-card-good**: slow first reaction 1400 ms
- **recite rc-dark-page-tap**: nothing changed on screen
- **recite rc-dark-page48**: blank 35 frames, first at +267 ms; slow switch 7367 ms
- **recite rc-dark-p48-end**: blank 10 frames, first at +0 ms; slow switch 800 ms
- **recite rc-light-page2**: blank 111 frames, first at +200 ms
- **recite rc-light-card-good**: slow first reaction 1567 ms
- **recite rc-light-card-next**: slow switch 1367 ms
- **recite rc-light-card2**: slow switch 733 ms
- **recite rc-light-page-tap**: nothing changed on screen
- **recite rc-light-page48**: slow switch 5033 ms
- **recite rc-light-p48-end**: blank 16 frames, first at +0 ms; slow switch 633 ms
- **recite rc-light-page2-again**: blank 13 frames, first at +3200 ms
- **recite rc-light-leave-to-ranks**: slow switch 2033 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| recite | rc-dark-page2 | route #/s/2/1 | 6x | 0 | None | 5100 |  / 1916 | ok |
| recite | rc-dark-open | tap  | 6x | 1333 | 7233 | 1333 |  / 5687 | ⚠ slow first reaction 1333 ms; slow switch 7233 ms |
| recite | rc-dark-open-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597 (fixed place) |
| recite | rc-dark-tabbar-away | check | | | | | | ok: tab bar while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":12,"drawAgo":24822,"pics":"bg 1080x198 ink | off 5/5 | on 5/5 of 5","hits":"-1,-1,-1,-1,-1","over":["ClearRoot@z21.0:1974-2160"]} |
| recite | rc-dark-say12 | hook  | 6x | 0 | None | 1333 |  /  | ok |
| recite | rc-dark-say12b | hook  | 6x | 0 | None | 1400 |  /  | ok |
| recite | rc-dark-skip3 | hook  | 6x | 0 | 1367 | 2700 |  / 159 | ⚠ slow switch 1367 ms |
| recite | rc-dark-say20 | hook  | 6x | 0 | None | 2700 |  /  | ok |
| recite | rc-dark-card-good | tap  | 6x | 1400 | None | 3067 |  /  | ⚠ slow first reaction 1400 ms |
| recite | rc-dark-onward-1 | hook  | 6x | 0 | None | 1800 |  /  | ok |
| recite | rc-dark-onward-2 | hook  | 6x | 0 | None | 1567 |  /  | ok |
| recite | rc-dark-onward-3 | hook  | 6x | 0 | None | 1633 |  /  | ok |
| recite | rc-dark-page-tap | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| recite | rc-dark-page-tap-tabbar-away | check | | | | | | ok: after a page tap while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":12,"drawAgo":375408,"pic |
| recite | rc-dark-hide | tap  | 6x | None | None | 0 |  /  | ok |
| recite | rc-dark-hide-say8 | hook  | 6x | 0 | None | 1233 |  /  | ok |
| recite | rc-dark-show | tap  | 6x | None | None | 0 |  /  | ok |
| recite | rc-dark-stop | tap  | 6x | 0 | 0 | 1067 | 2315 / 1354 | ok |
| recite | rc-dark-finish-continue-place | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| recite | rc-dark-finish-ends | check | | | | | | ok: Recite off after the finish page |
| recite | rc-dark-stays-on-page | check | | | | | | ok: after the finish page (recited 2:1 to 2:13, page 3): hash #/s/2/6 (want 2:6-16) |
| recite | rc-dark-page48 | route #/s/2/282 | 6x | 0 | 7367 | 1433 |  / 2689 | ⚠ blank 35 frames, first at +267 ms; slow switch 7367 ms |
| recite | rc-dark-open2 | tap  | 6x | 0 | 367 | 2000 |  / 1401 | ok |
| recite | rc-dark-open2-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597.5 (ocr) |
| recite | rc-dark-p48-say6 | hook  | 6x | 0 | None | 400 |  /  | ok |
| recite | rc-dark-p48-gap-1 | hook  | 6x | 0 | None | 1333 |  /  | ok |
| recite | rc-dark-p48-gap-2 | hook  | 6x | 0 | None | 1300 |  /  | ok |
| recite | rc-dark-p48-end | hook  | 6x | 0 | 800 | 2733 |  / 1 | ⚠ blank 10 frames, first at +0 ms; slow switch 800 ms |
| recite | rc-dark-slower-card | check | | | | | | ok: "Let's go slower" up |
| recite | rc-dark-android-back | key 4 | 6x | 0 | 0 | 1267 | 2976 / 1407 | ok |
| recite | rc-dark-back-ends | check | | | | | | ok: after Android back: reciting false, #/s/2/283, history.state {"kitPage":2}, focus mCurrentFocus=Window{2a4495b u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} |
| recite | rc-dark-p48-continue-place | tap  | 6x | 0 | 0 | 200 |  /  | ok |
| recite | rc-dark-p48-stays-on-page | check | | | | | | ok: after back + finish (recited 2:282 to 2:284, page 49): hash #/s/2/283 (want 2:283-286) |
| recite | rc-light-page2 | route #/s/2/1 | 6x | 0 | None | 3900 |  / 1631 | ⚠ blank 111 frames, first at +200 ms |
| recite | rc-light-open | tap  | 6x | 0 | 433 | 1100 |  / 1063 | ok |
| recite | rc-light-open-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597 (ocr) |
| recite | rc-light-tabbar-away | check | | | | | | ok: tab bar while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":30,"drawAgo":25190,"pics":"bg 1080x198 ink | off 5/5 | on 5/5 of 5","hits":"-1,-1,-1,-1,-1","over":["ClearRoot@z21.0:1974-2160"]} |
| recite | rc-light-say12 | hook  | 6x | 0 | None | 1067 |  /  | ok |
| recite | rc-light-say12b | hook  | 6x | 0 | None | 1167 |  /  | ok |
| recite | rc-light-skip3 | hook  | 6x | 0 | 200 | 1467 |  / 54 | ok |
| recite | rc-light-say20 | hook  | 6x | 0 | None | 2500 |  /  | ok |
| recite | rc-light-card-more | tap  | 6x | 0 | 0 | 600 |  /  | ok |
| recite | rc-light-card-good | tap  | 6x | 1567 | None | 3533 |  /  | ⚠ slow first reaction 1567 ms |
| recite | rc-light-card-next | tap  | 6x | 0 | 1367 | 1367 |  /  | ⚠ slow switch 1367 ms |
| recite | rc-light-onward-1 | hook  | 6x | 0 | None | 1367 |  /  | ok |
| recite | rc-light-onward-2 | hook  | 6x | 0 | None | 1667 |  /  | ok |
| recite | rc-light-onward-3 | hook  | 6x | 0 | None | 1600 |  /  | ok |
| recite | rc-light-card2 | tap  | 6x | 0 | 733 | 1133 |  /  | ⚠ slow switch 733 ms |
| recite | rc-light-page-tap | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| recite | rc-light-page-tap-tabbar-away | check | | | | | | ok: after a page tap while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":30,"drawAgo":419578,"pic |
| recite | rc-light-hide | tap  | 6x | 0 | None | 0 |  /  | ok |
| recite | rc-light-hide-say8 | hook  | 6x | 0 | None | 933 |  /  | ok |
| recite | rc-light-show | tap  | 6x | None | None | 0 |  /  | ok |
| recite | rc-light-back-stop | key 4 | 6x | 0 | 0 | 467 | 1797 / 483 | ok |
| recite | rc-light-back-after-turn | check | | | | | | ok: Android back after a page turn, no card up: reciting false, hash #/s/2/6 |
| recite | rc-light-finish-continue-place | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| recite | rc-light-finish-ends | check | | | | | | ok: Recite off after the finish page |
| recite | rc-light-stays-on-page | check | | | | | | ok: after the finish page (recited 2:1 to 2:13, page 3): hash #/s/2/6 (want 2:6-16) |
| recite | rc-light-page48 | route #/s/2/282 | 6x | 0 | 5033 | 5133 |  / 3355 | ⚠ slow switch 5033 ms |
| recite | rc-light-open2 | tap  | 6x | 0 | 500 | 1000 |  / 932 | ok |
| recite | rc-light-open2-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597.5 (ocr) |
| recite | rc-light-p48-say6 | hook  | 6x | 0 | None | 633 |  /  | ok |
| recite | rc-light-p48-gap-1 | hook  | 6x | 0 | None | 1233 |  /  | ok |
| recite | rc-light-p48-gap-2 | hook  | 6x | 0 | None | 1200 |  /  | ok |
| recite | rc-light-p48-end | hook  | 6x | 0 | 633 | 2567 |  / 65 | ⚠ blank 16 frames, first at +0 ms; slow switch 633 ms |
| recite | rc-light-slower-card | check | | | | | | ok: "Let's go slower" up |
| recite | rc-light-android-back | key 4 | 6x | 0 | 0 | 667 | 2636 / 981 | ok |
| recite | rc-light-back-ends | check | | | | | | ok: after Android back: reciting false, #/s/2/283, history.state {"kitPage":4}, focus mCurrentFocus=Window{2a4495b u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} |
| recite | rc-light-p48-continue-place | tap  | 6x | 0 | 0 | 433 |  /  | ok |
| recite | rc-light-p48-stays-on-page | check | | | | | | ok: after back + finish (recited 2:282 to 2:284, page 49): hash #/s/2/283 (want 2:283-286) |
| recite | rc-light-page2-again | route #/s/2/1 | 6x | 0 | None | 3633 |  / 1618 | ⚠ blank 13 frames, first at +3200 ms |
| recite | rc-light-open3 | tap  | 6x | 0 | 300 | 667 |  / 770 | ok |
| recite | rc-light-open3-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597 (ocr) |
| recite | rc-light-open3-say12 | hook  | 6x | 0 | None | 933 |  /  | ok |
| recite | rc-light-leave-to-ranks | route #/ranks | 6x | 0 | 2033 | 2900 | 1797 / 814 | ⚠ slow switch 2033 ms |
| recite | rc-light-leave-by-tab | check | | | | | | ok: route to #/ranks while reciting: reciting false, hash #/ranks, 3 s later #/ranks |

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
