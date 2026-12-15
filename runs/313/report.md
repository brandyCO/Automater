# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (3)

- **bgcpu bg-goals**: blank 35 frames, first at +2400 ms; slow first reaction 167 ms; slow switch 2133 ms
- **bgcpu bg-home**: slow switch 4133 ms
- **bgcpu bg-cpu-low**: FAIL, 6-11 min after Home: app + renderer 101.22 % (the old limit is 2 %)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| bgcpu | bg-goals | tap  | 6x | 167 | 2133 | 3967 | 2907 / 1476 | ⚠ blank 35 frames, first at +2400 ms; slow first reaction 167 ms; slow switch 2133 ms |
| bgcpu | bg-chest-show | hook moment:chest | 6x | 0 | 400 | 5367 |  / 2594 | ok |
| bgcpu | bg-home | key KEYCODE_HOME | 6x | 0 | 4133 | 4633 |  /  | ⚠ slow switch 4133 ms |
| bgcpu | bg-app-not-killed | check | | | | | | ok: the app process lived through 11 min in the background |
| bgcpu | bg-cpu-low | check | | | | | | ⚠ FAIL: 6-11 min after Home: app + renderer 101.22 % (the old limit is 2 %) |
| bgcpu | bg-return | tap  | 6x | 0 | 0 | 367 | 4423 /  | ok |
| bgcpu | bg-chest-still-there | check | | | | | | ok: the chest moment is still up after the return |
| bgcpu | bg-chest-moving | check | | | | | | ok: mean pixel change over 350 ms in the chest area: 1.73 |
| bgcpu | bg-chest-taps | tap  | 6x | 0 | None | 5167 | 16864 /  | ok |
| bgcpu | bg-chest-continue | tap Alhamdulillah | 6x | 0 | 0 | 0 |  /  | ok |
| bgcpu | bg-chest-opens | check | | | | | | ok: the chest opened and its closing button came up |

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
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
