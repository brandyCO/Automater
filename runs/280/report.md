# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (15)

- **recite rc-dark-open-on**: FAIL, body.reciting false after the Recite tap at 887,597 (fixed place)
- **recite rc-light-page2**: recording unreadable
- **recite rc-light-open**: slow switch 9733 ms
- **recite rc-light-skip3**: slow switch 1933 ms
- **recite rc-light-card-good**: slow first reaction 1867 ms
- **recite rc-light-card-next**: nothing changed on screen
- **recite rc-light-card2**: slow switch 1200 ms
- **recite rc-light-hide**: nothing changed on screen
- **recite rc-light-hide-say8**: nothing changed on screen
- **recite rc-light-show**: nothing changed on screen
- **recite rc-light-stop**: nothing changed on screen
- **recite rc-light-finish-ends**: FAIL, Recite off after the finish page
- **recite rc-light-page48**: blank 15 frames, first at +200 ms
- **recite rc-light-open2**: recording unreadable
- **recite rc-light-open2-on**: FAIL, body.reciting false after the Recite tap at 887,597 (fixed place)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| recite | rc-dark-page2 | route #/s/2/1 | 12x | 0 | None | 5833 |  / 2158 | ok |
| recite | rc-dark-open | tap  | 12x | 0 | None | 133 |  /  | ok |
| recite | rc-dark-open-on | check | | | | | | ⚠ FAIL: body.reciting false after the Recite tap at 887,597 (fixed place) |
| recite | rc-light-page2 | route #/s/2/1 | 12x |  |  |  |  /  | ⚠ recording unreadable |
| recite | rc-light-open | tap  | 12x | 0 | 9733 | 0 |  / 6293 | ⚠ slow switch 9733 ms |
| recite | rc-light-open-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597 (ocr) |
| recite | rc-light-tabbar-away | check | | | | | | ok: tab bar while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":24,"drawAgo":29340,"pics":"bg 1080x198 ink | off 5/5 | on 5/5 of 5","hits":"-1,-1,-1,-1,-1","over":["ClearRoot@z21.0:1974-2160"]} |
| recite | rc-light-say12 | hook  | 12x | 0 | None | 1067 |  /  | ok |
| recite | rc-light-say12b | hook  | 12x | 0 | None | 1600 |  /  | ok |
| recite | rc-light-skip3 | hook  | 12x | 0 | 1933 | 3233 |  / 658 | ⚠ slow switch 1933 ms |
| recite | rc-light-say20 | hook  | 12x | 0 | None | 1900 |  /  | ok |
| recite | rc-light-card-good | tap  | 12x | 1867 | None | 3533 |  /  | ⚠ slow first reaction 1867 ms |
| recite | rc-light-card-next | tap  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| recite | rc-light-onward-1 | hook  | 12x | 0 | None | 2067 |  /  | ok |
| recite | rc-light-onward-2 | hook  | 12x | 0 | None | 1533 |  /  | ok |
| recite | rc-light-onward-3 | hook  | 12x | 0 | None | 1500 |  /  | ok |
| recite | rc-light-card2 | tap  | 12x | 0 | 1200 | 2033 |  /  | ⚠ slow switch 1200 ms |
| recite | rc-light-page-tap | tap  | 12x | 0 | 0 | 100 |  / 16484 | ok |
| recite | rc-light-page-tap-tabbar-away | check | | | | | | ok: after a page tap while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":24,"drawAgo":329200,"pic |
| recite | rc-light-hide | tap  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| recite | rc-light-hide-say8 | hook  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| recite | rc-light-show | tap  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| recite | rc-light-stop | tap  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| recite | rc-light-finish-ends | check | | | | | | ⚠ FAIL: Recite off after the finish page |
| recite | rc-light-page48 | route #/s/2/282 | 12x | 0 | 0 | 700 | 10165 / 6987 | ⚠ blank 15 frames, first at +200 ms |
| recite | rc-light-open2 | tap  | 12x |  |  |  |  /  | ⚠ recording unreadable |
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
