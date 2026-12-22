# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (2)

- **hadlevel hl-none-me**: blank 409 frames, first at +6900 ms; slow first reaction 833 ms; slow switch 20533 ms
- **hadlevel hl-tap**: blank 24 frames, first at +0 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| hadlevel | hl-none-me | tap  | 6x | 833 | 20533 | 0 |  /  | ⚠ blank 409 frames, first at +6900 ms; slow first reaction 833 ms; slow switch 20533 ms |
| hadlevel | hl-no-card-without-progress | check | | | | | | ok: no Arba'in progress: no "42"; no hadith level words |
| hadlevel | hl-some-me | tap  | 6x | 0 | 0 | 3533 | 789 / 27 | ok |
| hadlevel | hl-card-shows | check | | | | | | ok: "42" found on page 1 (shots hl-some-*) |
| hadlevel | hl-card-title | check | | | | | | ok: MAKE YOUR CHARACTER HADITH LEVEL of the Forty Hadith (42) 4 3 Met Understood 2 1 B |
| hadlevel | hl-card-tiles | check | | | | | | ok: tiles: HADITH LEVEL of the Forty Hadith (42) 4 3 Met Understood 2 1 By heart Lived “a: ? @ 10:53 Ww 05 ED a tuw Badr 7 Followers Following Level 6 700 XP to the next l |
| hadlevel | hl-tap | tap  | 6x | 0 | None | 1633 | 2564 / 1322 | ⚠ blank 24 frames, first at +0 ms |
| hadlevel | hl-tap-opens-cards | check | | | | | | ok: tap on the card -> #/learn/cards |
| hadlevel | hl-back | key KEYCODE_BACK | 6x | 0 | None | 0 | 827 / 308 | ok |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
hadlevel/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
cut 86px: I do it for Allah, not to be seen
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
