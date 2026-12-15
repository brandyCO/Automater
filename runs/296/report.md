# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (18)

- **recite rc-dark-open**: slow switch 8933 ms
- **recite rc-dark-skip3**: slow switch 1933 ms
- **recite rc-dark-card-good**: slow first reaction 1667 ms
- **recite rc-dark-page-tap**: nothing changed on screen
- **recite rc-dark-page48**: blank 39 frames, first at +267 ms; slow switch 13867 ms
- **recite rc-dark-p48-end**: blank 8 frames, first at +0 ms
- **recite rc-light-page2**: blank 37 frames, first at +0 ms
- **recite rc-light-open**: slow switch 1633 ms
- **recite rc-light-skip3**: slow switch 667 ms
- **recite rc-light-card-good**: slow first reaction 1267 ms
- **recite rc-light-card-next**: slow switch 1167 ms
- **recite rc-light-card2**: slow switch 1067 ms
- **recite rc-light-page-tap**: nothing changed on screen
- **recite rc-light-page48**: blank 19 frames, first at +3333 ms; slow switch 14633 ms
- **recite rc-light-p48-end**: blank 9 frames, first at +0 ms; slow switch 1600 ms
- **recite rc-light-page2-again**: blank 14 frames, first at +3233 ms; slow switch 8233 ms
- **recite rc-light-open3**: slow first reaction 1233 ms; slow switch 1600 ms
- **recite rc-light-leave-to-ranks**: slow switch 8567 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| recite | rc-dark-page2 | route #/s/2/1 | 12x | 0 | None | 0 |  / 9269 | ok |
| recite | rc-dark-open | tap  | 12x | 0 | 8933 | 0 |  / 8557 | ⚠ slow switch 8933 ms |
| recite | rc-dark-open-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597 (fixed place) |
| recite | rc-dark-tabbar-away | check | | | | | | ok: tab bar while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":13,"drawAgo":26609,"pics":"bg 1080x198 ink | off 5/5 | on 5/5 of 5","hits":"-1,-1,-1,-1,-1","over":["ClearRoot@z21.0:1974-2160"]} |
| recite | rc-dark-say12 | hook  | 12x | 0 | None | 1267 |  /  | ok |
| recite | rc-dark-say12b | hook  | 12x | 0 | None | 1367 |  /  | ok |
| recite | rc-dark-skip3 | hook  | 12x | 0 | 1933 | 3333 |  / 606 | ⚠ slow switch 1933 ms |
| recite | rc-dark-say20 | hook  | 12x | 0 | None | 1833 |  /  | ok |
| recite | rc-dark-card-good | tap  | 12x | 1667 | None | 3167 |  /  | ⚠ slow first reaction 1667 ms |
| recite | rc-dark-onward-1 | hook  | 12x | 0 | None | 2000 |  /  | ok |
| recite | rc-dark-onward-2 | hook  | 12x | 0 | None | 1500 |  /  | ok |
| recite | rc-dark-onward-3 | hook  | 12x | 0 | None | 1900 |  /  | ok |
| recite | rc-dark-page-tap | tap  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| recite | rc-dark-page-tap-tabbar-away | check | | | | | | ok: after a page tap while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":13,"drawAgo":370436,"pic |
| recite | rc-dark-hide | tap  | 12x | None | None | 0 |  /  | ok |
| recite | rc-dark-hide-say8 | hook  | 12x | 0 | None | 1100 |  /  | ok |
| recite | rc-dark-show | tap  | 12x | None | None | 0 |  /  | ok |
| recite | rc-dark-stop | tap  | 12x | 0 | 0 | 4400 | 5881 / 4635 | ok |
| recite | rc-dark-finish-continue-place | tap  | 12x | 0 | 0 | 200 |  /  | ok |
| recite | rc-dark-finish-ends | check | | | | | | ok: Recite off after the finish page |
| recite | rc-dark-stays-on-page | check | | | | | | ok: after the finish page (recited 2:1 to 2:13, page 3): hash #/s/2/6 (want 2:6-16) |
| recite | rc-dark-page48 | route #/s/2/282 | 12x | 0 | 13867 | 1567 |  / 7440 | ⚠ blank 39 frames, first at +267 ms; slow switch 13867 ms |
| recite | rc-dark-open2 | tap  | 12x | 0 | 267 | 1900 |  / 2318 | ok |
| recite | rc-dark-open2-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597.5 (ocr) |
| recite | rc-dark-p48-say6 | hook  | 12x | 0 | None | 267 |  /  | ok |
| recite | rc-dark-p48-gap-1 | hook  | 12x | 0 | None | 1267 |  /  | ok |
| recite | rc-dark-p48-gap-2 | hook  | 12x | 0 | None | 1233 |  /  | ok |
| recite | rc-dark-p48-end | hook  | 12x | 0 | 500 | 3767 |  / 25 | ⚠ blank 8 frames, first at +0 ms |
| recite | rc-dark-slower-card | check | | | | | | ok: "Let's go slower" up |
| recite | rc-dark-android-back | key 4 | 12x | 0 | 0 | 1467 | 2918 / 1190 | ok |
| recite | rc-dark-back-ends | check | | | | | | ok: after Android back: reciting false, #/s/2/283, history.state {"kitPage":2}, focus mCurrentFocus=Window{b251ac u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} |
| recite | rc-dark-p48-continue-place | tap  | 12x | 0 | 0 | 267 |  /  | ok |
| recite | rc-dark-p48-stays-on-page | check | | | | | | ok: after back + finish (recited 2:282 to 2:284, page 49): hash #/s/2/283 (want 2:283-286) |
| recite | rc-light-page2 | route #/s/2/1 | 12x | 0 | None | 1233 |  / 7008 | ⚠ blank 37 frames, first at +0 ms |
| recite | rc-light-open | tap  | 12x | 0 | 1633 | 1733 |  / 1225 | ⚠ slow switch 1633 ms |
| recite | rc-light-open-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597 (ocr) |
| recite | rc-light-tabbar-away | check | | | | | | ok: tab bar while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":32,"drawAgo":26929,"pics":"bg 1080x198 ink | off 5/5 | on 5/5 of 5","hits":"-1,-1,-1,-1,-1","over":["ClearRoot@z21.0:1974-2160"]} |
| recite | rc-light-say12 | hook  | 12x | 0 | None | 1100 |  /  | ok |
| recite | rc-light-say12b | hook  | 12x | 0 | None | 1267 |  /  | ok |
| recite | rc-light-skip3 | hook  | 12x | 0 | 667 | 1967 |  / 1 | ⚠ slow switch 667 ms |
| recite | rc-light-say20 | hook  | 12x | 0 | None | 2267 |  /  | ok |
| recite | rc-light-card-more | tap  | 12x | 0 | 0 | 1000 |  /  | ok |
| recite | rc-light-card-good | tap  | 12x | 1267 | None | 3467 |  /  | ⚠ slow first reaction 1267 ms |
| recite | rc-light-card-next | tap  | 12x | 0 | 1167 | 1067 |  /  | ⚠ slow switch 1167 ms |
| recite | rc-light-onward-1 | hook  | 12x | 0 | None | 1733 |  /  | ok |
| recite | rc-light-onward-2 | hook  | 12x | 0 | None | 1667 |  /  | ok |
| recite | rc-light-onward-3 | hook  | 12x | 0 | None | 1500 |  /  | ok |
| recite | rc-light-card2 | tap  | 12x | 0 | 1067 | 1500 |  /  | ⚠ slow switch 1067 ms |
| recite | rc-light-page-tap | tap  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| recite | rc-light-page-tap-tabbar-away | check | | | | | | ok: after a page tap while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":32,"drawAgo":487248,"pic |
| recite | rc-light-hide | tap  | 12x | None | None | 0 |  /  | ok |
| recite | rc-light-hide-say8 | hook  | 12x | 0 | None | 1033 |  /  | ok |
| recite | rc-light-show | tap  | 12x | None | None | 0 |  /  | ok |
| recite | rc-light-back-stop | key 4 | 12x | 0 | 0 | 1167 | 1927 / 992 | ok |
| recite | rc-light-back-after-turn | check | | | | | | ok: Android back after a page turn, no card up: reciting false, hash #/s/2/6 |
| recite | rc-light-finish-continue-place | tap  | 12x | 0 | 0 | 0 |  /  | ok |
| recite | rc-light-finish-ends | check | | | | | | ok: Recite off after the finish page |
| recite | rc-light-stays-on-page | check | | | | | | ok: after the finish page (recited 2:1 to 2:13, page 3): hash #/s/2/6 (want 2:6-16) |
| recite | rc-light-page48 | route #/s/2/282 | 12x | 0 | 14633 | 3967 |  / 3824 | ⚠ blank 19 frames, first at +3333 ms; slow switch 14633 ms |
| recite | rc-light-open2 | tap  | 12x | 0 | 333 | 1767 |  / 2292 | ok |
| recite | rc-light-open2-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597.5 (ocr) |
| recite | rc-light-p48-say6 | hook  | 12x | 0 | None | 567 |  /  | ok |
| recite | rc-light-p48-gap-1 | hook  | 12x | 0 | None | 1200 |  /  | ok |
| recite | rc-light-p48-gap-2 | hook  | 12x | 0 | None | 1300 |  /  | ok |
| recite | rc-light-p48-end | hook  | 12x | 0 | 1600 | 4367 |  / 43 | ⚠ blank 9 frames, first at +0 ms; slow switch 1600 ms |
| recite | rc-light-slower-card | check | | | | | | ok: "Let's go slower" up |
| recite | rc-light-android-back | key 4 | 12x | 0 | 0 | 1067 | 2099 / 922 | ok |
| recite | rc-light-back-ends | check | | | | | | ok: after Android back: reciting false, #/s/2/283, history.state {"kitPage":4}, focus mCurrentFocus=Window{b251ac u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} |
| recite | rc-light-p48-continue-place | tap  | 12x | 0 | 0 | 333 |  /  | ok |
| recite | rc-light-p48-stays-on-page | check | | | | | | ok: after back + finish (recited 2:282 to 2:284, page 49): hash #/s/2/283 (want 2:283-286) |
| recite | rc-light-page2-again | route #/s/2/1 | 12x | 0 | 8233 | 3700 |  / 3736 | ⚠ blank 14 frames, first at +3233 ms; slow switch 8233 ms |
| recite | rc-light-open3 | tap  | 12x | 1233 | 1600 | 2100 |  / 1046 | ⚠ slow first reaction 1233 ms; slow switch 1600 ms |
| recite | rc-light-open3-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597 (ocr) |
| recite | rc-light-open3-say12 | hook  | 12x | 0 | None | 1267 |  /  | ok |
| recite | rc-light-leave-to-ranks | route #/ranks | 12x | 0 | 8567 | 4267 | 3291 / 1636 | ⚠ slow switch 8567 ms |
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
