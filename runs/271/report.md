# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (6)

- recite rc-dark-open: could not find Recite on screen
- **recite rc-light-page2**: recording unreadable
- **recite rc-light-say20**: slow switch 1500 ms
- **recite rc-light-show**: blank 13 frames, first at +267 ms
- **recite rc-light-page48**: slow switch 2600 ms
- recite rc-light-open2: could not find Recite on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| recite | rc-dark-page2 | route #/s/2/1 | 6x | 0 | None | 500 |  / 344 | ok |
| recite | rc-dark-open | not found on screen: R, e, c, i, t, e | | | | | | ⚠ |
| recite | rc-light-page2 | route #/s/2/1 | 6x |  |  |  |  /  | ⚠ recording unreadable |
| recite | rc-light-open | tap  | 6x | 0 | 500 | 3433 |  / 3521 | ok |
| recite | rc-light-open-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597 (ocr) |
| recite | rc-light-tabbar-away | check | | | | | | ok: tab bar while reciting: {"attached":true,"made":true,"vis":0,"z":1.5,"alpha":1,"drawn":true,"away":true,"w":1080,"h":2200,"top":2004,"bh":198,"slide":1,"draws":15,"drawAgo":24325,"pics":"bg 1080x198 ink | off 5/5 | on 5/5 of 5","hits":"-1,-1,-1,-1,-1","over":["ClearRoot@z21.0:1974-2160"]} |
| recite | rc-light-say12 | hook  | 6x | 0 | 267 | 600 |  /  | ok |
| recite | rc-light-say12b | hook  | 6x | 0 | None | 733 |  /  | ok |
| recite | rc-light-skip6 | hook  | 6x | 0 | None | 1000 |  /  | ok |
| recite | rc-light-say20 | hook  | 6x | 0 | 1500 | 1500 |  /  | ⚠ slow switch 1500 ms |
| recite | rc-light-onward-1 | hook  | 6x | 0 | None | 1267 |  /  | ok |
| recite | rc-light-onward-2 | hook  | 6x | 0 | None | 1167 |  /  | ok |
| recite | rc-light-onward-3 | hook  | 6x | 0 | None | 1200 |  /  | ok |
| recite | rc-light-hide | tap  | 6x | 0 | None | 167 |  /  | ok |
| recite | rc-light-hide-say8 | hook  | 6x | 0 | None | 867 |  /  | ok |
| recite | rc-light-show | tap  | 6x | 0 | 0 | 1400 | 1164 / 281 | ⚠ blank 13 frames, first at +267 ms |
| recite | rc-light-page48 | route #/s/2/282 | 6x | 0 | 2600 | 5233 |  / 189 | ⚠ slow switch 2600 ms |
| recite | rc-light-open2 | not found on screen: R, e, c, i, t, e | | | | | | ⚠ |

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
recite/rc-dark-page2: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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
