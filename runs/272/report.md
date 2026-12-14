# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (7)

- recite rc-dark-open: could not find Recite on screen
- **recite rc-light-page2**: recording unreadable
- **recite rc-light-open**: slow switch 7167 ms
- **recite rc-light-say20**: slow switch 1900 ms
- **recite rc-light-show**: blank 60 frames, first at +267 ms
- **recite rc-light-page48**: blank 22 frames, first at +7100 ms; slow switch 7100 ms
- recite rc-light-open2: could not find Recite on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| recite | rc-dark-page2 | route #/s/2/1 | 12x | 0 | None | 4933 |  / 1952 | ok |
| recite | rc-dark-open | not found on screen: R, e, c, i, t, e | | | | | | ⚠ |
| recite | rc-light-page2 | route #/s/2/1 | 12x |  |  |  |  /  | ⚠ recording unreadable |
| recite | rc-light-open | tap  | 12x | 0 | 7167 | 0 |  / 6605 | ⚠ slow switch 7167 ms |
| recite | rc-light-open-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597 (ocr) |
| recite | rc-light-tabbar-away | check | | | | | | ok: tab bar while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":14,"drawAgo":30332,"pics":"bg 1080x198 ink | off 5/5 | on 5/5 of 5","hits":"-1,-1,-1,-1,-1","over":["ClearRoot@z21.0:1974-2160"]} |
| recite | rc-light-say12 | hook  | 12x | 0 | 367 | 1000 |  /  | ok |
| recite | rc-light-say12b | hook  | 12x | 0 | None | 1000 |  /  | ok |
| recite | rc-light-skip6 | hook  | 12x | 0 | None | 1067 |  /  | ok |
| recite | rc-light-say20 | hook  | 12x | 0 | 1900 | 2267 |  /  | ⚠ slow switch 1900 ms |
| recite | rc-light-onward-1 | hook  | 12x | 0 | None | 1533 |  /  | ok |
| recite | rc-light-onward-2 | hook  | 12x | 0 | None | 1600 |  /  | ok |
| recite | rc-light-onward-3 | hook  | 12x | 0 | None | 1867 |  /  | ok |
| recite | rc-light-hide | tap  | 12x | 0 | None | 0 |  /  | ok |
| recite | rc-light-hide-say8 | hook  | 12x | 0 | None | 1433 |  /  | ok |
| recite | rc-light-show | tap  | 12x | 0 | 0 | 3033 | 2515 / 1496 | ⚠ blank 60 frames, first at +267 ms |
| recite | rc-light-page48 | route #/s/2/282 | 12x | 0 | 7100 | 2333 |  / 788 | ⚠ blank 22 frames, first at +7100 ms; slow switch 7100 ms |
| recite | rc-light-open2 | not found on screen: R, e, c, i, t, e | | | | | | ⚠ |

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
