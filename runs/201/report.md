# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (1)

- **winback winback-goals-0**: blank 150 frames, first at +0 ms; slow switch 5000 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| winback | winback-goals-0 | route #/goals | 6x | 0 | 5000 | 5600 | 18395 /  | ⚠ blank 150 frames, first at +0 ms; slow switch 5000 ms |
| winback | winback-0 | hook qa:winback | 6x | 0 | 0 | 533 | 7053 / 811 | ok |
| winback | winback-goals-1 | route #/goals | 6x | 0 | 0 | 0 | 757 /  | ok |
| winback | winback-1 | hook qa:winback | 6x | 0 | 0 | 1433 | 20965 / 380 | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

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
cut 184px: The Forty Hadith of An-Nawawi · Part 1
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
