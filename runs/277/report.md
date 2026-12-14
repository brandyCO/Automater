# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (2)

- **recite rc-dark-open-on**: FAIL, body.reciting false after the Recite tap at 887,597 (fixed place)
- **recite rc-light-page2**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| recite | rc-dark-page2 | route #/s/2/1 | 6x | 0 | None | 1700 |  / 797 | ok |
| recite | rc-dark-open | tap  | 6x | 0 | None | 0 |  /  | ok |
| recite | rc-dark-open-on | check | | | | | | ⚠ FAIL: body.reciting false after the Recite tap at 887,597 (fixed place) |
| recite | rc-light-page2 | route #/s/2/1 | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 166px: Listening… recite from anywhere on the page
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
