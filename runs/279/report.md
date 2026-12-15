# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (13)

- **recite rc-dark-open-on**: FAIL, body.reciting false after the Recite tap at 887,597 (fixed place)
- **recite rc-light-page2**: nothing changed on screen
- **recite rc-light-open**: slow first reaction 933 ms; slow switch 1233 ms
- **recite rc-light-skip3**: slow switch 1933 ms
- **recite rc-light-card-good**: slow first reaction 900 ms
- **recite rc-light-card-next**: nothing changed on screen
- **recite rc-light-card2**: slow switch 1233 ms
- **recite rc-light-page-tap**: nothing changed on screen
- **recite rc-light-hide**: nothing changed on screen
- **recite rc-light-show**: nothing changed on screen
- **recite rc-light-page48**: blank 109 frames, first at +333 ms
- **recite rc-light-open2**: nothing changed on screen
- **recite rc-light-open2-on**: FAIL, body.reciting false after the Recite tap at 887,597 (fixed place)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| recite | rc-dark-page2 | route #/s/2/1 | 6x | 0 | None | 4167 |  / 1295 | ok |
| recite | rc-dark-open | tap  | 6x | 0 | None | 0 |  /  | ok |
| recite | rc-dark-open-on | check | | | | | | ⚠ FAIL: body.reciting false after the Recite tap at 887,597 (fixed place) |
| recite | rc-light-page2 | route #/s/2/1 | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| recite | rc-light-open | tap  | 6x | 933 | 1233 | 933 |  / 5613 | ⚠ slow first reaction 933 ms; slow switch 1233 ms |
| recite | rc-light-open-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597 (ocr) |
| recite | rc-light-tabbar-away | check | | | | | | ok: tab bar while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":24,"drawAgo":26573,"pics":"bg 1080x198 ink | off 5/5 | on 5/5 of 5","hits":"-1,-1,-1,-1,-1","over":["ClearRoot@z21.0:1974-2160"]} |
| recite | rc-light-say12 | hook  | 6x | 0 | None | 1000 |  /  | ok |
| recite | rc-light-say12b | hook  | 6x | 0 | None | 1233 |  /  | ok |
| recite | rc-light-skip3 | hook  | 6x | 0 | 1933 | 3133 |  / 286 | ⚠ slow switch 1933 ms |
| recite | rc-light-say20 | hook  | 6x | 0 | None | 1533 |  /  | ok |
| recite | rc-light-card-good | tap  | 6x | 900 | None | 2833 |  /  | ⚠ slow first reaction 900 ms |
| recite | rc-light-card-next | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| recite | rc-light-onward-1 | hook  | 6x | 0 | None | 1700 |  /  | ok |
| recite | rc-light-onward-2 | hook  | 6x | 0 | None | 1400 |  /  | ok |
| recite | rc-light-onward-3 | hook  | 6x | 0 | None | 1567 |  /  | ok |
| recite | rc-light-card2 | tap  | 6x | 0 | 1233 | 1300 |  /  | ⚠ slow switch 1233 ms |
| recite | rc-light-page-tap | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| recite | rc-light-page-tap-tabbar-away | check | | | | | | ok: after a page tap while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":24,"drawAgo":381919,"pic |
| recite | rc-light-hide | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| recite | rc-light-hide-say8 | hook  | 6x | 0 | None | 1100 |  /  | ok |
| recite | rc-light-show | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| recite | rc-light-stop | tap  | 6x | 0 | 0 | 1000 | 2349 / 1445 | ok |
| recite | rc-light-finish-ends | check | | | | | | ok: Recite off after the finish page |
| recite | rc-light-page48 | route #/s/2/282 | 6x | 0 | 267 | 3967 |  / 1648 | ⚠ blank 109 frames, first at +333 ms |
| recite | rc-light-open2 | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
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
cut 0px: Al-Baqara · 2:10
cut 0px: Al-Baqara · 2:12
cut 0px: Al-Baqara · 2:14
cut 0px: Al-Baqara · 2:5
cut 0px: Al-Baqara · 2:7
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
