# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (2)

- **hadlevel hl-some-me**: slow switch 1667 ms
- **hadlevel hl-tap**: blank 6 frames, first at +0 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| hadlevel | hl-none-me | tap  | 6x | 0 | 100 | 3133 | 958 / 130 | ok |
| hadlevel | hl-no-card-without-progress | check | | | | | | ok: no Arba'in progress: no "42"; no hadith level words |
| hadlevel | hl-some-me | tap  | 6x | 0 | 1667 | 3467 | 693 / 101 | ⚠ slow switch 1667 ms |
| hadlevel | hl-card-shows | check | | | | | | ok: "42" found on page 1 (shots hl-some-*) |
| hadlevel | hl-tap | tap  | 6x | 0 | 0 | 433 | 2273 / 823 | ⚠ blank 6 frames, first at +0 ms |
| hadlevel | hl-tap-opens-cards | check | | | | | | ok: tap on the card -> #/learn/cards |
| hadlevel | hl-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 367 / 142 | ok |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
hadlevel/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
hadlevel/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: 25 نقطة لتتجاوز Yusuf Abdullah-Rahman · نحو 3 صفحات
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
stage page start: stage=true figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
