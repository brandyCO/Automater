# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (11)

- **recite rc-dark-page48**: blank 31 frames, first at +0 ms; slow switch 6500 ms
- **recite rc-dark-p48-end**: blank 10 frames, first at +0 ms; slow switch 1400 ms
- **recite rc-dark-slower-card**: FAIL, no "slower" on screen
- **recite rc-dark-back-ends**: FAIL, after Android back: reciting true, #/s/2/283
- **recite rc-light-page2**: blank 9 frames, first at +2400 ms
- **recite rc-light-page48**: blank 9 frames, first at +300 ms; slow switch 600 ms
- **recite rc-light-p48-end**: blank 16 frames, first at +0 ms; slow switch 900 ms
- **recite rc-light-slower-card**: FAIL, no "slower" on screen
- **recite rc-light-slower-next**: slow switch 533 ms
- **recite rc-light-android-back**: nothing changed on screen
- **recite rc-light-back-ends**: FAIL, after Android back: reciting true, #/s/2/283

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| recite | rc-dark-page2 | route #/s/2/1 | 12x | 0 | None | 4733 |  / 2193 | ok |
| recite | rc-dark-page48 | route #/s/2/282 | 12x | 0 | 6500 | 1033 |  / 3545 | ⚠ blank 31 frames, first at +0 ms; slow switch 6500 ms |
| recite | rc-dark-open2 | tap  | 12x | 0 | 333 | 5433 |  / 5003 | ok |
| recite | rc-dark-open2-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597.5 (ocr) |
| recite | rc-dark-p48-say6 | hook  | 12x | 0 | None | 167 |  /  | ok |
| recite | rc-dark-p48-wrong-1 | hook  | 12x | 0 | None | 0 |  /  | ok |
| recite | rc-dark-p48-wrong-2 | hook  | 12x | 0 | None | 733 |  /  | ok |
| recite | rc-dark-p48-wrong-3 | hook  | 12x | 0 | None | 567 |  /  | ok |
| recite | rc-dark-p48-wrong-4 | hook  | 12x | 0 | None | 733 |  /  | ok |
| recite | rc-dark-p48-end | hook  | 12x | 0 | 1400 | 2567 |  / 694 | ⚠ blank 10 frames, first at +0 ms; slow switch 1400 ms |
| recite | rc-dark-slower-card | check | | | | | | ⚠ FAIL: no "slower" on screen |
| recite | rc-dark-android-back | key 4 | 12x | 0 | None | 0 |  /  | ok |
| recite | rc-dark-back-ends | check | | | | | | ⚠ FAIL: after Android back: reciting true, #/s/2/283 |
| recite | rc-light-page2 | route #/s/2/1 | 12x | 0 | 367 | 4733 | 4584 / 1000 | ⚠ blank 9 frames, first at +2400 ms |
| recite | rc-light-page48 | route #/s/2/282 | 12x | 0 | 600 | 5200 |  / 2429 | ⚠ blank 9 frames, first at +300 ms; slow switch 600 ms |
| recite | rc-light-open2 | tap  | 12x | 0 | 467 | 967 |  / 1277 | ok |
| recite | rc-light-open2-on | check | | | | | | ok: body.reciting true after the Recite tap at 887,597.5 (ocr) |
| recite | rc-light-p48-say6 | hook  | 12x | 0 | None | 67 |  /  | ok |
| recite | rc-light-p48-wrong-1 | hook  | 12x | 0 | None | 0 |  /  | ok |
| recite | rc-light-p48-wrong-2 | hook  | 12x | 0 | None | 833 |  /  | ok |
| recite | rc-light-p48-wrong-3 | hook  | 12x | 0 | None | 467 |  /  | ok |
| recite | rc-light-p48-wrong-4 | hook  | 12x | 0 | None | 733 |  /  | ok |
| recite | rc-light-p48-end | hook  | 12x | 0 | 900 | 1767 |  / 1 | ⚠ blank 16 frames, first at +0 ms; slow switch 900 ms |
| recite | rc-light-slower-card | check | | | | | | ⚠ FAIL: no "slower" on screen |
| recite | rc-light-slower-next | tap  | 12x | 0 | 533 | 800 |  /  | ⚠ slow switch 533 ms |
| recite | rc-light-android-back | key 4 | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| recite | rc-light-back-ends | check | | | | | | ⚠ FAIL: after Android back: reciting true, #/s/2/283 |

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
